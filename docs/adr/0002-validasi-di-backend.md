# ADR 0002: Validasi wajib di backend, frontend hanya mengulang

- Status: Diterima
- Tanggal: 2026-12-07

## Konteks
AGENTS.md aturan 5: validasi dilakukan di backend (`api-go`) dan frontend (`web-react/src/lib/validasi.mjs`), dengan backend sebagai sumber kebenaran. Backend mengembalikan 400 untuk input salah (aturan 7) dengan format `{"error": "pesan"}` (aturan 6, `api-go/handler.go` fungsi `writeError`). Frontend mengakses API lewat `fetch`, sehingga klien lain bisa melewati form.

## Keputusan
- Setiap aturan validasi wajib ada di `api-go`.
- Form frontend mengulang aturan yang sama demi pengalaman pengguna, tetapi tidak boleh menjadi satu-satunya tempat validasi.
- Pesan `error` dari backend ditampilkan apa adanya di frontend (`Gagal: ${data.error}` di `web-react/src/App.jsx`).

## Konsekuensi
- ✅ Input salah dari klien mana pun tetap ditolak dengan 400.
- ✅ Pengguna melihat kesalahan form tanpa menunggu respons API.
- ✅ Frontend tidak menulis ulang pesan, jadi teks error tidak melenceng dari backend.
- ⚠️ Tiket validasi input form mengubah backend + frontend, masing-masing dengan test.
- ⚠️ Aturan ada di dua tempat (`api-go/dosis.go` dan `validasi.mjs`) dan harus diubah bersamaan.
- ⚠️ Pesan di dua tempat harus dijaga sama secara manual.

## Alternatif yang ditolak
- Validasi hanya di frontend: tidak aman, karena API bisa dipanggil tanpa form.
- Validasi hanya di backend: pengguna baru tahu kesalahan setelah request ke API.
- Frontend menerjemahkan pesan error sendiri: teks bisa berbeda dari backend.
