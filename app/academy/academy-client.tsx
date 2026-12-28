"use client";

import { useEffect, useMemo, useState } from "react";

type Lesson = {
  id: string;
  title: string;
  duration: string;
  objective: string;
  body: string[];
  source: { label: string; url: string };
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};
type Course = {
  id: string;
  title: string;
  subtitle: string;
  level: string;
  icon: string;
  description: string;
  lessons: Lesson[];
  link: { label: string; href: string };
};

const courses: Course[] = [
  {
    id: "quran",
    title: "مدخل إلى القرآن الكريم",
    subtitle: "تلاوة وفهم وتدبر",
    level: "مبتدئ",
    icon: "۞",
    description: "مسار تأسيسي يساعد المتعلم على بناء صلة واعية بالقرآن، وفهم آداب التلاوة والتدبر والرجوع إلى التفسير.",
    link: { label: "افتح مكتبة القرآن", href: "/library/quran" },
    lessons: [
      { id: "q1", title: "لماذا نتعلم القرآن؟", duration: "8 دقائق", objective: "التعرف إلى منزلة تعلم القرآن وأثره في حياة المسلم.", body: ["تعلم القرآن عبادة تجمع القراءة والفهم والعمل، وليس المقصود منه جمع المعلومات وحدها.", "قال رسول الله ﷺ: «خيركم من تعلم القرآن وعلمه». يوجهنا الحديث إلى فضل التعلم والتعليم معًا.", "اجعل لك وردًا ثابتًا تستطيع المحافظة عليه، ثم اربط ما تقرؤه بسؤال: ما العمل الذي تدعوني إليه هذه الآيات؟"], source: { label: "صحيح البخاري – حديث 5027", url: "https://sunnah.com/bukhari:5027" }, question: "ما الغاية الأهم من تعلم القرآن؟", answers: ["حفظ الألفاظ فقط", "التلاوة والفهم والعمل بما نتعلم", "إنهاء أكبر عدد من الصفحات بسرعة"], correct: 1, explanation: "التعلم النافع يجمع التلاوة والفهم والعمل، مع إخلاص النية." },
      { id: "q2", title: "آداب التلاوة والاستماع", duration: "10 دقائق", objective: "معرفة آداب تعين على حضور القلب واحترام كلام الله.", body: ["يستحب للمسلم أن يقبل على التلاوة بقلب حاضر، وأن يتأنى في القراءة، وأن يطلب المعنى من تفسير موثوق.", "قال تعالى: «وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا» (المزمل: 4).", "إذا مررت بآية رحمة فاسأل الله من فضله، وإذا مررت بآية وعيد فاستعذ بالله، وتجنب نسبة معنى إلى الآية دون علم."], source: { label: "القرآن الكريم – سورة المزمل 4", url: "https://quran.com/73/4" }, question: "ما الذي تدل عليه آية «ورتل القرآن ترتيلا»؟", answers: ["العجلة في القراءة", "التأني وحسن الأداء", "ترك فهم المعنى"], correct: 1, explanation: "الترتيل هو القراءة بتؤدة وبيان، لا بالعجلة." },
      { id: "q3", title: "كيف نبدأ التدبر؟", duration: "12 دقيقة", objective: "اتباع خطوات عملية أولية للتدبر دون تكلف.", body: ["اقرأ الآيات في سياقها، ولا تفصل آية عن الموضوع الذي وردت فيه.", "ارجع إلى تفسير معتبر عند غموض المعنى، وميّز بين نص الآية وشرح المفسر.", "اكتب فائدة عملية واحدة، وتحقق من صحة الاستدلال قبل نشره."], source: { label: "مكتبة التفسير في رسالة خير", url: "/library/tafsir" }, question: "ماذا تفعل إذا أشكل عليك معنى آية؟", answers: ["أخمن معناها", "أرجع إلى تفسير موثوق وسياق الآيات", "أنقل أول منشور أجده"], correct: 1, explanation: "الرجوع إلى التفسير المعتبر والسياق يحمي من القول على الله بغير علم." }
    ]
  },
  {
    id: "hadith",
    title: "مدخل إلى الحديث النبوي",
    subtitle: "السنة وفهم الحديث",
    level: "مبتدئ",
    icon: "۩",
    description: "تعرف إلى مكانة السنة، والفرق بين متن الحديث وسنده، وكيفية التثبت من الروايات.",
    link: { label: "افتح مكتبة الحديث", href: "/library/hadith" },
    lessons: [
      { id: "h1", title: "مكانة السنة النبوية", duration: "9 دقائق", objective: "فهم صلة السنة بالقرآن ومهمتها في البيان.", body: ["السنة النبوية هي المصدر الثاني للتشريع عند أهل السنة، وتبين القرآن وتوضح أحكامه.", "قال تعالى: «وَأَنْزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ» (النحل: 44).", "ينبغي تلقي السنة من مصادر الحديث المعروفة، وعدم تداول كل ما ينسب إلى النبي ﷺ دون تحقق."], source: { label: "القرآن الكريم – النحل 44", url: "https://quran.com/16/44" }, question: "من وظائف السنة النبوية؟", answers: ["بيان القرآن وتوضيحه", "إلغاء القرآن", "الاستغناء عن التثبت"], correct: 0, explanation: "من وظائف الرسول ﷺ بيان ما أنزل الله للناس." },
      { id: "h2", title: "المتن والسند", duration: "10 دقائق", objective: "التعرف إلى مكونين أساسيين في بنية الحديث.", body: ["المتن هو ألفاظ الحديث التي تنتهي إليها الرواية، والسند هو سلسلة الرواة الذين نقلوا الحديث.", "دراسة الإسناد والرواة من أدوات المحدثين في التمييز بين المقبول وغيره.", "لا تحكم على حديث بالصحة اعتمادًا على جمال معناه أو انتشاره؛ ارجع إلى حكم أهل الاختصاص."], source: { label: "مقدمة في علوم الحديث – المكتبة الوقفية", url: "https://waqfeya.net/" }, question: "ما المقصود بالسند؟", answers: ["ألفاظ الحديث", "سلسلة الرواة الناقلين للحديث", "شرح الحديث فقط"], correct: 1, explanation: "السند هو طريق نقل الحديث عبر رواته." },
      { id: "h3", title: "التثبت قبل النشر", duration: "7 دقائق", objective: "اكتساب عادة التحقق من نسبة الحديث.", body: ["قبل نشر حديث، ابحث عن مصدره ورقمه ودرجة صحته في مرجع موثوق.", "إذا لم تعرف درجته فلا تنسبه جزمًا إلى النبي ﷺ، ويمكنك التوقف عن نشره حتى تتحقق.", "الأمانة العلمية جزء من تعظيم السنة وحفظها."], source: { label: "موسوعة الحديث – الدرر السنية", url: "https://dorar.net/hadith" }, question: "ما التصرف الصحيح قبل نشر حديث متداول؟", answers: ["نشره لأنه مشهور", "التحقق من مصدره ودرجته", "تغيير ألفاظه"], correct: 1, explanation: "الشهرة لا تثبت صحة الحديث؛ لا بد من الرجوع إلى مصادر التخريج." }
    ]
  },
  {
    id: "seerah",
    title: "السيرة النبوية",
    subtitle: "من المولد إلى الوفاة",
    level: "مبتدئ",
    icon: "☾",
    description: "مسار زمني للتعرف إلى مراحل السيرة النبوية وأحداثها، مع وصل الدروس بمصادرها.",
    link: { label: "افتح موسوعة السيرة", href: "/library/seerah" },
    lessons: [
      { id: "s1", title: "مكة قبل البعثة", duration: "10 دقائق", objective: "وضع البعثة في سياقها التاريخي والاجتماعي.", body: ["نشأ النبي ﷺ في مكة من قريش، في مجتمع عرف التجارة ومكانة البيت الحرام، وانتشرت فيه عبادة الأصنام.", "ولد عام الفيل على المشهور، ونشأ يتيم الأب ثم فقد أمه صغيرًا، وكفله جده ثم عمه أبو طالب.", "عُرف قبل البعثة بالصدق والأمانة، وهي من المعاني التي ينبغي دراستها من كتب السيرة المحققة."], source: { label: "موسوعة السيرة النبوية", url: "/library/seerah" }, question: "بماذا عُرف النبي ﷺ قبل البعثة؟", answers: ["بالصدق والأمانة", "بالتجارة وحدها", "بالزعامة العسكرية"], correct: 0, explanation: "اشتهر ﷺ بين قومه بالصدق والأمانة." },
      { id: "s2", title: "بداية الوحي", duration: "10 دقائق", objective: "التعرف إلى بداية نزول الوحي وأول ما نزل.", body: ["كان النبي ﷺ يتحنث في غار حراء، فجاءه جبريل عليه السلام بأول الوحي.", "أول ما نزل من القرآن صدر سورة العلق: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ».", "كانت بداية الوحي نقطة تحول في تاريخ الدعوة، ثم تتابع نزول القرآن بحسب الوقائع والحكمة."], source: { label: "القرآن الكريم – سورة العلق", url: "https://quran.com/96" }, question: "ما أول ما نزل من القرآن؟", answers: ["سورة الفاتحة كاملة", "أول آيات سورة العلق", "سورة الإخلاص"], correct: 1, explanation: "أول ما نزل صدر سورة العلق." },
      { id: "s3", title: "الهجرة إلى المدينة", duration: "12 دقيقة", objective: "فهم الهجرة بوصفها مرحلة مفصلية في بناء المجتمع المسلم.", body: ["أذن الله لنبيه ﷺ بالهجرة بعد اشتداد الأذى، فكانت الهجرة إلى المدينة حدثًا مفصليًا في تاريخ الإسلام.", "بدأ في المدينة بناء المسجد والمؤاخاة وتنظيم المجتمع، وأصبحت الهجرة بداية التأريخ الهجري لاحقًا.", "ادرس أحداث الهجرة بترتيبها، وتثبت من تفاصيل الروايات عند قراءة القصص الشائعة."], source: { label: "موسوعة السيرة النبوية", url: "/library/seerah" }, question: "ما أبرز ما بدأ في المدينة بعد الهجرة؟", answers: ["بناء المسجد وتنظيم المجتمع", "ترك الدعوة", "العودة الفورية إلى مكة"], correct: 0, explanation: "من أبرز أعمال المرحلة المدنية بناء المسجد وتأسيس المجتمع." }
    ]
  },
  {
    id: "aqeedah",
    title: "أساسيات العقيدة",
    subtitle: "أصول الإيمان",
    level: "تأسيسي",
    icon: "✧",
    description: "تعلم أصول الإيمان ومفاهيمها الأساسية بلغة واضحة، مع إحالة المسائل التفصيلية إلى أهل العلم.",
    link: { label: "تصفح المكتبة الإسلامية", href: "/library" },
    lessons: [
      { id: "a1", title: "أركان الإيمان", duration: "8 دقائق", objective: "معرفة أركان الإيمان الستة.", body: ["أركان الإيمان ستة: الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره.", "وردت هذه الأركان في حديث جبريل المشهور عندما سأل النبي ﷺ عن الإيمان.", "هذه الأركان أصول جامعة، ولكل ركن أبواب علمية تحتاج إلى تعلم متدرج."], source: { label: "صحيح مسلم – حديث جبريل", url: "https://sunnah.com/muslim:8a" }, question: "كم عدد أركان الإيمان؟", answers: ["خمسة", "ستة", "سبعة"], correct: 1, explanation: "أركان الإيمان ستة كما في حديث جبريل." },
      { id: "a2", title: "الإيمان بالله", duration: "9 دقائق", objective: "التعرف إلى معنى الإيمان بالله إجمالًا.", body: ["الإيمان بالله يتضمن الإيمان بوجوده وربوبيته وألوهيته وأسمائه وصفاته على الوجه اللائق به.", "قال تعالى: «لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ» (الشورى: 11).", "يتعلم المسلم هذا الباب من القرآن والسنة وشروح العلماء الموثوقين، بعيدًا عن الجدل غير المؤصل."], source: { label: "القرآن الكريم – الشورى 11", url: "https://quran.com/42/11" }, question: "ما المنهج الصحيح في تعلم أسماء الله وصفاته؟", answers: ["الرجوع إلى القرآن والسنة وشروح أهل العلم", "الاعتماد على التخمين", "ترك النصوص"], correct: 0, explanation: "الأصل تلقي مسائل الاعتقاد من الوحي وفهم أهل العلم." },
      { id: "a3", title: "الإيمان باليوم الآخر", duration: "8 دقائق", objective: "معرفة المعنى العام للإيمان باليوم الآخر.", body: ["يشمل الإيمان باليوم الآخر ما أخبر الله به ورسوله من الموت والبعث والحساب والجزاء والجنة والنار.", "يوقظ هذا الإيمان المسؤولية ويذكر الإنسان بأن أعماله ليست مهملة.", "ينبغي الوقوف عند النصوص الثابتة وعدم الجزم بتفاصيل غيبية لم يثبت بها دليل."], source: { label: "القرآن الكريم – الزلزلة", url: "https://quran.com/99" }, question: "ما الأثر التربوي للإيمان بالحساب؟", answers: ["الشعور بالمسؤولية عن العمل", "إهمال الأعمال", "الاستغناء عن التوبة"], correct: 0, explanation: "الإيمان بالحساب يعزز المسؤولية ومراقبة العمل." }
    ]
  },
  {
    id: "akhlaq",
    title: "الأخلاق والآداب",
    subtitle: "العلم الذي يثمر عملًا",
    level: "مبتدئ",
    icon: "❖",
    description: "تطبيق قيم الصدق والرحمة والأمانة وحسن التعامل في الحياة اليومية.",
    link: { label: "اقرأ المقالات", href: "/articles" },
    lessons: [
      { id: "e1", title: "الصدق", duration: "7 دقائق", objective: "فهم منزلة الصدق في القول والعمل.", body: ["الصدق خلق جامع، ويشمل صدق اللسان والنية والوفاء بالوعد.", "قال النبي ﷺ: «عليكم بالصدق، فإن الصدق يهدي إلى البر».", "تدرب على الصدق في البيع والشراء والنقل عن الآخرين، ولا تنشر خبرًا قبل التحقق منه."], source: { label: "صحيح مسلم – حديث 2607", url: "https://sunnah.com/muslim:2607" }, question: "أي مما يلي من صور الصدق؟", answers: ["نقل الخبر دون تحقق", "الوفاء بالوعد وصدق المعاملة", "المبالغة لإقناع الناس"], correct: 1, explanation: "الصدق يظهر في القول والوعد والمعاملة." },
      { id: "e2", title: "الرحمة وحسن المعاملة", duration: "8 دقائق", objective: "ربط الرحمة بالسلوك اليومي.", body: ["الرحمة ليست شعورًا مجردًا؛ تظهر في الرفق بالضعيف، وحسن الكلام، وكف الأذى.", "قال رسول الله ﷺ: «من لا يَرحم لا يُرحم».", "ابدأ بتطبيق عملي: استمع للآخر دون مقاطعة، وساعد من يحتاج، وتجنب السخرية والإيذاء."], source: { label: "صحيح البخاري – حديث 6013", url: "https://sunnah.com/bukhari:6013" }, question: "كيف تظهر الرحمة في التعامل؟", answers: ["بالرفق وكف الأذى", "بالسخرية", "بالتكبر"], correct: 0, explanation: "الرحمة خلق عملي يظهر في الرفق والإحسان." },
      { id: "e3", title: "الأمانة في الحياة", duration: "8 دقائق", objective: "تطبيق الأمانة في الحقوق والمعاملات.", body: ["الأمانة تشمل حفظ الحقوق وأداء المسؤوليات وعدم الغش أو الخيانة.", "قال تعالى: «إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تُؤَدُّوا الْأَمَانَاتِ إِلَى أَهْلِهَا» (النساء: 58).", "من الأمانة توضيح عيوب السلعة، واحترام خصوصية الناس، ونسبة الكلام إلى قائله."], source: { label: "القرآن الكريم – النساء 58", url: "https://quran.com/4/58" }, question: "أي سلوك يحقق الأمانة في التجارة؟", answers: ["إخفاء عيب السلعة", "توضيح العيوب والصدق مع المشتري", "تغيير المواصفات"], correct: 1, explanation: "بيان حقيقة السلعة وأداء الحقوق من الأمانة." }
    ]
  },
  {
    id: "seerah-companions",
    title: "الصحابة والصحابيات",
    subtitle: "نماذج وقدوات",
    level: "مبتدئ",
    icon: "☼",
    description: "التعرف إلى سير الصحابة ومواقفهم، مع الاستفادة من المصادر المحققة وتجنب القصص غير الثابتة.",
    link: { label: "افتح مكتبة الصحابة", href: "/library/companions" },
    lessons: [
      { id: "c1", title: "من هم الصحابة؟", duration: "7 دقائق", objective: "معرفة التعريف المشهور للصحابي.", body: ["الصحابي هو من لقي النبي ﷺ مؤمنًا به ومات على الإسلام، على التعريف المشهور عند أهل الحديث.", "للصحابة فضل صحبتهم للنبي ﷺ ونقلهم الدين، وترد أخبارهم في كتب الحديث والسير والتراجم.", "عند دراسة سيرة صحابي، ميّز بين الروايات الثابتة والأخبار التي تحتاج إلى تحقيق."], source: { label: "مكتبة الصحابة في رسالة خير", url: "/library/companions" }, question: "ما التعريف المشهور للصحابي؟", answers: ["كل من عاش في زمن النبي", "من لقي النبي مؤمنًا به ومات على الإسلام", "كل من روى حديثًا"], correct: 1, explanation: "هذا هو التعريف المشهور عند أهل الحديث." },
      { id: "c2", title: "أبو بكر الصديق رضي الله عنه", duration: "8 دقائق", objective: "التعرف إلى مكانة أبي بكر وأبرز صفاته.", body: ["أبو بكر الصديق رضي الله عنه صاحب النبي ﷺ وخليفته الأول، ومن السابقين إلى الإسلام.", "ارتبط اسمه بالصدق والثبات والصحبة، وكان له دور بارز في نصرة الدعوة.", "اقرأ ترجمته من مصادر التراجم المعتمدة، وتحقق من أسانيد الأخبار التفصيلية."], source: { label: "مكتبة الصحابة", url: "/library/companions" }, question: "من هو أول الخلفاء الراشدين؟", answers: ["عمر بن الخطاب", "أبو بكر الصديق", "عثمان بن عفان"], correct: 1, explanation: "أبو بكر الصديق رضي الله عنه أول الخلفاء الراشدين." },
      { id: "c3", title: "النساء في صدر الإسلام", duration: "8 دقائق", objective: "التعرف إلى إسهام الصحابيات في العلم والدعوة.", body: ["كان للصحابيات دور عظيم في نقل العلم ورعاية المجتمع والثبات على الدين.", "من أمهات المؤمنين عائشة رضي الله عنها، وكانت من أعلم الناس بالسنة وأحوال النبي ﷺ.", "تحتاج دراسة سير النساء إلى عناية بالمصادر وعدم اختزال أدوارهن في روايات غير موثقة."], source: { label: "مكتبة الصحابة والصحابيات", url: "/library/companions" }, question: "ما أبرز إسهامات عائشة رضي الله عنها؟", answers: ["نقل العلم والحديث", "التجارة فقط", "لم تنقل علمًا"], correct: 0, explanation: "كانت عائشة رضي الله عنها من كبار رواة الحديث وأهل العلم." }
    ]
  }
,
  {
    id: "fiqh",
    title: "فقه العبادات",
    subtitle: "الطهارة والصلاة والصيام",
    level: "تأسيسي",
    icon: "۞",
    description: "مدخل عملي لأحكام العبادات اليومية، مع التنبيه إلى مواضع الخلاف والرجوع إلى أهل العلم في النوازل.",
    link: { label: "تصفح المكتبة الفقهية", href: "/library" },
    lessons: [
      { id: "f1", title: "مفهوم الطهارة", duration: "9 دقائق", objective: "فهم معنى الطهارة ومكانتها في العبادة.", body: ["الطهارة في أبواب الفقه تشمل رفع الحدث وإزالة النجاسة، وهي من شروط صحة عبادات كالصلاة.", "قال تعالى: «وَثِيَابَكَ فَطَهِّرْ» (المدثر: 4)، وقال النبي ﷺ: «لا يقبل الله صلاة بغير طهور».", "تختلف بعض التفاصيل الفقهية بين المذاهب؛ تعلم الأحكام من مصدر موثوق يتبع المنهج الفقهي الذي تدرسه، واسأل أهل العلم فيما يشكل."], source: { label: "صحيح مسلم – حديث 224", url: "https://sunnah.com/muslim:224" }, question: "ما المقصود بالطهارة في باب العبادات؟", answers: ["رفع الحدث وإزالة النجاسة", "حسن المظهر فقط", "الاغتسال يوم الجمعة فقط"], correct: 0, explanation: "يدخل في الطهارة رفع الحدث وإزالة النجاسة بحسب أحكام الفقه." },
      { id: "f2", title: "مكانة الصلاة", duration: "10 دقائق", objective: "التعرف إلى منزلة الصلاة وأهمية المحافظة عليها.", body: ["الصلاة عبادة عظيمة وهي الركن الثاني من أركان الإسلام بعد الشهادتين.", "قال تعالى: «إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا» (النساء: 103).", "يتعلم المسلم صفة الصلاة وشروطها وأركانها من السنة وشروح الفقهاء، ويحرص على أدائها في وقتها."], source: { label: "القرآن الكريم – النساء 103", url: "https://quran.com/4/103" }, question: "ما الذي تؤكده آية النساء 103 بشأن الصلاة؟", answers: ["أن لها أوقاتًا محددة", "أنها بلا أوقات", "أنها نافلة فقط"], correct: 0, explanation: "نصت الآية على أن الصلاة كتاب موقوت." },
      { id: "f3", title: "حكمة الصيام", duration: "9 دقائق", objective: "معرفة الغاية الإيمانية من الصيام.", body: ["فرض الله الصيام لتحقيق التقوى وتربية النفس على الصبر وضبط الشهوات.", "قال تعالى: «كُتِبَ عَلَيْكُمُ الصِّيَامُ ... لَعَلَّكُمْ تَتَّقُونَ» (البقرة: 183).", "أحكام المفطرات والرخص وأحوال المرض والسفر لها تفصيل فقهي؛ لا تعتمد على ملخص عام في الحالات الخاصة، بل اسأل عالمًا موثوقًا."], source: { label: "القرآن الكريم – البقرة 183", url: "https://quran.com/2/183" }, question: "ما الغاية التي ذكرتها آية فرض الصيام؟", answers: ["التقوى", "الجوع لذاته", "ترك العمل"], correct: 0, explanation: "صرحت الآية بأن الصيام شُرع «لعلكم تتقون»." }
    ]
  },
  {
    id: "arabic",
    title: "مفاتيح اللغة العربية",
    subtitle: "لغة القرآن والفهم",
    level: "مبتدئ",
    icon: "ض",
    description: "أساسيات لغوية تساعد على قراءة النصوص وفهم المفردات والتراكيب، دون أن تحل محل كتب النحو والصرف المتخصصة.",
    link: { label: "ابدأ من مكتبة العلم", href: "/library" },
    lessons: [
      { id: "l1", title: "الجملة الاسمية والفعلية", duration: "8 دقائق", objective: "التمييز بين نوعي الجملة الأساسيين في العربية.", body: ["الجملة الاسمية تبدأ غالبًا باسم، وتتكون في أصلها من مبتدأ وخبر، مثل: العلمُ نافعٌ.", "الجملة الفعلية تبدأ بفعل، مثل: يتعلمُ الطالبُ العلمَ، وتتكون غالبًا من فعل وفاعل وقد تتعدى إلى مفعول به.", "هذا مدخل أولي؛ فهناك صور وتراكيب أوسع تدرس في أبواب النحو."], source: { label: "مقدمة تعليمية في النحو العربي", url: "https://www.alukah.net/literature_language/" }, question: "أي الجمل التالية جملة اسمية؟", answers: ["يقرأ الطالب", "العلم نافع", "اكتب الدرس"], correct: 1, explanation: "«العلم نافع» بدأت باسم، فهي جملة اسمية." },
      { id: "l2", title: "الفعل: ماضٍ ومضارع وأمر", duration: "8 دقائق", objective: "التعرف إلى أقسام الفعل من حيث الزمن والصيغة.", body: ["الفعل الماضي يدل في الأصل على حدث وقع، مثل: كتبَ.", "الفعل المضارع يدل في الأصل على حدث يقع أو يتجدد، مثل: يكتبُ، وفعل الأمر يطلب به حصول الفعل، مثل: اكتبْ.", "معرفة صيغة الفعل تساعد على فهم معنى الجملة وزمن الحدث."], source: { label: "بوابة اللغة العربية – الألوكة", url: "https://www.alukah.net/literature_language/" }, question: "ما نوع الفعل «اكتبْ»؟", answers: ["ماضٍ", "مضارع", "أمر"], correct: 2, explanation: "«اكتبْ» فعل أمر يطلب به حصول الكتابة." },
      { id: "l3", title: "المفردات من السياق", duration: "9 دقائق", objective: "استخدام سياق الكلام لفهم المفردات دون اقتطاعها.", body: ["قد تتعدد دلالات الكلمة الواحدة، ويعين السياق على تحديد المعنى المراد.", "عند قراءة آية أو حديث، انظر إلى الجملة وما قبلها وما بعدها، ثم راجع المعاجم وشروح العلماء.", "لا تجعل التخمين اللغوي وحده أساسًا لتفسير النصوص الشرعية؛ فالتفسير له أصوله ومصادره."], source: { label: "لسان العرب – المكتبة الشاملة", url: "https://shamela.ws/" }, question: "ما أفضل طريقة أولية لفهم كلمة تحتمل أكثر من معنى؟", answers: ["اقتطاعها من الجملة", "النظر في السياق ثم مراجعة المعجم", "اختيار المعنى الأسهل دائمًا"], correct: 1, explanation: "السياق والمعجم يساعدان على تعيين المعنى، مع مراعاة أصول تفسير النصوص." }
    ]
  }];

