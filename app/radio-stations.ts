export type RadioStation = {
  id: string;
  name: string;
  detail: string;
  url: string;
  region: string;
};

// قائمة موحّدة للمحطات الصوتية المباشرة؛ كل رابط فريد ويُستخدم في كل مشغلات المنصة.
export const RADIO_STATIONS: RadioStation[] = [
  { id: "tarteel", name: "إذاعة تراتيل قرآنية", detail: "إذاعة قرآنية متواصلة", url: "https://backup.qurango.net/radio/tarateel", region: "إذاعة قرآنية" },
  { id: "huthaifi", name: "علي الحذيفي", detail: "تلاوات خاشعة · رواية قالون", url: "https://qurango.net/radio/ali_alhuthaifi_qalon", region: "تلاوات" },
  { id: "abdulbasit", name: "عبد الباسط عبد الصمد", detail: "تلاوات مجوّدة خالدة", url: "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad", region: "تلاوات" },
  { id: "afasy", name: "مشاري العفاسي", detail: "المصحف المرتل · صوت عذب", url: "https://qurango.net/radio/mishary_alafasi", region: "تلاوات" },
  { id: "maher", name: "ماهر المعيقلي", detail: "تلاوات مختارة على مدار الساعة", url: "https://backup.qurango.net/radio/maher", region: "تلاوات" },
  { id: "mustafa", name: "مصطفى إسماعيل", detail: "مدرسة التلاوة المصرية", url: "https://qurango.net/radio/mustafa_ismail", region: "تلاوات" },
  { id: "islam-radio", name: "راديو إسلام العالمي", detail: "إذاعة إسلامية دولية من جنوب أفريقيا", url: "https://radioislam.org.za/audio_stream", region: "إذاعة عالمية" }
];
