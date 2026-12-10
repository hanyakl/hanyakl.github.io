import library from "../../../content/library.seed.json";
import hadith from "../../../content/hadith.seed.json";

export const metadata = { title: "Quran & Remembrance Library" };

const themes: Record<string, string> = {
  "QD-001": "Asking for goodness in this life and the Hereafter, and protection from the Fire.",
  "QD-002": "Asking Allah to keep our hearts firm upon guidance and grant us mercy.",
  "QD-003": "Affirming divine oneness, glorifying Allah, and acknowledging our shortcomings.",
  "QD-004": "Praying for the righteousness and joy of our families.",
  "QD-005": "Asking for steadfast prayer and forgiveness for oneself, one's parents, and the believers."
};

export default function EnglishLibraryPage() {
  return <main className="content-shell english-page" lang="en" dir="ltr">
    <a className="back-link" href="/en">← Home</a>
    <span className="language"><a href="/library">العربية</a> · English</span>
    <p className="eyebrow">THE KNOWLEDGE LIBRARY</p>
    <h1>Quran & Remembrance Library</h1>
    <p className="lead">A carefully organized collection of references. Quranic text will only be displayed after the licensed source has been imported and verified. Editorial review is required before publication.</p>
    <section className="content-section"><h2>Quranic References</h2><div className="content-list">
      {library.quran_references.map((item) => <article className="content-item" key={item.id}>
        <span className="eyebrow">{item.id} · Surah {item.reference.surah} · Verse {item.reference.ayah_start}{item.reference.ayah_end !== item.reference.ayah_start ? "–" + item.reference.ayah_end : ""}</span>
        <h3>{item.title_en}</h3><p>{themes[item.id] ?? "A Quranic reference awaiting editorial review."}</p>
        <a href={item.source_url} target="_blank" rel="noreferrer">Review source →</a>
      </article>)}
    </div><p className="source-note">Proposed canonical Quran text source: <a href="https://tanzil.net/docs/Text_License" target="_blank" rel="noreferrer">Tanzil Project — Text License</a>. Verse text will not be displayed until the licensed dataset has been imported and checked.</p></section>
    <section className="content-section"><h2>Prophetic Remembrance</h2><div className="content-list">
      {library.prophetic_adhkar.map((item) => <article className="content-item" key={item.id}>
        <span className="eyebrow">{item.collection} · {item.reference}</span><h3>{item.title_en}</h3>
        <p className="arabic-text" lang="ar" dir="rtl">{ "arabic_text" in item ? item.arabic_text : item.arabic_morning }</p>
        {"arabic_evening" in item ? <p className="arabic-text" lang="ar" dir="rtl">Evening wording: {item.arabic_evening}</p> : null}
        <p>Grading: {item.grading}</p><a href={item.source_url} target="_blank" rel="noreferrer">Source and reference →</a>
      </article>)}
    </div></section>
    <section className="content-section"><h2>Selected Hadith</h2><div className="content-list">
      {hadith.hadith_records.map((item) => <article className="content-item" key={item.id}>
        <span className="eyebrow">{item.collection} · {item.exact_reference}</span><h3>{item.title_en}</h3>
        <p className="arabic-text" lang="ar" dir="rtl">{item.arabic_matn}</p>
        <p className="source-note">Arabic original shown. An English translation will be added only after editorial review and rights verification.</p>
        <a href={item.source_url} target="_blank" rel="noreferrer">Original source →</a>
      </article>)}
    </div></section>
    <section className="content-section" id="supplications"><h2>General Supplications</h2><p className="source-note">These are editorially written supplications, not Prophetic hadith.</p><div className="content-list">
      {library.general_supplications.map((item) => <article className="content-item" key={item.id}><h3>{item.title_en}</h3><p className="arabic-text" lang="ar" dir="rtl">{item.arabic_text}</p><small>Original general supplication — not a Prophetic hadith.</small></article>)}
    </div></section>
    <footer className="footer"><a href="/en">Hany Akl</a><a href="/library">العربية</a><span>A Message of Goodness</span></footer>
  </main>;
}
