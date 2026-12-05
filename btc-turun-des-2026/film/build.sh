#!/bin/sh
# DRACK News · "Bitcoin anjlok 3 hari" — one-command build (Reels 1080×1920, 30 fps).
# fonts → voice (ElevenLabs takes from the cache, + Indonesian speech check) → events → picture → mix → master → .srt
# Needs: setup.sh deps voice music; ffmpeg 7 (a static build in tools/ffmpeg7/bin is put first on PATH).
# Voice: ElevenLabs "Liam" (premade, eleven_multilingual_v2). The takes are cached in vo/.eleven/, so the build needs no network and no
# ElevenLabs access. To re-record a changed line (needs the API): VOICE_FETCH=1 sh build.sh  (fetches only lines whose text changed).
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$(cd "$HERE/../.." && pwd)}; export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }
PY="$LIB/.venv/bin/python"
[ -x "$HERE/tools/ffmpeg7/bin/ffmpeg" ] && export PATH="$HERE/tools/ffmpeg7/bin:$PATH"
export SSL_CERT_FILE=${SSL_CERT_FILE:-/root/.ccr/ca-bundle.crt}
sh "$HERE/tools/fonts.sh"
cd "$LIB"
if [ -n "$VOICE_FETCH" ]; then
  (cd "$HERE" && "$PY" tools/tts_elevenlabs.py vo/lines.json vo --voice TX3LPaxmHKxFdv7VOQHJ --stability .5 --similarity .75 --style .1)
else
  (cd "$HERE" && "$PY" tools/tts_elevenlabs.py vo/lines.json vo --offline)
fi
(cd "$HERE" && "$PY" tools/asr_id.py vo/lines.json vo)
"$PY" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
node core/render/video.mjs "$HERE" --fps 30 --workers ${WORKERS:-4} --size 1080x1920 --out "$HERE/out/video.mp4"
"$PY" "$HERE/mix.py"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/out/btc-turun-des-2026_reels.mp4" 30 0
(cd "$HERE" && "$PY" tools/subs.py)
echo "done: $HERE/out/btc-turun-des-2026_reels.mp4"
