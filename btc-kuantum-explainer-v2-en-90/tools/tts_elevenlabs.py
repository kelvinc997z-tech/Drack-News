"""ElevenLabs narration for this film (project-local wrapper; core/ is not touched).
    python tools/tts_elevenlabs.py vo/lines.json vo --voice <voice_id> [--model eleven_multilingual_v2]
        [--stability .5] [--similarity .75] [--style .1] [--no-speaker-boost] [--only v05,v13] [--offline]
Same output as core/tts/tts_zh.py: vo/<id>.wav (mono, leading/trailing silence trimmed, kept at 44.1 kHz) and vo/dur.json.
Each line sends "say" (default "text") with previous_text / next_text = the neighbouring lines' "say", so the
intonation runs on across the cuts. No speed change.

Cache: vo/.eleven/<key>.mp3, key = sha1(voice, model, settings, say); the neighbours' text is not part of the key, so
editing one line re-generates only that line. vo/.eleven/index.json records which key each line used.
--offline (what build.sh uses) never touches the network: it rebuilds the wavs from the cached mp3s and stops with
an error if one is missing. A line is fetched at most once per (voice, settings, text); delete its mp3 to force a retake.

Auth: the session proxy injects the API key for api.elevenlabs.io. This script sends only the placeholder header
"xi-api-key: proxy-injected" (override with ELEVEN_KEY_HEADER_VALUE if you run it elsewhere); no key is read or stored.
Exit codes: 0 ok · 1 bad input / missing cache in --offline · 2 network or API refusal (e.g. 401/402 plan limits)."""
import sys, io, os, json, hashlib, subprocess, argparse, ssl, time, urllib.request, urllib.error
import numpy as np, soundfile as sf

API = 'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128'


def ctx():
    c = ssl.create_default_context()
    for f in (os.environ.get('SSL_CERT_FILE'), '/root/.ccr/ca-bundle.crt'):
        if f and os.path.exists(f): c.load_verify_locations(f)
    return c


def fetch(voice, body, path):
    req = urllib.request.Request(API.format(voice=voice), data=json.dumps(body).encode('utf-8'), method='POST', headers={
        'xi-api-key': os.environ.get('ELEVEN_KEY_HEADER_VALUE', 'proxy-injected'),
        'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    part = path + '.part'
    try:
        for attempt in range(3):
            try:
                with urllib.request.urlopen(req, context=ctx(), timeout=120) as r: data = r.read()
                if len(data) < 1000: raise OSError('the service returned an almost empty file')
                open(part, 'wb').write(data); os.replace(part, path); return
            except urllib.error.HTTPError as e:
                msg = e.read()[:300].decode('utf-8', 'replace')
                if e.code in (400, 401, 402, 403, 404, 422): sys.exit(f'tts_elevenlabs.py: API refused ({e.code}): {msg}') if e.code in (400, 404, 422) \
                    else (print(f'tts_elevenlabs.py: API refused ({e.code}): {msg}', file=sys.stderr), sys.exit(2))
                if attempt == 2: print(f'tts_elevenlabs.py: HTTP {e.code}: {msg}', file=sys.stderr); sys.exit(2)
            except (urllib.error.URLError, OSError, TimeoutError) as e:
                if attempt == 2: print(f'tts_elevenlabs.py: network error: {e}', file=sys.stderr); sys.exit(2)
            time.sleep(2 * (attempt + 1))
    finally:
        if os.path.exists(part): os.remove(part)


def decode(mp3):
    try: r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-f', 'wav', '-'], capture_output=True, check=True)
    except FileNotFoundError: sys.exit('tts_elevenlabs.py: ffmpeg is needed on PATH')
    except subprocess.CalledProcessError: return None
    try: a, sr = sf.read(io.BytesIO(r.stdout), dtype='float32')
    except Exception: return None
    return (a, sr) if len(a) >= .15 * sr and float(np.abs(a).max()) > 1e-3 else None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('lines'); ap.add_argument('out_dir'); ap.add_argument('--voice')
    ap.add_argument('--model', default='eleven_multilingual_v2')
    ap.add_argument('--stability', type=float, default=.5); ap.add_argument('--similarity', type=float, default=.75)
    ap.add_argument('--style', type=float, default=.1); ap.add_argument('--no-speaker-boost', action='store_true')
    ap.add_argument('--seed', type=int, default=20261205); ap.add_argument('--only', default='')
    ap.add_argument('--offline', action='store_true')
    a = ap.parse_args()
    lines = json.load(open(a.lines, encoding='utf-8'))
    cdir = os.path.join(a.out_dir, '.eleven'); os.makedirs(cdir, exist_ok=True)
    ipath = os.path.join(cdir, 'index.json')
    index = json.load(open(ipath)) if os.path.exists(ipath) else {}
    if not a.voice and not a.offline: sys.exit('tts_elevenlabs.py: --voice is required (or --offline to rebuild from cache)')
    settings = dict(stability=a.stability, similarity_boost=a.similarity, style=a.style, use_speaker_boost=not a.no_speaker_boost)
    only = set(filter(None, a.only.split(',')))
    dpath = os.path.join(a.out_dir, 'dur.json')
    dur = json.load(open(dpath)) if os.path.exists(dpath) else {}
    says = [L.get('say', L['text']) for L in lines]
    for i, L in enumerate(lines):
        if only and L['id'] not in only: continue
        if a.offline:
            ent = index.get(L['id'])
            if not ent or ent.get('say') != says[i]: sys.exit(f"tts_elevenlabs.py --offline: no cached take for line {L['id']} with its current text; run once with network")
            key = ent['key']
        else:
            key = hashlib.sha1(json.dumps([a.voice, a.model, settings, says[i]], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]
        mp3 = os.path.join(cdir, key + '.mp3')
        d = decode(mp3) if os.path.exists(mp3) else None
        if d is None:
            if a.offline: sys.exit(f"tts_elevenlabs.py --offline: cached mp3 for {L['id']} missing or damaged ({mp3})")
            body = dict(text=says[i], model_id=a.model, voice_settings=settings, seed=a.seed)
            if i > 0: body['previous_text'] = says[i - 1]
            if i + 1 < len(lines): body['next_text'] = says[i + 1]
            print('fetch', L['id'], file=sys.stderr); fetch(a.voice, body, mp3); d = decode(mp3)
            if d is None: sys.exit(f"tts_elevenlabs.py: audio for {L['id']} could not be decoded")
            index[L['id']] = dict(key=key, voice=a.voice, model=a.model, settings=settings, say=says[i])
            json.dump(index, open(ipath, 'w'), ensure_ascii=False, indent=1)
        y, sr = d
        nz = np.where(np.abs(y) > np.abs(y).max() * .02)[0]
        y = y[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.12 * sr)]
        if 'clip' in L:                       # use part of a cached take: [start, end] seconds of the trimmed take (end null = to the end)
            c0, c1 = L['clip']; y = y[int(c0 * sr): int(c1 * sr) if c1 else None]
            nz = np.where(np.abs(y) > np.abs(y).max() * .02)[0]
            y = y[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.12 * sr)]
        sf.write(os.path.join(a.out_dir, L['id'] + '.wav'), y, sr, subtype='PCM_16'); dur[L['id']] = round(len(y) / sr, 3)
        print(L['id'], dur[L['id']], L['text'])
    json.dump(dur, open(dpath, 'w'), indent=1)


if __name__ == '__main__':
    main()
