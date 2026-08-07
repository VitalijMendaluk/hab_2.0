// ============================================
// ПРАВИЛА ДОСТУПУ (два рівні)
//   trial — пароль «бронювання» (обмежений доступ)
//   full  — повний доступ (усе відкрито)
// Тут налаштовується, що видно на рівні trial.
// ============================================

export type Tier = "trial" | "full";

export const TRIAL_ACCESS = {
  // Скільки перших уроків блоку TikTok відкрито на бронюванні.
  tiktokLessonsOpen: 6,
  // Скільки перших уроків блоку реклами FB/IG відкрито (0 = весь блок закритий).
  adsLessonsOpen: 0,
  // Індекси відкритих бонусів (0-based). Зараз: Бонус 9 і Бонус 10.
  openBonusIndexes: [8, 9],
  // Чи відкриті додаткові матеріали.
  extraMaterialsOpen: false,
};

export function isTiktokLessonLocked(tier: Tier, index: number): boolean {
  if (tier === "full") return false;
  return index >= TRIAL_ACCESS.tiktokLessonsOpen;
}

export function isAdsLessonLocked(tier: Tier, index: number): boolean {
  if (tier === "full") return false;
  return index >= TRIAL_ACCESS.adsLessonsOpen;
}

export function isBonusLocked(tier: Tier, index: number): boolean {
  if (tier === "full") return false;
  return !TRIAL_ACCESS.openBonusIndexes.includes(index);
}

export function isExtraLocked(tier: Tier): boolean {
  if (tier === "full") return false;
  return !TRIAL_ACCESS.extraMaterialsOpen;
}
