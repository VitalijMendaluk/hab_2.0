// ============================================
// ПРАВИЛА ДОСТУПУ (три рівні)
//   trial — пароль «бронювання» (обмежений доступ)
//   half  — пароль «50% оплати» (половина контенту)
//   full  — повний доступ (усе відкрито)
// Тут налаштовується, що видно на кожному рівні.
// Рівні вкладені: trial ⊂ half ⊂ full.
// ============================================

export type Tier = "trial" | "half" | "full";

interface AccessRule {
  // Скільки перших уроків блоку TikTok (усього 24) відкрито.
  tiktokLessonsOpen: number;
  // Скільки перших уроків блоку реклами FB/IG (усього 15) відкрито.
  adsLessonsOpen: number;
  // Індекси відкритих бонусів (0-based). Бонус 1 = 0 ... Бонус 10 = 9.
  openBonusIndexes: number[];
  // Чи відкриті додаткові матеріали (Google Диск).
  extraMaterialsOpen: boolean;
}

const ACCESS: Record<Tier, AccessRule> = {
  // Бронювання: перші 6 уроків TikTok + бонуси 9,10.
  trial: {
    tiktokLessonsOpen: 6,
    adsLessonsOpen: 0,
    openBonusIndexes: [8, 9],
    extraMaterialsOpen: false,
  },
  // 50% оплати: половина TikTok (12), половина реклами (8),
  // бонуси 1–4 + 9,10 (Скрипт продажів закритий — у парі з закритими уроками продажів).
  half: {
    tiktokLessonsOpen: 12,
    adsLessonsOpen: 8,
    openBonusIndexes: [0, 1, 2, 3, 8, 9],
    extraMaterialsOpen: false,
  },
  // Повний доступ: усе (параметри нижче ігноруються, бо full відкриває все).
  full: {
    tiktokLessonsOpen: Infinity,
    adsLessonsOpen: Infinity,
    openBonusIndexes: [],
    extraMaterialsOpen: true,
  },
};

export function isTiktokLessonLocked(tier: Tier, index: number): boolean {
  if (tier === "full") return false;
  return index >= ACCESS[tier].tiktokLessonsOpen;
}

export function isAdsLessonLocked(tier: Tier, index: number): boolean {
  if (tier === "full") return false;
  return index >= ACCESS[tier].adsLessonsOpen;
}

export function isBonusLocked(tier: Tier, index: number): boolean {
  if (tier === "full") return false;
  return !ACCESS[tier].openBonusIndexes.includes(index);
}

export function isExtraLocked(tier: Tier): boolean {
  if (tier === "full") return false;
  return !ACCESS[tier].extraMaterialsOpen;
}
