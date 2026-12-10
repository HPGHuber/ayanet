import { NextRequest, NextResponse } from "next/server";

type Message = { role: "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const provider = body.provider === "gemini" ? "gemini" : "openai";
  const messages = Array.isArray(body.messages) ? body.messages as Message[] : [];
  if (!messages.length || messages.length > 30 || messages.some((m) => !["user", "assistant"].includes(m.role) || typeof m.content !== "string")) {
    return NextResponse.json({ error: "Provide 1–30 valid chat messages." }, { status: 400 });
  }

  if (provider === "openai") {
    const key = process.env.OPENAI_API_KEY;
    if (!key) return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 503 });
    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages, temperature: 0.4 }),
      cache: "no-store",
    });
    const data = await upstream.json();
    if (!upstream.ok) return NextResponse.json({ error: data?.error?.message || "OpenAI request failed." }, { status: upstream.status });
    return NextResponse.json({ provider, model, content: data.choices?.[0]?.message?.content ?? "" });
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "GEMINI_API_KEY is not configured." }, { status: 503 });
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }]
  }));
  const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents, generationConfig: { temperature: 0.4 } }),
    cache: "no-store",
  });
  const data = await upstream.json();
  if (!upstream.ok) return NextResponse.json({ error: data?.error?.message || "Gemini request failed." }, { status: upstream.status });
  const content = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") ?? "";
  return NextResponse.json({ provider, model, content });
}
