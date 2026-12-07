# Dokumen Design: PPK-1 Nama petani wajib diisi

## Ringkasan

Backend menolak `nama_petani` kosong dengan 400. Frontend mengulang aturan yang sama di `validasiForm`. Backend adalah sumber kebenaran (AGENTS.md aturan 5, ADR 0002).

## File yang diubah

| File | Perubahan |
|---|---|
| `api-go/handler.go` | Di `buatRekomendasi`, tolak nama kosong sebelum `hitungDosis`. |
| `api-go/handler_test.go` | Kasus baru di `TestBuatRekomendasiDitolak`. |
| `web-react/src/lib/validasi.mjs` | `validasiForm` memeriksa `nama_petani`. |
| `web-react/src/lib/validasi.test.mjs` | Test nama kosong. |

`web-react/src/App.jsx` tidak perlu diubah: `kirim` sudah memanggil `validasiForm(form)`, menampilkan hasilnya lewat `setPesan`, lalu `return` sebelum `fetch`.

## Pendekatan

### Backend
Setelah decode JSON berhasil, periksa `strings.TrimSpace(in.NamaPetani) == ""`. Jika benar, panggil `writeError(w, http.StatusBadRequest, "Nama petani wajib diisi")` lalu return. Field yang tidak dikirim terdecode sebagai `""`, jadi satu pemeriksaan mencakup tiga kasus requirement 1.

### Frontend
Frontend opsional: bila waktu cukup, tambahkan pemeriksaan nama di `validasiForm` dengan pesan yang sama.

## Property-Based Testing

### Properti 1: Nama kosong selalu ditolak
Untuk semua string yang hanya berisi spasi, API menjawab 400.

### Properti 2: Nama terisi diterima
Untuk semua string dengan minimal satu karakter bukan spasi dan data lain valid, API menjawab 201.

## Test

- Backend: tambah kasus ke tabel `TestBuatRekomendasiDitolak`.
- Frontend: tambah test di `validasi.test.mjs`.

## Checklist implementasi

- ✅ Tambah pemeriksaan di `buatRekomendasi`
- ✅ Tambah pemeriksaan di `validasiForm`
- ✅ Tambah test backend dan frontend
