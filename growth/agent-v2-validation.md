# Hasil uji DRACK News Agent V2

Pengujian dilakukan 9 Desember 2026 WIB dari branch `agent-v2/api-integration`. Akun @drack.news memiliki 4 followers dan 8 postingan pada saat cek.

| Pemeriksaan | Hasil |
| --- | --- |
| GitHub Secrets | Workflow membaca kredensial dari environment Actions yang sudah ada. |
| Instagram Graph API | Pembacaan akun dan batas publikasi berhasil. Endpoint melaporkan penggunaan 2 publikasi. |
| Instagram Insights | Akun dan Reel ditolak dengan HTTP 400, kode Graph 10. |
| ElevenLabs | Endpoint langganan, suara, dan model mengembalikan HTTP 401 dengan `missing_permissions`. Sisa kredit belum terverifikasi. |
| GitHub Pages | MP4 dan JPEG existing merespons HTTP 200. FFprobe membaca H.264/AAC 1080×1920, 30 fps, dan cover JPEG 1080×1920. |
| Deduplikasi | Enam uji scheduler lulus. Simulasi jurnal Git lokal menolak penulis yang membawa state lama dan menyimpan klaim slot. |
| Laporan | Workflow preview menghasilkan laporan Indonesia dan riset SEO sebagai artifact privat. |
| Pengeluaran voice-over | Tidak ada sintesis atau SFX baru saat pengujian. Crypto FAQ #2 memakai take Liam dari cache produksi. |

- [Preflight API](https://github.com/kelvinc997z-tech/Drack-News/actions/runs/48314059898)
- [Laporan dan riset uji baca](https://github.com/kelvinc997z-tech/Drack-News/actions/runs/48315130857)

Render arsip Crypto 101 Blockchain dapat diunduh dari Pages dan pemeriksaan loudness serta cut lulus. Pemindaian safe area arsip menandai dua shot. Uji sinkronisasi video baru menggunakan faster-whisper 1.2.1 dan PyAV 16.1.0 setelah versi PyAV 19 yang terpasang awal menolak opsi decoder.

## Status publikasi

GitHub cron disiapkan untuk 07.45 dan 18.30 WIB selama 30 hari. Kampanye masih memerlukan aktivasi di default branch dan pengalihan publikasi dari Claude yang sudah terverifikasi. Penerbit V2 memerlukan draft dengan QA dan media final di Pages. Proses kreatif serta pemasokan draft masih dilakukan dari luar workflow.

Untuk episode Fed pada 10 Desember WIB, produksi final menunggu rilis resmi dan satu sumber independen. Hook cuplikan memerlukan rekaman, timecode dan hak penggunaan yang terverifikasi. [Draf](fed-2026-12-10-draft.md)

## Crypto FAQ #2

Video final berdurasi 43,84 detik, 1.315 frame pada 30 fps, dengan H.264 1080×1920 dan audio AAC. Loudness -14,2 LUFS dan true peak -1,6 dBTP. Jarak hard cut paling pendek 3,13 detik dan tidak ada flash window. Sinkronisasi menemukan 103 dari 106 kata, dengan p90 selisih 0,04 detik. Semua shot lolos pemeriksaan safe area setelah perbaikan hook. Contact sheet tengah dan akhir telah diperiksa.

- [Video final](../crypto-faq-02-quantum/video/out/drack_crypto_faq_02_quantum_en.mp4)
- [Cover](../crypto-faq-02-quantum/video/out/cover_crypto_faq_02_quantum.jpg)
- [Caption](../crypto-faq-02-quantum/video/CAPTION.md)
- [Pencarian untuk target komentar](targets/2026-12-10-faq.md)
