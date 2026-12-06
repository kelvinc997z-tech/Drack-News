"""English speech check. Transcribes each vo/<id>.wav with faster-whisper (language en), normalises both sides (lowercase, no
punctuation, digits and $ amounts to English number words, spelled abbreviations joined), and passes a line when the difflib word
similarity is at least 0.85 and every number word in the script is heard. A line may carry "asr" (expected transcript) to
override the text. Writes vo/words.json (word timestamps). Exit code 1 if any line fails.
Run from the project folder: <venv>/bin/python tools/asr_en.py vo/lines.json vo [--model small]"""
import sys, json, re, os, difflib, argparse
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + (words(n % 10) if n % 10 else [])
    if n < 1000: return [ONES[n // 100], 'hundred'] + (words(n % 100) if n % 100 else [])
    if n < 10 ** 6: return words(n // 1000) + ['thousand'] + (words(n % 1000) if n % 1000 else [])
    return words(n // 10 ** 6) + ['million'] + (words(n % 10 ** 6) if n % 10 ** 6 else [])
def year(n): return words(n // 100) + words(n % 100) if 2010 <= n <= 2099 else words(n)
ORD = {'first': 'one', 'second': 'two', 'third': 'three', 'eighth': 'eight', 'ninth': 'nine'}
def norm(s):
    s = s.lower().replace('%', ' percent').replace('–', ' to ')
    s = re.sub(r'\$\s*(\d[\d.,]*\d|\d)(\s*(?:billion|million))?', lambda m: f"{m.group(1)}{m.group(2) or ''} dollars ", s)
    s = re.sub(r'(\d),(\d{3})', r'\1\2', s)
    s = re.sub(r'(\d)\.(\d)', r'\1 point \2', s)
    s = re.sub(r'(\d+)(st|nd|rd|th)\b', r'\1', s)
    s = re.sub(r'\b(\d+)\b', lambda m: ' '.join(year(int(m.group(1)))), s)
    s = re.sub(r"(\w)'(\w)", r'\1\2', s)
    s = re.sub(r'\b([a-z])\.(?=[a-z]\.)', r'\1', s).replace('.', ' ')
    s = re.sub(r'[^a-z\s]', ' ', s)
    for a, b in {'n s a': 'nsa', 'e t f': 'etf', 'etfs': 'etf', 'f o m c': 'fomc', 'u s': 'us', 'sisa': 'cisa', 'signaling': 'signalling',
                 'track': 'drack', 'drac': 'drack', 'drak': 'drack', 'dracknews': 'drack news', 'nist': 'nist'}.items(): s = re.sub(rf'\b{a}\b', b, s)
    return [ORD.get(w, w) for w in s.split()]
NUMW = set(ONES) | set(TENS) | {'hundred', 'thousand', 'million', 'billion', 'point'}

ap = argparse.ArgumentParser(); ap.add_argument('lines'); ap.add_argument('vdir'); ap.add_argument('--model', default='small'); a = ap.parse_args()
lines = json.load(open(a.lines, encoding='utf-8'))
m = WhisperModel(a.model, device='cpu', compute_type='int8')
bad = 0; W = {}
for L in lines:
    x, sr = sf.read(os.path.join(a.vdir, L['id'] + '.wav'), dtype='float32')
    pad = np.zeros(int(.6 * sr), np.float32); x = np.concatenate([pad, x, pad])
    if sr != 16000:
        from scipy.signal import resample_poly; x = resample_poly(x, 16000, sr).astype(np.float32)
    segs, _ = m.transcribe(x, language='en', beam_size=5, word_timestamps=True, initial_prompt='Market news: Bitcoin, NSA, CISA, ETF, FOMC, the Fed, Anthropic, NIST, Taproot, quantum, DRACK News.')
    segs = list(segs); got = ' '.join(s.text.strip() for s in segs)
    W[L['id']] = [dict(w=w.word, t0=round(w.start - .6, 3), t1=round(w.end - .6, 3)) for s in segs for w in s.words]
    want_w, got_w = norm(L.get('asr', L['text'])), norm(got)
    r = difflib.SequenceMatcher(None, want_w, got_w).ratio()
    nums_ok = [w for w in want_w if w in NUMW] == [w for w in got_w if w in NUMW]
    ok = r >= .85 and nums_ok; bad += not ok
    print(('OK  ' if ok else 'FAIL'), L['id'], f'{r:.2f}', '' if nums_ok else '(numbers differ)', '|', got)
json.dump(W, open(os.path.join(a.vdir, 'words.json'), 'w'), ensure_ascii=False, indent=1)
sys.exit(1 if bad else 0)
