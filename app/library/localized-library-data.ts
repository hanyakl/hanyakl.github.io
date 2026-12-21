import library from "../../content/library.seed.json";
import hadith from "../../content/hadith.seed.json";

export type LibraryLanguage = "fr" | "tr" | "ur" | "id";
const labels = {
  fr: { quran:"Coran", adhkar:"Invocations prophétiques", hadith:"Hadith", dua:"Invocation générale", quranMeta:"Coran · Sourate", verse:"Verset", original:"Texte original arabe. La traduction attend une vérification éditoriale.", duaNote:"Invocation générale rédigée par l’équipe éditoriale, et non un hadith transmis." },
  tr: { quran:"Kur’an", adhkar:"Peygamberî zikirler", hadith:"Hadis", dua:"Genel dua", quranMeta:"Kur’an · Sure", verse:"Ayet", original:"Arapça asıl metin gösterilir. Çeviri editoryal inceleme beklemektedir.", duaNote:"Editoryal olarak hazırlanmış genel dua; rivayet edilmiş bir hadis değildir." },
  ur: { quran:"قرآن", adhkar:"مسنون اذکار", hadith:"حدیث", dua:"عمومی دعا", quranMeta:"قرآن · سورۃ", verse:"آیت", original:"اصل عربی متن دکھایا گیا ہے۔ ترجمہ ادارتی جائزے کے بعد شامل ہوگا۔", duaNote:"ادارتی طور پر لکھی گئی عمومی دعا ہے، مرفوع حدیث نہیں۔" },
  id: { quran:"Al-Qur’an", adhkar:"Zikir Nabi", hadith:"Hadis", dua:"Doa umum", quranMeta:"Al-Qur’an · Surah", verse:"Ayat", original:"Teks asli bahasa Arab ditampilkan. Terjemahan menunggu peninjauan editorial.", duaNote:"Doa umum yang disusun secara editorial, bukan hadis yang diriwayatkan." },
} satisfies Record<LibraryLanguage, Record<string,string>>;

export function getLocalizedLibraryEntries(language: LibraryLanguage) {
  const t = labels[language];
  return [
    ...library.quran_references.map((item) => ({
      id:item.id, category:"quran" as const, title:item.title_en,
      meta:`${t.quranMeta} ${item.reference.surah} · ${t.verse} ${item.reference.ayah_start}-${item.reference.ayah_end}`,
      description:t.original, sourceUrl:item.source_url,
    })),
    ...library.prophetic_adhkar.map((item) => ({
      id:item.id, category:"adhkar" as const, title:item.title_en,
      meta:`${item.collection} · ${item.reference} · ${item.grading}`,
      description:t.original,
      text:"arabic_text" in item ? item.arabic_text : item.arabic_morning,
      sourceUrl:item.source_url,
    })),
    ...hadith.hadith_records.map((item) => ({
      id:item.id, category:"hadith" as const, title:item.title_en,
      meta:`${item.collection} · ${item.exact_reference}`,
      description:t.original, text:item.arabic_matn, sourceUrl:item.source_url,
    })),
    ...library.general_supplications.map((item) => ({
      id:item.id, category:"dua" as const, title:item.title_en,
      meta:t.dua, description:t.duaNote, text:item.arabic_text,
    })),
  ];
}
