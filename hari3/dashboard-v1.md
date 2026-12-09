# Dashboard metrik v1 (draft)

Dibuat 2026-12-09 dari `hari3/pr.json` (40 PR). Ulangi: `node hari3/metrik.mjs hari3/pr.json > hari3/dashboard-v1.md`.

> **⚠️ n kecil:** angka ini menunjukkan **cara mengukur**, belum membuktikan 2–3x. Lead time ikut menghitung jam tunggu manusia (istirahat, malam).

| Metrik | agent CI | tiket lain (manusia / IDE / kunci) |
|---|---|---|
| Jumlah PR | 4 | 4 |
| Merged / ditutup / terbuka | 2 / 1 / 1 | 4 / 0 / 0 |
| Accept rate (merged ÷ selesai) | 67% (2/3) | 100% (4/4) |
| Rework rate (commit setelah review manusia) | 0% (0/4) | 0% (0/4) |
| Median lead time PR (dibuka → merge) | 54 mnt | 1 mnt |
| Cost per merged PR (agent + AI review + triage) | $0.0112 (n=1) | tidak terukur (kredit IDE) |

PR tidak dihitung di tabel: **uji** 9 · **infra** 23 (patch, konfigurasi, dokumen).

## Biaya per komponen

| Komponen | Run | Token masuk | Cache baca | Token keluar (berpikir) | Biaya USD |
|---|---|---|---|---|---|
| ai-review | 14 | 94808 | 0 | 48365 (84%) | 0.0432 |
| agent | 1 | 57871 | 71936 | 1286 (9%) | 0.0097 |
| triage | 3 | 1824 | 2304 | 1052 (61%) | 0.0009 |

## DORA (belum bisa dihitung di latihan)

| Metrik | Data yang dibutuhkan | Sumber di Pupuk |
|---|---|---|
| Frekuensi deploy | catatan deploy per hari/minggu | pipeline deploy |
| Lead time perubahan | commit → berjalan di produksi | git + deploy |
| Change failure rate | deploy yang memicu error/rollback | deploy + Sentry |
| Waktu pemulihan (MTTR) | error pertama → Resolved | Sentry (contoh manual di bawah) |

## Catatan manual

- **Lead time tiket (Linear: dibuat → Done) untuk 2 tiket:** PPK-20 `02:13:33` → `02:24:06` = **10 mnt 33 dtk** · PPK-19 `2026-12-08 09:01:45` → `2026-12-09 01:35:40` = **16 jam 34 mnt** (sempat menunggu, bukan murni kerja).
- **MTTR 1 issue Sentry (First seen → Resolved):** `PUPUK-API-GO-2` `02:13` → `02:24` = **11 mnt** · pecahannya: gerbang manusia 02:13→02:19 (**6 mnt**, termasuk mengubah kriteria) · agent 02:19:28→02:22:47 (**3 mnt 19 dtk**) · review + merge 02:22:43→02:24:04 (**1 mnt 21 dtk**) · lain-lain ±0 mnt. **Potongan terbesar = gerbang manusia (55%), bukan agent (30%).**
- **Membaca angka:**
  1. **Agent CI vs tiket lain:** lead time agent CI **54 mnt** vs tiket lain **1 mnt**. Angka ini menyesatkan: "tiket lain" didominasi PR kunci/patch langsung yang di-merge dalam hitungan detik, bukan pembanding adil. Yang lebih jujur: PPK-20 (agent) 10 mnt 33 dtk vs PPK-19 (agent, sempat menunggu) 16 jam 34 mnt — keduanya lewat pipeline yang sama, bedanya hanya waktu tunggu manusia.
  2. **Rework 0%** di kedua kolom. Artinya tidak ada commit setelah review manusia pada PR mana pun. Untuk agent CI, itu kabar baik: PR #42 langsung diterima. Tetapi n kecil (2 PR merged) — satu revisi saja akan mengubah angka jadi 50%.
  3. **Gerbang ✋ H3-0.3 menambah 6 menit** (02:13→02:19), dan 4 dari 6 menit itu untuk mengubah kriteria bot yang menebak "4xx" menjadi "404 + 200". **Sebanding dengan risiko yang dicegah:** tanpa gerbang, agent akan menulis 400/404/422 sesuai seleranya, dan review tidak punya patokan menerima/menolak. 6 menit manusia mencegah satu PR salah arah.
  4. **DORA:** 3 dari 4 metrik belum bisa dihitung karena pipeline berhenti di merge (tanpa catatan deploy). MTTR bisa dari Sentry (di atas). Yang dibutuhkan: job deploy yang menulis jam + versi, `SENTRY_RELEASE` = commit yang dirilis (sudah dipraktikkan), dan dashboard yang membaca 3 sumber (PR + catatan rilis + Sentry), diperbarui mingguan oleh pemilik pipeline.
  5. **Hari 1 vs pipeline Hari 2:** yang sekarang **bisa diukur** dan tidak bisa di Hari 1: biaya per PR ($0,0112, dipisah per komponen), jejak audit tiket→run→commit bot→PR→merge, aturan yang **menolak** (bukan sekadar meminta: validasi tiket, tolak file aturan, timeout), rem biaya (`BATAS_DISPATCH_PER_JAM`, `MAX_TOKENS`), dan metrik otomatis (accept/rework/lead time). Yang **tetap lebih cocok di IDE:** tugas eksploratif, desain, dan tiket yang belum jelas — di sana manusia perlu bolak-balik bertanya, dan agent CI tidak punya jalur itu.

