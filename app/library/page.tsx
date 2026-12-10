import library from "../../content/library.seed.json";
import hadith from "../../content/hadith.seed.json";
import LibrarySearch from "./library-search";

export const metadata = { title: "مكتبة القرآن والأذكار" };

export default function LibraryPage() {
  const entries = [
    ...library.quran_references.map((item) => ({
      id: item.id, category: "quran" as const, title: item.title_ar,
      meta: `مرجع قرآني · سورة ${item.reference.surah} · الآية ${item.reference.ayah_start}-${item.reference.ayah_end}`,
      description: item.theme_ar, sourceUrl: item.source_url,
    })),
    ...library.prophetic_adhkar.map((item) => ({
      id: item.id, category: "adhkar" as const, title: item.title_ar,
      meta: `${item.collection} · ${item.reference} · ${item.grading}`,
      description: "ذكر نبوي مع مصدره وتخريجه.", text: "arabic_text" in item ? item.arabic_text : item.arabic_morning,
      sourceUrl: item.source_url,
    })),
    ...hadith.hadith_records.map((item) => ({
      id: item.id, category: "hadith" as const, title: item.title_ar,
      meta: `${item.collection} · ${item.exact_reference} · ${item.narrator_ar}`,
      description: item.theme_ar, text: item.arabic_matn, sourceUrl: item.source_url,
    })),
    ...library.general_supplications.map((item) => ({
      id: item.id, category: "dua" as const, title: item.title_ar,
      meta: "دعاء عام بصياغة تحريرية — ليس حديثًا نبويًا",
      description: item.attribution_label_ar, text: item.arabic_text,
    })),
  ];

  return (
    <main className="content-shell">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/library">English</a> · العربية</span>
      <p className="eyebrow">THE KNOWLEDGE LIBRARY</p>
      <h1>مكتبة القرآن والأذكار</h1>
      <p className="lead">ابحث في المحتوى وصنّفه وانسخ النصوص المتاحة. المراجع القرآنية تعرض بيانات الاستدلال فقط حتى استيراد النص المرخّص ومراجعته.</p>
      <section className="content-section">
        <h2>المكتبة</h2>
        <LibrarySearch entries={entries} language="ar" />
        <p className="source-note">النص القرآني الكامل غير معروض حاليًا. مصدر النص المقترح: <a href="https://tanzil.net/docs/Text_License" target="_blank" rel="noreferrer">Tanzil Project — شروط الترخيص</a>. لا تُنشر نصوص أو ترجمات غير متحقق منها.</p>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
