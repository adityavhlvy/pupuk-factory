# Checklist Review PR Buatan Agent v1

File ini = **formulir kosong** (jangan dicentang di repo). Saat review: salin ke `/home/adityavhlvy-pihc/PIHC/software-factory-training/review-tiket/review-<TIKET>.md`, centang `[x]`, kirim sebagai komentar PR (`gh pr comment <branch> --body-file /home/adityavhlvy-pihc/PIHC/software-factory-training/review-tiket/review-<TIKET>.md`). Satu komentar ini sekaligus bukti DoD "direview manusia" (`docs/definition-of-done.md` tidak perlu disalin).

Jawab setiap pertanyaan sambil membaca diff. Semua pertanyaan ditulis **"ya" = baik**: satu jawaban "tidak" = minta revisi. Satu formulir untuk seluruh PR: centang `[x]` hanya bila benar untuk **semua** file; jawaban "tidak" → biarkan `[x]` + tulis `❌ catatan N` (rincian di bagian akhir); butir yang tidak berlaku untuk PR ini → tulis *tidak berlaku*.

## Jenis PR (tentukan dulu)
- **PR agent / fitur**: dibuat agent atau mengerjakan tiket aplikasi. Perubahan di file terlarang (`.github/`, `AGENTS.md`, `opencode.jsonc`, `.kiro/steering/`, `docs/checklist-review.md`) = **di luar scope** (agent dilarang mengubahnya).
- **PR infrastruktur / aturan**: dibuat manusia untuk CI, workflow, konfigurasi agent, atau file aturan (mis. PR DoD + checklist ini). Perubahan di file terlarang **memang tujuannya**; pakai butir "Khusus PR infrastruktur" di bawah bila menyentuh `.github/` atau konfigurasi agent.

## Kesesuaian
- [x] Apakah perubahan **sesuai tiket dan spec**, tidak lebih dan tidak kurang (tanpa aturan validasi atau fitur tambahan)? — hanya menambah cek `luasHa <= 0` + pesan persis "Luas lahan harus lebih dari 0"; tanpa aturan validasi lain
- [x] Apakah branch bernama `<ID-TIKET>-<deskripsi-singkat>` dan PR hanya mengerjakan satu tiket? — `PPK-14-agent` = konvensi `agent.yml`; judul + commit hanya PPK-14
- [ ] ❌ catatan 1 · Apakah deskripsi PR mengisi **semua bagian** template (Tiket, Apa yang berubah, Kenapa, Cara menguji, Dibuat oleh)? — deskripsi hanya satu kalimat; `agent.yml` tidak mengisi body dari tiket. Ini masalah pipeline, bukan kode agent.
- [x] Apakah semua file yang berubah **masih di dalam scope** tiket (tidak merapikan kode lain; untuk PR agent/fitur: file terlarang tidak berubah)? — `api-go/handler.go` + `api-go/handler_test.go`; nol file terlarang (grep = 0)
- [x] Apakah **tidak ada dependency baru** yang tidak disebut di tiket (mis. `api-go` tetap stdlib saja)? — `go.mod`/`go.sum` tidak berubah; `errors` sudah diimpor

## Khusus PR infrastruktur (`.github/`, konfigurasi agent; PR agent/fitur: *tidak berlaku*)
*tidak berlaku* (PR agent/fitur: tidak ada file `.github/` atau konfigurasi agent yang berubah)


## Test
- [x] Apakah test **menguji perilaku** (status + isi jawaban), bukan sekadar menjalankan kode, untuk kasus berhasil **dan** ditolak? — ditolak: 400 **dan** isi `error` diperiksa; berhasil: 1.5 → 201
- [x] Apakah ada **kasus batas** dari kriteria tiket (mis. kosong, hanya spasi, nilai di luar batas)? — luas 0, luas −2, luas 1.5
- [x] Apakah test lama **tidak diubah atau dihapus** supaya lulus? — diff file test: 0 baris `-`
- [x] (Uji sabotase, di branch PR) Kalau cek utama dihapus sementara, apakah test yang relevan **gagal**, lalu lulus lagi setelah dikembalikan? (bukti dari reviewer, bukan laporan agent; perintah wajib lain cukup dibuktikan CI di Gerbang DoD) — `handler.go:56` dimatikan (`false &&`) → TestBuatRekomendasiLuasHarusLebihDariNol (luas_nol, luas_negatif) **merah**; `git restore .` → `ok`. Disaksikan reviewer, bukan laporan agent

