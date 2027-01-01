export type WeeklyPlanTask = {
  id: string;
  kind: "review" | "lesson";
  trackId: string;
  courseIndex: number;
  lessonIndex: number;
  trackTitle: string;
  courseTitle: string;
  lessonTitle: string;
  description: string;
};

type TrackLike = {
  id: string;
  title: string;
  courses: Array<{ title: string; lessons: string[] }>;
};

export const academyWeekDays = [
  "السبت",
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة"
];

export function buildWeeklyPlan(
  tracks: TrackLike[],
  completed: string[],
  reviewItems: Array<{ trackId: string; courseIndex: number; lessonIndex: number; trackTitle: string; courseTitle: string; lessonTitle: string; objective: string }>
): WeeklyPlanTask[] {
  const tasks: WeeklyPlanTask[] = [];
  const seen = new Set<string>();
  for (const item of reviewItems) {
    const id = "review::" + item.trackId + "::" + item.courseTitle + "::" + item.lessonIndex;
    if (seen.has(id)) continue;
    seen.add(id);
    tasks.push({
      id,
      kind: "review",
      trackId: item.trackId,
      courseIndex: item.courseIndex,
      lessonIndex: item.lessonIndex,
      trackTitle: item.trackTitle,
      courseTitle: item.courseTitle,
      lessonTitle: item.lessonTitle,
      description: "مراجعة هدف: " + item.objective
    });
  }
  for (const track of tracks) {
    track.courses.forEach((course, courseIndex) => {
      course.lessons.forEach((lessonTitle, lessonIndex) => {
        const courseKey = track.id + "::" + course.title + "::" + lessonIndex;
        if (completed.includes(courseKey)) return;
        const id = "lesson::" + courseKey;
        if (seen.has(id)) return;
        seen.add(id);
        tasks.push({
          id,
          kind: "lesson",
          trackId: track.id,
          courseIndex,
          lessonIndex,
          trackTitle: track.title,
          courseTitle: course.title,
          lessonTitle,
          description: "دراسة الدرس وتطبيق نشاطه العملي"
        });
      });
    });
  }
  return tasks.slice(0, 7);
}

export const academyPhaseFifteenStandards = [
  "إنشاء خطة أسبوعية من سبعة أيام اعتمادًا على الدروس غير المكتملة والأهداف التي اختار المتعلم مراجعتها.",
  "تقديم أهداف المراجعة قبل اقتراح دروس جديدة، مع منع تكرار الدرس نفسه في الخطة.",
  "إتاحة فتح الدرس المرتبط بكل مهمة مباشرة من الخطة.",
  "حفظ إنجاز مهام الخطة الأسبوعية محليًا واستعادته عند العودة إلى الأكاديمية.",
  "تحديث الخطة عند تغيّر تقدم الدروس أو قائمة المراجعة، دون حذف حالة المهام التي ما زالت موجودة.",
  "توضيح أن الخطة أداة تنظيم شخصية وليست جدولًا ملزمًا أو تقييمًا علميًا."
];
