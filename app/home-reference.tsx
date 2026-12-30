import "./home-reference.css";

export default function HomeReference() {
  const links = [
    ["quran","/library/quran","القرآن الكريم"],
    ["hadith","/library/hadith","الحديث والسنة"],
    ["seerah","/library/seerah","السيرة النبوية"],
    ["prophets","/library/prophets","قصص الأنبياء"],
    ["adhkar","/library/adhkar","الأذكار والدعاء"],
    ["fatwa","/fatwa","الفتاوى والاستشارات"],
    ["library","/library","المكتبة الإسلامية"],
    ["academy","/academy","أكاديمية رسالة خير"],
    ["radio","/radio","راديو رسالة خير"],
    ["article","/daily-articles","مقال اليوم"],
    ["settings","/settings","الإعدادات"],
    ["more","/projects","المزيد"],
    ["favorites","/favorites","المفضلة"],
    ["home","/","الرئيسية"],
    ["downloads","/downloads","التنزيلات"],
    ["journey","/journey","المتابعة"],
    ["search","/search","بحث"]
  ];
  return <main className="rh-exact" dir="rtl" aria-label="الصفحة الرئيسية لرسالة خير">
    <div className="rh-exact-stage">
      <img className="rh-exact-art" src="/home-reference.webp" alt="واجهة رسالة خير الرئيسية" />
      {links.map(([id,href,label]) => <a key={id} className={`rh-hit rh-hit-${id}`} href={href} aria-label={label} title={label} />)}
    </div>
  </main>;
}
