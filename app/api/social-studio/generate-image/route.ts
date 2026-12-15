import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "gemini-3.1-flash-image";
const GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        error: "مفتاح Gemini غير مضبوط في إعدادات Vercel Preview باسم GEMINI_API_KEY."
      }, { status: 503 });
    }

    const body = await request.json();
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    const aspectRatio = typeof body.aspectRatio === "string" ? body.aspectRatio : "1:1";

    if (prompt.length < 4) {
      return NextResponse.json({ error: "اكتب وصفًا أوضح للصورة." }, { status: 400 });
    }
    if (prompt.length > 1500) {
      return NextResponse.json({ error: "الوصف طويل جدًا؛ اختصره إلى 1500 حرف." }, { status: 400 });
    }

    const supportedRatios = new Set(["1:1", "9:16", "16:9", "4:5", "3:2"]);
    const ratio = supportedRatios.has(aspectRatio) ? aspectRatio : "1:1";
    const finalPrompt = [
      "Create exactly one premium, photorealistic, cinematic social-media background image.",
      "Aspect ratio: " + ratio + ".",
      "Do not include text, letters, typography, watermark, logo, or signature.",
      "Use elegant restrained composition, realistic natural lighting, refined photographic detail.",
      "Leave clean negative space suitable for an Arabic editorial overlay.",
      "Image description: " + prompt
    ].join(" ");

    const response = await fetch(
      GEMINI_ENDPOINT + "/" + MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
          generationConfig: {
            responseModalities: ["IMAGE"],
            imageConfig: {
              aspectRatio: ratio,
              imageSize: "1K"
            }
          }
        }),
        signal: AbortSignal.timeout(55000)
      }
    );

    const result = await response.json().catch(() => null);
    if (!response.ok) {
      const providerMessage = result?.error?.message;
      const status = response.status === 429 ? 429
        : response.status === 403 || response.status === 401 ? 403
        : response.status === 400 ? 400 : 502;
      const safeMessage = response.status === 429
        ? "حصة Gemini المجانية لتوليد الصور غير متاحة لهذا المشروع حاليًا. فعّل الفوترة في Google AI Studio أو استخدم مشروعًا لديه حصة مدفوعة، ثم أعد المحاولة."
        : response.status === 403 || response.status === 401
          ? "Gemini رفض مفتاح API أو صلاحياته. راجع مفتاح GEMINI_API_KEY وإعدادات Gemini API."
          : typeof providerMessage === "string"
            ? providerMessage.slice(0, 300)
            : "تعذر الاتصال بخدمة Gemini لتوليد الصور.";
      return NextResponse.json({ error: safeMessage }, { status });
    }

    const parts = result?.candidates?.[0]?.content?.parts;
    const imagePart = Array.isArray(parts)
      ? parts.find((part: { inlineData?: { data?: string; mimeType?: string } }) =>
          typeof part?.inlineData?.data === "string" && part.inlineData.data.length > 0)
      : undefined;

    const imageData = imagePart?.inlineData?.data;
    const mimeType = imagePart?.inlineData?.mimeType || "image/png";
    if (typeof imageData !== "string" || !imageData.length || !mimeType.startsWith("image/")) {
      const finishReason = result?.candidates?.[0]?.finishReason;
      return NextResponse.json({
        error: finishReason
          ? "لم تُرجع Gemini صورة قابلة للاستخدام (سبب الإنهاء: " + String(finishReason) + ")."
          : "لم تُرجع Gemini ملف صورة صالحًا. حاول مرة أخرى."
      }, { status: 502 });
    }

    return NextResponse.json({ image: "data:" + mimeType + ";base64," + imageData });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "استغرق إنشاء الصورة وقتًا أطول من المتوقع. حاول مرة أخرى."
      : "حدث خطأ أثناء الاتصال بخدمة Gemini.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
