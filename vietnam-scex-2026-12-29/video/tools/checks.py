"""Self-checks for a rendered episode. Run: <python with numpy, PIL, faster-whisper> tools/checks.py [all|numbers|loudness|cuts|sync|safe|sheet] [--video path]
  numbers   every number in episode/lines.json "text" appears in episode/facts.md (no number on air without a source row)
  loudness  integrated loudness and true peak of the video's audio (target -14 LUFS, at most -1 dBTP)
  cuts      hard cuts from the luma track: largest jump, smallest spacing (at least 1.26 s, the reference's minimum), and
            flash windows (three or more big jumps inside 1 s; must be 0)
  sync      Whisper on the final audio against the keyword timings (median and p90 offset; outliers after pauses are normal)
  safe      edge energy outside the IG safe area (x 60-960, y 220-1540) on one frame per shot; prints shots with content outside
  sheet     contact sheets (out/sheet_mid.jpg at 70% of each shot, out/sheet_end.jpg 0.12 s before each cut) for a visual pass
Needs ffmpeg 7 on PATH. Exit 1 if a hard limit fails."""
import sys, os, re, json, subprocess, statistics as st
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from episode import META, LINES, EP, ROOT, load, path

SAFE = (60, 220, 960, 1540); MIN_CUT = 1.26
args = [a for a in sys.argv[1:] if not a.startswith('--')]
what = args[0] if args else 'all'
VIDEO = path(sys.argv[sys.argv.index('--video') + 1]) if '--video' in sys.argv else path(META['output']['video'])
fail = 0
def run(cmd): return subprocess.run(cmd, capture_output=True, text=True).stderr


def shots():                                           # cut times, as the mix reads them from episode/shots.tsx
    T = load('timeline.json'); SC = {s['id']: s for s in T['scenes']}
    nw = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    def W(l, w, n=0):
        ws = SC[l]['words']; ex = [x for x in ws if nw(x['w']) == nw(w)]
        h = ex if len(ex) > n else [x for x in ws if x['w'].lower().startswith(w.lower())]; return h[n]['t0']
    src = open(os.path.join(EP, 'shots.tsx')).read()
    out = []
    for sid, l, w, off in re.findall(r"\{ id: '(S\w+)', at: cut\('(\w+)'(?:, '([^']+)')?\)(?: - ([\d.]+))?", src):
        out.append((sid, (W(l, w) - .1 if w else SC[l]['A']) - float(off or 0)))
    return out, T['total']


def numbers():
    global fail
    facts = open(os.path.join(EP, 'facts.md'), encoding='utf-8').read()
    canon = lambda s: re.sub(r'[.,]', '', s)
    have = {canon(x) for x in re.findall(r'\d[\d.,]*\d|\d', facts)}
    miss = [(L['id'], n) for L in LINES for n in re.findall(r'\d[\d.,]*\d|\d', L['text']) if canon(n) not in have]
    print('numbers: all script numbers found in facts.md' if not miss else f'numbers: MISSING in facts.md: {miss}'); fail += bool(miss)


def loudness():
    global fail
    o = run(['ffmpeg', '-nostats', '-i', VIDEO, '-af', 'ebur128=peak=true', '-f', 'null', '-'])
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', o)[-1]); P = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', o)[-1])
    ok = abs(I + 14) <= .5 and P <= -1.0; fail += not ok
    print(f'loudness: {I} LUFS, true peak {P} dBTP', 'OK' if ok else 'FAIL (target -14 LUFS, at most -1 dBTP)')


