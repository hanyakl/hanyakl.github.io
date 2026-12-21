import FeatureIcon from "../components/feature-icon";

const sections = [
  ["01", "The Quran", "Carefully referenced Quran content, respecting the text and its sources.", "/en/library", "Explore the library", "quran"],
  ["02", "Remembrance & Duas", "Useful selections, clearly distinguishing transmitted texts from general supplications.", "/en/library#adhkar", "Read and reflect", "remembrance"],
  ["03", "Prophetic Hadith", "Selected narrations presented with source and verification details.", "/en/library#hadith", "Browse the library", "hadith"],
  ["04", "Quran Radio", "A listening space built around streams whose sources are being reviewed.", "/en/radio", "Open radio", "radio"],
  ["05", "Knowledge & Reflections", "Articles and reflections connecting meaningful ideas with everyday life.", "", "Coming soon", "video"],
  ["06", "Video Library", "Purposeful media shared with respect for creators and publishing rights.", "", "Coming soon", "video"],
  ["07", "A Message of Goodness", "Humanitarian initiatives listed only after organizations and processes are verified.", "", "Under review", "humanity"],
  ["09", "My Space", "Save favorites and return to useful content when secure accounts are available.", "", "Future phase", "profile"]
];

const highlights = [
  ["Content integrity", "We distinguish Quran, hadith, and general supplications—and identify sources."],
  ["Made for everyone", "Arabic and English experiences designed for different devices and reading directions."],
  ["Good worth sharing", "Purposeful content that people can revisit and share with ease."]
];

export default function EnglishHomePage() {
  return <main className="home-page english-page" lang="en" dir="ltr">
    <header className="topbar shell"><a className="wordmark" href="/en">RESALAT KHAIR<span>✦</span></a><nav aria-label="Main navigation"><a href="/en/about">About</a><a href="/en/library">Library</a><a href="/en/radio">Quran Radio</a><a href="/en/about">Our principles</a></nav><a className="language" href="/">العربية ↗</a></header>
    <section className="hero hero-premium shell"><div className="hero-copy-block"><p className="eyebrow">A MESSAGE OF GOODNESS</p><h1>Knowledge is light.<br/><span>Goodness leaves a mark.</span></h1><p className="hero-description">An open platform for beneficial knowledge, remembrance, reflection, and humanitarian action. We bring trustworthy content closer to people, believing that shared goodness can reach further.</p><div className="hero-actions"><a className="button button-gold" href="/en/library">Explore the library <span aria-hidden="true">→</span></a><a className="button button-outline" href="/en/radio">Listen to Quran <span aria-hidden="true">♫</span></a></div><p className="hero-note">Arabic and English · For a lasting positive impact</p></div><div className="hero-art" aria-label="Resalet Khair — A Message of Goodness"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-core"><span className="art-star">✦</span><span className="art-brand">RESALAT<br/>KHAIR</span><span className="art-arabic">رسالة خير</span><span className="art-line"></span><span className="art-caption">FAITH · KNOWLEDGE · HUMANITY</span></div><span className="art-spark spark-one">✧</span><span className="art-spark spark-two">✦</span></div></section>
    <section className="trust-strip shell" aria-label="Platform principles">{highlights.map((item, i) => <article className="trust-item" key={item[0]}><span className="trust-index">0{i + 1}</span><div><h2>{item[0]}</h2><p>{item[1]}</p></div></article>)}</section>
    <section className="sections shell"><div className="section-heading"><div><p className="eyebrow">DISCOVER</p><h2>Spaces for goodness and knowledge</h2></div><p>Start with what you need today and explore sections designed to feel clear, welcoming, and easy to use.</p></div><div className="section-grid">{sections.map((item) => <article className="section-card premium-card" key={item[0]}><span className="feature-icon"><FeatureIcon name={item[5] as any} /></span><span className="card-number">{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p>{item[3] ? <a className="card-link" href={item[3]}>{item[4]} <span aria-hidden="true">→</span></a> : <span className="status">{item[4]}</span>}</article>)}</div></section>
    <section className="manifesto shell"><div className="manifesto-mark">“</div><p className="eyebrow">OUR PRINCIPLE</p><h2>Integrity before reach.<br/><span>Benefit before attention.</span></h2><p>We do not attribute words to faith without verification, confuse transmitted texts with general reflections, or use creative work without respecting its owner. We want a platform visitors can trust, benefit from, and return to.</p><a className="text-link" href="/en/about">Discover our mission →</a></section>
    <footer className="footer shell"><div><a className="wordmark" href="/en">RESALAT KHAIR<span>✦</span></a><p>A Message of Goodness · رسالة خير</p></div><div className="footer-links"><a href="/en/about">About</a><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a></div><small>© {new Date().getFullYear()} Hany Akl</small></footer>
  </main>;
}
