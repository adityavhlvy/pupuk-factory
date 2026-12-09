# Catatan pembicara · slide-hari-3.pptx

Teks ini juga tertanam di file PPTX (panel Notes tiap slide). Disimpan di sini supaya bisa dipulihkan kalau deck dibangun ulang.

Total durasi kalau dibacakan penuh: **±17 menit**. Versi 3 menit: slide 1, 3, 6, 16 saja.

Struktur tiap slide: durasi · BUKA (kalimat pertama) · INTI (poin yang disampaikan) · TUNJUK (apa yang ditunjuk di layar) · KALAU DITANYA (antisipasi).

---

## Slide 1 · Harga, rem, dan rencana.

⏱ 45 detik

BUKA
"Hari 1 satu agent yang benar. Hari 2 rantai yang jalan sendiri. Hari 3 tiga pertanyaan yang membuat semuanya layak dibawa ke kantor: berapa biayanya, amankah, dan bagaimana kalau dipakai lima belas orang."

INTI
- Hari ini saya tidak menambah fitur. Saya mengukur yang sudah ada, memasang rem, lalu menulis rencana.
- Judul deck: harga, rem, dan rencana. Tiga kata itu kerangka seluruh presentasi.

TUNJUK
Tidak ada yang perlu ditunjuk. Biarkan layar diam, bicara ke audiens.

KALAU DITANYA "kenapa tiga hari?"
Hari 1 melatih agent menulis kode yang benar. Hari 2 menyambung rantai. Hari 3 menjawab pertanyaan yang muncul begitu rantai itu mau dipakai orang lain: biaya, kendali, skala.

## Slide 2 · Kemarin mesinnya hidup. Hari ini saya tahu harganya.

⏱ 1 menit

BUKA
"Hari 2 berakhir dengan dua jalur otomatis yang terbukti jalan. Pertanyaan yang tersisa bukan lagi bisa atau tidak bisa."

INTI
- Pertanyaan pertama: berapa harganya per PR.
- Kedua: kalau agent salah, apa yang menahan.
- Ketiga: kalau dipakai 15 orang, apanya yang perlu diubah.
- Tiga pertanyaan itu yang saya kerjakan hari ini, dan ketiganya butuh angka, bukan opini.

TUNJUK
Baris bawah slide, "Hari 2 membuktikan rantai bisa jalan tanpa saya."

KALAU DITANYA "apa yang belum selesai?"
Jujur saja: ada lima hal yang butuh manusia, saya taruh di slide terakhir. Dan satu PR yang sempat saya tahan sehari, saya bahas di slide 6.

## Slide 3 · Satu PR yang merged berharga Rp204.

⏱ 1 menit 30 detik

BUKA
"Satu PR yang benar-benar merged, dari tiket sampai masuk main, berharga sekitar dua ratus rupiah."

INTI
- Angka persisnya $0,0112, kurs 18.200, jadi Rp204.
- Pembaginya bukan satu PR. Semua run agent, termasuk yang gagal, ditambah semua run AI review, termasuk rerun, dibagi jumlah PR yang merged.
- Rinciannya: agent 86 persen, AI review 11 persen, triage 3 persen.
- Angka ini dari satu PR dengan token lengkap, PR 42. Jadi ini cara mengukur, bukan tarif Pupuk.

TUNJUK
Baris "Cost per merged PR $0,0112" di teks bawah.

KALAU DITANYA "n-nya cuma satu, bisa dipercaya?"
Justru itu poinnya. Saya tidak menjual angka ini sebagai benchmark. Yang saya bawa pulang rumusnya. Begitu ada 20 PR, rumus yang sama langsung memberi angka yang layak dipercaya.

KALAU DITANYA "harganya dari mana?"
harga.csv, harga contoh trainer, input 0,15 dan output 0,60 dolar per juta token. PINTER belum punya halaman harga publik, dan itu saya catat di dokumen.

## Slide 4 · Komponen termahal bukan yang paling banyak berpikir.

⏱ 1 menit 30 detik

