# Circle x Variational, gaya DRACK-Dario-SFX

Tepat 60 detik, 1080 x 1920, 30 fps. Suara Liam memakai take yang sudah ada (tanpa kredit baru), disusun ulang per kalimat. Musik dan efek suara dibuat dengan kode di `audio.py`.

1. `python audio.py mix` (butuh numpy, scipy, soundfile, ffmpeg), lalu `sh master.sh mix.wav public/audio.wav`.
2. Pasang remotion, @remotion/cli, react, react-dom, lalu `npx remotion render src/index.ts Circle circle.mp4 --crf=17` dan `npx remotion still src/index.ts Cover cover.jpeg`.
3. Ubah ke rentang warna TV: `ffmpeg -i circle.mp4 -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset medium -crf 17 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart tayang.mp4`.

## Fakta dan sumber (diperiksa ulang 24 Des 2026 pukul 13.32 WIB)
- Circle, 22 Des 2026: komitmen 300 juta dolar, termasuk investasi 100 juta dolar di Seri B Variational Research; Omni pindah ke Arc; diperkirakan membawa lebih dari 200 juta dolar setoran dan likuiditas USDC; akun baru dalam beberapa minggu; pengguna lama lewat proses migrasi terpisah; semua transaksi Omni sudah diselesaikan dalam USDC. https://www.circle.com/pressroom/variational-and-circle-announce-strategic-partnership-to-bring-derivatives-trading-to-arc
- The Block, 22 Des 2026, memuat angka yang sama. https://www.theblock.co/news/business/2026-12-22-circle-backs-variational-with-300-million-as-omni-moves-to-arc-456579

## Pembuka
Tidak ada cuplikan orang berbicara tentang berita ini yang izinnya bisa dipastikan, jadi dipakai pembuka animasi DRACK dengan Liam, sesuai RUNBOOK.

## Gerak yang disebabkan isi berita
Dua logo merapat dan terkunci; Omni menyeberang jembatan ke Arc; satu menara 100 juta dolar berpindah dari tiga menara; koin USDC jatuh dan menumpuk di Arc; koin pindah dari jaringan lama ke Arc; akun baru berubah hijau setelah gerbang; akun lama tertahan palang.

## Logo
Circle, Arc dan USDC dari brand kit resmi (circle.com/pressroom#brandkit). Variational dari situs resminya. Font Anton dan JetBrains Mono berlisensi OFL.
