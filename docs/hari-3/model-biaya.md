# Draft Model Biaya per PR

Status: **draft**. Angka dari `node hari3/hitung-biaya.mjs` (H3S2). n kecil → **cara menghitung**, bukan perkiraan biaya Pupuk.
Yang diisi: (1) tabel *Angka dari latihan* · (2) 3 baris di bawahnya · (3) *Yang belum terhitung* (tambah temuan sendiri, opsional) · (4) *Dua cara hemat*. Contoh terisi + cara menghitung: 🔑 `/home/adityavhlvy-pihc/PIHC/software-factory-training/dokumen_peserta/kunci/H3S2/model-biaya.md`.

## Rumus
```
biaya panggilan  = masuk × harga input + cache baca × harga cache + keluar (termasuk berpikir) × harga output
biaya PR         = agent (semua run, termasuk yang gagal) + AI review (semua run, termasuk rerun)
cost per merged PR = Σ biaya PR (merged + ditutup) ÷ jumlah PR merged + triage per pesan
biaya bulanan    = cost per merged PR × PR agent per developer per bulan × jumlah developer
```

## Angka dari latihan (isi)
Salin bagian **"Tabel siap tempel"** dari keluaran `node hari3/hitung-biaya.mjs` (H3S2-3) → **timpa tabel kosong di bawah ini** (kolomnya sama persis).

| Komponen | Run | Token rata-rata | % berpikir | Biaya/run (USD) | Porsi dari biaya PR |
|---|---|---|---|---|---|
| triage | 3 | masuk 608 + cache 768, keluar 351 | 61% | $0.0003/pesan | 3% |
| agent | 1 | masuk 57.871 + cache 71.936, keluar 1.286 | 9% | $0.0097 | 86% |
| AI review | 14 | masuk 6.772, keluar 3.455 | 84% | $0.0031 | 11% |
| **Cost per merged PR** | | | | **$0.0112 ≈ Rp204** | 100% |

Harga dari `harga.csv`: `deepseek-v4.1-flash-1017` · 2026-11-24 · contoh trainer: halaman harga SumoPod (harga diskon) — input 0,15 · output 0,60 · cache baca 0,003 USD/1 juta token. **Catatan:** PINTER (gateway yang dipakai) belum punya halaman harga publik; angka ini harga contoh trainer, bukan tarif PINTER.
Asumsi proyeksi: 8 PR agent/developer/bulan · kurs 18.200
Proyeksi: 15 developer = $1,3475 ≈ Rp24.525/bulan · 80 developer = $7,1869 ≈ Rp130.802/bulan.

## Yang belum terhitung
- Run agent gagal tanpa PR (angka ada di komentar ⚠️ tiket Linear / Job summary) → tambahkan baris manual di `biaya-run.csv`.
- Kredit agent IDE (Kiro, Antigravity) Hari 1: satuan kredit, bukan token.
- Waktu manusia (review, melengkapi tiket): biasanya **lebih mahal** dari token.

## Dua cara hemat untuk repo ini (isi, dengan alasan dari angka)
Pilih komponen yang porsinya besar atau token/berpikirnya boros (lihat tabel di atas), lalu isi 5 kolom: cara · komponen · perkiraan hemat (pakai angka) · risiko ke mutu · cara membuktikan.

| Cara | Komponen | Perkiraan hemat | Risiko ke mutu | Cara membuktikan |
|---|---|---|---|---|
| 1. **Prompt caching** (sudah bekerja) | agent | cache baca 71.936 token vs masuk 57.871 = **55% input dari cache**; tarif cache 0,003 vs input 0,15 = 50× lebih murah → hemat ±$0,0107/run | tidak ada (isi prompt sama) | bandingkan kolom `cache` vs `masuk` di `biaya-run.csv`; kalau cache turun, biaya naik |
| 2. **Context pruning** (`MAX_DIFF_BYTES` 60.000 → 30.000, AGENTS.md ringkas) | AI review | AI review 14 run = $0,0432 total; diff terbesar PR #40 (22.620 token masuk). Potong separuh → hemat ±$0,002/run (±6% biaya PR) | temuan bisa terlewat bila diff dipotong | jalankan AI review pada PR yang sama dengan `MAX_DIFF_BYTES` berbeda, bandingkan jumlah temuan nyata |

**Yang **tidak** saya pilih:** mematikan berpikir (`reasoning_effort: none`) di AI review. Data trainer: −53% token tetapi putusan berubah dari "perlu cek manusia" → "saran revisi". Untuk agent, berpikir hanya 9% dari keluar — tidak layak dioptimasi.

Pilihan yang dibahas di kelas: prompt caching (kolom cache baca) · context pruning (`MAX_DIFF_BYTES`, AGENTS.md ringkas) · batching (triage beberapa pesan sekaligus) · sub-agent (tugas kecil → model murah) · tiket lebih jelas (rework berkurang) · `reasoning_effort`.
