// Format tampilan riwayat rekomendasi.

// formatKarung: { urea: 13, sp36: 4, kcl: 3 } → "Urea 13 karung · SP-36 4 karung · KCl 3 karung".
export function formatKarung(karung) {
  if (!karung) return "";
  return `Urea ${karung.urea} karung · SP-36 ${karung.sp36} karung · KCl ${karung.kcl} karung`;
}
