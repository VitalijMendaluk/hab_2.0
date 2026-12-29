import { NextResponse } from "next/server";
import crypto from "crypto";

const FALLBACK_FULL = "tiktok2026";
const FALLBACK_HALF = "tiktok50";
const FALLBACK_TRIAL = "tiktoktrial";
const FALLBACK_LAUNCH = "zapusk2027";
const SEVEN_DAYS = 60 * 60 * 24 * 7; // у секундах

function fullPassword(): string {
  return process.env.SITE_PASSWORD_FULL || process.env.SITE_PASSWORD || FALLBACK_FULL;
}
function halfPassword(): string {
  return process.env.SITE_PASSWORD_HALF || FALLBACK_HALF;
}
function trialPassword(): string {
  return process.env.SITE_PASSWORD_TRIAL || FALLBACK_TRIAL;
}
function launchPassword(): string {
  return process.env.SITE_PASSWORD_LAUNCH || FALLBACK_LAUNCH;
}

export async function POST(req: Request) {
  let password = "";
  try {
    const body = await req.json();
    password = typeof body?.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const full = fullPassword();
  const half = halfPassword();
  const trial = trialPassword();
  const launch = launchPassword();

  let tier: "full" | "half" | "trial" | "launch" | null = null;
  let matched = "";
  if (password === launch) {
    tier = "launch";
    matched = launch;
  } else if (password === full) {
    tier = "full";
    matched = full;
  } else if (password === half) {
    tier = "half";
    matched = half;
  } else if (password === trial) {
    tier = "trial";
    matched = trial;
  }

  if (!tier) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const hash = crypto.createHash("sha256").update(matched).digest("hex");

  const res = NextResponse.json({ ok: true, tier });
  res.cookies.set("hub_auth", hash, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SEVEN_DAYS,
    path: "/",
  });
  return res;
}
