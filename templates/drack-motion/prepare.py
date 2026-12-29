"""Rebuild the two offline examples from the news desk's source bundles."""
import argparse, json, re, subprocess, datetime
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw

ROOT=Path(__file__).parent
A=ROOT/'assets'
RATE=48000

def dump(file, data):
    (A/file).write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')

def map_data(file):
    # Clip land polygons to the context map. Dots are sampled from the global land mask.
    mask=Image.new('1',(3600,1800)); draw=ImageDraw.Draw(mask)
    def clip(poly,k,bound,sign):
        out=[]
        for prev,pt in zip(poly[-1:]+poly[:-1],poly):
            a,b=[sign*(p[k]-bound) for p in (prev,pt)]
            if (a>=0)!=(b>=0):
                out.append([round(u+(v-u)*a/(a-b),4) for u,v in zip(prev,pt)])
            if b>=0: out.append(pt)
        return out
    land=[]
    for feature in json.loads(file.read_text())['features']:
        geom=feature['geometry']
        for poly in (geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]):
            for i,ring in enumerate(poly):
                draw.polygon([(10*(x+180),10*(90-y)) for x,y in ring],fill=int(i==0))
                if i: continue
                for spec in [(0,44,1),(0,69,-1),(1,13,1),(1,37,-1)]: ring=clip(ring,*spec)
                if len(ring)>=3: land.append([[round(x,4),round(y,4)] for x,y in ring])
    dots=[[x,y] for y in range(-86,89,2) for x in range(-180,180,2) if mask.getpixel(((x+180)*10,(90-y)*10))]
    dump('earth.json',dict(dots=dots,land=land))

def audio(folder,key,durations):
    # All timing is on the same 30 fps clock as the video. Keep the original voice at 1x.
    assert sum(durations)==60
    mix=np.zeros(RATE*60); cues=[]; t=0
    rng=np.random.default_rng(2501)
    for i,dur in enumerate(durations):
        path=folder/'voice'/str(i)
        a=json.loads(path.with_suffix('.json').read_text())
        voice=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(path.with_suffix('.mp3')),'-ar',str(RATE),'-ac','1','-f','f32le','-']),dtype='<f4')
        lag=.28
        assert len(voice)/RATE+lag<dur
        start=round((t+lag)*RATE)
        mix[start:start+len(voice)]+=voice
        line=''.join(a['characters']); words=[]
        for w in re.finditer(r'\S+',line):
            words.append([round(lag+a['character_start_times_seconds'][w.start()],3),round(lag+a['character_end_times_seconds'][w.end()-1],3),w[0]])
        cues.append(words)
        # Short tonal ident and filtered, upward swish on the cuts.
        x=np.arange(RATE*2)/RATE
        f=[164.81,246.94,293.66,220,246.94,329.63][i]
        bell=(np.sin(2*np.pi*f*x)+.45*np.sin(2*np.pi*f*2.01*x))*np.exp(-x*5)*np.minimum(x*110,1)
        impact=np.sin(2*np.pi*(48*x-3*np.exp(-15*x)))*np.exp(-x*8)
        mix[t*RATE:(t+2)*RATE]+=.042*bell+.084*impact
        if i:
            n=int(.46*RATE)
            airy=np.convolve(rng.normal(size=n),np.hanning(15)/7,'same')*np.hanning(n)**2
            mix[t*RATE-n//2:t*RATE+n//2]+=.055*airy
        t+=dur
    # Original rhythmic underscore, quiet below the narration.
    for beat in range(120):
        x=np.arange(int(RATE*.5))/RATE
        freq=[82.41,61.74,73.42,55][beat//8%4]
        if beat%4==3: freq*=2
        note=np.sin(2*np.pi*freq*x)+.3*np.sin(2*np.pi*freq*1.5*x)
        note*=np.minimum(x*68,1)*np.exp(-x*6)*np.minimum((.5-x)*45,1)
        mix[beat*len(x):(beat+1)*len(x)]+=note*(.024 if beat%2==0 else .012)
    mix[-RATE:]*=np.linspace(1,0,RATE)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(RATE),'-ac','1','-i','pipe:0','-af','loudnorm=I=-15:TP=-2:LRA=8','-ar',str(RATE),'-b:a','128k',str(A/(key+'.mp3'))],input=mix.astype('<f4').tobytes(),check=True)
    return cues

def prepare(source):
    map_data(source/'drack-earth.json')
    folder=source/'bitcoin-recap-2026'
    rows={r[0]:r for f in ['p1','p2'] for r in json.loads((folder/(f+'.json')).read_text())}
    bars=[]
    for i in range(361):
        stamp=1767225600+i*86400
        _,low,high,op,close,_=rows[stamp]
        bars.append([str(datetime.datetime.fromtimestamp(stamp,datetime.timezone.utc).date()),op,high,low,close])
    assert bars[0][1]==87497.95 and bars[-1][4]==49249.08
    assert max(range(361),key=lambda i:bars[i][2])==13
    assert min(range(361),key=lambda i:bars[i][3])==338
    dump('btc.json',bars)
    for key,folder,durations in [('btc',folder,[9,8,8,9,12,14]),('hormuz',source/'hormuz-drack-news',[10,9,11,10,13,7])]:
        dump(key+'-words.json',audio(folder,key,durations))

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('source',type=Path)
    prepare(parser.parse_args().source)
