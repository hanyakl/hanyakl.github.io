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

// اختبار أولي لقناتين عبر بث HLS مباشر داخل مشغل الفيديو في رسالة خير.
export const TV_CHANNELS: TVChannel[] = [
  {
    id: "saudi-quran",
    name: "قناة القرآن الكريم – مكة المكرمة",
    country: "السعودية",
    language: "العربية",
    category: "القرآن والحرم",
    provider: "البث السعودي",
    watchUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8",
    embedUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8",
    note: "تجربة بث HLS مباشر داخل مشغل رسالة خير.",
  },
  {
    id: "saudi-sunnah",
    name: "قناة السنة النبوية – المدينة المنورة",
    country: "السعودية",
    language: "العربية",
    category: "السنة والحرم النبوي",
    provider: "البث السعودي",
    watchUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8",
    embedUrl: "https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8",
    note: "تجربة بث HLS مباشر داخل مشغل رسالة خير.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  return TV_CHANNELS;
}
