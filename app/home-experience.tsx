"use client";

import "./resalet-khair-design.css";
import "./home-mobile.css";
import PrayerTools from "./prayer-tools";
import ReliableRadioPlayer from "./radio-player";
import { useEffect, useState } from "react";

const sections = [
  { title: "القرآن الكريم", href: "/library/quran", image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=700&q=85", icon: "۞" },
  { title: "الحديث والسنة", href: "/library/hadith", image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=700&q=85", icon: "▤" },
  { title: "السيرة النبوية", href: "/library/seerah", image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=700&q=85", icon: "☪" },
  { title: "قصص الأنبياء", href: "/library/prophets", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85", icon: "✧" },
  { title: "أكاديمية رسالة خير", href: "/academy", image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85", icon: "♙" },
  { title: "المكتبة الإسلامية", href: "/library", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85", icon: "▥" },
  { title: "الفتاوى والاستشارات", href: "/library/fatawa", image: "https://images.unsplash.com/photo-1455390582262-044cnamespace?auto=format&fit=crop&w=700&q=85", icon: "✒" },
  { title: "الأذكار والدعاء", href: "/library/adhkar", image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=700&q=85", icon: "☼" }
];

export default function HomeExperience() {
  const [count, setCount] = useState(0);
  const [article, setArticle] = useState<{title:string;body:string}|null>(null);
  useEffect(() => {
    try { const saved = Number(localStorage.getItem("resalet-khair-tasbeeh-count") || "0"); if (Number.isSafeInteger(saved) && saved >= 0) setCount(saved); } catch {}
    fetch("/api/daily-articles?edition=morning", { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.articles?.[0]) setArticle(data.articles[0]); })
      .catch(() => {});
  }, []);
  useEffect(() => { try { localStorage.setItem("resalet-khair-tasbeeh-count", String(count)); } catch {} }, [count]);

  return <main className="rk-mobile-home" dir="rtl">
    <header className="rkm-hero">
      <div className="rkm-hero-tools"><a href="/notifications" aria-label="التنبيهات">♧</a><a href="/search" aria-label="بحث">⌕</a><a href="/account" aria-label="حسابي">♙</a><a href="/menu" aria-label="القائمة">☰</a></div>
      <div className="rkm-brand"><div className="rkm-brand-mark">۞</div><h1>رسالة خير</h1><p>منصة إسلامية تعليمية شاملة</p></div>
    </header>

    <section className="rkm-ayah"><span>آية اليوم</span><p>﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ﴾</p><small>سورة هود · الآية ٨٨</small></section>

    <section className="rkm-tools">
      <div className="rkm-tasbeeh"><h2>التسبيح</h2><div className="rkm-tasbeeh-action"><span className="rkm-beads">● · ● · ●</span><strong>{count}</strong><button onClick={() => setCount(v => v + 1)} aria-label="زيادة التسبيح">＋</button></div><button className="rkm-reset" onClick={() => setCount(0)}>إعادة العداد</button></div>
      <div className="rkm-prayer"><h2>مواقيت الصلاة · إربد</h2><PrayerTools /></div>
    </section>

    <section className="rkm-section-grid" aria-label="أقسام رسالة خير">
      {sections.map(item => <a className="rkm-section-card" href={item.href} key={item.href} style={{backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.94),rgba(0,0,0,.05) 78%),url("${item.image}")`}}><span>{item.icon}</span><b>{item.title}</b></a>)}
    </section>

    <section className="rkm-bottom-content">
      <div className="rkm-radio-card"><h2>راديو رسالة خير ♫</h2><ReliableRadioPlayer /></div>
      <a className="rkm-article-card" href="/daily-articles"><span>مقال اليوم ▤</span><h2>{article?.title || "أسرار الطمأنينة في حياة المسلم"}</h2><p>{article?.body || "كيف يحقق المسلم السكينة والراحة في قلبه رغم مشاغل الحياة؟"}</p><b>اقرأ الآن ←</b></a>
    </section>

    <nav className="rkm-bottom-nav" aria-label="التنقل السفلي">
      <a href="/settings"><span>⚙</span>الإعدادات</a><a href="/projects"><span>▦</span>المزيد</a><a href="/favorites"><span>♡</span>المفضلة</a><a className="active" href="/"><span>⌂</span>الرئيسية</a><a href="/downloads"><span>⇩</span>التنزيلات</a><a href="/library"><span>▣</span>المتابعة</a><a href="/search"><span>⌕</span>بحث</a>
    </nav>
  </main>;
}
