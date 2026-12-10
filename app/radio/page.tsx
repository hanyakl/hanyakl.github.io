export const metadata = { title: "إذاعات القرآن والتفسير | هاني عقل" };

const stations = [
  {
    number: "01",
    title: "إذاعة القرآن الكريم السعودية",
    description: "بث إذاعة القرآن الكريم من المملكة العربية السعودية عبر قناتها الموثّقة على يوتيوب.",
    action: "استمع إلى البث",
    href: "https://www.youtube.com/watch?v=L5zjr8cY7us",
    state: "قناة موثّقة"
  },
  {
    number: "02",
    title: "إذاعات القرآن الكريم من العالم الإسلامي",
    description: "صفحة تجمع إذاعات قرآنية من مصر والسعودية والشارقة والكويت ودول أخرى، إلى جانب محطات للقرّاء.",
    action: "اختر إذاعتك",
    href: "https://quranhayat.com/ar/application-listen-to-the-radio",
    state: "دليل إذاعات"
  },
  {
    number: "03",
    title: "قناة القرآن الكريم من الحرم المكي وإذاعات القرّاء",
    description: "بث لقناة القرآن الكريم ومجموعة كبيرة من الإذاعات المستمرة بأصوات القرّاء.",
    action: "افتح البث والمحطات",
    href: "https://quranradio.cc/ar/",
    state: "منصة مستقلة"
  },
  {
    number: "04",
    title: "تفسير الشيخ الشعراوي",
    description: "حلقات وخواطر الشيخ محمد متولي الشعراوي من قناته الرسمية على يوتيوب.",
    action: "استمع إلى حلقة",
    href: "https://www.youtube.com/watch?v=HPu3h1fvx1s",
    state: "قناة موثّقة"
  },
  {
    number: "05",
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
      <p className="lead">اختر المحطة التي تناسبك؛ قرآن يُتلى، وتفسير يقرّب المعنى، وروابط بديلة للاستماع.</p>
      <section className="content-section">
        <h2>المحطات والروابط البديلة</h2>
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
        <p>المشغّل الموحد داخل المنصة ما زال قيد التطوير. لن يبدأ الصوت تلقائيًا، ولن ندمج أي بث قبل التأكد من رابط البث وحقوق استخدامه.</p>
        <span className="status">المشغّل الموحد قيد التطوير</span>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
