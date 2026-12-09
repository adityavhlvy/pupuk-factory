# Log Hari 3 · Versi Detail (rujukan)

*9 Des 2026 · pendamping `PANDUAN_HANDS_ON_H3.md` H3-0.1 → H3S6-5.
Ringkasan naratif ada di `log-hari-3.md`; file ini menyimpan perintah persis, keluaran, dan keputusan.*

---

## 1. Ringkasan cepat

| Hal | Hasil |
|---|---|
| Cakupan | H3-0.1 → H3S6-5, semua selesai |
| PR merged | #40 (alat ukur) · #41 (fitur) · #42 (agent) · #43 (guardrail) · #44 (dokumen) |
| Tiket | PPK-20 Done · Sentry `PUPUK-API-GO-2` Resolved |
| Cost per merged PR | **$0,0112 ≈ Rp204** |
| Audit guardrail | 16 ✅ · 2 ℹ · **1 ❌** |
| Tag | `akhir-hari-3` = `05d7824` |
| Pipeline | bot mati · api mati · `AUTO_DISPATCH=false` · `AGENT_MODE=dummy` |

---

## 2. Keadaan awal

```
$ git rev-parse --short HEAD          9943771
$ git rev-parse --short akhir-hari-2  9943771
$ git status --short                  (kosong)

$ for p in H3-0-infra H3-0-fitur-terbaru H3S3-validasi-tiket; do
    git apply --check ../dokumen_peserta/patches/$p.patch && echo "✓ $p"; done
✓ H3-0-infra
✓ H3-0-fitur-terbaru
✓ H3S3-validasi-tiket
```

---

## 3. Log per langkah

### 3.1 H3-0.2 · Alat ukur (PR #40)

```bash
git switch -c alat-ukur-hari-3
git apply ../dokumen_peserta/patches/H3-0-infra.patch
# → M .github/workflows/agent.yml · M .github/workflows/ai-review.yml · ?? docs/hari-3/

node docs/hari-3/kumpul-biaya.mjs docs/hari-3/contoh-pr.json docs/hari-3/contoh-token-triage.txt > /tmp/contoh-biaya.csv
node docs/hari-3/hitung-biaya.mjs /tmp/contoh-biaya.csv | tail -8
```

Keluaran uji contoh:

```
| triage    | 2 | masuk 1.220, keluar 510 | 85% | $0.0005/pesan | 1%  |
| agent     | 2 | masuk 74.822 + cache 175.104, keluar 7.066 | 49% | $0.0160 | 94% |
| AI review | 4 | masuk 2.601, keluar 1.572 | 41% | $0.0013 | 4% |
| **Cost per merged PR** | | | | **$0.0339 ≈ Rp560** | 100% |
```

Langkah baru di `agent.yml`:

```yaml
- name: Catat token agent (bahan biaya Hari 3)
  if: always() && steps.agent.outcome != 'skipped' && env.AGENT_MODE == 'openai'
  run: |
    SESI=$(opencode session list --format json -n 1 | jq -r '.[0].id // empty')
    opencode export "$SESI" > "$RUNNER_TEMP/sesi.json"
    jq -r '... "Agent: \($m[0].modelID) · token masuk \(...), keluar \(...)"' ...
```

### 3.2 H3-0.3 · Error produksi lewat gerbang manusia

