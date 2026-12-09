# Hari 2 · Merakit pipeline software factory

Isi folder ini:

| File | Isi |
|---|---|
| `log-hari-2.md` | Cerita Hari 2 dengan gambar, angka, dan pelajaran. Mulai dari sini. |
| `log-hari-2-detail.md` | Versi rinci: perintah persis, keluaran mentah, dan rincian setiap langkah |
| `slide-hari-2.pptx` | 16 slide untuk dibagikan. Setiap slide punya catatan pembicara. |
| `slide-hari-2-catatan.md` | Catatan pembicara sebagai teks, untuk dipulihkan kalau deck dibangun ulang |
| `slide-hari-2-previews/` | Gambar pratinjau tiap slide (PNG) |
| `review/review-PPK-14.md` | Formulir review PR agent yang dikirim sebagai komentar PR #24 |
| `bukti/` | Log bot (J1 + J2) dan log panic API |

## Yang selesai di Hari 2

| Sesi | Hasil |
|---|---|
| H2-0 | 4 akun tersambung: Slack app, Sentry project + 3 integrasi, Linear key, model PINTER |
| H2S1 | `docs/blueprint-software-factory.md` terisi 8 tahap |
| H2S2 | Bot triage hidup, 4 pesan uji, tiket Linear otomatis |
| H2S3 | Agent headless di CI, PR #24 dari tiket PPK-14 |
| H2S4 | Review manusia: formulir 17 butir + uji sabotase, merge |
| H2S5 | Aturan alert Sentry `1587205` (Slack + Linear), bot polling 60 detik |
| H2S6 | J1 (Slack → PR #35, ditahan sehari lalu merged) dan J2 (panic → Sentry → PR #36 → kunci #37 → **Resolved**) |

## Angka

| Ukuran | Nilai |
|---|---|
| PR di rentang #18–#38 | 21 PR: **14 merged**, 7 ditutup |
| PR buatan agent | #24, #35, #36 (satu ditolak) |
| Test `triage/` | 25 → 56 |
| Bug nyata dari AI review | 6 |
| Tiket Linear | PPK-14, PPK-18, PPK-19 — semua Done |

## Dua jalur otomatis

```
J1  laporan manusia
    Slack #bug-report → bot → tiket PPK-18 → agent → PR #35

J2  error produksi
    panic /ringkasan → Sentry → tiket PPK-19 → bot → agent → PR #36
                                                              ↓
                                                    ditolak, kunci #37
                                                              ↓
                                              merge → Sentry Resolved otomatis
```

## J1 ditahan satu hari, dan itu benar

**PR #35 (PPK-18) sempat terbuka sehari penuh dengan bug-nya masih hidup di `main`.** `Store.Get` mengembalikan `s.data[id-1]` tanpa cek batas, jadi `GET /rekomendasi/99` panic dan dijawab 500, bukan 404.

Diverifikasi 9 Des 2026 sebelum merge: `go test` dengan `Get(99)` → `panic: index out of range [98]`; `GET /rekomendasi/99` → `500 {"error":"terjadi kesalahan di server"}`.

**Di-merge 9 Des 2026** (`8c1c07c`), PPK-18 otomatis Done. Sesudah merge:

```
GET /rekomendasi/1   → 200
GET /rekomendasi/99  → 404 {"error":"Rekomendasi tidak ditemukan"}
GET /rekomendasi/0   → 404
GET /rekomendasi/-1  → 404
```

Ini bukan kegagalan pipeline. Ini gerbang ✋ bekerja: agent menulis perbaikan yang benar, CI hijau, AI review hijau, dan tetap tidak ada yang masuk `main` sampai manusia memutuskan. Yang salah bukan penahannya, tapi **dokumen Hari 2 yang menulis J1 sebagai selesai padahal belum**.

## Utang test dari PR #35

AI review menandai 4 hal. Dua sudah diputuskan bukan masalah, dua dicatat sebagai utang:

| Temuan | Putusan |
|---|---|
| ID ≤ 0 dijawab 404, bukan 400 | **Bukan masalah.** Tiket minta "ID yang tidak ada → 404". 0 dan −1 tidak ada. |
| Test tidak table-driven | **Utang.** Konvensi `AGENTS.md` minta tabel dengan nama kasus bahasa Indonesia. |
| `_ = json.Decode` diabaikan | **Utang.** Body rusak akan lolos diam-diam. |
| Respons POST tidak diperiksa | **Utang.** Test mengasumsikan ID pertama = 1. |

Tiga utang ini tidak menahan merge karena perbaikan bug produksi tidak bergantung padanya. Dicatat di sini supaya tidak hilang di komentar PR.

## Empat penyimpangan dari panduan

Semuanya dicatat dengan alasan di `log-hari-2-detail.md`:

1. **`ai-review.yml` butuh Actions event policy `26764`** — GitHub memblokir `pull_request_target` di repo publik sejak 2 Desember 2026.
2. **Token dispatch memakai OAuth `gh`**, bukan PAT `triage-dispatch` — GitHub tidak punya API pembuat PAT.
3. **`triage/` menyimpang dari kit di 5 titik** — semua perbaikan bug nyata (path traversal, org slug, pesan lengkapi, `--polling-sekali`, catch di loop).
4. **`go.mod` sempat ter-commit** di PR #37, diperbaiki di #38.

## Yang perlu dibaca lebih dulu

Kalau hanya punya lima menit: **`log-hari-2.md` §16.4** — PR #36 lulus test, CI, dan SAST sambil mengembalikan 404 untuk data kosong. Yang menangkap: AI review dan manusia. Itu alasan gerbang ✋ tidak boleh dilewati.

Rahasia (token, API key, DSN) tidak ada di folder ini. Tempatnya hanya di laptop, di `catatan_peserta/catatan-akun.md`.
