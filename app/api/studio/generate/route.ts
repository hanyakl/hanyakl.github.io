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
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const token = process.env.CLOUDFLARE_API_TOKEN;
    if (!accountId || !token) return NextResponse.json({ error: "خدمة الصور غير مربوطة في إعدادات المعاينة." }, { status: 503 });
    try {
      const response = await fetch(
        "https://api.cloudflare.com/client/v4/accounts/" + accountId + "/ai/run/@cf/black-forest-labs/flux-1-schnell",
        {
          method: "POST",
          headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: "Premium photorealistic cinematic social media image, elegant restrained black and warm gold palette, realistic lighting, refined photographic detail, no text, no letters, no watermark, no logo. Subject and scene: " + prompt
          }),
          signal: AbortSignal.timeout(55000)
        }
      );

      const contentType = response.headers.get("content-type") || "";
      if (!response.ok) {
        const raw = await response.text();
        let detail = raw;
        try {
          const parsed = JSON.parse(raw);
          detail = parsed?.errors?.[0]?.message || parsed?.error?.message || raw;
        } catch { /* keep raw response */ }
        return NextResponse.json({ error: "تعذر إنشاء الصورة (" + response.status + "): " + String(detail).slice(0, 280) }, { status: 502 });
      }

      if (contentType.startsWith("image/")) {
        const bytes = Buffer.from(await response.arrayBuffer());
        if (!bytes.length) return NextResponse.json({ error: "خدمة الصور أعادت ملفًا فارغًا." }, { status: 502 });
        return NextResponse.json({ image: "data:" + contentType + ";base64," + bytes.toString("base64") });
      }

      const raw = await response.text();
      let data: any;
      try { data = JSON.parse(raw); }
      catch { return NextResponse.json({ error: "وصل رد غير صالح من خدمة الصور." }, { status: 502 }); }

      if (data?.success === false) {
        const detail = data?.errors?.map((item: { message?: string }) => item.message).filter(Boolean).join("؛ ");
        return NextResponse.json({ error: "خدمة الصور رفضت الطلب: " + (detail || "تحقق من صلاحية Workers AI وحصة الاستخدام.").slice(0, 260) }, { status: 502 });
      }

      const image = data?.result?.image || data?.result?.data?.[0] || data?.image;
      if (typeof image !== "string" || !image.length) {
        return NextResponse.json({ error: "تم الاتصال بخدمة الصور لكنها لم تُرجع صورة. تحقق من صلاحية Workers AI في Cloudflare." }, { status: 502 });
      }
      return NextResponse.json({ image: image.startsWith("data:") ? image : "data:image/png;base64," + image });
    } catch (error) {
      return NextResponse.json({ error: "انقطع الاتصال بخدمة الصور: " + errorMessage(error, "انتهت مهلة الانتظار") }, { status: 502 });
    }
  }

  return NextResponse.json({ error: "نوع التوليد غير معروف. حدّث الصفحة وحاول مجددًا." }, { status: 400 });
}
