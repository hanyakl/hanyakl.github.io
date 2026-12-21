export const metadata = { title: "Quran & Tafsir Radio | Hany Akl" };

const stations = [
  { number: "01", title: "Saudi Quran Radio", description: "Official Saudi radio service for Quran recitation.", action: "Open official radio", href: "https://radioplus.sba.sa/live/4", state: "Official source" },
  { number: "02", title: "Holy Quran Channel – Grand Mosque, Makkah", description: "Live visual broadcast from the Grand Mosque in Makkah.", action: "Watch live broadcast", href: "https://www.aloula.sa/live/quranradio", state: "External broadcast or programme" },
  { number: "03", title: "Quran Radio Stations & Reciters", description: "A collection of Quran radio streams and reciter options.", action: "Browse stations", href: "https://quranradio.cc/ar/", state: "External resource" },
  { number: "04", title: "Quran Hayat – Quran Radio Stations", description: "A listening platform featuring Quran stations from different countries.", action: "Choose a station", href: "https://quranhayat.com/ar/application-listen-to-the-radio", state: "External resource" },
  { number: "05", title: "Mihrab Quran Radio", description: "Quran radio streams and channels from the Two Holy Mosques.", action: "Open radio collection", href: "https://mihrabmedia.com/ar/radios", state: "External resource" },
  { number: "06", title: "Holy Quran Radio – Cairo", description: "Quran recitations and heritage programmes from Cairo.", action: "Listen to the broadcast", href: "https://www.holyquranradio.com", state: "External resource" },
  { number: "07", title: "Saudi Quran TV", description: "Official Saudi Quran television channel.", action: "Watch official channel", href: "https://www.youtube.com/@SaudiQuranTv/live", state: "External broadcast or programme" },
  { number: "08", title: "Sheikh Al-Shaarawi Tafsir", description: "Reflections and tafsir lessons by Sheikh Muhammad Metwally Al-Shaarawi.", action: "Browse tafsir lessons", href: "https://www.youtube.com/results?search_query=تفسير+الشعراوي", state: "External resource" },
  { number: "09", title: "Saudi Sunnah Channel – Prophet’s Mosque", description: "Official broadcast from the Prophet’s Mosque in Madinah.", action: "Watch official channel", href: "https://www.youtube.com/@SaudiSunnahTv/live", state: "External broadcast or programme" },
  { number: "10", title: "Holy Quran Channel – Makkah Live", description: "Official Quran channel broadcast from the Grand Mosque in Makkah.", action: "Watch live from Makkah", href: "https://www.youtube.com/@SaudiQuranTv/live", state: "External broadcast or programme" },
  { number: "11", title: "Mishary Alafasy Quran Radio", description: "Continuous Quran recitations by Sheikh Mishary Alafasy.", action: "Listen to recitations", href: "https://qurango.net/radio/mishary_alafasi", state: "External resource" },
  { number: "12", title: "Mustafa Ismail Quran Radio", description: "Selected Quran recitations by Sheikh Mustafa Ismail.", action: "Listen to recitations", href: "https://qurango.net/radio/mustafa_ismail", state: "External resource" },
  { number: "13", title: "Radio Islam International – South Africa", description: "International Islamic radio with religious, social and talk programmes.", action: "Listen to live radio", href: "https://radioislam.org.za/audio_stream", state: "External resource" },
  { number: "14", title: "Quran Radio Network – 260+ Stations", description: "A directory of hundreds of Quran stations by reciter, recitation and tafsir.", action: "Browse 260+ stations", href: "https://quranradio.cc/eng/", state: "260+ stations" },
  { number: "15", title: "Ar-Risalah Quran Radio Network", description: "A large collection of live Quran recitation and tafsir stations.", action: "Explore radio stations", href: "https://arrisalah.org/en/radio", state: "External resource" },
  { number: "16", title: "Quran Radio – Quran.com", description: "Quran listening stations with reciter and surah choices.", action: "Listen and choose a reciter", href: "https://quran.com/radio", state: "External resource" },
  { number: "17", title: "Sadaa – Quran Radios Worldwide", description: "Quran radio stations from multiple countries and independent reciter channels.", action: "Explore global stations", href: "https://sadaa.app/en/", state: "External resource" },
  { number: "18", title: "Radio Islam Indonesia", description: "Indonesian Quran stations, lessons and Islamic talks.", action: "Open radio player", href: "https://player.radioislam.or.id/", state: "External resource" },
  { number: "19", title: "Islam Channel", description: "International channel with faith, culture, family, documentary and children’s programmes.", action: "Watch programmes", href: "https://watch.islamchannel.tv/", state: "External broadcast or programme" },
  { number: "20", title: "IQRA TV", description: "Quran programmes, Q&A, lessons and family education in multiple languages.", action: "Watch programmes", href: "https://iqra.tv/iqra-tv-new/", state: "External broadcast or programme" },
  { number: "21", title: "Madani Channel English", description: "Educational and guidance programming with religious and social content.", action: "Watch live broadcast", href: "https://www.youtube.com/watch?v=CGZWEVaMsOI", state: "External broadcast or programme" },
  { number: "22", title: "Minhaj TV", description: "Lectures and learning resources on Quran, Hadith, Seerah and community topics.", action: "Explore lectures", href: "https://www.minhaj.tv/", state: "External broadcast or programme" },
  { number: "23", title: "Al Ehsaan TV", description: "Programmes on Quran, Hadith, Seerah, family, youth and humanitarian work.", action: "Watch the channel", href: "https://www.alehsaan.tv/", state: "External broadcast or programme" },
  { number: "24", title: "Risalah TV", description: "Global dawah channel with Quran content, Arabic learning and on-demand programmes.", action: "Watch the broadcast", href: "https://www.risalah.tv/", state: "External broadcast or programme" },
  { number: "25", title: "IQRA Programme Library", description: "Tafsir, religious Q&A, lessons and family education programmes.", action: "Browse programmes", href: "https://iqra.tv/iqra-tv-new/", state: "External resource" },
  { number: "26", title: "Minhaj Lecture Library", description: "Lectures and lessons on Quran, Hadith, Seerah and life topics.", action: "Browse lectures", href: "https://www.minhaj.tv/", state: "External resource" },
  { number: "27", title: "Islam Channel Programme Library", description: "Islamic series, documentaries, stories and family programmes on demand.", action: "Browse episodes", href: "https://watch.islamchannel.tv/", state: "External resource" }
];

