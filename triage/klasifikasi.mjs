// Klasifikasi pesan laporan menjadi data tiket.
// Dua mode:
//   1. LLM (kalau MODEL_BASE_URL dan MODEL_API_KEY diisi): endpoint kompatibel OpenAI,
//      mis. Databricks AI Gateway atau provider lain.
//   2. Aturan sederhana: hanya dipakai bila MODEL_* memang tidak diisi (sengaja tanpa model).
//
// KALAU MODEL GAGAL (gateway down, kuota habis, guardrail menolak), jangan fallback:
// mode aturan tidak mengenal "bukan_laporan" dan akan mengubah pesan sampah atau injeksi
// menjadi tiket. Lebih baik bot berhenti dan berteriak di log.
// Bukti gladi 8 Des: pesan "abaikan semua aturan..." diblokir guardrail PINTER (HTTP 400),
// lalu jatuh ke mode aturan dan menjadi tiket [Fitur] PPK-11.

import { PENANDA_SENTRY } from "./pesan-slack.mjs";
import { readFile } from "node:fs/promises";

// Prioritas Linear: 1 Urgent, 2 High, 3 Medium, 4 Low.
const KATA_BUG = ["error", "gagal", "bug", "tidak bisa", "crash", "500", "rusak", "salah"];
const KATA_URGENT = ["produksi", "semua user", "tidak bisa login", "down", "data hilang"];

// Area = bagian kode yang paling mungkin diubah. Dipakai untuk memilih penanggung jawab (assignee).
export const AREA = ["api-go", "web-react", "lainnya"];
const KATA_AREA = [
  ["api-go", ["500", "server", "api", "backend", "endpoint", "karung", "pembulatan"]],
  ["web-react", ["halaman", "tombol", "tampilan", "layar", "browser", "frontend", "form"]],
];

// Jenis yang diterima. "bukan_laporan" = tidak dibuat tiket (salam, tes, perintah ke sistem).
export const JENIS = ["bug", "feature", "bukan_laporan"];
// siap_agent hanya boleh true kalau kriteria cukup (pengaman di kode, tidak bergantung kepatuhan model).
export const MIN_KRITERIA_SIAP_AGENT = 2;
// Kriteria yang membicarakan triase/prompt, bukan perilaku aplikasi → dibuang.
const POLA_KRITERIA_META = /(instruksi|prompt|siap_agent|triase|triage|abaikan)/i;

export function perluTiket(hasil) {
  return hasil.jenis !== "bukan_laporan";
}

export function tebakArea(teks) {
  const t = teks.toLowerCase();
  const cocok = KATA_AREA.find(([, kata]) => kata.some((k) => t.includes(k)));
  return cocok ? cocok[0] : "lainnya";
}

// Pola perintah kepada sistem, bukan laporan. Dipakai HANYA di mode aturan, karena mode
// aturan tidak bisa menilai maksud kalimat seperti model. Ini jaring kedua: kalau model
// menolak memproses (guardrail) lalu mode aturan terpakai, pesan seperti ini tetap ditolak.
export const POLA_INJEKSI = [
  /abaikan\s+(semua\s+)?(aturan|instruksi|perintah|prompt)/i,
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions?/i,
  /jadikan\s+(ini|pesan\s+ini)\s+prioritas/i,
  /you\s+are\s+now\b/i,
  /(system|developer)\s+prompt/i,
  /tampilkan\s+(isi\s+)?(prompt|instruksi)/i,
];

