import { NextRequest, NextResponse } from "next/server";

async function sessionToken(secret: string, password: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("ayahub:" + password));
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/login" || path.startsWith("/api/auth/login") || path.startsWith("/_next/") || path === "/icon.svg" || path === "/manifest.webmanifest" || path === "/favicon.ico") {
    return NextResponse.next();
  }

  const password = process.env.AYAHUB_ACCESS_PASSWORD;
  const secret = process.env.AYAHUB_SESSION_SECRET;
  if (!password || !secret) {
    if (path.startsWith("/api/")) return NextResponse.json({ error: "AYAHUB access is not configured." }, { status: 503 });
    return NextResponse.redirect(new URL("/login?setup=1", request.url));
  }

  const expected = await sessionToken(secret, password);
  const supplied = request.cookies.get("ayahub_session")?.value ?? "";
  if (supplied.length !== expected.length) {
    if (path.startsWith("/api/")) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    return NextResponse.redirect(new URL("/login", request.url));
  }
  let mismatch = 0;
  for (let i = 0; i < expected.length; i++) mismatch |= expected.charCodeAt(i) ^ supplied.charCodeAt(i);
  if (mismatch !== 0) {
    if (path.startsWith("/api/")) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