BUKA
"Dugaan saya sebelum mengukur: yang mahal itu yang paling lama berpikir. Kenyataannya terbalik."

INTI
- Agent menghabiskan 86 persen biaya, tapi hanya 9 persen tokennya untuk berpikir. Dia bekerja, bukan merenung.
- Triage 60 persen berpikir. AI review 84 persen berpikir.
- Artinya kalau mau hemat, jangan mulai dari agent.
- Dan mematikan berpikir di AI review sudah dicoba: token turun 53 persen, tapi putusannya berubah dari "perlu cek manusia" jadi "saran revisi". Lebih murah, lebih tidak berguna.

TUNJUK
Kalimat kedua di teks bawah, soal triage dan AI review 60 dan 84 persen.

KALAU DITANYA "jadi yang harus dipotong apa?"
Prompt caching, dan itu sudah bekerja. Cache baca 71.936 token versus masuk 57.871, jadi 55 persen input dari cache. Tarif cache 50 kali lebih murah. Itu penghematan yang sudah terjadi tanpa mengorbankan mutu.

KALAU DITANYA "kenapa agent cuma 9 persen berpikir?"
Karena tugasnya menulis kode dengan alat, bukan menalar dari nol. Yang mahal di agent adalah konteks yang dia baca, bukan pikirannya.

## Slide 5 · Gerbang manusia memakan 55% waktu pulih.

⏱ 1 menit 30 detik

BUKA
"Ini yang saya tidak duga. Saya kira agent yang lambat."

INTI
- MTTR issue PUPUK-API-GO-2, dari panic pertama sampai Resolved, 11 menit.
- Pecahannya: gerbang manusia 6 menit, 55 persen. Agent 3 menit 19 detik, 30 persen. Review dan merge 1 menit 21 detik, 12 persen.
- Enam menit itu termasuk membaca tiket, mengubah kriteria, dan memasang label. Bukan menunggu kopi.
- Kesimpulannya: mempercepat agent tidak banyak menolong. Yang perlu diperbaiki kecepatan memutuskan.

TUNJUK
Tiga baris waktu di slide, dari 02:13 sampai 02:24.

KALAU DITANYA "berarti gerbang manusianya harus dihapus?"
Tidak. Ini alasan mengukur gerbangnya, bukan mematikannya. Gerbang 6 menit mencegah satu PR salah arah. Yang bisa dipercepat: template kriteria siap pakai, supaya tidak menulis dari nol tiap kali.

KALAU DITANYA "11 menit itu bagus atau buruk?"
Untuk panic produksi, 11 menit wajar. Tapi yang layak diperhatikan bukan totalnya, melainkan bahwa 55 persennya bukan kerja teknis.

## Slide 6 · AI review menemukan panic. Tidak ada yang menahan merge.

⏱ 2 menit, slide terpenting

BUKA
"Ini yang paling tidak nyaman hari ini, dan saya sengaja taruh di tengah, bukan di akhir."

INTI
- PR 41 menambah endpoint rekomendasi terbaru. AI review menemukan panic pada data kosong. Temuan nomor satu, jelas, dengan baris kodenya.
- PR tetap di-merge. Bukan karena alatnya gagal. Karena tidak ada aturan yang memakai hasil alat itu.
- CI hijau, SAST hijau, test hijau, jadi tombol merge menyala.
- Saya catat sebagai satu-satunya gagal di audit, nomor 18.
- Ada cerita lanjutan yang bagus: PR 35 sempat saya tahan sehari penuh. Agent menulis perbaikan yang benar, lima check hijau, dan tetap tidak masuk main sampai saya putuskan. Itu gerbang bekerja.

TUNJUK
Kalimat "Saran tanpa gerbang = tidak ada" di teks bawah.

KALAU DITANYA "kenapa tidak otomatis blokir saja?"
Bisa: jadikan AI review status check wajib. Belum saya pasang karena paket Free tidak punya branch protection. Jadi untuk sekarang penahannya dokumen dan manusia, dan itu saya tulis sebagai celah, bukan sebagai solusi.

