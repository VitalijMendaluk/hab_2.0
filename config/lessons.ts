// ============================================
// ВІДЕОУРОКИ КУРСУ
// Для кожного уроку встав:
//   title   — назва уроку
//   youtube — посилання YouTube (або лише ID відео)
//             Приклади того, що можна вставити:
//               "https://youtu.be/dQw4w9WgXcQ"
//               "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
//               "dQw4w9WgXcQ"
//             Обкладинка підтягнеться автоматично з YouTube.
//   Поки youtube порожній ("") — урок показується як "Скоро".
// ============================================

export interface Lesson {
  title: string;
  youtube: string;
}

export const LESSONS: Lesson[] = [
  { title: "Базові знання", youtube: "https://youtu.be/UN186Ukufo4" },
  { title: "Вступ в Тікток", youtube: "https://youtu.be/ufbx_zSYdNs" },
  { title: "Оформлення профілю Тікток Ч.1", youtube: "https://youtu.be/_gHuxHaEE3E" },
  { title: "Оформлення профілю Тікток Ч.2", youtube: "https://youtu.be/4TcHy8pe390" },
  { title: "Оформлення профілю Тікток Ч.3", youtube: "https://youtu.be/YS5g1ce3F3E" },
  { title: "Оформлення профілю Тікток Ч.4", youtube: "https://youtu.be/Art5CogqOaE" },
  { title: "Зняття страху камери Ч.1", youtube: "https://youtu.be/KWYSDYD0pl0" },
  { title: "Зняття страху камери Ч.2", youtube: "https://youtu.be/j1i-J7Zq9oU" },
  { title: "Зняття страху камери Ч.3", youtube: "https://youtu.be/d0liR4XKg3Y" },
  { title: "Контент-план Ч.1", youtube: "https://youtu.be/ROrUnXZx8RI" },
  { title: "Контент-план Ч.2", youtube: "https://youtu.be/bnsrj7mCLKs" },
  { title: "Контент-план Ч.3", youtube: "https://youtu.be/MT6GDjUS1yY" },
  { title: "Швидкий монтаж Ч.1", youtube: "https://youtu.be/0NCFoUrx-B4" },
  { title: "Швидкий монтаж Ч.2", youtube: "https://youtu.be/53AmRMw3Iaw" },
  { title: "Швидкий монтаж Ч.3", youtube: "https://youtu.be/O-5IMWFNheA" },
  { title: "Перші публікації Ч.1", youtube: "https://youtu.be/OvoCGmM1Z18" },
  { title: "Перші публікації Ч.2", youtube: "https://youtu.be/20N2pJP_SPE" },
  { title: "Перші публікації Ч.3", youtube: "https://youtu.be/_OasVit-5-Q" },
  { title: "Алгоритми TikTok Ч.1", youtube: "https://youtu.be/LhKIRInZnMo" },
  { title: "Алгоритми TikTok Ч.2", youtube: "https://youtu.be/Y-ohkpEgzMw" },
  { title: "Алгоритми TikTok Ч.3", youtube: "https://youtu.be/YdzlImGw8zc" },
  { title: "Продажі в Тікток Ч.1", youtube: "https://youtu.be/psr-EKkULtY" },
  { title: "Продажі в Тікток Ч.2", youtube: "https://youtu.be/xIZQyVsizjw" },
  { title: "Продажі в Тікток Ч.3", youtube: "https://youtu.be/u5jEtzRIhug" },
];

// Уроки блоку "Реклама у Facebook та Instagram" (~20 уроків).
export const ADS_LESSONS: Lesson[] = [
  { title: "Урок 1", youtube: "" },
  { title: "Урок 2", youtube: "" },
  { title: "Урок 3", youtube: "" },
  { title: "Урок 4", youtube: "" },
  { title: "Урок 5", youtube: "" },
  { title: "Урок 6", youtube: "" },
  { title: "Урок 7", youtube: "" },
  { title: "Урок 8", youtube: "" },
  { title: "Урок 9", youtube: "" },
  { title: "Урок 10", youtube: "" },
  { title: "Урок 11", youtube: "" },
  { title: "Урок 12", youtube: "" },
  { title: "Урок 13", youtube: "" },
  { title: "Урок 14", youtube: "" },
  { title: "Урок 15", youtube: "" },
  { title: "Урок 16", youtube: "" },
  { title: "Урок 17", youtube: "" },
  { title: "Урок 18", youtube: "" },
  { title: "Урок 19", youtube: "" },
  { title: "Урок 20", youtube: "" },
];

// Витягує 11-символьний ID відео з будь-якого формату YouTube-посилання.
export function getYouTubeId(input: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  // Уже готовий ID (11 символів, без слешів/крапок)
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  const patterns = [
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
    /youtube\.com\/live\/([\w-]{11})/,
  ];
  for (const p of patterns) {
    const m = trimmed.match(p);
    if (m) return m[1];
  }
  return null;
}

// URL автоматичної обкладинки уроку.
export function getYouTubeThumb(id: string): string {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

// URL для вбудованого плеєра в акордеоні.
// youtube-nocookie + параметри максимально прибирають брендинг:
//   rel=0             — без сітки чужих відео в кінці
//   modestbranding=1  — прибирає логотип YouTube
//   iv_load_policy=3  — без анотацій
//   playsinline=1     — на iPhone грає всередині сторінки, а не на весь екран
export function getYouTubeEmbed(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&iv_load_policy=3&playsinline=1`;
}
