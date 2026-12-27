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

// قنوات إسلامية عربية سنية؛ جميعها تعمل عبر مشغل HLS الرئيسي نفسه.
export const TV_CHANNELS: TVChannel[] = [
  {
    id: "saudi-quran",
    name: "قناة القرآن الكريم – مكة المكرمة",
    country: "السعودية",
    language: "العربية",
    category: "القرآن الكريم",
    provider: "البث السعودي",
    watchUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8",
    embedUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8",
  },
  {
    id: "saudi-sunnah",
    name: "قناة السنة النبوية – المدينة المنورة",
    country: "السعودية",
    language: "العربية",
    category: "السنة النبوية والحديث",
    provider: "البث السعودي",
    watchUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8",
    embedUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8",
  },
  {
    id: "iqraa",
    name: "قناة اقرأ",
    country: "السعودية",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "Iqraa",
    watchUrl: "https://jmc-live.ercdn.net/iqraa/iqraa.m3u8",
    embedUrl: "https://jmc-live.ercdn.net/iqraa/iqraa.m3u8",
    note: "قد لا يكون البث متاحًا على مدار الساعة.",
  },
  {
    id: "iqraa-quran",
    name: "اقرأ قرآن",
    country: "السعودية",
    language: "العربية",
    category: "القرآن الكريم",
    provider: "Iqraa",
    watchUrl: "https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv2/playlist.m3u8",
    embedUrl: "https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv2/playlist.m3u8",
  },
  {
    id: "al-resalah",
    name: "قناة الرسالة",
    country: "السعودية",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "Rotana",
    watchUrl: "https://rotana.hibridcdn.net/rotananet/risala_net-7Y83PP5adWixDF93/playlist.m3u8",
    embedUrl: "https://rotana.hibridcdn.net/rotananet/risala_net-7Y83PP5adWixDF93/playlist.m3u8",
  },
  {
    id: "huda-tv",
    name: "قناة هدى",
    country: "عالمية",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "Huda TV",
    watchUrl: "https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8",
    embedUrl: "https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8",
  },
  {
    id: "al-iman",
    name: "قناة الإيمان",
    country: "عربية",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "Al Iman TV",
    watchUrl: "https://svs.itworkscdn.net/alimanlive/imantv.smil/playlist.m3u8",
    embedUrl: "https://svs.itworkscdn.net/alimanlive/imantv.smil/playlist.m3u8",
  },
  {
    id: "alerth-nabawi",
    name: "قناة الإرث النبوي",
    country: "الأردن",
    language: "العربية",
    category: "السنة النبوية والحديث",
    provider: "Alerth Alnabawi",
    watchUrl: "http://82.212.74.2:8000/live/7307.m3u8",
    embedUrl: "http://82.212.74.2:8000/live/7307.m3u8",
    note: "مصدر البث قد يتغير أو يتوقف.",
  },
  {
    id: "atfal-wa-mawaheb",
    name: "قناة أطفال ومواهب",
    country: "السعودية",
    language: "العربية",
    category: "قنوات الأطفال",
    provider: "Atfal Wa Mawaheb",
    watchUrl: "https://5d658d7e9f562.streamlock.net/atfal1.com/atfal2/playlist.m3u8",
    embedUrl: "https://5d658d7e9f562.streamlock.net/atfal1.com/atfal2/playlist.m3u8",
  },
  {
    id: "makkah-tv",
    name: "قناة مكة",
    country: "السعودية",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "Makkah TV",
    watchUrl: "https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8",
    embedUrl: "https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8",
  },

  {
    id: "al-jazeera-ar",
    name: "الجزيرة الإخبارية",
    country: "قطر",
    language: "العربية",
    category: "أخبار عربية",
    provider: "شبكة الجزيرة",
    watchUrl: "https://live-hls-web-aja.getaj.net/AJA/01.m3u8",
    embedUrl: "https://live-hls-web-aja.getaj.net/AJA/01.m3u8",
    note: "رابط بث مباشر متداول؛ يلزم تأكيد توفره من الأردن.",
  },
  {
    id: "al-jazeera-en",
    name: "Al Jazeera English",
    country: "قطر",
    language: "English",
    category: "أخبار عالمية",
    provider: "Al Jazeera Media Network",
    watchUrl: "https://live-hls-web-aje.getaj.net/AJE/01.m3u8",
    embedUrl: "https://live-hls-web-aje.getaj.net/AJE/01.m3u8",
    note: "رابط بث مباشر متداول؛ يلزم تأكيد توفره من الأردن.",
  },
  {
    id: "france24-ar",
    name: "فرانس 24 العربية",
    country: "فرنسا",
    language: "العربية",
    category: "أخبار عربية",
    provider: "France Médias Monde",
    watchUrl: "https://live.france24.com/hls/live/2037218/F24_AR_LO_HLS/master_2000.m3u8",
    embedUrl: "https://live.france24.com/hls/live/2037218/F24_AR_LO_HLS/master_2000.m3u8",
    note: "بث رسمي؛ قد تختلف إتاحة المشغل حسب المنطقة.",
  },
  {
    id: "france24-en",
    name: "France 24 English",
    country: "فرنسا",
    language: "English",
    category: "أخبار عالمية",
    provider: "France Médias Monde",
    watchUrl: "https://live.france24.com/hls/live/2037217/F24_EN_LO_HLS/master_2000.m3u8",
    embedUrl: "https://live.france24.com/hls/live/2037217/F24_EN_LO_HLS/master_2000.m3u8",
    note: "بث رسمي؛ قد تختلف إتاحة المشغل حسب المنطقة.",
  },
  {
    id: "dw-en",
    name: "DW News English",
    country: "ألمانيا",
    language: "English",
    category: "أخبار عالمية",
    provider: "Deutsche Welle",
    watchUrl: "https://dwamdstream104.akamaized.net/hls/live/2015526/dwstream104/stream05/streamPlaylist.m3u8",
    embedUrl: "https://dwamdstream104.akamaized.net/hls/live/2015526/dwstream104/stream05/streamPlaylist.m3u8",
    note: "بث مباشر؛ يلزم اختبار الاستمرارية.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  return TV_CHANNELS;
}
