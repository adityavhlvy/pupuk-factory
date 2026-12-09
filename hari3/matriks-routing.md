# Draft Matriks Routing Model

Satu blok = satu tugas AI. Isi sesudah titik dua di baris **✏️** (baris lain = keterangan). **Model** = yang benar-benar tersedia (di kantor: gateway); **Bukti** = angka sendiri (H3S1, H3S2), bukan brosur. Ganti model = ubah 2 nilai (alamat + nama model), tanpa ubah kode.

## Triage: pesan/error → tiket
- Tahap ② · ringan · diatur di `triage/.env` `MODEL_NAME`
- ✏️ Model sekarang: `deepseek-v4.1-flash-1017` (PINTER `https://api.pupuk.ai/api/agents/openai/v1`)
- ✏️ Batas token/run: tidak dibatasi (kode triage tidak mengirim `max_tokens`; hanya `MODEL_MAX_TOKENS` opsional di kode)
- ✏️ Bukti: H3S1-2: 3 pesan · rata-rata masuk 1.376, keluar 350 · berpikir 637 dari 1.052 = **60%** · jenis benar 3/3 (bug, feature, bukan_laporan)
- ✏️ Keputusan: **tetap** · 60% token untuk berpikir pada tugas ringan, tetapi jenis benar 3/3 dan biaya per pesan $0,0005 (1% dari biaya PR) → tidak layak dioptimasi sebelum n lebih besar

## Agent: tiket → kode → PR
- Tahap ④ · sedang/kuat (+ tool calling) · diatur di `opencode.jsonc` `model` + secret `MODEL_API_KEY`
- ✏️ Model sekarang: `deepseek-v4.1-flash-1017` (nilai `"model"` di `opencode.jsonc`, tanpa awalan `deepseek/`)
- ✏️ Batas token/run: `timeout-minutes` = **20 menit** per langkah agent (job 30 menit) · tanpa batas token
- ✏️ Bukti: H3S2: PR #42 · masuk 57.871 + cache baca 71.936, keluar 1.286 (berpikir 111 = 9%), 9 langkah · mutu: diff sesuai kriteria (404 + pesan Indonesia), merged tanpa revisi
- ✏️ Keputusan: **tetap** · porsi berpikir hanya 9% (agent bekerja, bukan berpikir), dan hasilnya tepat. Komponen termahal (94% biaya PR) → kandidat utama penghematan, tetapi bukan dengan mematikan berpikir

## AI review: diff → saran
- Tahap ⑤ · sedang · diatur di variabel `AI_REVIEW_MODEL`, `AI_REVIEW_BASE_URL`, `AI_REVIEW_PARAM`
- ✏️ Model sekarang: `deepseek-v4.1-flash-1017` (variabel `AI_REVIEW_MODEL` + `AI_REVIEW_BASE_URL`)
- ✏️ Batas token/run: `MAX_TOKENS` = **16.000** · timeout 8 menit · `MAX_DIFF_BYTES` 60.000
- ✏️ Bukti: footer PR #41: masuk 2.437, keluar 1.099 (berpikir 615 = **56%**) · mutu: **menemukan bug panic data kosong** + test batas yang hilang + 2 pertanyaan cek manusia
- ✏️ Keputusan: **tetap** · menemukan bug nyata yang lolos CI/SAST. Jangan matikan berpikir tanpa uji mutu (data trainer: −53% token, putusan berubah)

## Spec / desain (agent IDE, Hari 1)
- Tahap ③ · kuat · Kiro / Antigravity · batas = kredit, tidak terukur per token
- ✏️ Model sekarang: Kiro (agent IDE, Hari 1)
- ✏️ Keputusan: **tetap** · tugas eksploratif dan desain tetap lebih cocok di IDE; biaya tidak terukur per token (kredit langganan)

## Aturan eskalasi
- Mulai dari tingkat terendah yang lolos; naik satu tingkat bila gagal 2× berturut-turut (CI merah / ditolak reviewer).
- Turun tingkat bila N PR berturut-turut lolos tanpa rework dan biaya > ambang.
- Kurangi berpikir (`reasoning_effort`) **hanya** setelah mutu dibandingkan (contoh trainer: keluaran −53%, putusan review berubah).
- Model baru untuk agent wajib lolos uji tool calling (contoh trainer: 4 model gateway gagal).
- ✏️ Aturan tim Anda: Mengganti model **triage** (`deepseek-v4.1-flash-1017`) ke model yang lebih ringan/murah hanya bila **dua syarat** terpenuhi: (1) hasil uji 14 pesan berlabel (`uji-model-triage.sh`) sama atau lebih baik (jenis% dan skor%), (2) biaya per 1.000 pesan lebih rendah. Untuk **agent**, ganti model hanya bila model baru lolos uji tool calling dan hasil PR-nya merged tanpa revisi 3× berturut-turut.
