"""Reference animation. Run from episode directory with Pillow, NumPy and DejaVu Sans.
Supply zcash.png from https://z.cash/wp-content/uploads/2023/03/zcash-logo.svg
and anthropic.png from https://www.anthropic.com/favicon.ico.
Pipe RGB24 720x1280 at 30 fps to ffmpeg, scale to 1080x1920 and mux approved audio.
"""
from PIL import Image,ImageDraw,ImageFont
from math import *
import numpy as np,sys
from functools import lru_cache
y,x=np.indices((1280,720))
g=np.exp(-((x-350)**2+(y-645)**2)/140000)
bg=Image.fromarray(np.stack([6+6*g,19+44*g,22+39*g],2).astype('uint8'))
lime='#bdff69';white='#f5fff8';mut='#a0c6ba';gold='#ffbc31'
d=ImageDraw.Draw(bg)
for i in range(0,720,28):
 for j in range(406,930,28):d.point((i,j),'#578377')
@lru_cache(None)
def font(n):return ImageFont.truetype('DejaVuSans-Bold.ttf',n)
def txt(s,y,n,c=white,x=345):
 while font(n).getlength(s)>580:n-=1
 d.text((x,y),s,c,font(n),anchor='mm')
def logo(path,n):
 a=Image.open(path).convert('RGBA').resize((n,n),Image.Resampling.LANCZOS)
 m=Image.new('L',a.size);ImageDraw.Draw(m).ellipse((0,0,n-1,n-1),255);a.putalpha(m);return a
z=logo('zcash.png',60);a=logo('anthropic.png',60);r=logo('../brand/logo/drack-news-icon.png',212)
bg.paste(z,(63,137),z);bg.paste(a,(135,137),a)
txt('DRACK  /  NEWS',167,24,lime,517)
d.line((64,219,625,219),'#365551',2)
def ease(v):
 v=min(1,max(v,0));return v*v*(3-2*v)
def p(x,y,z):
 return round(345+C*x-S*z),round(725+.46*(S*x+C*z)-y*.89)
def box(x,y,z,w,h,b,k):
 def ring(Y):return [p(x+i*w/2,Y,z+j*b/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
 L=ring(y);U=ring(y+h)
 for i,q in enumerate([U,[L[1],L[2],U[2],U[1]],[L[2],L[3],U[3],U[2]]]):
  d.polygon(q,PA[k][i],outline=PA[k][3])
PA=[('#174942','#09282b','#103937','#387368'),('#beff79','#528c42','#82c957','#dbffb2'),('#ffc74a','#af5e10','#e88f12','#ffe392'),('#56ddc5','#18736a','#32a397','#94ffe3')]
for f in range(1800):
 t=f/30;im=bg.copy();d=ImageDraw.Draw(im)
 ang=.54+.21*sin(.69*t);C=cos(ang);S=sin(ang)
 if t<55:
  box(0,-36,0,421,24,322,0);box(0,-12,0,411,4,312,3);box(0,-8,0,421,9,322,0)
  if t<16:
   v=ease((t%4)/1.65)
   for i in range(2):
    X=-105+210*i;H=118+i*(28+106*v)
    for j in range(6):box(X,j*H/6,0,120,H/6-3,128,3 if not i else 2)
    u,b=p(X,H,0);txt(['~$600','~$750'][i],b-69,30,white,u)
   title,sub,foot=('Zcash jumps 25%','A brief rally','ZEC   /   DEC 22, 2026') if t<3.8 else ('Zcash price move','~$600  →  ~$750','SOURCE   /   THE BLOCK') if t<9 else ('Anthropic publishes','research notes','TIMING ALONE CANNOT PROVE CAUSE')
  elif t<27.1:
   v=(1+cos((t-16)*1.13))/2
   for i in range(3):
    for j in range(3):
     for h in range(3):box((i-1)*48,38+h*48+9*sin(t*3),(j-1)*48,43,43,43,2)
   for i in range(4):box(0,13+i*51,91+53*v,188,46,10,3);box(98+60*v,13+i*51,0,10,46,178,1)
   box(0,222+75*v,0,194,12,194,3)
   title,sub,foot='Zcash privacy','What could change?','POST-QUANTUM RESEARCH'
  elif t<40.9:
   for i in range(4):
    for j in range(3):
     n=i*3+j;v=ease((t-27.1-n*.24)*2)
     if not v:continue
     X=i*98-147;Z=j*98-98;H=35+v*42+55*sin(t*2-n*.6)**4
     box(X,0,Z,84,H*v,84,0);box(X,H*v,Z,80,8,80,1 if H>110 else 3);box(X,H*v+8,Z,46,6,46,0)
   title,sub,foot='12 prototypes','Experimental ledgers','PRIVACY  /  NETWORK TRADE-OFFS'
  else:
   for i in [-1,1]:
    for j in range(4):box(i*135,32*j,0,106,27,130,3 if i<0 else 0)
    u,b=p(i*135,128,0);txt('LAB' if i<0 else 'LIVE',b-68,25,white,u)
   for i in range(4):box(-80+i*19,75,0,13,13,45,2 if int(t*5)%4==i else 0)
   box(10,0,0,10,174+10*sin(t*3),133,2)
   title,sub,foot=('Research only','No live upgrade','ZCASH   /   EXPERIMENTAL') if t<48 else ('A price snapshot','Watch for a proposal','ZCASH   /   RESEARCH STAGE')
  txt(title,296,59);txt(sub,367,45,gold);txt(foot,963,22,lime)
 else:
  for i in range(3):
   radius=131+22*i+6*sin(3*t-i);d.ellipse((345-radius,545-radius,345+radius,545+radius),'#0e302e' if i==0 else None,outline=['#bcff69','#488c6b','#286359'][i],width=2)
  im.paste(r,(239,439),r);txt('Follow @drack.news',814,49,lime);txt('One crypto story a day.',888,33)
 txt('DRACK.NEWS    /    CRYPTO',1052,18,mut)
 d.line((64,1092,625,1092),'#365551',4);d.line((64,1092,64+561*t/60,1092),lime,4)
 if f in [54,590,1020,1340,1700]:im.resize((216,384)).save('/tmp/fr%d.png'%f)
 sys.stdout.buffer.write(im.tobytes())
