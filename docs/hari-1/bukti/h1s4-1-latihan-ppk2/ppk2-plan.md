# Implementation Plan · PPK-2 Endpoint daftar komoditas

Repo: `/tmp/ppk2-latihan` (salinan kode awal, bukan repo git). Aturan: `AGENTS.md` di repo — test dulu,
dibuktikan GAGAL, baru kode; tanpa dependency baru; pesan error bahasa Indonesia; jangan ubah `.github/`.

## 1. Urutan kerja

| # | Langkah | Perintah | Hasil yang diharapkan |
|---|---|---|---|
| 0 | Baseline: pastikan kode awal hijau sebelum diubah | `cd /tmp/ppk2-latihan/api-go && gofmt -l . && go vet ./... && go test -count=1 ./...` | `gofmt -l` kosong, vet exit 0, test `ok` |
| 1 | Tulis test lebih dulu di `api-go/handler_test.go`: `TestDaftarKomoditas` — `GET /komoditas` → 200, decode ke `[]KomoditasInfo`, bandingkan isi + urutan dengan jagung, kedelai, padi (300/150/100, 50/100/75, 250/100/75) | — | file test bertambah, kode belum berubah |
| 2 | Jalankan test dan **tunjukkan GAGAL**, simpan output | `cd /tmp/ppk2-latihan/api-go && go test -count=1 ./...` lalu `go test -count=1 -run TestDaftarKomoditas -v ./...` | command pertama exit ≠ 0 dengan `FAIL`; penyebab: `undefined: KomoditasInfo` (kode belum ada). Output disimpan di `/tmp/ppk2-test-merah.txt` |
| 3 | Tulis kode: tipe `KomoditasInfo` + fungsi `daftarKomoditas()` di `api-go/dosis.go` (baca `dosisDasarPerHa`, urutkan dengan `sort.Slice`), tambah `import "sort"` | — | kompilasi lulus |
| 4 | Daftarkan rute `GET /komoditas` di `NewRouter` (`api-go/handler.go`), pola sama dengan `GET /ringkasan` | — | endpoint aktif |
| 5 | Jalankan test sampai **LULUS** (test baru + test lama) | `cd /tmp/ppk2-latihan/api-go && go test -count=1 ./...` | `ok` exit 0 |
| 6 | Verifikasi akhir (lihat bagian 4) | `gofmt -l .`, `go vet ./...`, `go test -count=1 ./...`, cek endpoint hidup via `curl` sekali | semua hijau |
| 7 | (opsional, hanya jika ada perubahan format) `gofmt -w` pada file yang ditandai, lalu ulangi langkah 6 | `gofmt -w api-go/dosis.go api-go/handler.go api-go/handler_test.go` | `gofmt -l .` kosong |

Kapan GAGAL diharapkan: **hanya di langkah 2**. Setelah langkah 3–4 tidak boleh ada test merah,
dan test lama (`TestHealth`, `TestBuatRekomendasi`, `TestBuatRekomendasiDitolak`,
`TestBuatRekomendasiNamaTerisiDiterima`, `TestAmbilRekomendasi`, `TestRingkasan`, `TestHitungDosis`,
`TestHitungDosisInputSalah`, `TestJumlahKarung`) harus tetap lulus tanpa diubah.

## 2. File yang diubah dan alasannya

| File | Perubahan | Alasan |
|---|---|---|
| `api-go/handler_test.go` | tambah `TestDaftarKomoditas` | kriteria 1 & 2 tiket (200, semua komoditas, urut abjad, bentuk field + angka dosis). Test lewat router (bukan fungsi langsung) supaya rute benar-benar teruji |
| `api-go/dosis.go` | tambah `KomoditasInfo` + `daftarKomoditas()` + `import "sort"` | data dosis dasar sudah ada di `dosisDasarPerHa`; satu sumber angka, tidak menduplikasi tabel. Urutan abjad eksplisit karena map Go tidak berurutan |
| `api-go/handler.go` | satu baris `mux.HandleFunc("GET /komoditas", ...)` | endpoint harus terdaftar di router |

Tidak ada file baru, tidak ada dependency baru (hanya `sort` dari stdlib), tidak ada perubahan
di `web-react/`.

## 3. Di luar lingkup (tidak dikerjakan)

- Frontend (`web-react/`): tidak ada halaman/konsumsi `/komoditas`, tidak menyentuh `App.jsx`.
- Tidak mengubah `hitungDosis`, `dosisDasarPerHa`, faktor hara, atau bobot angka dosis.
- Tidak menambah filter/pagination/query param (mis. `?hara=`) pada `/komoditas`.
- Tidak mengubah endpoint lain (`/health`, `/rekomendasi`, `/rekomendasi/{id}`, `/ringkasan`).
- Tidak mengerjakan PPK-1 (validasi `nama_petani`), PPK-3, PPK-4.
- Tidak mengubah `.github/`, `AGENTS.md`, `README.md`, `docs/`.
- Tidak menjalankan git apa pun (repo ini bukan repo git).
- Tidak menambah test unit terpisah untuk `daftarKomoditas`; test lewat API sudah menutupi perilaku
  yang diminta tiket (kerapian: satu test, bukan dua).

## 4. Cara verifikasi akhir

```bash
cd /tmp/ppk2-latihan/api-go
gofmt -l .                     # harus kosong (exit 0, tanpa output)
go vet ./...                   # exit 0
go test -count=1 ./...         # exit 0, "ok  pupuk-factory/api-go"
```

Cek perilaku nyata (bukan hanya test):

```bash
cd /tmp/ppk2-latihan/api-go && go run . &   # server di :8080
curl -s localhost:8080/komoditas            # JSON array 3 item, urut jagung, kedelai, padi
curl -s -o /dev/null -w '%{http_code}\n' localhost:8080/rekomendasi   # 200, endpoint lain tetap jalan
```

Bukti merah disimpan di `/tmp/ppk2-test-merah.txt`; bukti hijau di `/tmp/ppk2-test-hijau.txt`.
Kriteria lulus: ketiga perintah wajib hijau + `curl /komoditas` mengembalikan 3 item urut abjad
dengan field `komoditas`, `urea_kg_per_ha`, `sp36_kg_per_ha`, `kcl_kg_per_ha`, dan padi = 250/100/75.
