"""DRACK News · "Bitcoin anjlok 3 hari" · score + foley + voice → out/mix.wav (48 kHz stereo; mux.sh brings it to −14 LUFS).
Adapted from the news-package library demo's mixer (technique only): sampled orchestra (VSCO 2 CE / VCSL, CC0) + synthesised foley.
Score: D-minor news theme, 120 BPM, beat 0 = end of the sting. Sections follow the shots in events.json:
cold open drone+pulse → sting tutti → rundown full theme → item 1 (policy) pizzicato + horns, drone after the stamp →
item 2 (markets) violins down an octave, tremolo, heartbeat kick, one beat of silence before the $50.000 break, heaviest hit →
item 3 thinner theme → recap → teaser lifts to F major → end-card tutti (D major) and ring-out.
Run: $LIB/.venv/bin/python mix.py"""
import json, os, sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB', os.path.abspath(os.path.join(HERE, '../..')))
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
import sfx as X
import sampler as S

SR = X.SR
EVD = json.load(open(os.path.join(HERE, 'events.json')))
DUR, EV = EVD['dur'], EVD['ev']
N = int(DUR * SR) + SR
music = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32); vo = np.zeros((N, 2), np.float32)
tt = np.arange(N) / SR

SHOT = {e['id']: (e['t'], e['b']) for e in EV if e['type'] == 'shot'}
BREAK = next(e['t'] for e in EV if e['type'] == 'break')
STAMP = next(e['t'] for e in EV if e['type'] == 'stamp')
T0 = SHOT['03'][0]; B = .5
def bt(k): return T0 + k * B
END = SHOT['17'][0]

NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11, 'Bb': 10, 'F#': 6, 'C#': 1}
def triad(ch, octv):
    q = 'm' if ch.endswith('m') else ''; root = ch.rstrip('m')
    r = 12 * (octv + 1) + NOTE[root]; return [r, r + (3 if q == 'm' else 4), r + 7]

SIL = (BREAK - .5, BREAK)                 # one beat of silence before the break
DRONE = (STAMP, SHOT['07'][0])            # held drone after the verdict stamp
def state(t):
    if t < SHOT['02'][0]: return 'cold'
    if t < T0: return 'sting'
    if SIL[0] <= t < SIL[1] or DRONE[0] <= t < DRONE[1]: return 'off'
    if t < SHOT['04'][0]: return 'full'
    if t < SHOT['07'][0]: return 'sparse'
    if t < SHOT['13'][0]: return 'tense'
    if t < SHOT['15'][0]: return 'mid'
    if t < SHOT['16'][0]: return 'full'
    if t < END: return 'lift'
    return 'end'
CYC = {'full': ['Dm', 'Bb', 'F', 'C'], 'sparse': ['Dm', 'Gm', 'Bb', 'A'], 'tense': ['Gm', 'A', 'Dm', 'Bb'], 'mid': ['Dm', 'Bb', 'Gm', 'A'],
       'lift': ['F', 'Bb', 'C', 'F'], 'off': ['Dm'] * 4}
NOTE['Gm'] = 7
def chord(bar, st): c = CYC.get(st, CYC['full']); return c[bar % 4]

M = []
def ev(t, inst, pitch, dur, vel, pan=0, gain=1.0, **kw): M.append(dict(t=t, inst=inst, pitch=pitch, dur=dur, vel=vel, pan=pan, gain=gain, **kw))
stab = lambda t, notes, v=.9, d=.35: [ev(t, ins, n + o, d, v, pan, g) for ins, o, pan, g in [('trumpet_stac', 12, .15, .9), ('horn_stac', 0, -.2, 1.0), ('trombone_stac', -12, .05, 1.0)] for n in notes]

