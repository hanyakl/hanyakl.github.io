const sections = [
  { number: "01", title: "رسالة خير", description: "الكلمة الطيبة والمعاني الإيمانية والمبادرات الإنسانية.", state: "تعرف علينا", href: "/about" },
  { number: "02", title: "القرآن والأذكار", description: "مراجع قرآنية وأذكار وأحاديث مختارة مع مصادرها.", state: "افتح المكتبة", href: "/library" },
  { number: "03", title: "الأدعية", description: "أدعية قرآنية ونبوية وأدعية عامة مع تمييز واضح.", state: "افتح المكتبة", href: "/library#adhkar" },
  { number: "04", title: "إذاعة القرآن", description: "انتقل إلى البث الرسمي، ومشغّل المنصة قيد الاعتماد.", state: "افتح صفحة الإذاعة", href: "/radio" },
  { number: "05", title: "مكتبة الفيديو", description: "مواد مرئية منتقاة مع حفظ حقوق أصحابها.", state: "قيد التجهيز" },
  { number: "06", title: "المقالات والخواطر", description: "مساحة للمعرفة والتأمل والكلمة النافعة.", state: "قيد التجهيز" },
  { number: "07", title: "باب الخير", description: "مبادرات موثقة بعد التحقق من الجهات والإجراءات.", state: "بانتظار التحقق" },
  { number: "08", title: "Hany AI", description: "مساعد رقمي عربي مع حماية المفاتيح ومراجعة المحتوى.", state: "مرحلة لاحقة" },
  { number: "09", title: "مكتبتي", description: "المفضلة والعناصر المحفوظة بعد تفعيل الحسابات.", state: "تتطلب حسابات" }
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar shell">
        <a className="wordmark" href="/" aria-label="Hany Akl home">HANY AKL<span>✦</span></a>
        <nav aria-label="التنقل الرئيسي">
          <a href="/about">عن المنصة</a>
          <a href="/library">المكتبة</a>
          <a href="/radio">إذاعة القرآن</a>
          <a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">تواصل</a>
        </nav>
        <span className="language"><a href="/en">English</a> · العربية</span>
      </header>
      <section className="hero shell">
        <div className="feather" aria-hidden="true">✧</div>
        <p className="eyebrow">A MESSAGE OF GOODNESS</p>
        <h1>Hany Akl</h1>
        <p className="arabic-name">هاني عقل</p>
        <div className="gold-rule" />
        <h2>رسالة خير… وأثر يبقى</h2>
        <p className="hero-copy">منصة تجمع الإيمان والمعرفة والإنسانية، وتمنح الكلمة الطيبة مساحة تصل منها إلى القلوب.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="/library">اكتشف المكتبة</a>
          <a className="button button-outline" href="/radio">استمع إلى إذاعة القرآن</a>
        </div>
        <p className="english-copy">Faith · Humanity · Useful Knowledge</p>
      </section>
      <section className="intro shell">
        <p className="eyebrow">THE PURPOSE</p>
        <h2>خيرٌ يُقال… وأثرٌ يمتد</h2>
        <p>مساحة هادئة للمحتوى الإيماني والإنساني الموثوق؛ نحترم النص، وننسب المعرفة إلى مصادرها، ونحفظ حقوق أصحاب الأعمال.</p>
      </section>
      <section className="sections shell">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE</p><h2>أقسام المنصة</h2></div>
          <p>الأقسام المتاحة تفتح محتواها، وما يزال قيد التجهيز موضحًا بصراحة.</p>
        </div>
        <div className="section-grid">
          {sections.map((item) => (
            <article className="section-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.href ? <a className="card-link" href={item.href}>{item.state} ←</a> : <span className="status">{item.state}</span>}
            </article>
          ))}
        </div>
      </section>
      <section className="promise shell">
        <p className="eyebrow">OUR PROMISE</p>
        <h2>المصداقية قبل الانتشار</h2>
        <p>لا ننسب حديثًا بلا مصدر، ولا نغيّر نصًا قرآنيًا، ولا نعيد نشر مادة لا نملك حق استخدامها. الخير يحتاج إلى أمانة كما يحتاج إلى نية.</p>
      </section>
      <footer className="footer shell">
        <div><a className="wordmark" href="/">HANY AKL<span>✦</span></a><p>رسالة خير… وأثر يبقى</p></div>
        <div className="footer-links">
          <a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="/privacy">الخصوصية</a>
          <a href="/terms">الشروط</a>
        </div>
        <small>© {new Date().getFullYear()} Hany Akl</small>
      </footer>
    </main>
  );
}
