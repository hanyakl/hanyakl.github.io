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
    id: "al-majd-quran",
    name: "قناة المجد للقرآن الكريم",
    country: "السعودية",
    language: "العربية",
    category: "القرآن الكريم",
    provider: "المجد",
    watchUrl: "https://edge66.magictvbox.com/liveApple/al_majd/tracks-v1a1/mono.m3u8",
    embedUrl: "https://edge66.magictvbox.com/liveApple/al_majd/tracks-v1a1/mono.m3u8",
  },
  {
    id: "bahrain-quran",
    name: "قناة البحرين للقرآن الكريم",
    country: "البحرين",
    language: "العربية",
    category: "القرآن الكريم",
    provider: "تلفزيون البحرين",
    watchUrl: "https://5c7b683162943.streamlock.net/live/ngrp:Bahrain+Quran_all/playlist.m3u8",
    embedUrl: "https://5c7b683162943.streamlock.net/live/ngrp:Bahrain+Quran_all/playlist.m3u8",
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
    id: "al-majd-na",
    name: "قناة المجد – أمريكا الشمالية",
    country: "الولايات المتحدة",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "شبكة المجد",
    watchUrl: "https://5aafcc5de91f1.streamlock.net/almagd.tv/almagd.smil/playlist.m3u8",
    embedUrl: "https://5aafcc5de91f1.streamlock.net/almagd.tv/almagd.smil/playlist.m3u8",
    note: "بث HLS من مصدر متداول؛ قد يتغير توفره."
  },
  {
    id: "al-majd-middle-east",
    name: "قناة المجد – الشرق الأوسط",
    country: "الشرق الأوسط",
    language: "العربية",
    category: "الدعوة والدروس الشرعية",
    provider: "شبكة المجد",
    watchUrl: "https://597f64b67707a.streamlock.net/almagd.tv/almagd.smil/playlist.m3u8",
    embedUrl: "https://597f64b67707a.streamlock.net/almagd.tv/almagd.smil/playlist.m3u8",
    note: "بث HLS من مصدر متداول؛ قد يتغير توفره."
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  return TV_CHANNELS;
}
