"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./academy.module.css";
import { courseEditorialChecks, lessonContent } from "./academy-content";
import { lessonTeachingMaterial } from "./academy-phase-two-material";
import { lessonAssessmentCoverage, lessonModelAnswers } from "./academy-phase-two-assessments";
import { academyPhaseTwoStandards, buildLessonStudyGuide } from "./academy-study-guide";
import { academyPhaseThreeStandards, getLessonAssessmentSummary, objectiveAssessmentKey, type ObjectiveAssessment, type ObjectiveStatus } from "./academy-assessment";
import { academyPhaseFourStandards, buildReviewQueue } from "./academy-learning-dashboard";
import { academyPhaseFifteenStandards, academyWeekDays, buildWeeklyPlan } from "./academy-weekly-plan";
import { academyPhaseFiveStandards, lessonReflectionKey, type LessonReflectionNotes } from "./academy-study-notes";

const tracks = [
  { id: "quran", title: "القرآن وتفسيره", eyebrow: "تلاوة وفهم وتدبّر", courses: [
    { title: "رحلة تعلّم القرآن الكريم", level: "مبتدئ", duration: "5 دروس", teacher: "أكاديمية رسالة خير", lessons: ["مدخل إلى تعلّم القرآن","مخارج الحروف وصفاتها","أحكام التجويد الأساسية","التلاوة والتطبيق","مراجعة وتثبيت"] },
    { title: "مدخل إلى تفسير القرآن", level: "متوسط", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["ما هو التفسير؟","مصادر التفسير","فهم سياق الآيات","تدبّر سورة قصيرة"] },
    { title: "أساسيات التجويد", level: "مبتدئ", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["أحكام النون الساكنة","أحكام الميم الساكنة","المدود","التطبيق العملي"] }
  ]},
  { id: "sunnah", title: "السنة والسيرة", eyebrow: "هدي النبي ﷺ", courses: [
    { title: "مدخل إلى السنة النبوية", level: "مبتدئ", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["مكانة السنة","أنواع الحديث","كيف نفهم الحديث","نماذج من السنة"] },
    { title: "السيرة النبوية", level: "مبتدئ", duration: "5 دروس", teacher: "أكاديمية رسالة خير", lessons: ["العالم قبل البعثة","مولد النبي ﷺ ونشأته","بداية الوحي","العهد المكي","الهجرة والعهد المدني"] },
    { title: "الأربعون النووية", level: "متوسط", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["مقدمة في الأربعين","إنما الأعمال بالنيات","مراتب الدين","جوامع الكلم"] }
  ]},
  { id: "learning", title: "التعليم والمسارات", eyebrow: "تعلّم خطوة بخطوة", courses: [
    { title: "أساسيات اللغة العربية", level: "مبتدئ", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["الحروف والكلمات","بناء الجملة","الأسماء والأفعال","تطبيقات لغوية"] },
    { title: "مدخل إلى العقيدة", level: "مبتدئ", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["معنى العقيدة","أركان الإيمان","التوحيد","ثمار الإيمان"] },
    { title: "فقه العبادات", level: "مبتدئ", duration: "4 دروس", teacher: "أكاديمية رسالة خير", lessons: ["الطهارة","الصلاة","الصيام","الزكاة"] }
  ]}
];