# —— cold open: low drone + hit ——
ev(0.0, 'timpani', 'D3', 1.2, .85, 0, 1.1); ev(0.0, 'bass_drum', None, None, .7, 0, .9)
ev(0.0, 'cellos', 38, SHOT['02'][0] - .1, .32, -.1, .5, attack=.6, release=.5); ev(0.0, 'contrabass', 26, SHOT['02'][0] - .1, .32, .1, .5, attack=.6, release=.5)
ev(2.5, 'violins_trem', 62, 4.2, .2, .2, .3, attack=1.0, release=.6)
# —— sting ——
ts = SHOT['02'][0]
for i, p in enumerate([62, 65, 69, 74]): ev(ts + i * .02, 'violins_trem', p, .42, .25 + i * .05, (i - 1.5) * .2, .5, attack=.35)
stab(ts + .4, [62, 65, 69], .95, .5)
ev(ts + .4, 'timpani', 'D3', 1, .95, 0, 1.3); ev(ts + .4, 'bass_drum', None, None, .9, 0, 1.1); ev(ts + .4, 'crash', None, None, .7, .1, .7)
for i, p in enumerate([74, 81, 77, 86]): ev(ts + .82 + i * .1, 'glockenspiel', p, .6, .55, .3 - i * .2, .7)

# —— theme on the grid ——
nbars = int((END - T0) / 2) + 1
for bar in range(nbars):
    tb = bt(bar * 4)
    if tb >= END: break
    st0 = state(tb + .6); tri = triad(chord(bar, st0), 3)
    pat = [tri[0] + 12, tri[2] + 12, tri[0] + 24, tri[2] + 12]
    for k in range(8):  # spiccato violins, eighths
        t = tb + k * B / 2; st = state(t)
        if st in ('off', 'cold', 'sting', 'end') or t >= END: continue
        if st == 'sparse' and k % 2: continue
        v = (.42 if k % 2 == 0 else .32) * (.8 if st in ('sparse', 'mid') else 1)
        ev(t, 'violins_spic', pat[k % 4] - (12 if st == 'tense' else 0), .2, v, .25, .55)
    for k in range(4):  # pizzicato bass on the beat
        t = tb + k * B; st = state(t)
        if st in ('off', 'cold', 'sting', 'end') or t >= END: continue
        ev(t, 'contrabass_pizz', tri[0] - 12, .4, .72 if k == 0 else .5, -.1, .9)
        if st == 'sparse' and k in (0, 2): ev(t, 'cellos_pizz', tri[1], .4, .45, .2, .5)
    if st0 in ('full', 'sparse', 'mid', 'lift'):
        ev(tb, 'horn', tri[1], 2.0, .3, -.25, .5, attack=.25); ev(tb, 'horn', tri[2], 2.0, .28, .25, .45, attack=.25)
    if st0 == 'tense' and not (SIL[0] - 2 < tb < SIL[1]):
        ev(tb, 'violins_trem', tri[0] + 12, 2.0, .3, -.2, .45, attack=.2); ev(tb, 'violins_trem', tri[2] + 12, 2.0, .28, .2, .4, attack=.2)
    for k in range(4):  # drums
        t = tb + k * B; st = state(t)
        if st in ('off', 'cold', 'sting', 'end') or t >= END: continue
        if st == 'tense': ev(t, 'bass_drum', None, None, .5, 0, .7)          # heartbeat, four on the floor
        elif st == 'sparse':
            if k == 0: ev(t, 'bass_drum', None, None, .4, 0, .55)
        else:
            if k in (0, 2): ev(t, 'bass_drum', None, None, .55, 0, .7)
            if k in (1, 3) and st != 'mid': ev(t, 'snare2', None, None, .35, .1, .35)

# —— signature hits ——
for e in EV:
    if e['type'] == 'row': ev(e['t'], 'glockenspiel', [74, 77, 81][int(e['t'] * 2) % 3], .5, .5, .2, .55)
    if e['type'] == 'cut': ev(e['t'], 'timpani', 'D3', 1, .65, 0, .85)
    if e['type'] == 'wipe' and e['t'] > T0: ev(e['t'] + .15, 'timpani', 'D3', 1, .7, 0, .9)
