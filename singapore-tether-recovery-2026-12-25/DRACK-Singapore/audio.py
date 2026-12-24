"""Episode polisi Singapura dan Tether, 25 Des 2026: take Liam disusun per kalimat, musik dan SFX sintetis. Tepat 60 detik."""
import json,subprocess,sys,numpy as np
from scipy.signal import resample_poly
SR=48000; TOTAL=60.0; rng=np.random.default_rng(20261225)
ix=json.load(open("vo/index.json")); W={k:[dict(w=a,t0=b,t1=c) for a,b,c in v] for k,v in json.load(open("words.json")).items()}
def take(k):
    r=subprocess.run(["ffmpeg","-v","error","-i",f"vo/{ix[k]['key']}.mp3","-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout
    return np.frombuffer(r,np.float32).astype(float)
T={k:take(k) for k in ix}
# potong per kalimat di titik paling sunyi antar kata
def quiet(x,a,b):
    n=int(.02*SR); best=min(range(int(a*SR),max(int(a*SR)+1,int(b*SR)-n),n//4),key=lambda i:np.abs(x[i:i+n]).mean()); return (best+n//2)/SR
cuts={"L01":[],"L02":[("permission.",)],"L03":[("networks.",)],"L04":[("crime.",)],"L05":[],"L06":[("quickly.",)],"L07":[]}
seg=[]
for k,cs in cuts.items():
    w=W[k]; pts=[0.0]
    for (e,) in cs:
        i=max(j for j,x in enumerate(w) if x["w"]==e and j<len(w)-1); pts.append(quiet(T[k],w[i]["t1"]-.05,w[i+1]["t0"]+.12))
    pts.append(len(T[k])/SR); ends=[0]+[max(j for j,x in enumerate(w) if x["w"]==e and j<len(w)-1)+1 for (e,) in cs]+[len(w)]
    for q,(a,b) in enumerate(zip(pts,pts[1:])):
        ws=w[ends[q]:ends[q+1]]
        x=T[k][int(a*SR):int(b*SR)].copy(); th=np.abs(x).max()*.012; idx=np.where(np.abs(x)>th)[0]; s=max(0,idx[0]-int(.03*SR)); e=min(len(x),idx[-1]+int(.12*SR)); x=x[s:e]
        f=int(.012*SR); x[:f]*=np.linspace(0,1,f); x[-f*3:]*=np.linspace(1,0,f*3)
        seg.append(dict(line=k,x=x,dur=len(x)/SR,words=[dict(w=v["w"],t0=max(0,v["t0"]-a-s/SR),t1=v["t1"]-a-s/SR) for v in ws]))
CTA=55.0; gapw=[1.3,.7,1.35,.7,1.35,.8,1.35,1.35,.7,1.35]  # bobot jeda antar kalimat (10 jeda sebelum CTA)
speech=sum(s["dur"] for s in seg[:-1]); free=CTA+.25-.12-speech; g=[free*x/sum(gapw) for x in gapw]
t=.12
for i,s in enumerate(seg):
    s["t"]=t; t+=s["dur"]+(g[i] if i<len(g) else 0)
assert abs(seg[-1]["t"]-(CTA+.25))<.01,seg[-1]["t"]
print("jeda",[round(x,2) for x in g]); 
for s in seg: print(s["line"],round(s["t"],2),round(s["t"]+s["dur"],2)," ".join(w["w"] for w in s["words"]))
json.dump([dict(line=s["line"],t=round(s["t"],3),end=round(s["t"]+s["dur"],3),words=[dict(w=w["w"],t0=round(s["t"]+w["t0"],3),t1=round(s["t"]+w["t1"],3)) for w in s["words"]]) for s in seg],open("src/timeline.json","w"),indent=1)
if len(sys.argv)<2: sys.exit()
ev=json.load(open("src/events.json"))
NN=int(TOTAL*SR); L=np.zeros(NN); R=np.zeros(NN); V=np.zeros(NN)
for s in seg: i=int(s["t"]*SR); V[i:i+len(s["x"])]+=s["x"][:NN-i]
V*=.32/np.sqrt(np.mean(V[np.abs(V)>.01]**2))/1.9
tt=lambda d:np.arange(int(d*SR))/SR
def bn(n,lo,hi):
    X=np.fft.rfft(rng.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); X[(f<lo)|(f>hi)]=0; y=np.fft.irfft(X,n); return y/np.abs(y).max()
def whoosh(): t=tt(.5); return bn(len(t),250,4200)*np.sin(np.pi*t/.5)**2.4*.8
def click(): t=tt(.07); return bn(len(t),1500,8000)*np.exp(-t/.005)*.7+.5*np.sin(2*np.pi*620*t)*np.exp(-t/.012)
def tick(): t=tt(.05); return np.sin(2*np.pi*2300*t)*np.exp(-t/.009)*.6
def bass(): t=tt(.55); return np.sin(2*np.pi*(52*t+38*.05*(1-np.exp(-t/.05))))*np.exp(-t/.16)*np.minimum(1,t/.004)
def chime(): 
    t=tt(2.4); return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/r) for f,a,r in [(587.33,.6,.9),(880,.5,.7),(1174.66,.4,.55),(1760,.12,.3)])*np.minimum(1,t/.005)*.6
S=dict(whoosh=(whoosh,.085),click=(click,.10),tick=(tick,.06),bass=(bass,.20),chime=(chime,.12))
def add(x,t,g,pan):
    i=max(0,int(t*SR)); x=x[:NN-i]; L[i:i+len(x)]+=x*g*np.sqrt(1-pan)/1; R[i:i+len(x)]+=x*g*np.sqrt(1+pan)/1
for e in ev: f,g0=S[e["s"]]; add(f(),e["t"],g0*e.get("g",1),e.get("pan",0))
# musik: akor pelan + denyut lembut 100 BPM, turun saat Liam bicara
t=np.arange(NN)/SR; m=np.zeros(NN); D=lambda n:440*2**((n-69)/12); ch=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]]; bar=4.8
for c in range(int(TOTAL/bar)+2):
    a,b=c*bar-.8,(c+1)*bar+.8; k=(t>=a)&(t<b); u=t[k]-a; e=np.sin(np.pi*u/(b-a))**1.2
    for j,n in enumerate(ch[c%4]): f=D(n); m[k]+=e*(np.sin(2*np.pi*f*u+j)+.22*np.sin(4*np.pi*f*u+j))*.22
    for q in range(8):
        i=int((c*bar+q*.6)*SR); n=ch[c%4][[0,2,1,3,2,1,3,2][q]]+12; p=tt(.5); y=np.sin(2*np.pi*D(n)*p)*np.exp(-p/.13)*np.minimum(1,p/.006)*.32
        if 0<=i<NN: m[i:i+len(y)]+=y[:NN-i]
duck=np.ones(NN)
for s in seg: duck[max(0,int((s["t"]-.12)*SR)):int((s["t"]+s["dur"]+.12)*SR)]=.42
k=int(.22*SR); duck=np.convolve(duck,np.ones(k)/k,mode="same"); fd=np.minimum(1,t/.6)*np.minimum(1,(TOTAL-t)/1.1); m*=duck*fd*.11
L+=m*.97+V; R+=m*1.03+V
o=np.stack([L,R],1); o*=.7/np.abs(o).max(); import soundfile as sf; sf.write("mix.wav",o,SR,subtype="PCM_24"); print("mix",len(o)/SR)
