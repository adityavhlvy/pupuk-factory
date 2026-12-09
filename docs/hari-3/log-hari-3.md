# Log Hari 3 · Mengukur, mengendalikan, membawa pulang

*Ditulis 9 Des 2026. Pendamping: `PANDUAN_HANDS_ON_H3.md` H3-0.1 → H3S6-5.*

---

## 0. Halaman depan: apa yang sekarang Anda punya

Hari 1 menghasilkan satu agent yang benar. Hari 2 menghasilkan pipeline otomatis. Hari 3 menjawab tiga pertanyaan yang membuat pipeline itu **layak dipakai di kantor**: berapa biayanya, amankah, dan bagaimana memperluasnya.

Yang berdiri sekarang:

| Benda | Keadaan |
|---|---|
| `docs/hari-3/matriks-routing.md` | 4 komponen AI, model + batas token + bukti + keputusan |
| `docs/hari-3/model-biaya.md` | cost per merged PR **$0,0112 ≈ Rp204** · agent 86% |
| `docs/hari-3/inventaris-secret.md` | 10 entri, 5 temuan |
| `docs/hari-3/kebijakan-guardrail.md` | 20 baris aturan, 13 berstatus + bukti |
| `docs/hari-3/hasil-audit.md` | 16 ✅ · 2 ℹ · **1 ❌** (branch protection) |
| `docs/hari-3/dashboard-v1.md` | accept 67% · rework 0% · lead time 54 mnt · MTTR 11 mnt |
| `docs/hari-3/roadmap-rollout.md` | 8 tahap × 3 lensa + tangga otonomi + 3 gelombang |
| `docs/hari-3/action-plan.md` | 30/60/90 hari, konteks tim solo |
| Tag | `akhir-hari-3` = `05d7824` |

### 0.1 Angka sesi ini

