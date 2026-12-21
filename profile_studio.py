import os,json,math,io,datetime as dt,re
from pathlib import Path
from urllib.request import Request,urlopen
from xml.etree import ElementTree as ET
from PIL import Image,ImageDraw,ImageFilter
out=Path('showcase')
out.mkdir(exist_ok=True)
base='https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/'
owner='SandeepMadhavarapu'
today=dt.datetime.now(dt.timezone.utc).date()
def get(url,api=False):
    headers={'Authorization':'Bearer '+os.environ['GH_TOKEN']} if api else {}
    with urlopen(Request(url,headers=headers),timeout=25) as r:return r.read()
def svg(name,h,body):
    xml=f'<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="{h}" viewBox="0 0 1120 {h}"><style>.lit{{animation:glint 7s ease-in-out infinite}}@keyframes glint{{50%{{fill-opacity:.48}}}}text{{font-family:Arial,sans-serif}}.pulse{{stroke-dasharray:6 100;animation:flow 5s linear infinite}}@keyframes flow{{to{{stroke-dashoffset:-106}}}}@media(prefers-reduced-motion:reduce){{.lit,.pulse{{animation:none}}}}</style><rect width="1120" height="{h}" rx="22" fill="{bg}"/>{body}</svg>'
    ET.fromstring(xml)
    (out/(name+'-'+mode+'.svg')).write_text(xml)
def label(x,y,t,size=24,color=None):
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color or ink}">{t}</text>'
def flow(d,c,dur):
    return f'<path d="{d}" stroke="{c}" opacity=".38" fill="none" stroke-width="2"/><path d="{d}" pathLength="106" class="pulse" style="animation-duration:{dur}s" stroke="{c}" fill="none" stroke-width="4"/>'
names=['SILENCE','ClaimGuard','Urithi','PathWise']
repos=['SILENCE','ClaimGuard-Hackathon','urithi','PathWise']
areas=['ML research','Healthcare AI','Fintech','Full-stack systems']
journal=['# Engineering journal','','Weekly highlights from public default branches. Each entry links to the change. Highlights are selected from commit titles, skipping merges and common maintenance changes.','']
counts=[]
history=[]
for repo in repos:
    since=str(today-dt.timedelta(days=27))+'T00:00:00Z'
    rows=[]
    for page in range(1,11):
        part=json.loads(get(f'https://api.github.com/repos/{owner}/{repo}/commits?since={since}&per_page=100&page={page}',True))
        rows+=part
        if len(part)<100:break
    else:raise ValueError("Incomplete history")
    counts.append(len(rows))
    for row in rows:
        msg=row['commit']['message'].splitlines()[0].strip()
        if len(row['parents'])>1 or (row.get('author') or {}).get('type')=='Bot' or re.search(r'(?i)system overview|demo navigation|artwork|graphics|visual identity|readme|banner|^docs|^chore|^merge|dependabot|profile|documentation|^update .+\.[a-z]+$|branding|engineering guide',msg):continue
        if not re.search(r'(?i)^(add|fix|build|feat|test|improve|implement|support|ship|handle|prevent|verify|validate|refactor|reduce|enable|introduce|harden|repair|restore|guard|correct|remove|limit|protect|replay)',msg):continue
        msg=re.sub(r'[^\w .,:()/+–—-]','',msg).split(', rebuilt from')[0]
        history.append((row['commit']['committer']['date'][:10],repo,msg,row['sha']))
for i in range(4):
    end=today-dt.timedelta(days=7*i)
    start=end-dt.timedelta(days=6)
    seen=set()
    section=[]
    for date,repo,msg,sha in sorted(history,reverse=True):
        if str(start)<=date<=str(end) and repo not in seen:
            section.append(f'- **{repo}** · [{msg}](https://github.com/{owner}/{repo}/commit/{sha})')
            seen.add(repo)
    if section:journal += [f'## {start} – {end}','']+section+['']
if not history:journal.append('No matching changes in the last four weeks.')
(out/'journal.md').write_text('\n'.join(journal))
print('Activity',counts,'journal',len(journal))
days=json.loads(get(base+'calendar.json'))[-182:]
for mode,bg,ink,accent in [('dark','#0B1421','#F0F6FF','#71E3CC'),('light','#EFF5FA','#112641','#006960')]:
    lines=''
    for i in range(24):
        y=116+i*4
        lines+=flow(f'M710 {y} C850 {-165+i*10} 925 {380-i*12} 1160 {35+i*5}',accent,5+i*.22)
    mark='M40 32 H25 Q14 32 14 42 T25 52 H30 Q41 52 41 62 T30 72 H14 M52 72 V32 L70 55 L88 32 V72'
    for i in range(28):
        lines+=f'<circle class="lit" style="animation-delay:-{i*.33}s" cx="{720+(i*73)%390}" cy="{23+(i*59)%180}" r="{1+i%3}" fill="{accent}"/>'
    svg('signature',228,flow(mark,accent,4)+lines+label(40,145,'Sandeep Madhavarapu',55)+label(42,192,'Software engineering   /   Applied machine learning',25,accent))
    body=label(36,45,'Public repository activity',30)+label(36,81,f'Commits over 28 days through {today} UTC',21,accent)
    for j,(name,n,area) in enumerate(zip(names,counts,areas)):
        x=42+j*272
        body+=flow(f'M560 98 C560 134 {x+10} 116 {x+10} 169',accent,8-min(6,math.log2(n+1)))+f'<circle cx="{x+10}" cy="169" r="{6+min(10,math.sqrt(n))}" fill="{accent}"/>'+label(x,222,name,30)+label(x,255,area,22)+label(x,294,str(n)+' commits',22,accent)
    svg('network',326,body)
    if len(days)==182 and all(d[2]!=None for d in days):
        body=label(35,46,'Contribution skyline',31)+label(35,80,f'{sum(d[2] for d in days):,} contributions   /   26 weeks ending {days[-1][0]}',22,accent)
        for i,(date,level,n) in enumerate(days):
            a,b=divmod(i,7)
            x=244+32*(a-b);y=206+6*a+13*b;h=4+min(140,22*math.log2(n+1))
            body+=f'<g transform="translate({x} {y})"><path d="M-29 0v{-h}l29 9v{h}z" fill="#3278a5"/><path d="M29 0v{-h}l-29 9v{h}z" fill="#184969"/><path class="{"lit" if n else "base"}" style="animation-delay:-{a/5}s" d="M-29 {-h}l29 -9 29 9 -29 9z" fill="{accent if n else "#7894aa"}"/></g>'
        svg('skyline',475,body+flow('M40 450 H1080',accent,10))
    for id in ['silence','claims','urithi','radar']:
        if mode=='light':continue
        try:
            img=Image.open(io.BytesIO(get(base+'assets/'+id+'.webp'))).convert('RGB')
            assert img.width>=1280
            print(id,img.size)
            img.thumbnail((1580,1050))
            frame=Image.new('RGB',(1760,1190),'#102139')
            draw=ImageDraw.Draw(frame)
            draw.rounded_rectangle((73,48,1687,1142),40,fill='#05090d',outline='#91abbf',width=4)
            draw.ellipse((874,59,886,71),fill='#294260')
            frame.paste(img,((1760-img.width)//2,81))
            draw.rounded_rectangle((20,1138,1740,1160),11,fill='#9cabb9')
            frame.save(out/(id+'.webp'),quality=92)
        except Exception as e:print(id,e)
for f in ['network-dark.svg','skyline-light.svg','journal.md','claims.webp','silence.webp','urithi.webp','radar.webp']:assert (out/f).exists(),f
