"use client";

import { useMemo, useState } from "react";
import "./preview.css";

const areas = [
  { id: "quran", icon: "۞", title: "القرآن والعبادات", desc: "تلاوة، تدبّر، أذكار، ومواقيت الصلاة", href: "/library/quran", group: "عبادة" },
  { id: "academy", icon: "✦", title: "أكاديمية التعلّم", desc: "مسارات مرتبة ودروس تبني المعرفة خطوة بخطوة", href: "/academy", group: "تعلّم" },
  { id: "library", icon: "▤", title: "المكتبة الإسلامية", desc: "تفسير وحديث وسيرة وقصص موثوقة", href: "/library", group: "معرفة" },
  { id: "media", icon: "◖", title: "المرئي والمسموع", desc: "تلاوات وإذاعات ومجالس استماع", href: "/radio", group: "استماع" },
];
const courses = [
  { title: "رحلة مع القرآن", level: "مسار تأسيسي", lessons: "12 درسًا", desc: "ابدأ بفهم معاني السور وبناء ورد ثابت." },
  { title: "مفاتيح التفسير", level: "معرفة وتدبّر", lessons: "8 دروس", desc: "مدخل مبسّط لفهم التفسير وأسباب النزول." },
  { title: "السيرة النبوية", level: "سيرة وقدوة", lessons: "10 دروس", desc: "محطات من السيرة ودروس عملية للحياة." },
];
const resources = [
  { title: "القرآن الكريم", type: "عبادة", detail: "تلاوة وتدبّر" },
  { title: "الأذكار المأثورة", type: "عبادة", detail: "أذكار اليوم والليلة" },
  { title: "التفسير", type: "معرفة", detail: "فهم الآيات ومعانيها" },
  { title: "الحديث الشريف", type: "معرفة", detail: "السنة النبوية" },
  { title: "السيرة النبوية", type: "تعلّم", detail: "هدي المصطفى ﷺ" },
  { title: "إذاعة القرآن", type: "استماع", detail: "مجلس التلاوة" },
];

