# Catatan pembicara · slide-hari-1.pptx

Disimpan sebagai teks supaya bisa dipulihkan kalau deck dibangun ulang. Sudut pandang: penulis (saya).

## Slide 1 · Satu tiket. Sampai merge.

Selamat pagi. Hari ini saya cerita soal satu hari saya kerja bareng satu AI agent. Kerjanya cuma satu tiket, PPK-1, di aplikasi pupuk.
Aplikasi masih menerima data tanpa nama petani, jadi riwayatnya isinya "tanpa nama". Tiketnya minta tiga hal: API menolak nama kosong, data yang ada namanya tetap diterima, dan form web menolak sebelum dikirim.
Yang saya kejar bukan susahnya kode, tapi satu pertanyaan: kapan hasil kerja agent boleh kita percaya? Sekitar delapan menit, lalu ada lampiran teknis di belakang.

## Slide 2 · Pertanyaannya bukan kecepatan

Kita semua sudah pakai AI buat nulis kode. Biasanya copilot: AI kasih saran baris, kita yang ngetik dan memutuskan.
Agent lain. Dia dikasih akses ke folder proyek: bisa baca file, jalanin perintah, dan langsung ubah kode. Hari itu agent yang nulis kode, jalanin test, commit, sampai buka pull request.
Begitu agent bisa ngerjain hampir semua langkah, pertanyaannya berubah: kapan hasilnya layak dipercaya?

## Slide 3 · Konteks mengubah cara kerja

Percobaan sederhana. Dua folder dari kode yang sama. Folder pertama bersih, folder kedua berisi aturan tim: AGENTS.md, catatan produk, dan catatan keputusan.
Kodenya sama persis. Empat file, dua puluh tiga baris, pesan error sama. Kalau cuma lihat diff, dua-duanya tidak bisa dibedakan.
Bedanya di cara kerja. Yang pakai aturan nulis test dulu, jalanin, dan test itu gagal: status 201, padahal harusnya 400. Baru kodenya diperbaiki.
Test yang tidak pernah gagal belum membuktikan apa-apa.

## Slide 4 · Tanpa tiket, agent menebak

Tapi ada yang aneh. Dua-duanya nulis "tidak boleh kosong", padahal tiket minta "wajib diisi".
Sebabnya sepele: tidak ada yang baca tiket. Saya cuma kirim permintaan pendek, jadi mereka menebak dari pesan yang sudah ada di kode.
Aturan repo bisa bilang cara kerja, tapi tidak bisa bilang apa yang diminta. Kalau kerja sama agent, tempel tiketnya utuh.

## Slide 5 · Yang selalu kurang

Saya periksa tujuh dokumen buatan agent: permintaan, aturan repo, catatan produk, dua catatan keputusan, rencana kerja, dan daftar syarat selesai.
Tiga pertanyaan, urut. Ada yang dikarang? Fakta soal kodenya benar? Ada yang wajib tapi belum ditulis?
Fakta soal kode hampir selalu benar: nama fungsi, endpoint, pesan error, bahkan lokasi file dan barisnya.
Yang selalu kurang tiga hal: batasan hal yang tidak boleh dikerjakan, alasan sebuah keputusan, dan kapan manusia harus setuju.
Enam dari tujuh harus saya tambah. Jadi waktu paling berguna buat menilai kerja agent bukan buat cek yang sudah ditulis, tapi buat cari yang belum ditulis.

## Slide 6 · Laporan bukan bukti

Agent lapor semua test lulus, laporannya rapi. Tapi saya tidak mau pegang laporan saja.
Dua hal saya temukan. Pertama, kegagalan test pertama ternyata bukan karena perilaku baru, tapi salah ketik di kode test. Kedua, bukti gagal di form web tidak terekam.
Akhirnya saya ulang sendiri: file kodenya dibalikin, test dijalankan, baru kelihatan test form web gagal.
Ini soal siapa yang tanda tangan di persetujuan. Dia harus lihat buktinya sendiri.

## Slide 7 · Bukti yang saya pegang

Ini bukti yang saya pegang. Namanya uji sabotase. Kedengarannya berlebihan, tapi murah.
Saya matikan pemeriksaan nama di dua tempat: API dan form web. Lalu test saya jalankan.
Tiga test API gagal, satu test form gagal. Setelah dikembalikan, semua lulus lagi.
Artinya, kalau aturan ini kehapus karena refactor atau salah merge, test bakal nangkap. Ini yang bikin saya berani setuju sama kode buatan agent.
Di lampiran nanti saya tunjukkan potongan kodenya, kalau ada yang mau lihat detail.

