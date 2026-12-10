const sections = [
  ["01", "A Message of Goodness", "Faith, meaningful words, and human initiatives.", "/en/about"],
  ["02", "Quran & Remembrance", "Quran references, selected supplications, and hadith with sources.", "/en/library"],
  ["03", "Quran Radio", "An optional service after an authorized source is approved.", ""],
  ["04", "Video Library", "Carefully selected media shared with respect for creators’ rights.", ""],
  ["05", "Articles & Reflections", "A space for knowledge, reflection, and beneficial words.", ""],
  ["06", "Hany AI", "An Arabic-first digital assistant with protected keys and content review.", ""]
];

export default function EnglishHomePage() {
  return <main className="english-page" lang="en" dir="ltr">
    <header className="topbar shell"><a className="wordmark" href="/en">HANY AKL<span>✦</span></a><nav><a href="/en/about">About</a><a href="/en/library">Library</a><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Contact</a></nav><a className="language" href="/">العربية</a></header>
    <section className="hero shell"><div className="feather">✧</div><p className="eyebrow">A MESSAGE OF GOODNESS</p><h1>Hany Akl</h1><p className="english-name">هاني عقل</p><div className="gold-rule"/><h2>Goodness shared. A lasting impact.</h2><p className="hero-copy">A thoughtful space bringing together faith, knowledge, and humanity—where kind words can reach hearts and inspire good.</p><div className="hero-actions"><a className="button button-gold" href="/en/library">Explore the Library</a><a className="button button-outline" href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Follow A Message of Goodness</a></div><p className="english-copy">Faith · Humanity · Beneficial Knowledge</p></section>
    <section className="intro shell"><p className="eyebrow">OUR PURPOSE</p><h2>Words of goodness. An impact that lives on.</h2><p>A calm space for trustworthy faith-based and human-centered content. We respect original texts, credit our sources, and protect creators’ rights.</p></section>
    <section className="sections shell"><div className="section-heading"><div><p className="eyebrow">EXPLORE</p><h2>Explore the Platform</h2></div><p>Available sections are clearly identified. Features still in development are labeled honestly.</p></div><div className="section-grid">{sections.map((item) => <article className="section-card" key={item[0]}><span className="card-number">{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p>{item[3] ? <a className="card-link" href={item[3]}>Explore →</a> : <span className="status">In preparation</span>}</article>)}</div></section>
    <section className="promise shell"><p className="eyebrow">OUR PROMISE</p><h2>Integrity before reach.</h2><p>We do not attribute hadith without a source, alter Quranic text, or republish material without permission. Goodness calls for honesty as much as it calls for good intentions.</p></section>
    <footer className="footer shell"><a className="wordmark" href="/en">HANY AKL</a><div className="footer-links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/">العربية</a></div><small>© {new Date().getFullYear()} Hany Akl</small></footer>
  </main>;
}