export default function HomePreview() {
  const [active, setActive] = useState("الكل");
  const [query, setQuery] = useState("");
  const [playing, setPlaying] = useState(false);
  const [count, setCount] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const filtered = useMemo(() => resources.filter(x => (active === "الكل" || x.type === active) && (x.title + x.detail).includes(query.trim())), [active, query]);
  return <main className="rk-preview" dir="rtl">
    <div className="preview-note"><span>معاينة تصميم تفاعلية</span><b>غير منشورة — لا تغيّر الموقع الحالي</b></div>
    <header className="preview-header">
      <a className="preview-brand" href="#top"><span className="feather">❧</span><span><b>رسالة خير</b><small>نورٌ يُهدى وأثرٌ يبقى</small></span></a>
      <nav><a href="#doors">أبواب المنصة</a><a href="#academy">الأكاديمية</a><a href="#library">المكتبة</a><a href="#listen">الاستماع</a></nav>
      <a className="preview-menu" href="#doors">استكشف <span>⌄</span></a>
    </header>

    <section className="preview-hero" id="top">
      <div className="hero-photo" />
      <div className="hero-shade" />
      <div className="hero-copy">
        <span className="eyebrow">منصة إيمانية تعليمية متكاملة</span>
        <h1>العلم نورٌ…<br/><em>والخير رسالة</em></h1>
        <p>مساحة تجمع القرآن والسنة والمعرفة النافعة، وتفتح لك طريقًا هادئًا للتعلّم والعمل.</p>
        <div className="hero-actions"><a className="btn-gold" href="#doors">ابدأ رحلتك <span>←</span></a><a className="btn-outline" href="#academy">اكتشف مسارات التعلّم</a></div>
      </div>
      <div className="hero-caption"><span>رسالة خير</span><small>للقلب والعقل والحياة</small></div>
    </section>

    <section className="parents-prayer"><span>♡</span><div><small>دعاء للوالدين</small><b>رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا</b></div><span className="prayer-end">آمين</span></section>

    <section className="preview-section doors" id="doors">
      <div className="section-heading"><div><span className="eyebrow">تصفّح رسالة خير</span><h2>أبوابٌ للعلم والعمل</h2><p>أربع وجهات واضحة… كل واحدة تقودك إلى محتواها.</p></div><span className="section-index">01 / DISCOVER</span></div>
      <div className="door-grid">{areas.map(a => <a className="door-card" href={a.href} key={a.id}><span className="door-icon">{a.icon}</span><span className="door-label">{a.group}</span><b>{a.title}</b><p>{a.desc}</p><span className="door-arrow">←</span></a>)}</div>
    </section>

    <section className="academy-section" id="academy">
      <div className="section-heading"><div><span className="eyebrow">تعلّم على مهل</span><h2>مسارات أكاديمية منظّمة</h2><p>ابدأ من الأساس، وتقدّم درسًا بعد درس.</p></div><span className="section-index">02 / LEARN</span></div>
      <div className="course-grid">{courses.map((c,i)=><article className="course-card" key={c.title}><div className="course-top"><span>0{i+1}</span><span>{c.level}</span></div><h3>{c.title}</h3><p>{c.desc}</p><div className="course-bottom"><small>{c.lessons}</small><button onClick={()=>setExpanded(expanded===i?null:i)}>{expanded===i?"إغلاق التفاصيل":"عرض المسار"} <span>←</span></button></div>{expanded===i&&<div className="course-detail"><b>محتوى المسار</b><p>مقدمة وتمهيد · دروس مرتبة · مراجعة وتطبيق عملي.</p></div>}</article>)}</div>
    </section>

    <section className="preview-section library-section" id="library">
      <div className="section-heading"><div><span className="eyebrow">مكتبة المعرفة النافعة</span><h2>ابحث… واختر ما ينفعك</h2><p>تصفّح تجريبي لتصنيفات المكتبة.</p></div><span className="section-index">03 / LIBRARY</span></div>
      <div className="library-tools"><input aria-label="ابحث في المكتبة" placeholder="ابحث عن موضوع أو باب…" value={query} onChange={e=>setQuery(e.target.value)}/><div className="filter-tabs">{["الكل","عبادة","معرفة","تعلّم","استماع"].map(t=><button className={active===t?"selected":""} onClick={()=>setActive(t)} key={t}>{t}</button>)}</div></div>
      <div className="resource-grid">{filtered.map(r=><a className="resource-card" href="/library" key={r.title}><span>✧</span><div><b>{r.title}</b><small>{r.detail}</small></div><i>←</i></a>)}{filtered.length===0&&<p className="no-results">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}</div>
    </section>

    <section className="listen-panel" id="listen"><div className="listen-art"><span>♫</span><small>مجلس التلاوة والاستماع</small></div><div className="listen-copy"><span className="eyebrow">صوت يطمئن القلب</span><h2>أنصت بقلبك</h2><p>مساحة للاستماع إلى التلاوات والمحتوى الصوتي.</p><div className="audio-controls"><button className="play-button" onClick={()=>setPlaying(!playing)} aria-label={playing?"إيقاف المعاينة":"تشغيل المعاينة"}>{playing?"Ⅱ":"▶"}</button><div className="audio-track"><b>{playing?"المعاينة تعمل":"مشغل تجريبي للواجهة"}</b><span><i className={playing?"is-playing":""}/></span></div><small>{playing?"00:08":"00:00"}</small></div><small className="demo-hint">زر التشغيل يحاكي حالة المشغل فقط، ولا يبث صوتًا في هذه المعاينة.</small></div></section>

    <section className="daily-row"><div className="daily-quote"><span className="eyebrow">وردك اليومي</span><h2>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</h2><p>اجعل لسانك عامرًا بذكر الله.</p></div><div className="tasbeeh"><small>عداد التسبيح التجريبي</small><strong aria-live="polite">{count}</strong><div><button onClick={()=>setCount(v=>v+1)}>＋ تسبيح</button><button className="reset" onClick={()=>setCount(0)}>إعادة</button></div></div></section>

    <footer className="preview-footer"><a className="preview-brand" href="#top"><span className="feather">❧</span><span><b>رسالة خير</b><small>نورٌ يُهدى وأثرٌ يبقى</small></span></a><p>منصة إيمانية تعليمية تجمع أبواب الخير في مكان واحد.</p><small>© رسالة خير · معاينة تصميم غير منشورة</small></footer>
  </main>;
}
