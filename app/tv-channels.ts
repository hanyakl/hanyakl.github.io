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

// قنوات إسلامية سنية من حسابات الناشرين الرسمية، بمشغلات داخلية.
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
    note: "البث الرسمي المباشر من المسجد الحرام.",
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
    note: "البث الرسمي المباشر من المسجد النبوي.",
  },
  {
    id: "zad-tv",
    name: "قناة زاد العلمية",
    country: "السعودية",
    language: "العربية",
    category: "علوم شرعية",
    provider: "قناة زاد الفضائية – الحساب الرسمي الموثق",
    watchUrl: "https://www.youtube.com/@ZadTVchannel/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCOll3M-P7oKs5cSrQ9ytt6g",
    note: "قناة علمية شرعية تعليمية؛ البث من حسابها الرسمي الموثق.",
  },
  {
    id: "alnada-tv",
    name: "قناة الندى الفضائية",
    country: "مصر",
    language: "العربية",
    category: "قرآن وسنة ودعوة",
    provider: "قناة الندى – الحساب الرسمي الموثق",
    watchUrl: "https://www.youtube.com/@ALNADATV/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UClf4BTEySRAQhnkQvJh6l8w",
    note: "تعلن القناة اعتماد القرآن والسنة وفهم الصحابة.",
  },
  {
    id: "alrahma-tv",
    name: "قناة الرحمة الفضائية",
    country: "مصر",
    language: "العربية",
    category: "قرآن وسنة ودعوة",
    provider: "قناة الرحمة – الحساب الرسمي الموثق",
    watchUrl: "https://www.youtube.com/@AlrahmaTVOfficial/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCY9j0n2-prtlMHUnnLA9dTw",
    note: "برامج ودروس شرعية وتفسير وحديث من القناة الرسمية.",
  },
  {
    id: "iqraa-tv",
    name: "قناة اقرأ IQRAA",
    country: "السعودية",
    language: "العربية",
    category: "دعوة وعلوم شرعية",
    provider: "قناة اقرأ – المصدر الرسمي",
    watchUrl: "https://www.iqraa.com/",
    embedUrl: "https://www.youtube-nocookie.com/embed/vRIJotQtetg",
    note: "بث منشور من المصدر الرسمي؛ قد يكون إعادة بث عند عدم وجود بث حي.",
  },
  {
    id: "madani-english",
    name: "قناة مدني Madani Channel",
    country: "دولي",
    language: "الإنجليزية",
    category: "دعوة وعلوم شرعية",
    provider: "Dawat-e-Islami – المصدر الرسمي",
    watchUrl: "https://www.youtube.com/@MadaniChannelEnglishLive/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/CGZWEVaMsOI",
    note: "قناة دعوية تعليمية تابعة لمركز الدعوة الإسلامية.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  return TV_CHANNELS;
}
