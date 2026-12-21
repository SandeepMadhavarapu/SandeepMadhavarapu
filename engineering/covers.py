"""Six illustrated covers. Motion shows the concept, never simulated measurements."""
from pathlib import Path
from math import sin, cos, pi, exp
from PIL import Image, ImageDraw, ImageFont

out = Path("covers")
out.mkdir(exist_ok=True)
ink, copper, sage, rule = "#f7f4ec", "#f0b17c", "#98cbbb", "#424d45"
def label(x,y,text,size,color=ink,face="Sans"):
    f=ImageFont.truetype("DejaVu"+face+".ttf",size)
    assert x+f.getlength(text)<1278, text
    draw.text((x,y),text,font=f,fill=color)
def dot(x,y,r,c):
    draw.ellipse((x-r,y-r,x+r,y+r), fill=c)
def art(k,t):
    if k==0:
        for row in range(30):
            pts=[]
            for j in range(95):
                x=760+4*j+3*row
                h=exp(-((j-46)/20)**2)
                y=216+11*row-j*.85-h*(85+54*sin(row*.31+t+j*.06))
                pts.append((x,y))
            draw.line(pts, sage if row%5 else copper, 3 if row%5==0 else 1)
    elif k==1:
        for j in range(3):
            x,y=808+43*j,118+31*j
            draw.rounded_rectangle((x,y,x+267,y+312),10,fill="#1d2622",outline=sage,width=2)
        for j in range(8):
            draw.rectangle((920,215+32*j,1100+25*sin(j),225+32*j),fill=copper if j in [1,5] else rule)
        y=336+141*sin(t)
        draw.line((872,y,1184,y),ink,3)
    elif k in (2,3):
        pts=[(800,320),(942,195),(942,445),(1110,320),(1188,320)] if k==2 else [(783,320),(946,220),(946,420),(1152,152),(1152,272),(1152,390),(1152,508)]
        edges=[(0,1),(0,2),(1,3),(2,3),(3,4)] if k==2 else [(0,1),(0,2),(1,3),(1,4),(2,5),(2,6)]
        for j,(a,b) in enumerate(edges):
            x,y=pts[a]
            X,Y=pts[b]
            draw.line((x,y,X,Y),rule,4)
            v=(t/(2*pi)*2-j*.33)%1
            dot(x+v*(X-x),y+v*(Y-y),6,ink)
        for j,(x,y) in enumerate(pts):
            dot(x,y,23,copper if j==2 else sage)
            dot(x,y,17,"#141715")
            if j!=2: dot(x,y,7,ink)
    elif k==4:
        for i in range(105):
            x=765+4*i
            v=(.5+.5*sin(t-i*.09))*exp(-i/85)
            draw.line((x,202,x,280), (int(80+172*v),int(98+60*v),int(91-26*v)),4)
        for j,c in enumerate((sage,copper)):
            draw.line([(765+x,410+(72-j*30)*sin(x*.031+t-j)) for x in range(420)],c,4)
    else:
        for j in range(62):
            x=764+j*7
            h=20+130*(.5+.5*cos(j*.28+t))**3*(.6+.4*sin(j*.72-t))
            draw.line((x,330-h,x,330+h),copper if j%5==0 else sage,4)

for k,(title,area,result) in enumerate([
    ("SILENCE","Flood reporting in New York","76 unmatched events / 209"),
    ("ClaimGuard","On-device document review","300 synthetic documents"),
    ("Urithi","M-PESA inheritance prototype","Disputed claims go to review"),
    ("PathWise","Student decision rules","456 assertions / 6 suites"),
    ("Angstrom Lab","Thermal simulation","6 frequencies / 2 probes"),
    ("AAC Lab","Audio encoding on CPU","80 seconds of stereo audio")]):
    frames=[]
    for j in range(40):
        im=Image.new("RGB",(1280,640),"#141715")
        draw=ImageDraw.Draw(im)
        label(58,52,"SM   /   SANDEEP MADHAVARAPU",22,copper,"SansMono")
        label(1110,52,f"0{k+1} / 06",20,ink,"SansMono")
        draw.line((60,107,1220,107),rule,2)
        label(54,206,title,85 if k!=4 else 76,ink,"Serif")
        label(60,337,area,37)
        label(60,430,result,28,sage,"SansMono")
        art(k,2*pi*j/40)
        draw.line((60,548,1220,548),rule,2)
        label(60,573,"ENGINEERING STUDIES    /    ILLUSTRATION",20,copper,"SansMono")
        if j==0:
            file=out/f"{k+1}.png"
            im.save(file,optimize=True)
            assert file.stat().st_size<1000000
        frames.append(im.resize((800,400),Image.Resampling.LANCZOS))
    frames[0].save(out/f"{k+1}.gif",save_all=True,append_images=frames[1:],duration=100,loop=0)
    assert Image.open(out/f"{k+1}.gif").n_frames==40
