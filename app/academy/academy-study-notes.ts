export type LessonReflectionNotes = Record<string, string>;

export function lessonReflectionKey(
  trackId: string,
  courseTitle: string,
  lessonIndex: number,
  prompt: number | "summary"
): string {
  return [trackId, courseTitle, lessonIndex, prompt].join("::");
}

export const academyPhaseFiveStandards = [
  "وضوح صفحة الدرس وتسلسل الشرح والأهداف والتطبيق والمراجع.",
  "سهولة الوصول إلى الدرس السابق والدرس التالي والعودة إلى المسار.",
  "وضوح حقول دفتر المذاكرة وحالة الحفظ المحلي للمتعلم.",
  "ملاءمة أحجام النصوص والمسافات واتجاه العرض للقراءة العربية على الهاتف.",
  "عدم إظهار حالة اعتماد علمي أو شرعي قبل استكمال المراجعة الفعلية."
];
