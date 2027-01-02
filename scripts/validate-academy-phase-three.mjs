import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const content = read("../app/academy/academy-content.ts");
const material = read("../app/academy/academy-phase-two-material.ts");
const assessments = read("../app/academy/academy-phase-two-assessments.ts");
const audit = read("../app/academy/academy-phase-three-audit.md");

const lessonKeys = [...content.matchAll(/^  "([^"]+)": \{$/gm)].map((match) => match[1]);

function blocksForKeys(source, keys, suffix) {
  const openToken = suffix.includes("[") ? "[" : "{";
  const found = keys.map((key) => {
    const keyIndex = source.indexOf(`"${key}"`);
    if (keyIndex < 0) return null;
    const colonIndex = source.indexOf(":", keyIndex + key.length + 2);
    if (colonIndex < 0) return null;
    const openIndex = source.indexOf(openToken, colonIndex + 1);
    if (openIndex < 0 || openIndex - colonIndex > 8) return null;
    return { key, index: openIndex + 1 };
  }).filter(Boolean);

  return found.map((entry, index) => {
    const nextKey = found[index + 1]?.index ?? source.length;
    const objectClose = source.indexOf("\n};", entry.index);
    const end = objectClose >= 0 ? Math.min(nextKey, objectClose) : nextKey;
    return { key: entry.key, body: source.slice(entry.index, end) };
  });
}

const contentBlocks = blocksForKeys(content, lessonKeys, ": {");
const materialBlocks = blocksForKeys(material, lessonKeys, ": [");
const assessmentBlocks = blocksForKeys(assessments, lessonKeys, ": [");
const expectedCount = 38;

for (const [name, entries] of [
  ["lessonContent", contentBlocks],
  ["lessonTeachingMaterial", materialBlocks],
  ["lessonModelAnswers", assessmentBlocks],
]) {
  assert.equal(entries.length, expectedCount, `${name}: expected ${expectedCount} lesson keys, found ${entries.length}`);
  assert.equal(new Set(entries.map((entry) => entry.key)).size, expectedCount, `${name}: duplicate lesson keys`);
}

for (const { key, body } of contentBlocks) {
  for (const field of ["summary:", "objectives:", "practice:", "references:"]) {
    assert.ok(body.includes(field), `Lesson ${key} is missing ${field}`);
  }
  assert.ok(!/(TODO|TBD|يُستكمل قبل الاعتماد|مرجع غير محدد)/.test(body), `Lesson ${key} contains an unresolved editorial placeholder`);
}

for (const { key, body } of materialBlocks) {
  const headings = (body.match(/["\']?heading["\']?\s*:/g) ?? []).length;
  const activities = (body.match(/["\']?activity["\']?\s*:/g) ?? []).length;
  assert.ok(headings >= 2, `Lesson ${key} needs at least two teaching sections`);
  assert.ok(activities >= 2, `Lesson ${key} needs at least two learning activities`);
  assert.ok(!/(TODO|TBD|يُستكمل قبل الاعتماد|مرجع غير محدد)/.test(body), `Teaching material for ${key} contains an unresolved placeholder`);
}

for (const { key, body } of assessmentBlocks) {
  const questions = (body.match(/\{\s*question\s*:/g) ?? []).length;
  const evidence = (body.match(/evidence\s*:/g) ?? []).length;
  assert.equal(questions, 2, `Lesson ${key}: expected exactly 2 model questions, found ${questions}`);
  assert.equal(evidence, 2, `Lesson ${key}: each question must have evidence`);
  assert.ok(!/(TODO|TBD|مرجع غير محدد|يُستكمل قبل الاعتماد)/.test(body), `Assessment for ${key} contains an unresolved placeholder`);
}

const auditRows = [...audit.matchAll(/^\|\s*(\d{1,2})\s*\|/gm)].map((match) => Number(match[1]));
const uniqueAuditRows = new Set(auditRows);
for (let lesson = 1; lesson <= expectedCount; lesson++) {
  assert.ok(uniqueAuditRows.has(lesson), `Audit matrix is missing lesson ${lesson}`);
}

assert.ok(material.includes("فهرس مصادر الأحاديث الاثنين والأربعين"), "The 42-hadith source index is missing");
assert.ok(audit.includes("الأبيات 65–68") && audit.includes("الأبيات 62–64") && audit.includes("الأبيات 69–72"), "Corrected Jazarriyya verse references are missing");
assert.ok(audit.includes("أبي داود 4607"), "The corrected Sunnah hadith attribution is missing");

const hadithIndexStart = material.indexOf('heading:"فهرس مصادر الأحاديث الاثنين والأربعين"');
assert.ok(hadithIndexStart >= 0, "The forty-two-hadith source index heading is missing");
const hadithIndexEnd = material.indexOf("],activity:", hadithIndexStart);
assert.ok(hadithIndexEnd > hadithIndexStart, "The forty-two-hadith source index block is incomplete");
const hadithIndexBlock = material.slice(hadithIndexStart, hadithIndexEnd);
const indexedHadithNumbers = [...hadithIndexBlock.matchAll(/(?:^|[|"' ])(\\d{1,2})\\.\\s+(?=[\\p{L}])/gu)].map((match) => Number(match[1]));
assert.equal(indexedHadithNumbers.length, 42, `Hadith source index must contain exactly 42 numbered entries, found ${indexedHadithNumbers.length}`);
assert.equal(new Set(indexedHadithNumbers).size, 42, "Hadith source index contains duplicate numbered entries");
for (let hadith = 1; hadith <= 42; hadith++) {
  assert.ok(indexedHadithNumbers.includes(hadith), `Hadith source index is missing entry ${hadith}`);
}
console.log("Academy phase-three structure check passed: 38 lessons, 38 teaching sections and a 42-hadith source index, 76 model answers, and 38 audit rows.");
