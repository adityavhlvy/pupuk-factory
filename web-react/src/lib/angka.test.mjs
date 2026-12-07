import { test } from "node:test";
import assert from "node:assert/strict";
import { bacaAngka } from "./angka.mjs";
import { validasiForm } from "./validasi.mjs";

test("angka bulat dan desimal titik terbaca", () => {
  assert.equal(bacaAngka("2"), 2);
  assert.equal(bacaAngka("1.5"), 1.5);
  assert.equal(bacaAngka(" 3 "), 3);
});

test("teks kosong atau bukan angka → NaN", () => {
  for (const teks of ["", "   ", "abc", undefined]) {
    assert.ok(Number.isNaN(bacaAngka(teks)), `teks = ${JSON.stringify(teks)}`);
  }
});

test("koma desimal terbaca seperti titik", () => {
  assert.equal(bacaAngka("1,5"), 1.5);
  assert.equal(bacaAngka("0,25"), 0.25);
});

test("lebih dari satu pemisah desimal tetap NaN", () => {
  for (const teks of ["1,2,3", "1.5,2"]) {
    assert.ok(Number.isNaN(bacaAngka(teks)), `teks = ${JSON.stringify(teks)}`);
  }
});

test("form dengan luas 1,5 dianggap valid", () => {
  const sedang = { n: "sedang", p: "sedang", k: "sedang" };
  assert.equal(validasiForm({ nama_petani: "Pak Tani", komoditas: "padi", luas_ha: "1,5", hara_tanah: sedang }), null);
});
