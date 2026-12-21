import LibrarySearch from "../../library/library-search";
import { getLocalizedLibraryEntries } from "../../library/localized-library-data";

export const metadata = { title: "Kur’an ve Zikir Kütüphanesi | Resalet Khair" };

export default function LocalizedLibraryPage() {
  const entries = getLocalizedLibraryEntries("tr");
  return (
    <main className="content-shell english-page" lang="tr" dir="ltr">
      <a className="back-link" href="/tr">← Ana sayfa</a>
      <span className="language"><a href="/library">العربية</a> · <a href="/en/library">English</a></span>
      <p className="eyebrow">BİLGİ KÜTÜPHANESİ</p>
      <h1>Kur’an ve Zikir Kütüphanesi</h1>
      <p className="lead">Kur’an kaynaklarını, peygamberî zikirleri, hadisleri ve genel duaları arayın. Dinî metinlerin asıl ifadelerini korumak için orijinal Arapça metinler gösterilir.</p>
      <section className="content-section">
        <h2>Kütüphaneyi keşfet</h2>
        <LibrarySearch entries={entries} language="tr" />
        <p className="source-note">Yalnızca İngilizce başlığı bulunan kayıtların başlıkları İngilizce gösterilir. Dinî metinlerin aslı Arapça korunur; doğrulanmamış çeviriler kanonik metin olarak sunulmaz.</p>
      </section>
      <footer className="footer"><a href="/tr">Resalet Khair</a><a href="/library">العربية</a><span>Bir iyilik mesajı</span></footer>
    </main>
  );
}