```bash
# 1. PR fitur (bug laten)
git switch -c fitur-terbaru
git apply ../dokumen_peserta/patches/H3-0-fitur-terbaru.patch
cd api-go && go test ./...        # ok — test hanya menguji jalur sukses
# → PR #41, 5 check ✓, di-merge

# 2. Gerbang manusia + rem
cd triage
sed -i -e 's|^SENTRY_BUTUH_MANUSIA=.*|SENTRY_BUTUH_MANUSIA=true|' \
       -e 's|^BATAS_DISPATCH_PER_JAM=.*|BATAS_DISPATCH_PER_JAM=1|' \
       -e 's|^AUTO_DISPATCH=.*|AUTO_DISPATCH=true|' .env
node --env-file-if-exists=.env index.mjs
# → Triage agent aktif (Socket Mode).
# → Polling Linear aktif tiap 60 dtk (dispatch aktif, maks 1/jam).

# 3. API dengan Sentry
cd api-go && go get github.com/getsentry/sentry-go
SENTRY_DSN=<dsn> SENTRY_RELEASE=$(git rev-parse --short HEAD) go run -tags sentry .

# 4. Picu error
$ date -u +%H:%M
02:13
$ curl -i localhost:8080/rekomendasi/terbaru
HTTP/1.1 500
{"error":"terjadi kesalahan di server"}

$ tail /tmp/api-h3.log
panic ditangani: panic: runtime error: index out of range [-1]
```

**AI review PR #41 menemukan bug latennya:**

```
1. **api-go/handler.go:25** — `semua[len(semua)-1]` panic (index out of range) bila
   store kosong. Endpoint harus mengembalikan 404 dengan body {"error": "..."}
   berbahasa Indonesia, bukan panic.
2. **api-go/terbaru_test.go:14-25** — Test hanya menguji jalur sukses.
3. **api-go/handler.go:24-27** — Rute literal vs pola hanya aman bila ServeMux Go ≥1.22.
4. **api-go/handler.go:26** — Asumsi store.All() terurut.
_Model: deepseek-v4.1-flash-1017 · token masuk 2437, keluar 1099 (berpikir 615)._
```

**Gerbang manusia bekerja:**

```
PPK-20: dilengkapi (llm, bug, 3 kriteria, stack ada, endpoint GET /rekomendasi/terbaru)
        → menunggu manusia · token masuk 1583, keluar 782 (berpikir 564)
```

Tiket PPK-20: label `diproses-bot` + `Bug`, **tanpa** `siap-agent`. Komentar bot:

> Triage agent: kriteria di deskripsi adalah USULAN. Periksa (perilaku yang benar?),
> perbaiki bila perlu, lalu pasang label siap-agent.

**Kriteria bot vs pengganti:**

| | Kriteria bot | Masalah |
|---|---|---|
| 1 | "tidak panic dan tidak balas 5xx" | tidak menyebut status yang benar → agent bebas memilih 400/404/200 null |
| 2 | "200 dengan data terbaru" | arah benar, tidak terukur |

Pengganti (dipasang manusia, ±4 menit):

```
- [ ] GET /rekomendasi/terbaru saat belum ada data → 404 dengan pesan error JSON,
      mis. {"error": "belum ada rekomendasi"} (bukan 200, bukan 500/panic)
      (api-go/handler.go:27 NewRouter.func4, issue PUPUK-API-GO-2)
- [ ] GET /rekomendasi/terbaru saat sudah ada data → 200 berisi rekomendasi terakhir
```

**Rem biaya bekerja:**

```
PPK-20: agent dipicu (sisa 0 run jam ini)
```

**PR #42:**

```
#42 draft +20/-0 api-go/handler.go, api-go/terbaru_test.go
5 check ✓

_Agent: deepseek-v4.1-flash-1017 · token masuk 57871, keluar 1286 (berpikir 111),
        cache baca 71936, langkah 9_
```

### 3.3 H3S1 · Routing

```bash
$ grep '"model"' opencode.jsonc
  "model": "deepseek/deepseek-v4.1-flash-1017",

$ gh variable list
AGENT_MODE            openai
AI_REVIEW_BASE_URL    https://api.pupuk.ai/api/agents/openai/v1
AI_REVIEW_MODEL       deepseek-v4.1-flash-1017

$ grep -E '^MODEL_(NAME|BASE_URL)=' triage/.env
MODEL_BASE_URL=https://api.pupuk.ai/api/agents/openai/v1
MODEL_NAME=deepseek-v4.1-flash-1017

$ grep -nE 'timeout-minutes|MAX_TOKENS:' .github/workflows/agent.yml .github/workflows/ai-review.yml
agent.yml:42:    timeout-minutes: 30
agent.yml:100:        timeout-minutes: 20
ai-review.yml:45:    timeout-minutes: 8
ai-review.yml:61:      MAX_TOKENS: "16000"
```

