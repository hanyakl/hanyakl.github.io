# Hany Akl — Editorial Content Pack (Research Draft)
Version: 1.0
Prepared: 2026-12-10
Status: Research draft; requires final editorial review before public publishing.

## 1. Non-negotiable editorial policy

1. Quran quotations must be copied from a licensed, versioned source and never silently normalized, re-spelled, re-punctuated, or edited.
2. Every Quran display stores surah number/name, ayah number, text source/version, and source URL.
3. Tafsir is a separate copyrighted scholarly work. Do not copy a modern tafsir edition unless its license permits reuse. For the first release, show concise original editorial summaries clearly labeled "ملخص تحريري" and link to the consulted tafsir source; do not present the summary as the scholar's wording.
4. Every hadith record stores the Arabic matn, companion narrator, collection, exact reference identifier, source URL, and grade only when explicitly documented by a named hadith scholar/source.
5. Sahih al-Bukhari and Sahih Muslim are the safest initial collection scope. Do not infer authenticity from a search snippet or from a website's inclusion alone. For other collections, display the grading and grader, and seek a second review for disputed reports.
6. Never publish popular sayings as hadith without takhrij. If attribution is unverified, label it "قول متداول غير ثابت النسبة" or omit it.
7. Duas are classified as: Quranic dua, Prophetic dua with hadith reference, or original general supplication. Never blur these categories.
8. No claim that an audio recording, recitation, translation, font, image, or video is free to reuse without checking the exact asset's license and recording/edition rights.
9. Keep an editorial review log with reviewer, date, source version, and correction history.

## 2. Quran text source and reuse rights

Preferred Quran text source for a self-hosted verbatim Arabic text: Tanzil Project, Uthmani text, version 1.1.
Official license page: https://tanzil.net/docs/Text_License
Download page: https://tanzil.net/download/

Tanzil's published terms allow verbatim copying/distribution under Creative Commons Attribution 3.0, require clear attribution and a link to tanzil.net, and explicitly prohibit changing the text. Include the complete Tanzil copyright/terms notice with any copy or substantial portion of the text. Maintain the source's exact orthography and marks; do not run text transformations on Quran text.

Required visible attribution:
"نص القرآن الكريم: مشروع تنـزيل (Tanzil Project)، رواية/رسم النص حسب النسخة المعتمدة. المصدر: https://tanzil.net"

Required copyright notice to preserve in the data package:
"Tanzil Quran Text
Copyright (C) 2007-2021 Tanzil Project
License: Creative Commons Attribution 3.0
This copy of the Quran text is carefully produced, highly verified and continuously monitored by a group of specialists in Tanzil Project.
Permission is granted to copy and distribute verbatim copies of this text, but CHANGING IT IS NOT ALLOWED.
This Quran text can be used in any website or application, provided that its source (Tanzil Project) is clearly indicated, and a link is made to tanzil.net to enable users to keep track of changes.
This copyright notice shall be included in all verbatim copies of the text, and shall be reproduced appropriately in all files derived from or containing substantial portion of this text.
Please check updates at: http://tanzil.net/updates/"

Important: the online license page currently displays the 2007–2021 notice. Before importing a newer release, retain the exact notice shipped with that release and verify any changed terms.

Alternative integration: Quran Foundation Content APIs. Official docs: https://api-docs.quran.com/
Required product attribution for Connected Apps: "Quran data provided by Quran Foundation." Individual translations, tafsir editions, and recitations must be credited separately. Follow its sync and content-rights rules. Do not place API secrets in browser code. Current docs state websites using its content must refresh through Content Sync at least every 7 days; raw API data in a public source repository is redistribution. Use a backend for credentials and API requests.

## 3. Starter Quran reading plan — references only

Use these as an editorially curated index. Retrieve the exact ayah text from the approved licensed Quran dataset at runtime/import; do not copy text from an unverified quote graphic.

- Al-Fatihah 1:1–7 — praise, worship, guidance.
- Al-Baqarah 2:152 — remembrance and gratitude.
- Al-Baqarah 2:183 — fasting.
- Al-Baqarah 2:186 — dua and nearness.
- Al-Baqarah 2:255 — Ayat al-Kursi.
- Al-Baqarah 2:286 — capacity, supplication, forgiveness.
- Aal Imran 3:134 — generosity, restraint, forgiveness.
- Ar-Ra'd 13:28 — hearts find rest in remembrance.
- Ibrahim 14:7 — gratitude.
- Al-Isra 17:23–24 — kindness to parents.
- Al-Anbiya 21:87 — dua of Yunus.
- Az-Zumar 39:53 — hope and repentance.
- Al-Hujurat 49:10–12 — brotherhood and ethics.
- Ar-Rahman 55:13 — gratitude for blessings.
- Al-Ikhlas 112:1–4 — tawhid.
- Al-Falaq 113:1–5 and An-Nas 114:1–6 — seeking refuge.

All entries require final verse-range validation against the canonical dataset before publication.

## 4. Hadith starter set — individually selected excerpts

The following are short educational selections, not a bulk reproduction. Sunnah.com explicitly permits reproducing individual hadith or selections for teaching/presentation, while prohibiting scraping and mass reproduction of entire books/collections. Credit the original hadith collection and link to the exact record. Do not copy Sunnah.com's modern English translation unless its separate reuse rights are confirmed; write a fresh translation or paraphrase and label it as such.

