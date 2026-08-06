import { NextResponse } from "next/server";
import crypto from "crypto";

const FALLBACK_PASSWORD = "tiktok2026";
const SEVEN_DAYS = 60 * 60 * 24 * 7; // у секундах

export async function POST(req: Request) {
  let password = "";
  try {
    const body = await req.json();
    password = typeof body?.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const expected = process.env.SITE_PASSWORD || FALLBACK_PASSWORD;

  if (password !== expected) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const hash = crypto.createHash("sha256").update(expected).digest("hex");

  const res = NextResponse.json({ ok: true });
  res.cookies.set("hub_auth", hash, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SEVEN_DAYS,
    path: "/",
  });
  return res;
}
