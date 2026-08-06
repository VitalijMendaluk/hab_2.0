# TikTok на максимум — Командний центр учня

## Пароль для входу на сайт

Сайт закритий паролем. Пароль зберігається у змінній оточення `SITE_PASSWORD`.

**Локально:** файл `.env.local` → рядок `SITE_PASSWORD=tiktok2026` (зміни на свій).

**На Vercel:** Settings → Environment Variables → додай `SITE_PASSWORD` зі своїм значенням → Redeploy.

Щоб **змінити пароль** (наприклад, якщо старий «злили»): зміни значення `SITE_PASSWORD` на Vercel і зроби Redeploy. Усі, хто був залогінений старим паролем, автоматично вилетять і мусять увійти новим.

Вхід тримається **7 днів** — клієнт вводить пароль один раз і тиждень заходить без повторного вводу.

## Як замінити посилання

- **Бонуси та додаткові матеріали:** `config/links.ts`
- **Відеоуроки (2 блоки):** `config/lessons.ts` — масиви `LESSONS` (TikTok, 24 уроки) і `ADS_LESSONS` (реклама FB/IG, 20 уроків).

Для уроку встав `title` (назва) і `youtube` (посилання YouTube або лише ID). Обкладинка підтягнеться сама. Порожній `youtube: ""` → урок показується як «Скоро».

> Поради щодо відео: заливай на YouTube як **Unlisted** («Доступ за посиланням»). Плеєр вбудований через `youtube-nocookie.com` — прибрано сітку схожих відео та логотип.

## Деплой на Vercel

1. `npm install`
2. `npm run dev` — перевірка локально
3. Пуш на GitHub → [vercel.com](https://vercel.com) → Import Project → **додай `SITE_PASSWORD`** → Deploy

## Структура проекту

```
├── middleware.ts        # Захист паролем (редірект на /login)
├── app/
│   ├── page.tsx         # Головна (уроки, бонуси, матеріали)
│   ├── login/page.tsx   # Сторінка входу
│   ├── api/login/route.ts # Перевірка пароля + cookie на 7 днів
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx          # Хедер з прогрес-баром
│   ├── StepCard.tsx        # Картки бонусів
│   └── LessonAccordion.tsx # Урок з вбудованим відео
├── config/
│   ├── links.ts         # Посилання бонусів і матеріалів
│   └── lessons.ts       # Відеоуроки (2 блоки)
└── .env.local           # SITE_PASSWORD (не потрапляє в git)
```

## Технології

- Next.js 14 (App Router) + middleware для захисту паролем
- Tailwind CSS, Framer Motion, Lucide React
- localStorage — прогрес переглянутих уроків/бонусів (у кожного клієнта свій)
