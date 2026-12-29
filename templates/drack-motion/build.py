"""Produce a self-contained HTML editor (no CDN, network or credentials)."""
import base64, json
from pathlib import Path

ROOT=Path(__file__).resolve().parent
A=ROOT/'assets'
B=ROOT.parents[1]/'brand/logo'
OUT=ROOT/'out'
def embed(path,mime):
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
def read(folder,name):
    return (folder/name).read_text(encoding='utf-8')
def build():
    OUT.mkdir(exist_ok=True)
    data=dict(earth=json.loads(read(A,'earth.json')),bars=json.loads(read(A,'btc.json')),
              words={k:json.loads(read(A,k+'-words.json')) for k in ['btc','hormuz']},
              audio={k:embed(A/(k+'.mp3'),'audio/mpeg') for k in ['btc','hormuz']},
              images={k:embed(path,'image/png') for k,path in [
                ('brand',B/'drack-news-horizontal-dark@2x.png'),('mark',B/'drack-news-icon.png'),
                ('bitcoin',A/'bitcoin.png'),('coinbase',A/'coinbase.png')]})
    fonts=''.join('@font-face{font-family:Montserrat;font-weight:%s;src:url(%s)}'%(weight,embed(B/f'montserrat-latin-{weight}-normal.woff2','font/woff2')) for weight in [500,700])
    script='const DATA='+json.dumps(data,separators=(',',':'))+';\n'+'\n'.join(read(ROOT,f) for f in ['core.js','scene.js','project.js','studio.js','export.js'])
    html=read(ROOT,'index.html').replace('/*STYLE*/',fonts+read(ROOT,'studio.css')).replace('/*SCRIPT*/',script)
    html+='\n<!-- '+read(B,'OFL-Montserrat.txt').replace('--','—')+' -->'
    path=OUT/'Drack-News-Studio.html'
    path.write_text(html,encoding='utf-8')
    return path
if __name__=='__main__': print(build())
