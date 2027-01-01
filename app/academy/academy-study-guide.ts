import type { LessonContent } from "./academy-content";

export type LessonStudyGuide = {
  preparation: string;
  learningSteps: string[];
  selfCheck: string[];
  reflection: string;
  publicationStatus: "editorial-review";
};

export function buildLessonStudyGuide(content: LessonContent): LessonStudyGuide {
  return {
    preparation: "ابدأ بقراءة عنوان الدرس وملخصه مرة كاملة، وحدد الكلمات أو المسائل التي تحتاج إلى توضيح قبل الانتقال إلى التطبيق.",
    learningSteps: [
      "اقرأ الشرح بهدوء، ثم أعد صياغة فكرته الرئيسة بكلماتك دون إضافة معنى لا يدل عليه النص.",
      ...content.objectives.map((objective) => "ركّز على هذا الهدف: " + objective),
      "ارجع إلى المراجع المذكورة، وقارن فهمك بما ورد فيها. عند اختلاف العبارة أو ظهور إشكال، لا تحسم المسألة من نفسك."
    ],
    selfCheck: content.objectives.map((objective) => "هل تستطيع شرح ذلك؟ " + objective),
    reflection: content.practice,
    publicationStatus: "editorial-review"
  };
}

export const academyPhaseTwoStandards = [
  "تحويل كل درس إلى مسار تعلم واضح: تهيئة، شرح، أهداف، تحقق ذاتي، وتطبيق.",
  "صياغة أسئلة التحقق من أهداف الدرس نفسها، لا من معلومات خارجة عن مادته.",
  "إبقاء المراجع منفصلة عن الشرح، وعدم تقديم الإحالات العامة على أنها تخريج تفصيلي.",
  "عدم إظهار اعتماد شرعي أو علمي بشري قبل تسجيل مراجعة فعلية موثقة من مختص.",
  "المسائل الفقهية المختلف فيها أو المرتبطة بحالة شخصية لا تُعرض كفتوى عامة."
];
