const sections = [
  ["01","Audio & Radio","Quran recitations, Quran radio, lessons and listening sources.","/en/radio","Open audio"],
  ["02","The Holy Quran","Read the Quran and explore its surahs and verses.","/en/library?category=quran","Read the Quran"],
  ["03","Remembrance & Supplications","Morning and evening adhkar, duas and occasion-based remembrance.","/en/library?category=adhkar","Browse remembrance"],
  ["04","Prophetic Hadith","Hadith collections, chapters, narrations and source references.","/en/library?category=hadith","Browse hadith"],
  ["05","Stories & Prophetic Biography","Stories of the Prophets, the Prophetic biography and the Companions.","/en/library","Explore stories"],
  ["06","Islamic Library","Quran, tafsir, hadith, seerah and beneficial knowledge in one library.","/en/library","Open the library"],
  ["07","Daily Articles","Daily reflections and articles, with access to the article archive.","/daily-articles","Read today's articles"],
  ["08","My Journey of Goodness","A personal space to follow your steps and ongoing good deeds.","/journey","Open my journey"]
];
const highlights = [
  ["Content integrity","Quranic text and hadith are preserved and attributed to their sources."],
  ["A complete experience","Reading, listening, remembrance, articles and useful tools in one place."],
  ["Goodness for everyone","A multilingual platform designed to make beneficial content accessible."]
];
export const metadata = { title: "Resalet Khair | A Message of Goodness", description: "A comprehensive platform for Quran, remembrance, knowledge and goodness." };
export default function EnglishHomePage() {
 return <main className="home-page english-page" lang="en" dir="ltr">
  <header className="topbar shell"><a className="wordmark" href="/en">RESALAT KHAIR</a><nav aria-label="Main navigation"><a href="/en">Home</a><a href="/en/library">Library</a><a href="/en/radio">Audio</a><a href="/daily-articles">Daily articles</a><a href="/journey">My journey</a><a href="/en/about">About</a></nav><a className="language" href="/">العربية</a></header>
  <section className="hero hero-premium shell"><div className="hero-copy-block"><p className="eyebrow">A MESSAGE OF GOODNESS</p><h1>Knowledge is light.<br/><span>Goodness leaves a mark.</span></h1><p className="hero-description">A comprehensive Islamic platform bringing together the Holy Quran, recitations, remembrance, Prophetic hadith, tafsir, the Prophetic biography, stories, beneficial articles and tools for everyday worship.</p><div className="hero-actions"><a className="button button-gold" href="/en/library">Explore the library →</a><a className="button button-outline" href="/en/radio">Listen to Quran ♫</a></div><p className="hero-note">Faith · Knowledge · Humanity</p></div><div className="hero-art" aria-label="Resalet Khair — A Message of Goodness"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-core"><span className="art-brand">RESALAT<br/>KHAIR</span><span className="art-arabic">رسالة خير</span><span className="art-line"></span><span className="art-caption">FAITH · KNOWLEDGE · HUMANITY</span></div></div></section>
  <section className="trust-strip shell" aria-label="Platform features">{highlights.map((item,i)=><article className="trust-item" key={item[0]}><span className="trust-index">0{i+1}</span><div><h2>{item[0]}</h2><p>{item[1]}</p></div></article>)}</section>
  <section className="sections shell"><div className="section-heading"><div><p className="eyebrow">ALL SECTIONS</p><h2>Explore the complete platform</h2></div><p>Every section has its own page and content. Choose a subject to continue.</p></div><div className="section-grid">{sections.map(item=><article className="section-card premium-card" key={item[0]}><span className="card-number">{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><a className="card-link" href={item[3]}>{item[4]} →</a></article>)}</div></section>
  <section className="manifesto shell"><p className="eyebrow">OUR PRINCIPLE</p><h2>Integrity before reach.<br/><span>Benefit before attention.</span></h2><p>We preserve Quranic text, distinguish Prophetic narrations from general supplications, identify sources, and respect the rights of content creators.</p><a className="text-link" href="/en/about">Discover our mission →</a></section>
  <footer className="footer shell"><div><a className="wordmark" href="/en">RESALAT KHAIR</a><p>A Message of Goodness · رسالة خير</p></div><div className="footer-links"><a href="/en/about">About</a><a href="/en/library">Library</a><a href="/en/radio">Audio</a><a href="/">العربية</a></div><small>© {new Date().getFullYear()} Resalet Khair</small></footer>
 </main>;
}