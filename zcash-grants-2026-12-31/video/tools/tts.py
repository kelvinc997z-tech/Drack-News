"""ElevenLabs narration for the episode. Voice, model, settings, seed and cache folder come from episode/meta.json ("voice").
    python tools/tts.py [--offline] [--only L05,L13] [--dry-run]
Writes episode/build/wav/<id>.wav (mono, leading/trailing silence trimmed, 44.1 kHz) and episode/build/dur.json.
Each line sends "say" (default "text") with previous_text / next_text = the neighbouring lines' "say", so the
intonation runs on across the cuts. A line may set a pitch-preserving tempo for the edit.

Cache: <cache>/<key>.mp3, key = sha1(voice, model, settings, say); the neighbours' text is not part of the key, so
editing one line re-generates only that line. <cache>/index.json records which key each line used.
--offline never touches the network: it rebuilds the wavs from the cached mp3s and stops with an error if one is missing.
--dry-run lists the lines that would be fetched and their character count (ElevenLabs bills by characters) and stops.
A line may carry "clip": [start, end] (seconds of the trimmed take, end null = to the end) to use part of a cached take,
e.g. one sentence of it, without a new request. A line is fetched at most once per (voice, settings, text).

Auth: set ELEVENLABS_API_KEY from GitHub Secrets for requests that need new audio.
Exit codes: 0 ok · 1 bad input / missing cache in --offline · 2 network or API refusal (e.g. 401/402 plan limits)."""
import sys, io, os, json, hashlib, subprocess, argparse, ssl, urllib.request, urllib.error

API = 'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128'


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def ctx():
    c = ssl.create_default_context()
    for f in (os.environ.get('SSL_CERT_FILE'), '/root/.ccr/ca-bundle.crt'):
        if f and os.path.exists(f): c.load_verify_locations(f)
    return c


def fetch(voice, body, path):
    if os.environ.get('DRACK_OFFLINE', '').casefold() == 'true':
        sys.exit('DRACK_OFFLINE=true blocks all new ElevenLabs audio requests')
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key:
        sys.exit('ELEVENLABS_API_KEY is required for new audio')
    req = urllib.request.Request(API.format(voice=voice), data=json.dumps(body).encode('utf-8'), method='POST', headers={
        'xi-api-key': key,
        'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    part = path + '.part'
    try:
        opener = urllib.request.build_opener(NoRedirect, urllib.request.HTTPSHandler(context=ctx()))
        with opener.open(req, timeout=120) as response:
            data = response.read()
        if len(data) < 1000:
            sys.exit('ElevenLabs returned an almost empty file')
        with open(part, 'wb') as output:
            output.write(data)
        os.replace(part, path)
    except urllib.error.HTTPError as error:
        print(f'ElevenLabs HTTP {error.code}', file=sys.stderr)
        sys.exit(1 if error.code in (400, 404, 422) else 2)
    except OSError:
        print('ElevenLabs request or audio write failed', file=sys.stderr)
        sys.exit(2)
    finally:
        if os.path.exists(part):
            os.remove(part)


def decode(mp3):
    import numpy as np, soundfile as sf
    try: r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-f', 'wav', '-'], capture_output=True, check=True)
    except FileNotFoundError: sys.exit('tts.py: ffmpeg is needed on PATH')
    except subprocess.CalledProcessError: return None
    try: a, sr = sf.read(io.BytesIO(r.stdout), dtype='float32')
    except Exception: return None
    return (a, sr) if len(a) >= .15 * sr and float(np.abs(a).max()) > 1e-3 else None


def main():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from episode import META, LINES, WAV, BUILD, path
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--only', default=''); ap.add_argument('--offline', action='store_true'); ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    a.offline = a.offline or os.environ.get('DRACK_OFFLINE', '').casefold() == 'true'
    v = META['voice']; voice, model, settings, seed = v['voiceId'], v['model'], v['settings'], v.get('seed')
    lines = LINES
    cdir = path(v.get('cache', 'episode/vo/cache')); os.makedirs(cdir, exist_ok=True); os.makedirs(WAV, exist_ok=True)
    ipath = os.path.join(cdir, 'index.json')
    index = json.load(open(ipath)) if os.path.exists(ipath) else {}
    only = set(filter(None, a.only.split(',')))
    dpath = os.path.join(BUILD, 'dur.json')
    dur = json.load(open(dpath)) if os.path.exists(dpath) else {}
    says = [L.get('say', L['text']) for L in lines]
    if a.dry_run:
        n = 0
        for i, L in enumerate(lines):
            key = hashlib.sha1(json.dumps([voice, model, settings, says[i]], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]
            if (not only or L['id'] in only) and not os.path.exists(os.path.join(cdir, key + '.mp3')): print('would fetch', L['id'], len(says[i]), 'chars'); n += len(says[i])
        print('total', n, 'characters'); return
    import numpy as np, soundfile as sf
    for i, L in enumerate(lines):
        if only and L['id'] not in only: continue
        if a.offline:
            ent = index.get(L['id'])
            if not ent or ent.get('say') != says[i]: sys.exit(f"tts.py --offline: no cached take for line {L['id']} with its current text; run once with network")
            key = ent['key']
        else:
            key = hashlib.sha1(json.dumps([voice, model, settings, says[i]], ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:16]
        mp3 = os.path.join(cdir, key + '.mp3')
        d = decode(mp3) if os.path.exists(mp3) else None
        if d is None:
            if a.offline: sys.exit(f"tts.py --offline: cached mp3 for {L['id']} missing or damaged ({mp3})")
            body = dict(text=says[i], model_id=model, voice_settings=settings)
            if seed is not None: body['seed'] = seed
            if i > 0: body['previous_text'] = says[i - 1]
            if i + 1 < len(lines): body['next_text'] = says[i + 1]
            print('fetch', L['id'], file=sys.stderr); fetch(voice, body, mp3); d = decode(mp3)
            if d is None: sys.exit(f"tts.py: audio for {L['id']} could not be decoded")
        index[L['id']] = dict(key=key, voice=voice, model=model, settings=settings, say=says[i])
        json.dump(index, open(ipath, 'w'), ensure_ascii=False, indent=1)
        y, sr = d
        nz = np.where(np.abs(y) > np.abs(y).max() * .02)[0]
        y = y[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.12 * sr)]
        if 'clip' in L:                       # use part of a cached take: [start, end] seconds of the trimmed take (end null = to the end)
            c0, c1 = L['clip']; y = y[int(c0 * sr): int(c1 * sr) if c1 else None]
            nz = np.where(np.abs(y) > np.abs(y).max() * .02)[0]
            y = y[max(0, nz[0] - int(.03 * sr)): nz[-1] + int(.12 * sr)]
        if 'tempo' in L:
            audio = io.BytesIO()
            sf.write(audio, y, sr, format='WAV', subtype='PCM_16')
            adjusted = subprocess.run(
                ['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-af', f"atempo={L['tempo']}", '-f', 'wav', 'pipe:1'],
                input=audio.getvalue(), capture_output=True, check=True,
            )
            y, sr = sf.read(io.BytesIO(adjusted.stdout), dtype='float32')
        sf.write(os.path.join(WAV, L['id'] + '.wav'), y, sr, subtype='PCM_16')
        dur[L['id']] = round(len(y) / sr, 3)
        print(L['id'], dur[L['id']], L['text'])
    dur = {L['id']: dur[L['id']] for L in lines if L['id'] in dur}
    json.dump(dur, open(dpath, 'w'), indent=1)


if __name__ == '__main__':
    main()
