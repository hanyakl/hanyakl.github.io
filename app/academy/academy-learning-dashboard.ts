export type ReviewQueueItem = {
  trackId: string;
  trackTitle: string;
  courseIndex: number;
  courseTitle: string;
  lessonIndex: number;
  lessonTitle: string;
  objectiveIndex: number;
  objective: string;
};

type TrackLike = {
  id: string;
  title: string;
  courses: Array<{ title: string; lessons: string[] }>;
};

type LessonLike = { objectives: string[] };
type AssessmentLike = Record<string, "mastered" | "review">;

export function buildReviewQueue(
  tracks: TrackLike[],
  lessons: Record<string, LessonLike>,
  assessment: AssessmentLike
): ReviewQueueItem[] {
  return tracks.flatMap(track =>
    track.courses.flatMap((course, courseIndex) =>
      course.lessons.flatMap((lessonTitle, lessonIndex) => {
        const lesson = lessons[lessonTitle];
        if (!lesson) return [];
        return lesson.objectives.flatMap((objective, objectiveIndex) => {
          const key = track.id + "::" + course.title + "::" + lessonIndex + "::objective::" + objectiveIndex;
          return assessment[key] === "review"
            ? [{ trackId: track.id, trackTitle: track.title, courseIndex, courseTitle: course.title, lessonIndex, lessonTitle, objectiveIndex, objective }]
            : [];
        });
      })
    )
  );
}

export const academyPhaseFourStandards = [
  "تجميع الأهداف التي اختار المتعلم مراجعتها في قائمة متابعة واحدة عبر جميع المسارات والدورات.",
  "إتاحة الانتقال المباشر من هدف يحتاج إلى مراجعة إلى الدرس الأصلي المرتبط به.",
  "إظهار ملخص واضح للدروس المكتملة والأهداف التي تحتاج إلى مراجعة ونسبة إنجاز الدروس.",
  "تحديث لوحة المتعلم تلقائيًا عند تغيير إكمال الدرس أو تقييم الأهداف.",
  "عدم اعتبار نسبة الإنجاز أو قائمة المراجعة حكمًا على التحصيل العلمي أو بديلًا عن التثبت من صحة المادة."
];
