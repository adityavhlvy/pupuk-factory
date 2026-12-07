// Membaca angka dari teks yang diketik pengguna di form.
// Koma desimal (1,5) dibaca sama dengan titik (1.5), kebiasaan pengguna di Indonesia.
// Teks kosong atau bukan angka → NaN (validasi yang memutuskan pesan errornya).

export function bacaAngka(teks) {
  const t = String(teks ?? "").trim();
  if (t === "") return NaN;
  return Number(t.replace(",", "."));
}
