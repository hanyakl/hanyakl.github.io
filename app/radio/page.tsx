export const metadata = { title: "إذاعة القرآن الكريم | هاني عقل" };

export default function QuranRadioPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/radio">English</a> · العربية</span>
      <p className="eyebrow">QURAN RADIO</p>
      <h1>إذاعة القرآن الكريم</h1>
      <p className="lead">استمع إلى القرآن الكريم عبر الجهات الرسمية، واختر البث من مصدره الأصلي.</p>
      <section className="content-section">
        <h2>البث الرسمي</h2>
        <p>يمكنك الانتقال إلى البث المباشر عبر وزارة الأوقاف الأردنية أو إلى صفحة الإذاعة لدى مؤسسة الإذاعة والتلفزيون الأردنية.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="https://www.awqaf.gov.jo/AR/Pages/البث_المباشر" target="_blank" rel="noreferrer">بث وزارة الأوقاف</a>
          <a className="button button-outline" href="https://www.jrtv.gov.jo/radio/" target="_blank" rel="noreferrer">إذاعات التلفزيون الأردني</a>
        </div>
      </section>
      <section className="content-section">
        <h2>مشغّل المنصة</h2>
        <p>نعمل على إضافة مشغّل مباشر داخل المنصة بعد التحقق من رابط البث الرسمي وشروط تضمينه. لن يبدأ أي صوت تلقائيًا، وسيكون التشغيل والإيقاف بيدك.</p>
        <span className="status">التشغيل داخل المنصة قيد الاعتماد</span>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
