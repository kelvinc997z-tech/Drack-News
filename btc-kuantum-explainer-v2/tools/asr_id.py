"""Indonesian speech check (core/tts/asr_check.py compares en word-by-word or zh by character; neither fits Indonesian).
Transcribes each vo/<id>.wav with faster-whisper (language id), normalises both sides (lowercase, no punctuation, digits → Indonesian
number words, spelled abbreviations joined), and passes a line when the difflib word similarity ≥ 0.85 and every number in the script
is heard. A line may carry "asr" (expected transcript) to override the text. Writes vo/words.json (word timestamps).
Run from the project folder: ../../.venv/bin/python tools/asr_id.py vo/lines.json vo [--model small]"""
import sys, json, re, os, difflib, argparse
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

S = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split()
def words(n):
    if n < 12: return [S[n]]
    if n < 20: return [S[n - 10], 'belas']
    if n < 100: return [S[n // 10], 'puluh'] + (words(n % 10) if n % 10 else [])
    if n < 200: return ['seratus'] + (words(n - 100) if n > 100 else [])
    if n < 1000: return [S[n // 100], 'ratus'] + (words(n % 100) if n % 100 else [])
    if n < 2000: return ['seribu'] + (words(n - 1000) if n > 1000 else [])
    if n < 10 ** 6: return words(n // 1000) + ['ribu'] + (words(n % 1000) if n % 1000 else [])
    if n < 10 ** 9: return words(n // 10 ** 6) + ['juta'] + (words(n % 10 ** 6) if n % 10 ** 6 else [])
    return words(n // 10 ** 9) + ['miliar'] + (words(n % 10 ** 9) if n % 10 ** 9 else [])
def norm(s):
    s = s.lower().replace('–', ' sampai ').replace('%', ' persen')
    s = re.sub(r'\$\s*([\d.,]+)', r'\1 dolar', s).replace('$', ' dolar ')   # Whisper writes "$50.700" or "42.000 $"
    s = re.sub(r'(\d),(\d{3})\b', r'\1\2', s)                 # English thousands "44,000" (no Indonesian decimal here has 3 digits)
    s = re.sub(r'(\d),(\d)', r'\1 koma \2', s)                 # 3,8 → 3 koma 8
    s = re.sub(r'(\d)\.(\d{3})', r'\1\2', s)                    # 50.700 → 50700
    s = re.sub(r'\b(\d+)\b', lambda m: ' '.join(words(int(m.group(1)))), s)
    s = re.sub(r"[^a-z\s-]", ' ', s)
    s = re.sub(r'\b([a-z])-(?=[a-z]\b)', r'\1', s)             # e-te-ef style kept as tokens below
    s = s.replace('-', ' ')
    for a, b in {'en es a': 'nsa', 'n s a': 'nsa', 'e te ef': 'etf', 'e t f': 'etf', 'ef o em si': 'fomc', 'f o m c': 'fomc',
                 'a s': 'as', 'a i': 'ai', 'sisa': 'cisa',
                 'anthropik': 'anthropic', 'antropik': 'anthropic', 'entropik': 'anthropic', 'drak': 'drack', 'track': 'drack', 'taproot': 'taproot'}.items(): s = re.sub(rf'\b{a}\b', b, s)   # Whisper's spellings of the English pronunciation
    return s.split()
NUMW = set(S) | {'belas', 'puluh', 'ratus', 'ribu', 'juta', 'miliar', 'seratus', 'seribu', 'koma'}

ap = argparse.ArgumentParser(); ap.add_argument('lines'); ap.add_argument('vdir'); ap.add_argument('--model', default='small'); a = ap.parse_args()
lines = json.load(open(a.lines, encoding='utf-8'))
m = WhisperModel(a.model, device='cpu', compute_type='int8')
bad = 0; W = {}
for L in lines:
    x, sr = sf.read(os.path.join(a.vdir, L['id'] + '.wav'), dtype='float32')
    pad = np.zeros(int(.6 * sr), np.float32); x = np.concatenate([pad, x, pad])
    if sr != 16000:
        from scipy.signal import resample_poly; x = resample_poly(x, 16000, sr).astype(np.float32)
    segs, _ = m.transcribe(x, language='id', beam_size=5, word_timestamps=True, initial_prompt='Berita pasar dan riset: Bitcoin, NSA, CISA, ETF, FOMC, The Fed, Anthropic, NIST, Taproot, kuantum, DRACK News.')
    segs = list(segs); got = ' '.join(s.text.strip() for s in segs)
    W[L['id']] = [dict(w=w.word, t0=round(w.start - .6, 3), t1=round(w.end - .6, 3)) for s in segs for w in s.words]
    want_w, got_w = norm(L.get('asr', L['text'])), norm(got)
    r = difflib.SequenceMatcher(None, want_w, got_w).ratio()
    nums_ok = [w for w in want_w if w in NUMW] == [w for w in got_w if w in NUMW]
    ok = r >= .85 and nums_ok; bad += not ok
    print(('OK  ' if ok else 'FAIL'), L['id'], f'{r:.2f}', '' if nums_ok else '(numbers differ)', '|', got)
json.dump(W, open(os.path.join(a.vdir, 'words.json'), 'w'), ensure_ascii=False, indent=1)
sys.exit(1 if bad else 0)