export default function AcademyPage() {
  const [trackId, setTrackId] = useState("quran");
  const [selected, setSelected] = useState(0);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [progressReady, setProgressReady] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [objectiveAssessment, setObjectiveAssessment] = useState<ObjectiveAssessment>({});
  const [assessmentReady, setAssessmentReady] = useState(false);
  const [weeklyPlanDone, setWeeklyPlanDone] = useState<string[]>([]);
  const [weeklyPlanReady, setWeeklyPlanReady] = useState(false);
  const [reflectionNotes, setReflectionNotes] = useState<LessonReflectionNotes>({});
  const [reflectionReady, setReflectionReady] = useState(false);
  const track = tracks.find(item => item.id === trackId)!;
  const course = track.courses[selected];
  const currentLesson = lessonContent[course.lessons[lessonIndex]];
  const currentLessonAnswers = lessonModelAnswers[course.lessons[lessonIndex]] ?? [];
  const studyGuide = currentLesson ? buildLessonStudyGuide(currentLesson) : null;
  const assessmentSummary = currentLesson ? getLessonAssessmentSummary(currentLesson.objectives, objectiveAssessment, trackId, course.title, lessonIndex) : null;
  const reviewQueue = useMemo(() => buildReviewQueue(tracks, lessonContent, objectiveAssessment), [objectiveAssessment]);
  const weeklyPlan = useMemo(() => buildWeeklyPlan(tracks, completed, reviewQueue), [completed, reviewQueue]);
  const weeklyPlanCompleted = weeklyPlan.filter(task => weeklyPlanDone.includes(task.id)).length;
  const courseKey = (track: string, title: string, index: number) => track + "::" + title + "::" + index;
  const progress = useMemo(() => course.lessons.filter((_, i) => completed.includes(courseKey(trackId, course.title, i))).length, [course, trackId, completed]);
  const totalLessons = tracks.reduce((sum, item) => sum + item.courses.reduce((n, entry) => n + entry.lessons.length, 0), 0);
  const totalCompleted = tracks.reduce((sum, item) => sum + item.courses.reduce((courseSum, entry) => courseSum + entry.lessons.filter((_, index) => completed.includes(courseKey(item.id, entry.title, index))).length, 0), 0);
  const completionPercent = totalLessons ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const visibleCourses = track.courses.map((item, index) => ({ item, index })).filter(({ item }) => item.title.toLocaleLowerCase("ar").includes(searchQuery.trim().toLocaleLowerCase("ar")) || item.lessons.some(lesson => lesson.toLocaleLowerCase("ar").includes(searchQuery.trim().toLocaleLowerCase("ar"))));
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("resalet-khair-academy-progress-v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCompleted(parsed.filter((item): item is string => typeof item === "string"));
      }
    } catch { /* Keep learning available when browser storage is unavailable. */ }
    try {
      const savedAssessment = window.localStorage.getItem("resalet-khair-academy-assessment-v1");
      if (savedAssessment) {
        const parsedAssessment = JSON.parse(savedAssessment);
        if (parsedAssessment && typeof parsedAssessment === "object" && !Array.isArray(parsedAssessment)) {
          const validEntries = Object.entries(parsedAssessment).filter((entry): entry is [string, ObjectiveStatus] => entry[1] === "mastered" || entry[1] === "review");
          setObjectiveAssessment(Object.fromEntries(validEntries));
        }
      }
    } catch { /* Assessment remains available when storage is unavailable. */ }
    try {
      const savedWeeklyPlan = window.localStorage.getItem("resalet-khair-academy-weekly-plan-v1");
      if (savedWeeklyPlan) {
        const parsedWeeklyPlan = JSON.parse(savedWeeklyPlan);
        if (Array.isArray(parsedWeeklyPlan)) setWeeklyPlanDone(parsedWeeklyPlan.filter((item): item is string => typeof item === "string"));
      }
    } catch { /* Weekly plan remains usable in memory if storage is unavailable. */ }
    try {
      const savedNotes = window.localStorage.getItem("resalet-khair-academy-study-notes-v1");
      if (savedNotes) {
        const parsedNotes = JSON.parse(savedNotes);
        if (parsedNotes && typeof parsedNotes === "object" && !Array.isArray(parsedNotes)) {
          setReflectionNotes(Object.fromEntries(Object.entries(parsedNotes).filter((entry): entry is [string, string] => typeof entry[1] === "string")));
        }
      }
    } catch { /* Notes remain editable in memory when storage is unavailable. */ }
    setReflectionReady(true);
    setWeeklyPlanReady(true);
    setAssessmentReady(true);
    setProgressReady(true);
  }, []);
  useEffect(() => {
    if (!progressReady) return;
    try {
      window.localStorage.setItem("resalet-khair-academy-progress-v1", JSON.stringify(completed));
      setSavedNotice(true);
    } catch { setSavedNotice(false); }
  }, [completed, progressReady]);
  useEffect(() => {
    if (!assessmentReady) return;
    try { window.localStorage.setItem("resalet-khair-academy-assessment-v1", JSON.stringify(objectiveAssessment)); }
    catch { /* Keep the current assessment in memory if storage is unavailable. */ }
  }, [objectiveAssessment, assessmentReady]);
  useEffect(() => {
    if (!weeklyPlanReady) return;
    try { window.localStorage.setItem("resalet-khair-academy-weekly-plan-v1", JSON.stringify(weeklyPlanDone)); }
    catch { /* Keep the plan usable in memory if storage is unavailable. */ }
  }, [weeklyPlanDone, weeklyPlanReady]);
  useEffect(() => {
    if (!reflectionReady) return;
    try { window.localStorage.setItem("resalet-khair-academy-study-notes-v1", JSON.stringify(reflectionNotes)); }
    catch { /* Keep notes available in memory if storage is unavailable. */ }
  }, [reflectionNotes, reflectionReady]);
  function updateReflectionNote(key: string, value: string) {
    setReflectionNotes(old => ({ ...old, [key]: value }));
  }
  function toggleWeeklyTask(taskId: string) {
    setWeeklyPlanDone(old => old.includes(taskId) ? old.filter(item => item !== taskId) : [...old, taskId]);
  }
  function openWeeklyTask(task: { trackId: string; courseIndex: number; lessonIndex: number }) {
    setTrackId(task.trackId);
    setSelected(task.courseIndex);
    setLessonIndex(task.lessonIndex);
  }
  function setObjectiveStatus(index: number, status: ObjectiveStatus) {
    const key = objectiveAssessmentKey(trackId, course.title, lessonIndex, index);
    setObjectiveAssessment(old => {
      const next = { ...old };
      if (next[key] === status) delete next[key];
      else next[key] = status;
      return next;
    });
  }
  function openReviewItem(item: { trackId: string; courseIndex: number; lessonIndex: number }) {
    setTrackId(item.trackId);
    setSelected(item.courseIndex);
    setLessonIndex(item.lessonIndex);
  }
  function chooseTrack(id: string) { setTrackId(id); setSelected(0); setLessonIndex(0); }
  function chooseCourse(index: number) { setSelected(index); setLessonIndex(0); }
  function markComplete() {
    const key = courseKey(trackId, course.title, lessonIndex);
    setCompleted(old => old.includes(key) ? old : [...old, key]);
  }
  function goLesson(direction: -1 | 1) {
    if (direction < 0 && lessonIndex > 0) setLessonIndex(lessonIndex - 1);
    if (direction > 0 && lessonIndex < course.lessons.length - 1) setLessonIndex(lessonIndex + 1);
  }
  return <main className={styles.page} dir="rtl">
    <header className={styles.header}>
      <a href="/" className={styles.brand}><img src="/feather-gold.svg" alt="" /><span><b>رسالة خير</b><small>منصة إسلامية شاملة</small></span></a>
      <a className={styles.back} href="/">العودة إلى الرئيسية <span>←</span></a>
    </header>
    <section className={styles.hero}>
      <div className={styles.heroCopy}><span className={styles.kicker}>LEARN · REFLECT · GROW</span><h1>أكاديمية <em>رسالة خير</em></h1><p>علمٌ تتعلّمه، وفهمٌ ينمو، وخطواتٌ تقرّبك من الخير.</p><div className={styles.heroMeta}><span>مسارات تعليمية</span><i/><span>دروس مرتّبة</span><i/><span>تعلّم على مهل</span></div></div>
      <div className={styles.heroSeal}><span>✦</span><b>طلب<br/>العلم</b><small>رسالة خير</small></div>
    </section>
    <section className={styles.learnerDashboard} aria-label="لوحة متابعة المتعلم">
      <div className={styles.dashboardHeading}><div><span className={styles.kicker}>مسيرتك التعليمية</span><h2>لوحة متابعة التعلّم</h2></div><span className={styles.dashboardPercent}>{completionPercent}% إنجاز الدروس</span></div>
      <div className={styles.dashboardStats}>
        <div className={styles.dashboardStat}><b>{totalCompleted}</b><span>دروس مكتملة</span></div>
        <div className={styles.dashboardStat}><b>{totalLessons - totalCompleted}</b><span>دروس متبقية</span></div>
        <div className={styles.dashboardStat}><b>{reviewQueue.length}</b><span>أهداف تحتاج مراجعة</span></div>
      </div>
      <div className={styles.dashboardProgress}><i style={{ width: completionPercent + "%" }} /></div>
      <div className={styles.reviewQueue}>
        <div className={styles.reviewQueueHead}><b>قائمة المراجعة</b><small>الأهداف التي وضعتها للمراجعة في المرحلة السابقة</small></div>
        {reviewQueue.length ? <div className={styles.reviewQueueList}>{reviewQueue.slice(0, 6).map(item => <div className={styles.reviewQueueItem} key={item.trackId + "::" + item.courseTitle + "::" + item.lessonIndex + "::" + item.objectiveIndex}><div><b>{item.objective}</b><small>{item.trackTitle} · {item.courseTitle} · {item.lessonTitle}</small></div><button type="button" onClick={() => openReviewItem(item)}>اذهب إلى الدرس ←</button></div>)}</div> : <p className={styles.reviewEmpty}>لا توجد أهداف محددة للمراجعة حاليًا. عند اختيار «أحتاج مراجعة» داخل أي درس، سيظهر الهدف هنا تلقائيًا.</p>}
        {reviewQueue.length > 6 ? <p className={styles.reviewMore}>تظهر أول 6 أهداف هنا من أصل {reviewQueue.length} هدفًا يحتاج إلى مراجعة.</p> : null}
      </div>
    </section>
    <section className={styles.weeklyPlan} aria-label="خطة التعلم الأسبوعية">
      <div className={styles.weeklyPlanHeading}>
        <div><span className={styles.kicker}>خطوة ثابتة كل يوم</span><h2>خطة تعلّمك لهذا الأسبوع</h2><p>خطة مرنة تجمع المراجعة والدروس المتبقية في سبع مهام واضحة.</p></div>
        <span className={styles.weeklyPlanCount}>{weeklyPlanCompleted} / {weeklyPlan.length} مهام منجزة</span>
      </div>
      <div className={styles.weeklyPlanMeter}><i style={{ width: (weeklyPlan.length ? weeklyPlanCompleted / weeklyPlan.length * 100 : 0) + "%" }} /></div>
      {weeklyPlan.length ? <div className={styles.weeklyDays}>{weeklyPlan.map((task, index) => <article className={weeklyPlanDone.includes(task.id) ? styles.weeklyTaskDone : styles.weeklyTask} key={task.id}>
        <div className={styles.weeklyDayLabel}><span>{String(index + 1).padStart(2, "0")}</span><b>{academyWeekDays[index]}</b></div>
        <div className={styles.weeklyTaskBody}><span className={styles.weeklyTaskType}>{task.kind === "review" ? "مراجعة وتثبيت" : "درس جديد"}</span><b>{task.lessonTitle}</b><small>{task.trackTitle} · {task.courseTitle}</small><p>{task.description}</p></div>
        <div className={styles.weeklyTaskActions}><button type="button" onClick={() => openWeeklyTask(task)}>فتح الدرس</button><button type="button" aria-pressed={weeklyPlanDone.includes(task.id)} onClick={() => toggleWeeklyTask(task.id)}>{weeklyPlanDone.includes(task.id) ? "تمت المهمة ✓" : "تحديد كمنجزة"}</button></div>
      </article>)}</div> : <p className={styles.weeklyPlanEmpty}>أحسنت! لا توجد دروس متبقية أو أهداف مراجعة في خطتك الحالية. يمكنك متابعة المراجعة الدورية للمحافظة على ما تعلمته.</p>}
      <p className={styles.weeklyPlanNote}>{weeklyPlanReady ? "يُحفظ إنجاز مهام الخطة على هذا الجهاز تلقائيًا." : "جارٍ استعادة خطتك…"} الخطة تنظيم شخصي مرن وليست جدولًا ملزمًا أو تقييمًا علميًا.</p>
    </section>
    <section className={styles.trackSection}>
      <div className={styles.sectionHead}><div><span className={styles.kicker}>اختر مجال التعلّم</span><h2>ابدأ من الباب الذي يناسبك</h2></div><span className={styles.count}>03 مجالات · {totalCompleted} من {totalLessons} درسًا مكتملًا</span></div>
      <div className={styles.tracks}>{tracks.map((item, i) => <button key={item.id} onClick={() => chooseTrack(item.id)} className={trackId === item.id ? styles.trackActive : styles.track}><span className={styles.trackNo}>0{i+1}</span><b>{item.title}</b><small>{item.eyebrow}</small><span className={styles.trackArrow}>←</span></button>)}</div>
    </section>
    <section className={styles.study}>
      <div className={styles.courseList}><div className={styles.sectionHead}><div><span className={styles.kicker}>{track.eyebrow}</span><h2>الدورات والمسارات</h2></div><span className={styles.count}>{visibleCourses.length} دورة</span></div>
        <label className={styles.courseSearch}><span>ابحث في الدورات والدروس</span><input type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="اكتب اسم دورة أو درس..." /></label>
        {visibleCourses.length ? visibleCourses.map(({ item, index: i }) => <button key={item.title} onClick={() => chooseCourse(i)} className={selected === i ? styles.courseActive : styles.course}><span className={styles.courseNo}>0{i+1}</span><span className={styles.courseInfo}><b>{item.title}</b><small>{item.level} <i>·</i> {item.lessons.length} دروس</small><span className={styles.courseProgress}><i style={{width: (item.lessons.filter((_, lessonNo) => completed.includes(courseKey(trackId, item.title, lessonNo))).length / item.lessons.length * 100) + "%"}} /></span></span><span className={styles.courseArrow}>←</span></button>) : <p className={styles.emptySearch}>لا توجد نتائج مطابقة في هذا المجال. جرّب كلمة أخرى.</p>}
      </div>
      <article className={styles.detail}>
        <div className={styles.detailTop}><span className={styles.kicker}>تفاصيل الدورة</span><span className={styles.level}>{course.level}</span></div>
        <h2>{course.title}</h2><p className={styles.teacher}>إعداد وتقديم: {course.teacher}</p>
        <div className={styles.stats}><span><b>{course.lessons.length}</b><small>درسًا فعليًا</small></span><span><b>{course.level}</b><small>المستوى</small></span><span><b>{progress}/{course.lessons.length}</b><small>مكتمل</small></span></div>
        <div className={styles.progress}><span style={{width: (progress / course.lessons.length * 100) + "%"}}/></div>
        <div className={styles.lessonHeading}><b>محتويات الدورة</b><small>اختر درسًا للمتابعة</small></div>
        <div className={styles.lessons}>{course.lessons.map((item, i) => <button key={item} onClick={() => setLessonIndex(i)} className={lessonIndex === i ? styles.lessonActive : styles.lesson}><span className={styles.play}>{completed.includes(courseKey(trackId, course.title, i)) ? "✓" : "▶"}</span><span>{item}</span><small>{String(i+1).padStart(2,"0")}</small></button>)}</div>
        <div className={styles.lessonPreview}><span className={styles.previewIcon}>▶</span><div><b>{course.lessons[lessonIndex]}</b><small>درس ضمن المسار التعليمي. اختر «إكمال الدرس» لحفظ تقدمك والانتقال للدرس التالي.</small></div></div>
        <section className={styles.lessonContent} aria-live="polite">
          <div className={styles.lessonContentHead}><span className={styles.kicker}>مادة الدرس</span><h3>{course.lessons[lessonIndex]}</h3></div>
          {currentLesson ? <>
            <p className={styles.lessonSummary}>{currentLesson.summary}</p>
            <section className={styles.studyGuide} aria-label="الشرح العلمي التفصيلي للدرس">
              <div className={styles.studyGuideHead}><b>الشرح العلمي التفصيلي</b><span>مادة المرحلة الثانية</span></div>
              {(lessonTeachingMaterial[course.lessons[lessonIndex]] ?? []).map((section, sectionIndex) => <div className={styles.studyGuideBlock} key={section.heading}>
                <b>{section.heading}</b>
                {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                <p><strong>نشاط تطبيقي:</strong> {section.activity}</p>
              </div>)}
              {!lessonTeachingMaterial[course.lessons[lessonIndex]] ? <p className={styles.editorialNote}>المادة التفصيلية لهذا الدرس لم تُستكمل بعد.</p> : null}
            </section>
            <div className={styles.lessonSubhead}>ماذا ستتعلم؟</div>
            <ul className={styles.objectives}>{currentLesson.objectives.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <div className={styles.lessonSubhead}>تطبيق عملي</div>
            <p className={styles.lessonPractice}>{currentLesson.practice}</p>
            <div className={styles.lessonSubhead}>المراجع</div>
            <ul className={styles.references}>{currentLesson.references.map((item, i) => <li key={i}>{item}</li>)}</ul>
            <section className={styles.studyGuide} aria-label="أسئلة التقويم والإجابات المعيارية">
              <div className={styles.studyGuideHead}><b>تقويم الفهم — إجابات استرشادية</b><span>{currentLessonAnswers.length} سؤالان معياريان</span></div>
              {currentLessonAnswers.map((item, index) => <div className={styles.studyGuideBlock} key={item.question}>
                <b>السؤال {index + 1}: {item.question}</b>
                <p><strong>الإجابة المعيارية:</strong> {item.answer}</p>
                <p><strong>مرجع المراجعة:</strong> {item.evidence}</p>
              </div>)}
              {!currentLessonAnswers.length ? <p className={styles.editorialNote}>لم تُضف إجابات معيارية لهذا الدرس بعد.</p> : null}
            </section>
            {currentLesson.note ? <p className={styles.editorialNote}>{currentLesson.note}</p> : null}
            {studyGuide ? <section className={styles.studyGuide} aria-label="دليل دراسة الدرس">
              <div className={styles.studyGuideHead}><b>دليل دراسة الدرس</b><span>مسار تعلم وتحقق ذاتي</span></div>
              <div className={styles.studyGuideBlock}><b>قبل البدء</b><p>{studyGuide.preparation}</p></div>
              <div className={styles.studyGuideBlock}><b>خطوات التعلّم</b><ol>{studyGuide.learningSteps.map((step, i) => <li key={i}>{step}</li>)}</ol></div>
              <div className={styles.studyGuideBlock}><b>اختبر فهمك</b><ul>{studyGuide.selfCheck.map((question, i) => <li key={i}>{question}</li>)}</ul></div>
              <div className={styles.studyGuideBlock}><b>تطبيق ومراجعة</b><p>{studyGuide.reflection}</p></div>
              <section className={styles.selfAssessment} aria-label="التقييم الذاتي لأهداف الدرس">
                <div className={styles.assessmentHead}><div><b>قيّم فهمك للدرس</b><small>اختر حالة كل هدف بعد المذاكرة</small></div><span>{assessmentSummary?.mastered ?? 0}/{assessmentSummary?.total ?? 0} متقن</span></div>
                <div className={styles.assessmentMeter}><i style={{ width: ((assessmentSummary?.total ?? 0) ? ((assessmentSummary?.mastered ?? 0) / (assessmentSummary?.total ?? 1)) * 100 : 0) + "%" }} /></div>
                {currentLesson.objectives.map((objective, index) => {
                  const key = objectiveAssessmentKey(trackId, course.title, lessonIndex, index);
                  const status = objectiveAssessment[key];
                  return <div className={styles.assessmentItem} key={key}><p>{objective}</p><div><button type="button" aria-pressed={status === "mastered"} className={status === "mastered" ? styles.masteredChoice : styles.assessmentChoice} onClick={() => setObjectiveStatus(index, "mastered")}>أتقنت الهدف</button><button type="button" aria-pressed={status === "review"} className={status === "review" ? styles.reviewChoiceActive : styles.assessmentChoice} onClick={() => setObjectiveStatus(index, "review")}>أحتاج مراجعة</button></div></div>;
                })}
                <p className={styles.assessmentFoot}>{assessmentReady ? "يُحفظ تقييمك الذاتي على هذا الجهاز تلقائيًا." : "جارٍ استعادة تقييمك…" } — هذا التقييم لمتابعة التعلم وليس اختبارًا أو شهادة اعتماد.</p>
              </section>
              <section className={styles.studyNotebook} aria-label="دفتر المذاكرة والإجابات">
                <div className={styles.notebookHeading}><div><b>دفتر المذاكرة</b><small>اكتب إجابتك وتأملك لكل سؤال، وستُحفظ تلقائيًا على جهازك.</small></div><span>مساحة خاصة بك</span></div>
                {studyGuide.selfCheck.map((prompt, index) => {
                  const noteKey = lessonReflectionKey(trackId, course.title, lessonIndex, index);
                  return <label className={styles.notebookEntry} key={noteKey}>
                    <span><b>سؤال {index + 1}</b>{prompt}</span>
                    <textarea value={reflectionNotes[noteKey] ?? ""} onChange={event => updateReflectionNote(noteKey, event.target.value)} rows={3} placeholder="اكتب إجابتك أو النقاط التي تريد مراجعتها..." />
                  </label>;
                })}
                <label className={styles.notebookEntry}><span><b>خلاصة الدرس</b>ما أهم فائدة خرجت بها من هذا الدرس؟</span>
                  <textarea value={reflectionNotes[lessonReflectionKey(trackId, course.title, lessonIndex, "summary")] ?? ""} onChange={event => updateReflectionNote(lessonReflectionKey(trackId, course.title, lessonIndex, "summary"), event.target.value)} rows={3} placeholder="دوّن خلاصة فهمك..." />
                </label>
                <p className={styles.notebookStatus}>{reflectionReady ? "تُحفظ إجاباتك تلقائيًا على هذا الجهاز." : "جارٍ استعادة ملاحظاتك…"}</p>
              </section>
              <p className={styles.reviewStatus}>حالة المادة: تُراجع داخليًا قبل النشر، والتقييم الذاتي لا يُعد اعتمادًا علميًا أو شرعيًا.</p>
            </section> : null}
          </> : <p className={styles.editorialNote}>هذا الدرس يحتاج استكمال مادته ومراجعته قبل اعتباره مكتملًا.</p>}
        </section>
        <div className={styles.lessonActions}>
          <button className={styles.lessonStep} onClick={() => goLesson(-1)} disabled={lessonIndex === 0}>الدرس السابق</button>
          <button className={styles.complete} onClick={markComplete}>{completed.includes(courseKey(trackId, course.title, lessonIndex)) ? "تم إكمال هذا الدرس ✓" : "تحديد الدرس كمكتمل"}</button>
          <button className={styles.lessonStep} onClick={() => goLesson(1)} disabled={lessonIndex === course.lessons.length - 1}>الدرس التالي</button>
        </div>
        <p className={styles.saveStatus} aria-live="polite">{progressReady ? (savedNotice ? "يُحفظ تقدمك على هذا الجهاز تلقائيًا." : "تقدمك محفوظ محليًا عند توفر التخزين.") : "جارٍ استعادة تقدمك…"}</p>
      </article>
    </section>
    <section className={styles.editorial}><b>معايير المراجعة العلمية والتحريرية</b><ul>{courseEditorialChecks.map((item, i) => <li key={i}>{item}</li>)}</ul><b className={styles.phaseTwoTitle}>معايير المرحلة الثانية — بناء تجربة التعلّم</b><p>تغطية الإجابات المعيارية: {lessonAssessmentCoverage} درسًا.</p><ul>{academyPhaseTwoStandards.map((item, i) => <li key={i}>{item}</li>)}</ul><b className={styles.phaseTwoTitle}>معايير المرحلة الثالثة — التقييم الذاتي والمتابعة</b><ul>{academyPhaseThreeStandards.map((item, i) => <li key={i}>{item}</li>)}</ul><b className={styles.phaseTwoTitle}>معايير المرحلة الرابعة — لوحة المتعلم وخطة المراجعة</b><ul>{academyPhaseFourStandards.map((item, i) => <li key={i}>{item}</li>)}</ul><b className={styles.phaseTwoTitle}>معايير المرحلة الخامسة عشرة — الخطة الأسبوعية الشخصية</b><ul>{academyPhaseFifteenStandards.map((item, i) => <li key={i}>{item}</li>)}</ul></section>
    <footer className={styles.footer}><img src="/feather-gold.svg" alt="" /><span>رسالة خير</span><small>نورٌ يُهدى… وأثرٌ يبقى</small></footer>
  </main>;
}
