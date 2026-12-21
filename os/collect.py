"""Read public checkouts only. Never execute their contents."""
import json, re, subprocess, pathlib, datetime, collections, shutil, hashlib
from pathlib import Path
out=Path('public/os')
out.mkdir(exist_ok=True)
shutil.copy('os/index.html',out)
archive=Path('records')
archive.mkdir(exist_ok=True)
data=[]
for i,n in enumerate(['SILENCE','ClaimGuard-Hackathon','urithi','PathWise']):
    folder=Path('/tmp/source-'+n)
    def git(*args):
        return subprocess.check_output(['git',*args],cwd=folder).decode('utf8','replace').strip()
    sha=git('rev-parse','HEAD')
    files=set(git('ls-files').splitlines())
    def read(f):
        p=folder/f
        if not p.is_file() or p.is_symlink() or p.stat().st_size>600000:return ''
        return p.read_text(errors='replace')
    edges=set()
    sizes=collections.Counter()
    tests=branches=0
    for f in sorted(files):
        if not f.endswith(('.ts','.tsx','.js','.mjs','.py','.swift','.jsx')) or re.search(r'(^|/)(dist|vendor|node_modules|generated|build|\.next|\.venv)/|\.min\.',f):continue
        src=read(f)
        if not src:continue
        sizes[f.split('.')[-1]]+=len(src.encode())
        branches+=len(re.findall(r'\b(?:if|elif|case|while|except|catch)\b',src))
        tests+=int(bool(re.search(r'(^|/)(tests?/|test_)|\.(spec|test)\.',f)))
        for spec in re.findall(r'''(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\(\s*)["']([.@][\w./-]+)["']''',src):
            import posixpath
            root=('pathwise-app/' if i==3 else '') if spec.startswith('@/') else str(Path(f).parent)+'/'
            key=posixpath.normpath(root+spec.removeprefix('@/'))
            opts=[key,key.removesuffix('.js')]
            if spec.startswith('@/'):opts.append('src/'+spec[2:])
            target=next((k+e for k in opts for e in ('','.ts','.tsx','.js','.mjs','/index.ts','/index.tsx') if k+e in files),None)
            if target:edges.add((f,target))
        if f.endswith('.py'):
            for mod in re.findall(r'(?m)^\s*(?:from|import)\s+([\w.]+)',src):
                key=mod.replace('.','/')+'.py'
                for k in [key,'src/'+key,str(Path(f).parent)+'/'+key.lstrip('/')]:
                    if k in files and f!=k:edges.add((f,k))
    degree=collections.Counter(b for a,b in edges)
    links=sorted(edges,key=lambda t:(-degree[t[1]],t))[:90]
    events=[]
    for line in git('log','--first-parent','-80','--format=%H%x09%cs%x09%s').splitlines():
        a,d,msg=line.split('\t',2)
        events.append([a,d,msg[:160]])
    evidence=['docs/robustness.md','README.md','README.md','README.md'][i]
    source=read(evidence)
    snap=dict(name=n,revision=sha,day=events[0][1],source=evidence,languages=sizes,branches=branches,tests=tests,imports=len(edges),files=len(files),digest=hashlib.sha256(source.encode()).hexdigest())
    if not i:
        snap['bench']=[[v.strip() for v in row.strip('|').split('|')] for row in source.splitlines() if re.match(r'\| (15|5) mm/h',row)]
        assert len(snap['bench'])==4
    if i==1:
        snap['models']=[]
        for model in ('nano','gemma4'):
            path='evaluation/heldout/results-B-chrome-'+model+'-f5ebfe8.json'
            summary=json.loads(read(path))['privateLayout']['summary']
            assert summary['planned']==50
            snap['models'].append(dict(path=path,summary=summary))
    target=archive/(n+'-'+sha[:12]+'.json')
    if not target.exists():target.write_text(json.dumps(snap,indent=2))
    past=[json.loads(p.read_text()) for p in archive.glob(n+'-*.json')]
    data.append(dict(**snap,events=events,links=links,past=sorted(past,key=lambda r:r['day'])[-30:]))
    print('OS project',n,len(links),len(events),tests)
(out/'evidence.json').write_text(json.dumps(data,separators=(',',':')))
