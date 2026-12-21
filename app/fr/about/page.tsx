export const metadata = { title: "À propos | Resalet Khair" };

export default function FrenchAboutPage() {
  return <main className="content-shell english-page" lang="fr" dir="ltr">
    <a className="back-link" href="/fr">← Accueil</a>
    <span className="language"><a href="/">العربية</a> · <a href="/en">English</a> · Français</span>
    <p className="eyebrow">À PROPOS DE LA PLATEFORME</p><h1>À propos de Resalet Khair</h1>
    <p className="lead">Un message de bonté. Une empreinte durable.</p>
    <section className="content-section"><h2>Notre mission</h2><p>Créer un espace utile qui réunit la foi, le savoir et l’humanité, et partager des paroles bénéfiques avec responsabilité, en respectant les sources fiables et les droits des créateurs.</p></section>
    <section className="content-section"><h2>Nos engagements</h2><ul className="promise-list"><li>Indiquer avec précision les sources des versets coraniques et des hadiths.</li><li>Ne jamais modifier le texte du Coran ni présenter une parole non vérifiée comme un hadith prophétique.</li><li>Respecter les droits des récitations, des images, des vidéos et des traductions.</li><li>Présenter clairement les services disponibles et les fonctionnalités encore en développement.</li><li>Ne pas collecter de dons avant la vérification du bénéficiaire et des exigences légales et financières.</li></ul></section>
    <section className="content-section"><h2>Suivre Un message de bonté</h2><div className="footer-links"><a href="https://www.facebook.com/share/1AE34i5yzC/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.instagram.com/hani_aqel/" target="_blank" rel="noreferrer">Instagram</a></div></section>
    <footer className="footer"><a href="/fr">Resalet Khair</a><span>Un message de bonté</span><a href="/en">English</a></footer>
  </main>;
}
