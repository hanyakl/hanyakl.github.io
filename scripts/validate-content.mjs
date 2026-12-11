import fs from "node:fs";
import assert from "node:assert/strict";

const library = JSON.parse(fs.readFileSync("content/library.seed.json", "utf8"));
const hadith = JSON.parse(fs.readFileSync("content/hadith.seed.json", "utf8"));

assert.equal(library.schema_version, "1.0");
assert.equal(hadith.schema_version, "1.0");
assert.ok(library.quran_references.length >= 1, "Quran reference catalog must not be empty");
assert.ok(library.prophetic_adhkar.length >= 1, "Prophetic adhkar catalog must not be empty");
assert.ok(library.general_supplications.length >= 1, "General dua catalog must not be empty");
assert.ok(hadith.hadith_records.length >= 1, "Hadith catalog must not be empty");

const allRecords = [
  ...library.quran_references,
  ...library.prophetic_adhkar,
  ...library.general_supplications,
  ...hadith.hadith_records
];
const ids = allRecords.map((item) => item.id);
assert.ok(ids.every((id) => typeof id === "string" && id.trim()), "Every record needs a non-empty ID");
assert.equal(new Set(ids).size, ids.length, "Content IDs must be unique");

function validateHttpsUrl(url, id) {
  assert.equal(typeof url, "string", `Missing source URL in ${id}`);
  const parsed = new URL(url);
  assert.equal(parsed.protocol, "https:", `Source URL must use HTTPS in ${id}`);
}

for (const item of library.quran_references) {
  assert.ok(item.reference && Number.isInteger(item.reference.surah) && item.reference.surah >= 1 && item.reference.surah <= 114, `Invalid surah in ${item.id}`);
  assert.ok(Number.isInteger(item.reference.ayah_start) && item.reference.ayah_start > 0 && Number.isInteger(item.reference.ayah_end) && item.reference.ayah_end >= item.reference.ayah_start, `Invalid ayah range in ${item.id}`);
  validateHttpsUrl(item.source_url, item.id);
  assert.ok(item.canonical_text_source && item.canonical_text_url && item.rights_status, `Missing Quran source or rights metadata in ${item.id}`);
}
for (const item of library.prophetic_adhkar) {
  assert.ok(item.narrator_ar && item.collection && item.reference && item.grading, `Missing hadith provenance or grading in ${item.id}`);
  validateHttpsUrl(item.source_url, item.id);
  assert.ok(item.rights_status, `Missing rights metadata in ${item.id}`);
  if (item.repeat_count !== null && item.repeat_count !== undefined) {
    assert.ok(Number.isInteger(item.repeat_count) && item.repeat_count > 0, `Invalid repeat count in ${item.id}`);
  }
}
for (const item of hadith.hadith_records) {
  assert.ok(item.arabic_matn && item.narrator_ar && item.collection && item.exact_reference && item.grading, `Missing hadith provenance or grading in ${item.id}`);
  validateHttpsUrl(item.source_url, item.id);
  assert.ok(item.rights_status && item.editorial_status, `Missing rights or editorial status in ${item.id}`);
}
for (const item of library.general_supplications) {
  assert.match(item.attribution_label_ar, /ليس حديثًا نبويًا/, `General dua must be labeled in ${item.id}`);
  assert.ok(item.rights_status, `Missing rights metadata in ${item.id}`);
}

console.log(`Content validation passed: ${library.quran_references.length} Quran references, ${library.prophetic_adhkar.length} adhkar, ${library.general_supplications.length} general duas, ${hadith.hadith_records.length} hadith. All IDs, source URLs, and required provenance fields are valid.`);
