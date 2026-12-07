# Tech

## Stack
- api-go: Go 1.23, standard library saja (api-go/go.mod)
- web-react: React 19.3.1, Vite 8.4.0, JavaScript, Node >= 22.12 (web-react/package.json)
- Sentry opsional lewat build tag `sentry` (api-go/sentry_enabled.go)

## Perintah build dan test
cd api-go && gofmt -l .
cd api-go && go vet ./...
cd api-go && go test ./...
cd web-react && npm test
CI juga: npm run lint, npm run build (AGENTS.md)

## Pola error
- Input salah: 400 dengan {"error": "pesan"} bahasa Indonesia (api-go/handler.go: writeError)
- Data tidak ditemukan: 404 (AGENTS.md)
- Panic ditangkap withRecover jadi 500 (api-go/handler.go)
- Error dikembalikan, bukan panic, untuk input pengguna (AGENTS.md)

## Pola test
- Table-driven, nama kasus bahasa Indonesia (AGENTS.md)
- Bug wajib punya test yang gagal dulu, lalu lulus (AGENTS.md)
- Test HTTP memakai helper kirim() (api-go/handler_test.go)
- Frontend: node --test, logika di src/lib/*.mjs (web-react/package.json)

## Konvensi penamaan
Go gofmt, React komponen fungsi (AGENTS.md)

## Security notes
Tanpa secret di kode, tanpa nama petani di log (AGENTS.md)