const STORAGE_KEY = "rk-academy-progress-v1";

export default function Academy() {
  const [activeCourse, setActiveCourse] = useState(courses[0].id);
  const [activeLesson, setActiveLesson] = useState(courses[0].lessons[0].id);
  const [completed, setCompleted] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      setCompleted(Array.isArray(saved.completed) ? saved.completed : []);
      setAnswers(saved.answers && typeof saved.answers === "object" ? saved.answers : {});
      setChecked(Array.isArray(saved.checked) ? saved.checked : []);
    } catch { /* ignore damaged local progress */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed, answers, checked }));
  }, [completed, answers, checked, loaded]);

  const course = courses.find((item) => item.id === activeCourse) || courses[0];
  const lesson = course.lessons.find((item) => item.id === activeLesson) || course.lessons[0];
  const totalLessons = courses.reduce((sum, item) => sum + item.lessons.length, 0);
  const doneCount = completed.length;
  const percent = Math.round((doneCount / totalLessons) * 100);
  const courseDone = course.lessons.filter((item) => completed.includes(item.id)).length;
  const lessonChecked = checked.includes(lesson.id);
  const selectedAnswer = answers[lesson.id];
  const isCorrect = selectedAnswer === lesson.correct;
  const nextLesson = useMemo(() => {
    const idx = course.lessons.findIndex((item) => item.id === lesson.id);
    return course.lessons[idx + 1] || courses.find((item) => item.id !== course.id)?.lessons[0];
  }, [course, lesson]);

  function chooseCourse(item: Course) {
    setActiveCourse(item.id);
    setActiveLesson(item.lessons[0].id);
  }
  function markComplete() {
    setCompleted((current) => current.includes(lesson.id) ? current : [...current, lesson.id]);
  }
  function checkAnswer() {
    if (selectedAnswer === undefined) return;
    setChecked((current) => current.includes(lesson.id) ? current : [...current, lesson.id]);
  }
  function resetProgress() {
    setCompleted([]);
    setAnswers({});
    setChecked([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <main className="academy" dir="rtl">
      <header className="academy-topbar">
        <a className="academy-brand" href="/"><span className="academy-mark">✦</span><span><b>رسالة خير</b><small>أكاديمية العلم النافع</small></span></a>
        <nav><a href="/library">المكتبة</a><a href="/journey">رحلتي</a><a href="/">الرئيسية</a></nav>
      </header>

      <section className="academy-hero">
        <div className="academy-hero-copy">
          <span className="academy-kicker">RESALAT KHAIR · LEARNING ACADEMY</span>
          <h1>العلم نورٌ، <em>والعمل أثر.</em></h1>
          <p>رحلة تعلم منظمة في القرآن والسنة والسيرة والعقيدة والأخلاق؛ اقرأ الدرس، راجع مصدره، اختبر فهمك، وتابع تقدمك.</p>
          <div className="academy-hero-actions"><a href="#learning-paths" className="academy-primary">ابدأ رحلتك العلمية <span>←</span></a><a href="/library" className="academy-secondary">تصفح المكتبة</a></div>
        </div>
        <div className="academy-seal"><span>✧</span><b>منارة</b><small>علم · فهم · عمل</small></div>
      </section>

      <section className="academy-progress" aria-label="تقدمك التعليمي">
        <div><span className="academy-label">رحلتك التعليمية</span><strong>{doneCount} <small>من {totalLessons} درسًا</small></strong></div>
        <div className="academy-progress-track"><span style={{ width: percent + "%" }} /></div>
        <div className="academy-progress-foot"><span>{percent}% مكتمل</span><button type="button" onClick={resetProgress}>إعادة ضبط التقدم</button></div>
      </section>

      <section id="learning-paths" className="academy-paths">
        <div className="academy-section-title"><div><span className="academy-kicker">LEARNING PATHS</span><h2>مسارات العلم</h2></div><p>اختر مسارًا، وتدرج في دروسه خطوةً خطوة.</p></div>
        <div className="academy-course-grid">
          {courses.map((item) => {
            const done = item.lessons.filter((entry) => completed.includes(entry.id)).length;
            return <button type="button" key={item.id} className={"academy-course" + (activeCourse === item.id ? " is-active" : "")} onClick={() => chooseCourse(item)}>
              <span className="academy-course-icon">{item.icon}</span><span className="academy-course-level">{item.level}</span><b>{item.title}</b><small>{item.subtitle}</small><span className="academy-course-desc">{item.description}</span><span className="academy-course-foot"><span>{done}/{item.lessons.length} دروس</span><span>افتح المسار ←</span></span>
            </button>;
          })}
        </div>
      </section>

      <section className="academy-study">
        <div className="academy-section-title"><div><span className="academy-kicker">YOUR CLASSROOM</span><h2>قاعة التعلم</h2></div><span className="academy-current">{course.title}</span></div>
        <div className="academy-classroom">
          <aside className="academy-syllabus">
            <div className="academy-syllabus-head"><b>محتويات المسار</b><span>{courseDone}/{course.lessons.length}</span></div>
            {course.lessons.map((item, index) => <button type="button" key={item.id} onClick={() => setActiveLesson(item.id)} className={"academy-lesson-link" + (lesson.id === item.id ? " is-current" : "")}>
              <span className="academy-lesson-number">{completed.includes(item.id) ? "✓" : String(index + 1).padStart(2, "0")}</span><span><b>{item.title}</b><small>{item.duration}</small></span>
            </button>)}
            <a className="academy-library-link" href={course.link.href}>{course.link.label} ↗</a>
          </aside>
          <article className="academy-lesson">
            <div className="academy-lesson-meta"><span>الدرس {course.lessons.findIndex((item) => item.id === lesson.id) + 1} من {course.lessons.length}</span><span>{lesson.duration}</span></div>
            <h3>{lesson.title}</h3>
            <p className="academy-objective"><b>هدف الدرس:</b> {lesson.objective}</p>
            <div className="academy-lesson-body">{lesson.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
            <a className="academy-source" href={lesson.source.url} target={lesson.source.url.startsWith("http") ? "_blank" : undefined} rel={lesson.source.url.startsWith("http") ? "noreferrer" : undefined}><span>المصدر والمراجعة</span><b>{lesson.source.label} ↗</b></a>
            <div className="academy-quiz">
              <span className="academy-kicker">QUICK REVIEW</span><h4>اختبر فهمك</h4><p>{lesson.question}</p>
              <div className="academy-answers">{lesson.answers.map((answer, index) => <button type="button" key={index} disabled={lessonChecked} className={"academy-answer" + (lessonChecked && index === lesson.correct ? " is-correct" : "") + (lessonChecked && selectedAnswer === index && !isCorrect ? " is-wrong" : "") + (selectedAnswer === index ? " is-selected" : "")} onClick={() => setAnswers((current) => ({ ...current, [lesson.id]: index }))}><span>{["أ","ب","ج","د"][index]}</span>{answer}</button>)}</div>
              {!lessonChecked ? <button type="button" className="academy-check" disabled={selectedAnswer === undefined} onClick={checkAnswer}>تحقق من الإجابة</button> : <div className={"academy-feedback " + (isCorrect ? "correct" : "wrong")}><b>{isCorrect ? "إجابة صحيحة، أحسنت!" : "ليست الإجابة الصحيحة"}</b><p>{lesson.explanation}</p></div>}
            </div>
            <div className="academy-lesson-actions"><button type="button" className="academy-complete" onClick={markComplete}>{completed.includes(lesson.id) ? "✓ تم إكمال الدرس" : "علّم الدرس كمكتمل"}</button>{nextLesson && <button type="button" className="academy-next" onClick={() => { const nextCourse = courses.find((item) => item.lessons.some((entry) => entry.id === nextLesson.id)); if (nextCourse && nextCourse.id !== course.id) setActiveCourse(nextCourse.id); setActiveLesson(nextLesson.id); }}>الدرس التالي ←</button>}</div>
          </article>
        </div>
      </section>

      <section className="academy-principles"><div><span className="academy-kicker">OUR STANDARD</span><h2>علمٌ موثوق، لا محتوى عابر</h2></div><div className="academy-principle-grid"><article><b>01 · التوثيق</b><p>إحالة إلى الآية أو الحديث أو المرجع، والتنبيه إلى المسائل التي تحتاج إلى مراجعة أهل الاختصاص.</p></article><article><b>02 · التدرج</b><p>مسارات تبدأ بالمفاهيم الأساسية، ثم تتوسع دون ادعاء الإحاطة بكل علم.</p></article><article><b>03 · التطبيق</b><p>أسئلة مراجعة وتطبيقات عملية تساعد على تحويل المعرفة إلى سلوك.</p></article></div></section>

      <footer className="academy-footer"><span>رسالة خير · منارة للعلم النافع</span><span>التقدم محفوظ محليًا على هذا الجهاز والمتصفح.</span></footer>
    </main>
  );
}
