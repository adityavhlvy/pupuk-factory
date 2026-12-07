# Product

## Purpose
Aplikasi rekomendasi dosis pupuk (latihan, angka FIKTIF). Sumber: AGENTS.md, README.md.

## Fungsi
Petani mengisi data lahan, sistem menghitung dosis Urea, SP-36, KCl (kg) dan jumlah karung 50 kg (api-go/dosis.go).

## Input
- nama_petani (api-go/store.go)
- komoditas: padi, jagung, kedelai (api-go/dosis.go)
- luas_ha (api-go/store.go)
- hara_tanah n, p, k: rendah, sedang, tinggi (api-go/dosis.go)

## Output
- id, dosis (urea_kg, sp36_kg, kcl_kg), karung (urea, sp36, kcl) (api-go/store.go)
- Ringkasan: jumlah, total luas, total dan rata-rata Urea (api-go/handler.go)

## Aturan bisnis
- dosis = dosis dasar per ha x faktor hara x luas, dibulatkan ke kg terdekat (api-go/dosis.go)
- Faktor hara: rendah 1,25; sedang 1,0; tinggi 0,75 (api-go/dosis.go)
- Dosis dasar per ha: padi 250/100/75, jagung 300/150/100, kedelai 50/100/75 (api-go/dosis.go)
- Karung 50 kg dibulatkan ke atas (api-go/dosis.go: jumlahKarung)
- Data disimpan di memori, hilang saat restart (api-go/store.go)

## Data sensitif
- nama_petani adalah data pribadi, dilarang masuk log (AGENTS.md)
- Jangan tulis secret, token, API key di kode, test, log (AGENTS.md)
