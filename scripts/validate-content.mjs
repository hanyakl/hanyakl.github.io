import fs from "node:fs";
import assert from "node:assert/strict";

const library = JSON.parse(fs.readFileSync("content/library.seed.json", "utf8"));
const hadith = JSON.parse(fs.readFileSync("content/hadith.seed.json", "utf8"));

assert.equal(library.schema_version, "1.0");
assert.ok(library.quran_references.length >= 1, "Quran reference catalog must not be empty");
assert.ok(library.prophetic_adhkar.length >= 1, "Prophetic adhkar catalog must not be empty");
assert.ok(library.general_supplications.length >= 1, "General dua catalog must not be empty");
assert.ok(hadith.hadith_records.length >= 1, "Hadith catalog must not be empty");

const ids = [
  ...library.quran_references,
  ...library.prophetic_adhkar,
  ...library.general_supplications,
  ...hadith.hadith_records
].map((item) => item.id);
assert.equal(new Set(ids).size, ids.length, "Content IDs must be unique");

for (const item of library.quran_references) {
  assert.ok(item.reference.surah >= 1 && item.reference.surah <= 114, `Invalid surah in ${item.id}`);
  assert.ok(item.reference.ayah_start > 0 && item.reference.ayah_end >= item.reference.ayah_start, `Invalid ayah range in ${item.id}`);
  assert.ok(item.source_url.startsWith("https://"), `Missing secure source URL in ${item.id}`);
}
for (const item of library.prophetic_adhkar) {
  assert.ok(item.narrator_ar && item.collection && item.reference && item.source_url, `Missing hadith provenance in ${item.id}`);
  assert.ok(item.source_url.startsWith("https://"), `Invalid source URL in ${item.id}`);
}
for (const item of hadith.hadith_records) {
  assert.ok(item.arabic_matn && item.narrator_ar && item.collection && item.exact_reference && item.source_url, `Missing hadith provenance in ${item.id}`);
}
for (const item of library.general_supplications) {
  assert.match(item.attribution_label_ar, /ليس حديثًا نبويًا/, `General dua must be labeled in ${item.id}`);
}
console.log(`Content validation passed: ${library.quran_references.length} Quran references, ${library.prophetic_adhkar.length} adhkar, ${library.general_supplications.length} general duas, ${hadith.hadith_records.length} hadith.`);
