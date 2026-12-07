import { test } from "node:test";
import assert from "node:assert/strict";
import { formatKarung } from "./format.mjs";

test("jumlah karung ditampilkan per jenis pupuk", () => {
  assert.equal(formatKarung({ urea: 13, sp36: 4, kcl: 3 }), "Urea 13 karung · SP-36 4 karung · KCl 3 karung");
});

test("nol karung tetap ditampilkan", () => {
  assert.equal(formatKarung({ urea: 0, sp36: 0, kcl: 0 }), "Urea 0 karung · SP-36 0 karung · KCl 0 karung");
});

test("data karung tidak ada → teks kosong (tidak error)", () => {
  assert.equal(formatKarung(undefined), "");
});
