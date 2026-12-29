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
