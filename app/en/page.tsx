const sections = [
  ["01", "A Message of Goodness", "Faith, meaningful words, and human initiatives.", "/en/about", "Explore"],
  ["02", "Quran & Remembrance", "Quran references, selected supplications, and hadith with sources.", "/en/library", "Open the library"],
  ["03", "Supplications", "Quranic, Prophetic, and general supplications, clearly distinguished.", "/en/library#supplications", "Browse supplications"],
  ["04", "Quran Radio", "Alternative Quran radio links and tafsir resources.", "/en/radio", "Open radio"],
  ["05", "Video Library", "Selected media shared with respect for creators’ rights.", "", "In preparation"],
  ["06", "Articles & Reflections", "A space for knowledge, reflection, and beneficial words.", "", "In preparation"],
  ["07", "The Goodness Initiative", "Verified initiatives only after beneficiary and legal checks.", "", "Awaiting verification"],
  ["08", "Hany AI", "A future assistant with protected keys and reviewed content.", "", "Future phase"],
  ["09", "My Library", "Favorites and saved items after secure accounts are implemented.", "", "Requires accounts"]
];

export default function EnglishHomePage() {
  return <main className="english-page" lang="en" dir="ltr">
    <header className="topbar shell"><a className="wordmark" href="/en">HANY AKL<span>✦</span></a><nav aria-label="Main navigation"><a href="/en/about">About</a><a href="/en/library">Library</a><a href="/en/radio">Quran Radio</a><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Contact</a></nav><a className="language" href="/">العربية</a></header>
    <section className="hero shell"><div className="feather" aria-hidden="true">✧</div><p className="eyebrow">A MESSAGE OF GOODNESS</p><h1>Hany Akl</h1><p className="english-name">هاني عقل</p><div className="gold-rule"/><h2>Goodness shared. A lasting impact.</h2><p className="hero-copy">A thoughtful space bringing together faith, knowledge, and humanity—where kind words can reach hearts and inspire good.</p><div className="hero-actions"><a className="button button-gold" href="/en/library">Explore the Library</a><a className="button button-outline" href="/en/radio">Listen to Quran Radio</a></div><p className="english-copy">Faith · Humanity · Beneficial Knowledge</p></section>
    <section className="intro shell"><p className="eyebrow">OUR PURPOSE</p><h2>Words of goodness. An impact that lives on.</h2><p>A calm space for trustworthy faith-based and human-centered content. We respect original texts, credit our sources, and protect creators’ rights.</p></section>
    <section className="sections shell"><div className="section-heading"><div><p className="eyebrow">EXPLORE</p><h2>Explore the Platform</h2></div><p>Available sections are clearly identified. Features still in development are labeled honestly.</p></div><div className="section-grid">{sections.map((item) => <article className="section-card" key={item[0]}><span className="card-number">{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p>{item[3] ? <a className="card-link" href={item[3]}>{item[4]} →</a> : <span className="status">{item[4]}</span>}</article>)}</div></section>
    <section className="promise shell"><p className="eyebrow">OUR PROMISE</p><h2>Integrity before reach.</h2><p>We do not attribute hadith without a source, alter Quranic text, or republish material without permission. Goodness calls for honesty as much as it calls for good intentions.</p></section>
    <footer className="footer shell"><div><a className="wordmark" href="/en">HANY AKL</a><p>A Message of Goodness</p></div><div className="footer-links"><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a><a href="/en/privacy">Privacy</a><a href="/en/terms">Terms</a></div><small>© {new Date().getFullYear()} Hany Akl</small></footer>
  </main>;
}
