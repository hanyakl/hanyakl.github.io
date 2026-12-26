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

// قنوات إسلامية سنية من حسابات الناشرين الرسمية فقط.
// جميع القنوات أدناه لها مشغّل مضمّن داخل شاشة رسالة خير.
export const TV_CHANNELS: TVChannel[] = [
  {
    id: "saudi-quran",
    name: "قناة القرآن الكريم – مكة المكرمة",
    country: "السعودية",
    language: "العربية",
    category: "قرآن كريم",
    provider: "هيئة الإذاعة والتلفزيون السعودية",
    watchUrl: "https://www.youtube.com/@SaudiQuranTv/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJoPDA&autoplay=1",
    note: "البث الرسمي المباشر من المسجد الحرام.",
  },
  {
    id: "saudi-sunnah",
    name: "قناة السنة النبوية – المدينة المنورة",
    country: "السعودية",
    language: "العربية",
    category: "السنة النبوية",
    provider: "هيئة الإذاعة والتلفزيون السعودية",
    watchUrl: "https://www.youtube.com/@SaudiSunnahTv/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCROKYPep-UuODNwyipe6JMw&autoplay=1",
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
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCOll3M-P7oKs5cSrQ9ytt6g&autoplay=1",
    note: "قناة علمية شرعية، تعليمية وتفاعلية.",
  },
  {
    id: "alnada-tv",
    name: "قناة الندى الفضائية",
    country: "مصر",
    language: "العربية",
    category: "قرآن وسنة ودعوة",
    provider: "قناة الندى – الحساب الرسمي الموثق",
    watchUrl: "https://www.youtube.com/@ALNADATV/live",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UClf4BTEySRAQhnkQvJh6l8w&autoplay=1",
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
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCY9j0n2-prtlMHUnnLA9dTw&autoplay=1",
    note: "برامج ودروس شرعية وتفسير وحديث.",
  },
  {
    id: "huda-tv",
    name: "قناة هدى Huda TV",
    country: "دولي",
    language: "الإنجليزية والعربية",
    category: "دعوة وعلوم شرعية",
    provider: "Huda TV – القناة الرسمية",
    watchUrl: "https://huda.tv/live-streaming/",
    embedUrl: "https://www.youtube-nocookie.com/embed/live_stream?channel=UCIVSdtXb4pR57BDqKKNqsTg&autoplay=1",
    note: "برامج قرآنية وتعليمية ودروس شرعية.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  return TV_CHANNELS;
}
