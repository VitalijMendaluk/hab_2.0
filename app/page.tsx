import { cookies } from "next/headers";
import crypto from "crypto";
import HubClient from "@/components/HubClient";
import type { Tier } from "@/config/access";

// Читаємо рівень доступу з cookie на кожен запит.
export const dynamic = "force-dynamic";

const FALLBACK_FULL = "tiktok2026";
const FALLBACK_HALF = "tiktok50";
const FALLBACK_TRIAL = "tiktoktrial";
const FALLBACK_LAUNCH = "zapusk2027";

function sha256(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

// Визначаємо рівень доступу з httpOnly-cookie hub_auth (не можна підробити з браузера).
function getTier(): Tier {
  const cookie = cookies().get("hub_auth")?.value;
  const full = process.env.SITE_PASSWORD_FULL || process.env.SITE_PASSWORD || FALLBACK_FULL;
  const half = process.env.SITE_PASSWORD_HALF || FALLBACK_HALF;
  const trial = process.env.SITE_PASSWORD_TRIAL || FALLBACK_TRIAL;
  const launch = process.env.SITE_PASSWORD_LAUNCH || FALLBACK_LAUNCH;
  if (cookie && cookie === sha256(launch)) return "launch";
  if (cookie && cookie === sha256(full)) return "full";
  if (cookie && cookie === sha256(half)) return "half";
  if (cookie && cookie === sha256(trial)) return "trial";
  // middleware уже гарантує, що людина залогінена; за замовчуванням — обмежений доступ.
  return "trial";
}

export default function Page() {
  const tier = getTier();
  return <HubClient tier={tier} />;
}
