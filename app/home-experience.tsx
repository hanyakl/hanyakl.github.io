"use client";

import "./resalet-khair-design.css";
import "./home-luxury.css";
import PrayerTools from "./prayer-tools";
import ReliableRadioPlayer from "./radio-player";
import { useEffect, useState } from "react";

const sections = [
  { title: "القرآن الكريم", href: "/library/quran", image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=700&q=85", icon: "📖" },
  { title: "الحديث والسنة", href: "/library/hadith", image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=700&q=85", icon: "📚" },
  { title: "السيرة النبوية", href: "/library/seerah", image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=700&q=85", icon: "🕌" },
  { title: "قصص الأنبياء", href: "/library/prophets", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85", icon: "🌳" },
  { title: "أكاديمية رسالة خير", href: "/academy", image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85", icon: "🎓" },
  { title: "المكتبة الإسلامية", href: "/library", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85", icon: "📖" },
  { title: "الفتاوى والاستشارات", href: "/library/fatawa", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85", icon: "✒️" },
  { title: "الأذكار والدعاء", href: "/library/adhkar", image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=700&q=85", icon: "🪔" }
];

export default function HomeExperience() {
  const [count, setCount] = useState(0);
  const [article, setArticle] = useState<{title:string;body:string}|null>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("resalet-khair-tasbeeh-count") || "0");
      if (Number.isSafeInteger(saved) && saved >= 0) setCount(saved);
    } catch {}
    fetch("/api/daily-articles?edition=morning", { cache: "no-store" })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.articles?.[0]) setArticle(data.articles[0]); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    try { localStorage.setItem("resalet-khair-tasbeeh-count", String(count)); } catch {}
  }, [count]);

  return (
    <main className="rk-luxury-home" dir="rtl">
      <header className="luxury-header">
        <div className="luxury-brand">
          <div className="luxury-logo">📖<span className="quill">🪶</span></div>
          <div>
            <h1>رسالة خير</h1>
            <p>منصة إسلامية تعليمية شاملة</p>
          </div>
        </div>
      </header>

      <section className="luxury-verse">
        <div className="verse-badge">آية اليوم</div>
        <p>﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ﴾</p>
        <small>سورة هود - الآية 88</small>
      </section>

      <a href="/media" className="luxury-card media-entry" aria-label="افتح مركز الميديا" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,margin:"0 auto 16px",maxWidth:1240,borderColor:"rgba(216,181,109,.65)",background:"linear-gradient(115deg,#211b12,#111312 65%,#211b12)"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <span style={{display:"grid",placeItems:"center",width:54,height:54,border:"1px solid #d8b56d",borderRadius:15,color:"#f0d394",fontSize:27}}>🎬</span>
          <span><span className="article-badge">MEDIA CENTER</span><strong style={{display:"block",fontSize:20,color:"#f0d394",marginTop:8}}>مركز الميديا</strong><span style={{display:"block",fontSize:12,color:"#aaa397",marginTop:4}}>الأفلام والمسلسلات · السينما · التلفزيون · الإذاعة</span></span>
        </div>
        <span className="gold-btn">افتح الميديا ←</span>
      </a>

      <section className="luxury-tools">
        <div className="luxury-card tasbih-card">
          <h2>التسبيح</h2>
          <div className="tasbih-beads">📿</div>
          <div className="tasbih-count">{count}</div>
          <div className="tasbih-actions">
            <button onClick={() => setCount(0)} className="btn-reset">↺</button>
            <button onClick={() => setCount(v => v + 1)} className="btn-plus">+</button>
          </div>
        </div>
        <div className="luxury-card prayer-card">
          <h2>مواقيت الصلاة · إربد</h2>
          <PrayerTools />
        </div>
      </section>

      <section className="luxury-grid">
        {sections.map(item => (
          <a key={item.href} href={item.href} className="luxury-category" style={{backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2)), url(${item.image})`}}>
            <span className="cat-icon">{item.icon}</span>
            <span className="cat-title">{item.title}</span>
          </a>
        ))}
      </section>

      <a href="/studio" className="luxury-card studio-entry" aria-label="افتح استوديو رسالة خير">
        <div className="studio-entry-icon">✦</div>
        <div className="studio-entry-copy">
          <span className="article-badge">مساحة الإبداع</span>
          <h2>استوديو رسالة خير</h2>
          <p>أنشئ منشورات ونصوصًا إيمانية جاهزة للنشر بهوية رسالة خير.</p>
        </div>
        <span className="gold-btn">افتح الاستوديو ←</span>
      </a>

      <section className="luxury-bottom">
        <div className="luxury-card radio-card">
          <h2>راديو رسالة خير</h2>
          <ReliableRadioPlayer />
        </div>
        <a href="/daily-articles" className="luxury-card article-card">
          <div className="article-badge">مقال اليوم</div>
          <h3>{article?.title || "أسرار الطمأنينة في حياة المسلم"}</h3>
          <p>{article?.body || "كيف يحقق المسلم السكينة والراحة في قلبه رغم مشاغل الحياة؟"}</p>
          <span className="gold-btn">اقرأ الآن</span>
        </a>
      </section>

      <nav className="luxury-nav">
        <a href="/media"><span>🎬</span>الميديا</a>
        <a href="/studio"><span>✦</span>الاستوديو</a>
        <a href="/settings"><span>⚙️</span>الإعدادات</a>
        <a href="/projects"><span>⊞</span>المزيد</a>
        <a href="/favorites"><span>❤️</span>المفضلة</a>
        <a href="/" className="active"><span>🏠</span>الرئيسية</a>
        <a href="/downloads"><span>⬇️</span>التنزيلات</a>
        <a href="/library"><span>🔖</span>المتابعة</a>
        <a href="/search"><span>🔍</span>بحث</a>
      </nav>
    </main>
  );
}

// Luxury homepage styling is defined in home-luxury.css.
