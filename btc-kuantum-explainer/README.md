# DRACK News · explainer #2 — "Bitcoin, kuantum, dan rasa takut"

Indonesian vertical explainer (1080×1920, 30 fps, ~123 s) about the early-December BTC drop and the quantum scare, built in
[Remotion](https://www.remotion.dev/) with a minimal monochrome studio look: chrome/white 3D objects (`@remotion/three`),
one accent colour (DRACK cyan `#3EC7F0`), a single lowercase keyword at the top driven by the voice's word timestamps.

Deliverables: `out/drack_btc_kuantum.mp4` (H.264/AAC, faststart) and `out/drack_btc_kuantum.srt` (separate subtitles).

Read first: `TREATMENT.md` (story spine, look, sound) and `FACTS.md` (every claim with its source).

## Build (offline, from cached voice takes)

```sh
npm ci
export PATH=/path/to/ffmpeg7/bin:$PATH          # ffmpeg ≥ 7 for master_audio.sh
PY=/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python   # any Python with numpy, scipy, soundfile, faster-whisper

$PY tools/tts_elevenlabs.py vo/lines.json vo --voice TX3LPaxmHKxFdv7VOQHJ --offline   # wavs from vo/.eleven cache
$PY tools/asr_id.py vo/lines.json vo            # Indonesian speech check + vo/words.json (word timestamps)
python3 tools/timeline.py                        # src/timeline.json + out/drack_btc_kuantum.srt
$PY tools/mix.py                                 # out/mix.wav (voice + synthesised pad and SFX)
sh tools/master_audio.sh out/mix.wav public/audio/drack_kuantum_mix.flac   # −14 LUFS, ≤ −1 dBTP
npx remotion render DrackKuantum out/drack_btc_kuantum.mp4
```

`npm run studio` opens the Remotion Studio for previewing. A single still: `npx remotion still DrackKuantum f.jpg --frame=800`.

The browser is the pre-installed Chromium headless shell (`remotion.config.ts`, override with `REMOTION_BROWSER`); WebGL runs
on SwiftShader (`swangle`, override with `REMOTION_GL`) so no GPU is needed. Colour space is bt709 (yuv420p).

### Changing a voice line

Edit `vo/lines.json` (`text` = what is shown/subtitled, `say` = what is spoken), then run the TTS step **without**
`--offline` (add `--only L05` to limit it). Only lines whose `say` changed are fetched; the session proxy injects the
ElevenLabs key (the script sends the placeholder header `xi-api-key: proxy-injected`; no key is stored anywhere).
Then re-run the ASR check, timeline, mix, master and render.

## Structure

```
vo/lines.json            final script (16 lines)        vo/.eleven/   cached ElevenLabs takes (index.json maps line → take)
src/Root.tsx             composition + local fonts      src/Film.tsx  backgrounds, scene sequencing, keyword, DRACK mark
src/Scenes.tsx           the 16 scenes (L01–L16)        src/ui.tsx    2D kit: type, pills, flip counter, ring, mark, timing
src/three/kit.tsx        3D kit: studio lighting, chrome/gloss materials, coin, padlock, key, chip, domino, slab, block
tools/                   tts_elevenlabs.py, asr_id.py, timeline.py, mix.py, master_audio.sh
public/fonts, public/audio
```

What is 3D and what is SVG:

- **3D (`@remotion/three`)**: ₿ coin (L02, L10, L16), document slabs (L04), padlock + key (L05), quantum chip (L06, L07),
  dominoes (L08), cyan padlock closing (L11), block grid (L13). Lighting is three's procedural `RoomEnvironment` through
  PMREM (no HDR download), ACES tone mapping, a radial-texture contact shadow.
- **SVG**: keyword, all text, pills, split-flap counters (L02 `$50.700 → $41.400`, L12 `2026 → 2021`), progress ring (L10),
  watch-list rows (L14), DRACK mark, and the typographic scenes L01, L03, L09, L12, L14, L15.

## Licences

- **Remotion** is free for individuals and for companies with up to 3 employees; larger companies need a company licence
  (https://www.remotion.dev/license).
- three.js, @react-three/fiber: MIT. Fonts: SIL OFL. Voice: ElevenLabs premade "Liam" under the account's plan terms.
  Music and SFX are synthesised in `tools/mix.py`. Details in `CREDITS`.
