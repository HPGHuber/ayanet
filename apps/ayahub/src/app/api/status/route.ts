import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    providers: {
      openai: Boolean(process.env.OPENAI_API_KEY),
      gemini: Boolean(process.env.GEMINI_API_KEY),
    },
    bridges: {
      antigravity: false,
      github: Boolean(process.env.GITHUB_TOKEN),
      vercel: Boolean(process.env.VERCEL_TOKEN),
    },
    note: "Only key presence is reported. Secret values are never returned."
  });
}