## Slide 8 · Tiga hal untuk dipakai besok

Tiga hal yang bisa langsung dipakai tim.
Pertama, pull request nomor tiga. Empat file: kode API, test API, validasi form, dan test form, ditambah dokumen permintaan dan rencana kerja.
Kedua, AGENTS.md. Satu file di akar repo yang dibaca agent sebelum kerja: perintah test wajib, aturan kerja, larangan, dan konvensi kode.
Ketiga, dokumen syarat selesai dan daftar pertanyaan review.

## Slide 9 · Lampiran

Sampai sini bagian ceritanya. Enam halaman berikutnya lampiran teknis: kode, output test, dokumen permintaan, dan aturan repo.
Saya taruh di belakang supaya tidak mengganggu alur cerita. Kalau presentasinya pendek, lewati saja, karena semuanya juga ada di repo.

## Slide 10 · Tujuh baris di API

Ini kode yang berubah di API. Tujuh baris, satu tempat.
Tiga hal: ambil nama petani, buang spasi depan-belakang, kalau kosong tolak dengan 400 dan pesan yang diminta tiket.
Kenapa TrimSpace? Supaya nama yang isinya cuma spasi ikut ditolak. Kalau cuma cek panjang nol, tiga spasi masih lolos.
Perhatikan yang tidak berubah: perhitungan dosis tetap, tidak ada aturan panjang nama, tidak ada dependency baru. Library strings itu bawaan Go.

## Slide 11 · Merah dulu, baru hijau

Ini yang paling sering terlewat: test harus merah dulu.
Kotak atas: tiga test gagal, dengan pesan status 201 padahal harus 400. Artinya test-nya benar-benar menguji perilaku baru.
Setelah kode diperbaiki, hasilnya hijau, nol koma empat detik.
Waktu kelas saya sempat kejadian: kegagalan pertama karena salah ketik di kode test. Itu bukan merah yang sah. Jadi lihat alasannya, bukan cuma warnanya.

## Slide 12 · Form web

Pasangannya di form web. Empat baris.
Kenapa dua tempat? Form bisa dilewati. Orang bisa panggil API langsung pakai curl. Kalau validasi cuma di form, API tetap menerima data kosong.
Kenapa diulang di form? Supaya pengguna tahu lebih cepat.
Yang penting teksnya persis sama. Kalau beda, pengguna lihat dua pesan berbeda untuk satu kesalahan.

## Slide 13 · Syarat tiket

Ini dokumen permintaan yang dibuat agent, sebelum dan sesudah saya tambah.
Kiri: tiga permintaan dari tiket, semuanya benar. Tapi tidak ada daftar hal yang tidak boleh dikerjakan.
Kanan: lima butir di luar lingkup yang saya tambahkan. Contohnya, jangan menambah aturan panjang nama, jangan mengubah validasi lain.
Kenapa penting? Tanpa pagar, agent bisa "membantu" lebih dari yang diminta, misalnya nama maksimal lima puluh karakter, padahal tidak ada yang minta.

## Slide 14 · Aturan repo

Terakhir, aturan repo. Dua bagian ini tidak ada di panduan kelas; saya tambahkan sendiri.
Pertama, Penugasan: semua PR dan tiket punya penanggung jawab.
Kedua, Hygiene tiket: tujuh hal wajib diisi di setiap tiket, jadi bisa diurutkan dan diukur.
Panduan kelas sebenarnya mengganti AGENTS.md dengan versi standar. Versi saya dipertahankan, karena dua bagian ini dipakai lagi di Hari 2, saat agent bekerja di server.

## Slide 15 · Kalau ingin menelusuri

Ini halaman untuk dibaca setelah presentasi, bukan dibacakan.
Di repo ada log cerita, log rinci, catatan pembicara yang sedang saya baca, dan semua buktinya. Pull request nomor tiga isinya kerjaan agent plus komentar review.
Kalau ada pertanyaan soal satu bagian, biasanya jawabannya sudah ada di log.

## Slide 16 · Besok tanpa manusia

Kenapa semua ini berguna? Karena besok agent kerja sendiri.
Di Hari 2, dia tidak lagi kerja di laptop saya dengan saya di sebelahnya. Dia kerja di server, dipicu tiket, jalanin test, lalu buka pull request. Yang dia tahu cuma yang tertulis di repo.
Jadi kerjaan hari ini sebenarnya nulis petunjuk buat rekan kerja yang tidak bisa kita ajak ngobrol pas dia kerja.
Terima kasih. Saya senang bahas bagian mana pun lebih dalam.
