const sections = [
  { number: "01", title: "القرآن الكريم", description: "مراجع قرآنية موثقة، مع الالتزام بالنص والرواية والمصدر.", state: "استكشف المكتبة", href: "/library" },
  { number: "02", title: "الأذكار والأدعية", description: "مختارات نافعة، مع تمييز النصوص المأثورة عن الأدعية العامة.", state: "اقرأ واذكر", href: "/library#adhkar" },
  { number: "03", title: "الحديث الشريف", description: "أحاديث مختارة لا تُنشر إلا مع بيانات المصدر والتخريج.", state: "تصفّح المكتبة", href: "/library#hadith" },
  { number: "04", title: "إذاعة القرآن", description: "مساحة للاستماع إلى التلاوات عبر مصادر يجري التحقق منها.", state: "افتح الإذاعة", href: "/radio" },
  { number: "05", title: "المعرفة والخواطر", description: "مقالات وتأملات تثري الفكر وتقرّب المعنى إلى الحياة.", state: "قريبًا" },
  { number: "06", title: "مكتبة مرئية", description: "محتوى مرئي هادف مع احترام حقوق النشر وأصحاب الأعمال.", state: "قريبًا" },
  { number: "07", title: "رسالة خير", description: "مبادرات إنسانية تُعرض بعد التحقق من الجهات وآليات المساعدة.", state: "قيد التحقق" },
  { number: "08", title: "Hany AI", description: "مساعد معرفي عربي قيد التطوير، بإجابات مسؤولة ومصادر واضحة.", state: "مرحلة لاحقة" },
  { number: "09", title: "مساحتي", description: "حفظ المفضلة والعودة إلى ما تحب بعد تفعيل الحسابات الآمنة.", state: "مرحلة لاحقة" }
];

const highlights = [
  ["أمانة المحتوى", "نميّز بين القرآن والحديث والدعاء العام، ونوضح المصدر."],
  ["للجميع", "تجربة عربية وإنجليزية تراعي اختلاف الأجهزة واتجاهات القراءة."],
  ["خير قابل للمشاركة", "محتوى هادف يمكن الرجوع إليه ومشاركته بسهولة."]
];

export default function HomePage() {
  return (
    <main className="home-page">
      <header className="topbar shell">
        <a className="wordmark" href="/" aria-label="Hany Akl home">HANY AKL<span>✦</span></a>
        <nav aria-label="التنقل الرئيسي">
          <a href="/about">عن المنصة</a><a href="/library">المكتبة</a><a href="/radio">إذاعة القرآن</a><a href="/terms">ميثاقنا</a>
        </nav>
        <a className="language" href="/en">English ↗</a>
      </header>

      <section className="hero hero-premium shell">
        <div className="hero-copy-block">
          <p className="eyebrow">A MESSAGE OF GOODNESS · رسالة خير</p>
          <h1>المعرفة نور…<br/><span>والخير أثر.</span></h1>
          <p className="hero-description">منصة عربية إسلامية مفتوحة للمعرفة النافعة، والذكر، والتأمل، والعمل الإنساني. نقرّب المحتوى الموثوق إلى الناس، ونؤمن أن الخير حين يُشارك يتّسع أثره.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="/library">ابدأ من المكتبة <span aria-hidden="true">←</span></a>
            <a className="button button-outline" href="/radio">استمع للقرآن <span aria-hidden="true">♫</span></a>
          </div>
          <p className="hero-note">بالعربية والإنجليزية · من أجل أثر طيب يدوم</p>
        </div>
        <div className="hero-art" aria-label="Hany Akl — A Message of Goodness">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="art-core"><span className="art-star">✦</span><span className="art-brand">HANY<br/>AKL</span><span className="art-arabic">رسالة خير</span><span className="art-line"></span><span className="art-caption">FAITH · KNOWLEDGE · HUMANITY</span></div>
          <span className="art-spark spark-one">✧</span><span className="art-spark spark-two">✦</span>
        </div>
      </section>

      <section className="trust-strip shell" aria-label="مبادئ المنصة">
        {highlights.map((item, i) => <article className="trust-item" key={item[0]}><span className="trust-index">0{i + 1}</span><div><h2>{item[0]}</h2><p>{item[1]}</p></div></article>)}
      </section>

      <section className="sections shell">
        <div className="section-heading"><div><p className="eyebrow">DISCOVER · اكتشف</p><h2>مساحات للخير والمعرفة</h2></div><p>ابدأ بما تحتاجه اليوم، واكتشف أقسامًا صُممت لتكون قريبة وواضحة وسهلة الاستخدام.</p></div>
        <div className="section-grid">{sections.map((item) => <article className="section-card premium-card" key={item.number}><span className="card-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p>{item.href ? <a className="card-link" href={item.href}>{item.state} <span aria-hidden="true">←</span></a> : <span className="status">{item.state}</span>}</article>)}</div>
      </section>

      <section className="manifesto shell"><div className="manifesto-mark">“</div><p className="eyebrow">OUR PRINCIPLE · مبدأنا</p><h2>الأمانة قبل الانتشار.<br/><span>والنفع قبل الظهور.</span></h2><p>لا ننسب قولًا إلى الدين بلا تثبّت، ولا نخلط بين النص المأثور والكلمة العامة، ولا نستخدم عملًا دون احترام حق صاحبه. نريد منصة يطمئن إليها الزائر، وينتفع بها، ويعود إليها.</p><a className="text-link" href="/about">تعرّف على رسالتنا ←</a></section>

      <footer className="footer shell"><div><a className="wordmark" href="/">HANY AKL<span>✦</span></a><p>رسالة خير · A Message of Goodness</p></div><div className="footer-links"><a href="/about">عن المنصة</a><a href="/privacy">الخصوصية</a><a href="/terms">الشروط</a><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a></div><small>© {new Date().getFullYear()} Hany Akl</small></footer>
    </main>
  );
}
