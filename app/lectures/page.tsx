"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./lectures.module.css";

type Kind = "الكل" | "دروس علمية" | "محاضرات" | "خطب الجمعة" | "مرئي" | "صوتي";\ntype AudioLesson = { id: string; title: string; teacher: string; audio_url: string; category: string };

const categories: Kind[] = ["الكل", "دروس علمية", "محاضرات", "خطب الجمعة", "مرئي", "صوتي"];

const resources = [
  { id:"shaarawy", title:"خواطر وتفسير القرآن الكريم", teacher:"الشيخ محمد متولي الشعراوي", type:"مرئي" as Kind, category:"التفسير", description:"سلسلة من دروس التفسير والتدبر من القناة الرسمية للشيخ.", url:"https://www.youtube.com/@alsharawiofficial", videoId:"pzM49q8lPyI", source:"القناة الرسمية للشيخ الشعراوي" },
  { id:"nabulsi", title:"الدروس والمحاضرات الإيمانية", teacher:"الدكتور محمد راتب النابلسي", type:"مرئي" as Kind, category:"الإيمان والأخلاق", description:"محاضرات ودروس في الإيمان والسلوك وتزكية النفس.", url:"https://www.youtube.com/@Nabulsi1", source:"قناة النابلسي" },
  { id:"audio-library", title:"مكتبة الدروس والخطب الصوتية", teacher:"مكتبة منهاج المسلم الصوتية", type:"صوتي" as Kind, category:"مكتبة صوتية", description:"مكتبة متخصصة تضم دروسًا وسلاسل علمية وخطبًا صوتية.", url:"https://radio.menhagmuslim.com/", source:"مكتبة منهاج المسلم" },
  { id:"ibn-ansary", title:"الدروس العلمية وخطب الجمعة", teacher:"الشيخ عبدالمحسن الأحمد", type:"صوتي" as Kind, category:"الخطب والدروس", description:"المكتبة الصوتية الرسمية، وتشمل الدروس العلمية وخطب الجمعة.", url:"https://www.ibalansary.com/", source:"الموقع الرسمي للشيخ" }
];

