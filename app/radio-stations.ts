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

export async function loadRadioStations(): Promise<RadioStation[]> {
  const response = await fetch("https://mp3quran.net/api/v3/radios?language=ar", { cache: "no-store" });
  if (!response.ok) throw new Error("تعذر تحميل قائمة الإذاعات");
  const payload = await response.json();
  const rows: ApiRadio[] = Array.isArray(payload?.radios) ? payload.radios : [];
  const merged = [...RADIO_STATIONS, ...rows.map((radio) => ({
    id: `mp3quran-${radio.id ?? radio.url ?? radio.name}`,
    name: String(radio.name ?? "إذاعة قرآنية").replace(/^Radio\s+/i, "إذاعة "),
    detail: "بث قرآني مباشر",
    url: String(radio.url ?? ""),
    region: "إذاعات القراء"
  }))];
  const seen = new Set<string>();
  return merged.filter((station) => {
    if (!station.url.startsWith("https://") || seen.has(station.url.replace(/\/$/, "").toLowerCase())) return false;
    seen.add(station.url.replace(/\/$/, "").toLowerCase());
    return true;
  }).map((station) => ({ ...station, id: station.id.replace(/[^\w-]/g, "-") }));
}
