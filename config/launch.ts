// ============================================
// СЕКЦІЯ «ЗАПУСК ОНЛАЙН-ПРОДУКТУ»
// Уроки показуються ТІЛЬКИ тим, хто зайшов по паролю launch.
// Формат такий самий, як у звичайних уроків (config/lessons.ts):
//   title   — назва уроку
//   youtube — закрите YouTube-посилання (або лише ID відео).
//             Поки youtube порожній ("") — урок показується як "Скоро".
//
// Додавай сюди уроки по мірі того, як заливатимеш закриті відео.
// ============================================

import type { Lesson } from "@/config/lessons";

export const LAUNCH_LESSONS: Lesson[] = [
  { title: "Створення каналу YouTube", youtube: "https://youtu.be/SKASKjX4JkY" },
  { title: "Як додавати уроки на платформу", youtube: "https://youtu.be/LVThOqIdp7k" },
  { title: "Створення паролів", youtube: "https://youtu.be/zfQRL08w8RM" },
  { title: "Додавання бонусів + Зміна стилю платформи", youtube: "https://youtu.be/kqOZxknlebo" },
  { title: "Як вносити оплату в CRM", youtube: "https://youtu.be/VrCgPesqMXo" },
];
