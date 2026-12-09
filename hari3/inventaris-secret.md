# Draft Inventaris Secret

Status: **draft**. Diisi dari `/home/adityavhlvy-pihc/PIHC/software-factory-training/catatan_peserta/catatan-akun.md` **tanpa nilai** (nama + izin + pemilik saja).
⚠️ Sebelum commit: `grep -rnE 'github_pat_[A-Za-z0-9]{10}|ghp_[A-Za-z0-9]{20}|sk[-_][A-Za-z0-9]{20}|lin_api_[A-Za-z0-9]{10}|xox[abp]-[0-9]|xapp-[0-9]|dapi[0-9a-f]{20}' hari3/ || echo "✓ bersih"`

| # | Nama | Disimpan di | Dipakai oleh | Izin (cakupan) | Pemilik | Kedaluwarsa | Cara cabut |
|---|---|---|---|---|---|---|---|
| 1 | `AGENT_BOT_TOKEN` | GitHub secret | `agent.yml` (push + PR) | repo ini saja: Contents RW, Pull requests RW | akun adityavhlvy | 7 Jan 2027 | GitHub → Settings → Developer settings → Fine-grained tokens → Delete |
| 2 | `MODEL_API_KEY` | GitHub secret | agent (+ AI review bila `AI_REVIEW_API_KEY` kosong) | endpoint PINTER penuh (`/chat/completions`) | akun PINTER | tidak ada (key statis) | dashboard PINTER → revoke key |
| 2b | `AI_REVIEW_API_KEY` (opsional, Hari 3) | GitHub secret | AI review (key terpisah per tugas) | *tidak dipakai* — AI review masih memakai `MODEL_API_KEY` | — | — | — |
| 3 | `LINEAR_AGENT_CI_KEY` | GitHub secret | `agent.yml` (kabar gagal, validasi tiket) | Read + Create comments, team PPK saja | akun Linear | tidak ada | Linear → Settings → Security & access → Personal API keys |
| 4 | `GITHUB_DISPATCH_TOKEN` | `triage/.env` (laptop) | bot → picu agent | **seluruh repo akun** (OAuth `gh`), bisa ubah workflow | akun adityavhlvy | mengikuti sesi `gh auth` | `gh auth logout` |
| 5 | `LINEAR_API_KEY` | `triage/.env` | bot → buat/lengkapi tiket | Read + Create issues + Update issues + Create comments, team PPK | akun Linear | tidak ada | Linear → Security & access |
| 6 | `MODEL_API_KEY` (triage) | `triage/.env` | bot → klasifikasi | endpoint PINTER | akun PINTER | tidak ada | dashboard PINTER |
| 7 | `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN` | `triage/.env` | bot Slack | `channels:history`, `chat:write` / `connections:write` | workspace adityavhlvy | tidak ada (selama app ada) | api.slack.com/apps → Install App → Revoke / hapus app |
| 8 | `SENTRY_TOKEN` | `triage/.env` | bot → baca stack trace | `event:read` saja | akun Sentry | tidak ada | Sentry → Settings → Account → Personal Tokens |
| 9 | DSN Sentry | shell (tidak disimpan) | api-go | kirim error saja | project pupuk-api-go | tidak ada | Sentry → Project → Client Keys → Disable |
| 10 | Integrasi pihak ketiga (Sentry ↔ Linear/Slack/GitHub, Slack app) | akun SaaS | Sentry alert `1587205`, GitHub ↔ Linear, bot Slack | Sentry: Linear `3216`, Slack `572631`, GitHub `572630` · Linear: GitHub repo ter-link one-way · Slack: 2 scope bot | akun masing-masing | mengikuti sesi OAuth | cabut di halaman Integrations masing-masing |

## Temuan

- **Token yang izinnya lebih luas dari kebutuhan: `GITHUB_DISPATCH_TOKEN`.** Ia memakai token OAuth `gh auth` (seluruh repo akun, bisa mengubah `.github/workflows/`), padahal bot triage hanya perlu memicu `repository_dispatch`. Sebabnya: GitHub tidak menyediakan API untuk membuat personal access token, jadi PAT `triage-dispatch` (Contents RW, 1 repo) yang diminta panduan tidak bisa dibuat otomatis. **Perbaikan di kantor:** buat PAT fine-grained manual, lalu `gh auth logout` untuk mencabut OAuth.
- **Token tanpa tanggal kedaluwarsa:** `MODEL_API_KEY` (PINTER), `LINEAR_API_KEY`, `LINEAR_AGENT_CI_KEY`, `SENTRY_TOKEN`, `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN`. Hanya `AGENT_BOT_TOKEN` yang punya tanggal (7 Jan 2027). Untuk produksi: rotasi 30–90 hari, atau pakai token berjangka.
- **Secret yang hanya ada di laptop satu orang:** seluruh `triage/.env` (6 nilai: dispatch token, 2 key Linear, key model, 2 token Slack, token Sentry). Bot mati bila laptop mati; nilai hilang bila laptop hilang. **Perbaikan:** pindahkan bot ke server + secrets manager.
- **`AI_REVIEW_API_KEY` disiapkan tetapi tidak dipakai** — AI review masih memakai `MODEL_API_KEY` yang sama dengan agent. Itu berarti agent dan AI review berbagi satu key; bila key bocor, keduanya terdampak.
- **Kunci PINTER tersimpan di dua tempat:** `catatan_peserta/catatan-akun.md` dan `~/.local/state/maki/auth/pinter.json` (konfigurasi CLI Maki). Rotasi harus di dua tempat, satu urutan.
- **Contoh nyata latihan:** token/key lama **terikat repo/team lama** → 403 atau "tidak ditemukan" saat repo/team berganti → rotasi adalah bagian rencana, bukan kejutan.