export default function LecturesPage() {
  const [active, setActive] = useState<Kind>("الكل");
  const [query, setQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState("shaarawy");
  const filtered = useMemo(() => resources.filter(item => {
    const matchesType = active === "الكل" || item.type === active || (active === "دروس علمية" && item.category.includes("الدروس")) || (active === "محاضرات" && item.title.includes("محاضرات")) || (active === "خطب الجمعة" && item.title.includes("خطب"));
    const text = (item.title + " " + item.teacher + " " + item.category).toLowerCase();
    return matchesType && text.includes(query.trim().toLowerCase());
  }), [active, query]);
  const video = resources.find(item => item.id === selectedVideo && item.videoId);

  return <main className={styles.page} dir="rtl">
    <header className={styles.header}>
      <a href="/" className={styles.brand}><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية تعليمية</small></span></a>
      <a href="/" className={styles.back}>الرئيسية ←</a>
    </header>

    <section className={styles.hero}>
      <div className={styles.heroText}>
        <span className={styles.kicker}>LEARN · LISTEN · REFLECT</span>
        <h1>مكتبة <em>الدروس والمحاضرات</em></h1>
        <p>مساحة للعلم النافع والكلمة الطيبة؛ دروس ومحاضرات وخطب صوتية ومرئية من مصادر موثوقة.</p>
        <div className={styles.heroMeta}><span>دروس علمية</span><i/><span>محاضرات</span><i/><span>خطب الجمعة</span></div>
      </div>
      <div className={styles.heroMark}><span>🎙</span><b>علمٌ نافع<br/>وأثرٌ باقٍ</b><small>رسالة خير</small></div>
    </section>

    <section className={styles.playerSection}>
      <div className={styles.sectionTitle}><span className={styles.kicker}>المشاهدة داخل المنصة</span><h2>نافذة المشاهدة</h2><p>يُعرض الفيديو من مصدره الرسمي عبر تضمين YouTube، مع بقاء حقوق النشر لصاحب المادة.</p></div>
      {video ? <div className={styles.videoFrame}><iframe src={`https://www.youtube-nocookie.com/embed/${video.videoId}`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div> : <div className={styles.videoEmpty}>اختر مادة مرئية من القائمة لعرضها هنا.</div>}
      <div className={styles.videoCaption}><div><b>{video?.title || "اختر درسًا مرئيًا"}</b><small>{video?.teacher || "المكتبة المرئية"}</small></div>{video && <a href={video.url} target="_blank" rel="noreferrer">المصدر الرسمي ↗</a>}</div>
    </section>

    <section className={styles.library}>
      <div className={styles.sectionTitle}><span className={styles.kicker}>تصفّح المكتبة</span><h2>اختر ما تريد الاستماع إليه أو مشاهدته</h2></div>
      <label className={styles.searchLabel} htmlFor="lecture-search">ابحث باسم الشيخ أو عنوان المادة</label>
      <input id="lecture-search" className={styles.search} value={query} onChange={event => setQuery(event.target.value)} placeholder="مثال: التفسير، خطبة الجمعة، النابلسي..." />
      <div className={styles.filters}>{categories.map(category => <button key={category} onClick={() => setActive(category)} className={active === category ? styles.filterActive : styles.filter}>{category}</button>)}</div>
      <div className={styles.resultsMeta}>{filtered.length + filteredAudio.length} مواد متاحة في هذا التصنيف</div>
      <div className={styles.cards}>
        {filteredAudio.map(item => <article className={styles.card} key={"audio-" + item.id}>\n          <div className={styles.cardTop}><span className={styles.cardIcon}>♫</span><span className={styles.type}>صوتي</span></div>\n          <span className={styles.cardCategory}>{item.category}</span><h3>{item.title}</h3><p className={styles.teacher}>{item.teacher}</p>\n          <audio className={styles.audio} controls preload="none" src={item.audio_url}>متصفحك لا يدعم تشغيل الصوت.</audio>\n          <small className={styles.sourceName}>المصدر: مكتبة منهاج المسلم الصوتية</small>\n        </article>)}\n        {filtered.map(item => <article className={styles.card} key={item.id}>
          <div className={styles.cardTop}><span className={styles.cardIcon}>{item.type === "مرئي" ? "▶" : "♫"}</span><span className={styles.type}>{item.type}</span></div>
          <span className={styles.cardCategory}>{item.category}</span>
          <h3>{item.title}</h3><p className={styles.teacher}>{item.teacher}</p><p className={styles.description}>{item.description}</p>
          <div className={styles.cardActions}>
            {item.videoId ? <button onClick={() => {setSelectedVideo(item.id);window.scrollTo({top:0,behavior:"smooth"});}}>شاهد داخل المنصة</button> : <a href={item.url} target="_blank" rel="noreferrer">افتح المكتبة الصوتية ↗</a>}
            <a className={styles.source} href={item.url} target="_blank" rel="noreferrer">المصدر</a>
          </div>
          <small className={styles.sourceName}>المصدر: {item.source}</small>
        </article>)}
      </div>
      {filtered.length + filteredAudio.length === 0 && <div className={styles.empty}>{audioLoading ? "جارٍ تحميل الدروس الصوتية..." : "لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى."}</div>}
    </section>

    <section className={styles.notice}><b>ضوابط المكتبة</b><p>تُضاف المواد من القنوات والمواقع الأصلية التي تتيح المشاهدة أو الاستماع أو التضمين. لا نعيد رفع المواد المحمية ولا ننسب محتوى إلى شيخ دون التحقق من مصدره.</p></section>
    <footer className={styles.footer}><img src="/feather-gold.svg" alt="" /><b>رسالة خير</b><small>نورٌ يُهدى… وأثرٌ يبقى</small></footer>
  </main>;
}