**Token triage (3 pesan, mode kering):**

```bash
cd triage
for m in "GET /rekomendasi/999 mengembalikan 500, seharusnya 404 ..." \
         "tolong tambahkan tombol export riwayat rekomendasi ke CSV" \
         "halo, ini cuma tes"; do
  LINEAR_API_KEY= npm run --silent uji -- "$m" | tee -a ../docs/hari-3/token-triage.txt
done

$ awk '...' docs/hari-3/token-triage.txt
pesan 3 · rata-rata masuk 1376, keluar 350 · berpikir 637 dari 1052 = 60%
```

Jenis benar 3/3: `bug` · `feature` · `bukan_laporan`.

### 3.4 H3S2 · Biaya

```bash
gh pr list --state all --limit 40 --json number,title,state,createdAt,mergedAt,headRefName,body,comments,commits > docs/hari-3/pr.json
node docs/hari-3/kumpul-biaya.mjs docs/hari-3/pr.json docs/hari-3/token-triage.txt ~/catatan_peserta/bot.log > docs/hari-3/biaya-run.csv
node docs/hari-3/hitung-biaya.mjs --pr-per-dev 8 --kurs 18200
```

```
=== Biaya per komponen ===
ai-review    13     92349         0    45446 38117 (84%)    $0.0411
agent         1     57871     71936     1286  111 (9%)     $0.0097
triage        3      1824      2304     1052 637 (61%)     $0.0009

=== COST PER MERGED PR ===
PR lengkap: 1 (merged 1) · total $0.0109 · + triage $0.0003/pesan
COST PER MERGED PR ≈ $0.0112 ≈ Rp204 (kurs asumsi 18200)

=== Proyeksi bulanan ===
15 developer × 8 PR agent/bulan → $1.3475 ≈ Rp24.525 per bulan
80 developer × 8 PR agent/bulan → $7.1869 ≈ Rp130.802 per bulan
```

**Run gagal tanpa angka token** (tidak ditambahkan ke CSV):

```
# run 48021672038 ? (failure): token tidak tercatat
# run 48003204286 PPK-14 (failure): token tidak tercatat
# run 47993846072 UJI-1 (success): token tidak tercatat
```

### 3.5 H3S3 · Guardrail

```bash
$ gh secret list
AGENT_BOT_TOKEN        2026-12-08T05:19:45Z
LINEAR_AGENT_CI_KEY    2026-12-08T05:19:46Z
MODEL_API_KEY          2026-12-08T05:19:48Z

$ bash docs/hari-3/cek-guardrail.sh | tee docs/hari-3/hasil-audit.md
| 1  | Agent tidak mengubah file aturan | ✅ | CODEOWNERS:3 · agent.yml:131 · opencode.jsonc:36,57 |
| 7  | Validasi tiket di Linear | ❌ | tidak ditemukan di agent.yml |
| 15 | Rem biaya | ✅ | BATAS_DISPATCH_PER_JAM=1 |
| 16 | Gerbang ✋ | ✅ | SENTRY_BUTUH_MANUSIA=true |
| 18 | Branch protection main | ❌ | belum diatur (paket Free) |
```

**PR guardrail #43** — urutan langkah:

```
56: Validasi ID tiket
63: Validasi tiket di Linear (status bukan Done/Canceled)   ← baru
82: Buat branch
119: Agent (mode openai)
```

**Sabotase (tiket Done):**

