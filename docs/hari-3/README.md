# Hari 3 · Mengukur, mengendalikan, membawa pulang

Isi folder ini:

| File | Isi |
|---|---|
| `log-hari-3.md` | Cerita Hari 3 dengan angka, gambar, dan pelajaran. Mulai dari sini. |
| `log-hari-3-detail.md` | Versi rinci: perintah persis, keluaran mentah, dan rincian setiap langkah |
| `slide-hari-3.pptx` | 16 slide untuk dibagikan. Setiap slide punya catatan pembicara. |
| `slide-hari-3-catatan.md` | Catatan pembicara sebagai teks, untuk dipulihkan kalau deck dibangun ulang |
| `slide-hari-3-previews/` | Gambar pratinjau tiap slide (PNG) |
| `bukti/` | Log bot Hari 3 dan log panic API |

Dokumen kerja Hari 3 ada di `hari3/` di root repo: matriks routing, model biaya, inventaris secret, kebijakan guardrail, hasil audit, dashboard v1, roadmap rollout, action plan.

## Yang selesai di Hari 3

| Sesi | Hasil |
|---|---|
| H3-0 | Alat ukur (PR #40) · satu error produksi lewat gerbang manusia (PPK-20, PR #42) |
| H3S1 | `hari3/matriks-routing.md` — 4 komponen AI, model + batas token + bukti + keputusan |
| H3S2 | `hari3/model-biaya.md` — cost per merged PR **$0,0112 ≈ Rp204** · agent 86% |
| H3S3 | Guardrail PR #43 · `inventaris-secret.md` · `kebijakan-guardrail.md` · `hasil-audit.md` |
| H3S4 | `hari3/dashboard-v1.md` — accept 67% · rework 0% · lead time 54 mnt · MTTR 11 mnt |
| H3S5 | `hari3/roadmap-rollout.md` — 8 tahap × 3 lensa + tangga otonomi + 3 gelombang |
| H3S6 | `hari3/action-plan.md` 30/60/90 · artefak disimpan · tag `akhir-hari-3` · pipeline dimatikan |

## Angka

| Ukuran | Nilai |
|---|---|
| PR merged | #40–#44 (5 PR) |
| PR buatan agent | #42 (PPK-20), merged tanpa revisi |
| Cost per merged PR | **$0,0112 ≈ Rp204** |
| Porsi agent / AI review / triage | 86% / 11% / 3% |
| Token agent (PR #42) | masuk 57.871 + cache 71.936 · keluar 1.286 (berpikir 111 = 9%) |
| Lead time tiket PPK-20 | 10 mnt 33 dtk |
| MTTR `PUPUK-API-GO-2` | 11 mnt (gerbang manusia 6 mnt = 55%) |
| Audit guardrail | 16 ✅ · 2 ℹ · 1 ❌ |
| Waktu menolak tiket Done | 12 detik, 0 token |

## Tiga temuan yang dibawa pulang

1. **Komponen termahal bukan yang paling banyak berpikir.** Agent 86% biaya, berpikirnya 9%. Triage dan AI review 60% dan 84% untuk berpikir.
2. **Gerbang manusia memakan 55% MTTR.** Mempercepat agent tidak banyak menolong; yang perlu diperbaiki kecepatan memutuskan.
3. **AI review menemukan panic, tetapi tidak ada yang menahan merge.** PR #41 di-merge meski temuan nomor satu adalah panic pada data kosong. Saran tanpa gerbang = tidak ada.

## Satu ❌ yang diakui

`hasil-audit.md` mencatat **branch protection `main` belum diatur** — tidak tersedia di paket Free untuk repo privat. Ditulis ❌, bukan ditunda, karena aturannya memang tidak terpasang.

## Yang perlu dibaca lebih dulu

Kalau hanya punya lima menit: **`log-hari-3.md` §5.5** — daftar celah yang saya catat jujur, termasuk hitungan rem biaya yang ada di memori bot dan isi percakapan agent yang tidak tersimpan.

Rahasia (token, API key, DSN) tidak ada di folder ini. Tempatnya hanya di laptop, di `catatan_peserta/catatan-akun.md`.
