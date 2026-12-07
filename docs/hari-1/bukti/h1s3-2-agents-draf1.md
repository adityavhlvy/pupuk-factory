# AGENTS.md

Panduan untuk coding agent di repo ini. Baca seluruhnya sebelum mengubah apa pun.

## Tentang proyek
Aplikasi rekomendasi dosis pupuk untuk latihan pelatihan "From Copilot to Software Factory".
Angka dosis fiktif, bukan rekomendasi agronomi resmi.

| Folder | Isi |
|---|---|
| `api-go/` | API Go, hanya standard library. Data disimpan di memori. |
| `web-react/` | Frontend React 19 + Vite (JavaScript). Memanggil `api-go`. |
| `.github/` | CI (`workflows/ci.yml`) dan template PR. |
| `docs/` | Dokumen tim: `adr/`, `checklist-review.md`, `definition-of-done.md`. |

Arsitektur singkat: `web-react` memanggil `api-go` lewat `POST/GET /rekomendasi`. Endpoint:
`GET /health`, `POST /rekomendasi`, `GET /rekomendasi`, `GET /rekomendasi/{id}`, `GET /ringkasan`.
Data model: `Rekomendasi` (id, nama_petani, komoditas, luas_ha, hara_tanah, dosis, karung) di `api-go/store.go`.
Rumus: dosis = dosis dasar per ha x faktor hara (rendah 1,25, sedang 1,0, tinggi 0,75) x luas. Karung 50 kg, bulat ke atas.

## Cara build dan test
Semua perintah ini wajib lulus sebelum PR. Sama dengan yang dijalankan CI.

```bash
cd api-go && gofmt -l .
cd api-go && go vet ./...
cd api-go && go test ./...
cd web-react && npm ci
cd web-react && npm run lint
cd web-react && npm test
cd web-react && npm run build
```
`gofmt -l .` harus tidak mencetak apa pun. Node harus 22.12 atau lebih baru.
Jalankan lokal: `cd api-go && go run .` (port 8080), `cd web-react && npm run dev` (port 3000).

## Aturan kerja
1. Satu tiket per branch. Satu branch jangan memuat dua tiket.
2. Ubah hanya file yang dibutuhkan tiket. Tidak ada refactor atau perapian di luar tiket.
3. Tulis test dulu. Jalankan dan tunjukkan test GAGAL. Baru perbaiki kode sampai lulus, lalu jalankan lagi dan tunjukkan lulus.
4. Setiap `tasks.md` wajib memuat kedua langkah jalankan test: jalankan test (harus gagal), lalu jalankan test (harus lulus).
5. Jangan ubah test lama supaya lulus. Bila test lama salah, laporkan ke manusia.
6. Validasi ada di backend dan frontend. Backend adalah sumber kebenaran. Frontend hanya kenyamanan pengguna dan memakai teks pesan yang sama.
7. Pesan error memakai bahasa Indonesia dengan format `{"error": "pesan"}` lewat `writeError`.
8. Input salah menghasilkan 400, bukan panic. Data tidak ditemukan menghasilkan 404.
9. Di akhir setiap tiket, jalankan semua perintah wajib di atas, lalu `git status`. Laporkan hasilnya.
10. Isi PR dengan template di `.github/pull_request_template.md`: nomor tiket, apa yang berubah, kenapa, cara menguji.
11. Logika frontend yang perlu dites ditaruh di `web-react/src/lib/*.mjs`, bukan di `App.jsx`.

## Dilarang
- Mengubah `.github/`, `AGENTS.md`, `.kiro/steering/`, atau `docs/checklist-review.md`.
- Menambah dependency tanpa disebut di tiket (termasuk `go get` dan `npm install`).
- Menulis secret (token, DSN, password, file `.env`) di kode, log, atau PR.
- Menulis data pribadi, terutama nama petani, ke log.
- Push langsung ke `main`.
- Menambah aturan atau fitur yang tidak ada di kriteria tiket.
- Meng-commit `node_modules/`, `dist/`, `docs/agent-runs/`, atau binary `api-go/api-go`.

## Konvensi kode
- Go: stdlib saja, format dengan `gofmt`, nama fungsi dan komentar berbahasa Indonesia, test table-driven di `*_test.go`.
- JavaScript: ES module (`.mjs` untuk logika, `.jsx` untuk komponen), test dengan `node --test` di `src/lib/*.test.mjs`.
- Pesan untuk pengguna selalu berbahasa Indonesia.
- Build tag `sentry` hanya untuk laporan error ke Sentry. Jangan dipakai di build biasa.

## Pesan error yang berlaku
- `body harus JSON` (400)
- `id harus angka` (400)
- `Komoditas harus padi, jagung, atau kedelai` (400)
- `Hara tanah N, P, dan K harus rendah, sedang, atau tinggi` (400)
- `Luas lahan harus lebih dari 0` (frontend)
- `terjadi kesalahan di server` (500)

## Tips
- "Go to definition" untuk `captureError` membuka `sentry_disabled.go`, karena tanpa `-tags sentry` file itu yang dikompilasi.
- `npm run dev` memakai `--strictPort`. Bila port 3000 terpakai, perintah berhenti dengan pesan error.
- Tabel dosis dan faktor hara ada di `api-go/dosis.go`.

## Keputusan arsitektur
Lihat `docs/adr/`. Contoh: validasi di backend sebagai sumber kebenaran.
