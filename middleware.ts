import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Пароль береться зі змінної оточення SITE_PASSWORD (задається на Vercel).
// Якщо змінна не задана — використовується запасний пароль нижче.
const FALLBACK_PASSWORD = "tiktok2026";

// SHA-256 у форматі hex (працює на Edge через Web Crypto).
async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function middleware(req: NextRequest) {
  const password = process.env.SITE_PASSWORD || FALLBACK_PASSWORD;
  const expected = await sha256(password);
  const cookie = req.cookies.get("hub_auth")?.value;

  if (cookie === expected) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", req.url);
  return NextResponse.redirect(loginUrl);
}

// Захищаємо всі сторінки, окрім самого входу, API входу та статики.
export const config = {
  matcher: ["/((?!login|api/login|_next/static|_next/image|favicon.ico).*)"],
};
