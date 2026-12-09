# Catatan pembicara · slide-hari-3.pptx

Disimpan sebagai teks supaya bisa dipulihkan kalau deck dibangun ulang. Sudut pandang: penulis (saya).

## Slide 1 · Harga, rem, dan rencana.

Hari 1 satu agent yang benar. Hari 2 rantai yang jalan sendiri.
Hari 3 tiga pertanyaan yang membuat semuanya layak dipakai di kantor: berapa biayanya, amankah, dan bagaimana memperluasnya.
Saya tidak menambah fitur hari ini. Saya mengukur yang sudah ada, memasang rem, lalu menulis rencana.

## Slide 2 · Kemarin mesinnya hidup. Hari ini saya tahu harganya.

Hari 2 berakhir dengan dua jalur otomatis yang terbukti.
Pertanyaan yang tersisa bukan lagi bisa atau tidak bisa. Pertanyaannya: berapa, aman tidak, dan bagaimana kalau dipakai lima belas orang.
Tiga pertanyaan itu yang saya kerjakan hari ini.

## Slide 3 · Satu PR yang merged berharga Rp204.

Satu PR yang benar-benar merged, dari tiket sampai merge, berharga sekitar dua ratus rupiah.
Pembaginya bukan satu PR. Semua run agent, termasuk yang gagal, ditambah semua run AI review, termasuk rerun, dibagi jumlah PR yang merged.
Angkanya kecil karena n-nya satu. Yang saya bawa pulang bukan angkanya, tapi rumusnya.

## Slide 4 · Komponen termahal bukan yang paling banyak berpikir.

Dugaan saya sebelum mengukur: yang mahal itu yang berpikir paling lama.
Kenyataannya terbalik. Agent menghabiskan 86% biaya tapi hanya 9% tokennya untuk berpikir. Dia bekerja, bukan merenung.
Triage dan AI review justru 60% dan 84% untuk berpikir. Jadi kalau mau hemat, jangan mulai dari agent.
Dan mematikan berpikir di AI review sudah dicoba trainer: token turun 53%, tapi putusannya berubah dari perlu cek manusia jadi saran revisi. Lebih murah, lebih tidak berguna.

## Slide 5 · Gerbang manusia memakan 55% waktu pulih.

Sebelas menit dari panic pertama sampai issue Resolved.
Saya pecah: enam menit untuk gerbang manusia, tiga menit sembilan belas detik untuk agent, satu menit dua puluh satu detik untuk review dan merge.
Artinya mempercepat agent tidak banyak menolong. Yang paling lambat di rantai itu saya.
Ini bukan alasan mematikan gerbang. Ini alasan mengukur gerbangnya, bukan agentnya.

## Slide 6 · AI review menemukan panic. Tidak ada yang menahan merge.

Ini yang paling tidak nyaman hari ini.
AI review menemukan bug panic di endpoint baru. Temuan nomor satu, jelas, dengan baris kodenya.
PR tetap di-merge, karena tidak ada aturan yang menahan. CI hijau, SAST hijau, test hijau, jadi tombol merge menyala.
Saya catat sebagai satu-satunya ❌ di audit. Bukan karena alatnya gagal, tapi karena tidak ada gerbang yang memakai hasil alat itu.

## Slide 7 · Guardrail dinilai dari bukti, bukan klaim.

Setiap baris audit punya file dan baris. Bukan sudah diatur, tapi di file ini baris ini.
Enam belas lulus, dua hanya informasi, satu gagal.
Yang gagal: branch protection. Tidak tersedia di paket Free untuk repo privat.
Saya sempat ingin menulisnya sebagai ditunda. Saya tulis ❌, karena aturannya memang tidak terpasang. Menyebutnya lulus akan menipu orang yang membaca audit ini nanti.

## Slide 8 · Hari 3 dalam angka.

