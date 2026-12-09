# Hari 3 · Mengukur, mengendalikan, membawa pulang

Isi folder ini:

| File | Isi |
|---|---|
| `log-hari-3.md` | Cerita Hari 3 dengan angka, gambar, dan pelajaran. Mulai dari sini. |
| `log-hari-3-detail.md` | Versi rinci: perintah persis, keluaran mentah, dan rincian setiap langkah |
| `slide-hari-3.pptx` | 16 slide untuk dibagikan. Setiap slide punya catatan pembicara. |
| `naskah-presentasi-hari-3.txt` | Naskah narasi bersambung untuk dibaca di HP. Teks polos, 339 baris, sekitar 13 menit baca. |
| `slide-hari-3-catatan.md` | Catatan pembicara lengkap: durasi, kalimat pembuka, poin, antisipasi pertanyaan. Juga tertanam di panel Notes PPTX. |
| `slide-hari-3-previews/` | Gambar pratinjau tiap slide (PNG) |
| `bukti/` | Log bot Hari 3 dan log panic API |

## Dokumen kerja

Semua berlabel **draft**. Angka dari latihan = contoh **cara mengukur**, bukan benchmark Pupuk.

| File | Jenis | Dipakai di | Output handover |
|---|---|---|---|
| `matriks-routing.md` | dokumen | H3S1 | ⭐ matriks routing model |
| `model-biaya.md` | dokumen | H3S2-3 | ⭐ model biaya per PR |
| `kumpul-biaya.mjs` | skrip | H3S2-2 | → `biaya-run.csv` (satu baris per panggilan model) |
| `harga.csv` | data | H3S2-2 | harga per 1 juta token (isi dari halaman harga penyedia + tanggal) |
| `hitung-biaya.mjs` | skrip | H3S2-3 | cost per merged PR + proyeksi |
| `inventaris-secret.md` | dokumen | H3S3-2 | inventaris secret (nama saja, tanpa nilai) |
| `cek-guardrail.sh` | skrip | H3S3-3 | → `hasil-audit.md` |
| `kebijakan-guardrail.md` | dokumen | H3S3-5 | ⭐ draft kebijakan guardrail |
| `metrik.mjs` | skrip | H3S4 | → ⭐ `dashboard-v1.md` |
| `roadmap-rollout.md` | dokumen | H3S5 | ⭐ blueprint 3 lensa + tangga otonomi + roadmap |
| `action-plan.md` | dokumen | H3S6 | ⭐ action plan 30/60/90 |
| `contoh-pr.json`, `contoh-token-triage.txt` | data contoh | coba skrip sebelum data sendiri ada | — |

Urutan data (dari root repo):
```bash
gh pr list --state all --limit 40 --json number,title,state,createdAt,mergedAt,headRefName,body,comments,commits > docs/hari-3/pr.json
node docs/hari-3/kumpul-biaya.mjs docs/hari-3/pr.json docs/hari-3/token-triage.txt ~/catatan_peserta/bot.log > docs/hari-3/biaya-run.csv
node docs/hari-3/hitung-biaya.mjs
node docs/hari-3/metrik.mjs docs/hari-3/pr.json > docs/hari-3/dashboard-v1.md
bash docs/hari-3/cek-guardrail.sh > docs/hari-3/hasil-audit.md
```
Coba tanpa data sendiri: `node docs/hari-3/kumpul-biaya.mjs docs/hari-3/contoh-pr.json docs/hari-3/contoh-token-triage.txt`.

Baris manual (run agent gagal tanpa PR; angka dari komentar ⚠️ di tiket Linear / Job summary), tambahkan di akhir `biaya-run.csv`:
`,PPK-N,gagal,agent,<model>,<masuk>,<keluar>,<berpikir>,<cache>,run gagal tanpa PR`

## Yang selesai di Hari 3

| Sesi | Hasil |
|---|---|
| H3-0 | Alat ukur (PR #40) · satu error produksi lewat gerbang manusia (PPK-20, PR #42) |
| H3S1 | `matriks-routing.md` — 4 komponen AI, model + batas token + bukti + keputusan |
| H3S2 | `model-biaya.md` — cost per merged PR **$0,0112 ≈ Rp204** · agent 86% |
| H3S3 | Guardrail PR #43 · `inventaris-secret.md` · `kebijakan-guardrail.md` · `hasil-audit.md` |
| H3S4 | `dashboard-v1.md` — accept 67% · rework 0% · lead time 54 mnt · MTTR 11 mnt |
| H3S5 | `roadmap-rollout.md` — 8 tahap × 3 lensa + tangga otonomi + 3 gelombang |
| H3S6 | `action-plan.md` 30/60/90 · artefak disimpan · tag `akhir-hari-3` · pipeline dimatikan |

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
