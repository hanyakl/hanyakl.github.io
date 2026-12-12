import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "gemini-2.5-flash-image";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "مولّد الصور غير مفعّل: مفتاح Gemini غير مضبوط على الخادم." }, { status: 503 });
    }

    const body = await request.json();
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const aspectRatio = typeof body.aspectRatio === "string" ? body.aspectRatio : "1:1";
    if (!prompt || prompt.length < 4) {
      return NextResponse.json({ error: "اكتب وصفًا أوضح للصورة." }, { status: 400 });
    }
    if (prompt.length > 1800) {
      return NextResponse.json({ error: "الوصف طويل جدًا؛ اختصره إلى 1800 حرف." }, { status: 400 });
    }

    const allowedRatios = ["1:1", "9:16", "16:9", "4:5", "3:2"];
    const ratio = allowedRatios.includes(aspectRatio) ? aspectRatio : "1:1";
    const finalPrompt = [
      "Create one premium, photorealistic, cinematic social-media image.",
      "No text, no letters, no typography, no watermark, no logo, no signature.",
      "Elegant restrained composition, natural realistic lighting, refined details.",
      "Leave clean negative space suitable for an Arabic editorial overlay.",
      "Image description: " + prompt
    ].join("\n");

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
        generationConfig: {
          responseModalities: ["TEXT", "IMAGE"],
          imageConfig: { aspectRatio: ratio }
        }
      }),
      signal: AbortSignal.timeout(55000)
    });

    const result = await response.json();
    if (!response.ok) {
      const message = result?.error?.message || "تعذر الاتصال بمولّد الصور.";
      return NextResponse.json({ error: message }, { status: response.status === 429 ? 429 : 502 });
    }

    const parts = result?.candidates?.[0]?.content?.parts || [];
    const imagePart = parts.find((part: { inlineData?: { data?: string; mimeType?: string }; thought?: boolean }) =>
      part.inlineData?.data && !part.thought
    );
    if (!imagePart?.inlineData?.data) {
      return NextResponse.json({ error: "لم يُرجع المولّد صورة. جرّب وصفًا مختلفًا." }, { status: 502 });
    }

    const mimeType = imagePart.inlineData.mimeType || "image/png";
    if (!["image/png", "image/jpeg", "image/webp"].includes(mimeType)) {
      return NextResponse.json({ error: "صيغة الصورة الناتجة غير مدعومة." }, { status: 502 });
    }

    return NextResponse.json({ image: "data:" + mimeType + ";base64," + imagePart.inlineData.data });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "استغرق التوليد وقتًا أطول من المتوقع. حاول مرة أخرى."
      : "حدث خطأ أثناء توليد الصورة.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
