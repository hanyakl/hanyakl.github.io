"use client";

import { useEffect, useMemo, useState } from "react";

const tiles = [
  { id:"quran", title:"القرآن الكريم", en:"THE HOLY QURAN", text:"تلاوة وتدبّر في رحاب القرآن", href:"/library/quran", image:"https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=85", kind:"قراءة" },
  { id:"seerah", title:"السيرة النبوية", en:"PROPHETIC BIOGRAPHY", text:"محطات من السيرة العطرة", href:"/library/seerah", image:"https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1000&q=85", kind:"معرفة" },
  { id:"adhkar", title:"الأذكار والأدعية", en:"DAILY ADHKAR", text:"اجعل لسانك عامرًا بذكر الله", href:"/library/adhkar", image:"https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1000&q=85", kind:"ذكر" },
  { id:"stories", title:"قصص الأنبياء", en:"STORIES OF PROPHETS", text:"عبرٌ تهدي القلب", href:"/library/prophets", image:"https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1000&q=85", kind:"معرفة" }
];

export default function HomeExperience() {
  const [query,setQuery]=useState("");
  const [count,setCount]=useState(0);
  const [countLoaded,setCountLoaded]=useState(false);
  useEffect(()=>{
    try {
      const saved=window.localStorage.getItem("resalet-khair-tasbeeh-count");
      if(saved!==null){const value=Number(saved);if(Number.isSafeInteger(value)&&value>=0)setCount(value);}
    } catch {}
    setCountLoaded(true);
  },[]);
  useEffect(()=>{
    if(!countLoaded)return;
    try { window.localStorage.setItem("resalet-khair-tasbeeh-count",String(count)); } catch {}
  },[count,countLoaded]);
  const [active,setActive]=useState("الكل");
  const filtered=useMemo(()=>tiles.filter(t=>(active==="الكل"||t.kind===active)&&(!query|| (t.title+" "+t.text).includes(query))),[active,query]);
  return <main className="ha-home" dir="rtl">
    <header className="ha-header">
      <a className="ha-brand" href="/"><span className="ha-feather" aria-label="Golden feather"><img src="/feather-gold.svg" alt="الريشة الذهبية" /></span><span><b>رسالة خير</b><small>Hany Akl · هاني عقل</small></span></a>
      <nav><a href="/library">المكتبة</a><a href="/articles">مقالات بقلمي</a><a href="/radio">إذاعة القرآن</a><a href="/about">عن المنصة</a></nav>
      <a className="ha-lang" href="/en">EN ↗</a>
    </header>
    <section className="ha-hero">
      <div className="ha-hero-image"/>
      <div className="ha-hero-shade"/>
      <div className="ha-hero-content">
        <span className="ha-kicker">A MESSAGE OF GOODNESS</span>
        <h1>رسالة خير<br/><em>نورٌ يُهدى وأثرٌ يبقى.</em></h1>
        <p>منصة تجمع نور القرآن، وجمال الذكر، ومقالات من القلب، ومعرفةً تنفع، وأثرًا طيبًا يمتد إلى الناس.</p>
        <div className="ha-hero-actions"><a className="ha-gold-btn" href="/library">اكتشف المكتبة <span>←</span></a><a className="ha-ghost-btn" href="/articles">اقرأ مقالاتي ✍</a></div>
      </div>
      <div className="ha-hero-sign"><span>✦</span><b>رسالة خير</b><small>FAITH · KNOWLEDGE · HUMANITY</small></div>
    </section>
    <section className="ha-welcome">
      <div><span className="ha-kicker">YOUR DAILY MOMENT</span><h2>لحظة خير في يومك</h2><p>ابدأ بخطوة صغيرة، واجعل للروح نصيبًا من السكينة.</p></div>
      <div className="ha-counter"><div><small>ذِكر اليوم</small><strong>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</strong><span>اضغط للتسبيح</span></div><button type="button" onClick={()=>setCount(v=>v+1)} aria-label="زيادة عداد التسبيح">＋</button><b className="ha-count" aria-live="polite" aria-atomic="true">{count}</b><button type="button" className="ha-reset" onClick={()=>setCount(0)}>إعادة</button></div>
    </section>
    <section className="ha-discover">
      <div className="ha-section-title"><div><span className="ha-kicker">EXPLORE · اكتشف</span><h2>أبوابٌ تفتح لك النور</h2></div><a href="/library">كل الأقسام ←</a></div>
      <div className="ha-tools"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في أبواب الخير…" aria-label="ابحث في الأقسام"/><div>{["الكل","قراءة","ذكر","معرفة"].map(x=><button key={x} className={active===x?"selected":""} onClick={()=>setActive(x)}>{x}</button>)}</div></div>
      <div className="ha-card-grid">{filtered.map(t=><a className="ha-card" href={t.href} key={t.id}><div className="ha-card-photo" style={{backgroundImage:"linear-gradient(0deg,rgba(9,8,7,.92),rgba(9,8,7,.02) 85%),url("+t.image+")"}}><span>{t.en}</span><b>{t.title}</b><small>{t.text}</small><i>اكتشف المزيد ↗</i></div></a>)}</div>
      {filtered.length===0&&<p className="ha-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}
    </section>
    <section className="ha-articles">
      <div className="ha-section-title"><div><span className="ha-kicker">FROM MY PEN · من قلمي</span><h2>مقالات يومية… تلامس الحياة</h2><p>خواطر وتأملات في الإيمان والإنسان والحياة والمجتمع.</p></div><a href="/articles">كل المقالات ←</a></div>
      <div className="ha-article-grid">
        <a className="ha-article-card" href="/articles/not-every-silence-is-weakness"><span>تأملات إنسانية</span><h3>ليس كل هدوءٍ ضعفًا</h3><p>أحيانًا يكون الصمت نضجًا، وتكون الحكمة في أن نختار معاركنا بعناية.</p><small>بقلمي · هاني عقل</small></a>
        <a className="ha-article-card" href="/articles/when-ways-seem-narrow"><span>الإيمان والحياة</span><h3>حين تضيق بنا الأسباب</h3><p>تبقى الثقة بالله بابًا للأمل، وخطوةً نبدأ منها من جديد.</p><small>بقلمي · هاني عقل</small></a>
        <a className="ha-article-card" href="/articles/kind-word-costs-nothing"><span>وعي ومجتمع</span><h3>الكلمة الطيبة لا تكلف شيئًا</h3><p>لكن أثرها قد يبقى في قلب إنسان وقتًا أطول مما نتخيل.</p><small>بقلمي · هاني عقل</small></a>
      </div>
    </section>
    <section className="ha-principle"><span>✦</span><div><small>OUR PROMISE · عهدنا</small><h2>الأمانة في الكلمة،<br/>والرحمة في الأثر.</h2><p>نحرص على توثيق المحتوى الديني، واحترام حقوق أصحابه، وتقديم تجربة نافعة لكل زائر.</p></div><a href="/about">اعرف رسالتنا ←</a></section>
    <footer className="ha-footer"><a className="ha-brand" href="/"><span className="ha-feather" aria-label="Golden feather"><img src="/feather-gold.svg" alt="الريشة الذهبية" /></span><span><b>رسالة خير</b><small>Hany Akl · A Message of Goodness</small></span></a><div><a href="/privacy">الخصوصية</a><a href="/terms">ميثاقنا</a><a href="/en">English</a></div><small>© {new Date().getFullYear()} Hany Akl</small></footer>
  </main>;
}
