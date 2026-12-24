"use client";

import { useEffect, useRef, useState } from "react";
import "./studio.css";

type GenerationMode = "text" | "image";

declare global {
  interface Window {
    AndroidDownloads?: { postMessage: (message: string) => void };
  }
}

export default function StudioClient() {
  const [title, setTitle] = useState("كلمة طيبة… وأثر يبقى");
  const [body, setBody] = useState("اجعل في يومك مساحة للقرآن، ووقتًا للذكر، وقلبًا يحسن الظن بالله. فالأثر الطيب قد يبدأ بكلمة صادقة.");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const signature = "هاني عقل | رسالة خير";
  const [status, setStatus] = useState("");
  const [statusKind, setStatusKind] = useState<"info" | "success" | "error">("info");
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState<GenerationMode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 1080;
    canvas.height = 1350;
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
    gradient.addColorStop(0, "#171510");
    gradient.addColorStop(0.55, "#090a09");
    gradient.addColorStop(1, "#211a10");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = "#b89555";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 996, 1266);
    ctx.strokeStyle = "rgba(184,149,85,.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(170, 250);
    ctx.lineTo(910, 250);
    ctx.stroke();
    ctx.fillStyle = "#c8a766";
    ctx.textAlign = "center";
    ctx.direction = "rtl";
    ctx.font = "bold 42px Arial";
    ctx.fillText("رِسَالَةُ خَيْر", 540, 190);
    ctx.fillStyle = "#f5eddd";
    ctx.textAlign = "right";
    ctx.font = "bold 64px Arial";
    const wrap = (text: string, maxWidth: number, font: string) => {
      ctx.font = font;
      const words = text.split(/\s+/);
      const lines: string[] = [];
      let line = "";
      for (const word of words) {
        const test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    };
    const titleLines = wrap(title, 790, "bold 64px Arial");
    let y = 440;
    for (const line of titleLines) {
      ctx.fillText(line, 930, y);
      y += 88;
    }
    ctx.fillStyle = "#d8cfbd";
    const bodyLines = wrap(body, 790, "42px Arial");
    ctx.font = "42px Arial";
    y += 70;
    for (const line of bodyLines) {
      ctx.fillText(line, 930, y);
      y += 70;
    }
    ctx.fillStyle = "#c8a766";
    ctx.textAlign = "left";
    ctx.font = "30px Arial";
    ctx.fillText(signature, 115, 1210);
    ctx.textAlign = "center";
    ctx.font = "24px Arial";
    ctx.fillText("مَعْرِفَةٌ · هِدَايَةٌ · أَثَرٌ طَيِّب", 540, 1270);
  }, [title, body, signature]);

  const generate = async (mode: GenerationMode) => {
    const cleanPrompt = prompt.trim();
    if (!cleanPrompt) {
      setStatus("اكتب وصف الفكرة في الخانة أولًا، ثم اختر نوع التوليد.");
      setStatusKind("error");
      return;
    }
    if (mode === "image" && cleanPrompt.length > 2048) {
      setStatus("وصف الصورة طويل؛ اختصره إلى 2048 حرفًا ثم أعد المحاولة.");
      setStatusKind("error");
      return;
    }
    if (busy) return;

    setBusy(mode);
    setStatus(mode === "image"
      ? /[\u0600-\u06FF]/.test(cleanPrompt)
        ? "جارٍ تجهيز الوصف العربي ثم توليد الصورة؛ قد يستغرق ذلك قليلًا…"
        : "جارٍ توليد الصورة؛ قد يستغرق ذلك قليلًا…"
      : "جارٍ كتابة المنشور…");
    setStatusKind("info");
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 65000);
      let response: Response;
      try {
        response = await fetch("/api/studio/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ mode, prompt: cleanPrompt }),
          cache: "no-store",
          signal: controller.signal
        });
      } finally {
        window.clearTimeout(timeout);
      }
      const raw = await response.text();
      let data: any = {};
      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error(`وصل رد غير مفهوم من الخادم (${response.status}). حدّث الصفحة وحاول مجددًا.`);
      }
      if (!response.ok) throw new Error(data.error || `تعذر التوليد. رمز الخطأ: ${response.status}`);

      if (mode === "text") {
        if (typeof data.title !== "string" || typeof data.body !== "string" || !data.title.trim() || !data.body.trim()) {
          throw new Error("لم يصل نص صالح من خدمة الكتابة.");
        }
        setTitle(data.title);
        setBody(data.body);
        setStatus("تم إنشاء النص بنجاح وإضافته إلى المحرر.");
        setStatusKind("success");
      } else {
        if (typeof data.image !== "string" || !data.image.startsWith("data:image/jpeg;charset=utf-8;base64,")) {
          throw new Error("لم تصل صورة صالحة من خدمة التوليد.");
        }
        setGeneratedImage(data.image);
        setStatus("تم توليد الصورة. يمكنك معاينتها وتنزيلها الآن.");
        setStatusKind("success");
      }
    } catch (error) {
      const message = error instanceof Error && error.name === "AbortError"
        ? "تأخر رد خدمة الذكاء الاصطناعي أكثر من دقيقة. لم تتم إعادة المحاولة تلقائيًا."
        : error instanceof Error ? error.message : "حدث خطأ غير متوقع.";
      setStatus(message);
      setStatusKind("error");
    } finally {
      setBusy(null);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n\n${body}\n\n${signature}`);
      setStatus("تم نسخ المنشور.");
      setStatusKind("success");
    } catch {
      setStatus("تعذر النسخ تلقائيًا؛ حدّد النص وانسخه.");
      setStatusKind("error");
    }
  };

  const saveImageFile = async (blob: Blob, filename: string) => {
    if (window.AndroidDownloads?.postMessage) {
      try {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onerror = () => reject(new Error("تعذر تجهيز ملف الصورة للحفظ."));
          reader.onload = () => {
            const value = typeof reader.result === "string" ? reader.result : "";
            const separator = value.indexOf(",");
            if (separator < 0) reject(new Error("تعذر قراءة بيانات الصورة."));
            else resolve(value.slice(separator + 1));
          };
          reader.readAsDataURL(blob);
        });
        window.AndroidDownloads.postMessage(JSON.stringify({
          action: "saveImage",
          filename,
          mimeType: blob.type.split(";")[0] || "image/png",
          base64
        }));
        setStatus("اختر مجلد التنزيلات في نافذة الحفظ التي فتحها التطبيق.");
        setStatusKind("info");
        return;
      } catch {
        // Fall back to the browser's download mechanism if the native bridge is unavailable.
      }
    }

    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.download = filename;
    anchor.href = objectUrl;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    setStatus("بدأ تنزيل الصورة. تحقق من مجلد التنزيلات.");
    setStatusKind("success");
  };

  const downloadCard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(result => result ? resolve(result) : reject(new Error("تعذر إنشاء ملف PNG.")), "image/png");
      });
      await saveImageFile(blob, "resalet-khair-post.png");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "تعذر تنزيل بطاقة PNG.");
      setStatusKind("error");
    }
  };

  const downloadGeneratedImage = async () => {
    if (!generatedImage) return;
    try {
      const response = await fetch(generatedImage);
      if (!response.ok) throw new Error("تعذر تجهيز الصورة المولّدة للتنزيل.");
      await saveImageFile(await response.blob(), "resalet-khair-ai-image.jpg");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "تعذر تنزيل الصورة المولّدة.");
      setStatusKind("error");
    }
  };

  const share = async () => {
    const text = `${title}\n\n${body}\n\n${signature}`;
    try {
      if (navigator.share) await navigator.share({ title, text });
      else {
        await navigator.clipboard.writeText(text);
        setStatus("المشاركة غير مدعومة هنا؛ تم نسخ النص.");
        setStatusKind("success");
        return;
      }
      setStatus("تم فتح نافذة المشاركة.");
      setStatusKind("success");
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        setStatus("لم تكتمل المشاركة.");
        setStatusKind("error");
      }
    }
  };

  return (
    <main className="studio-page" dir="rtl">
      <a className="studio-skip" href="#studio-editor">انتقل إلى أدوات التحرير</a>
      <header className="studio-top">
        <a href="/">← رسالة خير</a>
        <nav className="studio-nav" aria-label="التنقل داخل الاستوديو">
          <a href="#studio-editor">المحرر</a><a href="#studio-preview">المعاينة</a><a href="#studio-tools">أدوات النشر</a>
        </nav>
        <span>استوديو المحتوى</span>
      </header>
      <section className="studio-intro">
        <span>استوديو رسالة خير</span>
        <h1>اصنع منشورك… وشاركه</h1>
        <p>اكتب وصف فكرتك، ثم أنشئ نصًا أو صورة، وعاين النتيجة قبل تنزيلها أو مشاركتها.</p>
      </section>
      <section className="studio-layout">
        <div className="studio-editor" id="studio-editor">
          <label>فكرة المحتوى للذكاء الاصطناعي
            <textarea value={prompt} onChange={event => setPrompt(event.target.value)} rows={3} maxLength={3000} placeholder="مثال: منشور مؤثر عن بر الوالدين…" />
          </label>
          <p className="studio-status studio-status-info" role="note">
            لتطابق الصورة وصفك أكثر، اذكر العنصر الرئيسي والمكان والتفاصيل والأسلوب والإضاءة. يُترجم الوصف العربي إلى الإنجليزية قبل التوليد لتحسين فهم المشهد.
          </p>
          <div className="studio-actions" id="studio-tools">
            <button type="button" disabled={busy !== null} onClick={() => generate("text")}>
              {busy === "text" ? "جارٍ توليد النص…" : "توليد نص بالذكاء الاصطناعي"}
            </button>
            <button type="button" disabled={busy !== null} onClick={() => generate("image")}>
              {busy === "image" ? "جارٍ توليد الصورة…" : "توليد صورة بالذكاء الاصطناعي"}
            </button>
          </div>
          <p className={`studio-status studio-status-${statusKind}`} role="status" aria-live="polite">
            {status || "اكتب وصفك ثم اختر توليد النص أو الصورة."}
          </p>
          <label>عنوان المنشور<input value={title} onChange={event => setTitle(event.target.value)} maxLength={90} /></label>
          <label>نص المنشور<textarea value={body} onChange={event => setBody(event.target.value)} rows={7} maxLength={650} /></label>
          <p className="studio-signature-lock">التوقيع الثابت: هاني عقل | رسالة خير</p>
          <p className="studio-status studio-status-info" role="note">
            تستخدم الصور حصة Cloudflare Workers AI المجانية اليومية (حتى 10,000 Neurons للحساب، مشتركة مع استخداماته الأخرى). وفق الخطة المجانية، إذا نفدت الحصة تتوقف الطلبات حتى التجديد اليومي، ولا يعاد الطلب تلقائيًا.
          </p>
          <div className="studio-actions">
            <button type="button" onClick={downloadCard}>تنزيل بطاقة النص PNG</button>
            {generatedImage && <button type="button" onClick={downloadGeneratedImage}>تنزيل الصورة المولّدة JPG</button>}
            <button type="button" onClick={copy}>نسخ النص</button>
            <button type="button" onClick={share}>مشاركة النص</button>
          </div>
        </div>
        <div className="studio-preview" id="studio-preview">
          <h2>{generatedImage ? "معاينة الصورة المولّدة" : "معاينة بطاقة المنشور"}</h2>
          {generatedImage
            ? <img className="studio-generated-image" src={generatedImage} alt="الصورة التي أنشأها الذكاء الاصطناعي" />
            : <canvas ref={canvasRef} aria-label="معاينة بطاقة نص المنشور" />}
          <small>{generatedImage ? "صورة فوتوغرافية مولّدة بالذكاء الاصطناعي؛ النصوص الدقيقة أضفها في بطاقة المنشور النصية." : "تصميم أسود وذهبي للنص قابل للتنزيل والنشر."}</small>
        </div>
      </section>
      <footer className="studio-foot">رسالة خير · إعداد وإشراف هاني عقل</footer>
    </main>
  );
}
