"""Sidecar subtitles (Indonesian) → out/btc-turun-des-2026_reels.srt. Nothing is burned into the picture (STYLE.md §1.5).
One VO line → cues at sentence ends (and at commas when a sentence is longer than 84 characters); times split by character share
inside the measured voice span (vo/spans.json from mix.py). Run from the project folder with the library venv."""
import json, re, os
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = {l['id']: l['text'] for l in json.load(open(f'{H}/vo/lines.json'))}
spans = json.load(open(f'{H}/vo/spans.json')); vo = [e for e in json.load(open(f'{H}/events.json'))['ev'] if e['type'] == 'vo']
def chunks(s):
    out = []
    for sent in re.split(r'(?<=[.?!…])\s+', s.strip()):
        if len(sent) <= 84: out.append(sent); continue
        w = sent.split(); best = min(range(1, len(w)), key=lambda k: (abs(len(' '.join(w[:k])) - len(sent) / 2) - (25 if w[k - 1].endswith(',') else 0)))
        out += chunks(' '.join(w[:best])) + chunks(' '.join(w[best:]))
    return out
def wrap(s, n=42):
    if len(s) <= n: return s
    w = s.split(); best = min(range(1, len(w)), key=lambda k: abs(len(' '.join(w[:k])) - len(s) / 2))
    return ' '.join(w[:best]) + '\n' + ' '.join(w[best:])
def ts(t): h, r = divmod(t, 3600); m, s = divmod(r, 60); return f'{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)):03d}'.replace(',1000', ',999')
W = json.load(open(f'{H}/vo/words.json'))   # whisper word timestamps per line: cue starts follow the spoken words
cues = []
for e, (a, b) in zip(vo, spans):
    cs = chunks(L[e['id']]); n = sum(len(c.split()) for c in cs); ww = W[e['id']]; k = 0; starts = []
    for c in cs:
        j = min(len(ww) - 1, round(k / n * len(ww))); starts.append(a if k == 0 else a + max(0, ww[j]['t0'])); k += len(c.split())
    for i, c in enumerate(cs): cues.append((starts[i], starts[i + 1] if i + 1 < len(cs) else b, wrap(c)))
os.makedirs(f'{H}/out', exist_ok=True)
with open(f'{H}/out/btc-turun-des-2026_reels.srt', 'w', encoding='utf-8') as f:
    for i, (a, b, c) in enumerate(cues, 1): f.write(f'{i}\n{ts(a)} --> {ts(min(b + .15, cues[i][0] - .02) if i < len(cues) else b + .3)}\n{c}\n\n')
print(len(cues), 'cues →', 'out/btc-turun-des-2026_reels.srt')