export default function EnglishQuranRadioPage() {
  return (
    <main className="content-shell english-page" lang="en" dir="ltr">
      <a className="back-link" href="/en">← Home</a>
      <span className="language"><a href="/radio">العربية</a> · English</span>
      <p className="eyebrow">QURAN & TAFSIR RADIO</p>
      <h1>Quran & Tafsir Radio</h1>
      <p className="lead">Choose from multiple Quran listening sources, live broadcasts from the Two Holy Mosques, and Sheikh Al-Shaarawi's tafsir.</p>
      <section className="content-section">
        <h2>Stations & listening links</h2>
        <div className="section-grid">
          {stations.map((station) => (
            <article className="section-card" key={station.number}>
              <span className="card-number">{station.number}</span>
              <h3>{station.title}</h3>
              <p>{station.description}</p>
              <span className="status">{station.state}</span>
              <a className="card-link" href={station.href} target="_blank" rel="noreferrer">{station.action} →</a>
            </article>
          ))}
        </div>
      </section>
      <section className="content-section">
        <h2>Unified player</h2>
        <p>The unified in-platform player is still in development. Audio will never autoplay, and no stream will be embedded until its URL and usage rights are verified.</p>
        <span className="status">Unified player in development</span>
      </section>
      <footer className="footer"><a href="/en">Hany Akl</a><span>A Message of Goodness</span></footer>
    </main>
  );
}
