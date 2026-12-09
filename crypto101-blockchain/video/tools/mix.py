#!/usr/bin/env python3
"""Episode mix. The music pad is synthesised here (numpy + scipy). Sound effects play the ElevenLabs Sound Effects files in
episode/sfx_lib (made once by tools/sfx_gen.py) and fall back to a synthesised version of the same name when a file is missing.

Reads episode/build/timeline.json (line and word times), episode/build/wav/<id>.wav, episode/shots.tsx (cut times) and
episode/sfx.json (sound events on words); writes out/mix.wav (48 kHz stereo, unmastered).
Master afterwards: sh tools/master_audio.sh out/mix.wav public/<meta.output.audio> (-14 LUFS, at most -1 dBTP).
Kept sparse like the reference: a quiet pad under the voice, soft whooshes on cuts, soft ticks and flips when something lands.
"""
import json, os, sys, wave
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from episode import ROOT, EP, WAV, load
SR = 48000
rng = np.random.default_rng(20261205)
T = load('timeline.json')
TOTAL = T['total']; N = int(TOTAL * SR) + SR
SC = {s['id']: s for s in T['scenes']}


def W(sid, w, n=0):                  # same rule as W in src/ui.tsx: exact word first, else prefix
    nw = lambda s: ''.join(c for c in s.lower() if c.isalnum())
    ws = SC[sid]['words']; exact = [x for x in ws if nw(x['w']) == nw(w)]
    hits = exact if len(exact) > n else [x for x in ws if x['w'].lower().startswith(w.lower())]
    return hits[n]['t0']


def read_wav(p):
    with wave.open(p) as f:
        sr, ch, sw = f.getframerate(), f.getnchannels(), f.getsampwidth()
        x = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16 if sw == 2 else np.int32).astype(np.float64)
    x /= 32768.0 if sw == 2 else 2147483648.0
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    if sr != SR:  # 44.1 → 48 kHz, polyphase
        from math import gcd
        from scipy.signal import resample_poly
        q = gcd(SR, sr); x = resample_poly(x, SR // q, sr // q)
    return x


def env_adsr(n, a=.01, r=.2):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4)); return e


def onepole_lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a) * x[i] + a * s; y[i] = s
    return y


def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR)
    X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)


L = np.zeros(N); R = np.zeros(N)


def add(x, t, g=1.0, pan=0.0):
    i = int(t * SR); x = x[: max(0, N - i)]
    gl, gr = np.cos((pan + 1) * np.pi / 4) * np.sqrt(2), np.sin((pan + 1) * np.pi / 4) * np.sqrt(2)
    L[i:i + len(x)] += x * g * gl; R[i:i + len(x)] += x * g * gr


# SFX
def tick(f=2400, d=.05):
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * .6 + bandnoise(n, 3000, 9000) * .25) * np.exp(-t / (d / 5))


def flip_tile():
    n = int(.06 * SR); t = np.arange(n) / SR
    return (bandnoise(n, 1500, 7000) * .7 + np.sin(2 * np.pi * 900 * t) * .3) * np.exp(-t / .008)


def whoosh(d=.7):
    n = int(d * SR); t = np.arange(n) / SR; x = bandnoise(n, 300, 6000)
    e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    lp = onepole_lp(x, 2500) * .7 + x * .3
    return lp * e


def clack(f=1700):
    n = int(.12 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * .5 + np.sin(2 * np.pi * f * 2.76 * t) * .2 + bandnoise(n, 2000, 8000) * .3) * np.exp(-t / .018)


def thump():
    n = int(.25 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (70 + 60 * np.exp(-t / .03)) * t) * np.exp(-t / .07)


def chime(f0=1174.66, d=2.2):
    n = int(d * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for k, a in [(1, 1), (2.0, .35), (3.01, .15), (4.2, .06)]: y += a * np.sin(2 * np.pi * f0 * k * t) * np.exp(-t / (d / (2 + k)))
    return y * np.minimum(1, t / .004) / 1.6


def click():
    n = int(.09 * SR); t = np.arange(n) / SR
    return (bandnoise(n, 1200, 9000) * np.exp(-t / .006) + .5 * np.sin(2 * np.pi * 480 * t) * np.exp(-t / .02))


def shimmer(d):
    n = int(d * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for f in [1760, 2217.46, 2637.02, 3520]:
        y += np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * (.5 + .5 * np.sin(2 * np.pi * rng.uniform(3, 7) * t))
    return y / 4 * np.sin(np.pi * t / d) ** 2


def hum(d, f=110):
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2.01 * t)) * np.sin(np.pi * t / d) ** 2 * (.7 + .3 * np.sin(2 * np.pi * 4 * t))


# Voice
V = np.zeros(N); spans = []
for s in T['scenes']:
    x = read_wav(os.path.join(WAV, s['id'] + '.wav')); i = int(s['vo'] * SR)
    x = x[: N - i]; V[i:i + len(x)] += x; spans.append((s['vo'], s['vo'] + len(x) / SR))

