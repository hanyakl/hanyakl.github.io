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
  "وجود شرح علمي متدرج ومقروء لكل درس، لا الاكتفاء بملخص أو قائمة أهداف.",
  "تقسيم كل درس إلى مفاهيم أساسية، وشرح، وأمثلة أو تطبيقات، ونشاط يقيس الفهم.",
  "توثيق الآيات بالسورة ورقم الآية، وضبط نصوص الأحاديث من مصادرها قبل النشر.",
  "عدم الجزم بصحة حديث أو نسبة قول إلى عالم دون مصدر يمكن التحقق منه.",
  "تمييز المسائل المتفق عليها من المسائل المختلف فيها، وعدم عرض الخلاف كإجماع.",
  "مطابقة عدد الدروس الفعلية للعناوين والمدد المعلنة في كل دورة.",
  "توفير مراجع محددة قابلة للمراجعة لكل درس، لا الاكتفاء بإحالات عامة عند الحاجة إلى تخريج.",
  "تضمين نشاط تطبيقي وأسئلة تحقق مرتبطة مباشرة بمادة الدرس.",
  "تسجيل النواقص والمعلومات التي تحتاج تحققًا، وعدم وصف المادة بأنها مكتملة قبل إغلاقها."
];
