"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

interface HeaderProps {
  bonusesCompleted: number;
  bonusesTotal: number;
  lessonsWatched: number;
  lessonsTotal: number;
  titleWhite?: string;
  titleAccent?: string;
  subtitle?: string;
  isLaunch?: boolean;
}

export default function Header({
  bonusesCompleted,
  bonusesTotal,
  lessonsWatched,
  lessonsTotal,
  titleWhite = "TIKTOK ",
  titleAccent = "НА МАКСИМУМ",
  subtitle = "Твій особистий центр управління курсом",
  isLaunch = false,
}: HeaderProps) {
  const totalDone = bonusesCompleted + lessonsWatched;
  const totalItems = bonusesTotal + lessonsTotal;
  const progressPercent = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

  // Палітра: TikTok — фіолетово-рожева; Запуск — золото-бурштинова (преміум).
  const glowColor = isLaunch ? "#F59E0B" : "#7C3AED";
  const accentGrad = isLaunch
    ? "linear-gradient(135deg, #F59E0B, #EC4899)"
    : "linear-gradient(135deg, #7C3AED, #EC4899)";
  const progressGrad = isLaunch
    ? "linear-gradient(90deg, #F59E0B, #EC4899)"
    : "linear-gradient(90deg, #7C3AED, #EC4899)";
  const pctColor = isLaunch ? "text-amber-400" : "text-purple-400";

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20"
          style={{ background: `radial-gradient(ellipse, ${glowColor} 0%, transparent 70%)` }} />
        {isLaunch && (
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[420px] h-[240px] rounded-full opacity-15"
            style={{ background: "radial-gradient(ellipse, #EC4899 0%, transparent 70%)" }} />
        )}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-10 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {isLaunch ? (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/40 text-amber-200 text-sm font-semibold mb-5"
              style={{ background: "linear-gradient(135deg, #F59E0B22, #EC489922)" }}>
              <Rocket className="w-4 h-4" />
              Преміум-доступ
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              Курс активний
            </div>
          )}

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-3">
            <span className="text-white">{titleWhite}</span>
            {isLaunch ? (
              <motion.span
                style={{
                  background: "linear-gradient(135deg, #F59E0B, #EC4899, #F59E0B)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                animate={{ backgroundPositionX: ["0%", "200%"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                {titleAccent}
              </motion.span>
            ) : (
              <span style={{ background: accentGrad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {titleAccent}
              </span>
            )}
          </h1>

          <p className={`text-gray-400 text-lg ${isLaunch ? "mb-6" : "mb-8"}`}>
            {subtitle}
          </p>

          {isLaunch && (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
                {[`Уроків: ${lessonsTotal}`, `Бонусів: ${bonusesTotal}`, "Курс TikTok — у подарунок"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-amber-200 border border-amber-400/25 bg-amber-500/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={() =>
                  document.getElementById("launch-start")?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white mb-8 transition-transform hover:scale-[1.03]"
                style={{ background: "linear-gradient(135deg, #F59E0B, #EC4899)", boxShadow: "0 4px 20px rgba(245, 158, 11, 0.35)" }}
              >
                Почати з першого уроку ↓
              </button>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Загальний прогрес</span>
            <span className={`${pctColor} font-semibold`}>{progressPercent}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: progressGrad }}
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
