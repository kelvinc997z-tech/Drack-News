"""Build the offline editor, render with Node, then verify the H.264/AAC masters."""
from pathlib import Path
import argparse, json, re, subprocess
from build import build, OUT, ROOT

def check(video):
    metadata=json.loads(subprocess.check_output([
        'ffprobe','-v','error','-show_streams','-show_format','-of','json',str(video)]))
    streams={s['codec_type']:s for s in metadata['streams']}
    v=streams['video']
    spec=v['codec_name'],v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames'])
    if spec!=('h264',1080,1920,'30/1',1800) or streams['audio']['codec_name']!='aac':
        raise ValueError(f'Unexpected audio or video format for {video.name}')
    if any(abs(float(s['duration'])-60)>.04 for s in [v,streams['audio'],metadata['format']]):
        raise ValueError(f'Expected a 60 second master for {video.name}')
    subprocess.run(['ffmpeg','-nostdin','-v','error','-xerror','-i',str(video),'-f','null','-'],check=True)
    print(video.name,'OK',*spec,'+ AAC',flush=True)

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('projects',nargs='+',help='btc, hormuz, or an exported JSON file')
    parser.add_argument('--check-only',action='store_true')
    args=parser.parse_args()
    if not args.check_only:
        build()
        subprocess.run(['node','test.cjs'],cwd=ROOT,check=True)
    for item in args.projects:
        if item not in ('btc','hormuz'): item=str(Path(item).resolve(strict=True))
        if not args.check_only:
            subprocess.run(['node','render.cjs',item],cwd=ROOT,check=True)
        name=re.sub(r'[^A-Za-z0-9_-]','_',Path(item).stem)
        check(OUT/f'Drack-News-{name}.mp4')