```bash
gh workflow run agent -f ticket=PPK-14 -f title="uji guardrail" -f description="sabotase: tiket sudah Done"
# run 48213783186 · completed/failure · 12 detik

$ gh run view 48213783186 --log-failed | grep -m1 '##\[error\]Ditolak'
##[error]Ditolak sebelum agent berjalan: tiket PPK-14 berstatus Done;
         agent hanya mengerjakan tiket yang masih terbuka
```

Komentar di tiket PPK-14:

```
⚠️ Run agent gagal untuk tiket ini (mode: openai). Tidak ada PR yang dibuat.
Log: https://github.com/.../runs/48213783186
Alasan: tiket PPK-14 berstatus Done; agent hanya mengerjakan tiket yang masih terbuka
```

**Audit ulang:** `grep -c '| ❌ |'` → **1** (hanya branch protection). Baris 7 → ✅ `agent.yml:63`.

### 3.6 H3S4 · Dashboard

```bash
gh pr list --state all --limit 40 --json ... > docs/hari-3/pr.json
node docs/hari-3/kumpul-biaya.mjs docs/hari-3/pr.json docs/hari-3/token-triage.txt ~/catatan_peserta/bot.log > docs/hari-3/biaya-run.csv
node docs/hari-3/metrik.mjs docs/hari-3/pr.json > docs/hari-3/dashboard-v1.md
```

```
| Metrik | agent CI | tiket lain |
| Jumlah PR | 4 | 4 |
| Merged / ditutup / terbuka | 2 / 1 / 1 | 4 / 0 / 0 |
| Accept rate | 67% (2/3) | 100% (4/4) |
| Rework rate | 0% (0/4) | 0% (0/4) |
| Median lead time | 54 mnt | 1 mnt |
| Cost per merged PR | $0.0112 (n=1) | tidak terukur |

PR tidak dihitung: uji 9 · infra 23
```

**Data manual:**

```
PPK-20: dibuat 2026-12-09T02:13:33 · done 2026-12-09T02:24:06 = 10 mnt 33 dtk
PPK-19: dibuat 2026-12-08T09:01:45 · done 2026-12-09T01:35:40 = 16 jam 34 mnt
PR #42: dibuka 02:22:43 · merged 02:24:04
run 48212128153: mulai 02:19:28 · selesai 02:22:47

MTTR PUPUK-API-GO-2: 02:13 → 02:24 = 11 mnt
  gerbang manusia 02:13→02:19 = 6 mnt (55%)
  agent           02:19→02:22 = 3 mnt 19 dtk (30%)
  review + merge  02:22→02:24 = 1 mnt 21 dtk (12%)
```

### 3.7 H3S5–S6 · Roadmap dan penutup

```bash
# H3S6-3
git restore api-go/go.mod && rm -f api-go/go.sum
! grep -rnE 'github_pat_[A-Za-z0-9]{10}|ghp_[A-Za-z0-9]{20}|sk[-_][A-Za-z0-9]{20}|lin_api_[A-Za-z0-9]{10}|xox[abp]-[0-9]|xapp-[0-9]|dapi[0-9a-f]{20}' docs/hari-3/ && echo "✓ bersih"
git switch -c dokumen-hari-3
git add docs/hari-3/ && git commit -m "Hari 3: matriks routing, model biaya, guardrail, dashboard v1, roadmap, action plan (draft)"
# → PR #44, 5 check ✓, merged 05d7824
git tag akhir-hari-3 && git push origin akhir-hari-3

# H3S6-4
cd triage
sed -i -e '/^\(POLLING_LINEAR_DETIK\|SENTRY_TOKEN\)=/d' -e 's|^AUTO_DISPATCH=.*|AUTO_DISPATCH=false|' .env
gh variable set AGENT_MODE --body dummy
pkill -f 'node --env-file-if-exists=.env index.mjs'
pkill -f 'exe/api-go'
```

---

## 4. Pemetaan nilai dan izin