def cuts():
    global fail
    tmp = path('out/.yavg.txt')
    subprocess.run(['ffmpeg', '-v', 'error', '-i', VIDEO, '-vf', f'scale=108:192,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file={tmp}', '-f', 'null', '-'])
    y = [float(m) for m in re.findall(r'YAVG=([\d.]+)', open(tmp).read())]; os.remove(tmp)
    fps = META.get('fps', 30)
    c = [(i / fps, y[i] - y[i - 1]) for i in range(1, len(y)) if abs(y[i] - y[i - 1]) > 60]
    g = [c[i][0] - c[i - 1][0] for i in range(1, len(c))]
    fl = sum(1 for i in range(len(c) - 2) if c[i + 2][0] - c[i][0] < 1.0)
    ok = (not g or min(g) >= MIN_CUT) and fl == 0; fail += not ok
    print(f'cuts: {len(c)} hard cuts, largest jump {round(max(abs(x[1]) for x in c)) if c else 0}, smallest spacing {round(min(g), 2) if g else "-"} s, flash windows {fl}', 'OK' if ok else 'FAIL')


def sync():
    from faster_whisper import WhisperModel
    wav = path('out/.sync16k.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VIDEO, '-ac', '1', '-ar', '16000', wav])
    m = WhisperModel(META.get('asr', {}).get('model', 'small'), device='cpu', compute_type='int8')
    segs, _ = m.transcribe(wav, language=META.get('language', 'en'), word_timestamps=True, vad_filter=True); os.remove(wav)
    hw = [(re.sub(r'[^\w]', '', w.word.lower()), w.start) for s in segs for w in s.words]
    tw = [(re.sub(r'[^\w]', '', w['w'].lower()), w['t0']) for s in load('timeline.json')['scenes'] for w in s['words']]
    d = []; j = 0
    for w, t in tw:
        for k in range(j, min(j + 6, len(hw))):
            if hw[k][0] and hw[k][0] == w: d.append(hw[k][1] - t); j = k + 1; break
    a = sorted(abs(x) for x in d)
    print(f'sync: {len(d)} of {len(tw)} words matched, median {st.median(d):.3f} s, p90 {a[int(.9 * len(a))]:.3f} s, max {a[-1]:.2f} s')


def frame(t):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', VIDEO, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True)
    return np.frombuffer(r.stdout, np.uint8).reshape(1920, 1080).astype(np.float32)


def safe():
    global fail
    S, total = shots(); bad = []
    for k, (sid, at) in enumerate(S):
        end = S[k + 1][1] if k + 1 < len(S) else total
        g = frame(max(at, end - .15))
        e = np.abs(np.diff(g, axis=1))[:-1, :] + np.abs(np.diff(g, axis=0))[:, :-1]    # edge energy: text and object outlines
        m = np.ones_like(e, bool); m[SAFE[1]:SAFE[3], SAFE[0]:SAFE[2]] = False
        n = int((e[m] > 60).sum())
        if n > 40: bad.append((sid, n))
    fail += bool(bad)
    print('safe: no content outside the IG safe area' if not bad else f'safe: content outside the safe area (shot, edge pixels): {bad}')


def sheet():
    from PIL import Image
    S, total = shots()
    for name, pick in [('mid', lambda a, b: a + (b - a) * .7), ('end', lambda a, b: max(a, b - .12))]:
        tiles = []
        for k, (sid, at) in enumerate(S):
            end = S[k + 1][1] if k + 1 < len(S) else total
            r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{pick(at, end):.3f}', '-i', VIDEO, '-frames:v', '1', '-vf', 'scale=216:384', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
            tiles.append(Image.frombytes('RGB', (216, 384), r.stdout))
        cols = 10; rows = (len(tiles) + cols - 1) // cols; im = Image.new('RGB', (216 * cols, 384 * rows))
        for i, t in enumerate(tiles): im.paste(t, ((i % cols) * 216, (i // cols) * 384))
        im.save(path(f'out/sheet_{name}.jpg'), quality=85); print(f'sheet: out/sheet_{name}.jpg ({len(tiles)} shots)')


for name, f in [('numbers', numbers), ('loudness', loudness), ('cuts', cuts), ('sync', sync), ('safe', safe), ('sheet', sheet)]:
    if what in ('all', name): f()
sys.exit(1 if fail else 0)
