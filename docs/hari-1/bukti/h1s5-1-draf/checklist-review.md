# Checklist review: PR buatan agent

Dipakai reviewer manusia saat membaca diff. Jawab setiap pertanyaan dengan ya atau tidak.
Satu jawaban "tidak" berarti minta revisi. Tulis alasannya di bagian "Catatan rework".

## Kesesuaian
- [ ] Apakah deskripsi PR menyebut ID tiket yang benar?
- [ ] Apakah setiap kriteria penerimaan tiket punya perilaku yang bisa ditunjuk di diff?
- [ ] Apakah semua file di diff dibutuhkan oleh tiket ini?
- [ ] Apakah diff bebas dari perubahan di `.github/`, `AGENTS.md`, `opencode.jsonc`, `.kiro/steering/`, dan `docs/checklist-review.md`?
- [ ] Apakah diff bebas dari dependency baru yang tidak disebut di tiket?
- [ ] Apakah diff bebas dari perapian atau refactor kode di luar scope?
- [ ] Apakah bagian "Kenapa" di deskripsi PR menunjuk kriteria penerimaan tiket?

## Test
- [ ] Apakah setiap perilaku baru atau perbaikan bug punya test di diff?
- [ ] Apakah ada output test GAGAL (sebelum kode diubah) di deskripsi PR atau `tasks.md`?
- [ ] Apakah test baru akan gagal jika kode produksi di diff dibatalkan?
- [ ] Apakah diff bebas dari perubahan atau penghapusan test lama?
- [ ] Jika test lama diubah, apakah alasannya tertulis di deskripsi PR?
- [ ] Apakah ada test untuk input salah (400) dan data tidak ditemukan (404), bila endpoint berubah?
- [ ] Apakah ada test untuk nilai batas (nol, negatif, kosong), bila logika angka berubah?
- [ ] Apakah hasil `gofmt -l .`, `go vet`, `go test`, `npm test`, `npm run lint`, dan `npm run build` tercatat lulus, dan status CI hijau?

## Keamanan & data
- [ ] Apakah diff bebas dari secret, token, atau API key (di kode, test, log, deskripsi PR)?
- [ ] Apakah diff bebas dari penulisan nama petani atau data pribadi ke log?
- [ ] Apakah input pengguna divalidasi di backend, bukan hanya di frontend?
- [ ] Apakah validasi frontend di `validasi.mjs` konsisten dengan aturan backend?
- [ ] Apakah input salah menghasilkan 400 dengan pesan JSON `{"error": "..."}`, tanpa panic atau 500?
- [ ] Apakah pesan error untuk pengguna berbahasa Indonesia?
- [ ] Apakah angka dosis tetap dihitung di backend, dan tidak ada angka dosis baru yang tidak ada di tiket?
- [ ] Apakah diff bebas dari push atau konfigurasi yang menyentuh `main` secara langsung?

## Kualitas
- [ ] Apakah kode Go lolos `gofmt` dan mengembalikan error, bukan panic, untuk input pengguna?
- [ ] Apakah test Go table-driven dengan nama kasus berbahasa Indonesia?
- [ ] Apakah logika React ada di `src/lib/*.mjs`, dengan `App.jsx` tetap tipis?
- [ ] Apakah diff bebas dari kode mati, kode yang dikomentari, dan debug print?
- [ ] Apakah diff bebas dari duplikasi logika yang sudah ada di tempat lain di repo?
- [ ] Apakah nama fungsi dan variabel jelas dan sesuai gaya file sekitarnya?
- [ ] Apakah perubahan sesuai keputusan di `docs/adr/`?
- [ ] Apakah deskripsi PR mengikuti template dan semua bagiannya terisi?

## Catatan rework
Isi hanya jika ada jawaban "tidak".

- [ ] Apakah setiap jawaban "tidak" di atas ditulis sebagai satu komentar di PR dengan nomor butir dan file:baris?
- [ ] Apakah setiap komentar menyebut hasil yang diharapkan, sehingga agent bisa memeriksanya sendiri?
- [ ] Apakah PR diberi status "minta revisi" (bukan setuju) sampai semua butir "tidak" diperbaiki?
- [ ] Setelah revisi, apakah butir yang tadinya "tidak" dicek ulang di diff terbaru?
- [ ] Apakah test dan build dijalankan ulang dan lulus setelah revisi?
