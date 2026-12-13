import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL = "@cf/black-forest-labs/flux-1-schnell";
const CLOUDFLARE_ENDPOINT = "https://api.cloudflare.com/client/v4/accounts";

export async function POST(request: Request) {
  try {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;
    if (!accountId || !apiToken) {
      return NextResponse.json({
        error: "مولّد الصور الجديد يحتاج إعداد CLOUDFLARE_ACCOUNT_ID وCLOUDFLARE_API_TOKEN في Vercel Preview."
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

    const ratioGuidance: Record<string, string> = {
      "1:1": "square 1:1 composition",
      "9:16": "vertical portrait 9:16 composition, subject centered with generous space above and below",
      "16:9": "wide landscape 16:9 composition",
      "4:5": "portrait 4:5 composition",
      "3:2": "landscape 3:2 composition"
    };
    const ratio = ratioGuidance[aspectRatio] || ratioGuidance["1:1"];
    const finalPrompt = [
      "Create one premium, photorealistic, cinematic social-media image.",
      "Composition: " + ratio + ".",
      "No text, no letters, no typography, no watermark, no logo, no signature.",
      "Elegant restrained composition, realistic natural lighting, refined photographic detail.",
      "Leave clean negative space suitable for an Arabic editorial overlay.",
      "Image description: " + prompt
    ].join(" ").slice(0, 2048);

    const response = await fetch(
      CLOUDFLARE_ENDPOINT + "/" + encodeURIComponent(accountId) + "/ai/run/" + MODEL,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + apiToken
        },
        body: JSON.stringify({ prompt: finalPrompt, steps: 4 }),
        signal: AbortSignal.timeout(55000)
      }
    );

    const result = await response.json();
    if (!response.ok || result?.success === false) {
      const providerMessage = result?.errors?.map((item: { message?: string }) => item.message).filter(Boolean).join("؛ ");
      const message = providerMessage || result?.error?.message || "تعذر الاتصال بخدمة توليد الصور.";
      const status = response.status === 429 ? 429 : response.status === 403 ? 403 : 502;
      return NextResponse.json({ error: message }, { status });
    }

    // Cloudflare REST returns the generated image as result (base64 string).
    // Some Workers bindings expose the same payload as result.image.
    const imageData = typeof result?.result === "string"
      ? result.result
      : result?.result?.image;
    if (typeof imageData !== "string" || !imageData.length) {
      return NextResponse.json({ error: "استجابة خدمة الصور لا تحتوي على صورة قابلة للعرض." }, { status: 502 });
    }

    // FLUX.1 schnell REST response is a base64-encoded PNG.
    return NextResponse.json({ image: "data:image/png;base64," + imageData });
  } catch (error) {
    const message = error instanceof Error && error.name === "TimeoutError"
      ? "استغرق التوليد وقتًا أطول من المتوقع. حاول مرة أخرى."
      : "حدث خطأ أثناء الاتصال بخدمة توليد الصور.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}