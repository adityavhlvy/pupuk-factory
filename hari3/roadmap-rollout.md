# Draft Blueprint 3 Lensa + Tangga Otonomi + Roadmap Rollout 15 → 80

Status: **draft**. Dasar: `docs/blueprint-software-factory.md` (8 tahap, Hari 2) + angka Hari 3.

## 1. Tangga otonomi (per tahap, bukan per orang)
| Tingkat | Arti |
|---|---|
| 0 | Manusia penuh |
| 1 | Agent menyarankan, manusia mengerjakan |
| 2 | Agent mengerjakan, gerbang manusia wajib |
| 3 | Gerbang hanya untuk risiko tinggi atau sampling |
| 4 | Otomatis dengan guardrail |

**Naik** = ada bukti dari lensa 📊 (mis. N PR berturut-turut tanpa rework, biaya di bawah ambang). **Turun otomatis** bila rework/biaya melewati ambang.

## 2. Blueprint 3 lensa (isi tiap sel dari angka/pengalaman latihan)
| Tahap | 💰 Biaya (model, token) | 🛡️ Risiko + gerbang ✋ | 📊 Bukti untuk naik | Tingkat sekarang (latihan) | Target 3 bulan | Syarat naik |
|---|---|---|---|---|---|---|
| ① Intake | ~0 (belum ada model) | data pribadi di laporan (nama petani) | % laporan lengkap (format: apa dilakukan, terjadi, diharapkan) | **0** (manusia menulis) | **1** (bot meminta kelengkapan, bukan AI) | ≥ 80% laporan lengkap + 0 data pribadi di 20 tiket sampel |
| ② Triage | $0,0003/pesan · 61% berpikir | salah klasifikasi; prioritas berubah antar-run (P2 vs P3 di pesan sama) | akurasi jenis 3/3 · koreksi manusia per tiket | **4** (otomatis) | **4** (tetap) | sudah 4; turun bila akurasi < 90% di 20 tiket |
| ③ Spec | ~0 (ditulis model dalam tiket) | kriteria menebak (contoh "4xx" untuk data kosong) | % tiket `siap-agent` tanpa dilengkapi manusia | **2** (gerbang ✋ H3-0.3) | **3** (gerbang hanya untuk risiko tinggi) | ≥ 9 dari 10 tiket Sentry kriterianya tidak perlu diubah |
| ④ Implement | $0,0097/run · 9% berpikir · 86% biaya PR | scope creep, salah tiket, hasil tidak deterministik | accept rate 67% · rework 0% · token/PR 57.871 | **2** (PR draft + review wajib) | **2** (tetap) | ≥ 10 PR agent merged, accept rate ≥ 80%, rework ≤ 10% |
| ⑤ Verify | $0,0032/run · 84% berpikir | positif palsu, jawaban kosong | temuan benar vs positif palsu (PR #41: 1 bug nyata dari 4 temuan) | **4** (otomatis, saran) | **4** (tetap) | temuan nyata ≥ 50% dari total temuan di 10 PR |
| ⑥ Review ✋ | waktu manusia 1 mnt 21 dtk | gerbang wajib | waktu review, rework | **2** (manusia wajib) | **3** (sampel untuk PR risiko rendah) | 20 PR berturut-turut tanpa temuan yang lolos |
| ⑦ Merge & deploy ✋ | ~0 | persetujuan produksi | change failure rate (belum terukur) | **2** (merge manusia; deploy tidak ada di latihan) | **2** | butuh catatan deploy dulu |
| ⑧ Monitor | ~0 | auto-fix salah sasaran | lead time error → PR 10 mnt 33 dtk · MTTR 11 mnt | **2** (gerbang ✋ H3-0.3) | **3** | ≥ 9 dari 10 tiket Sentry kriterianya tidak perlu diubah |

## 3. Maturity ladder squad
| Level | Nama | Ciri | Bukti naik level |
|---|---|---|---|
| 1 | Co-pilot | AI di IDE, manusia memandu tiap langkah | — (Hari 1) |
| 2 | Agent per tiket | AGENTS.md + spec, agent sampai PR, review checklist | ≥ 10 PR agent merged, accept rate ≥ 80% |
| 3 | Pipeline | triage + agent di CI + gerbang otomatis | berjalan ≥ 2 minggu, cost per merged PR terukur ($0,0112 di latihan) |
| 4 | Terkelola | routing model, budget per squad, dashboard rutin | laporan bulanan biaya + metrik (matriks routing + dashboard-v1 sudah ada) |

## 4. Komponen rollout
- **Champion:** 1 orang per squad (peserta pelatihan) memegang keputusan naik tangga di squadnya.
- **Golden path:** repo template (AGENTS.md, steering, DoD, checklist, CI, `agent.yml`, `hari3/`) = syarat masuk level 2.
- **Enablement kit:** panduan ini, rekaman demo, contoh tiket, FAQ.
- **Multi project (pekerjaan platform):** workflow reusable · bot triage di server · GitHub App untuk bot · gateway model kantor.

## 5. Gelombang (isi)
| Gelombang | Squad | Mulai | Level target | Tahap yang dinaikkan | Ukuran berhasil | Champion |
|---|---|---|---|---|---|---|
| 1 | squad pilot (1 squad, 5–8 developer) | minggu 1–4 | 3 | ② Triage + ④ Implement + ⑤ Verify | 10 PR agent merged · accept rate ≥ 80% · cost per merged PR < $0,05 | 1 champion (peserta pelatihan) |
| 2 | 3 squad berikutnya | minggu 5–8 | 3 | ③ Spec + ⑧ Monitor (gerbang ✋) | 30 PR agent · rework ≤ 10% · MTTR < 1 hari | 1 champion per squad |
| 3 | sisa squad (15 → 80 developer) | minggu 9–12 | 4 | ⑥ Review (sampel) + ⑦ Merge | laporan bulanan biaya + metrik · change failure rate < 15% | platform team |
| 2 | | | 2 | | | |
| 3 | | | 2 | | | |
