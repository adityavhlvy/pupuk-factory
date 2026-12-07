# Dokumen Requirements: PPK-1 Nama petani wajib diisi

## Pendahuluan

Saat ini `POST /rekomendasi` menerima permintaan tanpa nama petani, sehingga riwayat rekomendasi menampilkan "(tanpa nama)". Fitur ini mewajibkan field `nama_petani` pada API dan pada form web. Cakupan terbatas pada kriteria penerimaan tiket PPK-1. Tidak ada aturan validasi baru di luar yang tertulis di dokumen ini.

## Glosarium

- **Sistem**: gabungan API (`api-go`) dan aplikasi web (`web-react`) pada repositori pupuk-factory.
- **API**: layanan HTTP di `api-go` yang melayani `POST /rekomendasi`.
- **Form web**: formulir input rekomendasi pada aplikasi web di `web-react`.
- **nama_petani**: field JSON pada body `POST /rekomendasi` yang berisi nama petani.
- **Nama kosong**: nilai `nama_petani` yang tidak ada (field tidak dikirim), berupa string `""`, atau hanya berisi spasi.
- **Data lain valid**: field `komoditas`, `luas_ha`, dan `hara_tanah` memenuhi aturan validasi yang sudah berlaku.
- **Pesan error nama**: teks persis `Nama petani wajib diisi`.

## Requirements

### Requirement 1: API menolak nama petani kosong

**User Story:** Sebagai pengelola riwayat rekomendasi, saya ingin API menolak permintaan tanpa nama petani, agar riwayat tidak berisi "(tanpa nama)".

#### Kriteria Penerimaan

1. KETIKA klien mengirim `POST /rekomendasi` tanpa field `nama_petani`, MAKA Sistem HARUS menjawab status 400 dengan body `{"error": "Nama petani wajib diisi"}`.
2. KETIKA klien mengirim `POST /rekomendasi` dengan `nama_petani` berisi `""`, MAKA Sistem HARUS menjawab status 400 dengan body `{"error": "Nama petani wajib diisi"}`.
3. KETIKA klien mengirim `POST /rekomendasi` dengan `nama_petani` yang hanya berisi spasi, MAKA Sistem HARUS menjawab status 400 dengan body `{"error": "Nama petani wajib diisi"}`.

### Requirement 2: API tetap menerima nama petani yang terisi

**User Story:** Sebagai petugas, saya ingin permintaan dengan nama petani terisi tetap diterima, agar alur rekomendasi yang sudah ada tidak berubah.

#### Kriteria Penerimaan

1. KETIKA klien mengirim `POST /rekomendasi` dengan `nama_petani` terisi (misalnya `"Pak Tani"`) dan data lain valid, MAKA Sistem HARUS menjawab status 201.

### Requirement 3: Form web menolak nama kosong

**User Story:** Sebagai petugas yang memakai form web, saya ingin form memberi tahu saya sebelum mengirim jika nama petani kosong, agar saya langsung bisa memperbaikinya.

#### Kriteria Penerimaan

1. KETIKA pengguna mengirim Form web dengan nama petani kosong, MAKA Sistem HARUS menampilkan pesan `Nama petani wajib diisi`.
2. KETIKA pengguna mengirim Form web dengan nama petani kosong, MAKA Sistem HARUS tidak mengirim permintaan ke `POST /rekomendasi`.

## Out of Scope (Di luar lingkup)

1. Aturan tambahan nama petani: batas panjang, karakter yang diizinkan (mis. hanya huruf), huruf besar/kecil, keunikan nama.
2. Validasi `komoditas`, `luas_ha`, dan `hara_tanah` tidak berubah.
3. Endpoint lain (`GET /health`, `GET /rekomendasi/{id}`, `GET /ringkasan`) tidak berubah.
4. Data lama yang tersimpan dengan nama kosong ("(tanpa nama)") tidak diubah atau dihapus.
5. Tata letak form, posisi pesan, dan validasi real-time saat mengetik tidak termasuk; pesan cukup muncul saat form dikirim.
