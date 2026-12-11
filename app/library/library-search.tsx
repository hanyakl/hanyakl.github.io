"use client";

import { useMemo, useState } from "react";

type LibraryEntry = {
  id: string;
  category: "quran" | "adhkar" | "hadith" | "dua";
  title: string;
  meta: string;
  description: string;
  text?: string;
  sourceUrl?: string;
};

type Props = {
  entries: LibraryEntry[];
  language: "ar" | "en";
};

const labels = {
  ar: {
    search: "ابحث في المكتبة بالعنوان أو النص أو المصدر…",
    all: "الكل",
    quran: "مراجع قرآنية",
    adhkar: "أذكار",
    hadith: "أحاديث",
    dua: "أدعية",
    results: "نتيجة",
    empty: "لا توجد نتائج مطابقة. جرّب كلمة أخرى.",
    copy: "نسخ النص",
    copied: "تم النسخ",
    source: "المصدر",
  },
  en: {
    search: "Search titles, Arabic text, or references…",
    all: "All",
    quran: "Quran references",
    adhkar: "Remembrance",
    hadith: "Hadith",
    dua: "Supplications",
    results: "results",
    empty: "No matching results. Try another search.",
    copy: "Copy text",
    copied: "Copied",
    source: "Source",
  },
};

export default function LibrarySearch({ entries, language }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [copied, setCopied] = useState("");
  const t = labels[language];
  const categories = [
    ["all", t.all],
    ["quran", t.quran],
    ["adhkar", t.adhkar],
    ["hadith", t.hadith],
    ["dua", t.dua],
  ];
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return entries.filter((entry) => {
      const inCategory = category === "all" || entry.category === category;
      const haystack = [entry.title, entry.meta, entry.description, entry.text ?? "", entry.id].join(" ").toLocaleLowerCase();
      return inCategory && (!needle || haystack.includes(needle));
    });
  }, [entries, query, category]);

  async function copyText(entry: LibraryEntry) {
    const value = entry.text || entry.description || entry.title;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(entry.id);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  }

  return (
    <div className="library-browser" dir={language === "ar" ? "rtl" : "ltr"}>
      <label className="library-search-label" htmlFor={`library-search-${language}`}>{t.search}</label>
      <input id={`library-search-${language}`} className="library-search-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
      <div className="library-filters" role="group" aria-label={language === "ar" ? "تصنيف المكتبة" : "Library categories"}>
        {categories.map(([value, label]) => (
          <button key={value} type="button" className={category === value ? "library-filter active" : "library-filter"} aria-pressed={category === value} onClick={() => setCategory(value)}>{label}</button>
        ))}
      </div>
      <p className="library-result-count" aria-live="polite">{filtered.length} {t.results}</p>
      {filtered.length === 0 ? <p className="library-empty">{t.empty}</p> : (
        <div className="content-list">
          {filtered.map((entry) => (
            <article className="content-item" key={entry.id}>
              <span className="eyebrow">{entry.meta}</span>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              {entry.text ? <p className="arabic-text" lang="ar" dir="rtl">{entry.text}</p> : null}
              <div className="library-card-actions">
                {entry.text ? <button type="button" className="library-text-action" onClick={() => void copyText(entry)}>{copied === entry.id ? t.copied : t.copy}</button> : null}
                {entry.sourceUrl ? <a href={entry.sourceUrl} target="_blank" rel="noreferrer">{t.source} ↗</a> : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
