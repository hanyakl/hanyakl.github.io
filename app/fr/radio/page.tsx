export const metadata = { title: "Radio du Coran et du Tafsir | Resalet Khair" };

const stations = [
  { number: "01", title: "Radio du Coran d’Arabie saoudite", description: "Diffusion audio et vidéo via la plateforme officielle de la radio saoudienne.", action: "Écouter la diffusion officielle", href: "https://radioplus.sba.sa/live/4", state: "Source officielle" },
  { number: "02", title: "Chaîne du Saint Coran de La Mecque", description: "Diffusion en direct depuis la Grande Mosquée, avec la chaîne de la Sunna.", action: "Regarder la diffusion", href: "https://quran.tv/radio/", state: "Diffusion en direct" },
  { number: "03", title: "Radios du Coran et récitateurs", description: "Une plateforme proposant plusieurs radios coraniques et des choix de récitateurs.", action: "Parcourir les radios", href: "https://quranradio.cc/ar/", state: "Plusieurs stations" },
  { number: "04", title: "Radios du Caire et de La Mecque", description: "Une plateforme d’écoute réunissant plusieurs stations et retransmissions.", action: "Choisir une station", href: "https://quranhayat.com/ar/mobile-main", state: "Plateforme d’écoute" },
  { number: "05", title: "Radios Mihrab", description: "Des flux de récitation du Coran et des chaînes des Deux Saintes Mosquées.", action: "Ouvrir les radios", href: "https://mihrabmedia.com/ar/radios", state: "Radios coraniques" },
  { number: "06", title: "Exégèse du cheikh Al-Shaarawi", description: "Sélections de réflexions et de cours du cheikh Muhammad Metwally Al-Shaarawi.", action: "Écouter un cours", href: "https://www.youtube.com/watch?v=HPu3h1fvx1s", state: "Lien de référence" },
  { number: "07", title: "Archives Al-Shaarawi", description: "Un index de ressources audio, vidéo et écrites. Les droits de réutilisation doivent être vérifiés avant toute intégration.", action: "Consulter les archives", href: "https://elsharawy.com/", state: "Référence à examiner" }
];

export default function FrenchRadioPage() {
  return <main className="content-shell english-page" lang="fr" dir="ltr">
    <a className="back-link" href="/fr">← Accueil</a><span className="language"><a href="/radio">العربية</a> · <a href="/en/radio">English</a> · Français</span>
    <p className="eyebrow">RADIO DU CORAN ET DU TAFSIR</p><h1>Radio du Coran et du Tafsir</h1>
    <p className="lead">Choisissez parmi plusieurs sources d’écoute du Coran, des retransmissions des Deux Saintes Mosquées et des cours d’exégèse.</p>
    <section className="content-section"><h2>Stations et liens d’écoute</h2><div className="section-grid">{stations.map((station) => <article className="section-card" key={station.number}><span className="card-number">{station.number}</span><h3>{station.title}</h3><p>{station.description}</p><span className="status">{station.state}</span><a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} →</a></article>)}</div></section>
    <section className="content-section"><h2>Lecteur intégré</h2><p>Le lecteur unifié de la plateforme est encore en développement. Aucun flux audio ne démarre automatiquement et les liens s’ouvrent auprès de leurs sources.</p><span className="status">Lecteur unifié en développement</span></section>
    <footer className="footer"><a href="/fr">Resalet Khair</a><span>Un message de bonté</span></footer>
  </main>;
}
