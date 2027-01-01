import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const content = read("../app/academy/academy-content.ts");
const material = read("../app/academy/academy-phase-two-material.ts");
const assessments = read("../app/academy/academy-phase-two-assessments.ts");
const audit = read("../app/academy/academy-phase-three-audit.md");

function blocks(source, keyPattern, objectEnd = /^\};?$/m) {
  const matches = [...source.matchAll(keyPattern)];
  return matches.map((match, index) => {
    const start = match.index + match[0].length;
    const next = matches[index + 1]?.index ?? source.length;
    const close = source.slice(start, next).search(objectEnd);
    const end = close >= 0 ? start + close : next;
    return { key: match[1], body: source.slice(start, end) };
  });
}

const contentBlocks = blocks(content, /^  "([^"]+)": \{$/gm, /^\};/m);
const contentKeys = new Set(contentBlocks.map((entry) => entry.key));
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\const contentBlocks = blocks(content, /^  "([^"]+)": \{$/gm, /^\};/m);
const materialBlocks = blocks(material, /^"([^"]+)": \[$/gm, /^\};/m);
const assessmentBlocks = blocks(assessments, /^  "([^"]+)": \[$/gm, /^\};/m);

const expectedCount = 38;");
const lessonKeyPattern = new RegExp(`^\\s*"(\\${[...contentKeys].map(escapeRegex).join("|")})": \\\\\[`, "gm");
const materialBlocks = blocks(material, lessonKeyPattern, /^\};/m);
const assessmentBlocks = blocks(assessments, lessonKeyPattern, /^\};/m);

const expectedCount = 38;
for (const [name, entries] of [
  ["lessonContent", contentBlocks],
  ["lessonTeachingMaterial", materialBlocks],
  ["lessonModelAnswers", assessmentBlocks],
]) {
  assert.equal(entries.length, expectedCount, `${name}: expected ${expectedCount} lesson keys, found ${entries.length}`);
  assert.equal(new Set(entries.map((entry) => entry.key)).size, expectedCount, `${name}: duplicate lesson keys`);
}

const contentKeys = new Set(contentBlocks.map((entry) => entry.key));
const materialKeys = new Set(materialBlocks.map((entry) => entry.key));
const assessmentKeys = new Set(assessmentBlocks.map((entry) => entry.key));
for (const key of contentKeys) {
  assert.ok(materialKeys.has(key), `Missing teaching material for: ${key}`);
  assert.ok(assessmentKeys.has(key), `Missing model assessment for: ${key}`);
}
for (const key of materialKeys) assert.ok(contentKeys.has(key), `Unknown teaching material key: ${key}`);
for (const key of assessmentKeys) assert.ok(contentKeys.has(key), `Unknown assessment key: ${key}`);

for (const { key, body } of contentBlocks) {
  for (const field of ["summary:", "objectives:", "practice:", "references:"]) {
    assert.ok(body.includes(field), `Lesson ${key} is missing ${field}`);
  }
  assert.ok(!/(TODO|TBD|يُستكمل قبل الاعتماد|مرجع غير محدد)/.test(body), `Lesson ${key} contains an unresolved editorial placeholder`);
}

for (const { key, body } of materialBlocks) {
  const headings = (body.match(/heading\s*:/g) ?? []).length;
  const activities = (body.match(/activity\s*:/g) ?? []).length;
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
assert.ok(audit.includes("أبو داود 4607"), "The corrected Sunnah hadith attribution is missing");

console.log("Academy phase-three structure check passed: 38 lessons, 38 teaching sections, 76 model answers, and 38 audit rows.");
