export const metadata = { title: "Quran & Tafsir Radio | Hany Akl" };

const stations = [
  {
    number: "01",
    title: "Saudi Quran Radio",
    description: "The Saudi Quran Radio broadcast through its verified YouTube channel.",
    action: "Listen to the broadcast",
    href: "https://www.youtube.com/watch?v=L5zjr8cY7us",
    state: "Verified channel"
  },
  {
    number: "02",
    title: "Quran Radio Stations Worldwide",
    description: "A directory featuring Quran radio stations from Egypt, Saudi Arabia, Sharjah, Kuwait, and other countries, plus reciter channels.",
    action: "Choose a station",
    href: "https://quranhayat.com/ar/application-listen-to-the-radio",
    state: "Radio directory"
  },
  {
    number: "03",
    title: "Makkah Quran Channel & Reciter Radios",
    description: "Live Quran channel coverage and a large collection of continuous recitations by renowned reciters.",
    action: "Open live stations",
    href: "https://quranradio.cc/ar/",
    state: "Independent platform"
  },
  {
    number: "04",
    title: "Sheikh Al-Shaarawi's Tafsir",
    description: "Selected reflections and lessons by Sheikh Muhammad Metwally Al-Shaarawi from his verified YouTube channel.",
    action: "Listen to a lesson",
    href: "https://www.youtube.com/watch?v=HPu3h1fvx1s",
    state: "Verified channel"
  },
  {
    number: "05",
    title: "Al-Shaarawi Archive",
    description: "An index of audio, video, and reading materials. Reuse rights must be reviewed before embedding or republishing.",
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
      <p className="lead">Choose a station for Quran recitation, tafsir, and alternative listening links.</p>
      <section className="content-section">
        <h2>Stations & alternative links</h2>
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
