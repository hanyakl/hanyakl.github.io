"use client";

import "./tafsir-reader.css";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { LibraryHeader, LibraryFooter } from "../library-brand";

type Edition = {
  identifier: string;
  language: string;
  name: string;
  englishName?: string;
  format: string;
  type: string;
};
type Surah = {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
  revelationType: string;
};
type Ayah = { numberInSurah: number; text: string; number: number };
type QuranAyah = { numberInSurah: number; text: string; number: number };
type ApiResponse<T> = { code: number; status: string; data: T };

const API = "https://api.alquran.cloud/v1";

export default function TafsirReader() {
  const [editions, setEditions] = useState<Edition[]>([]);
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [editionId, setEditionId] = useState("");
  const [surahNumber, setSurahNumber] = useState("1");
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [quranAyahs, setQuranAyahs] = useState<QuranAyah[]>([]);
  const [loadingBooks, setLoadingBooks] = useState(true);
  const [loadingText, setLoadingText] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`${API}/edition/type/tafsir?format=text&language=ar`).then(r => {
        if (!r.ok) throw new Error("تعذر تحميل فهرس كتب التفسير");
        return r.json() as Promise<ApiResponse<Edition[]>>;
      }),
      fetch(`${API}/surah`).then(r => {
        if (!r.ok) throw new Error("تعذر تحميل فهرس السور");
        return r.json() as Promise<ApiResponse<Surah[]>>;
      })
    ]).then(([bookData, surahData]) => {
      if (!active) return;
      const books = (bookData.data || []).filter(x => x.identifier && x.language === "ar" && x.type === "tafsir");
      setEditions(books);
      setSurahs(surahData.data || []);
      if (books.length) setEditionId(books[0].identifier);
      if (!books.length) setError("لم يُرجع المصدر كتب تفسير عربية في الوقت الحالي.");
    }).catch(e => {
      if (active) setError(e instanceof Error ? e.message : "حدث خطأ أثناء تحميل الفهرس.");
    }).finally(() => { if (active) setLoadingBooks(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!editionId || !surahNumber) return;
    let active = true;
    setLoadingText(true);
    setError("");
    setAyahs([]);
    setQuranAyahs([]);
    Promise.all([
      fetch(`${API}/surah/${surahNumber}/${encodeURIComponent(editionId)}`).then(r => {
        if (!r.ok) throw new Error("تعذر تحميل نص التفسير لهذه السورة.");
        return r.json() as Promise<ApiResponse<{ ayahs: Ayah[] }>>;
      }),
      fetch(`${API}/surah/${surahNumber}/quran-uthmani`).then(r => {
        if (!r.ok) throw new Error("تعذر تحميل نص الآيات القرآنية.");
        return r.json() as Promise<ApiResponse<{ ayahs: QuranAyah[] }>>;
      })
    ]).then(([result, quranResult]) => {
      if (!active) return;
      const rows = result.data?.ayahs || [];
      setAyahs(rows);
      setQuranAyahs(quranResult.data?.ayahs || []);
      if (!rows.length) setError("لم يتوفر نص لهذه السورة في الطبعة المختارة.");
    })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : "تعذر تحميل التفسير أو الآيات."); })
      .finally(() => { if (active) setLoadingText(false); });
    return () => { active = false; };
  }, [editionId, surahNumber]);

  const selectedBook = editions.find(book => book.identifier === editionId);
  const selectedSurah = surahs.find(surah => String(surah.number) === surahNumber);
  const filteredBooks = useMemo(() => editions.filter(book =>
    `${book.name} ${book.englishName || ""} ${book.identifier}`.toLowerCase().includes(search.toLowerCase().trim())
  ), [editions, search]);

  return <main className="library-experience"><div className="library-wrap">
    <LibraryHeader />
    <Link className="library-back" href="/library">← العودة إلى المكتبة</Link>
    <section className="detail-hero">
      <div className="detail-copy">
        <p className="library-kicker">THE COMPLETE TAFSIR LIBRARY</p>
        <h1>مكتبة كتب التفسير</h1>
        <h2>اقرأ التفسير من مصدره، سورةً سورة</h2>
        <p>فهرس متصل بقاعدة بيانات المصاحف والتفاسير. اختر الكتاب والسورة لعرض النص المتاح كاملًا للسورة، مع بيانات الطبعة والمصدر.</p>
        <span className="detail-ornament">✦ ━━━━━━━━━</span>
      </div>
      <div className="detail-image" style={{backgroundImage:"linear-gradient(90deg,rgba(9,8,7,.05),rgba(9,8,7,.1)),url(https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1400&q=85)"}} />
    </section>

    <section className="detail-body">
      <div className="detail-main">
        <p className="library-kicker">BROWSE THE ORIGINAL TEXT</p>
        <h2>اختر كتاب التفسير والسورة</h2>
        <div className="tafsir-controls">
          <label className="tafsir-field">ابحث عن كتاب
            <input className="library-search-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="اسم الكتاب أو المؤلف" />
          </label>
          <label className="tafsir-field">كتاب التفسير
            <select className="library-search-input" value={editionId} onChange={e=>setEditionId(e.target.value)} disabled={loadingBooks || !filteredBooks.length}>
              {filteredBooks.map(book=><option key={book.identifier} value={book.identifier}>{book.name}</option>)}
            </select>
          </label>
          <label className="tafsir-field">السورة
            <select className="library-search-input" value={surahNumber} onChange={e=>setSurahNumber(e.target.value)}>
              {surahs.map(surah=><option key={surah.number} value={surah.number}>{surah.number}. {surah.name} — {surah.englishName}</option>)}
            </select>
          </label>
        </div>
        <div className="tafsir-reader">
          <div className="tafsir-reader-heading">
            <div><span className="library-kicker">READING NOW</span><h2>{selectedBook?.name || "فهرس كتب التفسير"}</h2><p>{selectedSurah?.name || "اختر سورة"} {selectedSurah ? ` · ${selectedSurah.numberOfAyahs} آية` : ""}</p></div>
            <span className="tafsir-source-mark">۞</span>
          </div>
          {loadingBooks && <p className="tafsir-message">جارٍ تحميل فهرس كتب التفسير…</p>}
          {loadingText && <p className="tafsir-message">جارٍ تحميل نص السورة…</p>}
          {!loadingBooks && editions.length === 0 && <p className="tafsir-message">لم يصل فهرس الكتب من مزود الخدمة. حاول تحديث الصفحة لاحقًا.</p>}
          {error && <p className="tafsir-error" role="status">{error}</p>}
          {!loadingText && ayahs.length > 0 && <div className="tafsir-ayah-list">
            {ayahs.map(ayah=><article className="tafsir-ayah" key={ayah.number}>
              <div className="tafsir-ayah-number">الآية {ayah.numberInSurah}</div>
              <div className="tafsir-verse-text" lang="ar" dir="rtl">﴿{quranAyahs.find(v => v.numberInSurah === ayah.numberInSurah)?.text || "تعذر تحميل نص الآية"}﴾ <span className="tafsir-verse-number-inline">({ayah.numberInSurah})</span></div><div className="tafsir-explanation-label">التفسير</div><p className="tafsir-explanation">{ayah.text}</p>
            </article>)}
          </div>}
          <div className="tafsir-attribution">
            <b>المصدر والحقوق</b>
            <p>النص مقدم عبر واجهة AlQuran Cloud API. تُعرض بيانات الطبعة كما يوردها المصدر، ولا تُنسب النصوص إلى طبعة بعينها خارج بياناتها. قد تختلف الكتب المتاحة بحسب ما يوفره المصدر.</p>
            <a href="https://alquran.cloud/api" target="_blank" rel="noreferrer">توثيق مصدر البيانات ↗</a>
          </div>
        </div>
      </div>
      <aside className="detail-aside"><span>✦</span><h3>أمانة النقل</h3><p>نُظهر نص التفسير كما يورده المصدر، ونفصل بين كلام المفسر وأي شرح أو تعليق إضافي.</p><small>إذا لم تتوفر طبعة أو سورة في الخدمة، نوضح ذلك بدل استبدال النص بمحتوى غير موثق.</small></aside>
    </section>
    <LibraryFooter />
  </div></main>;
}