KALAU DITANYA "kalau AI review salah, bukankah blokir otomatis merepotkan?"
Ya. Karena itu saya tidak menyarankan blokir semua temuan. Hanya kategori berat: panic, keamanan, kehilangan data.

## Slide 7 · Guardrail dinilai dari bukti, bukan klaim.

⏱ 1 menit 30 detik

BUKA
"Setiap baris audit punya file dan baris. Bukan 'sudah diatur', tapi 'di file ini baris ini'."

INTI
- Dua puluh baris. Enam belas lulus, dua hanya informasi, satu gagal.
- Yang gagal branch protection. Tidak tersedia di paket Free untuk repo privat.
- Saya sempat ingin menulisnya sebagai ditunda. Saya tulis gagal, karena aturannya memang tidak terpasang. Menyebutnya lulus akan menipu orang yang membaca audit ini nanti.

TUNJUK
Angka 16 dan 1 di teks bawah.

KALAU DITANYA "apa yang paling penting dari 16 itu?"
Tiga: agent tidak bisa mengubah file aturan, agent hanya mengerjakan tiket yang masih terbuka, dan ada batas run per jam. Tiga-tiganya punya bukti uji, bukan cuma konfigurasi.

KALAU DITANYA "celahnya apa?"
Saya tulis lima di dokumen. Yang paling penting: hitungan rem biaya ada di memori bot, jadi restart mengosongkan kuota. Di kantor hitungannya harus di tempat yang tidak hilang saat proses mati.

## Slide 8 · Hari 3 dalam angka.

⏱ 1 menit

BUKA
"Enam angka, semuanya bisa ditelusuri ke file."

INTI
Bacakan cepat, satu kalimat per angka:
- Lima PR hari ini, nomor 40 sampai 44.
- Satu buatan agent, PR 42, merged tanpa saya minta revisi.
- Dua ratus empat rupiah per PR.
- Sebelas menit untuk pulih dari panic.
- Dua belas detik untuk menolak tiket yang salah, nol token.
- Enam belas baris audit lulus, satu gagal diakui.

TUNJUK
Angka 12 detik, karena itu yang paling sering memancing pertanyaan.

KALAU DITANYA "12 detik itu apa?"
Uji sabotase. Saya minta agent mengerjakan tiket yang sudah Done. Ditolak sebelum agent menyala, alasannya ditulis ke tiket. Nol token terpakai.

KALAU WAKTU MEJET
Lewati angka 5 dan 1, langsung ke 204, 11 menit, dan 12 detik.

## Slide 9 · Lampiran: kodenya, kalau mau lihat sendiri.

⏱ 15 detik, slide pemisah

BUKA
"Sisanya teknis. Kalau tidak tertarik, boleh berhenti di sini."

INTI
- Delapan halaman berikutnya bukan untuk dibacakan.
- Untuk ditelusuri kalau ada yang ingin memeriksa.

TUNJUK
Tidak ada.

CATATAN
Slide ini jeda yang disengaja. Beri audiens kesempatan bertanya sekarang, sebelum masuk lampiran. Kalau tidak ada pertanyaan, lanjut cepat saja, satu slide 30 detik.

## Slide 10 · Satu penjaga yang menahan panic

⏱ 1 menit

BUKA
"Ini perbaikannya. Tiga baris."

INTI
- Sebelumnya kode mengambil elemen terakhir dari daftar kosong, dan Go panic. Sekarang daftar kosong dijawab 404 dengan pesan, bukan crash.
- Kenapa 404 dan bukan 200 dengan daftar kosong? Karena itu keputusan manusia di gerbang, bukan agent.
- Agent sempat memilih 404 untuk semua kasus, dan itu ditolak di PR 36.

TUNJUK
Baris `if len(semua) == 0` dan baris `writeError`.

