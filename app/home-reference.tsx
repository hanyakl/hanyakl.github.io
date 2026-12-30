"use client";

import { useEffect, useState } from "react";
import PrayerTools from "./prayer-tools";
import ReliableRadioPlayer from "./radio-player";
import "./home-reference.css";

const tiles = [
  { title: "القرآن الكريم", href: "/library/quran", image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=700&q=85", icon: "۞" },
  { title: "الحديث والسنة", href: "/library/hadith", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85", icon: "▤" },
  { title: "السيرة النبوية", href: "/library/seerah", image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=700&q=85", icon: "☪" },
  { title: "قصص الأنبياء", href: "/library/prophets", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85", icon: "◈" },
  { title: "الأذكار والدعاء", href: "/library/adhkar", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=85", icon: "☼" },
  { title: "الفتاوى والاستشارات", soon: true, image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=700&q=85", icon: "✥" },
  { title: "المكتبة الإسلامية", href: "/library", image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=700&q=85", icon: "▥" },
  { title: "أكاديمية رسالة خير", href: "/academy", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=700&q=85", icon: "✦" }
];

function HeaderIcon({ children }: { children: React.ReactNode }) {
  return <span className="rh-head-icon" aria-hidden="true">{children}</span>;
}

export default function HomeReference() {
  const [count, setCount] = useState(0);
  const [article, setArticle] = useState({ title: "اجعل للقرآن نصيبًا ثابتًا من يومك", body: "اختر وقتًا هادئًا، واقرأ بتأنٍّ، وافهم معنى ما تقرأ من تفسير موثوق. القليل الدائم يربّي الصلة ويجعل القرآن حاضرًا في يومك." });
  useEffect(() => {
    try { const saved = Number(localStorage.getItem("resalet-khair-tasbeeh-count") || "0"); if (Number.isSafeInteger(saved) && saved >= 0) setCount(saved); } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem("resalet-khair-tasbeeh-count", String(count)); } catch {} }, [count]);
  useEffect(() => {
    let active = true;
    fetch("/api/daily-articles?edition=morning", { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (active && data?.articles?.length) setArticle({ title: data.articles[0].title, body: data.articles[0].body }); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  return <main className="rh-home" dir="rtl">
    <section className="rh-hero">
      <div className="rh-hero-photo" />
      <div className="rh-top-actions"><a href="/search" aria-label="بحث"><HeaderIcon>⌕</HeaderIcon></a><a href="/about" aria-label="حساب المنصة"><HeaderIcon>♙</HeaderIcon></a><a href="/projects" aria-label="القائمة"><HeaderIcon>☰</HeaderIcon></a></div>
      <a className="rh-brand" href="/" aria-label="رسالة خير - الرئيسية"><img src="/feather-gold.svg" alt="" /><strong>رسالة خير</strong><small>منصة إسلامية تعليمية شاملة</small></a>
    </section>

    <section className="rh-ayah" aria-label="آية اليوم">
      <span className="rh-ayah-label">آية اليوم</span><span className="rh-ayah-arrow">‹</span>
      <div><h1>﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ﴾</h1><small>سورة هود · الآية ٨٨</small></div><span className="rh-ayah-arrow">›</span>
    </section>

    <section className="rh-tools-row">
      <div className="rh-tasbeeh"><div className="rh-box-title">التسبيح</div><div className="rh-tasbeeh-content"><span className="rh-beads">۞</span><button className="rh-plus" onClick={() => setCount(v => v + 1)} aria-label="زيادة التسبيح">＋</button><strong aria-live="polite">{count}</strong><button className="rh-reset" onClick={() => setCount(0)} aria-label="إعادة العداد">↻</button></div></div>
      <div className="rh-prayer"><div className="rh-box-title">📍 مواقيت الصلاة · إربد</div><PrayerTools /></div>
    </section>

    <section className="rh-tiles" aria-label="أقسام رسالة خير">
      {tiles.map(tile => tile.soon ? <div className="rh-tile rh-tile-soon" key={tile.title} style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.94),rgba(0,0,0,.12)),url("${tile.image}")` }}><span className="rh-tile-icon">{tile.icon}</span><strong>{tile.title}</strong><small>قريباً</small></div> : <a className="rh-tile" href={tile.href} key={tile.title} style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.94),rgba(0,0,0,.08)),url("${tile.image}")` }}><span className="rh-tile-icon">{tile.icon}</span><strong>{tile.title}</strong></a>)}
    </section>

    <section className="rh-quick-links" aria-label="أدوات المنصة">
      <a href="/studio"><span>✎</span><b>استوديو رسالة خير</b><small>إنشاء منشورات وتصاميم</small></a>
      <a href="/visuals"><span>▣</span><b>المرئيات</b><small>مكتبة المواد المرئية</small></a>
      <a href="/daily-articles"><span>▤</span><b>المقالات والمواعظ</b><small>اقرأ وشارك</small></a>
    </section>

    <section className="rh-feature-row" aria-label="الإذاعة ومقال اليوم">
      <div className="rh-radio-section">
        <div className="rh-box-title">🎙 راديو رسالة خير</div>
        <ReliableRadioPlayer />
      </div>

    <section className="rh-article">
      <div className="rh-article-image" />
      <div className="rh-article-copy"><span className="rh-box-title">▤ مقال اليوم</span><h2>{article.title}</h2><p>{article.body}</p><a href="/daily-articles">اقرأ المقالات الآن　❯</a></div>
    </section>
    </section>

    <nav className="rh-bottom" aria-label="التنقل الرئيسي">
      <a href="/settings"><span>⚙</span><b>الإعدادات</b></a><a href="/projects"><span>▦</span><b>المزيد</b></a><a href="/studio"><span>✎</span><b>الاستوديو</b></a><a className="rh-current" href="/"><span>⌂</span><b>الرئيسية</b></a><a href="/visuals"><span>▣</span><b>المرئيات</b></a><a href="/journey"><span>♧</span><b>المتابعة</b></a><a href="/search"><span>⌕</span><b>بحث</b></a>
    </nav>
  </main>;
}