stab(SHOT['04'][0], [62, 65, 69], .7, .3)
# the break: heaviest hit of the film
stab(BREAK, [50, 53, 57], 1.0, .7); ev(BREAK, 'timpani', 'D2', 1.2, 1.0, 0, 1.4); ev(BREAK, 'crash', None, None, .8, -.1, .8); ev(BREAK, 'bass_drum', None, None, 1.0, 0, 1.2)
for i in range(14): ev(BREAK + 1.0 + i * .06, 'timpani', 'A2', .3, .25 + i * .03, 0, .5)
# drone after the verdict stamp (no brass on the stamp: keep the voice clear)
ev(STAMP + .05, 'cellos', 38, DRONE[1] - STAMP - .2, .4, -.1, .55, attack=.3, release=.4); ev(STAMP + .05, 'contrabass', 26, DRONE[1] - STAMP - .2, .4, .1, .5, attack=.3, release=.4)
ev(STAMP + .05, 'horn', 50, DRONE[1] - STAMP - .3, .25, 0, .35, attack=.5)
ev(STAMP, 'tubular_bells', 'D4', 2, .45, .2, .35)
# teaser lift to F major
tl = SHOT['16'][0]; stab(tl + .1, [65, 69, 72], .8, .35)
for i, n in enumerate([77, 81, 84]): ev(tl + .25 + i * .1, 'glockenspiel', n, .6, .5, -.2 + i * .2, .55)
# end card: roll → D-major tutti, ring out
for i in range(10): ev(END - .5 + i * .05, 'timpani', 'A2', .3, .35 + i * .05, 0, .6)
for ins, ns, g in [('trumpet', [74, 78, 81], .7), ('horn', [62, 66, 69], .8), ('trombone', [50, 57], .8), ('violins', [74, 78, 81, 86], .5), ('cellos', [38, 50], .7)]:
    for n in ns: ev(END, ins, n, 3.2, .78, 0, g, attack=.02, release=1.6)
ev(END, 'timpani', 'D3', 1, 1.0, 0, 1.3); ev(END, 'crash', None, None, .8, 0, .8); ev(END, 'tubular_bells', 'D5', 3, .7, .2, .6); ev(END, 'bass_drum', None, None, 1.0, 0, 1.1)
for i, p in enumerate([74, 78, 81, 86]): ev(END + .35 + i * .09, 'glockenspiel', p, .8, .5, -.3 + i * .2, .55)
ev(END + 2.5, 'cellos', 38, DUR - END - 3, .3, -.1, .45, attack=.8, release=1.0); ev(END + 2.5, 'horn', 62, DUR - END - 3, .22, .1, .35, attack=.8, release=1.0)

music += S.render(M, DUR + 1, master=False)[:N]

