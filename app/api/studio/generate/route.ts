import { NextResponse } from "next/server";
import { env } from "cloudflare:workers";

export const runtime = "nodejs";
export const maxDuration = 60;

type RequestPayload = { mode?: string; prompt?: string };
type WorkerBindings = { GEMINI_API_KEY?: string; STUDIO_IMAGE_GENERATION_ENABLED?: string; AI?: { run?: (model: string, input: Record<string, unknown>) => Promise<unknown> } };

function bindings() { return env as unknown as WorkerBindings; }
function setting(name: "GEMINI_API_KEY" | "STUDIO_IMAGE_GENERATION_ENABLED") {
  const workerValue = bindings()[name];
  return typeof workerValue === "string" && workerValue.trim() ? workerValue.trim() : process.env[name];
}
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
    return { ok: false as const, status: response.status, detail: String(data?.error?.message || "رفض مزود الذكاء الاصطناعي الطلب.").slice(0, 260) };
  }
  const content = data?.candidates?.[0]?.content?.parts?.find((part: { text?: string }) => typeof part.text === "string")?.text;
  if (!content) return { ok: false as const, status: 502, detail: "لم يُرجع Gemini نصًا صالحًا." };
  try {
    const parsed = JSON.parse(content.replace(/^`{3}(?:json)?\s*|\s*`{3}$/g, ""));
    if (typeof parsed.title !== "string" || typeof parsed.body !== "string" || !parsed.title.trim() || !parsed.body.trim()) {
      return { ok: false as const, status: 502, detail: "رد خدمة الكتابة ناقص." };
    }
    return { ok: true as const, title: parsed.title.trim(), body: parsed.body.trim() };
  } catch {
    return { ok: false as const, status: 502, detail: "وصل رد غير مفهوم من خدمة كتابة النص." };
  }
}

export async function POST(request: Request) {
  let payload: RequestPayload;
  try { payload = await request.json(); }
  catch { return NextResponse.json({ error: "تعذر قراءة الطلب. حدّث الصفحة وحاول مجددًا." }, { status: 400 }); }

  const prompt = typeof payload.prompt === "string" ? payload.prompt.trim() : "";
  if (!prompt) return NextResponse.json({ error: "اكتب وصف الفكرة أولًا." }, { status: 400 });
  if (prompt.length > 3000) return NextResponse.json({ error: "الوصف طويل جدًا؛ اختصره إلى 3000 حرف." }, { status: 400 });

  if (payload.mode === "text") {
    const apiKey = setting("GEMINI_API_KEY");
    if (!apiKey) return NextResponse.json({ error: "مفتاح Gemini غير مربوط ببيئة تشغيل الموقع. أضف GEMINI_API_KEY إلى إعدادات Cloudflare Workers ثم أعد النشر." }, { status: 503 });
    try {
      const result = await callGemini("gemini-3.5-flash-lite", apiKey, prompt);
      if (!result.ok) {
        const message = result.status === 429 ? "تجاوزت خدمة Gemini حد الطلبات مؤقتًا. انتظر قليلًا ثم أعد المحاولة." :
          "تعذر توليد النص (" + result.status + "): " + result.detail;
        return NextResponse.json({ error: message }, { status: 502 });
      }
      return NextResponse.json({ title: result.title, body: result.body });
    } catch (error) {
      return NextResponse.json({ error: "تعذر الاتصال بخدمة كتابة النص: " + errorMessage(error, "خطأ غير معروف") }, { status: 502 });
    }
  }

  if (payload.mode === "image") {
    if (prompt.length > 2048) return NextResponse.json({ error: "وصف الصورة طويل جدًا؛ اختصره إلى 2048 حرفًا." }, { status: 400 });
    if (setting("STUDIO_IMAGE_GENERATION_ENABLED") !== "true") {
      return NextResponse.json({ code: "IMAGE_GENERATION_DISABLED", error: "توليد الصور متوقف من إعدادات الموقع. فعّل STUDIO_IMAGE_GENERATION_ENABLED=true في Cloudflare Workers إذا كانت خدمة الصور متاحة لحسابك." }, { status: 503 });
    }
    const ai = bindings().AI;
    if (!ai || typeof ai.run !== "function") {
      return NextResponse.json({ code: "IMAGE_GENERATION_UNAVAILABLE", error: "ربط Cloudflare Workers AI غير موجود في بيئة النشر. اربط AI binding باسم AI ثم أعد النشر." }, { status: 503 });
    }
    try {
      let imagePrompt = prompt;
      if (/[\u0600-\u06FF]/.test(prompt)) {
        const translation = await ai.run("@cf/meta/m2m100-1.2b", { text: prompt, source_lang: "ar", target_lang: "en" }) as { translated_text?: unknown };
        if (typeof translation?.translated_text !== "string" || !translation.translated_text.trim()) {
          return NextResponse.json({ code: "IMAGE_PROMPT_TRANSLATION_FAILED", error: "تعذر تجهيز الوصف العربي للصورة. جرّب وصفًا أبسط أو اكتبه بالإنجليزية." }, { status: 502 });
        }
        imagePrompt = "Create an image faithfully following this scene. User description: " + translation.translated_text.trim();
      }
      const result = await ai.run("@cf/black-forest-labs/flux-1-schnell", { prompt: imagePrompt, steps: 4 }) as { image?: unknown };
      const image = result?.image;
      if (typeof image !== "string" || image.length > 12_000_000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(image)) {
        return NextResponse.json({ error: "لم تُرجع خدمة الصور ملفًا صالحًا." }, { status: 502 });
      }
      return NextResponse.json({ image: `data:image/jpeg;charset=utf-8;base64,${image}` });
    } catch (error) {
      const detail = errorMessage(error, "").toLowerCase();
      if (/quota|limit|neuron|usage|exceed/.test(detail)) {
        return NextResponse.json({ code: "FREE_DAILY_QUOTA_EXHAUSTED", error: "نفدت حصة توليد الصور المجانية لهذا اليوم. حاول بعد تجدد الحصة." }, { status: 429 });
      }
      return NextResponse.json({ error: "تعذر توليد الصورة من Cloudflare Workers AI: " + errorMessage(error, "خطأ غير معروف") }, { status: 502 });
    }
  }
  return NextResponse.json({ error: "نوع التوليد غير معروف. حدّث الصفحة وحاول مجددًا." }, { status: 400 });
}
