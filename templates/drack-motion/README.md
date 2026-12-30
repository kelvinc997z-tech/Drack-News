# Drack News Studio

Gunakan berkas **Drack-News-Studio.html** yang disertakan atau jalankan `python3 build.py` untuk membuatnya di `out/`. Editor dapat dibuka secara lokal. Gambar, huruf, data, dan audio tertanam. Tidak ada kunci API, koneksi ke scheduler, atau pengiriman suara penonton.

## Menyiapkan berita

1. Buka contoh *Bitcoin Recap* atau *Selat Hormuz*. Keduanya adalah contoh arsip berbahasa Inggris dengan suara Liam. Angka BTC berhenti pada 27 Desember 2026 UTC. Globe, label wilayah, dan rute kapal khusus untuk Hormuz.
2. Pilih adegan untuk mengganti judul, gambar bergerak, catatan sumber, dan takarir. Gunakan tab **Berita** untuk edisi, nama proyek, logo koin, trek audio lengkap berdurasi 60 detik, atau data harian. Pertahankan logo resmi yang sesuai dengan topik. Perubahan teks tidak membuat suara baru. Cocokkan rekaman dengan enam batas waktu adegan.
3. Untuk berita harga, unduh contoh CSV di tab **Berita**. Gunakan harga USD positif dan urutkan tanggal UTC dari awal ke akhir. Impor CSV memperbarui nilai dan rentang grafik. Isi kembali sumber, label aset, logo dan tanggal. Periksa ulang judul, pilihan, takarir, dan narasi.
4. Seret koin atau globe untuk menggeser waktu adegan. Arahkan penunjuk ke grafik untuk membaca penutupan harian. Pilih jawaban pada adegan terakhir untuk melihat respons lokal. Dalam video, ajak penonton menjawab di komentar.
5. **Simpan** mengunduh proyek JSON. Tombol folder membukanya kembali. Perubahan yang belum disimpan hilang saat tab ditutup. **Ekspor** dapat menyimpan sampul dari frame saat ini atau merekam video saat tab aktif. Format dan kelancaran rekaman bergantung pada browser. Gunakan perintah di bawah untuk MP4 final.

## Render produksi

Dari folder ini, gunakan Python 3, Node 20+, FFmpeg dan ffprobe. Jalankan `npm install` untuk memasang pustaka Canvas jika belum tersedia.

```sh
npm test
python3 render.py btc hormuz
python3 render.py berita.json
```

Perintah render membangun HTML, menguji logika editor dengan Canvas dan simulasi DOM di Node, menulis MP4 H.264 + AAC dan sampul ke `out/`, lalu memeriksa dekode, durasi, resolusi dan jumlah frame. `node render.cjs --stills btc hormuz` membuat gambar contoh. `python3 render.py --check-only btc hormuz` memvalidasi ulang hasil yang ada.

Setiap master berdurasi 60 detik, 1080 × 1920, 30 fps. Hasilnya draf lokal. Pastikan fakta, sumber, ketepatan pembuka A/B dan metadata edisi sebelum memakai jalur publikasi Drack News.

## Materi contoh

- Identitas Drack News dan Montserrat ada di `../../brand/logo/`. Lisensi huruf tercantum dalam OFL-Montserrat.txt.
- Harga BTC-USD diambil dari arsip produksi Coinbase Exchange, 1 Januari sampai 27 Desember 2026. Setiap baris berisi tanggal, pembukaan, tertinggi, terendah dan penutupan. Ikon Bitcoin dari materi produksi, ikon Coinbase dari https://www.coinbase.com/favicon.ico.
- Naskah kedua memakai arsip Drack News 29 Desember 2026 yang mengutip UKMTO dan Reuters. Peta menunjukkan konteks geografis dengan data daratan [Natural Earth 1:50m](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/). Jalur kapal adalah ilustrasi. Lokasi serangan dan identitas pelaku tidak dipastikan dalam visual.
- Rekaman Liam dari arsip produksi Drack News, dilengkapi musik dan efek sintetis. Berkas yang sudah disiapkan ada di `assets/`. Skrip opsional `prepare.py` memerlukan NumPy, Pillow, berkas drack-earth.json serta folder arsip internal bitcoin-recap-2026 dan hormuz-drack-news untuk membuat ulang aset dasar. Skrip itu tidak dibutuhkan untuk render ulang.

## Jalur utama Drack News

Mulai 30 Desember 2026 workflow `DRACK Episode Render` menggunakan Studio untuk Crypto News rutin 60 detik. Pertahankan struktur episode, anggaran ElevenLabs, narasi Liam, sumber, hak pakai, pemeriksaan audio, takarir dan validasi akhir. FAQ, format V3 pendek, arsip dan Black IntelliSense tetap memakai jalur sebelumnya.

1. Pada paket episode baru, isi `video/episode/meta.json` dengan `episode_format` bernilai `Crypto News` dan `target_duration_seconds` bernilai 60. Cantumkan metadata uji bila berlaku. A memakai `impact-first` dan B memakai `headline-first`. Cek isi pembuka aktual terhadap rencana.
2. Susun `video/episode/motion.json` mengikuti struktur [contoh JPYSC](motion.example.json). Ganti seluruh data contoh berdasarkan sumber episode. Masukkan `keyword` di baris pertama caption Inggris dan `@drack.news` di caption. Isi tanggal, sumber, dan tiga pilihan penonton yang relevan dengan topik di `choices`.
3. Setiap adegan memiliki `from` yang menunjuk ID baris pertama di `lines.json`, `type`, `label`, `title`, dan `detail`. Kelompokkan semua baris menjadi enam adegan berurutan mulai baris pertama, dengan sedikitnya tiga jenis visual. Akhiri dengan `poll`. Waktu dan takarir mengikuti `build/timeline.json`. Master produksi selalu memakai `public/audio/episode_mix.flac` episode yang sama.
4. Cantumkan nama berkas logo resmi di `logos` sesuai urutan kemunculan. Letakkan PNG, WebP atau JPEG di `video/public/brand/episode/`. Catat URL resmi dan hak pakai di `facts.md`. `coin` memakai logo pertama, `flow` memakai dua logo dan dua label `endpoints`. Gunakan `brief` dengan tiga `notes`, `bars` dengan tiga pasangan label dan nilai USD di `comparison`, atau `candles` dan `trend` dengan data harian baru di `bars` serta indeks `start`, `end`, `focus` dan `field` (1 buka, 2 tinggi, 3 rendah, 4 tutup). Peta dan globe bawaan khusus `region` bernilai `hormuz`. Sesuaikan aset geografis sebelum meliput wilayah lain.
5. Jalankan `preview` untuk validasi sebelum membuat suara, lalu `cached` atau `narration` sesuai ketersediaan audio. Mode `smoke` menguji 15 frame. Periksa berkas `motion-report.json`, video, cover, grid, sumber dan kesesuaian visual sebelum mengantrekan publikasi. Hanya gunakan data pengukuran nyata.

Uji lokal dari akar repo dengan paket episode yang sudah memiliki audio dan timeline. Ganti nilai VIDEO sesuai lokasi paket.

```sh
VIDEO=nama-episode/video
npm ci --ignore-scripts --prefix templates/drack-motion
node templates/drack-motion/render.cjs --episode "$VIDEO" --preflight
node templates/drack-motion/render.cjs --episode "$VIDEO"
python3 social/render_policy.py "$VIDEO/episode/meta.json" --video "$VIDEO/out/reel.mp4"
```
