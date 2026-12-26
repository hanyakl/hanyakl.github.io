import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const images = [
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=88",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=88"
];

function jordanDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Amman", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== "Bearer " + secret) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const edition = request.nextUrl.searchParams.get("edition");
  if (edition !== "morning" && edition !== "evening") return NextResponse.json({ error: "Invalid edition" }, { status: 400 });

  const apiKey = process.env.GEMINI_API_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!apiKey || !url || !serviceKey) return NextResponse.json({ error: "Missing GEMINI_API_KEY, NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY" }, { status: 503 });

  const date = jordanDate();
  const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: existing, error: readError } = await supabase.from("daily_articles").select("id").eq("jordan_date", date).eq("edition", edition).limit(1);
  if (readError) return NextResponse.json({ error: "Daily articles table is not ready. Apply the new migration first.", details: readError.message }, { status: 503 });
  if (existing?.length) return NextResponse.json({ ok: true, edition, date, created: false, reason: "Already generated" });

  // Read the other edition so the two daily batches do not recycle the same subjects.
  const otherEdition = edition === "morning" ? "evening" : "morning";
  const { data: otherArticles, error: otherReadError } = await supabase
    .from("daily_articles")
    .select("category,title,body")
    .eq("jordan_date", date)
    .eq("edition", otherEdition)
    .order("position", { ascending: true });
  if (otherReadError) return NextResponse.json({ error: "Could not compare the other daily edition.", details: otherReadError.message }, { status: 503 });

  const avoidList = (otherArticles ?? []).map((article, index) =>
    `${index + 1}) العنوان: ${article.title} | التصنيف: ${article.category} | الفكرة: ${String(article.body ?? "").slice(0, 260)}`
  ).join("\\n");

  const editionGuidance = edition === "morning"
    ? "هوية الصباح: محتوى متنوع وعملي يفتح اليوم على الإيمان والعمل والحياة، لا تجعل الإصدار كله خواطر أو تأملات. اختر موضوعات قابلة للتطبيق مثل عبادة يومية أو خلق إسلامي، موقف إنساني أو أسري، قضية مجتمعية، ومعلومة نافعة أو عادة عملية."
    : "هوية المساء: مراجعة هادئة ومتنوعة تشمل الدين والسلوك الإنساني وشؤون المجتمع والحياة العملية، لا تجعل الإصدار كله فلسفيًا أو وجدانيًا. اختر زوايا مختلفة مثل فقه التعامل اليومي دون إصدار فتوى، صلة الرحم أو رعاية كبار السن، مسؤولية مجتمعية، وتجربة حياتية أو مهارة عملية.";

  const prompt = [
    "أنت محرر رئيسي لمنصة رسالة خير. اكتب أربعة مقالات عربية أصلية مستقلة تمامًا، لا أربع صيغ لفكرة واحدة.",
    editionGuidance,
    "شرط أساسي: يجب أن تختلف مقالات هذا الإصدار اختلافًا واضحًا عن الإصدار الآخر في موضوع كل مقال وزاوية المعالجة والعنوان والأمثلة والبناء. لا تعِد صياغة الفكرة نفسها بكلمات أخرى، ولا تستخدم عناوين عامة متشابهة مثل طمأنينة القلب أو أثر الكلمة الطيبة إلا إذا كان الموضوع مختلفًا جذريًا.",
    "هذه موضوعات الإصدار الآخر لهذا اليوم. اعتبرها قائمة ممنوع تكرارها أو الاقتراب من فكرتها، واختر أربعة موضوعات أخرى بعيدة عنها:",
    avoidList || "لا يوجد إصدار آخر محفوظ لهذا اليوم؛ اختر أربعة موضوعات متنوعة وغير متقاربة.",
    "تنويع إلزامي لا يقبل الاستثناء: المقال الأول ديني إيماني (عبادة، قيمة قرآنية أو خلق نبوي مع توثيق صحيح عند ذكر النص)، والثاني إنساني أو أسري (الوالدان، الأبناء، كبار السن، الجار، المريض أو المحتاج)، والثالث مجتمعي (التكافل، الأمانة العامة، العمل، التعليم، النظافة، احترام القانون أو مساعدة الناس)، والرابع حياتي عملي أو معرفي (إدارة الوقت، التعلم، الصحة العامة دون وصف علاجي، مهارة أو سلوك يومي). غيّر ترتيب هذه المجالات بين الصباح والمساء عند الإمكان، ولا تستبدلها بأربعة مقالات فلسفية.",
    "اكتب كل مقال من زاوية مختلفة: واحد إرشادي عملي، وآخر قصة أو موقف إنساني، وثالث يعالج ظاهرة أو مسؤولية مجتمعية، ورابع فائدة معرفية محددة. امنع تكرار التصنيف والرسالة والمثال والافتتاحية.",
    "لا تستخدم عبارات عامة مجردة مثل معنى الحياة وطمأنينة القلب وأثر الصمت والصبر وحدها كموضوعات. يجب أن يتضمن كل مقال قضية محددة أو موقفًا واقعيًا أو خطوة عملية يستطيع القارئ تطبيقها.",
    "كل مقال بين 90 و130 كلمة، بعنوان محدد وجذاب وتصنيف واضح ونص مكتمل، وليس منشورًا قصيرًا أو سؤال تفاعل.",
    "اكتب بلغة عربية فصيحة طبيعية قريبة من الناس، واجعل الأسلوب مناسبًا للمجال: ديني موثق بلا ادعاء فتوى، إنساني دافئ بلا مبالغة، مجتمعي واعٍ بلا تجريح أو تحريض، وعملي واضح بخطوات أو أمثلة. لا تحوّل جميع المجالات إلى خواطر فلسفية.",
    "لا تختلق آيات أو أحاديث ولا تنسب أقوالًا إلى أصحابها دون تحقق. لا تصدر فتاوى أو نصائح طبية أو مالية.",
    "استخدم تصنيفات صريحة ومتنوعة مثل: ديني، إنساني وأسري، مجتمعي، حياة وعمل، معرفة نافعة. لا تكرر التصنيف في مقالات الإصدار الواحد. أعد JSON فقط بالشكل: {\"articles\":[{\"category\":\"...\",\"title\":\"...\",\"body\":\"...\",\"imageIndex\":0}]} واجعل imageIndex عددًا صحيحًا من 0 إلى 7.",
    "الإصدار الحالي: " + (edition === "morning" ? "صباحي" : "مسائي")
  ].join(" ");

  let response: Response;
  try {
    response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.8, responseMimeType: "application/json" }
      }),
      signal: AbortSignal.timeout(45000)
    });
  } catch {
    return NextResponse.json({ error: "تعذر الاتصال بخدمة Gemini." }, { status: 502 });
  }
  if (!response.ok) return NextResponse.json({ error: "Gemini generation failed", details: (await response.text()).slice(0, 400) }, { status: 502 });

  const ai = await response.json();
  const raw = ai?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("") ?? "";
  let parsed: { articles?: Array<{ category?: string; title?: string; body?: string; imageIndex?: number }> };
  try {
    parsed = JSON.parse(raw.replace(/^\s*`{3}(?:json)?/i, "").replace(/`{3}\s*$/, "").trim());
  } catch {
    return NextResponse.json({ error: "AI returned invalid JSON" }, { status: 502 });
  }

  const articles = (parsed.articles ?? []).slice(0, 4);
  if (articles.length !== 4 || articles.some(article => typeof article.title !== "string" || typeof article.body !== "string" || article.title.trim().length < 5 || article.body.trim().split(/\s+/).length < 60)) {
    return NextResponse.json({ error: "لم يُرجع الذكاء الاصطناعي أربعة مقالات مكتملة. لم يتم حفظ الإصدار." }, { status: 502 });
  }

  const entries = articles.map((article, index) => {
    const imageIndex = Number.isInteger(article.imageIndex) ? Math.max(0, Math.min(images.length - 1, article.imageIndex as number)) : index;
    return {
      jordan_date: date, edition, position: index + 1,
      category: String(article.category ?? "تأملات الحياة").slice(0, 60),
      title: article.title!.trim().slice(0, 140),
      body: article.body!.trim().slice(0, 1800),
      image_url: images[imageIndex]
    };
  });

  const { error } = await supabase.from("daily_articles").insert(entries);
  if (error) return NextResponse.json({ error: "Could not save daily articles", details: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, edition, date, created: true, count: entries.length });
}
