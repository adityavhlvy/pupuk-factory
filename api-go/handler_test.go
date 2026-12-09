package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func kirim(t *testing.T, h http.Handler, method, path, body string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(method, path, strings.NewReader(body))
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	return rec
}

func TestHealth(t *testing.T) {
	rec := kirim(t, NewRouter(NewStore()), http.MethodGet, "/health", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
}

func TestBuatRekomendasi(t *testing.T) {
	h := NewRouter(NewStore())
	body := `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":2,"hara_tanah":{"n":"rendah","p":"sedang","k":"tinggi"}}`
	rec := kirim(t, h, http.MethodPost, "/rekomendasi", body)
	if rec.Code != http.StatusCreated {
		t.Fatalf("status = %d, ingin 201; body %s", rec.Code, rec.Body)
	}
	var r Rekomendasi
	if err := json.NewDecoder(rec.Body).Decode(&r); err != nil {
		t.Fatal(err)
	}
	ingin := Dosis{UreaKg: 625, SP36Kg: 200, KClKg: 113}
	if r.ID != 1 || r.Dosis != ingin {
		t.Errorf("hasil = id %d dosis %+v, ingin id 1 dosis %+v", r.ID, r.Dosis, ingin)
	}
	if r.Karung != (Karung{Urea: 13, SP36: 4, KCl: 3}) {
		t.Errorf("karung = %+v", r.Karung)
	}
}

func TestRingkasanTanpaData(t *testing.T) {
	rec := kirim(t, NewRouter(NewStore()), http.MethodGet, "/ringkasan", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200 (bukan panic/500)", rec.Code)
	}
	var r Ringkasan
	_ = json.NewDecoder(rec.Body).Decode(&r)
	if r != (Ringkasan{}) {
		t.Errorf("ringkasan = %+v, ingin semua nol", r)
	}
}

func TestBuatRekomendasiDitolak(t *testing.T) {
	kasus := []struct {
		nama  string
		body  string
		pesan string
	}{
		{"bukan JSON", `halo`, "body harus JSON"},
		{"nama petani tidak dikirim", `{"komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Nama petani wajib diisi"},
		{"nama petani string kosong", `{"nama_petani":"","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Nama petani wajib diisi"},
		{"nama petani hanya spasi", `{"nama_petani":"   ","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Nama petani wajib diisi"},
		{"komoditas tidak dikenal", `{"nama_petani":"Pak Tani","komoditas":"tebu","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`, "Komoditas harus padi, jagung, atau kedelai"},
		{"hara salah", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"x","p":"sedang","k":"sedang"}}`, "Hara tanah N, P, dan K harus rendah, sedang, atau tinggi"},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", k.body)
			if rec.Code != http.StatusBadRequest {
				t.Fatalf("status = %d, ingin 400", rec.Code)
			}
			var e map[string]string
			_ = json.NewDecoder(rec.Body).Decode(&e)
			if e["error"] != k.pesan {
				t.Errorf("error = %q, ingin %q", e["error"], k.pesan)
			}
		})
	}
}

func TestBuatRekomendasiNamaTerisiDiterima(t *testing.T) {
	body := `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`
	rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", body)
	if rec.Code != http.StatusCreated {
		t.Fatalf("status = %d, ingin 201; body %s", rec.Code, rec.Body)
	}
}

func TestBuatRekomendasiLuasHarusLebihDariNol(t *testing.T) {
	kasus := []struct {
		nama string
		body string
	}{
		{"luas nol", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":0,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`},
		{"luas negatif", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":-2,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", k.body)
			if rec.Code != http.StatusBadRequest {
				t.Fatalf("status = %d, ingin 400; body %s", rec.Code, rec.Body)
			}
			var e map[string]string
			_ = json.NewDecoder(rec.Body).Decode(&e)
			if e["error"] != "Luas lahan harus lebih dari 0" {
				t.Errorf("error = %q, ingin %q", e["error"], "Luas lahan harus lebih dari 0")
			}
		})
	}
}

