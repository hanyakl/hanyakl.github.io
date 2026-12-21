import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

type RequestPayload = { mode?: string; prompt?: string };

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message.slice(0, 500) : fallback;
}

export async function POST(request: Request) {
  let payload: RequestPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "تعذر قراءة الطلب. حدّث الصفحة وحاول مجددًا." }, { status: 400 });
  }

  const prompt = typeof payload.prompt === "string" ? payload.prompt.trim() : "";
  if (!prompt) return NextResponse.json({ error: "اكتب وصف الفكرة أولًا." }, { status: 400 });
  if (prompt.length > 3000) return NextResponse.json({ error: "الوصف طويل جدًا؛ اختصره إلى 3000 حرف." }, { status: 400 });

  if (payload.mode === "text") {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "خدمة كتابة النص غير مربوطة: مفتاح Gemini غير موجود في بيئة المعاينة." }, { status: 503 });
    try {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "أنت محرر محتوى عربي لمنصة رسالة خير. اكتب عنوانًا ومنشورًا عربيًا أصيلًا ورصينًا. لا تختلق آيات أو أحاديث ولا تنسب أقوالًا بلا مصدر. أعد JSON صالحًا بمفتاحين title و body. الفكرة: " + prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: { title: { type: "STRING" }, body: { type: "STRING" } },
              required: ["title", "body"]
            }
          }
        }),
        signal: AbortSignal.timeout(45000)
      });
      const raw = await response.text();
      let data: any = {};
      try { data = raw ? JSON.parse(raw) : {}; } catch { /* handled below */ }
      if (!response.ok) {
        const detail = data?.error?.message || "رفض مزود الذكاء الاصطناعي الطلب.";
        return NextResponse.json({ error: "تعذر توليد النص (" + response.status + "): " + String(detail).slice(0, 260) }, { status: 502 });
      }
      const content = data?.candidates?.[0]?.content?.parts?.find((part: { text?: string }) => typeof part.text === "string")?.text;
      if (!content) {
        const reason = data?.candidates?.[0]?.finishReason;
        return NextResponse.json({ error: "لم يُرجع Gemini نصًا. " + (reason ? "سبب الإنهاء: " + reason : "جرّب وصفًا أقصر.") }, { status: 502 });
      }
      let parsed: any;
      try { parsed = JSON.parse(content.replace(/^`{3}(?:json)?\s*|\s*`{3}$/g, "")); }
      catch { return NextResponse.json({ error: "وصل رد غير مفهوم من خدمة كتابة النص. أعد المحاولة." }, { status: 502 }); }
      if (typeof parsed.title !== "string" || typeof parsed.body !== "string" || !parsed.title.trim() || !parsed.body.trim()) {
        return NextResponse.json({ error: "رد خدمة الكتابة ناقص؛ لم يتم تغيير المنشور." }, { status: 502 });
      }
      return NextResponse.json({ title: parsed.title.trim(), body: parsed.body.trim() });
    } catch (error) {
      return NextResponse.json({ error: "تعذر الاتصال بخدمة كتابة النص: " + errorMessage(error, "خطأ غير معروف") }, { status: 502 });
    }
  }

  if (payload.mode === "image") {
    return NextResponse.json({
      code: "IMAGE_GENERATION_PAUSED",
      error: "توليد الصور بالذكاء الاصطناعي متوقف حاليًا بسبب رصيد الخدمة. يمكنك تنزيل تصميم المنشور النصي من المعاينة دون تكلفة توليد صور."
    }, { status: 503 });
  }

  return NextResponse.json({ error: "نوع التوليد غير معروف. حدّث الصفحة وحاول مجددًا." }, { status: 400 });
}
