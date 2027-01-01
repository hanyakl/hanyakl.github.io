export type ObjectiveStatus = "mastered" | "review";
export type ObjectiveAssessment = Record<string, ObjectiveStatus>;

export function objectiveAssessmentKey(trackId: string, courseTitle: string, lessonIndex: number, objectiveIndex: number): string {
  return trackId + "::" + courseTitle + "::" + lessonIndex + "::objective::" + objectiveIndex;
}

export function getLessonAssessmentSummary(
  objectives: string[],
  assessment: ObjectiveAssessment,
  trackId: string,
  courseTitle: string,
  lessonIndex: number
) {
  const mastered = objectives.filter((_, index) =>
    assessment[objectiveAssessmentKey(trackId, courseTitle, lessonIndex, index)] === "mastered"
  ).length;
  const reviewed = objectives.filter((_, index) =>
    assessment[objectiveAssessmentKey(trackId, courseTitle, lessonIndex, index)] === "review"
  ).length;
  return { mastered, reviewed, total: objectives.length, answered: mastered + reviewed };
}

export const academyPhaseThreeStandards = [
  "تقييم ذاتي مرتبط بأهداف كل درس الفعلية، دون اختراع أسئلة أو إجابات غير موجودة في المادة.",
  "حفظ حالة كل هدف تعليمي بصورة مستقلة على الجهاز نفسه، مع استعادة التقييم عند العودة.",
  "إظهار ما أتقنه المتعلم وما يحتاج إلى مراجعة، وعدم اعتبار التقييم الذاتي اختبارًا علميًا معتمدًا.",
  "عدم إصدار شهادة أو نتيجة نجاح نهائية اعتمادًا على التقييم الذاتي وحده.",
  "إتاحة إعادة ضبط تقييم الهدف عند الحاجة، مع إبقاء تقدم إكمال الدروس منفصلًا عنه."
];
