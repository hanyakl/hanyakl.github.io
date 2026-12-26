export type RadioStation = {
  id: string;
  name: string;
  detail: string;
  url: string;
  region: string;
};

export const RADIO_STATIONS: RadioStation[] = [
  { id: "tarteel", name: "إذاعة تراتيل قرآنية", detail: "إذاعة قرآنية متواصلة", url: "https://backup.qurango.net/radio/tarateel", region: "إذاعة قرآنية" },
  { id: "huthaifi", name: "علي الحذيفي", detail: "تلاوات خاشعة · رواية قالون", url: "https://qurango.net/radio/ali_alhuthaifi_qalon", region: "تلاوات" },
  { id: "abdulbasit", name: "عبد الباسط عبد الصمد", detail: "تلاوات مجوّدة خالدة", url: "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad", region: "تلاوات" },
  { id: "afasy", name: "مشاري العفاسي", detail: "المصحف المرتل · صوت عذب", url: "https://qurango.net/radio/mishary_alafasi", region: "تلاوات" },
  { id: "maher", name: "ماهر المعيقلي", detail: "تلاوات مختارة على مدار الساعة", url: "https://backup.qurango.net/radio/maher", region: "تلاوات" },
  { id: "mustafa", name: "مصطفى إسماعيل", detail: "مدرسة التلاوة المصرية", url: "https://qurango.net/radio/mustafa_ismail", region: "تلاوات" },
  { id: "islam-radio", name: "راديو إسلام العالمي", detail: "إذاعة إسلامية دولية من جنوب أفريقيا", url: "https://radioislam.org.za/audio_stream", region: "إذاعة عالمية" }
];

type ApiRadio = { id?: number | string; name?: string; url?: string };

const RADIO_LANGUAGES = [
  "ar", "eng", "fr", "ru", "de", "es", "tr", "cn", "th", "ur", "bn",
  "bs", "ug", "fa", "tg", "ml", "tl", "id", "pt", "ha", "sw"
] as const;

/**
 * Loads the external MP3Quran radio directory in all documented languages.
 * The local stations remain available if the external service is unavailable.
 */
export async function loadRadioStations(): Promise<RadioStation[]> {
  const responses = await Promise.allSettled(
    RADIO_LANGUAGES.map(async (language) => {
      const response = await fetch(
        `https://mp3quran.net/api/v3/radios?language=${language}`,
        { cache: "no-store" }
      );
      if (!response.ok) throw new Error(`RADIO_API_${language}_${response.status}`);
      const payload = await response.json();
      return Array.isArray(payload?.radios) ? payload.radios as ApiRadio[] : [];
    })
  );

  const externalRows = responses.flatMap((result) =>
    result.status === "fulfilled" ? result.value : []
  );

  const external: RadioStation[] = externalRows
    .filter((radio) =>
      typeof radio?.name === "string" &&
      typeof radio?.url === "string" &&
      /^https:\/\//i.test(radio.url)
    )
    .map((radio) => ({
      id: `mp3quran-${String(radio.id ?? radio.url).replace(/[^a-z0-9-]/gi, "-").toLowerCase()}`,
      name: String(radio.name).replace(/^Radio\s+/i, "إذاعة "),
      detail: "بث خارجي مباشر",
      url: String(radio.url),
      region: "إذاعات خارجية"
    }));

  const seen = new Set<string>();
  const merged = [...RADIO_STATIONS, ...external];
  const unique = merged.filter((station) => {
    const normalizedUrl = station.url.trim().replace(/\/$/, "").toLowerCase();
    if (!/^https:\/\//i.test(normalizedUrl) || seen.has(normalizedUrl)) return false;
    seen.add(normalizedUrl);
    return true;
  });

  return unique.map((station, index) => ({
    ...station,
    id: `${station.id.replace(/[^\w-]/g, "-")}-${index}`
  }));
}
