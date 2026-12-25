# Laporan project uji ricks-clips-25d-uji

Tanggal: 2026-12-25 malam WIB. Izin dzeck: "Pasang bagian Ricks Clips 2.5D saja sebagai project uji" (22:14 WIB), setelah laporan pemeriksaan paket finn-x-blender-mcp. Tanpa upload, tanpa mengubah jadwal/cron/MEMORY/production-log.

## Sumber & rekonstruksi
- Sumber: `~/workspace/downloads/finn-x-blender-mcp.zip` (305.505 byte, SHA256 faf23f16c2ff7b7ca895999bca74d4c4c690dca4fb2e577e6dcc508f831dc64f), isi hanya 1 SKILL.md 15.388 baris.
- Direkonstruksi HANYA bagian Ricks Clips 2.5D/3D Studio: modul S, F01–F08, L01–L03, C, K01–K58 = **71 file** (manifest: `RECONSTRUCT-MANIFEST.json`). Struktur: `code/` menjadi akar project, `references/` dan `library/` dipertahankan, SKILL kit menjadi `KIT-SKILL.md`.
- Penanda rujukan antar-file "§ Kxx" diganti nama file aslinya (mis. `src/§ K39` → `src/index.ts`); tidak ada penanda tersisa di kode.
- TIDAK dipasang: manual Blender 4K (G01–G11), 40 resep shot, workflow W01–W09, hook UGC (H), plugin MCP Blender, Higgsfield. Tidak ada curl install.sh yang dijalankan.

## Audit sebelum npm install
- `package.json` tanpa postinstall/preinstall/prepare; scripts hanya studio/still/preview/gates.
- Di kode K tidak ditemukan baca kredensial/token/password, fetch ke server asing, atau penghapusan berbahaya. Env hanya `VIDEO` dan `REMOTION_LOOK`. Ada `rm -rf /tmp/bundle_$$` di `src/engine/tools/stills.sh` (folder bundle sementara sendiri, tidak dijalankan) dan subprocess ffmpeg di tools Python (tidak dijalankan).
- `npm install` di folder uji saja: 281 paket, 23 detik, node_modules 360 MB (remotion 4.0.545, three 0.187.0, @react-three/fiber 8.18.0, react 18.3.1). Postinstall dependensi npm dan unduhan registry/Chromium Remotion adalah bagian normal npm install.
- **Lisensi tidak jelas**: paket sumber tidak punya LICENSE. Pemakaian internal uji saja, jangan publikasikan/redistribusikan kode ini, teknik generik saja.

## Adaptasi Nemotron
- Karakter dzeck 2D asli pemeran utama: `src/engine/chars/nemotron-character.ts` disalin persis dari `nemotron.js` (terverifikasi identik), dirender sebagai billboard canvas di cabang `who==='nemotron'` pada `src/engine/chars/rig.tsx` (pose act walk→jalan, bounce/cheer→lompat, lain→berdiri; ekspresi dipetakan). Entri `nemotron` di LOOKS/SHAPES hanya untuk skala framing kamera. Rig kepala bola kit tidak jadi pemeran utama; satu pendukung (grandma) dipakai di video uji.
- Video uji `src/videos/02_uji_nemotron/` (salinan 01_example): pemeran utama diganti nemotron, caption kata per kata Bahasa Indonesia, rujukan kata takes/stage disesuaikan.
- `remotion.config.ts`: adaptasi Linux tanpa GPU — SwiftShader langsung + flag `enable-unsafe-swiftshader`; tanpa ini WebGL context gagal dibuat (terbukti 2 kali gagal sebelum adaptasi).
- Set bawaan toko kelontong/downtown 1930-an hanya untuk uji still; sebelum produksi wajib diganti kampung Indonesia. Caption kata per kata, QC FULL 12 + gerbang kontak + bbox utuh adalah syarat produksi nanti (dicatat di skill `ricks-clips-25d`).

## Verifikasi
- Gates bawaan kit untuk video uji: **GATES: PASS hard=0 waived=0 warnings=0** (logic/floor/camin/camface/crop/occl/fgblock).
- Typecheck `tsc -p tsconfig video` menghasilkan 349 baris error JSX R3F yang sudah ada dari kit aslinya (juga di 01_example, @types/react 19 vs react 18); bukan dari adaptasi Nemotron. Render webpack Remotion tetap jalan.
- Still Preview 540×960 frame 60: berhasil 26 detik (termasuk bundling), `out/uji-preview.png`.
- Still final 1080×1920 frame 15: berhasil **61 detik**, `out/uji-ricks25d.png` (2,6 MB). Visual terbaca: karakter dzeck 2D asli utuh tidak kepotong, kaki menapak trotoar, bayangan kontak ada, pendukung rig di samping, dunia 3D toon outline tinta (toko, awning, rak, jalan), caption kata "ini" di ~70% tinggi, kamera framing grammar bawaan.
- Preview gerak 3 detik (frame 60–149, Preview 540×960, concurrency 2): berhasil, `out/uji-ricks25d.mp4` 726 KB h264 30fps, waktu render **9 menit 22 detik** untuk 90 frame (~6,2 detik/frame dinding, RAM mesin sangat ketat saat itu). Frame tengah terverifikasi visual: karakter utuh, pose lompat/lambai, kaki dekat lantai, latar toon terbaca. Artinya film 50–60 detik di 540×960 saja bisa ~5–6 jam pada kecepatan ini; final 1080×1920 lebih lama lagi.

## Kekurangan jujur
- Lisensi tidak jelas (di atas) — risiko hukum bila kode ini dipakai apa adanya untuk produksi komersial; yang aman diambil hanya teknik generiknya.
- Set/kostum pendukung masih Amerika 1930-an; belum ada set kampung Indonesia, belum ada voice/dialog mulut untuk Nemotron (billboard pose berdiri/jalan/lompat saja, ekspresi terbatas, tidak ada lip-sync per kata, tidak ada grip tangan-benda untuk pemeran utama).
- Cabang `chars_full` (REMOTION_LOOK=full) belum diberi cabang nemotron; uji ini tier Lite saja.
- Render CPU SwiftShader lambat; film 50–60 detik final 1080×1920 akan antre lama, klaim 4K artikel tidak realistis di mesin ini.
- Gaya ini belum dicoba jadi film; tidak dipakai produksi sebelum stop berakhir dan dzeck bilang lanjut, kecuali perintah khusus.
