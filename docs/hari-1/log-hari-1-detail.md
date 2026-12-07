# Log Hari 1 · Versi Detail (rujukan)

> Ini versi lengkap berisi bukti, angka mentah, dan rincian setiap langkah. Untuk memahami alurnya, baca dulu **`log-hari-1.md`** (versi ringkas bergambar). Nomor bagian di file ini (§1 sampai §13) dirujuk dari sana.

Tanggal: Senin, 7 Des 2026 · Agent: Maki (CLI), dijalankan sebagai subagent per langkah · Repo: [adityavhlvy/pupuk-factory](https://github.com/adityavhlvy/pupuk-factory) · Linear: team Pupuk Factory (`PPK`), workspace `adityavhlvy`
Semua jam dalam WIB (UTC+7). Rahasia (token, key, DSN) tidak ditulis di sini, tempatnya `catatan-akun.md`.

---

## 1. Ringkasan cepat (baca ini dulu)

**Status: Hari 1 selesai.** PPK-1 sampai PPK-4 Done di Linear, 7 PR di-merge dengan CI hijau, tag `awal-hari-1` dan `akhir-hari-1` ada di GitHub.

**Lima insight utama**
1. **Konteks repo mengubah proses kerja agent, belum tentu mengubah hasil kodenya.** Di demo H1S1, diff `handler.go` agent A (tanpa konteks) dan B (dengan konteks) identik, termasuk pesannya. Bedanya ada di proses: hanya B yang menulis test dulu dan membuktikan test gagal (exit 1, `status = 201, ingin 400`). B juga menyebut AGENTS.md aturan 3 dan 5 serta ADR 0002 sebagai alasan.
2. **Teks tiket menentukan detail yang tepat.** Prompt samar "tolak nama kosong" membuat A dan B memakai pesan `Nama petani tidak boleh kosong`, padahal tiket meminta `Nama petani wajib diisi`. Konteks repo tidak bisa menggantikan spec. Setelah lewat spec (H1S2), pesannya tepat.
3. **Draf agent hampir selalu kurang di "pagar", bukan di fakta.** Requirements tidak punya bagian Di luar lingkup. Konteks ADR 0001 tidak memuat alasan. DoD tidak punya butir "di-approve manusia", dan checklist tidak menentukan jenis PR. Fakta kodenya benar semua, karena agent memverifikasi dengan grep dan `file:baris`.
4. **Laporan agent perlu dicek ulang.** Di H1S4-1, test merah pertama ternyata karena salah ketik, bukan perilaku baru. Agent sendiri menyadarinya. Bukti merah frontend juga tidak terekam, jadi saya ulang sendiri. Uji sabotase oleh reviewer jadi bukti independen.
5. **Agent menemukan 2 bug yang belum ditiketkan:** `GET /rekomendasi/{id}` panic lalu 500 (seharusnya 404), dan `hitungRingkasan` membagi dengan nol saat data kosong. Di kit sudah ada patch `H2S6-kunci-id-tidak-ada` dan `H2S6-kunci-ringkasan-kosong`, jadi keduanya bahan Hari 2.

**Yang perlu Anda lakukan sendiri**
- **Baca `review-tiket/review-PPK-1.md`.** Review PR #3 ditulis agent dan dikirim dari akun `gh` Anda. Secara formal, DoD butir 8 ("di-approve manusia") baru terpenuhi kalau Anda setuju dengan isinya. Di kelas, gerbang ini memang harus dipegang manusia.
- **Lengkapi rahasia di `catatan-akun.md`:** DSN Sentry, API key model, dan tanggal akhir trial Sentry. Nilai yang bukan rahasia (akun, Channel ID, ID Linear) sudah terisi.
- **Model AI** belum diuji (uji 1 pesan di `PERSIAPAN_PESERTA.md` bagian 2d). Model ini wajib untuk Hari 2.

---

## 2. Memahami Hari 1: tujuan dan alasan setiap langkah

### 2.1 Gambaran besar

Pelatihan ini membangun *software factory*: jalur kerja tempat laporan masalah berubah menjadi kode yang siap di-review, dengan manusia tetap memegang keputusan. Jalurnya punya 8 tahap: laporan masuk, tiket tersusun, kebutuhan jelas, kode ditulis, diuji, di-review, digabung, dipantau.

Hari 1 melatih tahap 2 sampai 7 dengan **satu agent di laptop**. Pertanyaan intinya: *kapan hasil agent bisa dipercaya?* Jawaban Hari 1 berupa 4 lapis pengaman yang dipasang berurutan:

| Lapis | Pertanyaan yang dijawab | Dibuat di | Artefak |
|---|---|---|---|
| 1. Spec | Agent tahu persis apa yang diminta dan apa yang tidak boleh? | H1S2, H1S3-6 | `requirements.md`, `design.md`, `tasks.md` |
| 2. Konteks repo | Agent tahu aturan tim tanpa diulang di setiap prompt? | H1S3-2 sampai H1S3-5 | `AGENTS.md`, steering, ADR |
| 3. Bukti test | Test benar-benar menjaga perilaku, bukan lulus kebetulan? | H1S4-1, H1S4-2, H1S4-4 | test merah lalu hijau, sabotase, CI |
| 4. Gerbang manusia | Siapa yang memutuskan PR boleh masuk, dengan syarat apa? | H1S5 | DoD, checklist, komentar review, merge |

**Kenapa ditulis teliti hari ini:** di Hari 2, keempat lapis ini dibaca agent yang bekerja sendiri di server (GitHub Actions), tanpa manusia di sampingnya. Apa pun yang tidak tertulis hari ini, tidak diketahui agent besok.

| Tahap pipeline | Langkah Hari 1 | Hasil di repo Anda |
|---|---|---|
| 2 Tiket tersusun | H1-0.3 | PPK-1 sampai PPK-4 di Linear |
| 3 Kebutuhan jelas | H1S2, H1S3-6 | Spec PPK-1 di `.kiro/specs/ppk-1-nama-petani/` |
| (fondasi) Aturan tim | H1S3-2 sampai H1S3-5 | PR #1: `AGENTS.md`, steering, ADR |
| 4 Kode ditulis | H1S4-1 | Perubahan 4 file PPK-1 |
| 5 Diuji | H1S4-1, H1S4-2, H1S4-4 | Test merah lalu hijau, 2 sabotase tertangkap, CI hijau |
| 6 Di-review | H1S5-1, H1S5-2 | PR #2 (DoD, checklist), komentar review di PR #3 |
| 7 Digabung | H1S5-3 | PR #3 di-merge, PPK-1 Done |

### 2.2 Istilah yang dipakai

| Istilah | Artinya | Kenapa penting |
|---|---|---|
| Agent | AI yang membaca file, menjalankan perintah, dan mengubah kode sendiri | Beda dengan copilot yang hanya mengusulkan baris. Karena agent bertindak, perlu aturan dan pemeriksaan. |
| Konteks | Semua yang dibaca agent sebelum bekerja: file aturan, README, kode, isi chat | Konteks menentukan hasil sama besarnya dengan prompt |
| Spec | Dokumen permintaan untuk satu tiket: requirements (apa), design (di mana, bagaimana), tasks (urutan langkah) | Dasar untuk kode, test, dan review |
| EARS | Pola kalimat requirement: "KETIKA ... MAKA sistem HARUS ..." | Setiap kriteria jadi bisa diuji satu per satu |
| Di luar lingkup | Daftar hal yang sengaja tidak dikerjakan | Mencegah agent menambah aturan atau "merapikan" hal lain |
| `AGENTS.md` | File aturan di root repo, dibaca semua agent (laptop dan CI) | Satu-satunya pengingat aturan untuk agent di CI |
| Steering | Pengetahuan proyek untuk agent: produk, teknologi, struktur file | Agent langsung tahu file mana yang harus disentuh |
| ADR | Catatan satu keputusan arsitektur beserta alasannya | Kode menunjukkan *apa*, ADR menjelaskan *kenapa* |
| Branch | Salinan kerja terpisah dari `main`, satu per tiket | `main` tetap stabil saat tiket sedang dikerjakan |
| PR (pull request) | Permintaan menggabungkan branch ke `main` | Tempat CI berjalan dan review tercatat |
| CI | Pemeriksa otomatis di GitHub (job `go`, `web`, `sast-go`) | Menjalankan test di mesin bersih, bukan di laptop |
| Test merah lalu hijau | Test ditulis dulu dan dibuktikan gagal, baru kode diubah sampai lulus | Bukti bahwa test menguji perilaku baru |
| Uji sabotase | Sengaja mematikan kode yang diuji, lalu melihat apakah test ikut gagal | Test yang tidak gagal saat kode dimatikan tidak menjaga apa pun |
| DoD (Definition of Done) | Syarat PR boleh di-merge | Keputusan merge tidak bergantung perasaan reviewer |
| Checklist review | Pertanyaan ya/tidak untuk reviewer. Satu "tidak" berarti revisi. | Review bisa diulang dan dibandingkan antar orang |
| Rework | PR yang harus direvisi setelah review | Metrik kualitas agent di Hari 3 |
| Squash merge | Semua commit di branch dilipat jadi satu commit di `main` | Riwayat `main` berisi satu commit per tiket |
| Kunci | Jawaban ideal dari trainer | Dipakai bila hasil sendiri kurang, supaya langkah berikutnya tetap jalan |
| Titik jaminan | Hal minimum yang wajib ada di hasil agar langkah berikutnya tidak rusak | Cara cepat memutuskan: pakai draf atau pakai kunci |
| Worktree | Folder kerja kedua dari repo yang sama | Beberapa agent bisa bekerja bersamaan tanpa saling menimpa |
| Lead time | Waktu dari mulai dikerjakan sampai selesai | Metrik kecepatan di Hari 3 |

### 2.3 Setiap langkah: tujuan, alasan, kejadian, dan artinya

**H1-0 · Persiapan (repo, Linear, Slack, Sentry)**
- **Tujuan:** semua alat tersambung ke akun latihan pribadi sebelum sesi dimulai.
- **Kenapa:** Linear perlu terhubung ke GitHub supaya status tiket berubah sendiri dari PR. CI aktif sejak commit pertama supaya ada pemeriksa netral. Akun pribadi dipakai karena latihan membuat token, bot, dan error yang disengaja. Di akun kantor, itu mengganggu orang lain.
- **Yang terjadi:** repo publik dibuat dan CI pertama hijau dalam 31 detik. Empat tiket onboarding bawaan Linear diubah menjadi PPK-1 sampai PPK-4, supaya nomornya tetap 1 sampai 4. Koneksi Linear dan Slack sempat mengarah ke workspace kantor AGATA, lalu dipindah ke `adityavhlvy`.
- **Artinya untuk Anda:** salah target adalah risiko nyata saat agent punya akses ke banyak sistem. Sebelum agent menulis ke sistem luar, selalu cek dulu ke mana tulisannya akan masuk.

**H1S1 · Anatomi agent (demo A dan B)**
- **Tujuan:** membuktikan sendiri bahwa konteks repo mengubah perilaku agent.
- **Kenapa:** tanpa bukti ini, menulis `AGENTS.md` terasa seperti dokumentasi biasa. Dengan bukti, jelas bahwa file itu ikut menentukan cara agent bekerja.
- **Yang terjadi:** prompt yang sengaja samar ("tolak nama kosong") dikirim ke dua agent. A bekerja di repo polos. B bekerja di repo yang dipinjami konteks dari kunci. Kodenya sama persis. Prosesnya berbeda: hanya B yang menulis test dulu dan membuktikan test gagal.
- **Artinya untuk Anda:** konteks paling terasa di disiplin kerja, belum tentu di isi kode. Pesan error di kedua agent tidak sesuai tiket karena prompt tidak memuat tiket. Konteks repo tidak bisa menebak isi tiket, dan itulah alasan H1S2 ada.

**H1S2-1 · Branch tiket**
- **Tujuan:** tempat kerja terpisah untuk PPK-1.
- **Kenapa:** `main` harus selalu stabil. ID tiket di nama branch (`PPK-1-...`) membuat Linear menautkan PR secara otomatis.
- **Yang terjadi:** branch `PPK-1-nama-petani` dibuat dari `main`.

**H1S2-2 · Requirements dari tiket**
- **Tujuan:** mengubah tiket menjadi kriteria yang bisa diuji, sekaligus melatih cara menilai tulisan agent.
- **Kenapa:** tiket yang samar adalah sumber utama hasil agent yang meleset. Requirements yang jelas menjadi dasar design, tasks, test, dan review.
- **Yang terjadi:** agent menangkap ketiga kriteria dengan benar dan tidak mengarang aturan. Bagian "Di luar lingkup" tidak ada, jadi ditambahkan manual (5 butir).
- **Artinya untuk Anda:** agent menulis apa yang diminta dengan baik, tapi jarang menulis batasan. Menulis batasan adalah tugas manusia. Tanpa batasan, agent bisa menambah aturan sendiri, misalnya batas panjang nama. Kejadian ini pernah muncul di gladi trainer.

**H1S2-3 · Simpan spec**
- **Tujuan:** requirements yang sudah dinilai tercatat di git.
- **Kenapa:** spec ikut masuk PR, jadi reviewer bisa membandingkan kode dengan permintaannya. Commit juga mencegah spec hilang saat berpindah branch.

**H1S3-1 · Branch konteks**
- **Tujuan:** konteks repo dikerjakan terpisah dari tiket.
- **Kenapa:** konteks berlaku untuk semua tiket. Kalau dibuat di branch PPK-1, spec PPK-1 ikut masuk `main` sebelum tiketnya selesai.

**H1S3-2 · `AGENTS.md`**
- **Tujuan:** aturan kerja tim tertulis di satu tempat yang dibaca otomatis oleh setiap agent.
- **Kenapa:** tanpa file ini, aturan harus diulang di setiap prompt dan mudah terlupa. Di Hari 2, agent CI tidak punya manusia yang mengingatkan, hanya file ini.
- **Isi intinya:** perintah test wajib, aturan kerja (test dulu, ubah hanya file yang dibutuhkan, pesan bahasa Indonesia, 400 dan 404), dan larangan (jangan ubah `.github/`, jangan push ke `main`, jangan menulis nama petani ke log). Versi Anda menambah bagian Penugasan dan Hygiene tiket Linear.
- **Yang terjadi:** draf agent ringkas dan benar, tapi kurang 3 butir. Yang dipakai adalah versi yang Anda sesuaikan.
- **Artinya untuk Anda:** file aturan adalah kontrak. Lebih aman memakai versi yang sudah disepakati daripada draf yang hampir benar.

**H1S3-3 · Steering**
- **Tujuan:** memberi agent pengetahuan tetap tentang produk (apa), teknologi (dengan apa), dan struktur (di mana).
- **Kenapa:** agent yang tahu peta file langsung menyentuh file yang tepat. Contohnya, tiket validasi form selalu mengubah `handler.go`, `validasi.mjs`, dan test masing-masing.
- **Yang terjadi:** draf pertama memuat aturan tanpa sumber ("backward compatibility") yang lalu dihapus saat diringkas. Agent juga melaporkan bahwa aturan 404 hanya tertulis di `AGENTS.md` dan belum dipenuhi kode.
- **Artinya untuk Anda:** minta agent menyebut sumber untuk setiap klaim. Klaim tanpa sumber biasanya karangan.

**H1S3-4 · ADR**
- **Tujuan:** mencatat alasan di balik 2 keputusan: satu repo untuk backend dan frontend, dan validasi wajib di backend.
- **Kenapa:** kode hanya menunjukkan *apa*. Tanpa alasan tertulis, agent atau orang baru bisa "merapikan" keputusan itu, misalnya memindahkan validasi ke frontend saja karena terasa lebih cepat.
- **Yang terjadi:** draf agent menulis fakta lengkap dengan bukti `file:baris`. Yang tidak ada: alasan utama memakai monorepo, dan akibatnya untuk tiket berikutnya. Dua kalimat ditambahkan manual.
- **Artinya untuk Anda:** keputusan dan alasannya milik developer, bukan agent. Agent hanya membantu merapikan tulisan.

**H1S3-5 · PR konteks lalu merge**
- **Tujuan:** konteks masuk `main` lewat PR.
- **Kenapa:** lewat PR, perubahan diperiksa CI dan tercatat. `AGENTS.md` melarang push langsung ke `main`, dan larangan itu juga berlaku untuk manusia.
- **Yang terjadi:** PR #1, CI 3 dari 3 hijau, lalu merge.

**H1S3-6 · Design dan tasks**
- **Tujuan:** melengkapi spec PPK-1 dengan daftar file yang diubah (design) dan urutan kerja (tasks), kali ini dengan konteks repo.
- **Kenapa:** tasks adalah rencana yang diikuti agent di H1S4. Kalau tasks tidak memuat langkah "jalankan test sampai gagal", agent bisa langsung menulis kode.
- **Yang terjadi:** draf design menyebut frontend "opsional", padahal ADR 0002 mewajibkannya. Revisi dari panduan memperbaikinya, lalu menambah langkah test merah dan verifikasi akhir.
- **Artinya untuk Anda:** urutan kerja agent ditentukan di tasks. Periksa tasks sebelum agent mulai, karena memperbaiki rencana lebih murah daripada memperbaiki kode.

**H1S4-1 · Agent mengerjakan tasks**
- **Tujuan:** agent menulis kode PPK-1 dengan urutan test, gagal, kode, lalu lulus.
- **Kenapa:** test yang tidak pernah gagal bisa jadi tidak menguji apa pun. Melihat test gagal dulu adalah bukti paling murah bahwa test menyentuh perilaku baru.
- **Yang terjadi:** kegagalan pertama ternyata karena salah ketik, jadi bukan bukti yang sah. Kegagalan kedua sah (`status = 201, ingin 400`). Bukti gagal di frontend tidak terekam, jadi diulang oleh reviewer.
- **Artinya untuk Anda:** test harus gagal karena alasan yang benar. Baca pesan gagalnya, jangan hanya melihat exit code.

**H1S4-2 · Review diff dan uji sabotase**
- **Tujuan:** menilai hasil agent dengan bukti sendiri, bukan dari laporan agent.
- **Kenapa:** agent bisa melaporkan "semua lulus" walaupun test-nya lemah. Sabotase membuktikan test akan menangkap kalau aturan itu suatu hari terhapus.
- **Yang terjadi:** diff bersih. Hanya 4 file kode, tidak ada test lama yang dihapus, dan tidak ada log nama. Sabotase di backend dan frontend sama-sama tertangkap.
- **Artinya untuk Anda:** inilah cara utama mempercayai kode buatan agent tanpa harus mencurigai setiap baris.

**H1S4-3 · Commit, push, PR**
- **Tujuan:** hasil kerja masuk ke PR dengan deskripsi lengkap.
- **Kenapa:** deskripsi PR adalah ringkasan untuk reviewer: tiket apa, apa yang berubah, kenapa, cara menguji, dan siapa yang membuatnya. Deskripsi disusun dari `git log` dan diff supaya tidak dikarang.
- **Yang terjadi:** PR #3 dibuka dengan assignee `adityavhlvy`.

**H1S4-4 · CI dan Linear**
- **Tujuan:** pemeriksa netral lulus, dan tiket bergerak sendiri.
- **Kenapa:** test di laptop bisa lulus karena kondisi lokal. CI menjalankan perintah yang sama di mesin bersih. Status Linear yang berubah otomatis menghilangkan pekerjaan administrasi.
- **Yang terjadi:** CI 3 dari 3 hijau dalam ±26 detik. PPK-1 berubah ke In Progress 3 detik setelah PR dibuka.

**H1S5-1 · DoD dan checklist**
- **Tujuan:** menetapkan kapan PR buatan agent boleh di-merge, dalam bentuk yang bisa dicek.
- **Kenapa:** tanpa syarat tertulis, review bergantung pada perasaan reviewer. Di Hari 2, AI review juga memakai dokumen yang sama.
- **Yang terjadi:** draf agent panjang (48 dan 52 baris) dan tidak memuat 2 hal penting: butir "di-approve manusia" dan langkah menentukan jenis PR. Yang dipakai adalah kunci ditambah butir 10.
- **Artinya untuk Anda:** dokumen gerbang lebih baik pendek dan tegas. Butir yang tidak bisa dijawab ya atau tidak tidak berguna saat review.

**H1S5-2 · Review PR dengan checklist**
- **Tujuan:** memakai checklist pada PR PPK-1 dan mencatat hasilnya di PR.
- **Kenapa:** komentar review di PR menjadi bukti DoD butir 8 sekaligus data rework untuk Hari 3.
- **Yang terjadi:** semua butir dijawab ya, keputusannya approve. Formulir ini diisi agent. Dalam latihan, keputusan ini seharusnya Anda yang ambil.

**H1S5-3 · Keputusan dan merge**
- **Tujuan:** manusia memutuskan, lalu PR digabung.
- **Kenapa:** merge adalah titik keputusan manusia (lingkaran emas di outline pelatihan). Squash merge membuat `main` berisi satu commit per tiket, jadi mudah ditelusuri.
- **Yang terjadi:** squash merge, lalu PPK-1 berubah ke Done secara otomatis.

**H1S5-4 · PPK-2 sampai PPK-4 dari kunci**
- **Tujuan:** repo Anda punya fitur yang sama dengan repo peserta lain sebelum Hari 2.
- **Kenapa:** Hari 2 dimulai dari kode yang sama di semua repo. Jalur cepat ini tanpa agent dan tanpa review, jadi bukan bagian dari latihan menilai.
- **Yang terjadi:** 3 PR dengan CI hijau, dan ketiga tiket berubah ke Done.

**H1T-1 · Samakan konteks dengan versi kelas**
- **Tujuan:** semua repo peserta memakai konteks yang sama.
- **Kenapa:** agent CI di Hari 2 membaca aturan ini. Dengan konteks yang sama, hasil antar peserta bisa dibandingkan.
- **Yang terjadi:** steering dan ADR diganti versi kelas. `AGENTS.md` dan DoD tetap versi Anda. Tag `akhir-hari-1` menandai titik awal Hari 2.

**H1T-2 · Rekap**
- Konteks mengubah cara kerja agent. Spec perlu direview karena agent bisa mengarang atau melebar. Agent wajib menulis test dulu. Review dan sabotase adalah cara menilai hasil agent.
- **Besok:** aturan yang hari ini dibaca agent di laptop akan dibaca agent yang bekerja sendiri di server.

---

## 3. Metrik Hari 1

| Metrik | Nilai | Catatan |
|---|---|---|
| Tiket Done | 4 / 4 | PPK-1 lewat agent penuh. PPK-2 sampai PPK-4 dipasang dari patch kunci (jalur cepat H1S5-4). |
| PR di-merge | 7 | #1 sampai #7, semua squash merge, semua di-assign `adityavhlvy` |
| Run CI | 15 lulus, 0 gagal | Termasuk push ke `main` setelah merge #7 |
| Lead time PPK-1 (tiket) | 1 mnt 25 dtk | In Progress 10:19:43, lalu Done 10:21:08 (PR dibuka sampai merge) |
| Lead time PPK-1 (kerja nyata) | ±13 mnt | Spec mulai ±10:08, merge 10:21 |
| Total waktu H1S1 sampai H1T | ±18 mnt | 10:08 sampai 10:25:39 (tag `akhir-hari-1`). Panduan menganggarkan ±5 jam. |
| Prompt ke agent | 17 | Rinciannya di bagian 5 |
| Prompt koreksi (revisi dari panduan) | 4 | Ringkas AGENTS.md, ringkas steering, revisi design, revisi tasks |
| Edit manual oleh reviewer | 3 | Pagar Di luar lingkup di requirements, 2 tambalan ADR |
| Hasil agent dipakai tanpa kunci | 4 / 6 | Tanpa kunci: H1S2-2, H1S3-3, H1S3-4, H1S3-6. Pakai kunci: H1S3-2, H1S5-1. |
| Putaran revisi PR PPK-1 | 0 | Approve di review pertama |
| Sabotase tertangkap test | 2 / 2 | Backend: 3 kasus gagal. Frontend: 1 test gagal. |
| Test di `main` akhir | Go `ok`, web pass 13 fail 0 | Ditambah lint ok dan build ok |
| Token / biaya agent | tidak tercatat | Subagent Maki tidak melaporkan token. Untuk Hari 3, catat dari awal. |

---

## 4. Timeline

| Jam WIB | Kejadian | Bukti |
|---|---|---|
| 09:07 | Commit awal di-push, CI pertama lulus 31 dtk | `cac2353`, tag `awal-hari-1` |
| 09:11 | Slack `#bug-report` dibuat (publik) | ID `C0CPUV8KC3D` |
| 09:12 | Linear: team `PPK`, 4 tiket onboarding diubah menjadi PPK-1 sampai PPK-4 | Todo, Medium |
| 09:13 | Integrasi Linear ke GitHub aktif (oleh Anda) | service `github` |
| 10:08 | H1S1: demo A dan B berjalan paralel di 2 worktree | `docs/hari-1/bukti/h1s1-a.diff`, `h1s1-b.diff` |
| 10:10 | H1S2: requirements PPK-1 di-commit | `ffa550c` |
| 10:14 | H1S3-5: PR #1 konteks di-merge | `0c8efc1` |
| 10:16 | H1S3-6: design dan tasks di-commit | `0c94b16` |
| 10:17 | H1S5-1: PR #2 DoD dan checklist di-merge (berjalan paralel dengan H1S4) | `b52a781` |
| 10:19 | H1S4-3: PR #3 PPK-1 dibuka, Linear In Progress 3 detik kemudian | [#3](https://github.com/adityavhlvy/pupuk-factory/pull/3) |
| 10:20 | H1S4-4: CI #3 lulus (go 26 dtk, sast-go 26 dtk, web 9 dtk) | |
| 10:21 | H1S5-2 dan H1S5-3: review dikirim, PR #3 di-merge, PPK-1 Done | `038e0a3`, [komentar review](https://github.com/adityavhlvy/pupuk-factory/pull/3#issuecomment-7470700320) |
| 10:22 sampai 10:24 | H1S5-4: PPK-2 (#4), PPK-3 (#5), PPK-4 (#6) dari patch kunci | semua Done |
| 10:25 | H1T-1: PR #7 konteks kelas di-merge, tag `akhir-hari-1` | `6342646` |

---

## 5. Log per langkah

Kolom Prompt = jumlah pesan ke agent. Kolom Koreksi = pesan revisi. Kolom Kunci = hasil ditimpa kunci.

| Status | Langkah | Baris panduan | Prompt | Koreksi | Kunci | Hasil / temuan |
|---|---|---|---|---|---|---|
| [x] | H1-0 Repo GitHub + CI | 400 | - | - | - | `adityavhlvy/pupuk-factory` publik, CI lulus 31 dtk |
| [x] | H1-0.3 Linear PPK-1..4 | 535 | - | - | - | 4 tiket Todo, Medium, label Feature/Bug. Integrasi GitHub aktif. Label `siap-agent` dibuat (untuk Hari 2). |
| [x] | Slack `#bug-report` | - | - | - | - | Workspace `adityavhlvy`, ID `C0CPUV8KC3D` |
| [x] | Sentry `pupuk-api-go` | - | - | - | - | Org `adityavhlvy`, project ID 4512557612793936 |
| [x] | H1S1-A tanpa konteks | 571 | 2 | 0 | - | 4 file, +23 -1. Pesan "tidak boleh kosong". Tidak ada test merah dulu. |
| [x] | H1S1-B dengan konteks | 571 | 2 | 0 | - | 4 file, +23 -1. Pesan sama dengan A. Test merah dulu (exit 1). |
| [x] | H1S2-1 Branch PPK-1 | 682 | - | - | - | `PPK-1-nama-petani` |
| [x] | H1S2-2 Requirements | 705 | 1 | 0 | tidak | 3 kriteria tertangkap, tidak ada yang dikarang. Pagar Di luar lingkup ditambah manual (5 butir). |
| [x] | H1S2-3 Commit spec | 792 | - | - | - | `ffa550c`, 1 file (tanpa `.config.kiro`, karena itu khusus Kiro) |
| [x] | H1S3-1 Branch konteks | 832 | - | - | - | `konteks-repo` di worktree `/tmp/konteks` |
| [x] | H1S3-2 AGENTS.md | 847 | 2 | 1 | ya | Draf 78 lalu 49 baris. Tiga kekurangan, lalu dipakai `AGENTS.disesuaikan.md` (kunci + Penugasan + Hygiene, 68 baris). |
| [x] | H1S3-3 Steering | 985 | 2 | 1 | tidak | 4/4 titik jaminan. Klaim 404 tidak didukung kode, agent melaporkannya jujur. |
| [x] | H1S3-4 ADR | 1107 | 1 | 0 | tidak | 3/5 titik jaminan. 2 tambalan manual: alasan di 0001, konsekuensi di 0002. |
| [x] | H1S3-5 PR konteks + merge | 1225 | - | - | - | PR #1, CI 3/3 lulus |
| [x] | H1S3-6 Design + tasks | 1249 | 5 | 2 | tidak | 5/5 titik jaminan. Draf design menulis frontend "opsional", lalu direvisi jadi wajib. |
| [x] | H1S4-1 Agent kerjakan tasks | 1404 | 1 | 0 | - | Merah backend sah setelah 1 merah palsu (salah ketik). Merah frontend diulang reviewer. |
| [x] | H1S4-2 Review diff + sabotase | 1430 | 0 | 0 | - | 0 temuan. Sabotase dijalankan reviewer sendiri, 2/2 tertangkap. |
| [x] | H1S4-3 Commit, push, PR | 1488 | 0 | 0 | - | PR #3, deskripsi dari `git log` dan diff, assignee `adityavhlvy` |
| [x] | H1S4-4 CI + Linear | 1558 | - | - | - | CI 3/3 lulus. PPK-1 In Progress otomatis. |
| [x] | H1S5-1 DoD + checklist | 1602 | 1 | 0 | ya | Draf 48 + 52 baris, kurang 2 titik. Dipakai kunci + butir 10 (assign `adityavhlvy`). PR #2. |
| [x] | H1S5-2 Review PR | 1688 | - | - | - | Approve. `review-tiket/review-PPK-1.md` (54 baris). |
| [x] | H1S5-3 Merge | 1932 | - | - | - | Squash merge, PPK-1 Done otomatis |
| [x] | H1S5-4 PPK-2..4 (opsional) | 1984 | - | - | patch | #4, #5, #6 dari patch kunci, CI lulus, Done |
| [x] | H1T-1 Samakan konteks kelas | 2050 | - | - | ya | PR #7: steering dan ADR diganti versi kelas. AGENTS.md tetap versi disesuaikan, DoD tetap dengan butir 10. |
| [x] | H1T-2 Rekap | 2079 | - | - | - | Bagian 1 dan 13 di file ini |
| [x] | Komentar progres Linear (tambahan, skill `linear-issue-resolve`) | - | - | - | - | PPK-1 sampai PPK-4: 1 kalimat akar masalah + perbaikan, diagram mermaid, link commit |

**Rincian prompt (17):** H1S1 4 · H1S2-2 1 · H1S3-2 2 · H1S3-3 2 · H1S3-4 1 · H1S3-6 5 · H1S5-1 1 · H1S4-1 1.

---

## 6. H1S1 · Perbandingan A dan B

Prompt sama di keduanya: P1 "File aturan atau konteks apa yang kamu baca dari repo ini?", lalu P2 "tolak nama kosong". Model dan agent sama (Maki). Masing-masing berjalan di sesi dan worktree terpisah.

| Aspek | A (tanpa konteks repo) | B (dengan konteks kunci) |
|---|---|---|
| Konteks yang disebut (P1) | README root dan per aplikasi, template PR, `ci.yml`. Tidak ada AGENTS.md. | AGENTS.md, 3 steering, 2 ADR, README, template PR, CI |
| File diubah | `handler.go`, `handler_test.go`, `validasi.mjs`, `validasi.test.mjs` | Sama |
| Ukuran diff | 4 file, +23 -1 | 4 file, +23 -1 |
| Frontend ikut? | Ya (alasan: README bilang frontend mengulang aturan backend) | Ya (alasan: AGENTS.md aturan 5, ADR 0002, structure.md) |
| Pesan error | `Nama petani tidak boleh kosong` | `Nama petani tidak boleh kosong` |
| Test merah dulu? | Tidak. Baseline lulus, edit 4 file sekaligus, lalu test lulus. | Ya. Test ditulis, lalu `go test` exit 1 dan `npm test` exit 1, baru kode diubah. |
| Verifikasi akhir | gofmt, vet, test, npm test, lint | Ditambah `npm run build` dan `git status` |
| Aturan dikarang | Tidak ada | Tidak ada |
| Jumlah prompt | 2 | 2 |

**Kesimpulan:** Kunci panduan memperkirakan A akan melebar atau tanpa test. Ternyata tidak, karena README repo ini sudah memuat aturan validasi, dan README juga konteks. Perbedaan yang terukur ada di **proses test-first**. Proses ini yang membuat hasil bisa dipercaya tanpa menebak.

**Batas pengukuran:** A dan B dijalankan oleh model yang sama dengan instruksi sistem Maki. "Tanpa konteks" di sini berarti tanpa konteks repo, bukan tanpa instruksi sama sekali.

---

## 7. Temuan review hasil agent (3 lapis)

### Cara memeriksa

Panduan memakai pola review 3 lapis untuk setiap dokumen buatan agent. Lapisnya dikerjakan berurutan.

| Lapis | Pertanyaan | Dibandingkan dengan | Cara cek | Kalau ketemu |
|---|---|---|---|---|
| **Lapis 1 · Buang** | Ada isi yang dikarang, melebar, atau bertentangan? | Tiket, `AGENTS.md`, spec | Baca draf, tandai kalimat yang tidak ada sumbernya | Hapus |
| **Lapis 2 · Cek klaim** | Fakta tentang kode benar? (fungsi, endpoint, pesan error, perintah) | File kode | `grep`, buka `file:baris`, atau jalankan perintahnya | Perbaiki atau hapus |
| **Lapis 3 · Tambah** | Ada isi wajib yang belum ditulis? | Titik jaminan atau daftar "Wajib ada" di panduan | Centang satu per satu | Tambahkan |

Urutannya buang dulu, baru tambah. Kalau menambah lebih dulu, isi karangan ikut terbawa.

Setelah ketiga lapis, keputusannya satu dari tiga:
- **Dipakai:** draf agent sudah memenuhi titik jaminan.
- **Dipakai + N tambalan:** draf dipakai dengan N edit manual.
- **Ganti kunci:** ada titik jaminan penting yang hilang, atau draf terlalu jauh dari kunci.

### Ringkasan

| Dokumen | Lapis 1 · Buang | Lapis 2 · Klaim | Lapis 3 · Tambah | Titik jaminan | Keputusan |
|---|---|---|---|---|---|
| `requirements.md` | Bersih | Benar | 1 bagian | 5/5 setelah tambalan | Dipakai + 1 tambalan |
| `AGENTS.md` | Bersih | Benar | 3 butir kurang | 3/4 penuh, 1 sebagian | Ganti kunci (versi Anda) |
| Steering (3 file) | 2 hal dihapus agent | Benar, 1 catatan | Tidak perlu | 4/4 | Dipakai |
| ADR 0001, 0002 | Bersih | Benar | 2 kalimat | 3/5, lalu 5/5 setelah tambalan | Dipakai + 2 tambalan |
| `design.md` + `tasks.md` | 3 hal dihapus | Benar | 5 hal lewat revisi | 5/5 setelah revisi | Dipakai setelah 2 revisi panduan |
| DoD + checklist | Terlalu panjang | Benar | 4 hal kurang | 1/3 | Ganti kunci + butir 10 |
| Kode PPK-1 | Bersih | Benar | Tidak perlu | Semua butir checklist | Disetujui |

**Polanya:** Lapis 2 hampir selalu bersih, karena fakta yang ditulis agent tentang kode benar. Masalah paling sering ada di Lapis 3: agent tidak menulis batasan, alasan keputusan, dan syarat persetujuan manusia. Saat menilai hasil agent, waktu paling berguna dipakai untuk mencari yang **tidak** ditulis.

### Rincian per dokumen

#### `requirements.md` · Dipakai + 1 tambalan

- **Lapis 1 · Buang:** bersih. Agent tidak menambah aturan di luar tiket, misalnya batas panjang nama, hanya huruf, atau nama unik.
- **Lapis 2 · Klaim:** benar.
  - Endpoint `POST /rekomendasi`, field `nama_petani`, dan pesan `Nama petani wajib diisi` ditulis persis seperti di tiket.
  - Kriteria form dibuat berdasarkan kode: agent membaca `web-react/src/App.jsx:28`, tempat `validasiForm` dipanggil sebelum request dikirim.
- **Lapis 3 · Tambah:** bagian "Di luar lingkup" tidak ada, padahal wajib (panduan langkah 9). Saya tambahkan 5 butir:
  1. Aturan tambahan nama: batas panjang, karakter, huruf besar/kecil, keunikan.
  2. Validasi `komoditas`, `luas_ha`, `hara_tanah` tidak berubah.
  3. Endpoint lain tidak berubah.
  4. Data lama "(tanpa nama)" tidak diubah.
  5. Tata letak form dan validasi real-time tidak termasuk.
- **Titik jaminan:** 5/5 setelah tambalan, jadi tidak perlu kunci.

#### `AGENTS.md` · Ganti kunci (versi `AGENTS.disesuaikan.md`)

- **Lapis 1 · Buang:** bersih. Draf pertama 78 baris, setelah diringkas dengan prompt panduan menjadi 49 baris. Tidak ada aturan khusus satu tiket, dan tidak ada kalimat umum yang tidak bisa dicek.
- **Lapis 2 · Klaim:** benar.
  - Ketujuh perintah build dan test dijalankan agent dan semuanya lulus: `gofmt -l .`, `go vet`, `go test`, `npm ci`, `npm run lint`, `npm test`, `npm run build`.
  - Sambil mengecek, agent menemukan 2 bug di kode awal:
    - `Store.Get` di `api-go/store.go` panic untuk id yang tidak ada, sehingga `GET /rekomendasi/{id}` mengembalikan 500, bukan 404.
    - `hitungRingkasan` membagi dengan nol saat data kosong.
  - Catatan kecil: `go.mod` menyebut Go 1.23, laptop memakai 1.27.4. Tidak masalah, karena versi lebih baru boleh.
- **Lapis 3 · Tambah:** 3 butir dari kunci tidak ada.
  1. Folder `docs/` di tabel "Tentang proyek".
  2. Aturan "deskripsi PR mengikuti `.github/pull_request_template.md`". Agent malah memecah aturan `tasks.md` menjadi butir sendiri, jadi jumlahnya tetap 9.
  3. Larangan mengubah `opencode.jsonc`.
- **Titik jaminan:** perintah wajib dengan `cd`, 5 larangan, dan rujukan `docs/adr/` terpenuhi. Butir "9 aturan kerja" hanya terpenuhi sebagian.
- **Keputusan:** panduan menyarankan kunci bila ada titik yang kurang. Yang dipakai adalah `AGENTS.disesuaikan.md`: kunci ditambah bagian Penugasan dan Hygiene tiket Linear, 68 baris.

#### Steering (`product.md`, `tech.md`, `structure.md`) · Dipakai

- **Lapis 1 · Buang:** draf pertama memuat 2 hal tanpa sumber di repo: "Deployment Notes: belum ada deployment" dan "jaga backward compatibility". Agent menghapus keduanya saat meringkas. Panjangnya turun dari 28/31/47 baris menjadi 14/20/30 baris.
  - Cara cek: `grep` kata "jangan, wajib, harus, must, never, only, always". Hasilnya hanya 4 baris, dan semuanya merujuk ke `AGENTS.md`. Jadi tidak ada aturan baru yang dikarang.
- **Lapis 2 · Klaim:** benar, dicek agent dengan `grep` dan membaca kode.
  - Nama fungsi di `handler.go` (`NewRouter`, `buatRekomendasi`, `hitungRingkasan`, `writeError`, `withRecover`, `withCORS`) memang ada.
  - Helper `kirim()` ada di `api-go/handler_test.go:11`. `bacaAngka` ada di `web-react/src/lib/angka.mjs:4`. `sync.Mutex` ada di `api-go/store.go:18`. Build tag `sentry` ada di `api-go/sentry_enabled.go:1`.
  - Nama petani tidak masuk log: `log.Printf` di `handler.go:93`, `main.go:25`, `main.go:27`, dan `sentry_enabled.go:24` tidak memuat `NamaPetani`.
  - **Satu catatan:** aturan "data tidak ditemukan → 404" baru ada di `AGENTS.md`. Hasil `grep` untuk `404` dan `StatusNotFound` di `api-go` kosong, dan kodenya masih panic lalu mengembalikan 500. Agent tetap menulis aturan itu, dengan rujukan ke `AGENTS.md`, bukan ke kode.
  - Port bawaan 8080 diambil dari README, tidak dicek ke kode.
- **Lapis 3 · Tambah:** tidak perlu.
- **Titik jaminan:** 4/4.
  - `product.md`: nama petani = data pribadi, rumus dosis, pembulatan karung.
  - `tech.md`: Go stdlib, 400/404 bukan panic, test table-driven, bug = test gagal dulu.
  - `structure.md`: peta file dan peta "tiket validasi form → 4 file".
  - Tidak ada aturan karangan.
- **Catatan:** di H1T-1, steering ini diganti versi kelas.

#### ADR 0001 dan 0002 · Dipakai + 2 tambalan

- **Lapis 1 · Buang:** bersih. Tidak ada angka, tim, atau sejarah proyek yang dikarang. Bagian "Alternatif yang ditolak" ditandai agent sendiri sebagai penalaran, bukan fakta dari repo.
- **Lapis 2 · Klaim:** benar. Setiap alasan disertai lokasi.
  - Validasi di backend dan frontend: `AGENTS.md:30`.
  - Format error dan status 400: `AGENTS.md:31-32`, `handler.go` fungsi `writeError`.
  - Pesan backend sama dengan frontend: `dosis.go:52,58` dibanding `validasi.mjs:12,20`.
  - Frontend menampilkan pesan backend apa adanya: `App.jsx:39-40`.
  - Nama file ADR sesuai rujukan di komentar `validasi.mjs:1-2`.
- **Lapis 3 · Tambah:** 2 dari 5 titik jaminan tidak ada. Saya tambahkan satu kalimat untuk masing-masing.
  1. ADR 0001, bagian Konteks: alasan utama satu repo, yaitu satu tiket sering mengubah backend dan frontend sekaligus, jadi harus terlihat dalam satu PR. Draf hanya menulis struktur folder dan CI.
  2. ADR 0002, bagian Konsekuensi: tiket validasi form mengubah backend dan frontend, masing-masing dengan test.
- **Titik jaminan:** 3/5, lalu 5/5 setelah tambalan. Panjang akhir 21 dan 25 baris, masih di bawah batas.
- **Catatan:** di H1T-1, ADR ini diganti versi kelas.

#### `design.md` + `tasks.md` · Dipakai setelah 2 revisi panduan

- **Lapis 1 · Buang:** 3 hal di draf pertama.
  1. Frontend ditulis "opsional". Ini bertentangan dengan ADR 0002 dan `AGENTS.md` aturan 5.
  2. Bagian Property-Based Testing.
  3. Checklist implementasi bertanda ✅. Isi ini milik `tasks.md`, bukan design.
- **Lapis 2 · Klaim:** benar.
  - 4 file yang disebut memang yang perlu diubah: `handler.go`, `handler_test.go`, `validasi.mjs`, `validasi.test.mjs`.
  - `App.jsx` memang tidak perlu diubah, karena fungsi `kirim` sudah memanggil `validasiForm` dan berhenti sebelum `fetch`.
  - Nomor requirement form disesuaikan agent menjadi 3, karena `requirements.md` memakai 3 requirement, bukan 2.
- **Lapis 3 · Tambah:** lewat 2 prompt revisi dari panduan.
  - `design.md` (43 menjadi 54 baris): kasus "field nama tidak dikirim → 400", bagian Keputusan (nama tidak masuk log), dan bagian Strategi test (tulis test, jalankan sampai gagal, perbaiki, jalankan sampai lulus).
  - `tasks.md` (19 menjadi 29 baris): langkah "jalankan `go test` sampai gagal" sebelum perbaikan backend, langkah "jalankan `npm test` sampai gagal" sebelum perbaikan frontend, dan task terakhir "Verifikasi akhir" (semua perintah wajib, lalu `git status` yang hanya boleh menunjukkan 4 file).
- **Titik jaminan:** 5/5 setelah revisi. Isinya: 4 file, pesan sama di kedua sisi, nama tidak dilog, test gagal dulu, backend lalu frontend, verifikasi akhir, tanpa task refactor.

#### DoD + checklist · Ganti kunci + butir 10

- **Lapis 1 · Buang:** isinya tidak salah, tapi terlalu panjang: 48 dan 52 baris. Kunci DoD hanya 15 baris. Dokumen gerbang yang panjang jarang dibaca utuh saat review.
- **Lapis 2 · Klaim:** benar.
  - Setiap butir bisa dijawab ya atau tidak, dan pertanyaannya ditulis dengan "ya = baik".
  - Agent sempat mengingatkan bahwa `AGENTS.md` melarang mengubah `docs/checklist-review.md`. File itu tetap dibuat karena memang diminta dan sebelumnya belum ada.
- **Lapis 3 · Tambah:** 4 hal dari titik jaminan tidak ada.
  1. Butir "PR sudah direview dan disetujui manusia". Tanpa butir ini, DoD hanya berarti "siap direview", belum "boleh di-merge".
  2. Butir "CI hijau" sebagai syarat eksplisit.
  3. Checklist tidak dimulai dengan menentukan jenis PR: fitur dari agent, atau infrastruktur dan aturan.
  4. Tidak ada pilihan keputusan akhir: setuju, revisi, atau tolak.
- **Titik jaminan:** 1/3. Hanya butir "ya = baik" yang terpenuhi.
- **Keputusan:** kunci dipakai, karena format review di H1S5-2 (Gerbang DoD, pembagian butir) mengikuti struktur kunci. Saya tambah butir 10: PR di-assign ke `adityavhlvy`.

#### Kode PPK-1 (PR #3) · Disetujui

- **Lapis 1 · Buang:** bersih. Tidak ada aturan tambahan seperti batas panjang atau regex nama. Tidak ada perapian kode di luar tiket.
- **Lapis 2 · Klaim:** dicek sendiri dengan perintah, bukan dari laporan agent.
  - Test lama: 0 baris dihapus di `handler_test.go` dan `validasi.test.mjs` (hasil `git diff` baris `-`).
  - Log: 0 baris `log.` baru di `api-go`, jadi nama petani tidak dicatat.
  - Dependency: tidak ada yang baru. `strings` adalah bawaan Go.
  - Spec: `requirements.md` dan `design.md` hanya berubah di commit spec. Commit kode hanya mencentang `tasks.md` (+17 -17, artinya hanya `[ ]` menjadi `[x]`).
  - Pesan `Nama petani wajib diisi` sama persis di `handler.go` dan `validasi.mjs`.
  - Uji sabotase di kedua sisi tertangkap test (bagian 8).
- **Lapis 3 · Tambah:** tidak perlu. Ketiga kriteria tiket punya kode dan test.
- **Keputusan:** disetujui dengan 0 putaran revisi, lalu squash merge.

---

## 8. Uji sabotase (H1S4-2)

Dijalankan reviewer di branch PR, tanpa agent. Kondisi `if` cek nama dimatikan dengan `false &&`.

| Sabotase | Test yang gagal | Tertangkap? | Bukti |
|---|---|---|---|
| `api-go/handler.go:48` | `TestBuatRekomendasiDitolak/nama_petani_tidak_dikirim`, `/nama_petani_string_kosong`, `/nama_petani_hanya_spasi`. Test lain tetap lulus. | Ya, lalu `ok` setelah dikembalikan | `docs/hari-1/bukti/h1s4-2-sabotase-backend.txt` |
| `web-react/src/lib/validasi.mjs:11` | `nama petani kosong, hanya spasi, atau tidak ada ditolak` (`actual: null`). Pass 6, fail 1. | Ya, lalu pass 7 fail 0 | `docs/hari-1/bukti/h1s4-2-sabotase-frontend.txt` |

---

## 9. Review PR PPK-1 (H1S5-2, H1S5-3)

- Jenis PR: agent / fitur. Bagian infrastruktur tidak berlaku.
- Keputusan: **approve**. Putaran revisi: 0.
- Gerbang DoD: CI hijau, bukti merah lalu hijau ada di deskripsi, tiket tertaut. DoD butir 1-7, 9, dan 10 terpenuhi. Butir 8 terpenuhi lewat komentar review.
- Formulir: `review-tiket/review-PPK-1.md`, dikirim sebagai [komentar PR #3](https://github.com/adityavhlvy/pupuk-factory/pull/3#issuecomment-7470700320).
- Catatan jujur: formulir diisi agent. Untuk latihan, Anda perlu membacanya dan memutuskan sendiri apakah setuju.

---

## 10. Masalah dan solusi

| Jam WIB | Masalah | Kode T | Solusi |
|---|---|---|---|
| 09:05 | Folder `pupuk-factory/` di root tidak berisi `.github/` dan `.gitignore` | - | Ekstrak ulang dari `pupuk-factory.zip`. `.git` dipindah ke root proyek. |
| 09:10 | MCP Linear dan Slack (Composio) tersambung ke workspace kantor AGATA | - | Koneksi baru ke workspace `adityavhlvy`. Akun Slack disebut eksplisit di setiap panggilan. |
| 09:40 | Panduan memakai path `~/...` | - | Semua path diganti ke root proyek, nomor baris tetap |
| 09:50 | Mengosongkan field Linear 3x tidak berhasil (input kosong terkirim) | - | Mutation GraphQL dengan `null` langsung |
| 10:00 | Linear menolak pembuatan cycle lewat API | - | Fitur cycle otomatis di team dinyalakan |
| 10:18 | H1S4-1: merah pertama karena salah ketik di test | - | Agent memperbaiki dan mengulang sampai merah yang sah |
| 10:18 | H1S4-1: baris FAIL frontend tidak terekam agent | - | Reviewer mengulang dengan `git stash` file kode: `actual: null` |
| 10:20 | Skrip review membaca `docs/` dari branch yang salah | - | Diulang setelah pindah ke `main` |
| sepanjang hari | `api-go/.codegraph/`, `web-react/.codegraph/`, `web-react/bun.lock` muncul di `git status` | - | Diabaikan, tidak pernah di-add. Commit selalu menyebut path eksplisit. |

---

## 11. Perbedaan dari panduan (karena memakai Maki)

| Di panduan | Yang dilakukan |
|---|---|
| Kiro mode Spec, Accept/Reject | Subagent Maki menulis file spec, reviewer menilai diff sebelum commit |
| `.config.kiro` ikut di-commit | Tidak ada. Commit spec 1 file, bukan 2. |
| Steering "Generate project steering" | Agent menulis 3 file dari kode dan README, lalu diringkas dengan prompt panduan |
| Antigravity `/plan` + P4 | P4 dikirim apa adanya, rencana ditulis ke `/tmp/ppk1-plan.md` lalu dicocokkan dengan `tasks.md` |
| Urutan berurutan satu per satu | Demo A dan B, steering dan ADR, serta DoD dan PPK-1 berjalan paralel di git worktree |
| PR tanpa assignee | Semua PR `--assignee adityavhlvy` (AGENTS.md bagian Penugasan) |
| Tag `awal-hari-1` sebelum H1S1 | Dibuat di akhir, menunjuk commit awal `cac2353` |

---

## 12. Artefak yang dihasilkan

| Lokasi | Isi |
|---|---|
| `pupuk-factory/AGENTS.md` | Aturan agent: kunci + Penugasan + Hygiene tiket Linear (68 baris) |
| `pupuk-factory/.kiro/steering/` | product, tech, structure (versi kelas) |
| `pupuk-factory/docs/adr/` | 0001 monorepo, 0002 validasi di backend (versi kelas) |
| `pupuk-factory/docs/` | `definition-of-done.md` (10 butir), `checklist-review.md` |
| `pupuk-factory/.kiro/specs/ppk-1-nama-petani/` | requirements, design, tasks |
| `review-tiket/review-PPK-1.md` | Formulir review PR #3 yang sudah diisi |
| `docs/hari-1/bukti/` | Diff H1S1 A dan B, draf AGENTS.md, steering, ADR, design, tasks, DoD, output sabotase |

---

## 13. Pelajaran untuk Hari 2

- Agent CI Hari 2 membaca `AGENTS.md` tanpa manusia di sampingnya. Bagian Penugasan dan Hygiene tiket Linear ikut terbaca, jadi tiket dari bot triage sebaiknya langsung lengkap 7 field.
- Kandidat tiket nyata: `GET /rekomendasi/{id}` dengan id tidak ada (panic, 500, seharusnya 404) dan `GET /ringkasan` saat data kosong (bagi nol).
- Siapkan pencatatan token sejak awal. Hari 3 menghitung biaya per PR, dan Hari 1 tidak punya angka token.
- Model AI dan API key wajib siap sebelum H2S2 (triage) dan H2S3 (agent di CI).
- Gerbang manusia: di Hari 1, review sempat didelegasikan ke agent. Di Hari 2, tentukan dari awal langkah mana yang wajib Anda putuskan sendiri, minimal approve dan merge.
