export const metadata = { title: "إذاعات القرآن والتفسير | هاني عقل" };

const stations = [
  {
    number: "01",
    title: "إذاعة القرآن الكريم الأردنية",
    description: "بث إذاعة القرآن الكريم عبر الصفحة الرسمية لوزارة الأوقاف الأردنية.",
    action: "افتح البث الرسمي",
    href: "https://www.awqaf.gov.jo/AR/Pages/البث_المباشر",
    state: "مصدر رسمي"
  },
  {
    number: "02",
    title: "تفسير الشيخ الشعراوي",
    description: "حلقات وخواطر الشيخ محمد متولي الشعراوي من قناته الرسمية على يوتيوب.",
    action: "استمع إلى حلقة",
    href: "https://www.youtube.com/watch?v=HPu3h1fvx1s",
    state: "رابط رسمي"
  },
  {
    number: "03",
    title: "أرشيف خواطر الشعراوي",
    description: "فهرس للحلقات الصوتية والمرئية والمواد المقروءة، مع مراجعة حقوق إعادة الاستخدام قبل دمجها.",
    action: "تصفح الأرشيف",
    href: "https://elsharawy.com/",
    state: "مصدر للمراجعة"
  }
];

export default function QuranRadioPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/radio">English</a> · العربية</span>
      <p className="eyebrow">QURAN & TAFSIR RADIO</p>
      <h1>إذاعات القرآن والتفسير</h1>
      <p className="lead">اختر المحطة التي تناسبك؛ قرآن يُتلى، وتفسير يقرّب المعنى، ومحتوى نافع من مصادره.</p>
      <section className="content-section">
        <h2>المحطات المتاحة</h2>
        <div className="section-grid">
          {stations.map((station) => (
            <article className="section-card" key={station.number}>
              <span className="card-number">{station.number}</span>
              <h3>{station.title}</h3>
              <p>{station.description}</p>
              <span className="status">{station.state}</span>
              <a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} ←</a>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>المشغّل الموحد داخل المنصة</h2>
        <p>الخطوة التالية هي جمع المحطات في مشغّل واحد مع زر تشغيل وإيقاف، وإيقاف المحطة السابقة تلقائيًا عند اختيار محطة أخرى. لن يبدأ الصوت تلقائيًا. لن ندمج أي تسجيل أو بث داخل المشغّل قبل التأكد من رابط البث وحقوق استخدامه.</p>
        <span className="status">المشغّل الموحد قيد التطوير</span>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
