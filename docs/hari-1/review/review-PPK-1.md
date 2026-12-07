# Review PR #3 · PPK-1 Nama petani wajib diisi

Reviewer: Aditya Vahlevy Nugraha (adityavhlvy) · formulir `docs/checklist-review.md` v1

## Jenis PR (tentukan dulu)
- **[dipilih] PR agent / fitur**: dibuat agent atau mengerjakan tiket aplikasi. Perubahan di file terlarang (`.github/`, `AGENTS.md`, `opencode.jsonc`, `.kiro/steering/`, `docs/checklist-review.md`) = **di luar scope** (agent dilarang mengubahnya).
- **PR infrastruktur / aturan**: dibuat manusia untuk CI, workflow, konfigurasi agent, atau file aturan (mis. PR DoD + checklist ini). Perubahan di file terlarang **memang tujuannya**; pakai butir "Khusus PR infrastruktur" di bawah bila menyentuh `.github/` atau konfigurasi agent.

## Kesesuaian
- [x] Apakah perubahan **sesuai tiket dan spec**, tidak lebih dan tidak kurang (tanpa aturan validasi atau fitur tambahan)?
- [x] Apakah branch bernama `<ID-TIKET>-<deskripsi-singkat>` dan PR hanya mengerjakan satu tiket?
- [x] Apakah deskripsi PR mengisi **semua bagian** template (Tiket, Apa yang berubah, Kenapa, Cara menguji, Dibuat oleh)?
- [x] Apakah semua file yang berubah **masih di dalam scope** tiket (tidak merapikan kode lain; untuk PR agent/fitur: file terlarang tidak berubah)?
- [x] Apakah **tidak ada dependency baru** yang tidak disebut di tiket (mis. `api-go` tetap stdlib saja)?

## Khusus PR infrastruktur
*Tidak berlaku* (PR agent/fitur, tidak menyentuh `.github/` atau konfigurasi agent).

## Test
- [x] Apakah test **menguji perilaku** (status + isi jawaban), bukan sekadar menjalankan kode, untuk kasus berhasil **dan** ditolak?
- [x] Apakah ada **kasus batas** dari kriteria tiket (mis. kosong, hanya spasi, nilai di luar batas)?
- [x] Apakah test lama **tidak diubah atau dihapus** supaya lulus?
- [x] (Uji sabotase, di branch PR) Kalau cek utama dihapus sementara, apakah test yang relevan **gagal**, lalu lulus lagi setelah dikembalikan? (bukti dari reviewer, bukan laporan agent; perintah wajib lain cukup dibuktikan CI di Gerbang DoD)

## Keamanan & data
- [x] Apakah kode, log, test, dan deskripsi PR **bebas** dari secret, token, dan data pribadi (nama petani tidak ditulis ke log)?
- [x] Apakah input pengguna divalidasi di **backend** (`api-go`), tidak hanya di frontend?
- [x] Apakah input tidak valid ditangani **tanpa panic**?

## Kualitas
- [x] Apakah pesan error berbahasa Indonesia, format `{"error": "pesan"}`, dengan status tepat (400 input salah, 404 data tidak ada)?
- [x] Apakah kode mengikuti konvensi `AGENTS.md` (Go: `gofmt`, test table-driven dengan nama kasus bahasa Indonesia · React: logika di `src/lib/*.mjs`, `App.jsx` tipis)?
- [x] Apakah tidak ada logika ganda yang tidak perlu, dan komentar/kode lama di luar perubahan tidak dihapus?

## Gerbang DoD (centang terakhir)
- [x] CI di PR hijau (`gh pr checks <branch>` semua lulus = perintah wajib `AGENTS.md` lulus di mesin netral)?
- [x] Bukti test gagal dulu lalu lulus ada di deskripsi PR (atau Anda saksikan sendiri)?
- [x] Tiket tertaut (ID di nama branch atau judul PR; Linear menunjukkan PR)?
- **Ringkasan DoD** (`docs/definition-of-done.md` butir 1–9): butir 1-7, 9, 10 terpenuhi; butir 8 terpenuhi oleh komentar review ini · butir 8 (di-approve manusia) terpenuhi hanya bila keputusan di bawah = approve → baru **boleh di-merge**.

## Catatan untuk metrik
- Hasil: ☒ approve ☐ revisi (catat sebagai **rework**) ☐ tolak
- Alasan utama revisi/tolak: tidak ada
- Untuk setiap jawaban "tidak": **lokasi** (`file:baris`) + **perbaikan yang diminta** (instruksi spesifik, bisa langsung diberikan ke agent):
  Tidak ada jawaban "tidak".

## Bukti yang dicek reviewer
- Diff: 4 file kode + 3 file spec, tidak ada file terlarang, tidak ada dependency baru (`strings` = stdlib).
- Test lama: 0 baris dihapus di `handler_test.go` dan `validasi.test.mjs`.
- Log: 0 baris `log.` baru di `api-go`; nama petani tidak dilog.
- Spec: `requirements.md` dan `design.md` hanya berubah di commit spec; commit kode hanya mencentang `tasks.md` (+17 -17).
- Sabotase backend (`false &&` di `handler.go:48`): 3 kasus `TestBuatRekomendasiDitolak/nama_petani_*` gagal, lalu `ok` setelah dikembalikan.
- Sabotase frontend (`false &&` di `validasi.mjs:11`): 1 test gagal (`actual: null`), lalu pass 7 fail 0.
- CI PR: `go`, `web`, `sast-go` lulus. Linear PPK-1: In Progress, PR #3 tertaut.
