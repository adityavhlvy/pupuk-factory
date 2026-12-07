# Catatan pembicara · slide-hari-1.pptx

Disimpan sebagai teks supaya bisa dipulihkan kalau deck dibangun ulang. Urutannya sesuai nomor slide.

## Slide 1 · Satu tiket. Sampai merge.

Ini kode yang berubah. Cuma tujuh baris, dan semuanya di satu tempat.
Tiga hal yang dilakukan: ambil nama petani, buang spasi di depan dan belakang, lalu kalau hasilnya kosong, tolak dengan status 400 dan pesan yang diminta tiket.
Kenapa pakai TrimSpace? Supaya nama yang isinya cuma spasi ikut ditolak. Kalau cuma cek panjang nol, nama berisi tiga spasi masih lolos.
Perhatikan juga yang tidak berubah. Perhitungan dosis tetap di tempatnya. Tidak ada aturan baru soal panjang nama atau huruf besar-kecil, karena itu di luar lingkup tiket.

## Slide 2 · Pertanyaannya bukan kecepatan

Ini yang paling sering terlewat: test harus merah dulu.
Di kotak atas, tiga test gagal: nama tidak dikirim, nama kosong, dan nama hanya spasi. Pesannya sama: status 201, padahal harus 400. Artinya test-nya benar-benar menguji perilaku baru, bukan cuma lulus karena kode lamanya sudah begitu.
Setelah kode diperbaiki, dijalankan lagi, hasilnya hijau, nol koma empat detik.
Waktu kelas saya sempat kejadian: kegagalan pertama ternyata karena salah ketik di kode test. Itu bukan merah yang sah, dan saya ulang. Jadi yang perlu dilihat bukan cuma warna merahnya, tapi alasannya.

## Slide 3 · Konteks mengubah cara kerja

Pasangannya di form web. Empat baris: tambah nama petani ke parameter, cek kosong setelah spasi dibuang, kalau kosong kembalikan pesan, selesai.
Kenapa harus dua tempat? Karena form web bisa dilewati. Orang bisa panggil API langsung pakai curl, tanpa lewat form. Kalau validasi cuma di form, API tetap menerima data kosong.
Kenapa diulang di form? Supaya pengguna tahu lebih cepat, sebelum datanya bolak-balik ke server.
Yang penting: teks pesannya persis sama. Kalau beda, pengguna lihat dua pesan berbeda untuk satu kesalahan.

## Slide 4 · Tujuh baris yang berubah di API

Ini bukti yang saya pegang. Namanya uji sabotase. Kedengarannya berlebihan, tapi caranya murah.
Saya matikan pemeriksaan nama petani di dua tempat dengan nambahin kondisi palsu di depannya. Lalu test saya jalankan.
Hasilnya: tiga test di API gagal, satu test di form web gagal. Setelah kodenya dikembalikan, semua lulus lagi: tujuh lulus, nol gagal.
Artinya, kalau suatu hari aturan ini kehapus karena refactor atau salah merge, test bakal nangkap. Ini yang bikin saya berani setuju sama kode buatan agent.
Dua angka pendukung: pemeriksaan otomatis di server lulus lima belas kali, dan tiket pindah ke selesai satu menit dua puluh lima detik setelah pull request dibuka.

## Slide 5 · Merah dulu, baru hijau

Selamat pagi. Hari ini saya mau cerita soal satu hari saya kerja bareng satu AI agent. Kerjanya cuma satu tiket, namanya PPK-1, di aplikasi pupuk.
Masalahnya, aplikasi masih menerima data tanpa nama petani, jadi riwayatnya isinya "tanpa nama" terus. Tiketnya minta tiga hal: API menolak nama kosong, data yang ada namanya tetap diterima, dan form web menolak sebelum dikirim.
Yang saya kejar bukan susahnya kode, tapi satu pertanyaan: kapan hasil kerja agent boleh kita percaya? Saya butuh sekitar delapan menit.

## Slide 6 · Form web: empat baris

Kita semua sudah pakai AI buat nulis kode. Biasanya bentuknya copilot: AI kasih saran baris, kita yang ngetik dan memutuskan.
Agent lain. Dia dikasih akses ke folder proyek: bisa baca file, jalanin perintah, dan langsung ubah kode. Hari itu agent yang nulis kode, jalanin test, commit, sampai buka pull request.
Begitu agent bisa ngerjain hampir semua langkah, pertanyaannya berubah. Bukan lagi bagaimana menyuruh AI, tapi kapan hasilnya layak dipercaya.

## Slide 7 · Tanpa tiket, agent menebak

