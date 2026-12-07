# ADR 0001: Satu repo (monorepo) untuk api-go dan web-react

- Status: Diterima
- Tanggal: 2026-12-07

## Konteks
Proyek terdiri dari `api-go/` (Go) dan `web-react/` (React + Vite). Keduanya memakai kontrak API yang sama dan aturan kerja yang sama (AGENTS.md aturan 5 dan 6). CI mengerjakan keduanya dalam satu workflow (`.github/workflows/ci.yml`). Satu tiket sering mengubah backend dan frontend sekaligus (mis. validasi input form), jadi agent dan reviewer perlu melihat kedua sisi dalam satu PR.

## Keputusan
`api-go` dan `web-react` disimpan dalam satu repo. Satu `AGENTS.md` di root berlaku untuk semua folder.

## Konsekuensi
- ✅ Satu tiket, satu branch, satu PR bisa mengubah API dan UI sekaligus (AGENTS.md aturan 1).
- ✅ Satu sumber panduan agent: aturan kerja, perintah build/test, dan larangan tidak terduplikasi.
- ✅ Satu workflow CI menguji Go dan web.
- ⚠️ Satu `AGENTS.md` memuat aturan dua bahasa, jadi perlu dijaga agar tetap ringkas.
- ⚠️ Perintah build dan test harus dijalankan per folder (`cd api-go`, `cd web-react`).

## Alternatif yang ditolak
- Dua repo terpisah: perubahan kontrak API butuh dua PR dan dua AGENTS.md yang bisa berbeda.
- AGENTS.md terpisah per folder: aturan lintas folder (validasi, format error) bisa saling bertentangan.
