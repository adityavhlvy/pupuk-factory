# Tech

Perintah wajib, aturan kerja, larangan: lihat AGENTS.md

## Stack
- api-go: Go 1.23, standard library saja (api-go/go.mod, AGENTS.md)
- web-react: React 19.3.1 + Vite 8.4.0, JavaScript, Node >= 22.12 (web-react/package.json)
- Sentry opsional lewat build tag `sentry` (api-go/sentry_enabled.go, api-go/sentry_disabled.go)
- Penyimpanan: memori, `Store` dengan `sync.Mutex` (api-go/store.go)

## Pola error
- Input pengguna salah: 400, bukan panic/500 (AGENTS.md, api-go/handler.go: buatRekomendasi)
- Data tidak ditemukan: 404 (AGENTS.md)
- Error dikembalikan sebagai nilai `error` untuk input pengguna (AGENTS.md, api-go/dosis.go: hitungDosis)

## Pola test
- Table-driven, nama kasus bahasa Indonesia (AGENTS.md, api-go/handler_test.go)
- Bug wajib punya test yang gagal dulu, jalankan dan tunjukkan outputnya, baru perbaiki sampai lulus (AGENTS.md)
- Test HTTP memakai helper `kirim()` (api-go/handler_test.go)
- Frontend: `node --test`, logika di `src/lib/*.mjs` (web-react/package.json, AGENTS.md)
