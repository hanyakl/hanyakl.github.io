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
    return NextResponse.json({ error: "توليد الصور متوقف مؤقتًا. يمكنك استخدام الاستوديو لتوليد النصوص وتنزيل تصميم المنشور." }, { status: 503 });
  }

  if (payload.mode === "image") {
    // Use the already-configured Gemini key for both text and image generation.
    // This avoids a separate Cloudflare token/account dependency.
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "خدمة الصور غير مربوطة: مفتاح Gemini غير موجود في بيئة المعاينة." }, { status: 503 });
    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: JSON.stringify({
            contents: [{
              role: "user",
              parts: [{
                text: "أنشئ صورة فوتوغرافية واقعية عالية الجودة تصلح للنشر على وسائل التواصل. لا تكتب أي كلمات أو حروف داخل الصورة، ولا تضف علامة مائية أو شعارًا. أسلوب سينمائي راقٍ، إضاءة طبيعية، ألوان متوازنة، وتكوين واضح. وصف الصورة: " + prompt
              }]
            }],
            generationConfig: {
              responseModalities: ["TEXT", "IMAGE"],
              imageConfig: { aspectRatio: "4:5" }
            }
          }),
          signal: AbortSignal.timeout(55000)
        }
      );

      const raw = await response.text();
      let data: any = {};
      try { data = raw ? JSON.parse(raw) : {}; } catch { /* handled below */ }
      if (!response.ok) {
        const detail = data?.error?.message || "رفض مزود توليد الصور الطلب.";
        return NextResponse.json({ error: "تعذر إنشاء الصورة (" + response.status + "): " + String(detail).slice(0, 300) }, { status: 502 });
      }

      const parts = data?.candidates?.[0]?.content?.parts ?? [];
      const imagePart = parts.find((part: any) => part?.inlineData?.data || part?.inline_data?.data);
      const imageData = imagePart?.inlineData?.data || imagePart?.inline_data?.data;
      const mimeType = imagePart?.inlineData?.mimeType || imagePart?.inline_data?.mime_type || "image/png";
      if (typeof imageData !== "string" || !imageData.length) {
        const reason = data?.candidates?.[0]?.finishReason;
        const textPart = parts.find((part: any) => typeof part?.text === "string")?.text;
        return NextResponse.json({
          error: "لم تُرجع خدمة Gemini ملف صورة. " + (reason ? "سبب الإنهاء: " + reason + ". " : "") + (textPart ? String(textPart).slice(0, 180) : "جرّب وصفًا آخر.")
        }, { status: 502 });
      }

      return NextResponse.json({ image: "data:" + mimeType + ";base64," + imageData });
    } catch (error) {
      return NextResponse.json({ error: "تعذر الاتصال بخدمة إنشاء الصور: " + errorMessage(error, "انتهت مهلة الانتظار") }, { status: 502 });
    }
  }

  return NextResponse.json({ error: "نوع التوليد غير معروف. حدّث الصفحة وحاول مجددًا." }, { status: 400 });
}
