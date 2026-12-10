import library from "../../content/library.seed.json";
import hadith from "../../content/hadith.seed.json";

export const metadata = { title: "مكتبة القرآن والأذكار" };

export default function LibraryPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/library">English</a> · العربية</span>
      <p className="eyebrow">THE KNOWLEDGE LIBRARY</p>
      <h1>مكتبة القرآن والأذكار</h1>
      <p className="lead">مراجع موثقة ومحتوى مصنّف. نصوص القرآن تُحمّل من المصدر المعتمد دون تعديل، وكل مادة هنا تحتاج مراجعة تحريرية قبل اعتماد النشر.</p>
      <section className="content-section">
        <h2>مراجع قرآنية</h2>
        <div className="content-list">
          {library.quran_references.map((item) => (
            <article className="content-item" key={item.id}>
              <span className="eyebrow">{item.id} · سورة {item.reference.surah} · الآية {item.reference.ayah_start}{item.reference.ayah_end !== item.reference.ayah_start ? `–${item.reference.ayah_end}` : ""}</span>
              <h3>{item.title_ar}</h3>
              <p>{item.theme_ar}</p>
              <a href={item.source_url} target="_blank" rel="noreferrer">راجع المصدر ←</a>
            </article>
          ))}
        </div>
        <p className="source-note">مصدر النص القرآني المعتمد المقترح: <a href="https://tanzil.net/docs/Text_License" target="_blank" rel="noreferrer">Tanzil Project — شروط الترخيص</a>. لا نعرض نص الآية قبل تحميل النسخة المرخصة ومطابقتها.</p>
      </section>
      <section className="content-section" id="adhkar">
        <h2>الأذكار النبوية</h2>
        <div className="content-list">
          {library.prophetic_adhkar.map((item) => (
            <article className="content-item" key={item.id}>
              <span className="eyebrow">{item.collection} · {item.reference}</span>
              <h3>{item.title_ar}</h3>
              <p className="arabic-text">{ "arabic_text" in item ? item.arabic_text : item.arabic_morning }</p>
              {"arabic_evening" in item ? <p className="arabic-text">المساء: {item.arabic_evening}</p> : null}
              <p>{item.grading} — { "grader" in item && item.grader ? item.grader : "الصحيح" }</p>
              <a href={item.source_url} target="_blank" rel="noreferrer">المصدر والتخريج ←</a>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>أحاديث مختارة</h2>
        <div className="content-list">
          {hadith.hadith_records.map((item) => (
            <article className="content-item" key={item.id}>
              <span className="eyebrow">{item.collection} · {item.exact_reference}</span>
              <h3>{item.title_ar}</h3>
              <p className="arabic-text">{item.arabic_matn}</p>
              <p>عن {item.narrator_ar}</p>
              <a href={item.source_url} target="_blank" rel="noreferrer">المصدر الأصلي ←</a>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>أدعية عامة بصياغة تحريرية</h2>
        <div className="content-list">
          {library.general_supplications.map((item) => (
            <article className="content-item" key={item.id}>
              <h3>{item.title_ar}</h3>
              <p className="arabic-text">{item.arabic_text}</p>
              <small>{item.attribution_label_ar}</small>
            </article>
          ))}
        </div>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
