export const metadata = { title: "Quran & Tafsir Radio | Hany Akl" };

const stations = [
  {
    number: "01",
    title: "Jordan Quran Radio",
    description: "Access the Quran Radio broadcast through the Jordanian Ministry of Awqaf's official page.",
    action: "Open official broadcast",
    href: "https://www.awqaf.gov.jo/AR/Pages/البث_المباشر",
    state: "Official source"
  },
  {
    number: "02",
    title: "Sheikh Al-Shaarawi's Tafsir",
    description: "Selected reflections and lessons by Sheikh Muhammad Metwally Al-Shaarawi from his verified YouTube channel.",
    action: "Listen to a lesson",
    href: "https://www.youtube.com/watch?v=HPu3h1fvx1s",
    state: "Official channel"
  },
  {
    number: "03",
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
      <p className="lead">Choose what you would like to hear: Quran recitation, thoughtful explanation, and beneficial content from its original sources.</p>
      <section className="content-section">
        <h2>Available stations</h2>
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
        <p>Next, we will bring the stations together in one player with play and stop controls. Starting another station will stop the previous one. Audio will never autoplay. No stream or recording will be embedded until its URL and usage rights are verified.</p>
        <span className="status">Unified player in development</span>
      </section>
      <footer className="footer"><a href="/en">Hany Akl</a><span>A Message of Goodness</span></footer>
    </main>
  );
}
