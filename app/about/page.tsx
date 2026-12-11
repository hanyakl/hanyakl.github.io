export const metadata = { title: "عن هاني عقل ورسالة خير" };

export default function AboutPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/about">English</a> · العربية</span>
      <p className="eyebrow">ABOUT HANY AKL</p>
      <h1>عن هاني عقل</h1>
      <p className="lead">رسالة خير… وأثر يبقى</p>
      <section className="content-section">
        <h2>رسالتنا</h2>
        <p>أن تكون هذه المنصة مساحة نافعة تجمع الإيمان والمعرفة والإنسانية، وتنشر الكلمة الطيبة بمسؤولية واحترام للمصادر وحقوق أصحاب المحتوى.</p>
      </section>
      <section className="content-section">
        <h2>ما نلتزم به</h2>
        <ul className="promise-list">
          <li>نسبة الآيات والأحاديث إلى مصادرها الدقيقة.</li>
          <li>عدم تغيير النص القرآني أو تقديم كلام غير موثق على أنه حديث.</li>
          <li>احترام حقوق التلاوات والصور والفيديوهات والترجمات.</li>
          <li>الوضوح بشأن الخدمات المتاحة وما يزال قيد التطوير.</li>
          <li>عدم جمع التبرعات قبل التحقق من الجهة المستفيدة والإجراءات القانونية والمالية.</li>
        </ul>
      </section>
      <section className="content-section">
        <h2>تابع رسالة خير</h2>
        <div className="footer-links">
          <a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="/privacy">الخصوصية</a>
          <a href="/terms">الشروط</a>
        </div>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
