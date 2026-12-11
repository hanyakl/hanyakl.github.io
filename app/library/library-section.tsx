import Link from "next/link";
import {LibraryHeader,LibraryFooter} from "./library-brand";

const data={
 quran:{
  eyebrow:"THE HOLY QURAN",title:"المصحف الشريف",subtitle:"كلام الله نورٌ وهداية",
  description:"مساحة للقراءة والتدبّر والتعرّف إلى سور القرآن الكريم، مع بيان مصادر النصوص ومواضع الآيات.",
  image:"https://images.pexels.com/photos/4991138/pexels-photo-4991138.jpeg",
  status:"يجري تجهيز نص المصحف بالرسم العثماني وربطه بفهرس السور والآيات من مصدر موثوق قبل إتاحة القراءة الكاملة.",
  items:["فهرس السور","اختيار الجزء والحزب","تكبير وتصغير الخط","حفظ آخر موضع قراءة"],
  readings:[
   {title:"كيف نقترب من القرآن؟",body:"القرآن كتاب هداية وتدبّر وعمل؛ ومن مقاصد تلاوته أن يتفكّر القارئ في آياته ويستجيب لما فيها من هدى.",source:"سورة ص، الآية 29"},
   {title:"القرآن هدى ورحمة",body:"يعرّفنا القرآن بأنه هدى ورحمة للمؤمنين، ويعلّمنا أن نطلب من قراءته ما يصلح القلب والعمل.",source:"سورة يونس، الآية 57"},
   {title:"التثبّت في النقل",body:"نلتزم بإيراد الآيات بنصها من مصحف موثوق، وذكر اسم السورة ورقم الآية؛ ولا نستبدل النص القرآني بصياغة تقريبية.",source:"منهج التوثيق في رسالة خير"}
  ]
 },
 tafsir:{
  eyebrow:"QURAN TAFSIR",title:"كتب التفسير",subtitle:"افهم المعنى… وتدبّر الآية",
  description:"مدخل إلى فهم معاني القرآن بالرجوع إلى كتب التفسير المعروفة، مع إظهار اسم المصدر والمؤلف وعدم بتر الكلام عن سياقه.",
  image:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1400&q=85",
  status:"سيُضاف المحتوى على هيئة نصوص مختارة موثقة بعد مراجعة الطبعات وحقوق النشر. هذه الصفحة لا تنقل حاليًا نصوصًا من تلك الكتب.",
  items:["التفسير الميسر","تفسير ابن كثير","تفسير السعدي","الطبري — جامع البيان"],
  readings:[
   {title:"ما فائدة التفسير؟",body:"يساعد التفسير على فهم دلالات الآيات وأسباب النزول وما يتصل بها من لغة وسياق، ويعين القارئ على التدبّر الصحيح.",source:"مقدمة منهجية — لا تُنسب إلى كتاب بعينه"},
   {title:"التفسير بالمأثور",body:"من مسالك التفسير جمع ما ورد في بيان الآية من القرآن والسنة وأقوال الصحابة والتابعين، مع العناية بصحة الروايات.",source:"منهج عام في علوم التفسير"},
   {title:"مصادر ستُعتمد",body:"من المراجع التي سيُعرّف بها هذا الباب: تفسير الطبري، وتفسير ابن كثير، وتيسير الكريم الرحمن للسعدي، والتفسير الميسر.",source:"أسماء الكتب والمؤلفين مثبتة في بيانات كل مادة"}
  ]
 },
 seerah:{
  eyebrow:"PROPHETIC BIOGRAPHY",title:"السيرة النبوية",subtitle:"سيرةٌ تهدي القلوب",
  description:"محطات من حياة رسول الله ﷺ، تُعرض بترتيب واضح وتُربط بالأحداث الثابتة ومصادر السيرة والحديث.",
  image:"https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1400&q=85",
  status:"تُبنى السيرة على مراحل، مع التمييز بين ما صحّ من الأخبار وما اختلفت فيه الروايات، وإضافة المرجع لكل محطة.",
  items:["النسب والنشأة","نزول الوحي وبداية الدعوة","الهجرة وبناء المجتمع","المواقف والأحداث الكبرى"],
  readings:[
   {title:"بداية الوحي",body:"كانت بداية الرسالة نزول الوحي على النبي ﷺ، وأول ما نزل من القرآن صدر سورة العلق؛ وهي محطة تأسيسية في السيرة.",source:"صحيح البخاري، كتاب بدء الوحي؛ وسورة العلق 1–5"},
   {title:"الهجرة النبوية",body:"كانت الهجرة إلى المدينة تحولًا مهمًا في تاريخ الدعوة، وفيها تجلت معاني التوكل والأخذ بالأسباب والأخوّة.",source:"القرآن الكريم، سورة التوبة 40؛ وأحداث الهجرة في كتب السيرة"},
   {title:"بناء المجتمع",body:"بعد الهجرة تأسس مجتمع المدينة على الإيمان والأخوّة والتكافل وتنظيم العلاقات بين مكوّناته.",source:"السيرة النبوية لابن هشام، مع مقابلة الروايات بالمصادر الحديثية"}
  ]
 },
 prophets:{
  eyebrow:"STORIES OF THE PROPHETS",title:"قصص الأنبياء",subtitle:"في قصصهم عبرةٌ لأولي الألباب",
  description:"قصص الأنبياء كما عرضها القرآن الكريم، مع ربط كل قصة بمواضعها من السور والآيات، وتجنّب التفاصيل التي لا يثبت دليلها.",
  image:"https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1400&q=85",
  status:"ستُستكمل كل قصة على مراحل. نميّز بوضوح بين النص القرآني، والحديث الصحيح، وما يرد في بعض كتب الأخبار دون ثبوت.",
  items:["آدم ونوح عليهما السلام","إبراهيم وموسى عليهما السلام","يوسف ويونس عليهما السلام","عيسى وسائر الأنبياء عليهم السلام"],
  readings:[
   {title:"آدم عليه السلام",body:"يعرض القرآن خلق آدم وتعليمه وسجود الملائكة وابتلاءه، ثم يذكر توبته وهداية الله له.",source:"سورة البقرة 30–39؛ وسورة طه 115–123"},
   {title:"نوح عليه السلام",body:"تذكر سورة هود دعوة نوح لقومه وصبره عليهم، ثم نجاة المؤمنين معه والطوفان.",source:"سورة هود 25–49"},
   {title:"يوسف عليه السلام",body:"تسرد سورة يوسف قصته في سياق متصل، وتبرز الصبر والعفة والعفو وحسن التوكل على الله.",source:"سورة يوسف، الآيات 1–101"}
  ]
 },
 companions:{
  eyebrow:"THE COMPANIONS",title:"قصص الصحابة",subtitle:"قدواتٌ في الإيمان والعمل",
  description:"تراجم الصحابة والصحابيات ومواقفهم، مع توثيق الأخبار من كتب الحديث والتراجم المعتمدة.",
  image:"https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1400&q=85",
  status:"ستُنشر التراجم بعد مراجعة الأسانيد والمصادر، ولن تُعرض الأقوال الشائعة أو القصص الوعظية على أنها وقائع ثابتة بلا دليل.",
  items:["الخلفاء الراشدون","العشرة المبشرون بالجنة","الصحابيات","أهل بدر وأعلام الصحابة"],
  readings:[
   {title:"مكانة الصحابة",body:"أثنى القرآن على السابقين الأولين من المهاجرين والأنصار، وذكر رضا الله عنهم ورضاهم عنه.",source:"سورة التوبة، الآية 100"},
   {title:"الصحابة والوفاء",body:"تُقرأ سير الصحابة في ضوء النصوص الثابتة، مع فهم المواقف في سياقها التاريخي وعدم اختزال الشخصيات في حكاية واحدة.",source:"كتب فضائل الصحابة والتراجم"},
   {title:"مصادر التراجم",body:"من المراجع التي سيُرجع إليها: الإصابة في تمييز الصحابة لابن حجر، والاستيعاب لابن عبد البر، وكتب الحديث الصحيحة.",source:"بيانات المراجع سترافق كل ترجمة"}
  ]
 }
};

