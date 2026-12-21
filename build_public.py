"""Build the public portfolio index from a fixed list of public repositories."""
from pathlib import Path
from datetime import datetime, timezone
import os, json, re, subprocess, urllib.request, urllib.error, urllib.parse, shutil, html

owner = "SandeepMadhavarapu"
names = ["SILENCE","ClaimGuard-Hackathon","urithi","PathWise","angstrom-lab","AAC","worldcup-oracle"]
site = Path('public')
stamp = datetime.now(timezone.utc).strftime('%Y-%m-%d')
docs, rows, releases = [], [], []
evidence = {
    'angstrom-lab': ('Simulated thermal sweep','README.md#results'),
    'AAC': ('CPU measurement','README.md'),
    'SILENCE': ('76 of 209 without reports', 'docs/robustness.md'),
    'ClaimGuard-Hackathon': ('Held-out OCR evaluation', 'evaluation/heldout'),
    'urithi': ('Ledger and consent checks', 'README.md#test-it'),
    'PathWise': ('Rule engine verification', 'README.md#verification'),
    'worldcup-oracle': ('Model assumptions', 'docs/model-notes.md')
}
def api(name, path):
    url = 'https://api.github.com/repos/'+owner+'/'+name+path
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'public-project-index'})
        if os.getenv('GH_TOKEN'):
            req.add_header('Authorization','Bearer '+os.environ['GH_TOKEN'])
        with urllib.request.urlopen(req,timeout=16) as f:
            return json.load(f)
    except (OSError,ValueError) as e:
        print(name,path,str(e)[:100])
        return {}
def git(*args):
    return subprocess.check_output(['git',*args],cwd=folder).decode('utf8','replace').strip()

