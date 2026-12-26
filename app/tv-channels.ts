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
    id: "almajd-quran",
    name: "قناة المجد للقرآن الكريم",
    country: "السعودية",
    language: "العربية",
    category: "تلاوات قرآنية",
    provider: "شبكة المجد",
    watchUrl: "https://almajdtv.com/channels/quran",
    note: "صفحة القناة الرسمية؛ قد يتطلب المشاهدة اشتراك شبكة المجد.",
  },
  {
    id: "almajd-hadith",
    name: "قناة المجد للحديث النبوي",
    country: "السعودية",
    language: "العربية",
    category: "السنة النبوية والحديث",
    provider: "شبكة المجد",
    watchUrl: "https://almajdtv.com/channels/alhadeth",
    note: "صفحة القناة الرسمية؛ قد يتطلب المشاهدة اشتراك شبكة المجد.",
  },
  {
    id: "huda-tv",
    name: "قناة هدى Huda TV",
    country: "دولي",
    language: "الإنجليزية والعربية",
    category: "تعليم ودعوة إسلامية",
    provider: "Huda TV",
    watchUrl: "https://huda.tv/live-streaming/",
    embedUrl: "https://www.youtube.com/embed/live_stream?channel=UCIVSdtXb4pR57BDqKKNqsTg",
    note: "البث من الموقع الرسمي أو قناة يوتيوب الموثقة.",
  },
  {
    id: "islam-channel",
    name: "Islam Channel",
    country: "المملكة المتحدة",
    language: "الإنجليزية",
    category: "برامج إسلامية وأخبار ومجتمع",
    provider: "Islam Channel",
    watchUrl: "https://watch.islamchannel.tv/live/1025",
    note: "البث المباشر الرسمي للقناة.",
  },
  {
    id: "ary-qtv",
    name: "ARY QTV",
    country: "باكستان",
    language: "الأردية",
    category: "قرآن وحديث وبرامج إسلامية سنية",
    provider: "ARY Digital Network",
    watchUrl: "https://live.aryqtv.tv/",
    note: "البث الرسمي للقناة؛ قد يتأثر التوفر بالمنطقة أو شهادة المشغل.",
  },
];

export async function loadTVChannels(): Promise<TVChannel[]> {
  let external: TVChannel[] = [];
  try {
    const response = await fetch("https://mp3quran.net/api/v3/live-tv?language=ar", { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json();
      const rows = Array.isArray(payload?.livetv) ? payload.livetv : [];
      external = rows
        .filter((item: { id?: number | string; name?: string; url?: string }) =>
          typeof item?.name === "string" &&
          typeof item?.url === "string" &&
          /^https:\/\//i.test(item.url))
        .map((item: { id?: number | string; name: string; url: string }) => ({
          id: `mp3quran-tv-${String(item.id ?? item.name).replace(/[^a-z0-9-]/gi, "-").toLowerCase()}`,
          name: item.name,
          country: "بث إسلامي",
          language: "العربية",
          category: "قرآن وسنة",
          provider: "MP3Quran",
          watchUrl: item.url,
        }));
    }
  } catch {
    // Keep the verified official channel directory available if the external source is unavailable.
  }

  const seen = new Set<string>();
  return [...TV_CHANNELS, ...external].filter((channel) => {
    const key = channel.embedUrl ?? channel.watchUrl;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
