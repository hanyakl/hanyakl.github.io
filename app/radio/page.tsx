export const metadata = { title: "إذاعات القرآن والتفسير | هاني عقل" };

const stations = [
  {
    number: "01",
    title: "إذاعة القرآن الكريم السعودية – البث الرسمي",
    description: "البث الصوتي والمرئي عبر منصة الإذاعات السعودية التابعة لهيئة الإذاعة والتلفزيون.",
    action: "استمع للبث الرسمي",
    href: "https://radioplus.sba.sa/live/4",
    state: "مصدر رسمي"
  },
  {
    number: "02",
    title: "قناة القرآن الكريم من الحرم المكي",
    description: "مشاهدة البث المباشر من المسجد الحرام، مع قناة السنة النبوية من المسجد النبوي.",
    action: "شاهد البث المباشر",
    href: "https://quran.tv/radio/",
    state: "بث مباشر"
  },
  {
    number: "03",
    title: "إذاعات القرآن الكريم والقرّاء",
    description: "محطات متعددة لقرّاء القرآن الكريم، مع إمكانية البحث عن القارئ واختيار إذاعته.",
    action: "تصفح الإذاعات",
    href: "https://quranradio.cc/ar/",
    state: "محطات متعددة"
  },
  {
    number: "04",
    title: "إذاعات من القاهرة ومكة",
    description: "منصة تضم إذاعات قرآنية وبث الحرمين وخدمات استماع متنوعة.",
    action: "اختر إذاعتك",
    href: "https://quranhayat.com/ar/mobile-main",
    state: "منصة استماع"
  },
  {
    number: "05",
    title: "إذاعات محراب",
    description: "إذاعات قرآنية متواصلة وقنوات القرآن والسنة من الحرمين.",
    action: "افتح الإذاعات",
    href: "https://mihrabmedia.com/ar/radios",
    state: "محطات قرآنية"
  },
  {
    number: "06",
    title: "تفسير الشيخ الشعراوي",
    description: "حلقات وخواطر الشيخ محمد متولي الشعراوي من قناته الرسمية على يوتيوب.",
    action: "استمع إلى حلقة",
    href: "https://www.youtube.com/watch?v=HPu3h1fvx1s",
    state: "قناة موثّقة"
  },
  {
    number: "07",
    title: "أرشيف خواطر الشعراوي",
    description: "فهرس للحلقات الصوتية والمرئية والمواد المقروءة؛ تُراجع حقوق إعادة الاستخدام قبل الدمج.",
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
      <p className="lead">اختر من مصادر الاستماع المتنوعة للقرآن الكريم، والبث المباشر من الحرمين، وتفسير الشيخ الشعراوي.</p>
      <section className="content-section">
        <h2>المحطات وروابط الاستماع</h2>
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
        <p>المشغّل الموحد ما زال قيد التطوير. لن يبدأ الصوت تلقائيًا، ولن ندمج أي بث قبل التأكد من رابط البث وحقوق استخدامه.</p>
        <span className="status">المشغّل الموحد قيد التطوير</span>
      </section>
      <footer className="footer"><a href="/">Hany Akl | هاني عقل</a><span>رسالة خير… وأثر يبقى</span></footer>
    </main>
  );
}
