const sections = [
  { number: "01", title: "رسالة خير", description: "الكلمة الطيبة، المعاني الإيمانية، والمبادرات الإنسانية.", state: "قيد التجهيز" },
  { number: "02", title: "القرآن الكريم", description: "فهرس الآيات ومراجعها، مع إظهار النص من مصدر موثوق.", state: "قيد التجهيز" },
  { number: "03", title: "الأدعية والأذكار", description: "محتوى مصنّف مع تخريج واضح وتمييز الدعاء العام.", state: "قيد التجهيز" },
  { number: "04", title: "إذاعة القرآن", description: "استماع اختياري دون تشغيل تلقائي، بعد اعتماد مصدر البث.", state: "بانتظار اعتماد المصدر" },
  { number: "05", title: "مكتبة الفيديو", description: "مواد مرئية منتقاة مع حفظ حقوق أصحابها.", state: "بانتظار مراجعة الحقوق" },
  { number: "06", title: "المقالات والخواطر", description: "مساحة للمعرفة والتأمل والكلمة النافعة.", state: "قيد التجهيز" },
  { number: "07", title: "باب الخير", description: "مبادرات موثقة؛ لا تبرعات قبل التحقق القانوني والمالي.", state: "بانتظار التحقق" },
  { number: "08", title: "Hany AI", description: "مساعد رقمي عربي، مع حماية المفاتيح ومراجعة المحتوى الديني.", state: "مرحلة لاحقة" },
  { number: "09", title: "مكتبتي", description: "المفضلة والعناصر المحفوظة بعد تفعيل الحسابات.", state: "تتطلب حسابات" }
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar shell">
        <a className="wordmark" href="#home" aria-label="Hany Akl home">HANY AKL<span>✦</span></a>
        <nav aria-label="التنقل الرئيسي">
          <a href="#about">عن المنصة</a>
          <a href="#sections">الأقسام</a>
          <a href="#contact">تواصل</a>
        </nav>
        <span className="language">العربية · English قريبًا</span>
      </header>

      <section className="hero shell" id="home">
        <div className="feather" aria-hidden="true">✧</div>
        <p className="eyebrow">A MESSAGE OF GOODNESS</p>
        <h1>Hany Akl</h1>
        <p className="arabic-name">هاني عقل</p>
        <div className="gold-rule" />
        <h2>رسالة خير… وأثر يبقى</h2>
        <p className="hero-copy">منصة تجمع الإيمان والمعرفة والإنسانية، وتمنح الكلمة الطيبة مساحة تصل منها إلى القلوب.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#sections">اكتشف المنصة</a>
          <a className="button button-outline" href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">تابع رسالة خير</a>
        </div>
        <p className="english-copy">Faith · Humanity · Useful Knowledge</p>
      </section>

      <section className="intro shell" id="about">
        <p className="eyebrow">THE PURPOSE</p>
        <h2>خيرٌ يُقال… وأثرٌ يمتد</h2>
        <p>هذه مساحة هادئة للمحتوى الإيماني والإنساني الموثوق؛ نحترم النص، وننسب المعرفة إلى مصادرها، ونحفظ حقوق أصحاب الأعمال.</p>
      </section>

      <section className="sections shell" id="sections">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE</p><h2>أقسام المنصة</h2></div>
          <p>نبنيها خطوةً خطوة، ولا نعرض خدمةً على أنها جاهزة قبل اختبارها.</p>
        </div>
        <div className="section-grid">
          {sections.map((item) => (
            <article className="section-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="status">{item.state}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="promise shell">
        <p className="eyebrow">OUR PROMISE</p>
        <h2>المصداقية قبل الانتشار</h2>
        <p>لا ننسب حديثًا بلا مصدر، ولا نغيّر نصًا قرآنيًا، ولا نعيد نشر مادة لا نملك حق استخدامها. الخير يحتاج إلى أمانة كما يحتاج إلى نية.</p>
      </section>

      <footer className="footer shell" id="contact">
        <div><a className="wordmark" href="#home">HANY AKL<span>✦</span></a><p>رسالة خير… وأثر يبقى</p></div>
        <div className="footer-links">
          <a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <small>© {new Date().getFullYear()} Hany Akl</small>
      </footer>
    </main>
  );
}