### H-001 — Intention
- Arabic excerpt: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى"
- Narrator: Umar ibn al-Khattab (may Allah be pleased with him).
- Collection/reference: Sahih al-Bukhari 1.
- Primary record: https://sunnah.com/bukhari:1
- Grade: Sahih by inclusion in Sahih al-Bukhari.
- Theme: sincerity and intention.

### H-002 — Loving good for others
- Arabic excerpt: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ"
- Narrator: Anas ibn Malik (may Allah be pleased with him).
- Collection/reference: Sahih Muslim 45a (also indexed as Book 1, Hadith 77 on Sunnah.com).
- Primary record: https://sunnah.com/muslim:45a
- Grade: Sahih by inclusion in Sahih Muslim.
- Theme: goodwill, empathy, social ethics.
- Note: the narration includes a wording variant "or for his neighbour"; preserve the source wording when quoting.

### H-003 — Do not attribute falsehood to the Prophet
- Arabic excerpt: "مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ"
- Narrator/collection: verify exact Arabic and reference from Sahih Muslim Introduction 4 before publication.
- Primary record: https://sunnah.com/muslim/introduction
- Grade: Sahih by inclusion in Sahih Muslim.
- Theme: hadith verification and responsible publishing.
- Publication note: quote only after comparing the exact Arabic in the source record.

## 5. Hadith source and copyright policy

Sunnah.com About: https://sunnah.com/about
Its stated reproduction policy: individual hadith or selections for teaching/didactic/presentation purposes are permitted; scraping and mass reproduction of entire books or collections on other websites are not permitted. It says the Arabic text is sourced from al-eman.com and other sources, and explains that numbering can differ between Arabic and English due to translation segmentation. Therefore:
- Store the source's exact displayed identifier and URL, not just a guessed global number.
- Prefer Arabic source text and compare with a recognized printed edition when possible.
- Never scrape or mirror full collections.
- For English, use an independently prepared translation unless rights for a particular published translation are cleared.
- For non-Sahihayn narrations, show the named grader and exact grading source; do not flatten scholarly disagreement.

For additional takhrij and grading research, use Al-Durar Al-Saniyyah Hadith Encyclopedia: https://dorar.net/hadith
Its API access requires a request and approval: https://dorar.net/api-services/hadith
Do not automate its API until access is granted and its terms are reviewed.

## 6. Duas and adhkar content taxonomy

Initial categories:
- Quranic supplications: direct Quran ayah references (e.g. 2:201; 2:286; 3:8; 14:40–41; 21:87; 25:74; 28:24).
- Prophetic supplications: only with exact hadith source and grade.
- Morning/evening adhkar: use a licensed edition/source with exact wording and references; do not reproduce a whole modern copyrighted compilation without permission.
- General personal supplications: original editorial text, clearly labeled "دعاء عام بصياغة تحريرية" and never attributed to the Prophet or a Companion.

## 7. Tafsir and translation rights

- Quran Foundation docs provide access to translations and tafsir but require source/edition attribution and respect for each resource's rights.
- A source being accessible online does not mean its translation or tafsir is public domain.
- Start with Arabic Quran text and verse references. Add only translations/tafsir editions after checking the individual license and attribution rules.
- Never assume a translator's or publisher's work is free to copy.

## 8. Audio, video, fonts, and imagery rights register

For each asset, record:
- asset_id, title, creator/reciter, publisher/rights holder, source URL, exact license/permission evidence, allowed use (embed/stream/download/rehost/derivative/commercial), attribution string, date checked, and expiry/review date.
- A reciter's voice/recording can have rights separate from the Quran text. Public availability is not permission to download, rehost, or redistribute.
- Prefer official embed/player or authorized streaming links until written permission or a clear license permits hosting.
- No autoplay. Give the user play/pause and volume controls.
- Do not use copyrighted TV/video clips or nasheeds without rights clearance.

## 9. First editorial workflow

1. Draft content with exact source references.
2. Verify Quran text against the locked licensed dataset or official API.
3. Verify hadith Arabic and exact numbering against source record and, where possible, printed edition.
4. Check grading and note any variant wording.
5. Check copyright/license for translation, tafsir, audio, video, fonts, and images.
6. Have a second reviewer check religious text before scheduling.
7. Publish with source links and last-verified date.
8. Provide a visible correction/report button and retain a change log.

## 10. Source register

- Tanzil text license: https://tanzil.net/docs/Text_License
- Tanzil download: https://tanzil.net/download/
- Quran Foundation developer docs: https://api-docs.quran.com/
- Quran Foundation connected apps attribution: https://api-docs.quran.com/docs/connected-apps/
- Quran Foundation developer terms: https://api-docs.quran.com/legal/developer-terms/
- Sunnah.com About and reproduction policy: https://sunnah.com/about
- Sahih al-Bukhari 1: https://sunnah.com/bukhari:1
- Sahih Muslim 45a: https://sunnah.com/muslim:45a
- Sahih Muslim Introduction: https://sunnah.com/muslim/introduction
- Al-Durar Al-Saniyyah Hadith Encyclopedia: https://dorar.net/hadith
- Al-Durar API access: https://dorar.net/api-services/hadith

## Release status

This pack is research material, not a claim that all Quranic text, translations, tafsir, recitations, or video licenses have been cleared. The starter hadith list is deliberately small. Do not publish any entry until the editorial workflow above is complete.
