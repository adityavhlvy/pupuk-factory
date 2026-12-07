# Structure

## Layout monorepo (AGENTS.md)
- api-go/ (REST API Go), web-react/ (form dan riwayat), docs/ (ADR, DoD), .github/ (CI, template PR)

## File penting api-go
- handler.go: `NewRouter`, `buatRekomendasi`, `hitungRingkasan`, `writeError`, `withRecover`, `withCORS`
- dosis.go: `hitungDosis`, `hitungKarung`, `jumlahKarung`
- store.go: `Store` (`Add`, `Get`, `All`)
- main.go: port dari env `PORT`, bawaan 8080 (api-go/main.go)
- handler_test.go, dosis_test.go

## File penting web-react
- src/lib/validasi.mjs: `validasiForm`, `KOMODITAS`, `TINGKAT_HARA`
- src/lib/angka.mjs: `bacaAngka`
- src/App.jsx: komponen tipis, logika di src/lib (AGENTS.md)

## Key types
`HaraTanah`, `Dosis`, `Karung` (api-go/dosis.go); `Rekomendasi`, `Store` (api-go/store.go); `Ringkasan` (api-go/handler.go)

## Endpoints (api-go/handler.go: NewRouter)
`GET /health`, `POST /rekomendasi`, `GET /rekomendasi`, `GET /rekomendasi/{id}`, `GET /ringkasan`

## Data flow
Form -> `validasiForm` (web-react/src/lib/validasi.mjs) -> `POST /rekomendasi` -> `hitungDosis` -> `hitungKarung` -> `Store.Add` -> 201 (api-go/handler.go)

## Jenis tiket -> file
- Tiket validasi: api-go/handler.go + web-react/src/lib/validasi.mjs + test masing-masing (api-go/handler_test.go, web-react/src/lib/validasi.test.mjs)
- Validasi frontend wajib bila tiket menyebut form (AGENTS.md, aturan kerja no. 5)
- Tiket rumus dosis: api-go/dosis.go + api-go/dosis_test.go