# synth pulse (16th-note saw, low-passed): cold open, full and tense sections
def saw(f, d): t = X.t_(d); return 2 * ((t * f) % 1) - 1
pulse = np.zeros((N, 2), np.float32)
k16 = 0; t = 0.5
while t < END:
    st = state(t)
    if st in ('cold', 'full', 'tense'):
        bar = int((t - T0) // 2) if t >= T0 else 0
        f = 440 * 2 ** ((12 * 3 + NOTE[chord(bar, st).rstrip('m')] - 69) / 12)
        x = saw(f, .11) * X.env_exp(.11, .045); x = X.lp(x, 1100 if st == 'tense' else (700 if st == 'cold' else 900))
        X.add(pulse, x.astype(np.float32), t, (.10 if st == 'cold' else .16) * (1.0 if k16 % 4 else .6))
    t += B / 4; k16 += 1
music += pulse
music = S.room(music, .35, .14)

# —— ambience ——
amb = np.zeros((N, 2), np.float32)
def bed(a, b, x, g):
    n0, n1 = int(a * SR), min(N, int(b * SR)); seg = x[:n1 - n0] * g
    fade = np.minimum(1, np.minimum(np.arange(len(seg)) / (.3 * SR), (len(seg) - np.arange(len(seg))) / (.3 * SR)))
    amb[n0:n1] += (seg * fade)[:, None]
a4, b4 = SHOT['04']; bed(a4, b4, X.norm(X.lp(X.noise(b4 - a4 + .1), 900), .5), .05)   # soft air under the map

# —— foley (all synthesised here from filtered noise, sines and clicks; no recordings) ——
R = np.random.default_rng(11)
f32 = lambda x: np.asarray(x, np.float32)
beds = np.zeros((N, 2), np.float32)      # continuous textures: ducked under the voice harder than one-shots
def env_ar(d, a, r):                       # linear attack, exponential release
    t = X.t_(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / r)
def sweep_bp(d, f0, f1, q=.35):            # noise through a band-pass whose centre glides f0 → f1 (block-wise)
    x = X.noise(d); out = np.zeros_like(x); blk = int(.01 * SR)
    for i in range(0, len(x), blk):
        c = f0 * (f1 / f0) ** (i / len(x)); lo, hi = c * (1 - q), min(c * (1 + q), SR / 2 - 100)
        seg = x[max(0, i - 4 * blk): i + blk]; out[i:i + blk] = X.bp(seg, lo, hi)[-len(out[i:i + blk]):]
    return out
def woosh(d=.45, v=1.0, up=True):          # wipe: air sweep + low swish body
    x = sweep_bp(d, 400 if up else 4000, 4000 if up else 400) * np.sin(np.pi * X.t_(d) / d) ** 2
    body = X.lp(X.noise(d), 300) * np.sin(np.pi * X.t_(d) / d) ** 3
    return f32(X.norm(x + .8 * body, v))
def flap_clatter(n=12, d=.5, v=1.0):       # split-flap: a run of hard plastic flicks that slows down, then the settle
    out = np.zeros(int((d + .15) * SR)); t = 0.0
    for k in range(n):
        c = X.bp(X.click(1.0 + R.random() * .5, 1.0), 1800, 7000); s = int(t * SR); out[s:s + len(c)] += c[:len(out) - s] * (.5 + .5 * R.random())
        t += (d / n) * (.6 + .9 * k / n)
    c = X.click(.8, 1.0); s = int(min(t, d) * SR); out[s:s + len(c)] += c[:len(out) - s] * 1.1
    return f32(X.norm(out, v))
def flutter(d=.4, v=1.0):                  # paper: band-passed noise, chopped by an irregular 15–28 Hz flutter
    t = X.t_(d); ph = np.cumsum(15 + 13 * R.random(len(t))) / SR
    am = (.5 + .5 * np.sign(np.sin(2 * np.pi * ph))) * np.sin(np.pi * t / d)
    return f32(X.norm(X.bp(X.noise(d), 900, 7000) * am, v))
def pen_tick(v=1.0):                       # checkbox: pen tap + short scratch
    sc = X.bp(X.noise(.09), 3000, 9000) * env_ar(.09, .01, .03)
    out = np.zeros(int(.12 * SR)); c = X.click(1.3, 1.0); out[:len(c)] += c; out[int(.015 * SR):int(.015 * SR) + len(sc)] += .6 * sc
    return f32(X.norm(out, v))
def tick_tock(i, v=1.0):                   # clock: alternating tick / tock, wooden body
    f = 2600 if i % 2 == 0 else 2050; d = .06
    x = np.sin(2 * np.pi * f * X.t_(d)) * X.env_exp(d, .008) + .5 * X.bp(X.noise(d), 1500, 5000) * X.env_exp(d, .004)
    return f32(X.norm(x, v))
def domino(v=1.0):                         # domino: hard wooden clack with a short hollow resonance and a table knock
    d = .14; f = 1700 + 500 * R.random()
    x = X.bp(X.noise(d), f * .8, f * 1.25) * X.env_exp(d, .012) + .4 * np.sin(2 * np.pi * f * .5 * X.t_(d)) * X.env_exp(d, .02)
    x = x + .6 * np.sin(2 * np.pi * 160 * X.t_(d)) * X.env_exp(d, .025)
    return f32(X.norm(x, v))
def stamp_thud(v=1.0):                     # rubber stamp: low thud (pitch drops 90→50 Hz) + rubber slap + paper crack
    d = .5; t = X.t_(d); ph = 2 * np.pi * np.cumsum(50 + 40 * np.exp(-t / .05)) / SR
    x = np.sin(ph) * X.env_exp(d, .12) + .5 * X.lp(X.noise(d), 900) * X.env_exp(d, .03) + .25 * X.bp(X.noise(d), 2500, 8000) * X.env_exp(d, .01)
    return f32(X.norm(x, v))
def riser(d=2.0, v=1.0):                   # soft riser: noise band climbing 300 Hz → 6 kHz + a sine glide, swelling, cut dead at the end
    t = X.t_(d); sw = sweep_bp(d, 300, 6000, .3) * (t / d) ** 2
    ph = 2 * np.pi * np.cumsum(110 * 2 ** (2.5 * t / d)) / SR; tone = np.sin(ph) * (t / d) ** 3
    x = X.norm(sw, 1) + .35 * tone; x[-int(.008 * SR):] *= np.linspace(1, 0, int(.008 * SR))
    return f32(X.norm(x, v))
def impact(v=1.0):                         # low impact: sub boom 55→28 Hz, long tail, and a dark noise burst
    d = 2.2; t = X.t_(d); ph = 2 * np.pi * np.cumsum(28 + 27 * np.exp(-t / .12)) / SR
    x = np.sin(ph) * X.env_exp(d, .55) + .3 * X.lp(X.noise(d), 160) * X.env_exp(d, .08)   # kept below ~200 Hz: it lands on the word "jebol" and must not mask it
    return f32(X.norm(x, v))
def fall_tone(d=.7, v=1.0):                # chart moving down: a soft descending sine with air
    t = X.t_(d); ph = 2 * np.pi * np.cumsum(900 * 2 ** (-1.5 * t / d)) / SR
    x = np.sin(ph) * np.sin(np.pi * t / d) ** 2 + .4 * sweep_bp(d, 3000, 500) * np.sin(np.pi * t / d)
    return f32(X.norm(x, v))
def teletype(d):                           # rundown texture: teletype/keyboard chatter on a 16th grid with gaps and a carriage return
    out = np.zeros(int(d * SR)); t = 0.0; k = 0
    while t < d - .1:
        if R.random() > .22:
            c = X.bp(X.clack(1.3 + R.random() * .4, 1.0), 1200, 6000); s = int(t * SR); out[s:s + len(c)] += c[:len(out) - s] * (.4 + .5 * R.random())
        k += 1; t += B / 4 * (.5 if R.random() < .3 else 1)
        if k % 28 == 0:   # carriage return: a ratchet slide
            for j in range(8):
                c = X.click(1.6, .6); s = int((t + j * .012) * SR)
                if s + len(c) < len(out): out[s:s + len(c)] += c * .3
            t += .25
    return f32(out)
def market(d):  # trading-room ticks
    out = np.zeros(int(d * SR), np.float32); rng = np.random.default_rng(7); t = 0
    while t < d - .05:
        c = X.bp(X.click(1.6 + rng.random() * .6, .4), 1500, 6000); s = int(t * SR); out[s:s + len(c)] += c[:len(out) - s] * (.4 + rng.random() * .4); t += .08 + rng.random() * .14
    return out

a7, b12 = SHOT['07'][0], SHOT['12'][1]
X.add(beds, market(b12 - a7), a7, .10, .3)
a3, b3 = SHOT['03']; X.add(beds, teletype(b3 - a3 - .1) * np.minimum(1, np.minimum(X.t_(b3 - a3 - .1) / .3, (b3 - a3 - .1 - X.t_(b3 - a3 - .1)) / .4)).astype(np.float32), a3 + .05, .22, .25)
X.add(beds, teletype(1.6) * np.linspace(1, 0, int(1.6 * SR)).astype(np.float32), SHOT['15'][0] - .05, .14, .25)   # brief chatter under the ticked rundown
# riser into the one beat of silence before the break (cut dead at the silence), low impact on the break
rd = 2.0; X.add(fx, riser(rd), SIL[0] - rd, .32)
X.add(fx, impact(), BREAK, .9)
# sting: swoosh into the slam, soft swish as the plate flies to the corner
X.add(fx, woosh(.4, 1.0), ts, .45, -.2); X.add(fx, woosh(.35, .8, up=False), ts + 1.1, .3, .4)

FX_LIST = []
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'wipe': X.add(fx, woosh(.42), t - .2, .5, .3)
    elif ty == 'slant': X.add(fx, woosh(.36), t - .15, .55, -.4)
    elif ty == 'flap': X.add(fx, flap_clatter(), t, .34, -.25)
    elif ty == 'pop': X.add(fx, X.pop(.7), t, .35, .3)
    elif ty == 'row': X.add(fx, X.click(.8, .9), t, .4, .3); X.add(fx, X.thump(.5, 110), t, .35)
    elif ty == 'ping': X.add(fx, (np.sin(2 * np.pi * 1320 * X.t_(.9)) * X.env_exp(.9, .25)).astype(np.float32), t, .22)
    elif ty == 'paper': X.add(fx, flutter(.4), t - .05, .32, .4)
    elif ty == 'check': X.add(fx, pen_tick(), t, .4, .3); X.add(fx, S.note('glockenspiel', 81, .3, .3), t + .02, .22, .3)
    elif ty == 'slide': X.add(fx, X.whoosh(.2, .5), t, .3, -.4)
    elif ty == 'type':
        for i in range(10): X.add(fx, X.clack(1.4 + R.random() * .3, .5), t + i * B / 4 + R.random() * .02, .14, .3)
    elif ty == 'mark': X.add(fx, (X.bp(X.noise(.4), 2500, 7000) * np.sin(np.pi * X.t_(.4) / .4)).astype(np.float32), t, .14, .3)
    elif ty == 'stamp': X.add(fx, stamp_thud(), t, .75); X.add(fx, X.lp(X.clack(.7, .8), 2500), t, .25)
    elif ty == 'down': X.add(fx, fall_tone(.7), t, .22, .2)
    elif ty == 'break': X.add(fx, X.thump(1.0, 42), t, .45)
    elif ty == 'clock':   # tick-tock on the beat from the board until the end of the flash-crash shot
        t1 = SHOT['10'][1] - .1; k = 0; tc = t
        while tc < t1: X.add(beds, tick_tock(k), tc, .32 * min(1, (t1 - tc) / .6), .15); k += 1; tc += B
    elif ty == 'clack':
        X.add(fx, domino(), t, .5, -.4 + .2 * ((t * 4) % 5))
    elif ty == 'card': X.add(fx, X.thump(.7, 65), t, .5); X.add(fx, X.whoosh(.2, .5), t - .08, .3)
# dominoes: the cascade runs on after the five counted clacks, faster and quieter
lc = [e['t'] for e in EV if e['type'] == 'clack']
if lc:
    tc, gap = lc[-1], .2
    for k in range(9): gap *= .82; tc += gap; X.add(fx, domino(), tc, .4 * (1 - k / 10), -.3 + .07 * k)
fx = S.room(fx, .2, .08); beds = S.room(beds, .15, .06)

# —— narration: 24 kHz → 48 kHz, HP 90 Hz, 3:1 compression ——
spans = []
for e in EV:
    if e['type'] != 'vo': continue
    sr, x = wavfile.read(os.path.join(HERE, 'vo', e['id'] + '.wav'))
    x = x.astype(np.float32) / (32768 if x.dtype == np.int16 else 1)
    if x.ndim > 1: x = x.mean(1)
    x = resample_poly(x, SR, sr).astype(np.float32)
    x = X.hp(x, 90).astype(np.float32); x = X.compress(x / (np.abs(x).max() + 1e-9) * .8, .3, 3)
    X.add(vo, x.astype(np.float32), e['t'], 1.0, 0)
    spans.append((e['t'], e['t'] + len(x) / SR))
json.dump(spans, open(os.path.join(HERE, 'vo', 'spans.json'), 'w'))

duck = np.ones(N, np.float32)
for a, b in spans:
    k = np.clip(np.minimum((tt - (a - .08)) / .08, ((b + .15) - tt) / .15), 0, 1)
    duck = np.minimum(duck, 1 - .55 * k)     # ≈ −7 dB
music *= duck[:, None]
beds *= (1 - (1 - duck) / .55 * .45)[:, None]     # textures ≈ −5 dB under speech
fx *= (1 - (1 - duck) / .55 * .2)[:, None]        # one-shots ≈ −2 dB under speech
cut = 1 - duck
band = np.stack([X.bp(music[:, c], 1200, 5000) for c in range(2)], 1).astype(np.float32)
music -= band * (cut / .55 * .6)[:, None]   # thin the 1.2–5 kHz band under speech

mix = music * .85 + fx * .8 + beds * .8 + amb * .8 + vo * 1.35
fade = np.clip((DUR - tt) / 1.5, 0, 1); mix *= fade[:, None]
mix = mix[:int(DUR * SR)]
mix = np.stack([X.limit(mix[:, 0], .95), X.limit(mix[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
wavfile.write(os.path.join(HERE, 'out', 'mix.wav'), SR, (mix * 32767).astype(np.int16))
print('mix', mix.shape, 'peak', float(np.abs(mix).max()))
print('\n'.join(S.credits(sorted({e['inst'] for e in M}))))
