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
  { title: "Урок 21", youtube: "" },
  { title: "Урок 22", youtube: "" },
  { title: "Урок 23", youtube: "" },
  { title: "Урок 24", youtube: "" },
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
