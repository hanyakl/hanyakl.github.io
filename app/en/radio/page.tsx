export const metadata = { title: "Quran Radio | Hany Akl" };

export default function EnglishQuranRadioPage() {
  return (
    <main className="content-shell english-page" lang="en" dir="ltr">
      <a className="back-link" href="/en">← Home</a>
      <span className="language"><a href="/radio">العربية</a> · English</span>
      <p className="eyebrow">QURAN RADIO</p>
      <h1>Quran Radio</h1>
      <p className="lead">Listen to the Holy Quran through official broadcasters and open the stream at its original source.</p>
      <section className="content-section">
        <h2>Official broadcasts</h2>
        <p>Visit the live broadcast page of Jordan’s Ministry of Awqaf or the radio section of Jordan Radio and Television Corporation.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="https://www.awqaf.gov.jo/AR/Pages/البث_المباشر" target="_blank" rel="noreferrer">Ministry live broadcast</a>
          <a className="button button-outline" href="https://www.jrtv.gov.jo/radio/" target="_blank" rel="noreferrer">Jordan Radio & TV</a>
        </div>
      </section>
      <section className="content-section">
        <h2>On-platform player</h2>
        <p>We are preparing an embedded live player after verifying the official stream URL and its embedding terms. Audio will never autoplay; playback will remain under your control.</p>
        <span className="status">Embedded playback pending approval</span>
      </section>
      <footer className="footer"><a href="/en">Hany Akl</a><span>A Message of Goodness</span></footer>
    </main>
  );
}
