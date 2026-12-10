import library from "../../../content/library.seed.json";
import hadith from "../../../content/hadith.seed.json";
import LibrarySearch from "../../library/library-search";

export const metadata = { title: "Quran & Remembrance Library" };

const themes: Record<string, string> = {
  "QD-001": "Asking for goodness in this life and the Hereafter, and protection from the Fire.",
  "QD-002": "Asking Allah to keep our hearts firm upon guidance and grant us mercy.",
  "QD-003": "Affirming divine oneness, glorifying Allah, and acknowledging our shortcomings.",
  "QD-004": "Praying for the righteousness and joy of our families.",
  "QD-005": "Asking for steadfast prayer and forgiveness for oneself, one's parents, and the believers."
};

export default function EnglishLibraryPage() {
  const entries = [
    ...library.quran_references.map((item) => ({
      id: item.id, category: "quran" as const, title: item.title_en,
      meta: `Quran · Surah ${item.reference.surah} · Verse ${item.reference.ayah_start}-${item.reference.ayah_end}`,
      description: themes[item.id] ?? "A Quranic reference awaiting editorial review.",
      sourceUrl: item.source_url,
    })),
    ...library.prophetic_adhkar.map((item) => ({
      id: item.id, category: "adhkar" as const, title: item.title_en,
      meta: `${item.collection} · ${item.reference} · ${item.grading}`,
      description: "Prophetic remembrance. Arabic original is shown; no unreviewed translation is supplied.",
      text: "arabic_text" in item ? item.arabic_text : item.arabic_morning,
      sourceUrl: item.source_url,
    })),
    ...hadith.hadith_records.map((item) => ({
      id: item.id, category: "hadith" as const, title: item.title_en,
      meta: `${item.collection} · ${item.exact_reference}`,
      description: "Arabic original shown. English translation awaits editorial review and rights verification.",
      text: item.arabic_matn, sourceUrl: item.source_url,
    })),
    ...library.general_supplications.map((item) => ({
      id: item.id, category: "dua" as const, title: item.title_en,
      meta: "Original general supplication — not a Prophetic hadith",
      description: "An editorially written supplication, not a transmitted hadith.",
      text: item.arabic_text,
    })),
  ];

  return <main className="content-shell english-page" lang="en" dir="ltr">
    <a className="back-link" href="/en">← Home</a>
    <span className="language"><a href="/library">العربية</a> · English</span>
    <p className="eyebrow">THE KNOWLEDGE LIBRARY</p>
    <h1>Quran & Remembrance Library</h1>
    <p className="lead">Search and filter the available references and Arabic texts. Quranic verse text is not reproduced until the licensed canonical dataset is imported and verified.</p>
    <section className="content-section">
      <h2>Browse the library</h2>
      <LibrarySearch entries={entries} language="en" />
      <p className="source-note">Proposed canonical Quran text source: <a href="https://tanzil.net/docs/Text_License" target="_blank" rel="noreferrer">Tanzil Project — Text License</a>.</p>
    </section>
    <footer className="footer"><a href="/en">Hany Akl</a><a href="/library">العربية</a><span>A Message of Goodness</span></footer>
  </main>;
}