func TestBuatRekomendasiLuasPecahanDiterima(t *testing.T) {
	body := `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1.5,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`
	rec := kirim(t, NewRouter(NewStore()), http.MethodPost, "/rekomendasi", body)
	if rec.Code != http.StatusCreated {
		t.Fatalf("status = %d, ingin 201; body %s", rec.Code, rec.Body)
	}
}

func TestAmbilRekomendasi(t *testing.T) {
	h := NewRouter(NewStore())
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Bu Sari","komoditas":"jagung","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)

	rec := kirim(t, h, http.MethodGet, "/rekomendasi/1", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
	if rec := kirim(t, h, http.MethodGet, "/rekomendasi/abc", ""); rec.Code != http.StatusBadRequest {
		t.Errorf("id bukan angka: status = %d, ingin 400", rec.Code)
	}
	if rec := kirim(t, h, http.MethodGet, "/rekomendasi", ""); rec.Code != http.StatusOK {
		t.Errorf("daftar: status = %d, ingin 200", rec.Code)
	}
}

func TestAmbilRekomendasiTidakDitemukan(t *testing.T) {
	h := NewRouter(NewStore())
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Bu Sari","komoditas":"jagung","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)

	rec := kirim(t, h, http.MethodGet, "/rekomendasi/1", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("id ada: status = %d, ingin 200", rec.Code)
	}

	rec = kirim(t, h, http.MethodGet, "/rekomendasi/99", "")
	if rec.Code != http.StatusNotFound {
		t.Fatalf("id tidak ada: status = %d, ingin 404; body %s", rec.Code, rec.Body)
	}
	var e map[string]string
	_ = json.NewDecoder(rec.Body).Decode(&e)
	if e["error"] != "Rekomendasi tidak ditemukan" {
		t.Errorf("error = %q, ingin %q", e["error"], "Rekomendasi tidak ditemukan")
	}
}

func TestRingkasan(t *testing.T) {
	h := NewRouter(NewStore())
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Pak Tani","komoditas":"padi","luas_ha":1,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)
	kirim(t, h, http.MethodPost, "/rekomendasi", `{"nama_petani":"Pak Tani","komoditas":"jagung","luas_ha":1.5,"hara_tanah":{"n":"sedang","p":"sedang","k":"sedang"}}`)

	rec := kirim(t, h, http.MethodGet, "/ringkasan", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
	var r Ringkasan
	_ = json.NewDecoder(rec.Body).Decode(&r)
	ingin := Ringkasan{JumlahRekomendasi: 2, TotalLuasHa: 2.5, TotalUreaKg: 700, RataRataUreaKg: 350}
	if r != ingin {
		t.Errorf("ringkasan = %+v, ingin %+v", r, ingin)
	}
}

func TestDaftarKomoditas(t *testing.T) {
	rec := kirim(t, NewRouter(NewStore()), http.MethodGet, "/komoditas", "")
	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, ingin 200", rec.Code)
	}
	var got []KomoditasInfo
	if err := json.NewDecoder(rec.Body).Decode(&got); err != nil {
		t.Fatal(err)
	}
	ingin := []KomoditasInfo{
		{Komoditas: "jagung", UreaKgPerHa: 300, SP36KgPerHa: 150, KClKgPerHa: 100},
		{Komoditas: "kedelai", UreaKgPerHa: 50, SP36KgPerHa: 100, KClKgPerHa: 75},
		{Komoditas: "padi", UreaKgPerHa: 250, SP36KgPerHa: 100, KClKgPerHa: 75},
	}
	if len(got) != len(ingin) {
		t.Fatalf("jumlah = %d, ingin %d: %+v", len(got), len(ingin), got)
	}
	for i := range ingin {
		if got[i] != ingin[i] {
			t.Errorf("urutan %d = %+v, ingin %+v", i, got[i], ingin[i])
		}
	}
}
