import json,subprocess,numpy as np
from scipy.signal import resample_poly,fftconvolve
from scipy.io.wavfile import write
SR=48000;TOTAL=60;rng=np.random.default_rng(20261225)
ix=json.load(open('vo/index.json'))
def take(k,rate):
 b=subprocess.check_output(['ffmpeg','-v','error','-i','vo/'+ix[k]['key']+'.mp3','-af',f'atempo={rate}','-ac','1','-ar','48000','-f','f32le','-'])
 x=np.frombuffer(b,np.float32);i=np.where(abs(x)>.007)[0]
 return x[max(0,i[0]-2304):i[-1]+6500]
ks=sorted(ix); rate=sum(len(take(k,1)) for k in ks[:-1])/SR/52
seg=[]; t=.06
for k in ks:
 x=take(k,rate if k!=ks[-1] else max(1,len(take(k,1))/SR/4.6))
 if k==ks[-1]:assert t<55;t=55.15
 seg.append(dict(x=x,t=t,dur=len(x)/SR));t+=len(x)/SR+.33
print(rate,t,[s['t'] for s in seg]);assert t<60.32
json.dump([s['t'] for s in seg],open('src/timeline.json','w'))
json.dump([dict(s=a,t=s['t']+b) for s in seg for a,b in [('whoosh',-.22),('bass',0),('click',.47)]]+[dict(s='chime',t=56.3)],open('src/events.json','w'))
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
k=int(.22*SR); duck=fftconvolve(duck,np.ones(k)/k,mode="same"); fd=np.minimum(1,t/.6)*np.minimum(1,(TOTAL-t)/1.1); m*=duck*fd*.11
L+=m*.97+V; R+=m*1.03+V
o=np.stack([L,R],1); o*=.7/np.abs(o).max(); write("mix.wav",SR,o.astype(np.float32))
