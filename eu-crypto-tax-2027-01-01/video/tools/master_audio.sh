#!/bin/sh
# Master a mix WAV to −14 LUFS integrated, true peak ≤ −1 dBTP, 48 kHz FLAC for Remotion's <Audio>.
# Same chain as lemo-opuscar core/render/mux.sh: two-pass loudnorm (linear), then a 4× oversampled limiter at −1.6 dBFS.
# usage: sh tools/master_audio.sh path/to/mix.wav public/audio/drack_mix.flac [limit_dBFS=-1.6]   (needs ffmpeg ≥ 7)
set -e; LC_ALL=C; export LC_ALL
IN="$1"; OUT="$2"; LIM="${3:--1.6}"
J=$(ffmpeg -hide_banner -nostats -i "$IN" -af loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
g() { echo "$J" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
L=$(awk -v d="$LIM" 'BEGIN { printf "%.4f", 10 ^ (d / 20) }')
ffmpeg -hide_banner -loglevel error -y -i "$IN" -af "loudnorm=I=-14:TP=-1.2:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=192000,volume=0.55dB,alimiter=limit=$L:attack=10:release=200:level=disabled:latency=1,aresample=48000" -c:a flac -sample_fmt s16 "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | head -2
