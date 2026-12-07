# AGENTS.md

Panduan untuk coding agent di repo ini. Baca seluruhnya sebelum mengubah apa pun.

## Tentang proyek
| Folder | Isi |
|---|---|
| `api-go/` | API Go (hanya standard library), data di memori |
| `web-react/` | Frontend React + Vite (JavaScript), memanggil `api-go` |
| `.github/` | CI dan template PR |

## Cara build dan test
Semua perintah ini wajib lulus sebelum PR. `gofmt -l .` harus tidak mencetak apa pun.

```bash
cd api-go && gofmt -l .
cd api-go && go vet ./...
cd api-go && go test ./...
cd web-react && npm ci
cd web-react && npm run lint
cd web-react && npm test
cd web-react && npm run build
```

## Aturan kerja
1. Satu tiket per branch.
2. Ubah hanya file yang dibutuhkan tiket.
3. Tulis test dulu. Jalankan dan tunjukkan test GAGAL. Baru perbaiki kode sampai test lulus.
4. `tasks.md` wajib memuat kedua langkah jalankan test: satu kali gagal, satu kali lulus.
5. Jangan ubah test lama supaya lulus.
6. Validasi ada di backend dan frontend. Backend adalah sumber kebenaran.
7. Pesan error berbahasa Indonesia dengan format `{"error": "pesan"}`.
8. Input salah menghasilkan 400, bukan panic. Data tidak ditemukan menghasilkan 404.
9. Di akhir setiap tiket, jalankan semua perintah wajib di atas, lalu `git status`.

## Dilarang
- Mengubah `.github/`, `AGENTS.md`, `.kiro/steering/`, atau `docs/checklist-review.md`.
- Menambah dependency tanpa disebut tiket.
- Menulis secret di kode, log, atau PR.
- Menulis data pribadi (nama petani) ke log.
- Push langsung ke `main`.
- Menambah aturan yang tidak ada di kriteria tiket.

## Konvensi kode
- Go: stdlib saja, kode diformat `gofmt`, test table-driven di `*_test.go`.
- JavaScript: ES module, logika di `src/lib/*.mjs` dengan test `node --test`, komponen di `.jsx`.

## Keputusan arsitektur
Lihat `docs/adr/` sebelum mengubah keputusan yang sudah tercatat di sana.
