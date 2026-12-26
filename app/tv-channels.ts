"use client";

export type TVChannel = {
  id: string;
  name: string;
  country: string;
  language: string;
  category: string;
  provider: string;
  watchUrl: string;
  embedUrl: string;
  note?: string;
};

// قائمة منتقاة: قنوات إسلامية سنية من جهاتها الرسمية فقط.
// كل قناة هنا لها رابط تضمين مباشر داخل مشغل المنصة؛ لا توجد روابط تحويل لمواقع خارجية.
export const TV_CHANNELS: TVChannel[] = [
  {
    id: "saudi-quran",
    name: "قناة القرآن الكريم – مكة المكرمة",
    country: "السعودية",
    language: "العربية",
    category: "القرآن والحرم",
    provider: "هيئة الإذاعة والتلفزيون السعودية",
    watchUrl: "https://www.youtube.com/@SaudiQuranTv/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJoPDA",
    note: "البث الرسمي من المسجد الحرام.",
  },
  {
    id: "saudi-sunnah",
    name: "قناة السنة النبوية – المدينة المنورة",
    country: "السعودية",
    language: "العربية",
    category: "السنة والحرم النبوي",
    provider: "هيئة الإذاعة والتلفزيون السعودية",
    watchUrl: "https://www.youtube.com/@SaudiSunnahTv/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCROKYPep-UuODNwyipe6JMw",
    note: "البث الرسمي من المسجد النبوي.",
  },
  {
    id: "huda-tv",
    name: "قناة هدى Huda TV",
    country: "دولي",
    language: "الإنجليزية",
    category: "دعوة وعلوم شرعية",
    provider: "Huda TV – القناة الرسمية الموثقة",
    watchUrl: "https://www.youtube.com/@hudatvchannel/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCIVSdtXb4pR57BDqKKNqsTg",
    note: "قناة إسلامية تعليمية؛ البث حسب جدول القناة.",
  },
  {
    id: "zad-tv",
    name: "قناة زاد العلمية",
    country: "السعودية",
    language: "العربية",
    category: "دعوة وعلوم شرعية",
    provider: "ZAD TV",
    watchUrl: "https://www.zad.tv/live-broadcast/",
    embedUrl: "https://player.gvideo.co/streams/593149_2183883",
    note: "مشغل البث المباشر المضمّن في الموقع الرسمي لقناة زاد.",
  },
  {
    id: "alrahma-tv",
    name: "قناة الرحمة الفضائية",
    country: "مصر",
    language: "العربية",
    category: "دعوة وعلوم شرعية",
    provider: "قناة الرحمة الفضائية",
    watchUrl: "https://www.youtube.com/@AlrahmaTVOfficial/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCY9j0n2-prtlMHUnnLA9dTw",
    note: "قناة دعوية؛ رابط القناة والبث من المصدر الرسمي.",
  },
  {
    id: "iqraa-tv",
    name: "قناة اقرأ IQRAA",
    country: "السعودية",
    language: "العربية",
    category: "دعوة وعلوم شرعية",
    provider: "اقرأ – القناة الرسمية الموثقة",
    watchUrl: "https://www.youtube.com/watch?v=vRIJotQtetg",
    embedUrl: "https://www.youtube-nocookie.com/embed/vRIJotQtetg?rel=0",
    note: "بث منشور من الحساب الرسمي الموثق للقناة؛ قد يكون إعادة بث مسجلة عند انتهاء البث الحي.",
  },
  {
    id: "madani-english",
    name: "قناة مدني Madani Channel",
    country: "دولي",
    language: "الإنجليزية",
    category: "دعوة وعلوم شرعية",
    provider: "Dawat-e-Islami – المصدر الرسمي",
    watchUrl: "https://www.youtube.com/watch?v=CGZWEVaMsOI",
    embedUrl: "https://www.youtube-nocookie.com/embed/CGZWEVaMsOI?rel=0",
    note: "بث منشور من قناة مدني الرسمية التابعة لمركز الدعوة الإسلامية.",
  },
  {
    id: "alrahma-live",
    name: "قناة الرحمة – البث الرسمي",
    country: "مصر",
    language: "العربية",
    category: "دعوة وعلوم شرعية",
    provider: "قناة الرحمة الفضائية",
    watchUrl: "https://new.alrahmh.tv/about",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCY9j0n2-prtlMHUnnLA9dTw",
    note: "مشغل قناة الرحمة الرسمي؛ إذا لم يكن هناك بث جارٍ فستظهر شاشة الانتظار.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  return TV_CHANNELS;
}