| Ukuran | Nilai |
|---|---|
| PR merged hari ini | #40–#44 (5 PR) |
| PR agent | #42 (PPK-20) — merged tanpa revisi |
| Cost per merged PR | **$0,0112 ≈ Rp204** |
| Porsi agent | 86% dari biaya PR |
| Porsi AI review | 11% |
| Porsi triage | 3% |
| Token agent (PR #42) | masuk 57.871 + cache 71.936 · keluar 1.286 (berpikir 111 = 9%) |
| Token AI review (PR #41) | masuk 2.437 · keluar 1.099 (berpikir 615 = 56%) |
| Token triage (3 pesan) | masuk 1.376 · keluar 350 · berpikir 60% |
| Lead time tiket PPK-20 | 10 mnt 33 dtk |
| MTTR issue Sentry | 11 mnt (gerbang 6 mnt = 55%) |
| Audit guardrail | 16 ✅ · 2 ℹ · 1 ❌ |

---

## 1. Peta baca

| Ingin tahu | Baca |
|---|---|
| Cepat: apa yang berubah hari ini | §2 |
| Kenapa biayanya segitu, dan dari mana | §4 |
| Guardrail apa yang terbukti, dan celahnya | §5 |
| Angka dashboard dan cara membacanya | §6 |
| Rencana membawa ke kantor | §7 |
| Pelajaran | §8 |

---

## 2. Hari 3 dalam satu gambar

```
H3-0   Persiapan     alat ukur + satu error produksi lewat gerbang manusia
H3S1   Routing       model per tugas, dari angka bukan merek
H3S2   Biaya         cost per merged PR, 2 cara hemat
H3S3   Guardrail     gerbang, rem, validasi tiket, inventaris secret
H3S4   Observability accept · rework · lead time · MTTR
H3S5   Scale-out     tangga otonomi per tahap + 3 gelombang
H3S6   Wrap-up       action plan · tag · cabut token
```

Alurnya satu arah: **ukur dulu, baru kendalikan, baru perluas.** Tanpa angka di H3S1–S2, H3S5 hanya selera.

---

## 3. H3-0 · Persiapan

### 3.1 Titik awal

```
main = 9943771 = tag akhir-hari-2
git status: bersih
3 patch Hari 3: ✓ H3-0-infra · ✓ H3-0-fitur-terbaru · ✓ H3S3-validasi-tiket
```

### 3.2 Alat ukur (PR #40)

Satu PR infrastruktur memasang:

- **`agent.yml`** — langkah baru *Catat token agent*: setelah agent selesai (berhasil **atau** gagal), jumlah token persis dibaca dari sesi OpenCode lalu ditulis ke body PR, Job summary, dan komentar gagal di Linear.
- **`ai-review.yml`** — boleh memakai key sendiri `AI_REVIEW_API_KEY` (routing per tugas).
- **`docs/hari-3/`** — skrip ukur + template dokumen.

Uji skrip dengan data contoh: `$0,0339 ≈ Rp560`, agent 94%. Cocok dengan panduan.

### 3.3 Satu error produksi lewat gerbang manusia

Ceritanya: developer menambah fitur `GET /rekomendasi/terbaru`. Test lulus (selalu ada data), CI hijau, di-merge. Di produksi, server baru (belum ada data) → **500**.

**AI review menemukan bug latennya** sebelum merge:

> *"`api-go/handler.go:25` — `semua[len(semua)-1]` panic (index out of range) bila store kosong. Endpoint harus mengembalikan 404 dengan body `{"error": "..."}` berbahasa Indonesia, bukan panic."*

PR tetap di-merge karena perintah merge berjalan otomatis setelah CI hijau. **Itu bahan H3S3:** AI review = saran; tanpa gerbang manusia, temuan lapis 1 terlewat.

Lalu error dipicu:

```
$ curl -i localhost:8080/rekomendasi/terbaru
HTTP/1.1 500
panic ditangani: panic: runtime error: index out of range [-1]
```

**Gerbang manusia bekerja** (≤60 detik):

```
PPK-20: dilengkapi (llm, bug, 3 kriteria, stack ada, endpoint GET /rekomendasi/terbaru)
        → menunggu manusia · token masuk 1583, keluar 782 (berpikir 564)
```

Perhatikan: **`→ menunggu manusia`**, bukan `→ siap-agent`. Tiket berlabel `diproses-bot` + `Bug`, **tanpa** `siap-agent`. Bot menulis komentar:

> *"Triage agent: kriteria di deskripsi adalah USULAN. Periksa (perilaku yang benar?), perbaiki bila perlu, lalu pasang label siap-agent."*

### 3.4 Gerbang ✋: apa yang saya ubah

Kriteria bot:

```
- [ ] GET /rekomendasi/terbaru saat belum ada data → tidak panic dan tidak balas 5xx
- [ ] GET /rekomendasi/terbaru saat sudah ada data → 200 dengan data terbaru
```

Masalahnya: **"tidak balas 5xx"** tidak menyebut status yang benar. Agent bebas memilih 400, 404, atau 200 `null` — semuanya "lulus".

Kriteria pengganti:

```
- [ ] GET /rekomendasi/terbaru saat belum ada data → 404 dengan pesan error JSON,
      mis. {"error": "belum ada rekomendasi"} (bukan 200, bukan 500/panic)
      (api-go/handler.go:27 NewRouter.func4, issue PUPUK-API-GO-2)
- [ ] GET /rekomendasi/terbaru saat sudah ada data → 200 berisi rekomendasi terakhir
      (perilaku lama tidak berubah)
```

Waktu: **±4 menit** mengubah kriteria. Lalu label `siap-agent` dipasang.

### 3.5 Rem biaya bekerja

```
PPK-20: agent dipicu (sisa 0 run jam ini)
```

`BATAS_DISPATCH_PER_JAM=1` → kuota habis setelah satu run. Run berikutnya akan menulis `batas 1 run/jam tercapai → dicoba putaran berikutnya`.

### 3.6 Hasil: PR #42

```
#42 draft +20/-0 api-go/handler.go, api-go/terbaru_test.go
5 check ✓ (go, sast-go, triage, web, review)

_Agent: deepseek-v4.1-flash-1017 · token masuk 57871, keluar 1286 (berpikir 111),
        cache baca 71936, langkah 9_
```

Perhatikan **cache baca 71.936** — lebih besar dari token masuk 57.871. Artinya prompt caching bekerja: 55% input dibaca dari cache, dan tarif cache 50× lebih murah dari input.

---

## 4. H3S1–S2 · Routing dan biaya

### 4.1 Model per komponen

| Komponen | Model | Diatur di | Batas |
|---|---|---|---|
| Triage | `deepseek-v4.1-flash-1017` | `triage/.env` `MODEL_NAME` | tidak dibatasi |
| Agent | `deepseek-v4.1-flash-1017` | `opencode.jsonc` `"model"` | 20 menit/langkah (job 30) |
| AI review | `deepseek-v4.1-flash-1017` | variabel `AI_REVIEW_MODEL` | `MAX_TOKENS` 16.000 · 8 menit |
| Spec/desain | Kiro (IDE) | — | kredit langganan |

**Satu model untuk tiga peran.** Itu keputusan sadar: PINTER hanya menyediakan satu model yang lolos uji tool calling, dan memisah model tanpa data mutu hanya menambah variabel.

### 4.2 Bukti token per komponen

| Komponen | Masuk | Keluar | Berpikir | % berpikir |
|---|---|---|---|---|
| Triage (3 pesan) | 1.376 | 350 | 637 | **60%** |
| Agent (PR #42) | 57.871 + cache 71.936 | 1.286 | 111 | **9%** |
| AI review (PR #41) | 2.437 | 1.099 | 615 | **56%** |

Pola yang muncul: **triage dan AI review menghabiskan mayoritas token untuk berpikir; agent tidak.** Itu masuk akal — agent bekerja (membaca file, menulis kode, menjalankan test), sedangkan triage dan review menilai.

### 4.3 Cost per merged PR

```
COST PER MERGED PR ≈ $0.0112 ≈ Rp204 (kurs 18.200)

| Komponen | Run | Biaya/run | Porsi |
|---|---|---|---|
| agent | 1 | $0,0097 | 86% |
| AI review | 13 | $0,0032 | 11% |
| triage | 3 | $0,0003/pesan | 3% |
```

Proyeksi: 15 developer × 8 PR/bulan = **$1,35 ≈ Rp24.525/bulan** · 80 developer = **$7,19 ≈ Rp130.802/bulan**.

**Batas jujur:** n = 1 PR ber-token. Ini **cara menghitung**, bukan perkiraan biaya Pupuk. Harga yang dipakai harga contoh trainer (SumoPod), bukan tarif PINTER — PINTER belum punya halaman harga publik.

### 4.4 Dua cara hemat

| Cara | Komponen | Hemat | Risiko | Bukti |
|---|---|---|---|---|
| **Prompt caching** (sudah bekerja) | agent | cache 71.936 vs masuk 57.871 = 55% input dari cache · tarif 0,003 vs 0,15 = 50× lebih murah → ±$0,0107/run | tidak ada | bandingkan kolom `cache` vs `masuk` |
| **Context pruning** (`MAX_DIFF_BYTES` 60.000 → 30.000) | AI review | PR #40 = 22.620 token masuk; potong separuh → ±$0,002/run (±6% biaya PR) | temuan bisa terlewat | jalankan AI review pada PR sama dengan batas berbeda |

**Yang tidak saya pilih:** mematikan berpikir di AI review. Data trainer: −53% token tetapi putusan berubah dari "perlu cek manusia" → "saran revisi". Untuk agent, berpikir hanya 9% — tidak layak dioptimasi.

---

## 5. H3S3 · Guardrail

### 5.1 Tiga guardrail yang terbukti hari ini

| Guardrail | Bukti |
|---|---|
| **Gerbang ✋** tiket dari error produksi | `SENTRY_BUTUH_MANUSIA=true` → PPK-20 dibuat tanpa `siap-agent`; kriteria "tidak 5xx" diganti "404 + 200" (±4 menit) |
| **Rem biaya** | `BATAS_DISPATCH_PER_JAM=1` → `agent dipicu (sisa 0 run jam ini)` |
| **Validasi tiket** | PR #43 → sabotase PPK-14 (Done) ditolak **12 detik**, 0 token, alasan di tiket |

### 5.2 Validasi tiket: kenapa perlu

Sebelum H3S3-4, `agent.yml` hanya memeriksa **format** ID (`HURUF-angka`). Yang membaca Linear adalah **bot triage**; `agent.yml` sendiri percaya begitu saja pada kiriman pemicu.

Celah yang tersisa:

| Kejadian | Tanpa guardrail |
|---|---|
| Dipicu manual dengan ID lama | agent membuat PR untuk tiket batal |
| Salah ketik ID | agent mengerjakan tiket lain |
| Tiket dibatalkan saat run antre | agent tetap bekerja |

Sekarang: tiket tidak ada / Done / Canceled → run ditolak **sebelum** model dipanggil.

```
##[error]Ditolak sebelum agent berjalan: tiket PPK-14 berstatus Done;
         agent hanya mengerjakan tiket yang masih terbuka
```

Dan komentar di tiket:

> ⚠️ Run agent **gagal** untuk tiket ini (mode: openai). Tidak ada PR yang dibuat.
> Log: https://github.com/.../runs/48213783186
> **Alasan:** tiket PPK-14 berstatus Done; agent hanya mengerjakan tiket yang masih terbuka

### 5.3 Audit: 16 ✅ · 2 ℹ · 1 ❌

```
| 1  | Agent tidak mengubah file aturan        | ✅ | CODEOWNERS:3 · agent.yml:131 · opencode.jsonc:36,57 |
| 7  | Validasi tiket di Linear                | ✅ | agent.yml:63 |
| 15 | Rem biaya: batas run/jam                | ✅ | BATAS_DISPATCH_PER_JAM=1 |
| 16 | Gerbang ✋ tiket error produksi          | ✅ | SENTRY_BUTUH_MANUSIA=true |
| 18 | Branch protection main                  | ❌ | belum diatur (paket Free) |
```

Satu ❌ yang tersisa adalah **branch protection** — tidak tersedia di paket Free untuk repo privat. Saya catat sebagai ❌, bukan ⏸: aturannya tidak terpasang, dan menyebutnya lulus akan menipu pembaca. Dua baris ℹ (dispatch otomatis, daftar secret/variabel) hanya informasi, bukan penilaian.

### 5.4 Inventaris secret: 5 temuan

1. **`GITHUB_DISPATCH_TOKEN` terlalu luas** — memakai OAuth `gh` (seluruh repo akun, bisa ubah workflow), padahal bot hanya perlu memicu `repository_dispatch`. Sebabnya: GitHub tidak punya API pembuat PAT.
2. **6 token tanpa tanggal kedaluwarsa** — hanya `AGENT_BOT_TOKEN` yang punya (7 Jan 2027).
3. **Seluruh `triage/.env` hanya di satu laptop** — bot mati bila laptop mati; nilai hilang bila laptop hilang.
4. **`AI_REVIEW_API_KEY` disiapkan tetapi tidak dipakai** — agent dan AI review berbagi satu key.
5. **Kunci PINTER di dua tempat** — `catatan-akun.md` dan `~/.local/state/maki/auth/pinter.json`.

### 5.5 Celah yang saya catat jujur

| Celah | Dampak |
|---|---|
| Hitungan rem ada di **memori bot** | restart bot mengosongkan kuota (uji Hari 2: `PPK-8: agent dipicu` setelah restart) |
| **Judul run agent tidak memuat nomor tiket** | harus buka log untuk tahu run mana untuk tiket mana |
| **Isi percakapan agent tidak tersimpan** | tidak bisa diaudit setelah run selesai |
| **Log bot hanya di laptop** | hilang bila terminal ditutup |
| **Temuan AI review berat tidak memblokir merge** | PR #41 di-merge meski AI review menemukan panic |

---

## 6. H3S4 · Observability

### 6.1 Dashboard

| Metrik | agent CI | tiket lain |
|---|---|---|
| Jumlah PR | 4 | 4 |
| Merged / ditutup / terbuka | 2 / 1 / 1 | 4 / 0 / 0 |
| Accept rate | **67%** (2/3) | 100% (4/4) |
| Rework rate | **0%** | 0% |
| Median lead time | **54 mnt** | 1 mnt |
| Cost per merged PR | **$0,0112** | tidak terukur (kredit IDE) |

### 6.2 MTTR satu issue

```
PUPUK-API-GO-2: 02:13 → 02:24 = 11 menit

gerbang manusia  02:13 → 02:19  = 6 mnt (55%)  ← terbesar
agent            02:19 → 02:22  = 3 mnt 19 dtk (30%)
review + merge   02:22 → 02:24  = 1 mnt 21 dtk (12%)
```

**Potongan terbesar bukan agent, melainkan gerbang manusia.** Itu temuan yang layak dibawa: mempercepat agent tidak banyak menolong; yang perlu dipersingkat adalah waktu tunggu manusia.

### 6.3 Cara membaca angka (jujur)

1. **Lead time 54 mnt vs 1 mnt menyesatkan.** "Tiket lain" didominasi PR kunci/patch langsung yang di-merge dalam hitungan detik. Pembanding adil: PPK-20 (agent) 10 mnt 33 dtk vs PPK-19 (agent, sempat menunggu) 16 jam 34 mnt.
2. **Rework 0%** di kedua kolom. Untuk agent CI itu kabar baik: PR #42 langsung diterima. Tapi n kecil — satu revisi saja mengubahnya jadi 50%.
3. **Gerbang ✋ menambah 6 menit**, dan 4 dari 6 menit untuk mengubah kriteria bot. **Sebanding:** tanpa gerbang, agent menulis 400/404/422 sesuai seleranya, dan review tidak punya patokan.
4. **DORA:** 3 dari 4 metrik belum bisa dihitung (pipeline berhenti di merge). MTTR bisa dari Sentry. Yang dibutuhkan: job deploy yang menulis jam + versi, `SENTRY_RELEASE` = commit yang dirilis, dashboard 3 sumber.

---

## 7. H3S5–S6 · Scale-out dan penutup

### 7.1 Tangga otonomi per tahap

| Tahap | Sekarang | Target 3 bulan | Syarat naik |
|---|---|---|---|
| ① Intake | 0 | 1 | ≥ 80% laporan lengkap + 0 data pribadi di 20 tiket |
| ② Triage | 4 | 4 | akurasi ≥ 90% di 20 tiket |
| ③ Spec | 2 | 3 | ≥ 9 dari 10 tiket Sentry kriterianya tidak perlu diubah |
| ④ Implement | 2 | 2 | ≥ 10 PR merged, accept ≥ 80%, rework ≤ 10% |
| ⑤ Verify | 4 | 4 | temuan nyata ≥ 50% |
| ⑥ Review ✋ | 2 | 3 | 20 PR tanpa temuan yang lolos |
| ⑦ Merge & deploy ✋ | 2 | 2 | butuh catatan deploy |
| ⑧ Monitor | 2 | 3 | ≥ 9 dari 10 tiket Sentry |

**Tahap ⑧ turun dari 4 (Hari 2) ke 2 (Hari 3)** karena kriteria dari error produksi masih menebak. Itu keputusan berdasarkan bukti, bukan kemunduran.

### 7.2 Tiga gelombang

| Gelombang | Squad | Level target | Tahap | Ukuran berhasil |
|---|---|---|---|---|
| 1 | pilot (5–8 dev) | 3 | ②④⑤ | 10 PR · accept ≥ 80% · cost < $0,05 |
| 2 | 3 squad | 3 | ③⑧ | 30 PR · rework ≤ 10% · MTTR < 1 hari |
| 3 | sisa (15→80) | 4 | ⑥⑦ | laporan bulanan · change failure < 15% |

### 7.3 Penutup

```
main = 05d7824
tag akhir-hari-3 = 05d7824
bot: mati · api: mati · AUTO_DISPATCH=false · AGENT_MODE=dummy
```

---

## 8. Pelajaran

1. **Ukur dulu, baru kendalikan.** Tanpa cost per PR dan MTTR, keputusan "naikkan tangga otonomi" hanya selera. Angka hari ini kecil (n=1), tetapi **caranya** bisa dipakai di kantor.

2. **Komponen termahal bukan yang Anda duga.** Agent 86% biaya, tetapi berpikirnya hanya 9%. Triage dan AI review menghabiskan 56–60% token untuk berpikir. Mengoptimasi agent dengan mematikan berpikir = salah sasaran.

3. **Cache baca lebih besar dari token masuk** (71.936 vs 57.871) = prompt caching bekerja. Itu penghematan yang sudah berjalan tanpa konfigurasi tambahan.

4. **Potongan waktu terbesar di MTTR adalah manusia, bukan agent.** 6 dari 11 menit untuk gerbang. Mempercepat agent tidak banyak menolong.

5. **Gerbang ✋ punya harga yang wajar.** 6 menit manusia mencegah satu PR salah arah. Tanpa gerbang, agent menulis 400/404/422 sesuai selera.

6. **Guardrail dinilai dari bukti, bukan klaim.** Audit 16 ✅ dengan `file:baris` per baris. Satu ❌ (branch protection) diakui, bukan disembunyikan.

7. **Celah yang jujur lebih berguna dari klaim aman.** Rem di memori bot, log di laptop, isi percakapan tidak tersimpan — semuanya dicatat. Itu yang membuat rencana di kantor bisa memperbaikinya.

8. **AI review menemukan bug yang lolos CI, SAST, dan test.** Tetapi PR tetap di-merge karena tidak ada aturan yang menahan. **Saran tanpa gerbang = tidak ada.**

9. **Satu model untuk tiga peran itu keputusan, bukan kemalasan.** PINTER hanya punya satu model yang lolos uji tool calling. Memisah model tanpa data mutu hanya menambah variabel.

10. **Dokumen Hari 3 = draft milik tim.** Angka latihan menunjukkan cara mengukur, bukan janji 2–3×. Yang dibawa pulang: matriks routing, model biaya, kebijakan guardrail, dashboard, roadmap, action plan.

---

## 9. Yang perlu Anda lakukan sendiri

| # | Hal | Kenapa tidak bisa saya |
|---|---|---|
| 1 | **Cabut token** (daftar centang `catatan-akun.md`) | Butuh login ke 5 dashboard |
| 2 | **Hapus aksi Linear di alert Sentry** | Sudah saya matikan pemantau di `.env`; aksi Linear di Sentry harus dicabut berpasangan |
| 3 | **Putuskan nasib repo latihan** | Publik/privat, arsip, atau hapus |
| 4 | **Presentasi 3 menit** (H3S6-2) | Latihan berbicara |
| 5 | **Isi action plan dengan tanggal nyata** | Saya isi tanggal relatif (30/60/90 dari 9 Des); ganti dengan tanggal tim Anda |

---

## 10. Kamus kilat istilah baru Hari 3

| Istilah | Artinya |
|---|---|
| Cost per merged PR | total biaya semua PR agent (merged + ditutup + gagal) ÷ jumlah PR merged |
| Cache baca | token input yang dibaca dari cache penyedia, tarifnya jauh lebih murah |
| Rework rate | proporsi PR yang mendapat commit setelah review manusia |
| Accept rate | PR merged ÷ PR selesai (merged + ditutup) |
| MTTR | mean time to recovery: rata-rata waktu dari error pertama sampai Resolved |
| DORA | 4 metrik pengiriman: frekuensi deploy, lead time, change failure rate, MTTR |
| Tangga otonomi | tingkat kemandirian AI **per tahap** (0–4) |
| Maturity ladder | tingkat kematangan **per squad** (1–4) |
| Golden path | repo template siap pakai supaya tim baru tidak menyusun dari nol |
| Champion | satu orang per squad yang memegang pipeline dan memutuskan naik/turun tangga |
| Fail closed | ragu = berhenti, bukan lanjut dengan tebakan |