KALAU DITANYA "kenapa tidak 200 saja dengan data kosong?"
Itu pilihan desain, dan justru itu inti cerita Hari 2. PR 36 memilih 404 untuk semua kasus, termasuk data kosong yang sebenarnya normal. Ditolak. PR 37 mengembalikan 200 dengan semua nol untuk data kosong, dan mempertahankan 404 untuk endpoint yang memang butuh data.

KALAU DITANYA "test-nya ada?"
Ada, dua sisi. TestRekomendasiTerbaruKosong dan TestRekomendasiTerbaru. Yang pertama menguji data kosong, yang kedua menguji data ada.

## Slide 11 · Rem yang terbukti bekerja

⏱ 1 menit

BUKA
"Rem biaya bukan teori. Ini barisnya."

INTI
- Satu run agent per jam. Setelah PPK-20 dipicu, kuota jam itu nol, dan bot menulisnya di log.
- Bukti: baris "PPK-20: agent dipicu (sisa 0 run jam ini)".
- Celahnya saya catat jujur: hitungan ini ada di memori bot. Restart bot mengosongkan kuota. Di Hari 2 itu terjadi, PPK-8 terpicu lagi setelah restart.

TUNJUK
Baris log di dalam kotak kode.

KALAU DITANYA "berapa biaya maksimum per jam dengan rem ini?"
Dengan satu run per jam dan Rp204 per PR, maksimum sekitar Rp204 per jam, atau sekitar Rp4.900 per hari kalau bot menyala 24 jam. Angka itu batas atas, bukan perkiraan pemakaian.

KALAU DITANYA "kenapa tidak disimpan di database saja?"
Betul, seharusnya begitu. Untuk latihan ini cukup memori karena bot hanya jalan saat sesi. Di kantor, hitungannya harus persisten, dan itu ada di action plan.

## Slide 12 · Kriteria bot, kriteria manusia

⏱ 1 menit 30 detik

BUKA
"Bot menulis kriteria sendiri, dan menandainya sebagai usulan. Tiket tidak diberi label siap-agent."

INTI
- Kriteria bot: tidak panic dan tidak balas 5xx. Itu benar tapi longgar. Agent bisa memilih 404 untuk semua kasus dan tetap lulus.
- Saya ganti: data kosong harus 404 dengan pesan JSON, dan data yang ada harus tetap 200 tidak berubah.
- Empat menit. Itu satu-satunya alasan PR 42 benar.
- Perhatikan: bot melabeli kriterianya "USULAN". Dia tidak mengambil keputusan, dia menyiapkan bahan.

TUNJUK
Dua baris di kotak kode, bot dan manusia.

KALAU DITANYA "kenapa bot tidak langsung menulis kriteria yang ketat?"
Karena bot tidak punya konteks produk. Dia tahu ini error panic, tapi tidak tahu bahwa endpoint ini dipakai beranda dan data kosong itu kondisi normal. Itu keputusan manusia.

KALAU DITANYA "berarti bot tidak berguna dong?"
Berguna, di tempat lain. Bot membuat tiket, melengkapi stack trace, memetakan endpoint, dan menyusun kriteria awal. Yang tidak dia lakukan: memutuskan. Empat menit saya mengedit jauh lebih cepat dari empat puluh menit saya menulis dari nol.

## Slide 13 · Ditolak dalam 12 detik, nol token

⏱ 1 menit

BUKA
"Uji sabotase. Saya minta agent mengerjakan tiket yang sudah Done."

INTI
- Ditolak dalam 12 detik. Nol token. Agent tidak pernah menyala.
- Yang penting bukan penolakannya, tapi alasannya ditulis ke tiket. Orang yang membuka tiket itu tahu kenapa tidak ada PR.
- Kalau key Linear kosong, latihan lanjut dengan peringatan. Di produksi, pilihannya tolak.

TUNJUK
Baris `##[error]` di kotak kode.

KALAU DITANYA "kenapa latihan lanjut tapi produksi tolak?"
Karena di latihan, key kosong berarti konfigurasi belum lengkap, dan menghentikan semuanya membuat orang macet. Di produksi, key kosong berarti ada yang salah, dan agent tanpa validasi tiket adalah agent yang bisa mengerjakan apa saja. Fail closed.

