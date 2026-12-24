# Singapore police x Tether, gaya DRACK-Dario-SFX

Tepat 60 detik, 1080 x 1920, 30 fps. Suara Liam dibuat sekali lewat job `voice` di branch ini (821 kredit).

1. `python audio.py mix` (butuh numpy, scipy, soundfile, ffmpeg), lalu `sh master.sh mix.wav public/audio.wav`.
2. Pasang remotion, @remotion/cli, react, react-dom, lalu `npx remotion render src/index.ts Film film.mp4 --crf=15` dan `npx remotion still src/index.ts Cover cover.jpeg`.
3. Ubah ke rentang warna TV: `ffmpeg -i film.mp4 -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset medium -crf 17 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart tayang.mp4`.
