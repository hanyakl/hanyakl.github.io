"use client";

export type TVChannel = {
  id: string;
  name: string;
  country: string;
  language: string;
  category: string;
  provider: string;
  watchUrl: string;
  embedUrl?: string;
  note?: string;
};

export const TV_CHANNELS: TVChannel[] = [
  {
    id: "saudi-quran",
    name: "قناة القرآن الكريم – مكة المكرمة",
    country: "السعودية",
    language: "العربية",
    category: "قرآن وحرم مكة",
    provider: "هيئة الإذاعة والتلفزيون السعودية",
    watchUrl: "https://www.youtube.com/@SaudiQuranTv/live",
    embedUrl: "https://www.youtube.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJoPDA",
  },
  {
    id: "saudi-sunnah",
    name: "قناة السنة النبوية – المدينة المنورة",
    country: "السعودية",
    language: "العربية",
    category: "السنة والحرم النبوي",
    provider: "هيئة الإذاعة والتلفزيون السعودية",
    watchUrl: "https://www.youtube.com/@SaudiSunnahTv/live",
    embedUrl: "https://www.youtube.com/embed/live_stream?channel=UCROKYPep-UuODNwyipe6JMw",
  },
  {
    id: "huda-tv",
    name: "قناة هدى Huda TV",
    country: "دولي",
    language: "الإنجليزية والعربية",
    category: "تعليم ودعوة إسلامية",
    provider: "Huda TV",
    watchUrl: "https://huda.tv/live-streaming/",
    note: "البث من الموقع الرسمي للقناة؛ قد يتطلب فتحه في نافذة مستقلة.",
  },
  {
    id: "iqra-tv",
    name: "قناة اقرأ IQRA TV",
    country: "المملكة المتحدة",
    language: "الإنجليزية والأردية",
    category: "قرآن وتعليم وبرامج إسلامية",
    provider: "IQRA TV",
    watchUrl: "https://www.iqra.tv/iqra-tv-new/",
    note: "صفحة البث الرسمية للقناة.",
  },
  {
    id: "islam-channel",
    name: "Islam Channel",
    country: "المملكة المتحدة",
    language: "الإنجليزية",
    category: "برامج إسلامية وأخبار ومجتمع",
    provider: "Islam Channel",
    watchUrl: "https://www.youtube.com/@islamchannel/live",
    note: "البث الرسمي على قناة Islam Channel في يوتيوب.",
  },
  {
    id: "mta-world",
    name: "MTA International – World",
    country: "دولي",
    language: "متعدد اللغات",
    category: "برامج دينية وثقافية",
    provider: "MTA International",
    watchUrl: "https://www.mta.tv/live",
    note: "قناة ذات توجه ديني أحمدي؛ أُدرجت مع توضيح هويتها للمشاهد.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  const response = await fetch("https://mp3quran.net/api/v3/live-tv?language=ar", { cache: "no-store" });
  if (!response.ok) throw new Error("TV_CHANNELS_UNAVAILABLE");
  const payload = await response.json();
  const rows = Array.isArray(payload?.livetv) ? payload.livetv : [];
  const external: TVChannel[] = rows
    .filter((item: { id?: number | string; name?: string; url?: string }) =>
      typeof item?.name === "string" && typeof item?.url === "string" && /^https:\/\//i.test(item.url))
    .map((item: { id?: number | string; name: string; url: string }) => ({
      id: `mp3quran-tv-${String(item.id ?? item.name).replace(/[^a-z0-9-]/gi, "-").toLowerCase()}`,
      name: item.name,
      country: "بث إسلامي",
      language: "العربية",
      category: "قرآن وسنة",
      provider: "MP3Quran",
      watchUrl: item.url,
    }));
  const seen = new Set<string>();
  return [...TV_CHANNELS, ...external].filter((channel) => {
    const key = channel.embedUrl ?? channel.watchUrl;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
