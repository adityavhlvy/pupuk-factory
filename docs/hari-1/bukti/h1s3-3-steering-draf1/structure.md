# Structure

## Layout monorepo
- api-go/ REST API Go
- web-react/ form dan riwayat React
- docs/ ADR, DoD, checklist (AGENTS.md)
- .github/ CI, template PR

## File penting api-go
- main.go: entry point, PORT bawaan 8080 (api-go/README.md)
- handler.go: NewRouter, buatRekomendasi, hitungRingkasan, writeJSON, writeError, withRecover, withCORS
- dosis.go: hitungDosis, hitungKarung, jumlahKarung
- store.go: Store (Add, Get, All)
- handler_test.go, dosis_test.go

## File penting web-react
- src/App.jsx: form dan riwayat, tipis
- src/lib/validasi.mjs: validasiForm, KOMODITAS, TINGKAT_HARA
- src/lib/angka.mjs: bacaAngka
- src/lib/*.test.mjs

## Key types
HaraTanah, Dosis, Karung (api-go/dosis.go); Rekomendasi, Store (api-go/store.go); Ringkasan (api-go/handler.go)

## Endpoints (api-go/handler.go)
GET /health, POST /rekomendasi, GET /rekomendasi, GET /rekomendasi/{id}, GET /ringkasan

## Data flow
Form -> validasiForm -> POST /rekomendasi -> hitungDosis -> hitungKarung -> Store.Add -> JSON 201 (web-react/README.md)

## Jenis tiket -> file
- Validasi: api-go/handler.go, api-go/dosis.go, web-react/src/lib/validasi.mjs, test masing-masing
- Rumus dosis: api-go/dosis.go, api-go/dosis_test.go
- Endpoint: api-go/handler.go, api-go/handler_test.go
- UI: web-react/src/App.jsx

## Working Rules
Satu tiket per branch, ubah hanya file tiket (AGENTS.md)

## File Modification Rules
Jaga backward compatibility. Jangan ubah .github/, AGENTS.md.

## Kiro Configuration
Steering di .kiro/steering/

## Deployment Notes
Belum ada deployment, CI di .github/workflows/ci.yml
