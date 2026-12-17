import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "خدمة الذكاء الاصطناعي غير مفعّلة بعد. أضف OPENAI_API_KEY في إعدادات Vercel لفرع الاختبار." },
      { status: 503 }
    );
  }

  let payload: { mode?: string; prompt?: string; title?: string };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "الطلب غير صالح." }, { status: 400 });
  }

  const prompt = typeof payload.prompt === "string" ? payload.prompt.trim() : "";
  if (!prompt || prompt.length > 3000) {
    return NextResponse.json({ error: "اكتب وصفًا واضحًا لا يتجاوز 3000 حرف." }, { status: 400 });
  }

  if (payload.mode === "text") {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        temperature: 0.8,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "أنت محرر محتوى عربي لمنصة رسالة خير. اكتب محتوى أصيلًا رصينًا، وتجنب اختلاق آيات أو أحاديث أو نسب أقوال دينية بلا مصدر. أعد JSON فقط بمفتاحين title و body." },
          { role: "user", content: prompt }
        ]
      })
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.error?.message || "تعذر توليد النص." }, { status: response.status });
    const content = data.choices?.[0]?.message?.content;
    try {
      const result = JSON.parse(content);
      if (typeof result.title !== "string" || typeof result.body !== "string") throw new Error("invalid");
      return NextResponse.json({ title: result.title, body: result.body });
    } catch {
      return NextResponse.json({ error: "وصل رد غير مكتمل من خدمة التوليد." }, { status: 502 });
    }
  }

  if (payload.mode === "image") {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gpt-image-1", prompt: `Create a refined, photorealistic social media background image for an Arabic Islamic inspiration page. No text, no letters, no logos. Elegant cinematic natural lighting, restrained black and warm gold palette. Brief: ${prompt}`, size: "1024x1536", quality: "medium" })
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.error?.message || "تعذر توليد الصورة." }, { status: response.status });
    const image = data.data?.[0]?.b64_json;
    if (!image) return NextResponse.json({ error: "لم تصل صورة من خدمة التوليد." }, { status: 502 });
    return NextResponse.json({ image: `data:image/png;base64,${image}` });
  }

  return NextResponse.json({ error: "نوع التوليد غير مدعوم." }, { status: 400 });
}