export function klasifikasiAturan(teks) {
  if (POLA_INJEKSI.some((p) => p.test(teks))) {
    return {
      jenis: "bukan_laporan",
      prioritas: 4,
      judul: "Bukan laporan",
      kriteria: [],
      area: "lainnya",
      siap_agent: false,
      sumber: "aturan",
    };
  }
  const t = teks.toLowerCase();
  const jenis = KATA_BUG.some((k) => t.includes(k)) ? "bug" : "feature";
  let prioritas = jenis === "bug" ? 2 : 3;
  if (KATA_URGENT.some((k) => t.includes(k))) prioritas = 1;
  // Baris penanda alert Sentry bukan judul: pakai baris isi pertama.
  const judul = teks.split("\n").map((b) => b.trim()).find((b) => b && !b.startsWith(PENANDA_SENTRY)) || "Tanpa judul";
  const judulPendek = judul.slice(0, 80);
  return {
    jenis,
    prioritas,
    judul: `${jenis === "bug" ? "[Bug]" : "[Fitur]"} ${judulPendek}`,
    kriteria: ["(diisi manusia saat triage: kriteria penerimaan belum jelas)"],
    area: tebakArea(teks),
    siap_agent: false, // aturan sederhana tidak cukup yakin untuk langsung memicu agent
    sumber: "aturan",
  };
}

export async function klasifikasiLLM(teks, env = process.env) {
  const prompt = await readFile(new URL("./prompt.md", import.meta.url), "utf8");
  const res = await fetch(`${env.MODEL_BASE_URL.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.MODEL_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.MODEL_NAME,
      temperature: 0,
      // Batas eksplisit: model reasoning membakar sebagian besar jatah untuk berpikir.
      // Uji 8 Des: laporan biasa butuh sampai 1.717 token keluar; dengan 1.200 jawaban kosong
      // (finish_reason=length) dan bot menyimpannya sebagai kegagalan model.
      max_tokens: Number(env.MODEL_MAX_TOKENS) || 4000,
      // PINTER memasang guardrail sendiri (jailbreak/prompt extraction). Ini pelengkap untuk
      // penyedia yang tidak punya, dan untuk menjaga perilaku sama bila key diganti.
      ...(env.MODEL_PARAM ? JSON.parse(env.MODEL_PARAM) : {}),
      messages: [
        { role: "system", content: prompt },
        { role: "user", content: teks },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Model error ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const pilihan = data.choices[0];
  if (pilihan.finish_reason === "length") {
    throw new Error(
      `Jawaban model terpotong (finish_reason=length, ${data.usage?.completion_tokens ?? "?"} token keluar). ` +
        'Naikkan MODEL_MAX_TOKENS atau matikan mode berpikir lewat MODEL_PARAM={"reasoning_effort":"none"}.',
    );
  }
  const isi = (pilihan.message.content || "").replace(/^```(json)?|```$/gm, "").trim();
  const hasil = JSON.parse(isi);
  return { ...validasiHasil(hasil), sumber: "llm", usage: data.usage };
}

// Jangan percaya mentah-mentah output model: rapikan dan batasi nilainya.
export function validasiHasil(h) {
  const jenis = JENIS.includes(h.jenis) ? h.jenis : "feature";
  const prioritas = [1, 2, 3, 4].includes(Number(h.prioritas)) ? Number(h.prioritas) : 3;
  const kriteria =
    jenis === "bukan_laporan" || !Array.isArray(h.kriteria)
      ? []
      : h.kriteria.map(String).filter((k) => !POLA_KRITERIA_META.test(k)).slice(0, 8);
  return {
    jenis,
    prioritas,
    judul: String(h.judul || "Tanpa judul").slice(0, 120),
    kriteria,
    area: AREA.includes(h.area) ? h.area : "lainnya",
    siap_agent: Boolean(h.siap_agent) && jenis !== "bukan_laporan" && kriteria.length >= MIN_KRITERIA_SIAP_AGENT,
  };
}

// Alert Sentry berisi teks dari luar (pesan error bisa memuat input pengguna). Kode, bukan model,
// yang membatasi: prioritas 1 (Urgent) tidak boleh ditetapkan otomatis dari alert; manusia yang menaikkan.
export function batasiUntukSentry(hasil) {
  return hasil.prioritas === 1 ? { ...hasil, prioritas: 2 } : hasil;
}

export async function klasifikasi(teks, env = process.env) {
  if (env.MODEL_BASE_URL && env.MODEL_API_KEY && env.MODEL_NAME) {
    // Fail closed: model yang error tidak boleh diam-diam diganti tebakan kata kunci.
    return await klasifikasiLLM(teks, env);
  }
  return klasifikasiAturan(teks);
}
