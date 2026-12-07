# Definition of Done: PR buatan agent

PR dianggap selesai hanya jika semua kotak di bawah bisa dicentang. Satu kotak kosong berarti PR belum selesai.

## Tiket dan scope
- [ ] PR mengerjakan satu tiket, dan ID tiket tertulis di bagian "Tiket" deskripsi PR.
- [ ] Nama branch berformat `<ID-TIKET>-<deskripsi-singkat>`.
- [ ] Setiap kriteria penerimaan tiket punya perilaku yang bisa ditunjuk di diff atau di test.
- [ ] `git status` hanya menampilkan file yang dibutuhkan tiket.
- [ ] Tidak ada perubahan di `.github/`, `AGENTS.md`, `opencode.jsonc`, `.kiro/steering/`, atau `docs/checklist-review.md`.
- [ ] Tidak ada dependency baru, kecuali disebut di tiket.

## Test
- [ ] Setiap perilaku baru atau perbaikan bug punya test.
- [ ] Output test yang GAGAL (sebelum kode diubah) tercatat di deskripsi PR atau `tasks.md`.
- [ ] `tasks.md` memuat dua langkah "jalankan test": satu untuk merah, satu untuk hijau.
- [ ] Tidak ada test lama yang diubah atau dihapus. Jika ada, alasannya tertulis di deskripsi PR.
- [ ] Test API memeriksa kode status 400 untuk input salah dan 404 untuk data tidak ditemukan, bila endpoint terkait berubah.

## Build dan lint
- [ ] `cd api-go && gofmt -l .` tidak menampilkan apa pun.
- [ ] `cd api-go && go vet ./...` lulus.
- [ ] `cd api-go && go test ./...` lulus.
- [ ] `cd web-react && npm test` lulus.
- [ ] `cd web-react && npm run lint` lulus.
- [ ] `cd web-react && npm run build` lulus.

## Perilaku dan keamanan
- [ ] Validasi input ada di backend (`api-go`) dan di `web-react/src/lib/validasi.mjs`, bila input berubah.
- [ ] Input pengguna yang salah menghasilkan 400, bukan panic atau 500.
- [ ] Pesan error untuk pengguna berbahasa Indonesia dengan format `{"error": "pesan"}`.
- [ ] Tidak ada secret, token, atau API key di kode, test, log, atau deskripsi PR.
- [ ] Tidak ada nama petani atau data pribadi lain yang ditulis ke log.

## Kualitas
- [ ] Kode Go mengikuti konvensi: error dikembalikan, bukan panic, untuk input pengguna.
- [ ] Test Go berbentuk table-driven dengan nama kasus berbahasa Indonesia.
- [ ] Logika React (validasi, baca/format angka) ada di `src/lib/*.mjs`, dan `src/App.jsx` tetap tipis.
- [ ] Tidak ada kode yang dikomentari, kode mati, atau debug print yang tertinggal.
- [ ] Perubahan struktur proyek sudah dicek terhadap `docs/adr/`.

## Deskripsi PR
- [ ] Deskripsi mengikuti `.github/pull_request_template.md` dan semua bagiannya terisi.
- [ ] Bagian "Kenapa" menunjuk kriteria penerimaan tiket.
- [ ] Bagian "Cara menguji" berisi perintah yang benar-benar dijalankan.
- [ ] Bagian "Dibuat oleh" menyebut agent yang membuat PR dan nama reviewer.
- [ ] PR di-assign ke `adityavhlvy`.
- [ ] PR tidak diarahkan langsung ke `main` lewat push, dan dibuka lewat branch tiket.
