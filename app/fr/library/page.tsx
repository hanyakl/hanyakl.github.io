import LibrarySearch from "../../library/library-search";
import { getLocalizedLibraryEntries } from "../../library/localized-library-data";

export const metadata = { title: "Bibliothèque du Coran et du rappel | Resalet Khair" };

export default function LocalizedLibraryPage() {
  const entries = getLocalizedLibraryEntries("fr");
  return (
    <main className="content-shell english-page" lang="fr" dir="ltr">
      <a className="back-link" href="/fr">← Accueil</a>
      <span className="language"><a href="/library">العربية</a> · <a href="/en/library">English</a></span>
      <p className="eyebrow">BIBLIOTHÈQUE DU SAVOIR</p>
      <h1>Bibliothèque du Coran et du rappel</h1>
      <p className="lead">Recherchez les références coraniques, les invocations prophétiques, les hadiths et les prières générales. Les textes religieux originaux sont conservés en arabe afin de préserver leur formulation.</p>
      <section className="content-section">
        <h2>Parcourir la bibliothèque</h2>
        <LibrarySearch entries={entries} language="fr" />
        <p className="source-note">Les titres sont présentés en anglais lorsque seule cette version est disponible. Les textes religieux restent en arabe ; aucune traduction non vérifiée n’est présentée comme un texte canonique.</p>
      </section>
      <footer className="footer"><a href="/fr">Resalet Khair</a><a href="/library">العربية</a><span>Un message de bonté</span></footer>
    </main>
  );
}