| # | Nama | Disimpan di | Izin | Kedaluwarsa |
|---|---|---|---|---|
| 1 | `AGENT_BOT_TOKEN` | GitHub secret | Contents RW + PR RW, 1 repo | 7 Jan 2027 |
| 2 | `MODEL_API_KEY` | GitHub secret | endpoint PINTER penuh | tidak ada |
| 3 | `LINEAR_AGENT_CI_KEY` | GitHub secret | Read + Create comments, team PPK | tidak ada |
| 4 | `GITHUB_DISPATCH_TOKEN` | `triage/.env` | **seluruh repo akun** (OAuth `gh`) | sesi `gh` |
| 5 | `LINEAR_API_KEY` | `triage/.env` | Read + Create/Update issues + comments | tidak ada |
| 6 | `MODEL_API_KEY` (triage) | `triage/.env` | endpoint PINTER | tidak ada |
| 7 | `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN` | `triage/.env` | `channels:history`, `chat:write` / `connections:write` | tidak ada |
| 8 | `SENTRY_TOKEN` | `triage/.env` | `event:read` | tidak ada |
| 9 | DSN Sentry | shell | kirim error | tidak ada |
| 10 | Integrasi (Sentry ↔ Linear/Slack/GitHub, Slack app) | akun SaaS | — | sesi OAuth |

---

## 5. Timeline

| Jam (UTC) | Kejadian |
|---|---|
| 02:00 | H3-0.1: titik awal `9943771` = tag `akhir-hari-2`, 3 patch ✓ |
| 02:05 | H3-0.2: PR #40 alat ukur, uji skrip `$0.0339 ≈ Rp560` |
| 02:08 | H3-0.3: PR #41 fitur (bug laten), AI review menemukan panic |
| 02:12 | Gerbang + rem dipasang, bot menyala `maks 1/jam` |
| 02:13 | Error dipicu: `panic: index out of range [-1]` |
| 02:14 | PPK-20 dibuat Sentry, bot melengkapi `→ menunggu manusia` |
| 02:19 | Manusia ubah kriteria + label `siap-agent` → `agent dipicu (sisa 0 run)` |
| 02:22 | PR #42 dibuat, token agent tercatat |
| 02:24 | PR #42 merged, PPK-20 Done, Sentry Resolved |
| 02:26 | H3S1: model + batas token dibaca |
| 02:28 | H3S1-2: 3 pesan triage, 60% berpikir |
| 02:30 | H3S2: cost per merged PR `$0.0112 ≈ Rp204` |
| 02:31 | H3S3-4: PR #43 guardrail, sabotase PPK-14 ditolak 12 dtk |
| 02:35 | H3S4: dashboard, MTTR 11 mnt (gerbang 55%) |
| 02:40 | H3S5–S6: roadmap, action plan, PR #44, tag `akhir-hari-3` |
| 02:41 | Pipeline dimatikan |

---

## 6. Perbedaan dari panduan