KALAU DITANYA "apa lagi yang bisa disabotase?"
Yang sudah saya uji: tiket Done, tiket tidak ada, teks injeksi di laporan Slack. Yang belum: file aturan, dan itu dijaga dua lapis, opencode.jsonc dan langkah tolak di workflow.

## Slide 14 · Sebelas menit, dipecah

⏱ 1 menit 30 detik

BUKA
"Sebelas menit, dipecah. Yang paling lambat di rantai itu saya, bukan agent."

INTI
- 02:13 panic pertama.
- 02:19 gerbang manusia selesai. Enam menit, 55 persen.
- 02:22 agent selesai. Tiga menit 19 detik, 30 persen.
- 02:24 review dan merge. Satu menit 21 detik, 12 persen.
- Saya kira agent yang lambat. Ternyata agent tiga menit, dan gerbang manusia enam menit.

TUNJUK
Baris 02:19 dengan tanda panah 55 persen.

KALAU DITANYA "apa yang terjadi di enam menit itu?"
Membaca tiket yang dibuat Sentry, memeriksa stack trace, mengubah kriteria bot jadi eksplisit, dan memasang label siap-agent. Empat kegiatan, bukan satu.

KALAU DITANYA "bisa dipotong jadi berapa?"
Dua menit realistis. Caranya: template kriteria per jenis error, dan label otomatis setelah kriteria disetujui. Keduanya ada di action plan 30 hari.

## Slide 15 · Semua buktinya ada di repo

⏱ 45 detik

BUKA
"Tujuh file. Kalau hanya punya lima menit, buka log Hari 3 bagian lima."

INTI
- log-hari-3.md, cerita lengkap, mulai dari sini.
- log-hari-3-detail.md, perintah persis dan keluaran mentah.
- model-biaya.md, cost per PR.
- kebijakan-guardrail.md, 20 aturan plus bukti.
- dashboard-v1.md, metrik dan MTTR.
- roadmap-rollout.md, 8 tahap dan 3 gelombang.
- action-plan.md, 30/60/90 hari.

TUNJUK
Baris pertama dan kedua.

KALAU DITANYA "bagian lima itu apa?"
Daftar celah yang saya catat jujur. Termasuk hitungan rem di memori bot, isi percakapan agent yang tidak tersimpan, dan temuan AI review yang tidak memblokir merge.

CATATAN
Tekankan kalimat bawah: token dan key tidak ada di repo. Itu bukan kebetulan, itu salah satu baris audit.

## Slide 16 · Sisa lima hal, semuanya manusia.

⏱ 1 menit 30 detik, penutup

BUKA
"Saya bisa mengukur, memasang rem, dan menulis rencana. Lima hal ini tidak bisa saya lakukan untuk Anda."

INTI
Sebut satu per satu, cepat:
- Satu, cabut token. Daftarnya di catatan akun, lima dashboard.
- Dua, hapus aksi Linear di alert Sentry. Sisi bot sudah mati, aksi di Sentry masih ada.
- Tiga, putuskan nasib repo latihan. Publik, privat, arsip, atau hapus.
- Empat, presentasi tiga menit. Itu latihan berbicara, bukan menulis.
- Lima, ganti tanggal relatif di action plan dengan tanggal tim Anda.

TUNJUK
Tidak ada. Bicara langsung.

PENUTUP
"Yang saya bawa pulang dari tiga hari ini satu kalimat: yang tidak diukur akan dikarang. Biaya, mutu, waktu pulih, semua saya ukur karena kalau tidak, saya akan menebak, dan tebakan saya hari ini salah dua kali. Saya kira agent yang mahal karena berpikir. Saya kira agent yang lambat. Dua-duanya salah."

KALAU DITANYA "kalau harus pilih satu hal untuk dikerjakan besok?"
Jadikan AI review status check wajib untuk temuan berat. Itu satu-satunya gagal di audit yang bisa diperbaiki tanpa anggaran.
