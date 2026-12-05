#!/usr/bin/env python3
"""Mix for DRACK News · BTC & kuantum. Everything except the voice is synthesised here (numpy + scipy, no samples).

Reads src/timeline.json (scene bounds + Whisper word times) and vo/Lxx.wav; writes out/mix.wav (48 kHz stereo, unmastered).
Master afterwards with tools/master_audio.sh → public/audio/drack_kuantum_mix.flac (−14 LUFS, ≤ −1 dBTP).

Layers: calm ambient pad (D major / B minor, slow chord changes, ducked under the voice), soft whooshes on scene changes,
soft ticks on pills / flip tiles / rows, glass clacks for the dominoes, a shimmer under the progress ring, a soft chime for
"Taproot aktif", a padlock click, and a final chord + chime on the CTA.
"""
import json, os, sys, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
rng = np.random.default_rng(20261205)
T = json.load(open(os.path.join(ROOT, 'src/timeline.json')))
TOTAL = T['total']; N = int(TOTAL * SR) + SR
SC = {s['id']: s for s in T['scenes']}


def W(sid, w, n=0):
    hits = [x for x in SC[sid]['words'] if x['w'].startswith(w)]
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


# —— SFX ——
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


# —— voice ——
V = np.zeros(N); spans = []
for s in T['scenes']:
    x = read_wav(os.path.join(ROOT, 'vo', s['id'] + '.wav')); i = int(s['vo'] * SR)
    x = x[: N - i]; V[i:i + len(x)] += x; spans.append((s['vo'], s['vo'] + len(x) / SR))

# —— ambient pad: slow chords, ducked under voice ——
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
P *= duck * fade * .10
L += P * .95; R += P * 1.05

# —— events ——
for s in T['scenes'][1:]: add(whoosh(.6), s['A'] - .3, .10, pan=rng.uniform(-.3, .3))
add(thump(), W('L01', 'bitcoin'), .25)
f1 = W('L02', '41.400')
for i in range(7): add(flip_tile(), f1 + i * .06 + .14, .16, pan=-.4 + i * .13)
add(tick(1800), W('L02', 'dari'), .10)
add(tick(2600), W('L03', 'bukan'), .10); add(whoosh(.5), W('L03', 'kuantum') - .2, .08)
add(tick(), W('L04', 'rabu'), .12)
for j, w in enumerate(['nsa', 'cisa', 'gedung']): add(thump(), W('L04', w) + .2, .18, pan=(j - 1) * .5)
add(tick(2200), W('L05', 'gemboknya'), .10); add(click(), W('L05', 'kuncinya') + .3, .10, pan=.3)
add(hum(2.6, 110), W('L06', 'komputer'), .06); add(tick(2600), W('L06', 'teori'), .10)
add(tick(1600), W('L07', 'belum'), .12)
for w in ['anthropic', 'nsa']: add(tick(2000), W('L07', w), .09)
f = W('L08', 'rasa')
for i in range(7): add(clack(1500 + i * 60), f + i * .17 + .30, .16, pan=-.5 + i * .16)
add(tick(1800), W('L08', 'likuidasi'), .10); add(tick(2400), W('L08', 'arus'), .10)
add(chime(880, 1.6), W('L09', 'tapi'), .05)
ju, nn = W('L10', 'juni'), W('L10', '90')
add(tick(2000), W('L10', 'tanda'), .10); add(tick(2000), ju, .10)
add(shimmer(nn + .25 - ju), ju + .3, .05); add(tick(2600), W('L10', 'november'), .11)
add(chime(1174.66), W('L10', 'taproot'), .08)
add(tick(2200), W('L11', 'agustus'), .10); add(click(), W('L11', 'standar') + .55, .2)
y12 = W('L12', '2021')
for i in range(4): add(flip_tile(), y12 + i * .06 + .14, .18, pan=-.3 + i * .2)
add(whoosh(.8), W('L12', 'lagi') - .3, .07)
mg = W('L13', 'bermigrasi')
for q in range(11): add(tick(2800 + q * 80, .04), mg + q * .12, .05, pan=rng.uniform(-.6, .6))
add(tick(2000), W('L13', 'siapa'), .10); add(tick(2000), W('L13', 'kapan'), .10)
for w in ['fomc', 'arus', 'kabar']: add(tick(2100), W('L14', w), .10)
add(tick(1800), W('L15', 'angka'), .07)
add(chime(1174.66, 2.6), W('L16', 'follow'), .10); add(chime(1479.98, 2.6), W('L16', 'follow') + .08, .05)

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
