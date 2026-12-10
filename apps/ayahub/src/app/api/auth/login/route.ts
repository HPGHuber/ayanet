import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const configured = process.env.AYAHUB_ACCESS_PASSWORD;
  const secret = process.env.AYAHUB_SESSION_SECRET;
  if (!configured || !secret) {
    return NextResponse.json({ error: "Private access is not configured yet. Add AYAHUB_ACCESS_PASSWORD and AYAHUB_SESSION_SECRET in Vercel." }, { status: 503 });
  }
  const body = await request.json().catch(() => ({}));
  const supplied = typeof body.password === "string" ? body.password : "";
  const a = Buffer.from(supplied);
  const b = Buffer.from(configured);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "That access phrase is not correct." }, { status: 401 });
  }
  const token = createHmac("sha256", secret).update("ayahub:" + configured).digest("hex");
  const response = NextResponse.json({ ok: true });
  response.cookies.set("ayahub_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