| Panduan | Kenyataan | Alasan |
|---|---|---|
| `gh pr merge` setelah `gh pr checks --watch` | sama | — |
| H3S1-2 contoh: masuk 1.170, keluar 493, 80% berpikir | masuk 1.376, keluar 350, **60%** | model dan pesan berbeda; angka panduan dari uji trainer |
| H3S2-3 contoh: `$0,0053 ≈ Rp87` | `$0,0112 ≈ Rp204` | PR #42 punya token agent lengkap (panduan uji dengan 1 PR ber-token lebih kecil) |
| H3S3-4 sabotase: PPK-1 (Done) | **PPK-14** (Done) | PPK-1 sudah punya 2 komentar uji lama; PPK-14 lebih bersih |
| H3S3-4 hasil: 12 dtk | **12 dtk** | cocok |
| H3S4-2 contoh: PPK-16, error 17:18 | PPK-20, error 02:13 | tiket berbeda, pola sama |
| H3S6-3 `git restore api-go/go.mod` | dijalankan **sebelum** `git add` | Hari 2 sempat salah urutan (PR #37) |

---

## 7. Risiko yang masih terbuka

| Risiko | Dampak | Mitigasi |
|---|---|---|
| `GITHUB_DISPATCH_TOKEN` = OAuth `gh` (seluruh repo) | token bocor = semua repo akun | buat PAT fine-grained manual, `gh auth logout` |
| 6 token tanpa kedaluwarsa | token aktif selamanya | rotasi 30–90 hari |
| `triage/.env` hanya di 1 laptop | bot mati bila laptop mati | pindahkan ke server + secrets manager |
| Rem di memori bot | restart mengosongkan kuota | pindahkan hitungan ke Linear (label `agent-berjalan` + timestamp) |
| Branch protection tidak ada | PR merah bisa di-merge | paket berbayar, atau disiplin `gh pr checks &&` |
| Temuan AI review tidak memblokir | PR #41 di-merge meski ada panic | jadikan status check wajib, atau reviewer wajib baca |
| Judul run agent tanpa nomor tiket | audit butuh buka log | tambahkan `TICKET` ke `run-name` |
| Isi percakapan agent tidak tersimpan | tidak bisa diaudit | simpan `opencode export` sebagai artefak |

---

## 8. Pelajaran

1. **Ukur dulu, baru kendalikan.** Tanpa cost per PR dan MTTR, keputusan naik tangga otonomi hanya selera.
2. **Komponen termahal bukan yang Anda duga.** Agent 86% biaya, tetapi berpikirnya 9%. Triage dan AI review 56–60% untuk berpikir.
3. **Cache baca > token masuk** = prompt caching bekerja (71.936 vs 57.871).
4. **Potongan MTTR terbesar adalah manusia** (6 dari 11 menit), bukan agent (3 mnt 19 dtk).
5. **Gerbang ✋ punya harga wajar.** 6 menit mencegah satu PR salah arah.
6. **Guardrail dinilai dari bukti.** 16 ✅ dengan `file:baris`; 1 ❌ diakui.
7. **Celah jujur lebih berguna dari klaim aman.**
8. **AI review menemukan bug yang lolos CI, SAST, dan test** — tetapi PR tetap di-merge karena tidak ada aturan yang menahan. Saran tanpa gerbang = tidak ada.
9. **Satu model untuk tiga peran itu keputusan**, bukan kemalasan: hanya satu yang lolos uji tool calling.
10. **Dokumen Hari 3 = draft milik tim.** Angka latihan = cara mengukur, bukan janji 2–3×.

---

## 9. Artefak

| File | Isi |
|---|---|
| `docs/hari-3/matriks-routing.md` | 4 komponen × (model, batas, bukti, keputusan) + aturan eskalasi |
| `docs/hari-3/model-biaya.md` | tabel biaya + harga + asumsi + proyeksi + 2 cara hemat |
| `docs/hari-3/biaya-run.csv` | 22 baris (5 agent, 14 AI review, 3 triage); 4 baris agent tanpa angka token |
| `docs/hari-3/inventaris-secret.md` | 10 entri + 5 temuan |
| `docs/hari-3/kebijakan-guardrail.md` | 20 baris aturan (13 berstatus) + bukti + area wajib manusia |
| `docs/hari-3/hasil-audit.md` | 20 baris audit (16 ✅ · 2 ℹ · 1 ❌) |
| `docs/hari-3/dashboard-v1.md` | metrik + DORA + catatan manual |
| `docs/hari-3/roadmap-rollout.md` | 8 tahap × 3 lensa + tangga + 3 gelombang |
| `docs/hari-3/action-plan.md` | 30/60/90 hari + konteks tim solo |
| `docs/hari-3/pr.json` | 40 PR (data mentah) |
| `docs/hari-3/token-triage.txt` | 3 pesan triage + usage |
| `catatan_peserta/log-hari-3.md` | naratif |
| `catatan_peserta/log-hari-3-detail.md` | file ini |
