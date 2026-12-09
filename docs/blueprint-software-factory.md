# Draft Blueprint Software Factory

Status: **draft terisi** (diisi 8 Des 2026 di H2S1; dirapikan di Hari 3).

**Apa ini:** rancangan bagaimana **alur blueprint** di bawah akan dipakai di **tim kerja Anda di kantor**, bukan untuk kelas. Untuk tiap tahap: cara kerja tim **sekarang**, rencana **target** (alur yang dirakit di latihan sebagai contoh), **siapa** yang bertanggung jawab, dan **di mana manusia wajib memutuskan**.

```
① Intake → ② Triage → ③ Spec → ④ Implement → ⑤ Verify → ⑥ Review ✋ → ⑦ Merge & deploy ✋ → ⑧ Monitor → (kembali ke ①)
```

Isi tabel di bawah. Belum tahu caranya? Baca **Cara mengisi** di bagian bawah file ini.

| Tahap | Alat di latihan | Sekarang di tim Anda | Target di tim Anda | Pemilik (peran) | Gate ✋ |
|---|---|---|---|---|---|
| ① Intake: laporan masuk | Slack `#bug-report` | Laporan datang lewat chat pribadi, tiket Jira/Linear kadang tidak dibuat, dan langkah reproduksi sering hilang. Akibatnya bug baru dipahami setelah developer menebak-nebak. | Satu channel laporan dengan format tetap: apa yang dilakukan, apa yang terjadi, apa yang diharapkan. Semua laporan masuk ke sana, termasuk temuan QA. | Fullstack (merangkap BA) | — |
| ② Triage: laporan → tiket | bot `triage/` + model AI → Linear | Saya membaca laporan Slack lalu membuat tiket Linear manual: jenis, prioritas, area, kriteria. Untuk laporan yang samar, saya perlu bertanya balik dulu sehingga tiket menggantung. | Bot mengubah laporan menjadi tiket berisi jenis, prioritas, area, dan kriteria dua sisi (gagal dan berhasil). Tiket yang belum jelas ditandai untuk dilengkapi manusia sebelum agent menyentuhnya. | Fullstack (merangkap BA) | Manusia membaca tiket sebelum agent jalan (AUTO_DISPATCH mati di awal) |
| ③ Spec: apa yang benar | kriteria di tiket · Kiro spec · AGENTS.md, steering, ADR | Belum ada spec formal. Kriteria benar biasanya ada di kepala saya atau di percakapan chat, lalu hilang saat sesi selesai. ADR belum ada sama sekali. | Kriteria di tiket menjadi spec minimum. Keputusan arsitektur dicatat singkat di `docs/adr/`, dan konvensi ditulis di `AGENTS.md` agar dibaca semua agent. | Fullstack (merangkap BA) | — |
| ④ Implement: tiket → kode | agent OpenCode di GitHub Actions (`agent.yml`) | Semua kode ditulis saya sendiri di GitLab. Agent AI hanya dipakai untuk menjawab pertanyaan dan menempel potongan kode, tanpa jejak yang bisa diaudit. | Agent menulis kode di GitLab CI dari tiket berlabel `siap-agent`, membuka merge request draft. Untuk perubahan yang menyentuh aturan main, agent wajib diblokir. | Fullstack (merangkap DevOps) | — |
| ⑤ Verify: cek otomatis | `ci.yml` (build, test, SAST) + `ai-review.yml` | GitLab CI menjalankan build dan sebagian test. Tidak ada SAST, tidak ada AI review, dan test sering dilewati saat mengejar rilis. | Setiap merge request menjalankan build, test, dan SAST di GitLab CI sebagai gerbang objektif. AI review memberi komentar atas kasus yang tidak dites, sebagai pengganti reviewer kedua. | Fullstack (merangkap DevOps) | CI hijau (build + test + SAST) sebelum boleh merge |
| ⑥ Review: keputusan | PR GitHub + `docs/checklist-review.md` | Review dilakukan sendiri dengan membaca diff sekilas. Tidak ada checklist, sehingga butir yang terlewat baru ketahuan di produksi. | Checklist tertulis diisi untuk setiap merge request, termasuk uji sabotase untuk membuktikan test benar-benar menjaga perbaikan. Karena tidak ada reviewer kedua, checklist dan CI menjadi pengganti empat-mata. | Fullstack (merangkap BA) | Ya — saya sendiri memutuskan terima atau revisi, dengan checklist sebagai bukti |
| ⑦ Merge & deploy | `gh pr merge` (sesudah merge: jalur rilis tim) | Merge ke `main` di GitLab langsung saya naikkan ke Cloud Run dengan perintah manual. Tidak ada pemisahan antara merge dan rilis, dan tidak ada catatan siapa merilis apa. | Merge ke `main` tetap terpisah dari rilis: merge butuh CI hijau, rilis ke Cloud Run diputuskan terpisah dan dicatat. Agent tidak pernah men-deploy produksi. | Fullstack (merangkap DevOps) | Ya — dua gerbang terpisah: approve merge, lalu approve rilis Cloud Run |
| ⑧ Monitor: error produksi | Sentry → Slack → kembali ke ② | Error diketahui dari laporan QA atau pengguna, atau dari membaca Cloud Logging saat ada yang curiga. Tidak ada alert otomatis, dan tidak ada catatan error berulang. | Cloud Logging dan Error Reporting GCP mengirim alert ke Slack saat error jenis baru muncul, lalu kembali menjadi tiket. Laporan manual tetap diterima sebagai jalur kedua. | Fullstack (merangkap DevOps) | — |

