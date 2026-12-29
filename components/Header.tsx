"use client";

import { motion } from "framer-motion";

interface HeaderProps {
  bonusesCompleted: number;
  bonusesTotal: number;
  lessonsWatched: number;
  lessonsTotal: number;
  titleWhite?: string;
  titleAccent?: string;
  subtitle?: string;
}

export default function Header({
  bonusesCompleted,
  bonusesTotal,
  lessonsWatched,
  lessonsTotal,
  titleWhite = "TIKTOK ",
  titleAccent = "НА МАКСИМУМ",
  subtitle = "Твій особистий центр управління курсом",
}: HeaderProps) {
  const totalDone = bonusesCompleted + lessonsWatched;
  const totalItems = bonusesTotal + lessonsTotal;
  const progressPercent = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20"
          style={{ background: "radial-gradient(ellipse, #7C3AED 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-10 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-5">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Курс активний
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-3">
            <span className="text-white">{titleWhite}</span>
            <span style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {titleAccent}
            </span>
          </h1>

          <p className="text-gray-400 text-lg mb-8">
            {subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Загальний прогрес</span>
            <span className="text-purple-400 font-semibold">{progressPercent}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)" }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Уроків: {lessonsWatched}/{lessonsTotal}</span>
            <span>Бонусів: {bonusesCompleted}/{bonusesTotal}</span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
