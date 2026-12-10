export const metadata = { title: "إذاعة رسالة خير | القرآن والتفسير" };

const stations = [
  {
    number: "01",
    title: "إذاعة القرآن الكريم السعودية",
    description: "البث الإذاعي الرسمي من المملكة العربية السعودية.",
    action: "استمع من المصدر الرسمي",
    href: "https://radioplus.sba.sa/live/4",
    state: "المصدر الرسمي"
  },
  {
    number: "02",
    title: "قناة القرآن الكريم – الحرم المكي",
    description: "مشاهدة البث المباشر لقناة القرآن الكريم من المسجد الحرام.",
    action: "شاهد البث المباشر",
    href: "https://www.aloula.sa/live/quranradio",
    state: "بث مرئي مباشر"
  },
  {
    number: "03",
    title: "إذاعات القرآن والقرّاء",
    description: "مجموعة إذاعات قرآنية متنوعة، مع خيارات للقرّاء والتلاوات.",
    action: "تصفح الإذاعات",
    href: "https://quranradio.cc/ar/",
    state: "محطات متعددة"
  },
  {
    number: "04",
    title: "إذاعات القرآن الكريم – القرآن حياة",
    description: "محطات من دول مختلفة وتلاوات لكبار القرّاء.",
    action: "اختر إذاعتك",
    href: "https://quranhayat.com/ar/application-listen-to-the-radio",
    state: "منصة استماع"
  },
  {
    number: "05",
    title: "إذاعات محراب",
    description: "إذاعات قرآنية وقنوات من الحرمين الشريفين.",
    action: "افتح الإذاعات",
    href: "https://mihrabmedia.com/ar/radios",
    state: "محطات قرآنية"
  },
  {
    number: "06",
    title: "إذاعة القرآن الكريم من القاهرة",
    description: "التلاوات والبرامج التراثية من الإذاعة المصرية العريقة.",
    action: "استمع للبث",
    href: "https://www.holyquranradio.com",
    state: "إذاعة القاهرة"
  },
  {
    number: "07",
    title: "قناة القرآن الكريم السعودية",
    description: "البث الرسمي لقناة القرآن الكريم التابعة لهيئة الإذاعة والتلفزيون السعودية.",
    action: "شاهد القناة الرسمية",
    href: "https://www.youtube.com/@QuranTVSA/live",
    state: "قناة رسمية"
  },
  {
    number: "08",
    title: "تفسير الشيخ الشعراوي",
    description: "خواطر وتفسير الشيخ محمد متولي الشعراوي عبر قناته على يوتيوب.",
    action: "استمع إلى الحلقات",
    href: "https://www.youtube.com/results?search_query=تفسير+الشعراوي",
    state: "تفسير وخواطر"
  }
];

export default function QuranRadioPage() {
  return (
    <main className="content-shell radio-page">
      <a className="back-link" href="/">← الرئيسية</a>
      <span className="language"><a href="/en/radio">English</a> · العربية</span>
      <p className="eyebrow">QURAN · RECITATION · TAFSIR</p>
      <h1>إذاعة رسالة خير</h1>
      <p className="lead">مساحة هادئة للاستماع إلى القرآن الكريم، وإذاعاته من مصادرها، والتعرّف إلى التفسير والبرامج الإيمانية.</p>

      <section className="radio-feature">
        <div className="radio-feature-copy">
          <span className="radio-live-dot">استمع الآن</span>
          <h2>اجعل للروح نصيبًا من السكينة</h2>
          <p>اختر إذاعتك المفضلة، وسيتم فتح البث من الجهة الناشرة مباشرةً حفاظًا على جودة الصوت وحقوق أصحاب البث.</p>
          <a className="radio-primary" href="https://radioplus.sba.sa/live/4" target="_blank" rel="noreferrer">إذاعة القرآن الكريم السعودية <span>↗</span></a>
        </div>
        <div className="radio-feature-art" aria-hidden="true">
          <span className="radio-orbit radio-orbit-one" />
          <span className="radio-orbit radio-orbit-two" />
          <span className="radio-mic">♫</span>
          <small>رسالة خير · صوت يطمئن القلب</small>
        </div>
      </section>

      <section className="content-section">
        <div className="radio-section-heading">
          <div><span className="eyebrow">YOUR AUDIO SANCTUARY</span><h2>اختر ما تستمع إليه</h2></div>
          <span className="radio-count">08 مصادر للاستماع</span>
        </div>
        <div className="section-grid radio-grid">
          {stations.map((station) => (
            <article className="section-card radio-card" key={station.number}>
              <span className="card-number">{station.number}</span>
              <h3>{station.title}</h3>
              <p>{station.description}</p>
              <span className="status">{station.state}</span>
              <a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} ↗</a>
            </article>
          ))}
        </div>
      </section>

      <p className="radio-note">تنويه: البث يُقدَّم من مصادره الأصلية. قد يختلف التوفر حسب البلد أو المتصفح، ولا يبدأ أي صوت تلقائيًا.</p>
      <footer className="footer"><a href="/">رسالة خير</a><span>نورٌ يُهدى وأثرٌ يبقى</span></footer>
    </main>
  );
}
