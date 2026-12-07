# Product

Aplikasi rekomendasi dosis pupuk. Angka dosis FIKTIF (AGENTS.md).
Menghitung dosis Urea, SP-36, KCl (kg) dan jumlah karung 50 kg (api-go/dosis.go).

## Input (api-go/store.go, api-go/dosis.go)
- nama_petani, komoditas (padi, jagung, kedelai), luas_ha
- hara_tanah n, p, k: rendah, sedang, tinggi

## Aturan bisnis
- dosis = dosis dasar per ha x faktor hara x luas, dibulatkan ke kg terdekat (api-go/dosis.go: hitungDosis)
- Jumlah karung 50 kg dibulatkan ke atas (api-go/dosis.go: jumlahKarung)
- Data hanya di memori, hilang saat restart (api-go/store.go)
- nama_petani = data pribadi, tidak boleh ke log (AGENTS.md, bagian Dilarang)