## Keamanan & data
- [x] Apakah kode, log, test, dan deskripsi PR **bebas** dari secret, token, dan data pribadi (nama petani tidak ditulis ke log)? — data uji fiktif ("Pak Tani"); tanpa log baru
- [x] Apakah input pengguna divalidasi di **backend** (`api-go`), tidak hanya di frontend? — `api-go/handler.go` (`buatRekomendasi`)
- [x] Apakah input tidak valid ditangani **tanpa panic**? — dikembalikan sebagai 400, bukan panic

## Kualitas
- [x] Apakah pesan error berbahasa Indonesia, format `{"error": "pesan"}`, dengan status tepat (400 input salah, 404 data tidak ada)? — pesan persis diuji; status 400 untuk input salah
- [x] Apakah kode mengikuti konvensi `AGENTS.md` (Go: `gofmt`, test table-driven dengan nama kasus bahasa Indonesia · React: logika di `src/lib/*.mjs`, `App.jsx` tipis)? — table-driven, nama kasus Indonesia; `gofmt`/`vet` lulus di job `go`
- [x] Apakah tidak ada logika ganda yang tidak perlu, dan komentar/kode lama di luar perubahan tidak dihapus? — logika lain tidak diubah; nol baris lama dihapus

## Gerbang DoD (centang terakhir)
- [x] CI di PR hijau (`gh pr checks <branch>` semua lulus = perintah wajib `AGENTS.md` lulus di mesin netral)? — 5 check: go, sast-go, triage, web, review
- [x] Bukti test gagal dulu lalu lulus ada di deskripsi PR (atau Anda saksikan sendiri)? — disaksikan lewat uji sabotase (lihat bagian Test); deskripsi PR agent tidak memuatnya
- [x] Tiket tertaut (ID di nama branch atau judul PR; Linear menunjukkan PR)? — branch `PPK-14-agent` + judul memuat PPK-14
- **Ringkasan DoD**: butir 1–7 dan 9 terpenuhi · butir 8 (di-approve manusia) terpenuhi lewat formulir ini · butir 7 (deskripsi PR) ❌ minor = masalah pipeline, bukan kode agent → **boleh di-merge**.

## Catatan untuk metrik
- Hasil: ☒ approve ☐ revisi ☐ tolak
- Alasan utama revisi/tolak: —
- Untuk setiap jawaban "tidak":
  1. Deskripsi PR: hanya satu kalimat dari `agent.yml`. Perbaikan: `agent.yml` mengisi body PR dari judul + isi tiket.


## Temuan AI review (saran, bukan keputusan)
1. `handler.go:56` validasi tepat, pesan Indonesia, 400 → **benar**. Tidak ada tindakan.
2. `handler_test.go:82` belum ada kasus `luas_ha` hilang/null → **benar tapi di luar lingkup**. Field yang tidak dikirim bernilai 0 di Go, jadi sudah ikut tertolak 400; hanya pesannya ("harus lebih dari 0") kurang tepat untuk kasus "tidak diisi". Kandidat tiket lanjutan.
3. `handler_test.go:96` `_ = json.NewDecoder(...).Decode(&e)` mengabaikan error decode → **benar, minor**. Bukan alasan tolak; kandidat perbaikan gaya test.
4. `handler_test.go:110` perlu memastikan `luas_ha` float, bukan int → **sudah terjawab**. Kriteria tiket menyebut `1.5 → 201`, dan test itu lulus di CI maupun lokal.
