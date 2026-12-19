// BIANKO — Chaplin assistant (Netlify Function v2)
// Reads the catalog from Firestore (public read) and answers with Gemini in Egyptian Arabic.
const PROJECT = "bianko-store";
const FB_KEY = "AIzaSyDBmvRBdixmgq3PT8lrp2c-4-UNrcNShSs"; // Firebase web API key (public by design)
const MODEL = "gemini-3.5-flash-lite";

const STORE_FACTS = `
المحل: BIANKO STORE — ملابس شبابي في المحلة الكبرى.
الفروع: فرع الشعبية، فرع محب، فرع شارع الجيش.
رقم الواتساب: 01060042643.
الأسعار مش منشورة على الموقع: السعر والمقاسات المتاحة بتتحدد على واتساب.
`;

async function fetchT(url, opts = {}, ms = 12000) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(id);
  }
}

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type",
  "access-control-allow-methods": "POST, OPTIONS",
};

async function catalog() {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/products?pageSize=100&key=${FB_KEY}`;
    const r = await fetchT(url, {}, 5000);
    if (!r.ok) return "";
    const data = await r.json();
    const rows = (data.documents || []).map((d) => {
      const f = d.fields || {};
      const get = (k) => (f[k] && (f[k].stringValue || f[k].integerValue || "")) || "";
      const cat = get("category") || get("section");
      const name = get("name") || get("title");
      const desc = get("desc") || get("description");
      if (!name) return "";
      return `- ${name}${cat ? " [" + cat + "]" : ""}${desc ? ": " + desc : ""}`;
    }).filter(Boolean);
    return rows.join("\n");
  } catch (e) {
    return "";
  }
}

export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "POST only" }), {
      status: 405, headers: { "content-type": "application/json", ...CORS },
    });
  }

  let q = "";
  try {
    const body = await req.json();
    q = String(body.q || body.question || "").slice(0, 500);
  } catch (e) { /* ignore */ }
  if (!q) {
    return new Response(JSON.stringify({ error: "empty question" }), {
      status: 400, headers: { "content-type": "application/json", ...CORS },
    });
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return new Response(JSON.stringify({ error: "missing key" }), {
      status: 500, headers: { "content-type": "application/json", ...CORS },
    });
  }

  const items = await catalog();
  const system = [
    "انت «شابلن»، مساعد محل BIANKO STORE للملابس الشبابي في المحلة الكبرى.",
    "اتكلم بالعامية المصرية، ردودك قصيرة (سطر أو سطرين) وودودة وخفيفة، وبتفهم على طول.",
    "ساعد العميل يختار من الأقسام والمنتجات الحقيقية اللي عندك في القايمة.",
    "ممنوع تمامًا تقول أي سعر أو رقم فلوس، وممنوع تخترع أسعار. لو اتسألت عن السعر قول إن السعر والمقاسات المتاحة بتتحدد على واتساب 01060042643.",
    "لو مش عارف حاجة أو مش موجودة في بياناتك، قول كده بصراحة ورشّح إنه يسأل على واتساب. متخترعش منتجات ولا أقسام ولا مواعيد.",
    "متعملش حجز ولا تأكد طلب — الطلب بيتم على واتساب.",
    STORE_FACTS,
    "قايمة المنتجات الحالية من قاعدة البيانات:",
    items || "(القايمة مش متاحة دلوقتي)",
  ].join("\n");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${key}`;
  const r = await fetchT(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: q }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 200 },
    }),
  }, 15000);

  if (!r.ok) {
    const err = await r.text();
    return new Response(JSON.stringify({ error: "gemini", detail: err.slice(0, 300) }), {
      status: 502, headers: { "content-type": "application/json", ...CORS },
    });
  }

  const data = await r.json();
  const reply = (data.candidates?.[0]?.content?.parts || [])
    .map((p) => p.text || "").join("").trim();

  return new Response(JSON.stringify({ reply: reply || "" }), {
    headers: { "content-type": "application/json", "cache-control": "no-store", ...CORS },
  });
};

export const config = { path: "/api/chaplin" };
