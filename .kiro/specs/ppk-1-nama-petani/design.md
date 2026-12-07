# Dokumen Design: PPK-1 Nama petani wajib diisi

## Ringkasan

Backend menolak `nama_petani` kosong dengan 400 dan pesan `Nama petani wajib diisi`. Frontend mengulang aturan yang sama di `validasiForm` agar pengguna tahu sebelum request dikirim. Backend adalah sumber kebenaran (AGENTS.md aturan 5, ADR 0002).

## File yang diubah

| File | Perubahan | Requirement |
|---|---|---|
| `api-go/handler.go` | Di `buatRekomendasi`, tolak nama kosong sebelum `hitungDosis`. | 1, 2 |
| `api-go/handler_test.go` | Kasus baru di `TestBuatRekomendasiDitolak`. | 1, 2 |
| `web-react/src/lib/validasi.mjs` | `validasiForm` memeriksa `nama_petani`. | 3 |
| `web-react/src/lib/validasi.test.mjs` | Test nama kosong dan nama terisi. | 3 |

`web-react/src/App.jsx` tidak diubah. `kirim` sudah memanggil `validasiForm(form)`, menampilkan hasilnya lewat `setPesan`, lalu `return` sebelum `fetch`, sehingga Requirement 3 kriteria 1 dan 2 terpenuhi lewat `validasiForm`.

## Pendekatan

### Backend
Setelah decode JSON berhasil, periksa `strings.TrimSpace(in.NamaPetani) == ""`. Jika benar, panggil `writeError(w, http.StatusBadRequest, "Nama petani wajib diisi")` lalu return. Field yang tidak dikirim terdecode sebagai `""`, jadi satu pemeriksaan mencakup field tidak ada, `""`, dan hanya spasi (Requirement 1 kriteria 1 sampai 3). Pemeriksaan diletakkan sebelum `hitungDosis`. Body yang bukan JSON tetap menghasilkan "body harus JSON".

### Frontend (wajib)
Frontend wajib diubah karena tiket menyebut form (Requirement 3, AGENTS.md aturan 5, steering structure.md). Di `validasiForm`, tambahkan `nama_petani` ke parameter dan kembalikan `"Nama petani wajib diisi"` bila `String(nama_petani ?? "").trim() === ""`. Pesan harus sama persis dengan backend. Pemeriksaan nama diletakkan pertama, sesuai urutan field pada form.

## Keputusan

1. Nama petani tidak ditulis ke log. Nama adalah data pribadi (AGENTS.md bagian Dilarang, steering product.md). Perubahan ini tidak menambah `log.Printf`, dan pesan error tidak menyertakan nilai nama.
2. Satu pemeriksaan `TrimSpace` di backend untuk tiga kasus, tanpa aturan tambahan (panjang, karakter) karena di luar lingkup requirements.
3. Pesan error ditulis sebagai literal yang sama di backend dan frontend, tanpa terjemahan di frontend (ADR 0002).
4. Tidak ada dependency baru. `strings` adalah stdlib.
5. Data lama bernama kosong tidak disentuh (Out of Scope 4). Fallback `(tanpa nama)` di `App.jsx` tetap ada untuk data itu.

## Strategi test

Urutan wajib (AGENTS.md aturan 3): tulis test, jalankan, harus GAGAL, perbaiki, jalankan sampai lulus. Test lama tetap lulus dan tidak boleh diubah (AGENTS.md aturan 4).

### Backend (`api-go/handler_test.go`)
Tambah kasus ke tabel `TestBuatRekomendasiDitolak` (nama kasus bahasa Indonesia, helper `kirim()`), semua dengan data lain valid dan pesan yang diharapkan `Nama petani wajib diisi`:
- body tanpa field `nama_petani` → 400 "Nama petani wajib diisi"
- `nama_petani` `""` → 400
- `nama_petani` `"   "` → 400

Tambah satu kasus penerimaan: `nama_petani` `"Pak Tani"` dengan data valid → 201. `TestBuatRekomendasi` yang sudah ada juga mencakup ini.

### Frontend (`web-react/src/lib/validasi.test.mjs`)
Tambah test: `nama_petani` `""`, `"   "`, dan tidak ada → `"Nama petani wajib diisi"`. Test "form lengkap dianggap valid" yang sudah ada tetap harus mengembalikan `null`.

### Langkah
1. Tulis test backend. Jalankan `cd api-go && go test ./...`. Harus GAGAL: kasus nama kosong mendapat 201, bukan 400.
2. Ubah `handler.go`. Jalankan lagi sampai lulus, termasuk test lama.
3. Tulis test frontend. Jalankan `cd web-react && npm test`. Harus GAGAL: `validasiForm` mengembalikan `null`, bukan pesan.
4. Ubah `validasi.mjs`. Jalankan lagi sampai lulus, termasuk test lama.
5. Jalankan semua perintah di AGENTS.md (Cara build dan test), lalu `git status`.