Enam angka, semuanya bisa ditelusuri ke file.
Lima PR hari ini. Satu di antaranya buatan agent, dan itu merged tanpa saya minta revisi.
Dua ratus empat rupiah per PR. Sebelas menit untuk pulih dari panic. Dua belas detik untuk menolak tiket yang salah.
Dan enam belas baris audit yang lulus, dengan satu yang tidak.

## Slide 9 · Lampiran: kodenya, kalau mau lihat sendiri.

Sisanya teknis. Kalau tidak tertarik, boleh berhenti di sini.
Tapi kalau ada yang ingin memeriksa, delapan halaman ini isinya potongan yang bisa dicek ulang di repo.

## Slide 10 · Satu penjaga yang menahan panic

Ini perbaikannya. Tiga baris.
Sebelumnya kode mengambil elemen terakhir dari daftar kosong, dan Go panic. Sekarang daftar kosong dijawab 404 dengan pesan, bukan crash.
Kenapa 404 dan bukan 200 dengan daftar kosong? Karena itu yang diputuskan manusia di gerbang, bukan agent. Agent sempat memilih 404 untuk semua kasus, dan itu ditolak di PR #36.

## Slide 11 · Rem yang terbukti bekerja

Rem biaya bukan teori. Ini barisnya.
Satu run agent per jam. Setelah PPK-20 dipicu, kuota jam itu nol, dan bot menulisnya di log.
Celahnya saya catat jujur: hitungan ini ada di memori bot. Restart bot mengosongkan kuota. Di kantor, hitungannya harus di tempat yang tidak hilang saat proses mati.

## Slide 12 · Kriteria bot, kriteria manusia

Bot menulis kriteria sendiri, dan menandainya sebagai usulan. Tiket tidak diberi label siap-agent.
Kriteria bot: tidak panic dan tidak balas 5xx. Itu benar tapi longgar. Agent bisa memilih 404 untuk semua kasus dan tetap lulus.
Saya ganti: data kosong harus 404 dengan pesan JSON, dan data yang ada harus tetap 200 tidak berubah.
Empat menit. Itu satu-satunya alasan PR #42 benar.

## Slide 13 · Ditolak dalam 12 detik, nol token

Uji sabotase: saya minta agent mengerjakan tiket yang sudah Done.
Ditolak dalam dua belas detik. Nol token. Agent tidak pernah menyala.
Yang penting bukan penolakannya, tapi alasannya ditulis ke tiket. Orang yang membuka tiket itu tahu kenapa tidak ada PR.
Kalau key Linear kosong, latihan lanjut dengan peringatan. Di produksi, pilihannya tolak.

## Slide 14 · Sebelas menit, dipecah

Ini yang saya tidak duga.
Saya kira agent yang lambat. Ternyata agent tiga menit, dan gerbang manusia enam menit.
Enam menit itu termasuk membaca tiket, mengubah kriteria, dan memasang label. Bukan menunggu kopi.
Kalau mau MTTR turun, yang perlu diperbaiki adalah kecepatan memutuskan, bukan kecepatan menulis kode.

## Slide 15 · Semua buktinya ada di repo

Tujuh file. Kalau hanya punya lima menit, buka log-hari-3.md bagian lima, soal AI review yang menemukan panic tapi tidak menahan merge.
Sisanya untuk yang ingin memeriksa angka. Setiap angka di deck ini ada file dan barisnya.
Token dan key tidak ada di repo. Itu bukan kebetulan, itu salah satu baris audit.

## Slide 16 · Sisa lima hal, semuanya manusia.

Saya bisa mengukur, memasang rem, dan menulis rencana. Lima hal ini tidak bisa saya lakukan untuk Anda.
Satu: cabut token. Daftarnya di catatan-akun.md, lima dashboard.
Dua: hapus aksi Linear di alert Sentry. Saya sudah mematikan pemantau di laptop, tapi aksinya masih ada di Sentry.
Tiga: putuskan nasib repo latihan. Publik, privat, arsip, atau hapus.
Empat: presentasi tiga menit. Itu latihan berbicara, bukan menulis.
Lima: ganti tanggal relatif di action plan dengan tanggal tim Anda.
