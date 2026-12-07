# Log Hari 1 · From Copilot to Software Factory

Senin, 7 Desember 2026 · Repo [adityavhlvy/pupuk-factory](https://github.com/adityavhlvy/pupuk-factory) · Linear team Pupuk Factory (`PPK`) · Agent: Maki

> **File ini versi ringkas bergambar.** Bukti, angka mentah, dan rincian setiap langkah ada di **`log-hari-1-detail.md`**. Rujukannya ditulis seperti ini: *(detail §7)*.
>
> Diagram ditulis dengan Mermaid. Diagram tampil sebagai gambar di GitHub, di Linear, dan di editor yang punya preview Mermaid (di VS Code perlu ekstensi *Markdown Preview Mermaid Support*). Rahasia (token, key, DSN) tidak ditulis di sini, tempatnya `catatan-akun.md`.

## 0. Halaman depan: apa yang sekarang Anda punya

Bagian ini untuk Anda yang tidak ikut menjalankan langkah teknisnya. Isinya hasil nyata, bukan ringkasan.

### 0.1 Bukti nyata: aplikasi sebelum dan sesudah

Dijalankan langsung, output disalin apa adanya.

**Sebelum PPK-1** (commit `cac2353`), kirim data tanpa nama petani:

```text
HTTP 201  {"id":1,"nama_petani":"","komoditas":"padi","luas_ha":1.5,
           "hara_tanah":{"n":"rendah","p":"sedang","k":"tinggi"},
           "dosis":{"urea_kg":469,"sp36_kg":150,"kcl_kg":84},
           "karung":{"urea":10,"sp36":3,"kcl":2}}
```

Data diterima, `nama_petani` kosong, dan rekomendasi tetap dibuat.

**Sesudah PPK-1** (branch `main`), kirim data yang sama:

```text
HTTP 400  {"error":"Nama petani wajib diisi"}
```

Ditolak dengan pesan yang diminta tiket.

**Form web**, memvalidasi form dengan nama kosong:

```text
sebelum  -> null                        (lolos, langsung dikirim ke API)
sesudah  -> "Nama petani wajib diisi"   (ditolak sebelum dikirim)
```

Perubahan inilah yang dibawa pulang: bukan penjelasan, tapi aplikasi yang perilakunya berbeda.

### 0.2 Tiga hal yang Anda bawa pulang

Outline pelatihan menjanjikan tiga hasil. Ini wujudnya.

| Yang dijanjikan | Wujudnya | Lokasi | Cara memakainya |
|---|---|---|---|
| Pekerjaan nyata pertama hasil agent | Perubahan 4 file (API + form + 2 test) yang sudah digabung ke `main`, tiket PPK-1 Done | PR [#3](https://github.com/adityavhlvy/pupuk-factory/pull/3), commit `038e0a3` | Tunjukkan diff PR #3 sebagai contoh pekerjaan agent yang lolos review |
| Aturan main repo | `AGENTS.md` 68 baris: perintah test wajib, 9 aturan kerja, 6 larangan, konvensi, plus Penugasan dan Hygiene tiket | `pupuk-factory/AGENTS.md` | Salin ke repo tim, ganti bagian Penugasan dengan struktur tim Anda |
| Checklist review untuk tim | Definition of Done 10 butir + checklist review 5 kelompok dengan keputusan setuju/revisi/tolak | `pupuk-factory/docs/` | Bawa ke rapat tim sebagai usulan standar review PR buatan AI |

Tambahan untuk tim: 2 ADR (satu repo, validasi di backend), 3 file steering, dan 1 spec lengkap (requirements, design, tasks) sebagai contoh cara menulis tiket untuk agent.

### 0.3 Slide untuk dibagikan

`slide-hari-1.pptx` berisi 10 halaman untuk disampaikan ke teman atau tim. Setiap halaman punya catatan pembicara berisi konteks, angka pendukung, dan kalimat yang bisa diucapkan:

| Slide | Ide di halaman itu |
|---|---|
| 1 | Judul: satu tiket, sampai merge |
| 2 | Agent menulis kode dengan cepat. Pertanyaannya bukan kecepatan. |
| 3 | Konteks mengubah cara agent bekerja, belum tentu isi kodenya |
| 4 | Tanpa teks tiket, agent cuma menebak |
| 5 | 6 dari 7 dokumen buatan agent perlu ditambah |
| 6 | Laporan agent bukan bukti |
| 7 | Bukti yang saya pegang: 2 dari 2 sabotase tertangkap |
| 8 | Tiga hal untuk dipakai besok |
| 9 | Lampiran: tautan repo, PR #3, log, dan tiket untuk ditelusuri sendiri |
| 10 | Besok, agent bekerja tanpa manusia di sampingnya |

Gaya: satu ide per halaman, teks sedikit, angka atau kalimat pendek yang besar, dan latar gelap terang bergantian.

Pratinjau PNG tiap slide ada di `slide-hari-1-previews/`.

### 0.4 Keputusan yang masih menunggu Anda

| Keputusan | Pilihan | Saran | Kenapa |
|---|---|---|---|
| Setujui review PR #3? | setuju / revisi / tolak | **setuju** | Ketujuh butir checklist terpenuhi, CI hijau, sabotase tertangkap di dua sisi |
| Pakai bagian Penugasan & Hygiene di `AGENTS.md` tim? | ya / tidak | **ya, setelah disesuaikan** | Isinya generik. Ganti nama orang dan workspace dengan milik tim Anda |
| Terapkan butir 10 DoD (PR wajib punya assignee)? | ya / tidak | **ya** | Murah, dan mencegah PR tanpa penanggung jawab |
| Isi 7 field tiket Linear secara manual atau biarkan bot? | manual / bot | **coba bot dulu di Hari 2** | Aturannya sudah tertulis di `AGENTS.md`. Kalau bot tidak mengisi, itu temuan yang layak dilaporkan |

### 0.5 Yang tidak tersimpan, dan kenapa

Tiga langkah panduan meminta bukti yang tidak sempat diarsipkan. Ini dicatat supaya tidak dianggap ada.

| Langkah | Yang diminta | Kondisi |
|---|---|---|
| H1S4-1 | Implementation Plan dari agent, dicocokkan dengan `tasks.md` sebelum agent mulai | **Untuk PPK-1 tidak tersimpan** (di `/tmp`, terhapus). **Sudah diulang untuk PPK-2**, rencananya diarsipkan di `bukti/h1s4-1-latihan-ppk2/`. |
| H1S2-2 | Empat jawaban review untuk diri sendiri (tertangkap, dikarang, melebar, dipagari) | **Sudah dicatat**, ditulis belakangan dari hasil penilaian. Ada di bagian 4.4. |
| H1S5-2 | Formulir review dicentang per aspek | **Ada di laptop, sekarang ikut repo.** File: `review/review-PPK-1.md`. |

Hasil latihan ulang PPK-2 (di luar repo, hanya untuk mengarsipkan contoh): rencana 66 baris ditulis sebelum kode, test ditulis lebih dulu, merah dengan `undefined: KomoditasInfo`, lalu kode, lalu hijau. Isinya: `bukti/h1s4-1-latihan-ppk2/ppk2-plan.md`, `ppk2-test-merah.txt`, dan `ppk2-test-hijau.txt`. Rencana itu menyebut urutan kerja, 3 file yang akan diubah, daftar di luar lingkup, dan cara verifikasi akhir.

Bukti tidak langsung untuk PPK-1: `api-go/handler_test.go` dan `web-react/src/lib/validasi.test.mjs` berisi test yang ditambahkan lebih dulu, kegagalan pertama tercatat `status = 201, ingin 400`, lalu lulus setelah kode diperbaiki. Rinciannya di Lampiran H.


---

## Peta baca

| Waktu | Bagian | Isinya |
|---|---|---|
| 1 menit | [0. Halaman depan](#0-halaman-depan-apa-yang-sekarang-anda-punya) | Bukti nyata, hasil yang dibawa pulang, keputusan |
| 5 menit | [`slide-hari-1.pptx`](slide-hari-1.pptx) | Slide 9 halaman untuk dibagikan ke teman atau tim |
| 1 menit | [0.5 Yang tidak tersimpan](#05-yang-tidak-tersimpan-dan-kenapa) | Bukti yang belum diarsipkan |
| 1 menit | [1. Hari 1 dalam satu gambar](#1-hari-1-dalam-satu-gambar) | Alur, hasil, dan kalimat untuk menjelaskan |
| 3 menit | [2. Latar dan ide utama](#2-latar-dan-ide-utama) | Kenapa Hari 1 dikerjakan dengan cara ini |
| 5 menit | [3. Alur kerja 8 langkah](#3-alur-kerja-8-langkah) | Apa yang dikerjakan, kenapa, hasilnya |
| 3 menit | [4. Hasil dan benchmark](#4-hasil-dan-benchmark) | Angka dan artinya |
| 2 menit | [5. Lima pelajaran](#5-lima-pelajaran) | Yang paling penting dibawa pulang |
| 3 menit | [6. Di luar materi](#6-yang-anda-tambahkan-di-luar-materi) | Perbaikan dan tambahan Anda sendiri |
| 1 menit | [7. Belum selesai](#7-yang-masih-harus-anda-lakukan) | Pekerjaan sisa |
| sesuai perlu | [8. Tanya jawab](#8-tanya-jawab) | Jawaban untuk pertanyaan yang mungkin muncul |
| sesuai perlu | [9. Menuju Hari 2](#9-menuju-hari-2) | Apa yang berubah besok |
| sesuai perlu | [10. Kamus kilat](#10-kamus-kilat) | Arti istilah |

---

## 1. Hari 1 dalam satu gambar

```mermaid
flowchart LR
    T["Tiket PPK-1<br/>nama petani boleh kosong"] --> S["Spec<br/>apa yang diminta<br/>dan yang tidak"]
    S --> K["Aturan tim<br/>AGENTS.md"]
    K --> R["Rencana kerja<br/>test dulu"]
    R --> C["Agent menulis<br/>kode + test"]
    C --> B["Bukti<br/>test gagal dulu,<br/>sabotase, CI"]
    B --> M{"Review<br/>manusia"}
    M -->|setuju| G["Merge ke main"]
    G --> D["Tiket Done<br/>otomatis"]
```

| | Ringkasnya |
|---|---|
| **Apa** | Satu AI agent mengerjakan tiket nyata, dari tiket sampai kodenya masuk `main` |
| **Kenapa** | Mengukur kapan hasil agent bisa dipercaya, sebelum di Hari 2 agent bekerja sendiri di server tanpa manusia |
| **Hasil** | 4 tiket Done, 7 PR digabung, CI lulus 15 kali dan tidak pernah gagal |
| **Temuan utama** | Fakta yang ditulis agent tentang kode benar. Yang sering tidak ditulis: batasan, alasan, dan kapan manusia harus menyetujui |

**Kalimat untuk menjelaskan dalam 1 menit**

> Hari pertama kami melatih satu AI agent mengerjakan tiket sungguhan, dari tiket sampai kodenya masuk ke `main`, sambil mengukur kapan hasilnya bisa dipercaya. Tiketnya sederhana: aplikasi pupuk menerima data tanpa nama petani, padahal seharusnya ditolak.
>
> Pertama kami tulis apa yang diminta dan apa yang tidak boleh dikerjakan. Lalu kami tulis aturan tim di file yang selalu dibaca agent. Agent menulis test, membuktikan test itu gagal, baru memperbaiki kode. Kami sengaja merusak kodenya, dan test menangkapnya. PR direview dengan checklist, digabung, dan tiket di Linear selesai otomatis.
>
> Temuan terpenting: fakta yang ditulis agent hampir selalu benar, tapi agent sering lupa menulis batasan dan syarat persetujuan manusia. Bagian itu yang harus dijaga manusia.

---

## 2. Latar dan ide utama

### 2.1 Copilot dan agent

| | Copilot | Agent |
|---|---|---|
| Cara kerja | Mengusulkan baris kode | Membaca file, menjalankan perintah, mengubah kode sendiri |
| Yang memutuskan | Anda, setiap baris | Agent, kecuali dibatasi |
| Pertanyaan utama | Bagaimana menyuruh AI? | **Kapan hasil AI bisa dipercaya?** |

Hari 1 menjawab pertanyaan kanan bawah dengan satu agent di laptop dan satu tiket nyata.

### 2.2 Aplikasi dan tiketnya

```mermaid
flowchart LR
    P["Petani mengisi<br/>nama, tanaman,<br/>luas, kondisi tanah"] --> W["Form web<br/>React"]
    W --> A["API<br/>Go"]
    A --> H["Hasil dosis<br/>Urea, SP-36, KCl<br/>dalam kg dan karung"]
```

Aplikasinya `pupuk-factory`, dengan angka dosis fiktif. **Tiket PPK-1** meminta nama petani wajib diisi:

| Yang dikirim | Sebelum | Sesudah |
|---|---|---|
| Tanpa field `nama_petani` | 201 diterima | **400** `Nama petani wajib diisi` |
| `nama_petani: ""` | 201 diterima | **400** `Nama petani wajib diisi` |
| `nama_petani: "   "` (spasi saja) | 201 diterima | **400** `Nama petani wajib diisi` |
| `nama_petani: "Pak Tani"` | 201 diterima | 201 diterima (tidak berubah) |
| Form web dengan nama kosong | Terkirim | Ditolak sebelum dikirim, pesannya sama |

Tiketnya sengaja kecil. Yang dilatih adalah cara membuat agent mengerjakannya dengan benar dan cara membuktikannya, bukan kerumitan kode.

### 2.3 Ide utama: 4 pengaman

Agent bisa salah dengan 4 cara. Hari 1 memasang satu pengaman untuk setiap cara itu.

```mermaid
flowchart LR
    R1["Salah paham<br/>permintaan"] --> P1["1. Spec"]
    R2["Tidak tahu<br/>aturan tim"] --> P2["2. Konteks repo"]
    R3["Test tidak<br/>menguji apa pun"] --> P3["3. Bukti test"]
    R4["Kode masuk tanpa<br/>penanggung jawab"] --> P4["4. Keputusan manusia"]
```

| Pengaman | Wujudnya di repo | Dibuat di langkah |
|---|---|---|
| 1. Spec | `requirements.md`, `design.md`, `tasks.md` | 3 dan 5 |
| 2. Konteks repo | `AGENTS.md`, steering, ADR | 4 |
| 3. Bukti test | Test gagal dulu, uji sabotase, CI | 6 |
| 4. Keputusan manusia | Definition of Done, checklist, review, merge | 7 |

**Kenapa semuanya ditulis sebagai file:** di Hari 2, agent bekerja sendiri di server. Yang diketahuinya hanya yang tertulis di repo.

```mermaid
flowchart LR
    F["File di repo<br/>AGENTS.md, steering,<br/>ADR, DoD, checklist"]
    F --> M1["Maki di laptop<br/>Hari 1"]
    F --> M2["Agent CI di server<br/>Hari 2"]
    F --> M3["AI review di setiap PR<br/>Hari 2"]
    F --> M4["Reviewer manusia<br/>setiap hari"]
```

### 2.4 Posisi Hari 1 di pabrik software

Pelatihan ini membangun alur 8 tahap. Hari 1 mengerjakan tahap 2 sampai 7 secara manual dengan satu agent. Hari 2 menyambungkan semuanya supaya berjalan otomatis.

```mermaid
flowchart LR
    S1["1 Laporan<br/>masuk"] --> S2["2 Tiket<br/>tersusun"] --> S3["3 Kebutuhan<br/>jelas"] --> S4["4 Kode<br/>ditulis"] --> S5["5 Diuji"] --> S6["6 Di-review"] --> S7["7 Digabung"] --> S8["8 Dipantau"]
    classDef hari1 fill:#d9f2e6,stroke:#2e8b57,color:#000
    classDef nanti fill:#eeeeee,stroke:#999999,color:#555
    class S2,S3,S4,S5,S6,S7 hari1
    class S1,S8 nanti
```

Hijau = dikerjakan hari ini. Abu-abu = mulai Hari 2.

---

## 3. Alur kerja 8 langkah

```mermaid
flowchart TD
    L1["1 Menyiapkan alat<br/>H1-0"] --> L2["2 Membuktikan aturan tim berpengaruh<br/>H1S1"]
    L2 --> L3["3 Menulis permintaan dengan jelas<br/>H1S2"]
    L3 --> L4["4 Menulis aturan tim<br/>H1S3-1 sampai H1S3-5"]
    L4 --> L5["5 Melengkapi rencana kerja<br/>H1S3-6"]
    L5 --> L6["6 Agent menulis kode, kita uji<br/>H1S4"]
    L6 --> L7["7 Manusia memutuskan<br/>H1S5-1 sampai H1S5-3"]
    L7 --> L8["8 Menutup hari<br/>H1S5-4, H1T"]
```

> **Catatan jujur:** semua langkah dijalankan Maki atas nama Anda dalam sekitar 18 menit. Keputusan penilaian (pakai draf atau kunci, setuju atau revisi) juga diambil Maki mengikuti aturan panduan. Di kelas, keputusan itu seharusnya diambil peserta.

### Langkah 1 · Menyiapkan alat

| Aspek | Keterangan |
|---|---|
| **Kenapa** | Semua sistem harus tersambung dulu. Linear disambungkan ke GitHub supaya status tiket bergerak sendiri dari PR. |
| **Dikerjakan** | Repo `adityavhlvy/pupuk-factory` dibuat, CI pertama hijau. Tiket PPK-1 sampai PPK-4 dibuat di Linear. Channel `#bug-report` dibuat di Slack. |
| **Kejadian** | Koneksi Linear dan Slack awalnya mengarah ke workspace kantor AGATA. Ketahuan sebelum ada yang ditulis, lalu dipindah ke workspace pribadi. |
| **Pelajaran** | Agent dengan akses ke banyak sistem bisa menulis ke tempat yang salah. Cek tujuan sebelum menulis. |

### Langkah 2 · Membuktikan aturan tim berpengaruh

Permintaan samar yang sama, *"tolak nama kosong"*, diberikan ke dua agent.

```mermaid
flowchart LR
    subgraph A["Agent A · repo polos"]
        A1["Baca README"] --> A2["Ubah 4 file<br/>sekaligus"] --> A3["Jalankan test<br/>lulus"]
    end
    subgraph B["Agent B · repo dengan aturan tim"]
        B1["Baca AGENTS.md,<br/>steering, ADR"] --> B2["Tulis test dulu"] --> B3["Jalankan test<br/>GAGAL, exit 1"] --> B4["Ubah kode"] --> B5["Jalankan test<br/>lulus"]
    end
```

| | Agent A | Agent B |
|---|---|---|
| Kode yang dihasilkan | 4 file, +23 baris | 4 file, +23 baris (**identik**) |
| Test gagal dulu? | ✗ | ✓ |
| Menyebut aturan sebagai alasan? | ✗ (hanya README) | ✓ (AGENTS.md aturan 3 dan 5, ADR 0002) |
| Pesan error | `Nama petani tidak boleh kosong` ✗ | `Nama petani tidak boleh kosong` ✗ |

**Artinya:** aturan tim mengubah **cara kerja** agent, tapi tidak bisa menebak isi tiket. Pesan keduanya salah karena tiket tidak pernah dibaca. Itulah alasan langkah 3. *(detail §6)*

### Langkah 3 · Menulis permintaan dengan jelas

| Aspek | Keterangan |
|---|---|
| **Kenapa** | Tiket samar adalah penyebab utama hasil agent meleset. Spec mengubahnya menjadi kalimat yang bisa diuji satu per satu. |
| **Dikerjakan** | Agent menulis `requirements.md` dari teks tiket dengan pola *KETIKA ... MAKA sistem HARUS ...*. |
| **Hasil** | Ketiga permintaan tertangkap, tidak ada aturan karangan. Daftar **"Di luar lingkup"** tidak ada, jadi 5 butir ditambahkan manual. |
| **Pelajaran** | Agent pandai menulis yang diminta, tapi jarang menulis batasan. |

**5 butir "Di luar lingkup" yang ditambahkan:**

| No | Agent tidak boleh... |
|---|---|
| 1 | Menambah aturan nama: batas panjang, hanya huruf, nama unik |
| 2 | Mengubah validasi tanaman, luas lahan, kondisi tanah |
| 3 | Mengubah endpoint lain |
| 4 | Mengubah data lama "(tanpa nama)" |
| 5 | Mengubah tata letak form atau menambah validasi saat mengetik |

### Langkah 4 · Menulis aturan tim

Agent membuat draf 3 jenis dokumen. Setiap dokumen menjawab pertanyaan berbeda.

```mermaid
flowchart LR
    Q1["Apa yang harus<br/>dan dilarang?"] --> D1["AGENTS.md<br/>aturan"]
    Q2["File mana untuk apa?"] --> D2["Steering<br/>pengetahuan"]
    Q3["Kenapa diputuskan<br/>begini?"] --> D3["ADR<br/>alasan"]
```

| Dokumen | Contoh isi | Hasil penilaian |
|---|---|---|
| `AGENTS.md` | "Tulis test dulu dan buktikan gagal", "jangan push ke `main`", "jangan tulis nama petani ke log" | Draf kurang 3 aturan. Dipakai versi Anda (`AGENTS.disesuaikan.md`) |
| Steering | "Tiket validasi form mengubah `handler.go`, `validasi.mjs`, dan test masing-masing" | Dipakai. Agent juga jujur melaporkan aturan 404 belum dipenuhi kode |
| ADR | "Validasi wajib di backend, karena form bisa dilewati dengan memanggil API langsung" | Dipakai + 2 kalimat tentang alasan dan akibat |

Ketiganya masuk ke `main` lewat PR #1. **Pelajaran:** fakta dari agent benar, tapi alasan keputusan sering kosong. Alasan itu milik manusia.

### Langkah 5 · Melengkapi rencana kerja

| Aspek | Keterangan |
|---|---|
| **Kenapa** | Agent mengikuti rencana langkah demi langkah. Kalau rencana tidak mewajibkan "test gagal dulu", agent bisa melewatinya. |
| **Dikerjakan** | Agent menulis `design.md` (file mana dan caranya) dan `tasks.md` (urutan kerja). |
| **Hasil** | Draf pertama menulis form web "opsional", padahal wajib. Setelah 2 revisi dari panduan, rencananya benar. |
| **Pelajaran** | Memeriksa rencana jauh lebih murah daripada memperbaiki kode. |

**Rencana akhir di `tasks.md`:**

```mermaid
flowchart LR
    T1["1 Tulis test<br/>backend"] --> T2["Jalankan<br/>harus GAGAL"] --> T3["2 Perbaiki<br/>backend"] --> T4["3 Tulis test<br/>frontend"] --> T5["Jalankan<br/>harus GAGAL"] --> T6["4 Perbaiki<br/>frontend"] --> T7["5 Verifikasi akhir<br/>semua perintah wajib<br/>+ git status"]
```

### Langkah 6 · Agent menulis kode, kita uji hasilnya

Laporan agent "semua test lulus" belum bukti. Dua bukti dijalankan sendiri.

```mermaid
flowchart TD
    subgraph BUKTI1["Bukti 1 · test gagal dulu"]
        W1["Tulis test baru"] --> W2["Jalankan"]
        W2 --> W3["GAGAL<br/>201, harusnya 400"]
        W3 --> W4["Perbaiki kode"]
        W4 --> W5["LULUS"]
    end
    subgraph BUKTI2["Bukti 2 · uji sabotase"]
        X1["Matikan cek nama<br/>dengan false &&"] --> X2["Jalankan test"]
        X2 --> X3["GAGAL<br/>test menangkapnya"]
        X3 --> X4["Kembalikan kode"]
        X4 --> X5["LULUS lagi"]
    end
    W5 --> X1
```

| Pemeriksaan | Hasil |
|---|---|
| Kegagalan pertama | Karena salah ketik, **tidak sah**. Agent mengulang. |
| Kegagalan kedua | Sah: API menjawab 201, seharusnya 400 |
| Bukti gagal di form web | Tidak terekam agent, **dijalankan ulang sendiri**: `actual: null` |
| Sabotase di API (`handler.go:48`) | 3 kasus test gagal ✓ |
| Sabotase di form web (`validasi.mjs:11`) | 1 test gagal ✓ |
| CI di GitHub | 3 dari 3 job lulus, sekitar 26 detik |

**Status tiket bergerak sendiri:**

```mermaid
stateDiagram-v2
    direction LR
    state "In Progress" as IP
    Todo --> IP: PR 3 dibuka, 10.19
    IP --> Done: PR 3 digabung, 10.21
```

**Pelajaran:** test yang gagal dulu membuktikan test menguji hal baru. Sabotase membuktikan test akan menjaganya ke depan. *(detail §8)*

### Langkah 7 · Manusia memutuskan

```mermaid
flowchart LR
    D["Definition of Done<br/>+ checklist"] --> C{"Semua butir<br/>dijawab ya?"}
    C -->|ya| A["Setuju"] --> M["Merge"] --> DN["Tiket Done"]
    C -->|ada yang tidak| R["Minta revisi"] --> F["Agent memperbaiki<br/>di branch yang sama"] --> C
```

| Aspek | Keterangan |
|---|---|
| **Kenapa** | Keputusan "boleh masuk" butuh syarat tertulis. Tanpa itu, hasil bergantung pada siapa yang me-review. |
| **Dikerjakan** | Draf DoD dan checklist dari agent terlalu panjang (48 dan 52 baris) dan tidak punya butir "sudah disetujui manusia". Dipakai versi kunci + butir 10. PR #3 direview, semua butir ya, lalu digabung. |
| **Hasil** | Setuju dengan 0 revisi. Hasil review tercatat sebagai komentar di PR #3. |
| **Catatan** | Review ini diisi Maki. Titik ini seharusnya dipegang Anda. Baca `review-tiket/review-PPK-1.md`. |

### Langkah 8 · Menutup hari

| Dikerjakan | Kenapa |
|---|---|
| PPK-2, PPK-3, PPK-4 dipasang dari kunci (PR #4, #5, #6) | Semua peserta mulai Hari 2 dengan kode yang sama |
| Steering dan ADR diganti versi kelas (PR #7) | Aturan sama di semua repo. `AGENTS.md` dan DoD tetap versi Anda |
| Tag `akhir-hari-1` | Titik awal Hari 2 |
| Komentar progres per tiket di Linear (tambahan) | Penyebab, diagram, dan link commit tercatat di tiket |

### Riwayat repo dalam satu gambar

Setiap perubahan masuk `main` lewat PR, tidak pernah lewat push langsung.

```mermaid
gitGraph
    commit id: "awal" tag: "awal-hari-1"
    branch ppk1
    checkout ppk1
    commit id: "spec requirements"
    checkout main
    branch konteks
    checkout konteks
    commit id: "AGENTS, steering, ADR"
    checkout main
    merge konteks id: "PR 1 konteks"
    checkout ppk1
    merge main id: "ambil konteks"
    commit id: "design + tasks"
    checkout main
    branch dod
    checkout dod
    commit id: "DoD + checklist"
    checkout main
    merge dod id: "PR 2 DoD"
    checkout ppk1
    commit id: "kode + test PPK-1"
    checkout main
    merge ppk1 id: "PR 3 PPK-1"
    commit id: "PR 4 PPK-2"
    commit id: "PR 5 PPK-3"
    commit id: "PR 6 PPK-4"
    commit id: "PR 7 konteks kelas" tag: "akhir-hari-1"
```

PR 4 sampai PR 7 digambar langsung di `main` supaya ringkas. Aslinya masing-masing punya branch sendiri.

---

## 4. Hasil dan benchmark

### 4.1 Papan skor

| Yang diukur | Hasil | Visual | Artinya |
|---|---|---|---|
| Tiket Done | 4 / 4 | `██████████` | Semua tiket Hari 1 selesai |
| Sabotase tertangkap test | 2 / 2 | `██████████` | Test menjaga aturan di API dan form |
| CI lulus | 15 / 15 | `██████████` | Tidak ada kode rusak yang masuk `main` |
| Draf agent cukup tanpa kunci | 4 / 6 | `███████░░░` | Dokumen teknis cukup. Dokumen aturan dan gerbang perlu versi yang disepakati |
| Prompt revisi | 4 / 17 | `██░░░░░░░░` | Draf pertama sering kepanjangan atau kurang, sekali revisi biasanya cukup |
| Revisi PR PPK-1 | 0 | | Disetujui di review pertama |
| Edit manual | 3 | | Semuanya **menambah** yang kurang. Tidak ada yang memperbaiki fakta salah |
| Waktu PPK-1, spec sampai merge | ±13 menit | | |
| PR dibuka sampai tiket Done | 1 menit 25 detik | | Status bergerak sendiri dari PR |
| Token dan biaya | tidak tercatat | | Biaya per PR Hari 1 tidak bisa dihitung |

Angka lengkap dan sumbernya *(detail §3)*.

### 4.2 Nasib 6 dokumen buatan agent

```mermaid
pie showData
    title Keputusan untuk 6 dokumen buatan agent
    "Dipakai tanpa edit manual" : 2
    "Dipakai + tambalan manual" : 2
    "Diganti kunci" : 2
```

| Dipakai tanpa edit manual | Dipakai + tambalan manual | Diganti kunci |
|---|---|---|
| Steering, design + tasks (setelah 2 revisi prompt) | `requirements.md` (+1), ADR (+2) | `AGENTS.md`, DoD + checklist |

### 4.3 Hasil pemeriksaan 3 lapis

Setiap dokumen buatan agent diperiksa dengan 3 lapis, berurutan.

```mermaid
flowchart LR
    D["Draf agent"] --> L1["Lapis 1 · Buang<br/>yang dikarang<br/>atau bertentangan"]
    L1 --> L2["Lapis 2 · Cek fakta<br/>dengan kode:<br/>grep, file:baris"]
    L2 --> L3["Lapis 3 · Tambah<br/>yang wajib ada<br/>tapi belum ditulis"]
    L3 --> K{"Titik jaminan<br/>terpenuhi?"}
    K -->|ya| P["Dipakai"]
    K -->|kurang sedikit| T["Dipakai + tambalan"]
    K -->|kurang penting| G["Ganti kunci"]
```

✓ = bersih · ⚠ = ada yang dibuang · ✗ = ada yang kurang

| Dokumen | Lapis 1 · Buang | Lapis 2 · Fakta | Lapis 3 · Lengkap | Keputusan |
|---|---|---|---|---|
| `requirements.md` | ✓ | ✓ | ✗ tidak ada "Di luar lingkup" | Dipakai + 1 tambalan |
| `AGENTS.md` | ✓ | ✓ | ✗ kurang 3 aturan | Ganti kunci (versi Anda) |
| Steering | ⚠ 2 aturan tanpa sumber | ✓ (catatan: 404 belum di kode) | ✓ | Dipakai |
| ADR | ✓ | ✓ | ✗ alasan dan akibat | Dipakai + 2 tambalan |
| `design.md` + `tasks.md` | ⚠ 3 hal, termasuk "frontend opsional" | ✓ | ✗ 5 hal, dilengkapi lewat revisi | Dipakai setelah revisi |
| DoD + checklist | ⚠ terlalu panjang | ✓ | ✗ 4 hal, termasuk "disetujui manusia" | Ganti kunci + butir 10 |
| Kode PPK-1 | ✓ | ✓ | ✓ | Disetujui |

**Cara membaca:** kolom Lapis 2 semuanya ✓, kolom Lapis 3 hampir semuanya ✗. Fakta yang ditulis agent benar. Yang hilang selalu jenis yang sama: **batasan, alasan, dan syarat persetujuan manusia**. Rincian per dokumen *(detail §7)*.

### 4.4 Empat jawaban review `requirements.md` (H1S2-2)

Panduan meminta empat pertanyaan dijawab sendiri setelah draf agent diterima, sebelum lanjut ke design. Inilah jawabannya untuk PPK-1.

| Pertanyaan | Jawaban | Bukti |
|---|---|---|
| **1. Tertangkap?** Ketiga kriteria tiket ada? | **Ya.** Tanpa field, `""`, dan hanya spasi → 400 dengan pesan `Nama petani wajib diisi`. Nama terisi → 201. Form web menolak nama kosong. | Requirement 1 kriteria 1-3, Requirement 2, Requirement 3 |
| **2. Dikarang?** Ada perilaku yang tidak disebut tiket? | **Tidak.** Tidak ada batas panjang nama, aturan hanya huruf, atau nama unik. Draf memecah kriteria 3 menjadi dua kalimat (pesan tampil, dan request tidak dikirim). Itu penjelasan, bukan aturan baru. | Lapis 1 di bagian 4.3 |
| **3. Melebar?** Ada perubahan validasi lain? | **Tidak.** Komoditas, luas lahan, dan kondisi tanah tidak disebut sebagai perubahan. | Requirement 1 hanya menyebut `nama_petani` |
| **4. Dipagari?** Bagian "Di luar lingkup" ada dan tidak bertentangan? | **Belum ada**, jadi 5 butir saya tambahkan manual. Tidak ada butir yang bertentangan, misalnya form web malah disebut di luar lingkup padahal itu kriteria 3. | 5 butir di Lampiran B, H1S2-2 |

**Kesimpulan:** draf dipakai, dengan satu tambalan di pertanyaan 4. Kalau pertanyaan 4 juga sudah terisi di draf agent, dokumennya bisa langsung dipakai tanpa edit.

### 4.5 Garis waktu

Beberapa pekerjaan dijalankan bersamaan oleh agent terpisah. Jamnya perkiraan.

```mermaid
gantt
    title Hari 1, Senin 7 Des 2026 (WIB, perkiraan)
    dateFormat HH:mm
    axisFormat %H:%M
    section Spec
    Demo A dan B             :a1, 10:08, 2m
    Requirements PPK-1       :a2, 10:08, 2m
    section Aturan tim
    AGENTS.md                :b1, 10:10, 2m
    Steering dan ADR         :b2, 10:11, 2m
    PR 1 digabung            :milestone, b3, 10:14, 0m
    section Rencana dan gerbang
    Design dan tasks         :c1, 10:14, 2m
    DoD dan checklist        :c2, 10:15, 2m
    PR 2 digabung            :milestone, c3, 10:17, 0m
    section Kode PPK-1
    Agent kerjakan tasks     :d1, 10:16, 2m
    Review diff dan sabotase :d2, 10:18, 1m
    PR 3 dibuka dan CI       :d3, 10:19, 1m
    PR 3 digabung            :milestone, d4, 10:21, 0m
    section Penutup
    PPK-2 sampai PPK-4       :e1, 10:21, 3m
    Konteks kelas dan tag    :e2, 10:24, 2m
```

Jam per kejadian beserta nomor commit *(detail §4)*.

### 4.6 Batas angka-angka ini

| Angka | Kenapa harus hati-hati |
|---|---|
| ±18 menit untuk seluruh hari | Anggaran panduan ±5 jam termasuk waktu manusia membaca, menilai, dan berdiskusi. Di sini penilaian juga dilakukan agent. |
| Demo A dan B | Agent dan modelnya sama. "Tanpa konteks" artinya tanpa aturan repo, bukan tanpa instruksi sama sekali. |
| Draf requirements | Dibuat dari prompt panduan ditambah instruksi struktur dari Maki, jadi bentuknya tidak murni hasil agent. |
| Semua angka | Satu tiket belum menjadi sampel besar. Angka ini menunjukkan cara mengukur, belum kesimpulan umum. |

---

## 5. Lima pelajaran

| No | Pelajaran | Buktinya hari ini | Yang dilakukan ke depan |
|---|---|---|---|
| 1 | Aturan tim mengubah **cara kerja** agent, belum tentu isi kodenya | Kode A dan B identik, hanya B yang membuktikan test gagal dulu | Nilai agent dari prosesnya, bukan hanya diff |
| 2 | Spec tetap wajib | Tanpa teks tiket, kedua agent memakai pesan error yang salah | Selalu beri agent teks tiket, bukan ringkasan lisan |
| 3 | Cari yang **tidak** ditulis | Lapis 2 selalu ✓, Lapis 3 hampir selalu ✗ | Siapkan daftar wajib ada sebelum membaca draf |
| 4 | Pakai bukti sendiri | Gagal pertama karena salah ketik, bukti form web tidak terekam | Jalankan sabotase sendiri sebelum menyetujui |
| 5 | Agent menemukan masalah di luar tiket | 2 bug di kode awal (lihat di bawah) | Jadikan tiket, jangan diperbaiki diam-diam |

**2 bug yang ditemukan agent:**

| Bug | Yang terjadi | Seharusnya | Rencana |
|---|---|---|---|
| Buka rekomendasi dengan nomor yang tidak ada (`GET /rekomendasi/{id}`) | Server error 500 | 404 | Bahan Hari 2 (patch `H2S6-kunci-id-tidak-ada`) |
| Halaman ringkasan saat data masih kosong (`GET /ringkasan`) | Error pembagian dengan nol | Ringkasan kosong | Bahan Hari 2 (patch `H2S6-kunci-ringkasan-kosong`) |

---

## 6. Yang Anda tambahkan di luar materi

```mermaid
mindmap
  root((Di luar materi))
    AGENTS.md lebih ketat
      Penugasan ke adityavhlvy
      Hygiene tiket 7 field
    DoD butir 10
      PR di-assign
    Semua PR punya assignee
    Linear lebih tertata
      Project Pupuk Factory
      Cycle otomatis
      Label siap-agent
      Komentar progres per tiket
      Integrasi Slack
    Lingkungan kerja
      Path ke root proyek
      Repo publik
      Akun pribadi
    Catatan dan bukti
```

### 6.1 Dua bagian baru di `AGENTS.md`

`AGENTS.md` di repo adalah `dokumen_peserta/AGENTS.disesuaikan.md`: kunci kelas ditambah dua bagian.

| Bagian | Isinya | Kenapa berguna |
|---|---|---|
| **Penugasan** | PR dan issue GitHub `--assignee adityavhlvy`, tiket Linear ke pemilik workspace, laporan Slack di `#bug-report`, issue Sentry ke akun yang sama | Setiap PR dan tiket punya penanggung jawab. Agent CI di Hari 2 ikut membaca aturan ini. |
| **Hygiene tiket Linear** | 7 field wajib diisi, dari skill `linear-issue-create` | Tiket bisa diurutkan, dijadwalkan, dan diukur di Hari 3 |

**7 field Hygiene:**

| Field | Aturan singkat |
|---|---|
| Assignee | Pemilik workspace `adityavhlvy`, tidak boleh kosong |
| Priority | Urgent: crash, data hilang, keamanan. High: alur utama rusak. Medium: fitur standar (bawaan). Low: kosmetik |
| Estimate | 1, 2, 3, atau 5 poin. Lebih dari 5 dipecah |
| Due Date | Tanggal akhir cycle aktif |
| Cycle | Cycle aktif team `PPK` |
| Label | `Feature` atau `Bug` |
| Project | `Pupuk Factory` |

Di H1T-1, panduan seharusnya mengganti `AGENTS.md` dengan versi kelas. Versi Anda sengaja dipertahankan.

### 6.2 Tambahan lain

| Tambahan | Keterangan | Status |
|---|---|---|
| DoD butir 10 | "PR di-assign ke `adityavhlvy`", supaya aturan Penugasan ikut diperiksa saat review | Ada di `docs/definition-of-done.md` |
| Assignee di semua PR | Panduan membuat PR tanpa assignee | PR #1 sampai #7 |
| Project `Pupuk Factory` | Lead Anda, 7 sampai 21 Desember | Ada, belum dipakai tiket |
| Cycle otomatis 2 minggu | Linear tidak mengizinkan cycle dibuat lewat API | Aktif, 3 cycle |
| Label `siap-agent` | Bagian H1-0.3 yang sempat tertinggal | Ada, dipakai Hari 2 |
| Komentar progres per tiket | Format skill `linear-issue-resolve`: penyebab, diagram, link commit | PPK-1 sampai PPK-4 |
| Integrasi Slack ke Linear | Anda sambungkan sendiri | Aktif, belum dipakai |
| Path materi ke root proyek | Semua `~/...` diganti, tanpa symlink, nomor baris panduan tetap | Selesai |
| Repo publik | Pilihan Anda. Siapa pun bisa melihat kode dan PR | Jangan taruh rahasia di repo |
| Akun pribadi, bukan kantor | Latihan membuat token, bot, dan error yang disengaja | Linear, Slack, Sentry, GitHub |
| Identifier `PPK` sempat jadi `ADT` | Materi ikut diganti, lalu dikembalikan | Sekarang konsisten `PPK` |

### 6.3 Eksperimen benchmark 7 field

```mermaid
flowchart LR
    A["Tiket polos<br/>sesuai panduan"] --> B["7 field diisi<br/>sesuai skill"] --> C["Dikosongkan lagi<br/>untuk benchmark"] --> D{"Hari 2: apakah bot<br/>dan agent CI mengisi<br/>7 field sendiri?"}
```

| Field | Sekarang |
|---|---|
| Priority, Label | Terisi (Medium, Feature atau Bug), sesuai panduan |
| Assignee, Estimate, Due Date, Cycle, Project | Kosong, sengaja |

### 6.4 Yang bisa ditingkatkan berikutnya

| Ide | Kenapa |
|---|---|
| Ulangi review dan sabotase sendiri | Supaya keputusan setuju benar-benar keputusan Anda |
| Cek di Hari 2 apakah agent CI mengikuti Penugasan dan Hygiene | Kalau tidak, itu temuan yang layak dicatat |
| Tulis ADR 0003 untuk aturan Penugasan dan Hygiene | Alasan di balik aturan Anda ikut tercatat, tidak hanya aturannya |

---

## 7. Yang masih harus Anda lakukan

| Prioritas | Pekerjaan | Kenapa | Di mana |
|---|---|---|---|
| Wajib sebelum Hari 2 | Uji model AI dengan 1 pesan | Bot triage dan agent CI membutuhkannya | `PERSIAPAN_PESERTA.md` bagian 2d |
| Wajib sebelum Hari 2 | Isi DSN Sentry, API key model, tanggal akhir trial | Rahasia hanya boleh diisi sendiri | `catatan-akun.md` (hanya di laptop, tidak di repo) |
| Penting | Baca review PR PPK-1 dan putuskan apakah setuju | Review diisi Maki, padahal titik ini milik manusia | `review-tiket/review-PPK-1.md` |
| Disarankan | Ulangi uji sabotase (±10 menit) | Supaya bisa menjelaskan dari pengalaman sendiri | `PANDUAN_HANDS_ON_H1.md` baris 1430 |
| Disarankan | Ulangi review dengan checklist (±10 menit) | Sama | `PANDUAN_HANDS_ON_H1.md` baris 1688 |

---

## 8. Tanya jawab

| Pertanyaan | Jawaban singkat |
|---|---|
| Kenapa tidak langsung suruh agent mengerjakan tiketnya? | Bisa, dan kodenya jalan (demo A). Tapi pesan errornya salah dan tidak ada bukti test-nya menguji sesuatu. |
| Test sudah lulus, kenapa perlu sabotase? | Test bisa lulus tanpa menguji apa pun. Sabotase membuktikan test gagal kalau aturannya hilang. |
| Apa beda `AGENTS.md`, steering, dan ADR? | Aturan, pengetahuan, dan alasan. Aturan tanpa alasan mudah "dirapikan" orang atau agent berikutnya. |
| Untuk apa "Di luar lingkup"? | Supaya agent tidak menambah hal yang tidak diminta, misalnya batas panjang nama. |
| Berapa lama dan berapa biayanya? | PPK-1 sekitar 13 menit dari spec sampai merge. Biaya belum tercatat, dihitung di Hari 3. |
| Kalau agent mengerjakan semuanya, manusia ngapain? | Menulis batasan dan alasan, memeriksa rencana, menjalankan sabotase, dan memutuskan merge. |
| Apa yang ditemukan di luar tiket? | 2 bug: nomor rekomendasi yang tidak ada membuat server error, dan halaman ringkasan error saat data kosong. |
| Apa yang Anda tambahkan sendiri? | Aturan Penugasan dan Hygiene 7 field di `AGENTS.md`, DoD butir 10, dan Linear yang lebih tertata (bagian 6). |

---

## 9. Menuju Hari 2

Hari 2 menyambungkan semua tahap supaya berjalan sendiri. Ada dua jalur yang akan dibangun.

```mermaid
flowchart LR
    subgraph J1["Jalur 1 · laporan manusia"]
        S["Pesan di Slack<br/>channel bug-report"] --> BT["Bot triage"] --> L1["Tiket Linear<br/>+ siap-agent"]
    end
    subgraph J2["Jalur 2 · error aplikasi"]
        E["Error di aplikasi"] --> SE["Sentry"] --> L2["Tiket Linear"]
    end
    L1 --> AG["Agent CI<br/>di GitHub Actions"]
    L2 --> AG
    AG --> PR["PR + AI review"]
    PR --> H{"Manusia<br/>review + merge"}
```

| Bawa ke Hari 2 | Kenapa |
|---|---|
| Model AI dan API key siap | Wajib sebelum bot triage (H2S2) dan agent CI (H2S3) |
| Catat token sejak awal | Hari 3 menghitung biaya per PR, Hari 1 tidak punya angka token |
| Tentukan dari awal langkah yang wajib Anda putuskan | Minimal setuju dan merge. Di Hari 1 keduanya didelegasikan ke agent |
| Pantau apakah agent CI mengikuti Penugasan dan Hygiene | Aturan Anda di `AGENTS.md` ikut dibaca agent di server |
| 2 bug di bagian 5 | Kandidat tiket nyata untuk jalur otomatis |

---

## 10. Kamus kilat

| Istilah | Artinya |
|---|---|
| Agent | AI yang membaca file, menjalankan perintah, dan mengubah kode sendiri |
| Konteks | Semua yang dibaca agent sebelum bekerja: file aturan, README, kode, isi chat |
| Spec | Dokumen permintaan satu tiket: requirements (apa), design (di mana, bagaimana), tasks (urutan kerja) |
| EARS | Pola kalimat requirement: *KETIKA ... MAKA sistem HARUS ...* |
| Di luar lingkup | Daftar hal yang sengaja tidak dikerjakan |
| `AGENTS.md` | File aturan di root repo, dibaca semua agent |
| Steering | Pengetahuan proyek untuk agent: produk, teknologi, struktur file |
| ADR | Catatan satu keputusan arsitektur beserta alasannya |
| Branch | Salinan kerja terpisah dari `main`, satu per tiket |
| PR | Permintaan menggabungkan branch ke `main`, tempat CI berjalan dan review tercatat |
| CI | Pemeriksa otomatis di GitHub yang menjalankan test di mesin bersih |
| Test gagal dulu | Test ditulis dan dibuktikan gagal sebelum kode diubah |
| Uji sabotase | Sengaja mematikan kode untuk melihat apakah test ikut gagal |
| DoD | Definition of Done, syarat PR boleh digabung |
| Checklist review | Pertanyaan ya atau tidak untuk reviewer. Satu "tidak" berarti revisi |
| Kunci | Jawaban ideal dari trainer, dipakai bila hasil sendiri kurang |
| Titik jaminan | Hal minimum yang wajib ada supaya langkah berikutnya tidak rusak |
| Squash merge | Semua commit branch dilipat menjadi satu commit di `main` |

Daftar lengkap beserta alasan pentingnya *(detail §2.2)*.