# Ambient pad: slow chords, ducked under the voice
def pad():
    t = np.arange(N) / SR; y = np.zeros(N)
    D = lambda m: 440 * 2 ** ((m - 69) / 12)
    chords = [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 61]]  # D, Bm, G, A (voiced low)
    seg = 8.0
    for ci in range(int(TOTAL / seg) + 2):
        ch = chords[ci % 4]; a, b = ci * seg - 1.5, (ci + 1) * seg + 1.5
        m = (t >= a) & (t < b)
        if not m.any(): continue
        tt = t[m] - a; e = np.sin(np.pi * np.clip(tt / (b - a), 0, 1)) ** 1.5
        for k, mi in enumerate(ch):
            f = D(mi); det = 1 + .0015 * (k - 1.5)
            y[m] += e * (np.sin(2 * np.pi * f * det * tt + k) + .25 * np.sin(2 * np.pi * f * 2 * tt + k * 2)) * .25
    return y

P = pad()
duck = np.ones(N)
for a, b in spans:
    i0, i1 = int((a - .15) * SR), int((b + .25) * SR); duck[max(0, i0):i1] = .45
k = int(.25 * SR); duck = np.convolve(duck, np.ones(k) / k, mode='same')
fade = np.ones(N); fi = int(2.5 * SR); fade[:fi] = np.linspace(0, 1, fi)
end = int((TOTAL - 1.2) * SR); fade[end:] = np.linspace(1, 0, N - end)
P *= duck * fade * .07
L += P * .95; R += P * 1.05

# Events. Cut times are read from episode/shots.tsx (entries written as cut('L04', 'word') [- offset]) so the whooshes land on the real cuts.
import re
def cut_times():
    src = open(os.path.join(EP, 'shots.tsx')).read()
    out = []
    for sid, l, w, off in re.findall(r"\{ id: '(S\w+)', at: cut\('(\w+)'(?:, '([^']+)')?\)(?: - ([\d.]+))?", src):
        out.append((W(l, w) - .1 if w else SC[l]['A']) - float(off or 0))
    return out
SOUNDS = dict(tick=tick, flip_tile=flip_tile, clack=clack, thump=thump, chime=chime, click=click, shimmer=shimmer, hum=hum)

# Library effects: decode each mp3 once (ffmpeg), normalise to a peak of .8, cycle through the variants of a name so repeats differ.
import glob, subprocess
LIBDIR = os.path.join(EP, 'sfx_lib'); LIBWAV = os.path.join(EP, 'build', 'sfx'); os.makedirs(LIBWAV, exist_ok=True)
def lib_variants(name):
    out = []
    for f in sorted(glob.glob(os.path.join(LIBDIR, name + '.mp3')) + glob.glob(os.path.join(LIBDIR, name + '_[0-9].mp3'))):
        w = os.path.join(LIBWAV, os.path.basename(f)[:-4] + '.wav')
        if not os.path.exists(w) or os.path.getmtime(w) < os.path.getmtime(f):
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f, '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', w], check=True)
        x = read_wav(w); out.append(x / (np.abs(x).max() + 1e-9) * .8)
    return out
_count = {}
def lib_sound(name, synth):
    v = lib_variants(name)
    if not v: return synth
    def play(*args):
        k = _count.get(name, 0); _count[name] = k + 1; x = v[k % len(v)].copy()
        if name in ('shimmer', 'hum') and args:                     # args[0] is a length in seconds: trim with a short fade
            n = min(len(x), int(args[0] * SR)); x = x[:n]; m = min(n, int(.15 * SR)); x[n - m:] *= np.linspace(1, 0, m)
        return x
    return play
SOUNDS = {k: lib_sound(k, fn) for k, fn in SOUNDS.items()}
_whoosh = lib_sound('whoosh', None)
for c in cut_times()[1:]: add(_whoosh(.45) if _whoosh else whoosh(.45), c - .22, .05, pan=rng.uniform(-.3, .3))
for e in json.load(open(os.path.join(EP, 'sfx.json')))['events']:
    t0 = W(*e['at']) + e.get('offset', 0)
    for r in range(e.get('repeat', 1)):
        args = [W(*x['until']) + x.get('plus', 0) - W(*e['at']) if isinstance(x, dict) else x + r * (e.get('argsStep') or [0] * 9)[k]
                for k, x in enumerate(e.get('args', []))]
        snd = SOUNDS[e['sound']](*args)                      # synthesise first, then draw a random pan (keeps the seeded noise order)
        p = e.get('pan', 0.0); pan = rng.uniform(*p) if isinstance(p, list) else p + r * e.get('panStep', 0)
        add(snd, t0 + r * e.get('step', 0), e['gain'], pan=pan)

# voice on top (centre)
L += V; R += V
mx = max(np.abs(L).max(), np.abs(R).max()); g = .7 / mx
out = np.stack([L, R], 1) * g
out = out[: int(TOTAL * SR)]
os.makedirs(os.path.join(ROOT, 'out'), exist_ok=True)
p = os.path.join(ROOT, 'out', 'mix.wav')
with wave.open(p, 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR)
    f.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
print('wrote', p, f'{len(out) / SR:.2f}s')