export default function LibrarySection({kind}:{kind:keyof typeof data}){
 const d=data[kind];
 return <main className="library-experience"><div className="library-wrap">
  <LibraryHeader/>
  <Link className="library-back" href="/library">← العودة إلى المكتبة</Link>
  <section className="detail-hero"><div className="detail-copy"><p className="library-kicker">{d.eyebrow}</p><h1>{d.title}</h1><h2>{d.subtitle}</h2><p>{d.description}</p><span className="detail-ornament">✦ ━━━━━━━━━</span></div><div className="detail-image" style={{backgroundImage:"linear-gradient(90deg,rgba(9,8,7,.05),rgba(9,8,7,.1)),url("+d.image+")"}}/></section>
  <section className="detail-body"><div className="detail-main"><p className="library-kicker">EXPLORE THIS SECTION</p><h2>أبواب هذا القسم</h2><div className="detail-item-grid">{d.items.map((item,i)=><article className="detail-item" key={item}><span>0{i+1}</span><b>{item}</b><i>✧</i></article>)}</div></div><aside className="detail-aside"><span>✦</span><h3>التوثيق أولًا</h3><p>{d.status}</p><small>نلتزم بتمييز النص القرآني والحديث الصحيح عن الشرح والتلخيص، وذكر المرجع بجوار كل مادة.</small></aside></section>
  <section className="library-reading"><div className="library-section-head"><div><p className="library-kicker">START READING</p><h2>مواد افتتاحية للقراءة</h2></div><p>مداخل موجزة تساعدك على البدء، مع مواضع النصوص ومراجعها.</p></div><div className="library-reading-grid">{d.readings.map((item,i)=><article className="library-reading-card" key={item.title}><span>مادة {String(i+1).padStart(2,"0")}</span><h3>{item.title}</h3><details className="reading-expand"><summary>اقرأ المادة والمصدر <b>＋</b></summary><p>{item.body}</p><small>المرجع: {item.source}</small></details></article>)}</div></section>
  <LibraryFooter/>
 </div></main>
}