## Cara mengisi (baca sebelum mengisi tabel)

**Langkah singkat (±15 menit):**
1. Baca skema alur blueprint di atas (penjelasan lengkap: panduan H2S1 langkah 1).
2. Isi tabel **baris demi baris**, dari ① sampai ⑧.
3. Untuk setiap baris, isi 4 kolom kosong dengan **1–2 kalimat pendek**.
4. Tidak tahu? Tulis **"belum tahu, perlu tanya"**. Itu jawaban yang sah.
5. Simpan file. Jangan commit dulu (ikut commit di H2S2-1).

**Arti tiap kolom:**

| Kolom | Pertanyaan yang dijawab | Contoh untuk ① Intake |
|---|---|---|
| **Alat di latihan** | *(sudah terisi, jangan diubah)* Alat apa yang dipakai di kelas | Slack `#bug-report` |
| **Sekarang di tim Anda** | Di kantor, **hari ini**, tahap ini dikerjakan bagaimana? Pakai alat apa? Masalahnya apa? | Laporan lewat WhatsApp ke developer tertentu, sering tanpa langkah reproduksi |
| **Target di tim Anda** | Kalau alur blueprint dipakai di kantor, tahap ini nanti seperti apa? | Satu channel laporan + format: apa dilakukan, apa terjadi, apa diharapkan |
| **Pemilik (peran)** | **Jabatan/peran** siapa yang bertanggung jawab? (bukan nama orang) | Tech lead squad |
| **Gate ✋** | Apakah manusia **wajib memutuskan** di tahap ini? Kalau tidak ada, tulis `—` | — |

**Pertanyaan pemancing bila buntu:**
- ① ② "Kalau ada bug hari ini, siapa yang tahu pertama, lewat apa, dan dicatat di mana?"
- ③ "Bagaimana developer tahu hasil yang benar itu seperti apa?"
- ④ ⑤ "Siapa menulis kode? Apakah test dijalankan otomatis?"
- ⑥ ⑦ "Siapa memeriksa kode sebelum naik? Siapa yang boleh menaikkan ke produksi?"
- ⑧ "Bagaimana kami tahu ada error di produksi?"

**Tips kolom Target:** salin isi *Alat di latihan*, lalu ganti alatnya dengan alat di kantor (mis. Slack → Teams, Linear → Jira, model latihan → AI gateway kantor). Bagian yang di latihan masih di **laptop** (bot triage ②) → targetnya di server yang selalu menyala.

**Tanda selesai:**
- [x] 8 baris terisi, minimal kolom *Sekarang* dan *Target*
- [x] Kolom *Pemilik* berisi peran, bukan nama orang
- [x] Ada gate ✋ minimal di ⑥ Review dan ⑦ Merge & deploy

Pembanding dari trainer (jangan disalin mentah): `less /home/adityavhlvy-pihc/PIHC/software-factory-training/dokumen_peserta/kunci/H2S1/docs/blueprint-software-factory.md`

## Konteks tim (dasar jawaban di atas)
- **Ukuran tim:** solo. Satu orang memegang fullstack, DevOps, dan BA sekaligus.
- **Konsekuensi gate:** tidak ada reviewer kedua. Yang menahan mutu adalah CI, SAST, AI review, dan checklist tertulis — bukan empat-mata.
- **Alat kantor:** Slack (komunikasi) · Linear (tiket) · GitLab (repo + CI) · GCP Cloud Run (deploy).
- **Model AI:** tersedia PINTER (gateway internal), Databricks, dan Tencent. Latihan memakai PINTER.
- **Monitoring:** belum ada error tracking; masih manual dari Cloud Logging dan laporan QA/pengguna.
- **Selisih dengan latihan:** latihan memakai GitHub Actions + PR; kantor memakai GitLab CI + merge request. Konsepnya sama, nama alatnya berbeda.

## Lapisan lintas-tahap (diisi di Hari 3)
- **Model & biaya:** → `docs/hari-3/`
- **Governance:** → `docs/hari-3/kebijakan-guardrail.md`
- **Metrik:** → `docs/hari-3/metrik.mjs`
