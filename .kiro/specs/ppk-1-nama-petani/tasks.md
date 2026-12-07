# Rencana Kerja: PPK-1 Nama petani wajib diisi

Urutan: test dulu, lalu perbaikan. Test lama tidak boleh diubah (AGENTS.md aturan 4).

- [ ] 1. Tulis test backend di `api-go/handler_test.go` (Requirement 1, 2)
  - [ ] 1.1 Tambah kasus ke `TestBuatRekomendasiDitolak`: body tanpa `nama_petani`, `nama_petani` `""`, dan `"   "`, semuanya 400 dengan pesan "Nama petani wajib diisi"
  - [ ] 1.2 Tambah kasus nama `"Pak Tani"` dengan data valid → 201
  - [ ] 1.3 Jalankan `cd api-go && go test ./...` dan pastikan GAGAL (kasus nama kosong mendapat 201, bukan 400). Ini bukti test menguji perilaku baru. Simpan outputnya sebelum perbaikan backend

- [ ] 2. Perbaiki backend di `api-go/handler.go` (Requirement 1, 2)
  - [ ] 2.1 Di `buatRekomendasi`, setelah decode JSON dan sebelum `hitungDosis`, tolak `strings.TrimSpace(in.NamaPetani) == ""` dengan `writeError(w, http.StatusBadRequest, "Nama petani wajib diisi")`
  - [ ] 2.2 Tambah import `strings`
  - [ ] 2.3 Jalankan `cd api-go && go test ./...` sampai lulus, termasuk test lama

- [ ] 3. Tulis test frontend di `web-react/src/lib/validasi.test.mjs` (Requirement 3)
  - [ ] 3.1 Tambah test: `nama_petani` `""`, `"   "`, dan tidak ada → `"Nama petani wajib diisi"`
  - [ ] 3.2 Jalankan `cd web-react && npm test` dan pastikan GAGAL (`validasiForm` mengembalikan `null`, bukan pesan). Simpan outputnya sebelum perbaikan frontend

- [ ] 4. Perbaiki frontend di `web-react/src/lib/validasi.mjs` (Requirement 3)
  - [ ] 4.1 Tambah `nama_petani` ke parameter `validasiForm` dan kembalikan `"Nama petani wajib diisi"` bila kosong setelah trim, diperiksa pertama
  - [ ] 4.2 Jalankan `cd web-react && npm test` sampai lulus, termasuk test lama

- [ ] 5. Verifikasi akhir
  - [ ] 5.1 Jalankan semua perintah wajib di AGENTS.md (bagian Cara build dan test), satu per satu:
    - `cd api-go && gofmt -l .` (tidak boleh menampilkan apa pun)
    - `cd api-go && go vet ./...`
    - `cd api-go && go test ./...`
    - `cd web-react && npm test`
  - [ ] 5.2 Jalankan `git status` dan pastikan hanya 4 file yang berubah: `api-go/handler.go`, `api-go/handler_test.go`, `web-react/src/lib/validasi.mjs`, `web-react/src/lib/validasi.test.mjs`
