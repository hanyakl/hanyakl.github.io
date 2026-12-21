import LibrarySearch from "../../library/library-search";
import { getLocalizedLibraryEntries } from "../../library/localized-library-data";

export const metadata = { title: "قرآن اور اذکار کا کتب خانہ | Resalet Khair" };

export default function LocalizedLibraryPage() {
  const entries = getLocalizedLibraryEntries("ur");
  return (
    <main className="content-shell english-page" lang="ur" dir="rtl">
      <a className="back-link" href="/ur">← مرکزی صفحہ</a>
      <span className="language"><a href="/library">العربية</a> · <a href="/en/library">English</a></span>
      <p className="eyebrow">علمی کتب خانہ</p>
      <h1>قرآن اور اذکار کا کتب خانہ</h1>
      <p className="lead">قرآنی حوالوں، مسنون اذکار، احادیث اور عمومی دعاؤں میں تلاش کریں۔ دینی متون کی اصل عبارت محفوظ رکھنے کے لیے عربی متن دکھایا جاتا ہے۔</p>
      <section className="content-section">
        <h2>کتب خانے میں تلاش کریں</h2>
        <LibrarySearch entries={entries} language="ur" />
        <p className="source-note">جن اندراجات کا عنوان صرف انگریزی میں دستیاب ہے، وہ انگریزی میں دکھایا جائے گا۔ دینی متون اصل عربی میں رہیں گے؛ غیر مصدقہ ترجمے کو مستند متن کے طور پر پیش نہیں کیا جائے گا۔</p>
      </section>
      <footer className="footer"><a href="/ur">Resalet Khair</a><a href="/library">العربية</a><span>خیر کا پیغام</span></footer>
    </main>
  );
}