Temuan pertama dari percobaan sederhana. Dua folder dari kode yang sama, lalu permintaan yang sama dikirim ke dua agent: tolak nama kosong.
Folder pertama bersih, tanpa aturan tim. Folder kedua berisi aturan: AGENTS.md, catatan produk, dan catatan keputusan arsitektur.
Kodenya sama persis. Empat file, dua puluh tiga baris, pesan error sama. Kalau cuma lihat diff, dua-duanya tidak bisa dibedakan.
Bedanya di cara kerja. Yang pakai aturan nulis test dulu, jalanin, dan test itu gagal: status 201, padahal harusnya 400. Baru setelah itu kodenya diperbaiki.
Kenapa penting? Test yang tidak pernah gagal belum membuktikan apa-apa.

## Slide 8 · Yang selalu kurang

Tapi ada yang aneh. Dua-duanya nulis pesan "tidak boleh kosong", padahal tiket minta "wajib diisi".
Sebabnya sepele dan sering kejadian: tidak ada yang baca tiket. Saya cuma kirim permintaan pendek, jadi mereka menebak kalimatnya dari pesan yang sudah ada di kode.
Aturan repo bisa bilang cara kerja, tapi tidak bisa bilang apa yang diminta. Kalau kerja sama agent, tempel tiketnya utuh. Jangan diringkas.

## Slide 9 · Laporan bukan bukti

Saya periksa tujuh dokumen buatan agent: permintaan, aturan repo, catatan produk, dua catatan keputusan, rencana kerja, dan daftar syarat selesai.
Tiga pertanyaan, urut. Ada yang dikarang? Fakta soal kodenya benar? Ada yang wajib tapi belum ditulis?
Hasilnya di luar dugaan. Fakta soal kode hampir selalu benar: nama fungsi, endpoint, pesan error, bahkan lokasi file dan barisnya.
Yang selalu kurang tiga hal: batasan hal yang tidak boleh dikerjakan, alasan sebuah keputusan, dan kapan manusia harus setuju.
Enam dari tujuh harus saya tambah. Jadi waktu paling berguna buat menilai kerja agent bukan buat cek yang sudah ditulis, tapi buat cari yang belum ditulis.

## Slide 10 · Bukti yang saya pegang

Agent lapor semua test lulus, laporannya rapi. Tapi saya tidak mau pegang laporan saja.
Dua hal saya temukan. Pertama, kegagalan test pertama ternyata bukan karena perilaku baru, tapi salah ketik di kode test. Itu bukan bukti yang sah. Kedua, bukti gagal di form web tidak terekam di laporan.
Akhirnya saya ulang sendiri. File kodenya dibalikin ke versi lama, test dijalankan, dan baru kelihatan test di form web gagal.
Ini bukan soal agent tidak bisa dipercaya. Ini soal siapa yang tanda tangan di persetujuan. Dia harus lihat buktinya sendiri.

## Slide 11 · Tiga hal untuk dipakai besok

Tiga hal yang bisa langsung dipakai tim.
Pertama, pull request nomor tiga. Isinya empat file: kode API, test API, validasi form, dan test form, ditambah dokumen permintaan dan rencana kerja. Di repo juga ada formulir review yang saya isi sendiri.
Kedua, file AGENTS.md. Satu file di akar repo yang dibaca agent sebelum kerja. Isinya perintah test yang wajib lulus, aturan kerja, enam larangan, dan konvensi kode. Mau dipakai di tim? Salin, lalu ganti bagian penugasan.
Ketiga, dokumen syarat selesai dan daftar pertanyaan review. Sepuluh syarat sebelum pull request boleh digabung.

## Slide 12 · Kalau ingin menelusuri sendiri

Slide ini buat dibaca setelah presentasi, bukan dibacakan.
Semua yang saya sebut bisa dicek sendiri. Di folder docs/hari-1 ada log cerita, log rinci, slide ini, dan semua buktinya. Pull request nomor tiga isinya kerjaan agent plus komentarnya. Formulir review ada di folder review. Rencana kerja PPK-2 dan hasil test merah-hijau ada di folder bukti.

## Slide 13 · Besok tanpa manusia di samping

Kenapa semua ini berguna? Karena besok agent kerja sendiri.
Di Hari 2, agent tidak lagi kerja di laptop saya dengan saya di sebelahnya. Dia kerja di server, dipicu tiket, jalanin test, lalu buka pull request. Tidak ada yang bisa menegur dia di tengah jalan. Yang dia tahu cuma yang tertulis di repo.
Jadi kerjaan hari ini sebenarnya nulis petunjuk buat rekan kerja yang tidak bisa kita ajak ngobrol pas dia kerja. Yang tidak kita tulis hari ini, besok dia tidak tahu.
Terima kasih. Saya senang bahas bagian mana pun lebih dalam.
