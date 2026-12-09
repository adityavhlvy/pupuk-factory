# Draft Action Plan Pasca Pelatihan (30/60/90 hari)

Status: **draft**. Dijalankan tim sendiri. Tiap aksi punya pemilik + ukuran selesai yang bisa dicek.

| # | Hari | Aksi | Tahap / lensa | Pemilik | Target tanggal | Ukuran selesai |
|---|---|---|---|---|---|---|
| 1 | 30 | AGENTS.md + steering + checklist di repo pilot | ③ ⑥ | Tech lead squad | 2027-01-08 | file di-merge ke `main` |
| 2 | 30 | 10 tiket pertama dikerjakan agent + review checklist | ④ ⑥ · 📊 | Tech lead squad | 2027-01-08 | 10 PR, accept/rework tercatat |
| 3 | 30 | Inventaris secret + izin minimum + tanggal kedaluwarsa | 🛡️ | Fullstack (DevOps) | 2027-01-08 | `inventaris-secret.md` tanpa ❌ |
| 4 | 60 | Agent di CI untuk label `siap-agent` (+ validasi tiket, batas run/jam) | ④ · 🛡️ | Fullstack (DevOps) | 2027-02-07 | 1 PR otomatis/minggu |
| 5 | 60 | Model per tugas lewat gateway kantor + budget/rate limit | 💰 | Fullstack (BA) | 2027-02-07 | matriks v2 + alert budget aktif |
| 6 | 60 | `metrik.mjs` + `hitung-biaya.mjs` tiap minggu | 📊 | Tech lead squad | 2027-02-07 | dashboard v2 rutin |
| 7 | 90 | Tinjau tangga otonomi: tahap mana naik/turun | semua | champion | 2027-03-09 | keputusan tertulis + bukti |
| 8 | 90 | Gelombang 2 squad mulai | rollout | champion | 2027-03-09 | squad di level 2 |

## Catatan konteks (tim solo)

Tim ini **solo**: satu orang memegang fullstack, DevOps, dan BA. Konsekuensinya:

- **Pemilik di tabel = peran yang dipegang orang yang sama.** Untuk tim solo, "pemilik" bukan pembagian kerja, melainkan **titik akuntabilitas**: siapa yang harus ingat dan menjalankan.
- **Gerbang ✋ tidak bisa empat-mata.** Yang menahan mutu: CI, SAST, AI review, dan checklist tertulis. Karena itu aksi #1 (checklist di repo) dan #6 (dashboard rutin) lebih penting daripada di tim berlapis.
- **Champion = Anda sendiri.** Risiko terbesar bukan kualitas teknis, melainkan **tidak ada yang menagih**. Karena itu aksi #6 punya jadwal mingguan, bukan "kalau sempat".
- **Gelombang 2 (aksi #8) berarti menambah orang**, bukan menambah squad. Ukuran berhasilnya: orang kedua bisa menjalankan pipeline tanpa bertanya, dengan golden path + enablement kit.

## Tiga aksi yang paling menentukan

Kalau waktu terbatas dan hanya bisa mengerjakan tiga:

1. **#3 Inventaris secret** (30 hari) — tanpa ini, token yang bocor tidak bisa dicabut dengan cepat, dan tidak ada yang tahu token apa saja yang dipegang.
2. **#4 Validasi tiket + batas run/jam** (60 hari) — dua guardrail yang sudah terbukti di latihan (H3S3-4, H3-0.3). Tanpa keduanya, agent bisa mengerjakan tiket yang sudah selesai dan menghabiskan biaya tanpa rem.
3. **#6 Dashboard rutin** (60 hari) — tanpa angka mingguan, keputusan naik/turun tangga otonomi jadi selera, bukan bukti.