for name in names:
    base = 'https://github.com/'+owner+'/'+name
    folder = Path('/tmp')/('source-'+name)
    subprocess.run(['git','clone','--quiet','--depth=80','--no-tags',base+'.git',str(folder)],check=True)
    sha = git('rev-parse','HEAD')
    import zipfile
    if name!='worldcup-oracle':
        with zipfile.ZipFile(site/'lab'/(name+'.zip'),'w',zipfile.ZIP_DEFLATED) as z:
            z.writestr('REVISION.txt',base+'/tree/'+sha+'\n')
            for path in ['README.md','engineering/results.csv','engineering/decisions/01.md']:
                if (folder/path).is_file():
                    z.write(folder/path,path)
            for path in ['scenario.js','projects.json']:
                z.write(site/'lab'/path,path)
            z.writestr('RUN.txt','Illustrative scenario only. Run node scenario.js '+str(names.index(name)+1)+' with Node.js. See REVISION.txt for full project source.')
    branch = git('branch','--show-current')
    files = git('ls-files').splitlines()
    if name!='worldcup-oracle':
        with zipfile.ZipFile(site/'lab'/(name+'.zip')) as archive:
            assert archive.testzip() is None
            assert {'README.md','engineering/results.csv','engineering/decisions/01.md','projects.json','scenario.js','REVISION.txt','RUN.txt'} <= set(archive.namelist())
    if name=='SILENCE':
        replay=site/'replay'
        replay.mkdir(exist_ok=True)
        for f in ('index.html','data.json','motion.json'):
            shutil.copyfile(folder/'site'/f,replay/f)
        storms=json.loads((replay/'data.json').read_text())['storms']
        assert len(storms)>0
        print('Replay storms',len(storms))
        (site/'research.html').write_text(Path('research.html').read_text().replace('STORM_COUNT',str(len(storms))).replace('REVISION',sha))
    selected=[f for f in files if f.endswith(('.ts','.tsx','.py','.js','.mjs','.swift')) and re.match(r'^(lab/|evidence-review/|lib/|src/|app/|pathwise-app/lib/|tools/|tests/|ios/)',f) and not re.search('vendor|node_modules|dist/|generated|fixture|bundle|min.js|/data/',f,re.I)]
    selected.sort(key=lambda f:(not bool(re.search('screen|pilot|ocr|privacy|engine|predict|simulat|ledger|rules|redact|mask|poisson|evaluat',f,re.I)),len(f)))
    for f in ['README.md','ENGINEERING.md','docs/robustness.md','docs/model-notes.md','SECURITY.md']+selected[:25]:
        p=folder/f
        if not p.is_file() or p.is_symlink() or p.stat().st_size>180000: continue
        lines=p.read_text(errors='replace').splitlines()
        url=base+'/blob/'+sha+'/'+urllib.parse.quote(f)
        if f.endswith('.md'):
            for i,line in enumerate(lines):
                if len(line)<36 or line.startswith(('![','[![','    ','|---','<','git clone')):continue
                clean=re.sub(r'\[([^\]]+)\]\([^)]+\)',r'\1',line).strip(' |*-').replace('**','')
                for m in re.finditer(r'.{30,480}(?:[.!?](?= |$)|$)',clean):
                    docs.append([name,f,m[0],url+'#L'+str(i+1),'Evidence'])
        else:
            for i,line in enumerate(lines):
                if len(line)>220 or not re.search(r'^\s*(?:export |async |public |private |static )*(?:def |class |function |func |const \w+\s*=\s*\()',line): continue
                docs.append([name,f,line.strip(),url+'#L'+str(i+1),'Code'])
    history=git('log','--format=%H%x09%cs%x09%s').splitlines()
    for entry in history:
        h,date,title=entry.split('\t',2)
        docs.append([name,'Commit · '+date,title[:175],base+'/commit/'+h,'History'])
    response=api(name,'/actions/runs?branch='+urllib.parse.quote(branch)+'&per_page=20')
    runs=response.get('workflow_runs',[])
    latest={}
    runs=sorted(runs,key=lambda r:r['run_number'],reverse=True)
    for run in runs:
        if run['head_sha']==sha:
            latest.setdefault((run['workflow_id'],run['event']),run)
    check=f'[All runs]({base}/actions)'
    if latest:
        check=' · '.join("[{} · {} · {}]({})".format(re.sub(r'[^a-zA-Z0-9 ._-]','',v['name']),v['event'],v.get('conclusion') or v['status'],v['html_url']) for v in latest.values())+' · '+check
    else:
        check='No matching run in recent sample · '+check if runs else ('No runs returned · ' if 'workflow_runs' in response else 'Status unavailable · ')+check
    if not latest and 'workflow_runs' in response:
        changed=git('diff','--name-only','HEAD^','HEAD').splitlines() if len(history)>1 else []
        if name=='worldcup-oracle' and git('log','-1','--format=%an')=='github-actions[bot]' and changed and all(re.fullmatch(r'public/screenshots/[^/]+[.]png',p) for p in changed):
            parent=git('rev-parse','HEAD^')
            prior=next((r for r in runs if r['head_sha']==parent and r['name']=='CI' and r['event']=='push'),None)
            if prior:
                check=f"Screenshot-only commit · [parent CI · {prior.get('conclusion') or prior['status']}]({prior['html_url']}) · [All runs]({base}/actions)"
    rel=api(name,'/releases?per_page=6')
    release=next((r for r in rel if not r['prerelease'] and not r['draft']),None) if isinstance(rel,list) else None
    tag='['+release['tag_name'].replace('|','/')+']('+release['html_url']+')' if release else ('—' if isinstance(rel,list) else 'Unavailable')
    if release:
        releases.append(name+' '+tag)
    label,source=evidence[name]
    proof=f'[{label}]({base}/tree/{sha}/{source})' if name=='ClaimGuard-Hackathon' else f'[{label}]({base}/blob/{sha}/{source})'
    rows.append(f'| [{name}]({base}) | [{sha[:7]}]({base}/commit/{sha}) · {git("log","-1","--format=%cs")} | {check} | {proof} |')
    print(name,len(selected),'source files found',len(docs),'indexed entries so far')
(site/'evidence.json').write_text(json.dumps(docs,ensure_ascii=False))
readme=Path('README.md')
start,end='<!-- review:start -->','<!-- review:end -->'
section='\n'.join([start,'','### Engineering dashboard','',f'Public default branches · {stamp} UTC · Latest run per workflow and trigger for each displayed revision, sampled from 20 recent branch runs. Empty results can reflect API limits. Follow the evidence links for study results and test methods.','', '| Project | Latest revision | Workflow | Evidence |','| --- | --- | --- | --- |',*rows,'',*(['Latest stable releases · '+' · '.join(releases),''] if releases else []),'[![Portfolio deployment](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/site.yml/badge.svg)](https://github.com/SandeepMadhavarapu/SandeepMadhavarapu/actions/workflows/site.yml)','',end])
text=readme.read_text()
if start in text:
    assert end in text
    text=text.split(start)[0]+section+text.split(end,1)[1]
else:
    text=text.rstrip()+'\n\n'+section+'\n'
readme.write_text(text)
