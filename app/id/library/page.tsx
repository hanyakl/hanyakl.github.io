import LibrarySearch from "../../library/library-search";
import { getLocalizedLibraryEntries } from "../../library/localized-library-data";

export const metadata = { title: "Pustaka Al-Qur’an dan Zikir | Resalet Khair" };

export default function LocalizedLibraryPage() {
  const entries = getLocalizedLibraryEntries("id");
  return (
    <main className="content-shell english-page" lang="id" dir="ltr">
      <a className="back-link" href="/id">← Beranda</a>
      <span className="language"><a href="/library">العربية</a> · <a href="/en/library">English</a></span>
      <p className="eyebrow">PUSTAKA ILMU</p>
      <h1>Pustaka Al-Qur’an dan Zikir</h1>
      <p className="lead">Cari referensi Al-Qur’an, zikir Nabi, hadis, dan doa umum. Teks asli berbahasa Arab dipertahankan untuk menjaga keakuratan redaksi sumber.</p>
      <section className="content-section">
        <h2>Jelajahi pustaka</h2>
        <LibrarySearch entries={entries} language="id" />
        <p className="source-note">Judul ditampilkan dalam bahasa Inggris jika hanya versi tersebut yang tersedia. Teks keagamaan tetap dalam bahasa Arab; terjemahan yang belum ditinjau tidak disajikan sebagai teks kanonis.</p>
      </section>
      <footer className="footer"><a href="/id">Resalet Khair</a><a href="/library">العربية</a><span>Pesan kebaikan</span></footer>
    </main>
  );
}
