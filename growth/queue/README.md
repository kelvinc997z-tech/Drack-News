# Antrean publikasi DRACK

Mulai 11 Desember, siapkan `YYYY-MM-DD-news.json` untuk Crypto News pukul 07.45 WIB dan `YYYY-MM-DD-faq.json` untuk Crypto FAQ pukul 19.00 WIB. Untuk transisi 10 Desember, gunakan `2026-12-10-news.json` untuk Fed pukul 07.45 WIB dan manifest FAQ lama `2026-12-10.json` untuk pukul 19.00 WIB. Siapkan video dan JPEG di GitHub Pages DRACK, lalu isi SHA-256 untuk file final yang sama dengan yang diperiksa. Semua nilai persetujuan harus berasal dari pemeriksaan yang benar-benar dilakukan.

```json
{
  "story_id": "bitcoin-transaction-fees",
  "format": "Crypto FAQ",
  "language": "en",
  "duration_seconds": 40,
  "hook_variant": "question-first",
  "keyword": "Bitcoin transaction fees",
  "caption": "Bitcoin transaction fees explained. Save this from @drack.news. #Bitcoin #CryptoFAQ #CryptoExplained",
  "video": "bitcoin-transaction-fees.mp4",
  "video_sha256": "<sha256>",
  "cover": "bitcoin-transaction-fees.jpg",
  "cover_sha256": "<sha256>",
  "target_keywords": ["Bitcoin transaction fees", "Bitcoin mempool", "how Bitcoin fees work"],
  "checks": {
    "facts_checked": true,
    "numbers": true,
    "loudness": true,
    "safe_area": true,
    "contact_sheets": true,
    "clip_rights": true
  }
}
```

Isi `duration_seconds` dari track video akhir, 60 detik untuk News rutin dan 30–45 detik untuk FAQ. Episode Fed 10 Desember dapat memakai durasi 35–55 detik. Untuk Crypto News, sertakan `verified_at` dengan zona waktu dan `source_domains` berisi sedikitnya dua domain sumber independen. Pemeriksaan `clip_rights` juga berlaku untuk episode yang seluruhnya memakai aset DRACK. Unggahan atau perubahan manifest selama pengujian mengikuti branch pengujian.

Untuk slot khusus, `publish_after` dapat berisi timestamp dengan zona waktu pada tanggal yang sama. Jadwal GitHub perlu memiliki slot yang memicu publisher pada atau setelah waktu tersebut.

Untuk eksperimen hook, isi `hook_variant` dengan `headline-first` atau `impact-first` pada Crypto News, dan `question-first` atau `answer-first` pada Crypto FAQ. Kolom bersifat opsional untuk manifest terdahulu.
