# Ricks Clips 2.5D

Repositori ini berisi proyek uji **Ricks Clips 2.5D**, sebuah mini studio animasi
berbasis Three.js, React Three Fiber, dan Remotion.

Proyek telah diekstrak langsung dari paket ZIP sehingga seluruh source, referensi,
dan hasil render dapat dibaca serta dijalankan tanpa perlu membuka arsip terlebih
dahulu.

## Isi proyek

Semua berkas proyek berada di folder [`ricks-clips-25d-uji/`](ricks-clips-25d-uji/):

- `src/` — engine, karakter, kamera, set, checker, dan contoh video
- `references/` — workflow, formula cerita, kamera, lighting, dan checklist
- `library/` — data karakter dan environment
- `out/` — hasil still dan preview video uji
- `CODE_README.md` — petunjuk penggunaan proyek
- `README-LAPORAN.md` — laporan rekonstruksi dan verifikasi

## Menjalankan

Masuk ke folder proyek, lalu instal dependensi:

```bash
cd ricks-clips-25d-uji
npm install
```

Perintah utama:

```bash
npm run studio       # Buka Remotion Studio
npm run gates        # Jalankan checker
npm run still        # Render satu frame Lite
npm run preview      # Render preview Lite
npm run still:full   # Render satu frame Full
npm run preview:full # Render preview Full
```

Untuk detail penggunaan dan struktur kode, baca
[`CODE_README.md`](ricks-clips-25d-uji/CODE_README.md).

## Catatan

- Proyek ini adalah hasil uji/adaptasi Nemotron dan belum siap untuk produksi
  komersial.
- Lisensi sumber tidak jelas. Gunakan hanya untuk pengujian internal atau ambil
  teknik generiknya.
- Render menggunakan CPU/SwiftShader dan dapat membutuhkan waktu yang lama.
