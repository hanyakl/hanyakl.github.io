export type RadioStation = {
  id: string;
  name: string;
  detail: string;
  url: string;
  region: string;
  countryCode?: string;
  countryName?: string;
};

type ApiRadio = {
  stationuuid?: string;
  name?: string;
  url?: string;
  url_resolved?: string;
  country?: string;
  countrycode?: string;
  language?: string;
  tags?: string;
  lastcheckok?: number;
};

export const ARAB_COUNTRIES = [
  { code: "DZ", name: "الجزائر", flag: "🇩🇿" },
  { code: "BH", name: "البحرين", flag: "🇧🇭" },
  { code: "KM", name: "جزر القمر", flag: "🇰🇲" },
  { code: "DJ", name: "جيبوتي", flag: "🇩🇯" },
  { code: "EG", name: "مصر", flag: "🇪🇬" },
  { code: "IQ", name: "العراق", flag: "🇮🇶" },
  { code: "JO", name: "الأردن", flag: "🇯🇴" },
  { code: "KW", name: "الكويت", flag: "🇰🇼" },
  { code: "LB", name: "لبنان", flag: "🇱🇧" },
  { code: "LY", name: "ليبيا", flag: "🇱🇾" },
  { code: "MR", name: "موريتانيا", flag: "🇲🇷" },
  { code: "MA", name: "المغرب", flag: "🇲🇦" },
  { code: "OM", name: "عُمان", flag: "🇴🇲" },
  { code: "PS", name: "فلسطين", flag: "🇵🇸" },
  { code: "QA", name: "قطر", flag: "🇶🇦" },
  { code: "SA", name: "السعودية", flag: "🇸🇦" },
  { code: "SO", name: "الصومال", flag: "🇸🇴" },
  { code: "SD", name: "السودان", flag: "🇸🇩" },
  { code: "SY", name: "سوريا", flag: "🇸🇾" },
  { code: "TN", name: "تونس", flag: "🇹🇳" },
  { code: "AE", name: "الإمارات", flag: "🇦🇪" },
  { code: "YE", name: "اليمن", flag: "🇾🇪" }
] as const;

const COUNTRY_BY_CODE = new Map<string, (typeof ARAB_COUNTRIES)[number]>(
  ARAB_COUNTRIES.map((country) => [country.code, country])
);

// These are genuine continuous Quran-radio streams. Individual reciter streams
// belong in the separate Reciters section, not in the radio-station directory.
export const RADIO_STATIONS: RadioStation[] = [
  {
    id: "tarteel",
    name: "إذاعة تراتيل قرآنية",
    detail: "إذاعة قرآنية متواصلة",
    url: "https://backup.qurango.net/radio/tarateel",
    region: "إذاعة قرآنية"
  },
  {
    id: "islam-radio",
    name: "راديو إسلام العالمي",
    detail: "إذاعة إسلامية دولية",
    url: "https://radioislam.org.za/audio_stream",
    region: "إذاعة عالمية"
  }
];

/**
 * Finds Quran radio stations in every Arab League country through Radio Browser.
 * Only HTTPS streams that the directory does not mark as broken are included.
 * The directory is community-maintained, so availability can vary.
 */
export async function loadRadioStations(): Promise<RadioStation[]> {
  // Search both common directory tags, and do not require the directory's
  // language metadata to be populated. Keep only Arabic-labelled Quran streams.
  const lookups = ARAB_COUNTRIES.flatMap((country) =>
    ["quran", "koran"].map(async (tag) => {
      const params = new URLSearchParams({
        countrycode: country.code,
        tag,
        hidebroken: "true",
        order: "votes",
        reverse: "true",
        limit: "100"
      });
      const response = await fetch(
        `https://de1.api.radio-browser.info/json/stations/search?${params.toString()}`,
        { cache: "no-store", headers: { "User-Agent": "ResaletKhairRadio/1.0" } }
      );
      if (!response.ok) throw new Error(`RADIO_BROWSER_${country.code}_${tag}_${response.status}`);
      const rows = await response.json() as ApiRadio[];
      return rows
        .filter((row) => {
          const stream = row.url_resolved || row.url || "";
          const searchable = `${row.name || ""} ${row.tags || ""}`.toLowerCase();
          const language = (row.language || "").toLowerCase();
          const arabicOrUnspecified = !language || /arabic|العربية|ara/i.test(language);
          return /^https:\/\//i.test(stream) &&
            row.lastcheckok !== 0 &&
            arabicOrUnspecified &&
            /(quran|koran|قرآن|قران)/i.test(searchable);
        })
        .map((row): RadioStation => ({
          id: `rb-${row.stationuuid || row.url_resolved || row.url}`,
          name: row.name?.trim() || `إذاعة القرآن الكريم – ${country.name}`,
          detail: "بث قرآني مباشر · دليل إذاعات",
          url: row.url_resolved || row.url || "",
          region: country.name,
          countryCode: country.code,
          countryName: country.name
        }));
    })
  );

  const results = await Promise.allSettled(lookups);
  const discovered = results.flatMap((result) =>
    result.status === "fulfilled" ? result.value : []
  );
  const seen = new Set<string>();
  return [...RADIO_STATIONS, ...discovered].filter((station) => {
    const key = station.url.trim().replace(/\/$/, "").toLowerCase();
    if (!/^https:\/\//i.test(key) || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map((station, index) => ({
    ...station,
    id: `${station.id.replace(/[^\w-]/g, "-")}-${index}`
  }));
}

export function getArabCountry(code?: string) {
  return code ? COUNTRY_BY_CODE.get(code.toUpperCase()) : undefined;
}
