import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

type RequestPayload = { mode?: string; prompt?: string };

export async function POST(request: Request) {
  let payload: RequestPayload;
  try { payload = await request.json(); }
  catch { return NextResponse.json({ error: "الطلب غير صالح." }, { status: 400 }); }

  const prompt = typeof payload.prompt === "string" ? payload.prompt.trim() : "";
  if (!prompt || prompt.length > 3000) {
    return NextResponse.json({ error: "اكتب وصفًا واضحًا لا يتجاوز 3000 حرف." }, { status: 400 });
  }

  if (payload.mode === "text") {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "مفتاح Gemini غير مضبوط في بيئة المعاينة." }, { status: 503 });
    try {
      const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "أنت محرر محتوى عربي لمنصة رسالة خير. اكتب محتوى أصيلًا رصينًا، ولا تختلق آيات أو أحاديث أو تنسب أقوالًا بلا مصدر. أعد JSON فقط بمفتاحين title و body. فكرة المحتوى: " + prompt }] }],
          generationConfig: { responseMimeType: "application/json", responseSchema: { type: "OBJECT", properties: { title: { type: "STRING" }, body: { type: "STRING" } }, required: ["title", "body"] } }
        }),
        signal: AbortSignal.timeout(45000)
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) return NextResponse.json({ error: data?.error?.message || "تعذر توليد النص." }, { status: response.status });
      const content = data?.candidates?.[0]?.content?.parts?.find((part: {text?:string}) => typeof part.text === "string")?.text;
      const parsed = JSON.parse(content || "{}");
      if (typeof parsed.title !== "string" || typeof parsed.body !== "string") throw new Error("invalid");
      return NextResponse.json({ title: parsed.title, body: parsed.body });
    } catch {
      return NextResponse.json({ error: "تعذر إكمال توليد النص من Gemini. حاول مرة أخرى." }, { status: 502 });
    }
  }

  if (payload.mode === "image") {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const token = process.env.CLOUDFLARE_API_TOKEN;
    if (!accountId || !token) return NextResponse.json({ error: "بيانات Cloudflare غير مضبوطة في بيئة المعاينة." }, { status: 503 });
    try {
      const response = await fetch(
        "https://api.cloudflare.com/client/v4/accounts/" + accountId + "/ai/run/@cf/black-forest-labs/flux-1-schnell",
        {
          method: "POST",
          headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: "Create a premium, photorealistic cinematic social media background image. No text, no letters, no watermark, no logo. Restrained elegant black and warm gold visual palette, realistic natural lighting, refined photographic detail, leave clean negative space for Arabic overlay. Brief: " + prompt }),
          signal: AbortSignal.timeout(55000)
        }
      );
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success === false) {
        const message = data?.errors?.[0]?.message;
        return NextResponse.json({ error: typeof message === "string" ? "رفضت خدمة Cloudflare الطلب: " + message.slice(0, 220) : "تعذر إنشاء الصورة عبر Cloudflare. تحقق من صلاحية رمز API وحصة Workers AI." }, { status: response.status || 502 });
      }
      const image = data?.result?.image;
      if (typeof image !== "string" || !image.length) return NextResponse.json({ error: "لم تُرجع خدمة Cloudflare ملف صورة صالحًا." }, { status: 502 });
      return NextResponse.json({ image: image.startsWith("data:") ? image : "data:image/png;base64," + image });
    } catch {
      return NextResponse.json({ error: "انقطع الاتصال بخدمة إنشاء الصور أو انتهت مهلة الانتظار." }, { status: 502 });
    }
  }

  return NextResponse.json({ error: "نوع التوليد غير مدعوم." }, { status: 400 });
}
