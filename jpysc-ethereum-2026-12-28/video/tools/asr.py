"""Speech check for the voice takes, Indonesian or English (episode/meta.json "language": "id" or "en").
Transcribes each episode/build/wav/<id>.wav with faster-whisper, normalises both sides (lowercase, no punctuation, digits and
$ amounts to number words in the episode's language, spelled abbreviations joined), and passes a line when the difflib word
similarity is at least 0.85 and every number word in the script is heard. A line may carry "asr" (expected transcript) to
override the text. Writes episode/build/words.json (word timestamps, used for the keyword and the cuts). Exit 1 if a line fails.
Run: <python with faster-whisper> tools/asr.py [--model small]
Extend the replacement tables below when Whisper spells a name differently (e.g. "sisa" for CISA)."""
import sys, json, re, os, difflib, argparse
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from episode import META, LINES, WAV, save

# Indonesian
S_ID = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split()
def words_id(n):
    if n < 12: return [S_ID[n]]
    if n < 20: return [S_ID[n - 10], 'belas']
    if n < 100: return [S_ID[n // 10], 'puluh'] + (words_id(n % 10) if n % 10 else [])
    if n < 200: return ['seratus'] + (words_id(n - 100) if n > 100 else [])
    if n < 1000: return [S_ID[n // 100], 'ratus'] + (words_id(n % 100) if n % 100 else [])
    if n < 2000: return ['seribu'] + (words_id(n - 1000) if n > 1000 else [])
    if n < 10 ** 6: return words_id(n // 1000) + ['ribu'] + (words_id(n % 1000) if n % 1000 else [])
    if n < 10 ** 9: return words_id(n // 10 ** 6) + ['juta'] + (words_id(n % 10 ** 6) if n % 10 ** 6 else [])
    return words_id(n // 10 ** 9) + ['miliar'] + (words_id(n % 10 ** 9) if n % 10 ** 9 else [])
def norm_id(s):
    s = s.lower().replace('–', ' sampai ').replace('%', ' persen')
    s = re.sub(r'\$\s*([\d.,]+)', r'\1 dolar', s).replace('$', ' dolar ')   # Whisper writes "$50.700" or "42.000 $"
    s = re.sub(r'(\d),(\d{3})\b', r'\1\2', s)                 # English thousands "44,000" (no Indonesian decimal here has 3 digits)
    s = re.sub(r'(\d),(\d)', r'\1 koma \2', s)                 # 3,8 → 3 koma 8
    s = re.sub(r'(\d)\.(\d{3})', r'\1\2', s)                    # 50.700 → 50700
    s = re.sub(r'\b(\d+)\b', lambda m: ' '.join(words_id(int(m.group(1)))), s)
    s = re.sub(r"[^a-z\s-]", ' ', s)
    s = re.sub(r'\b([a-z])-(?=[a-z]\b)', r'\1', s)             # e-te-ef style kept as tokens below
    s = s.replace('-', ' ')
    for a, b in {'en es a': 'nsa', 'n s a': 'nsa', 'e te ef': 'etf', 'e t f': 'etf', 'ef o em si': 'fomc', 'f o m c': 'fomc',
                 'a s': 'as', 'a i': 'ai', 'sisa': 'cisa',
                 'anthropik': 'anthropic', 'antropik': 'anthropic', 'entropik': 'anthropic', 'drak': 'drack', 'track': 'drack', 'taproot': 'taproot'}.items(): s = re.sub(rf'\b{a}\b', b, s)   # Whisper's spellings of the English pronunciation
    return s.split()
NUMW_ID = set(S_ID) | {'belas', 'puluh', 'ratus', 'ribu', 'juta', 'miliar', 'seratus', 'seribu', 'koma'}


# English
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
def norm_en(s):
    s = s.lower().replace('%', ' percent').replace('–', ' to ')
    s = re.sub(r'\$\s*(\d[\d.,]*\d|\d)(\s*(?:billion|million))?', lambda m: f"{m.group(1)}{m.group(2) or ''} dollars ", s)
    s = re.sub(r'(\d),(\d{3})', r'\1\2', s)
    s = re.sub(r'(\d)\.(\d)', r'\1 point \2', s)
    s = re.sub(r'(\d+)(st|nd|rd|th)\b', r'\1', s)
    s = re.sub(r'\b(\d+)\b', lambda m: ' '.join(year(int(m.group(1)))), s)
    s = re.sub(r"(\w)'(\w)", r'\1\2', s)
    s = re.sub(r'\b([a-z])\.(?=[a-z]\.)', r'\1', s).replace('.', ' ')
    s = re.sub(r'[^a-z\s]', ' ', s)
    for a, b in {'j p y s c': 'jpysc', 'n s a': 'nsa', 'e t f': 'etf', 'etfs': 'etf', 'f o m c': 'fomc', 'u s': 'us', 'sisa': 'cisa', 'signaling': 'signalling',
                 'track': 'drack', 'drac': 'drack', 'drak': 'drack', 'dracknews': 'drack news', 'nist': 'nist'}.items(): s = re.sub(rf'\b{a}\b', b, s)
    return [ORD.get(w, w) for w in s.split()]
NUMW_EN = set(ONES) | set(TENS) | {'hundred', 'thousand', 'million', 'billion', 'point'}


ap = argparse.ArgumentParser(); ap.add_argument('--model', default=META.get('asr', {}).get('model', 'small')); a = ap.parse_args()
lang = META.get('language', 'en')
norm, NUMW = (norm_id, NUMW_ID) if lang == 'id' else (norm_en, NUMW_EN)
m = WhisperModel(a.model, device='cpu', compute_type='int8')
bad = 0; W = {}
for L in LINES:
    x, sr = sf.read(os.path.join(WAV, L['id'] + '.wav'), dtype='float32')
    pad = np.zeros(int(.6 * sr), np.float32); x = np.concatenate([pad, x, pad])
    if sr != 16000:
        from scipy.signal import resample_poly; x = resample_poly(x, 16000, sr).astype(np.float32)
    segs, _ = m.transcribe(x, language=lang, beam_size=5, word_timestamps=True, initial_prompt=META.get('asr', {}).get('prompt'))
    segs = list(segs); got = ' '.join(s.text.strip() for s in segs)
    W[L['id']] = [dict(w=w.word, t0=round(w.start - .6, 3), t1=round(w.end - .6, 3)) for s in segs for w in s.words]
    want_w, got_w = norm(L.get('asr', L['text'])), norm(got)
    r = difflib.SequenceMatcher(None, want_w, got_w).ratio()
    nums_ok = [w for w in want_w if w in NUMW] == [w for w in got_w if w in NUMW]
    ok = r >= .85 and nums_ok; bad += not ok
    print(('OK  ' if ok else 'FAIL'), L['id'], f'{r:.2f}', '' if nums_ok else '(numbers differ)', '|', got)
save('words.json', W)
sys.exit(1 if bad else 0)
