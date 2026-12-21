import FeatureIcon from "../components/feature-icon";

const sections = [
  ["01", "Le Saint Coran", "Des références coraniques présentées avec soin et respect des sources.", "/fr/library", "Explorer la bibliothèque", "quran"],
  ["02", "Rappels et invocations", "Des textes utiles, en distinguant les textes transmis des invocations générales.", "/fr/library", "Lire et méditer", "remembrance"],
  ["03", "La tradition prophétique", "Des hadiths présentés avec leurs sources et leurs références.", "/fr/library", "Parcourir la bibliothèque", "hadith"],
  ["04", "Radio du Coran", "Un espace d’écoute proposant des sources de diffusion à consulter.", "/fr/radio", "Ouvrir la radio", "radio"],
  ["05", "Savoir et réflexions", "Des articles et réflexions pour relier les idées utiles à la vie quotidienne.", "/fr/about", "En savoir plus", "knowledge"],
  ["06", "Une parole de bonté", "Une plateforme ouverte au savoir bénéfique, au rappel et à l’action humaine.", "/fr/about", "Notre mission", "humanity"]
];

const values = [
  ["La fiabilité", "Nous distinguons le Coran, les hadiths et les invocations générales, en indiquant les sources."],
  ["Pour tous", "Une expérience accessible, pensée pour différentes langues et différents appareils."],
  ["Le bien à partager", "Un contenu utile que chacun peut retrouver et partager simplement."]
];

export const metadata = { title: "Resalet Khair | Un message de bonté", description: "Une plateforme de foi, de connaissance et d’humanité." };

export default function FrenchHomePage() {
  return <main className="home-page english-page" lang="fr" dir="ltr">
    <header className="topbar shell"><a className="wordmark" href="/fr">RESALAT KHAIR<span>✦</span></a><nav aria-label="Navigation principale"><a href="/fr/about">À propos</a><a href="/fr/library">Bibliothèque</a><a href="/fr/radio">Radio du Coran</a></nav><a className="language" href="/">العربية</a></header>
    <section className="hero hero-premium shell"><div className="hero-copy-block"><p className="eyebrow">UN MESSAGE DE BONTÉ</p><h1>Le savoir est une lumière.<br/><span>La bonté laisse une trace.</span></h1><p className="hero-description">Une plateforme ouverte dédiée au savoir bénéfique, au rappel, à la réflexion et à l’action humanitaire. Nous rapprochons les contenus fiables de chacun, convaincus que le bien partagé peut aller plus loin.</p><div className="hero-actions"><a className="button button-gold" href="/fr/library">Explorer la bibliothèque <span aria-hidden="true">→</span></a><a className="button button-outline" href="/fr/radio">Écouter le Coran <span aria-hidden="true">♫</span></a></div><p className="hero-note">Arabe · Français · Anglais — Pour un impact positif durable</p></div><div className="hero-art" aria-label="Resalet Khair — Un message de bonté"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-core"><span className="art-star">✦</span><span className="art-brand">RESALAT<br/>KHAIR</span><span className="art-arabic">رسالة خير</span><span className="art-line"></span><span className="art-caption">FOI · SAVOIR · HUMANITÉ</span></div><span className="art-spark spark-one">✧</span><span className="art-spark spark-two">✦</span></div></section>
    <section className="trust-strip shell" aria-label="Les principes de la plateforme">{values.map((item, i) => <article className="trust-item" key={item[0]}><span className="trust-index">0{i + 1}</span><div><h2>{item[0]}</h2><p>{item[1]}</p></div></article>)}</section>
    <section className="sections shell"><div className="section-heading"><div><p className="eyebrow">DÉCOUVRIR</p><h2>Des espaces de bonté et de connaissance</h2></div><p>Commencez par ce dont vous avez besoin aujourd’hui et découvrez des rubriques claires et faciles à consulter.</p></div><div className="section-grid">{sections.map((item) => <article className="section-card premium-card" key={item[0]}><span className="feature-icon"><FeatureIcon name={item[5] as any} /></span><span className="card-number">{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><a className="card-link" href={item[3]}>{item[4]} <span aria-hidden="true">→</span></a></article>)}</div></section>
    <section className="manifesto shell"><div className="manifesto-mark">“</div><p className="eyebrow">NOTRE ENGAGEMENT</p><h2>L’intégrité avant la portée.<br/><span>L’utilité avant l’attention.</span></h2><p>Nous attribuons chaque texte à sa source avec prudence, sans présenter une parole non vérifiée comme un hadith. Nous respectons également les droits des créateurs et la confiance de nos visiteurs.</p><a className="text-link" href="/fr/about">Découvrir notre mission →</a></section>
    <footer className="footer shell"><div><a className="wordmark" href="/fr">RESALAT KHAIR<span>✦</span></a><p>Un message de bonté · رسالة خير</p></div><div className="footer-links"><a href="/fr/about">À propos</a><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a></div><small>© {new Date().getFullYear()} Resalet Khair</small></footer>
  </main>;
}
