import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Два паролі беруться зі змінних оточення (задаються на Vercel):
//   SITE_PASSWORD_FULL  — повний доступ (для тих, хто оплатив повністю)
//   SITE_PASSWORD_TRIAL — бронювання (обмежений доступ)
// SITE_PASSWORD (старий) підтримується як синонім повного пароля.
const FALLBACK_FULL = "tiktok2026";
const FALLBACK_HALF = "tiktok50";
const FALLBACK_TRIAL = "tiktoktrial";
const FALLBACK_LAUNCH = "zapusk2027";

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

// SHA-256 у форматі hex (працює на Edge через Web Crypto).
async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function middleware(req: NextRequest) {
  const [fullHash, halfHash, trialHash, launchHash] = await Promise.all([
    sha256(fullPassword()),
    sha256(halfPassword()),
    sha256(trialPassword()),
    sha256(launchPassword()),
  ]);
  const cookie = req.cookies.get("hub_auth")?.value;

  // Пускаємо, якщо cookie збігається з будь-яким із паролів.
  if (cookie && (cookie === fullHash || cookie === halfHash || cookie === trialHash || cookie === launchHash)) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", req.url);
  return NextResponse.redirect(loginUrl);
}

// Захищаємо всі сторінки, окрім входу, API входу та статики.
export const config = {
  matcher: ["/((?!login|api/login|api/logout|_next/static|_next/image|favicon.ico).*)"],
};
