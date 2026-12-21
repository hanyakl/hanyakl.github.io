export const metadata = { title: "Bibliothèque du Coran et du rappel | Resalet Khair" };

export default function FrenchLibraryPage() {
  return <main className="content-shell english-page" lang="fr" dir="ltr">
    <a className="back-link" href="/fr">← Accueil</a><span className="language"><a href="/library">العربية</a> · <a href="/en/library">English</a> · Français</span>
    <p className="eyebrow">BIBLIOTHÈQUE DU SAVOIR</p><h1>Bibliothèque du Coran et du rappel</h1>
    <p className="lead">Retrouvez les références coraniques, les invocations et les textes prophétiques disponibles. Les textes religieux originaux sont conservés en arabe afin de préserver leur formulation exacte.</p>
    <section className="content-section"><h2>Explorer les collections</h2><div className="section-grid">
      <article className="section-card"><span className="card-number">01</span><h3>Le Saint Coran</h3><p>Accéder aux références et aux rubriques du Coran.</p><a className="card-link" href="/library/quran">Ouvrir le Coran →</a></article>
      <article className="section-card"><span className="card-number">02</span><h3>Exégèse (Tafsir)</h3><p>Consulter les ressources d’explication du Coran.</p><a className="card-link" href="/library/tafsir">Explorer le Tafsir →</a></article>
      <article className="section-card"><span className="card-number">03</span><h3>Invocations et rappels</h3><p>Les rappels du matin et du soir et les invocations.</p><a className="card-link" href="/library/adhkar">Consulter les rappels →</a></article>
      <article className="section-card"><span className="card-number">04</span><h3>Hadiths prophétiques</h3><p>Les recueils et les références de la tradition prophétique.</p><a className="card-link" href="/library/hadith">Parcourir les hadiths →</a></article>
      <article className="section-card"><span className="card-number">05</span><h3>Les prophètes</h3><p>Récits et enseignements des prophètes.</p><a className="card-link" href="/library/prophets">Lire les récits →</a></article>
      <article className="section-card"><span className="card-number">06</span><h3>Les compagnons</h3><p>Biographies et leçons tirées de leur vie.</p><a className="card-link" href="/library/companions">Découvrir les compagnons →</a></article>
    </div><p className="source-note">Les rubriques de lecture détaillée peuvent encore afficher leur contenu original en arabe. Les traductions françaises des textes religieux ne sont pas ajoutées sans vérification éditoriale.</p></section>
    <footer className="footer"><a href="/fr">Resalet Khair</a><a href="/library">العربية</a><span>Un message de bonté</span></footer>
  </main>;
}
