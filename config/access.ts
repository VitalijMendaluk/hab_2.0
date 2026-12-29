// ============================================
// ПРАВИЛА ДОСТУПУ (чотири рівні)
//   trial  — пароль «бронювання» (обмежений доступ)
//   half   — пароль «50% оплати» (половина контенту)
//   full   — повний доступ до курсу TikTok (усе відкрито)
//   launch — доступ «Запуск онлайн-продукту» (найвищий):
//            відкриває секцію «Запуск» + БОНУСОМ усе з full
//            (усі TikTok-уроки, реклама, бонуси, матеріали).
// Рівні вкладені: trial ⊂ half ⊂ full ⊂ launch.
// ============================================

export type Tier = "trial" | "half" | "full" | "launch";

interface AccessRule {
  // Скільки перших уроків блоку TikTok (усього 24) відкрито.
  tiktokLessonsOpen: number;
  // Скільки перших уроків блоку реклами FB/IG (усього 15) відкрито.
  adsLessonsOpen: number;
  // Індекси відкритих бонусів (0-based). Бонус 1 = 0 ... Бонус 10 = 9.
  openBonusIndexes: number[];
  // Чи відкриті додаткові матеріали (Google Диск).
  extraMaterialsOpen: boolean;
  // Чи відкрита секція «Запуск онлайн-продукту».
  launchOpen: boolean;
}

// Рівні з повним доступом до курсу TikTok (усе, крім секції «Запуск», відкрите).
function hasFullCourse(tier: Tier): boolean {
  return tier === "full" || tier === "launch";
}

const ACCESS: Record<Tier, AccessRule> = {
  // Бронювання: перші 6 уроків TikTok + бонуси 9,10.
  trial: {
    tiktokLessonsOpen: 6,
    adsLessonsOpen: 0,
    openBonusIndexes: [8, 9],
    extraMaterialsOpen: false,
    launchOpen: false,
  },
  // 50% оплати: половина TikTok (12), половина реклами (8),
  // бонуси 1–4 + 9,10 (Скрипт продажів закритий — у парі з закритими уроками продажів).
  half: {
    tiktokLessonsOpen: 12,
    adsLessonsOpen: 8,
    openBonusIndexes: [0, 1, 2, 3, 8, 9],
    extraMaterialsOpen: false,
    launchOpen: false,
  },
  // Повний доступ до курсу TikTok: усе відкрито, крім секції «Запуск».
  full: {
    tiktokLessonsOpen: Infinity,
    adsLessonsOpen: Infinity,
    openBonusIndexes: [],
    extraMaterialsOpen: true,
    launchOpen: false,
  },
  // «Запуск»: секція запуску + бонусом увесь курс TikTok.
  launch: {
    tiktokLessonsOpen: Infinity,
    adsLessonsOpen: Infinity,
    openBonusIndexes: [],
    extraMaterialsOpen: true,
    launchOpen: true,
  },
};

export function isTiktokLessonLocked(tier: Tier, index: number): boolean {
  if (hasFullCourse(tier)) return false;
  return index >= ACCESS[tier].tiktokLessonsOpen;
}

export function isAdsLessonLocked(tier: Tier, index: number): boolean {
  if (hasFullCourse(tier)) return false;
  return index >= ACCESS[tier].adsLessonsOpen;
}

export function isBonusLocked(tier: Tier, index: number): boolean {
  if (hasFullCourse(tier)) return false;
  return !ACCESS[tier].openBonusIndexes.includes(index);
}

export function isExtraLocked(tier: Tier): boolean {
  if (hasFullCourse(tier)) return false;
  return !ACCESS[tier].extraMaterialsOpen;
}

// Секція «Запуск» відкрита тільки на рівні launch.
export function isLaunchLocked(tier: Tier): boolean {
  return !ACCESS[tier].launchOpen;
}
