import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";

export const runtime = "nodejs";
export const maxDuration = 60;

type RequestPayload = { mode?: string; prompt?: string };

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message.slice(0, 500) : fallback;
}

const SYSTEM_PROMPT =
  "أنت محرر محتوى عربي لمنصة رسالة خير. اكتب عنوانًا ومنشورًا عربيًا أصيلًا ورصينًا. لا تختلق آيات أو أحاديث ولا تنسب أقوالًا بلا مصدر. أعد JSON صالحًا بمفتاحين title و body. الفكرة: ";

function requestBody(prompt: string) {
  return {
    contents: [{ role: "user", parts: [{ text: SYSTEM_PROMPT + prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: { title: { type: "STRING" }, body: { type: "STRING" } },
        required: ["title", "body"]
      }
    }
  };
}

async function callGemini(model: string, apiKey: string, prompt: string) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify(requestBody(prompt)),
      signal: AbortSignal.timeout(45000)
    }
  );

  const raw = await response.text();
  let data: any = {};
  try { data = raw ? JSON.parse(raw) : {}; } catch { /* handled below */ }

  if (!response.ok) {
    const detail = data?.error?.message || "رفض مزود الذكاء الاصطناعي الطلب.";
    return {
      ok: false as const,
      status: response.status,
      detail: String(detail).slice(0, 260)
    };
  }

  const content = data?.candidates?.[0]?.content?.parts?.find(
    (part: { text?: string }) => typeof part.text === "string"
  )?.text;

  if (!content) {
    const reason = data?.candidates?.[0]?.finishReason;
    return {
      ok: false as const,
      status: 502,
      detail: "لم يُرجع Gemini نصًا. " + (reason ? "سبب الإنهاء: " + reason : "جرّب وصفًا أقصر.")
    };
  }

  try {
    const parsed = JSON.parse(content.replace(/^`{3}(?:json)?\s*|\s*`{3}$/g, ""));
    if (typeof parsed.title !== "string" || typeof parsed.body !== "string" ||
        !parsed.title.trim() || !parsed.body.trim()) {
      return { ok: false as const, status: 502, detail: "رد خدمة الكتابة ناقص؛ لم يتم تغيير المنشور." };
    }
    return { ok: true as const, title: parsed.title.trim(), body: parsed.body.trim() };
  } catch {
    return { ok: false as const, status: 502, detail: "وصل رد غير مفهوم من خدمة كتابة النص. أعد المحاولة." };
  }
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
    if (!apiKey) {
      return NextResponse.json({ error: "خدمة كتابة النص غير مربوطة: مفتاح Gemini غير موجود في إعدادات تشغيل Cloudflare." }, { status: 503 });
    }

    try {
      // Use the lightweight model first; fall back once to the current general-purpose
      // model only when Google reports temporary capacity or rate limiting.
      let result = await callGemini("gemini-3.5-flash-lite", apiKey, prompt);
      if (!result.ok && (result.status === 429 || result.status === 503 || result.status === 500)) {
        result = await callGemini("gemini-4-hydrogen", apiKey, prompt);
      }

      if (!result.ok) {
        const message = result.status === 429 || result.status === 503
          ? "خدمة Gemini مشغولة حاليًا على النموذج الأساسي والاحتياطي. انتظر قليلًا ثم أعد المحاولة."
          : "تعذر توليد النص (" + result.status + "): " + result.detail;
        return NextResponse.json({ error: message }, { status: 502 });
      }

      return NextResponse.json({ title: result.title, body: result.body });
    } catch (error) {
      return NextResponse.json({
        error: "تعذر الاتصال بخدمة كتابة النص: " + errorMessage(error, "خطأ غير معروف")
      }, { status: 502 });
    }
  }

  if (payload.mode === "image") {
    if (prompt.length > 2048) {
      return NextResponse.json({ error: "وصف الصورة طويل جدًا؛ اختصره إلى 2048 حرفًا." }, { status: 400 });
    }

    if (process.env.STUDIO_IMAGE_GENERATION_ENABLED !== "true") {
      return NextResponse.json({
        code: "IMAGE_GENERATION_DISABLED",
        error: "ميزة الصور مجهزة تقنيًا لكنها متوقفة مؤقتًا حتى يتم التحقق من خطة الحساب وحد الاستخدام المجاني. لم يتم استدعاء نموذج أو استهلاك حصة."
      }, { status: 503 });
    }

    const ai = env?.AI;
    if (!ai || typeof ai.run !== "function") {
      return NextResponse.json({
        code: "IMAGE_GENERATION_UNAVAILABLE",
        error: "توليد الصور غير مهيأ في هذه البيئة بعد. استخدم نسخة المعاينة المحدّثة أو حاول لاحقًا."
      }, { status: 503 });
    }

    try {
      let imagePrompt = prompt;
      // FLUX follows English visual prompts more reliably. Translate Arabic descriptions
      // with Cloudflare's multilingual model before spending the image-generation quota.
      if (/[\u0600-\u06FF]/.test(prompt)) {
        const translation = await ai.run("@cf/meta/m2m100-1.2b", {
          text: prompt,
          source_lang: "ar",
          target_lang: "en"
        });
        const translatedText = translation && typeof translation === "object" && "translated_text" in translation
          ? (translation as { translated_text?: unknown }).translated_text
          : undefined;
        if (typeof translatedText !== "string" || !translatedText.trim()) {
          return NextResponse.json({
            code: "IMAGE_PROMPT_TRANSLATION_FAILED",
            error: "تعذر فهم الوصف العربي وتجهيزه للصورة. لم يتم توليد صورة؛ جرّب وصفًا أبسط أو اكتبه بالإنجليزية."
          }, { status: 502 });
        }
        imagePrompt = `Create an image that faithfully follows this user's requested scene. Depict the specified subject, setting, actions, and visual details; do not substitute a different scene or add unrelated prominent objects. User's description: ${translatedText.trim()}`;
      }

      const result = await ai.run("@cf/black-forest-labs/flux-1-schnell", {
        prompt: imagePrompt,
        steps: 4
      });
      const image = result && typeof result === "object" && "image" in result
        ? (result as { image?: unknown }).image
        : undefined;
      if (typeof image !== "string" || image.length > 12_000_000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(image)) {
        return NextResponse.json({
          error: "لم تُرجع خدمة الصور ملفًا صالحًا. لم يتم حفظ أي صورة؛ حاول مرة أخرى لاحقًا."
        }, { status: 502 });
      }
      return NextResponse.json({ image: `data:image/jpeg;charset=utf-8;base64,${image}` });
    } catch (error) {
      const detail = errorMessage(error, "").toLowerCase();
      if (/quota|limit|neuron|usage|exceed/.test(detail)) {
        return NextResponse.json({
          code: "FREE_DAILY_QUOTA_EXHAUSTED",
          error: "نفدت حصة توليد الصور المجانية لهذا اليوم. ستتمكن من المحاولة مجددًا بعد تجدد الحصة اليومية."
        }, { status: 429 });
      }
      return NextResponse.json({
        error: "تعذر توليد الصورة الآن من Cloudflare Workers AI. لم تُحتسب محاولة أخرى تلقائيًا؛ حاول لاحقًا."
      }, { status: 502 });
    }
  }

  return NextResponse.json({ error: "نوع التوليد غير معروف. حدّث الصفحة وحاول مجددًا." }, { status: 400 });
}
