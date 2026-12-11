export const metadata = { title: "Quran & Tafsir Radio | Hany Akl" };

const stations = [
  {
    number: "01",
    title: "Saudi Quran Radio – Official Live Stream",
    description: "Audio and video broadcast through the Saudi Radio platform, operated by the Saudi Broadcasting Authority.",
    action: "Listen to the official stream",
    href: "https://radioplus.sba.sa/live/4",
    state: "Official source"
  },
  {
    number: "02",
    title: "Holy Quran Channel from Makkah",
    description: "Live coverage from the Grand Mosque, alongside the Sunnah Channel from the Prophet's Mosque.",
    action: "Watch the live broadcast",
    href: "https://quran.tv/radio/",
    state: "Live broadcast"
  },
  {
    number: "03",
    title: "Quran Radio Stations & Reciters",
    description: "Multiple Quran radio streams with options to search for and select a reciter.",
    action: "Browse radio stations",
    href: "https://quranradio.cc/ar/",
    state: "Multiple stations"
  },
  {
    number: "04",
    title: "Cairo and Makkah Quran Radios",
    description: "A listening platform featuring Quran radio stations, live coverage of the Two Holy Mosques, and more.",
    action: "Choose a station",
    href: "https://quranhayat.com/ar/mobile-main",
    state: "Listening platform"
  },
  {
    number: "05",
    title: "Mihrab Quran Radios",
    description: "Continuous Quran radio streams and Quran and Sunnah channels from the Two Holy Mosques.",
    action: "Open radio stations",
    href: "https://mihrabmedia.com/ar/radios",
    state: "Quran stations"
  },
  {
    number: "06",
    title: "Sheikh Al-Shaarawi's Tafsir",
    description: "Selected reflections and lessons by Sheikh Muhammad Metwally Al-Shaarawi from his verified YouTube channel.",
    action: "Listen to a lesson",
    href: "https://www.youtube.com/watch?v=HPu3h1fvx1s",
    state: "Verified channel"
  },
  {
    number: "07",
    title: "Al-Shaarawi Archive",
    description: "An index of audio, video, and reading materials. Reuse rights must be reviewed before embedding.",
    action: "Browse the archive",
    href: "https://elsharawy.com/",
    state: "Reference for review"
  }
];

export default function EnglishQuranRadioPage() {
  return (
    <main className="content-shell english-page" lang="en" dir="ltr">
      <a className="back-link" href="/en">← Home</a>
      <span className="language"><a href="/radio">العربية</a> · English</span>
      <p className="eyebrow">QURAN & TAFSIR RADIO</p>
      <h1>Quran & Tafsir Radio</h1>
      <p className="lead">Choose from multiple Quran listening sources, live broadcasts from the Two Holy Mosques, and Sheikh Al-Shaarawi's tafsir.</p>
      <section className="content-section">
        <h2>Stations & listening links</h2>
        <div className="section-grid">
          {stations.map((station) => (
            <article className="section-card" key={station.number}>
              <span className="card-number">{station.number}</span>
              <h3>{station.title}</h3>
              <p>{station.description}</p>
              <span className="status">{station.state}</span>
              <a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} →</a>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>Unified player</h2>
        <p>The unified in-platform player is still in development. Audio will never autoplay, and no stream will be embedded until its URL and usage rights are verified.</p>
        <span className="status">Unified player in development</span>
      </section>
      <footer className="footer"><a href="/en">Hany Akl</a><span>A Message of Goodness</span></footer>
    </main>
  );
}
