"use client";

import { useMemo, useState } from "react";
import styles from "./academy.module.css";

const tracks = [
  { id: "quran", title: "القرآن وتفسيره", eyebrow: "تلاوة وفهم وتدبّر", courses: [
    { title: "رحلة تعلّم القرآن الكريم", level: "مبتدئ", duration: "5 دروس", teacher: "أكاديمية رسالة خير", lessons: ["مدخل إلى تعلّم القرآن","مخارج الحروف وصفاتها","أحكام التجويد الأساسية","التلاوة والتطبيق","مراجعة وتثبيت"] },
    { title: "مدخل إلى تفسير القرآن", level: "متوسط", duration: "8 دروس", teacher: "أكاديمية رسالة خير", lessons: ["ما هو التفسير؟","مصادر التفسير","فهم سياق الآيات","تدبّر سورة قصيرة"] },
    { title: "أساسيات التجويد", level: "مبتدئ", duration: "6 دروس", teacher: "أكاديمية رسالة خير", lessons: ["أحكام النون الساكنة","أحكام الميم الساكنة","المدود","التطبيق العملي"] }
  ]},
  { id: "sunnah", title: "السنة والسيرة", eyebrow: "هدي النبي ﷺ", courses: [
    { title: "مدخل إلى السنة النبوية", level: "مبتدئ", duration: "6 دروس", teacher: "أكاديمية رسالة خير", lessons: ["مكانة السنة","أنواع الحديث","كيف نفهم الحديث","نماذج من السنة"] },
    { title: "السيرة النبوية", level: "مبتدئ", duration: "10 دروس", teacher: "أكاديمية رسالة خير", lessons: ["العالم قبل البعثة","مولد النبي ﷺ ونشأته","بداية الوحي","العهد المكي","الهجرة والعهد المدني"] },
    { title: "الأربعون النووية", level: "متوسط", duration: "8 دروس", teacher: "أكاديمية رسالة خير", lessons: ["مقدمة في الأربعين","إنما الأعمال بالنيات","مراتب الدين","جوامع الكلم"] }
  ]},
  { id: "learning", title: "التعليم والمسارات", eyebrow: "تعلّم خطوة بخطوة", courses: [
    { title: "أساسيات اللغة العربية", level: "مبتدئ", duration: "7 دروس", teacher: "أكاديمية رسالة خير", lessons: ["الحروف والكلمات","بناء الجملة","الأسماء والأفعال","تطبيقات لغوية"] },
    { title: "مدخل إلى العقيدة", level: "مبتدئ", duration: "6 دروس", teacher: "أكاديمية رسالة خير", lessons: ["معنى العقيدة","أركان الإيمان","التوحيد","ثمار الإيمان"] },
    { title: "فقه العبادات", level: "مبتدئ", duration: "9 دروس", teacher: "أكاديمية رسالة خير", lessons: ["الطهارة","الصلاة","الصيام","الزكاة"] }
  ]}
];

export default function AcademyPage() {
  const [trackId, setTrackId] = useState("quran");
  const [selected, setSelected] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const track = tracks.find(item => item.id === trackId)!;
  const course = track.courses[selected];
  const progress = useMemo(() => course.lessons.filter((_, i) => completed.includes(course.title + i)).length, [course, completed]);
  function chooseTrack(id: string) { setTrackId(id); setSelected(0); setLessonIndex(0); }
  function chooseCourse(index: number) { setSelected(index); setLessonIndex(0); }
  function markComplete() { const key = course.title + lessonIndex; setCompleted(old => old.includes(key) ? old : [...old, key]); }
  return <main className={styles.page} dir="rtl">
    <header className={styles.header}>
      <a href="/" className={styles.brand}><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة</small></span></a>
      <a className={styles.back} href="/">العودة إلى الرئيسية <span>←</span></a>
    </header>
    <section className={styles.hero}>
      <div className={styles.heroCopy}><span className={styles.kicker}>LEARN · REFLECT · GROW</span><h1>أكاديمية <em>رسالة خير</em></h1><p>علمٌ تتعلّمه، وفهمٌ ينمو، وخطواتٌ تقرّبك من الخير.</p><div className={styles.heroMeta}><span>مسارات تعليمية</span><i/><span>دروس مرتّبة</span><i/><span>تعلّم على مهل</span></div></div>
      <div className={styles.heroSeal}><span>✦</span><b>طلب<br/>العلم</b><small>رسالة خير</small></div>
    </section>
    <section className={styles.trackSection}>
      <div className={styles.sectionHead}><div><span className={styles.kicker}>اختر مجال التعلّم</span><h2>ابدأ من الباب الذي يناسبك</h2></div><span className={styles.count}>03 مجالات</span></div>
      <div className={styles.tracks}>{tracks.map((item, i) => <button key={item.id} onClick={() => chooseTrack(item.id)} className={trackId === item.id ? styles.trackActive : styles.track}><span className={styles.trackNo}>0{i+1}</span><b>{item.title}</b><small>{item.eyebrow}</small><span className={styles.trackArrow}>←</span></button>)}</div>
    </section>
    <section className={styles.study}>
      <div className={styles.courseList}><div className={styles.sectionHead}><div><span className={styles.kicker}>{track.eyebrow}</span><h2>الدورات والمسارات</h2></div></div>
        {track.courses.map((item, i) => <button key={item.title} onClick={() => chooseCourse(i)} className={selected === i ? styles.courseActive : styles.course}><span className={styles.courseNo}>0{i+1}</span><span className={styles.courseInfo}><b>{item.title}</b><small>{item.level} <i>·</i> {item.duration}</small></span><span className={styles.courseArrow}>←</span></button>)}
      </div>
      <article className={styles.detail}>
        <div className={styles.detailTop}><span className={styles.kicker}>تفاصيل الدورة</span><span className={styles.level}>{course.level}</span></div>
        <h2>{course.title}</h2><p className={styles.teacher}>إعداد وتقديم: {course.teacher}</p>
        <div className={styles.stats}><span><b>{course.lessons.length}</b><small>دروس</small></span><span><b>{course.duration}</b><small>المدة</small></span><span><b>{progress}/{course.lessons.length}</b><small>مكتمل</small></span></div>
        <div className={styles.progress}><span style={{width: (progress / course.lessons.length * 100) + "%"}}/></div>
        <div className={styles.lessonHeading}><b>محتويات الدورة</b><small>اختر درسًا للمتابعة</small></div>
        <div className={styles.lessons}>{course.lessons.map((item, i) => <button key={item} onClick={() => setLessonIndex(i)} className={lessonIndex === i ? styles.lessonActive : styles.lesson}><span className={styles.play}>{completed.includes(course.title + i) ? "✓" : "▶"}</span><span>{item}</span><small>{String(i+1).padStart(2,"0")}</small></button>)}</div>
        <div className={styles.lessonPreview}><span className={styles.previewIcon}>▶</span><div><b>{course.lessons[lessonIndex]}</b><small>معاينة هيكل الدرس — يُضاف المحتوى التعليمي عند تجهيز الدورة</small></div></div>
        <button className={styles.complete} onClick={markComplete}>{completed.includes(course.title + lessonIndex) ? "تم تسجيل إكمال الدرس ✓" : "تحديد الدرس كمكتمل"}</button>
      </article>
    </section>
    <footer className={styles.footer}><img src="/feather-gold.svg" alt="" /><span>رسالة خير</span><small>نورٌ يُهدى… وأثرٌ يبقى</small></footer>
  </main>;
}
