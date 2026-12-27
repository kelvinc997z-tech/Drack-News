"""Builds episode/build/timeline.json (line times, voice starts, word-timed keywords) and the SRT named in episode/meta.json.
Keywords use the SCRIPT's words (episode/lines.json "text") with the timings Whisper measured (episode/build/words.json),
aligned word by word, so a misheard word (e.g. "minor" for "miner") never reaches the screen.
Run after tools/tts.py and tools/asr.py: python3 tools/timeline.py"""
import json, re, math, difflib, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from episode import META, LINES as L, load, save, path
D = load('dur.json'); W = load('words.json')
FPS = META.get('fps', 30)
TM = META.get('timing', {})
LEAD, TAIL = TM.get('lead', .10), TM.get('tail', .20)   # silence before / after each take; the reference joins lines in about 0.3 s
END_HOLD = TM.get('endHold', 1.6)                      # CTA card holds after the last line
def snap(x): return math.ceil(x * FPS) / FPS
def toks_script(s): return [t for t in s.split() if re.search(r'\w', t)]
def merge_asr(ws):               # Whisper may split "$50,700" into "$50" + ",700"
    out = []
    for w in ws:
        s = w['w'].strip()
        if out and re.match(r'^[.,]\d', s): out[-1] = dict(w=out[-1]['w'] + s, t0=out[-1]['t0'], t1=w['t1'])
        else: out.append(dict(w=s, t0=max(0, w['t0']), t1=w['t1']))
    return out
nz = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
# Keyword case follows the reference: lowercase, except names and acronyms (any word the script capitalises mid-sentence).
PROPER = set(META.get('keywordProperNames', []))    # names that only occur sentence-initially (others are found below)
for l in L:
    toks = toks_script(l['text'])
    for j, tok in enumerate(toks):
        w = re.sub(r'[^\w]', '', tok)
        if j and not re.search(r'[.?!:]$', toks[j - 1]) and w[:1].isupper(): PROPER.add(w)
def case(w): return w if re.sub(r'[^\w]', '', w) in PROPER or (w.isupper() and len(w) > 1) else w.lower()
# Distribute reading time across the explanatory scenes to keep the target
# duration without changing the narration speed or the closing card.
spoken_frames = sum(math.ceil((LEAD + D[line['id']] + TAIL) * FPS - 1e-7) for line in L)
reading_frames = META['target_duration_seconds'] * FPS - spoken_frames - round(END_HOLD * FPS)
if not 0 <= reading_frames <= 20 * FPS:
    raise SystemExit('Narration duration is outside the supported timing range')
for index, line in enumerate(L[1:5]):
    line['visualHold'] = (reading_frames // 4 + (index < reading_frames % 4)) / FPS

scenes, t = [], 0.0
for i, l in enumerate(L):
    d = D[l['id']]; A = t; v0 = A + LEAD
    scene_frames = math.ceil((LEAD + d + TAIL) * FPS - 1e-7) + round(l.get('visualHold', 0) * FPS)
    if i == len(L) - 1:
        scene_frames += round(END_HOLD * FPS)
    B = (round(A * FPS) + scene_frames) / FPS
    st, aw = toks_script(l['text']), merge_asr(W[l['id']])
    sm = difflib.SequenceMatcher(None, [nz(x) for x in st], [nz(x['w']) for x in aw])
    words = [None] * len(st)
    for op, a0, a1, b0, b1 in sm.get_opcodes():
        if op == 'equal' or (op == 'replace' and a1 - a0 == b1 - b0):     # one script word per heard word: use its own time
            for k in range(a0, a1): words[k] = (aw[b0 + k - a0]['t0'], aw[b0 + k - a0]['t1'])
        elif op == 'replace' and b1 > b0:                                   # uneven split: spread the block's span
            T0, T1 = aw[b0]['t0'], aw[b1 - 1]['t1']
            for k in range(a0, a1): words[k] = (T0 + (T1 - T0) * (k - a0) / (a1 - a0), T0 + (T1 - T0) * (k - a0 + 1) / (a1 - a0))
    for k in range(len(st)):                       # words Whisper dropped: put them between their neighbours
        if words[k] is None:
            p = words[k - 1][1] if k and words[k - 1] else 0; q = next((w[0] for w in words[k + 1:] if w), d)
            words[k] = (p, max(p + .05, q))
    kw = [dict(w=case(re.sub(r'[“”"!?:;]|[.,]$', '', s).rstrip('.,')), t0=round(v0 + a, 3), t1=round(v0 + b, 3)) for s, (a, b) in zip(st, words)]
    scenes.append(dict(id=l['id'], A=round(A, 4), B=round(B, 4), vo=round(v0, 3), dur=d, words=kw))
    t = B
save('timeline.json', dict(fps=FPS, total=round(t, 4), frames=round(t * FPS), scenes=scenes))
# SRT: sentence cues, wrapped at 42 chars, timed from the aligned words.
def ts(x): h, r = divmod(x, 3600); m, s = divmod(r, 60); return f'{int(h):02}:{int(m):02}:{int(s):02},{int(round((s % 1) * 1000)) % 1000:03}'
def wrap(s, n=42):
    if len(s) <= n: return s
    w = s.split(); best = min(range(1, len(w)), key=lambda k: abs(len(' '.join(w[:k])) - len(s) / 2)); return ' '.join(w[:best]) + '\n' + ' '.join(w[best:])
def split(cur, st):                                  # long sentence: split near a comma in the middle, again if still too long
    if len(' '.join(st[i] for i in cur)) <= 84 or len(cur) < 4: return [cur]
    mid = (cur[0] + cur[-1]) / 2
    parts = [i for i in cur[1:-1] if st[i].endswith(',') and abs(i - mid) <= len(cur) / 3]
    cut = min(parts, key=lambda i: abs(i - mid)) if parts else cur[len(cur) // 2 - 1]
    return split([i for i in cur if i <= cut], st) + split([i for i in cur if i > cut], st)
cues = []
for sc, l in zip(scenes, L):
    st = toks_script(l['text']); k = 0; cur = []
    for j, tok in enumerate(st):
        cur.append(j)
        if re.search(r'[.?!]$', tok) or j == len(st) - 1:
            txt = ' '.join(st[i] for i in cur)
            groups = split(cur, st)
            for g in groups: cues.append((sc['words'][g[0]]['t0'], sc['words'][g[-1]]['t1'] + .25, ' '.join(st[i] for i in g)))
            cur = []
for i in range(len(cues) - 1):                       # no overlaps
    if cues[i][1] > cues[i + 1][0] - .02: cues[i] = (cues[i][0], cues[i + 1][0] - .02, cues[i][2])
srt = path(META['output']['srt']); os.makedirs(os.path.dirname(srt), exist_ok=True)
with open(srt, 'w', encoding='utf-8') as f:
    for n, (a, b, s) in enumerate(cues, 1): f.write(f'{n}\n{ts(a)} --> {ts(b)}\n{wrap(s)}\n\n')
print('total', round(t, 2), 's,', len(scenes), 'scenes,', len(cues), 'cues')
