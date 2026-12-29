"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Video, BookOpen, Camera, MessageCircle, FolderOpen, Presentation, Sparkles, CheckSquare, Flame, AlertTriangle, ChevronDown, Lock, Rocket, Gift } from "lucide-react";
import Header from "@/components/Header";
import StepCard from "@/components/StepCard";
import LessonAccordion from "@/components/LessonAccordion";
import AccessControls from "@/components/AccessControls";
import { LINKS } from "@/config/links";
import { LESSONS, ADS_LESSONS } from "@/config/lessons";
import { LAUNCH_LESSONS } from "@/config/launch";
import {
  Tier,
  isTiktokLessonLocked,
  isAdsLessonLocked,
  isBonusLocked,
  isExtraLocked,
} from "@/config/access";

const EXTRA_MATERIALS = [
  { title: "Базові знання", link: LINKS.EXTRA_1_BASE },
  { title: "Аналіз та оформлення профілю", link: LINKS.EXTRA_2_PROFILE },
  { title: "Долаємо страх камери", link: LINKS.EXTRA_3_CAMERA },
  { title: "Контент-план", link: LINKS.EXTRA_4_CONTENT_PLAN },
  { title: "Монтаж відео", link: LINKS.EXTRA_5_EDITING },
  { title: "Публікація та аналітика", link: LINKS.EXTRA_6_ANALYTICS },
  { title: "Алгоритми TikTok", link: LINKS.EXTRA_7_ALGORITHM },
];

const BONUSES = [
  { stepLabel: "Бонус 1", icon: Map, title: "Контент-план на 30 днів", description: "Отримай персональний план під свою нішу", link: LINKS.BONUS_1_ROADMAP, price: "$29" },
  { stepLabel: "Бонус 2", icon: Video, title: "Генератор сценарію для твого відео", description: "Створи сценарій першого відео за 2 хвилини", link: LINKS.BONUS_2_SCENARIO, price: "$19" },
  { stepLabel: "Бонус 3", icon: BookOpen, title: "База знань", description: "Задай будь-яке питання — відповідь за 10 секунд", link: LINKS.BONUS_3_KNOWLEDGE_BASE, price: "$39" },
  { stepLabel: "Бонус 4", icon: Camera, title: "Долання страху камери", description: "Практичні техніки для впевненої роботи на камеру", link: LINKS.BONUS_4_CAMERA_FEAR, price: "$49" },
  { stepLabel: "Бонус 5", icon: MessageCircle, title: "Скрипт продажів", description: "Готові фрази для продажу в переписці", link: LINKS.BONUS_5_SALES_SCRIPT, price: "$29" },
  { stepLabel: "Бонус 6", icon: Presentation, title: "Шаблон презентації ваших послуг/товару", description: "Готовий Canva-шаблон для продаючої презентації", link: LINKS.BONUS_6_PRESENTATION, price: "$39" },
  { stepLabel: "Бонус 7", icon: Sparkles, title: "AI-пакет промтів", description: "Готові промти для створення контенту з допомогою AI", link: LINKS.BONUS_7_AI_PROMPTS, price: "$49" },
  { stepLabel: "Бонус 8", icon: CheckSquare, title: "Чек-лист продаючого профілю", description: "Покроковий список для ідеального оформлення профілю", link: LINKS.BONUS_8_CHECKLIST, price: "$9" },
  { stepLabel: "Бонус 9", icon: Flame, title: "ТОП 30 гачків, які збирають перегляди", description: "Готові фрази-гачки для перших секунд твого відео", link: LINKS.BONUS_9_HOOKS },
  { stepLabel: "Бонус 10", icon: AlertTriangle, title: "Топ 10 помилок, які вбивають перегляди", description: "Розбір найпоширеніших помилок новачків у TikTok", link: LINKS.BONUS_10_MISTAKES },
];

export default function HubClient({ tier }: { tier: Tier }) {
  const [completedBonuses, setCompletedBonuses] = useState<boolean[]>(Array(10).fill(false));
  const [watchedLessons, setWatchedLessons] = useState<boolean[]>(Array(LESSONS.length).fill(false));
  const [openLesson, setOpenLesson] = useState<number | null>(null);
  const [watchedAds, setWatchedAds] = useState<boolean[]>(Array(ADS_LESSONS.length).fill(false));
  const [openAds, setOpenAds] = useState<number | null>(null);
  const [adsSectionOpen, setAdsSectionOpen] = useState(false);
  const [watchedLaunch, setWatchedLaunch] = useState<boolean[]>(Array(LAUNCH_LESSONS.length).fill(false));
  const [openLaunch, setOpenLaunch] = useState<number | null>(null);

  useEffect(() => {
    try {
      const savedBonuses = localStorage.getItem("hub_bonuses");
      if (savedBonuses) setCompletedBonuses(JSON.parse(savedBonuses));
      const savedLessons = localStorage.getItem("hub_lessons");
      if (savedLessons) {
        const parsed = JSON.parse(savedLessons);
        if (Array.isArray(parsed) && parsed.length === LESSONS.length) setWatchedLessons(parsed);
      }
      const savedAds = localStorage.getItem("hub_ads_lessons");
      if (savedAds) {
        const parsed = JSON.parse(savedAds);
        if (Array.isArray(parsed) && parsed.length === ADS_LESSONS.length) setWatchedAds(parsed);
      }
      const savedLaunch = localStorage.getItem("hub_launch_lessons");
      if (savedLaunch) {
        const parsed = JSON.parse(savedLaunch);
        if (Array.isArray(parsed) && parsed.length === LAUNCH_LESSONS.length) setWatchedLaunch(parsed);
      }
    } catch {}
  }, []);

  const toggleBonus = (i: number) => {
    setCompletedBonuses((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      localStorage.setItem("hub_bonuses", JSON.stringify(next));
      return next;
    });
  };

  const setLessonWatched = (i: number, value: boolean) => {
    setWatchedLessons((prev) => {
      const next = [...prev];
      next[i] = value;
      localStorage.setItem("hub_lessons", JSON.stringify(next));
      return next;
    });
  };

  const openLessonHandler = (i: number) => {
    setOpenLesson((cur) => (cur === i ? null : i));
    if (!watchedLessons[i]) setLessonWatched(i, true);
  };

  const setAdsWatched = (i: number, value: boolean) => {
    setWatchedAds((prev) => {
      const next = [...prev];
      next[i] = value;
      localStorage.setItem("hub_ads_lessons", JSON.stringify(next));
      return next;
    });
  };

  const openAdsHandler = (i: number) => {
    setOpenAds((cur) => (cur === i ? null : i));
    if (!watchedAds[i]) setAdsWatched(i, true);
  };

  const setLaunchWatched = (i: number, value: boolean) => {
    setWatchedLaunch((prev) => {
      const next = [...prev];
      next[i] = value;
      localStorage.setItem("hub_launch_lessons", JSON.stringify(next));
      return next;
    });
  };

  const openLaunchHandler = (i: number) => {
    setOpenLaunch((cur) => (cur === i ? null : i));
    if (!watchedLaunch[i]) setLaunchWatched(i, true);
  };

  const bonusesCompleted = completedBonuses.filter(Boolean).length;
  const lessonsWatched = watchedLessons.filter(Boolean).length;
  const adsWatched = watchedAds.filter(Boolean).length;
  const launchWatched = watchedLaunch.filter(Boolean).length;
  const extraLocked = isExtraLocked(tier);
  const isLaunch = tier === "launch";

  // Банер-подарунок (лише на рівні launch): підкреслює, що курс TikTok відкрито бонусом.
  const launchGift = (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-amber-500/25 px-5 py-4 flex items-center gap-4"
      style={{ background: "linear-gradient(135deg, #F59E0B14, #EC489914)" }}
    >
      <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #F59E0B, #EC4899)" }}>
        <Gift className="w-5 h-5 text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-white font-semibold text-sm leading-snug">🎁 Бонусом тобі відкрито увесь курс «TikTok на максимум»</p>
        <p className="text-gray-400 text-xs mt-0.5">Усі 24 TikTok-уроки, 15 уроків реклами, бонуси й матеріали — нижче під секцією «Запуск».</p>
      </div>
    </motion.div>
  );

  // Секція «Запуск» — повноцінні уроки-акордеони (видно лише на рівні launch).
  const launchSection = (
    <section id="launch-start" className="scroll-mt-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 rounded-full" style={{ background: "linear-gradient(180deg, #F59E0B, #EC4899)" }} />
          <div>
            <h2 className="text-2xl font-bold text-white">Запуск онлайн-продукту</h2>
            <p className="text-gray-400 text-sm">Переглянуто {launchWatched} з {LAUNCH_LESSONS.length} уроків</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #F59E0B, #EC4899)" }}
              animate={{ width: `${LAUNCH_LESSONS.length ? (launchWatched / LAUNCH_LESSONS.length) * 100 : 0}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-amber-400 text-sm font-semibold">
            {LAUNCH_LESSONS.length ? Math.round((launchWatched / LAUNCH_LESSONS.length) * 100) : 0}%
          </span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {LAUNCH_LESSONS.map((lesson, i) => (
          <LessonAccordion
            key={i}
            index={i}
            lesson={lesson}
            watched={watchedLaunch[i]}
            open={openLaunch === i}
            onOpen={() => openLaunchHandler(i)}
            onToggleWatched={() => setLaunchWatched(i, !watchedLaunch[i])}
          />
        ))}
      </div>
    </section>
  );

  // Закритий блок-апселл «Запуск» — для всіх, хто НЕ має launch-доступу.
  const launchUpsell = (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="w-1 h-8 rounded-full" style={{ background: "linear-gradient(180deg, #F59E0B, #EC4899)" }} />
        <h2 className="text-2xl font-bold text-white">Запуск онлайн-продукту</h2>
      </motion.div>

      <div
        className="relative overflow-hidden rounded-3xl border border-amber-500/20 p-8 sm:p-10 text-center"
        style={{ background: "linear-gradient(135deg, #F59E0B14, #EC489914)" }}
      >
        <div className="inline-flex w-14 h-14 rounded-2xl items-center justify-center mb-5"
          style={{ background: "linear-gradient(135deg, #F59E0B, #EC4899)", boxShadow: "0 8px 30px rgba(245, 158, 11, 0.35)" }}>
          <Rocket className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Окремий модуль «Запуск твого онлайн-продукту»</h3>
        <p className="text-gray-400 text-sm max-w-md mx-auto mb-5">
          Покрокові уроки, як запустити власний онлайн-продукт: від роботи з платформою до реального запуску. Доступний за окремим доступом.
        </p>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-amber-300 border border-amber-500/30 bg-amber-500/10">
          <Lock className="w-4 h-4" />
          Відкривається з доступом «Запуск»
        </span>
      </div>
    </section>
  );

  return (
    <main className="min-h-screen" style={{ background: "#0A0A0A" }}>
      {/* Top bar: tier badge + access controls */}
      <div className="max-w-6xl mx-auto px-4 pt-4 flex items-center justify-between gap-3">
        {tier === "trial" ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-purple-200 border border-purple-500/30 bg-purple-500/10">
            <Lock className="w-3 h-3" />
            Демо-доступ
          </span>
        ) : tier === "half" ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-amber-300 border border-amber-500/30 bg-amber-500/10">
            <Lock className="w-3 h-3" />
            Доступ 50%
          </span>
        ) : tier === "launch" ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white border border-amber-400/40"
            style={{ background: "linear-gradient(135deg, #F59E0B33, #EC489933)" }}>
            <Rocket className="w-3 h-3" />
            Доступ «Запуск»
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-green-300 border border-green-500/30 bg-green-500/10">
            Повний доступ
          </span>
        )}
        <AccessControls tier={tier} />
      </div>

      <Header
        bonusesCompleted={bonusesCompleted}
        bonusesTotal={10}
        lessonsWatched={lessonsWatched + adsWatched + (isLaunch ? launchWatched : 0)}
        lessonsTotal={LESSONS.length + ADS_LESSONS.length + (isLaunch ? LAUNCH_LESSONS.length : 0)}
        titleWhite={isLaunch ? "ЗАПУСК ТВОГО " : "TIKTOK "}
        titleAccent={isLaunch ? "ОНЛАЙН-ПРОДУКТУ" : "НА МАКСИМУМ"}
        subtitle={isLaunch ? "Усе, щоб запустити власний онлайн-продукт з нуля — від платформи до першого продажу" : "Твій особистий центр управління курсом"}
        isLaunch={isLaunch}
      />

      <div className="max-w-6xl mx-auto px-4 pb-20 space-y-16">

        {/* ── Запуск (вгорі, лише для рівня launch) ── */}
        {isLaunch && launchGift}
        {isLaunch && launchSection}

        {/* ── Lessons ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between mb-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 rounded-full" style={{ background: "linear-gradient(180deg, #7C3AED, #EC4899)" }} />
              <div>
                <h2 className="text-2xl font-bold text-white">Відеоуроки TikTok на максимум</h2>
                <p className="text-gray-400 text-sm">Переглянуто {lessonsWatched} з {LESSONS.length} уроків</p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #7C3AED, #EC4899)" }}
                  animate={{ width: `${(lessonsWatched / LESSONS.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span className="text-purple-400 text-sm font-semibold">
                {Math.round((lessonsWatched / LESSONS.length) * 100)}%
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {LESSONS.map((lesson, i) => (
              <LessonAccordion
                key={i}
                index={i}
                lesson={lesson}
                watched={watchedLessons[i]}
                open={openLesson === i}
                onOpen={() => openLessonHandler(i)}
                onToggleWatched={() => setLessonWatched(i, !watchedLessons[i])}
                locked={isTiktokLessonLocked(tier, i)}
              />
            ))}
          </div>
        </section>

        {/* ── Ads Lessons (Facebook / Instagram) — collapsible ── */}
        <section>
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onClick={() => setAdsSectionOpen((v) => !v)}
            className="w-full flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 hover:border-purple-500/40 transition-colors p-5 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 rounded-full" style={{ background: "linear-gradient(180deg, #EC4899, #7C3AED)" }} />
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">Реклама у Facebook та Instagram</h2>
                <p className="text-gray-400 text-sm">Переглянуто {adsWatched} з {ADS_LESSONS.length} уроків</p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, #EC4899, #7C3AED)" }}
                    animate={{ width: `${(adsWatched / ADS_LESSONS.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-pink-400 text-sm font-semibold">
                  {Math.round((adsWatched / ADS_LESSONS.length) * 100)}%
                </span>
              </div>
              <ChevronDown
                className={`w-6 h-6 text-purple-400 transition-transform duration-300 ${adsSectionOpen ? "rotate-180" : ""}`}
              />
            </div>
          </motion.button>

          <AnimatePresence initial={false}>
            {adsSectionOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-4">
                  {ADS_LESSONS.map((lesson, i) => (
                    <LessonAccordion
                      key={i}
                      index={i}
                      lesson={lesson}
                      watched={watchedAds[i]}
                      open={openAds === i}
                      onOpen={() => openAdsHandler(i)}
                      onToggleWatched={() => setAdsWatched(i, !watchedAds[i])}
                      locked={isAdsLessonLocked(tier, i)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ── Bonuses ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-1 h-8 rounded-full" style={{ background: "linear-gradient(180deg, #7C3AED, #EC4899)" }} />
            <div>
              <h2 className="text-2xl font-bold text-white">Бонуси</h2>
              <p className="text-gray-400 text-sm">Виконано {bonusesCompleted} з 10</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BONUSES.map((bonus, i) => (
              <StepCard
                key={i}
                index={i}
                stepLabel={bonus.stepLabel}
                icon={bonus.icon}
                title={bonus.title}
                description={bonus.description}
                link={bonus.link}
                completed={completedBonuses[i]}
                onToggle={() => toggleBonus(i)}
                price={"price" in bonus ? bonus.price : undefined}
                locked={isBonusLocked(tier, i)}
              />
            ))}
          </div>
        </section>

        {/* ── Extra Materials ── */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-1 h-8 rounded-full" style={{ background: "linear-gradient(180deg, #7C3AED, #EC4899)" }} />
            <h2 className="text-2xl font-bold text-white">Додаткові матеріали</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXTRA_MATERIALS.map((item, i) =>
              extraLocked ? (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-2xl p-5 border border-white/10 bg-white/[0.03] cursor-not-allowed"
                >
                  <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #7C3AED22, #EC489922)" }}>
                    <Lock className="w-5 h-5 text-purple-300/70" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-400 text-sm leading-tight">{item.title}</p>
                    <p className="text-purple-300/70 text-xs mt-0.5">🔒 Повний доступ</p>
                  </div>
                </div>
              ) : (
                <motion.a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="group flex items-center gap-4 rounded-2xl p-5 border border-white/10 bg-white/5 hover:border-purple-500/40 hover:bg-white/8 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #7C3AED22, #EC489922)" }}>
                    <FolderOpen className="w-5 h-5" style={{ color: "#9F67FF" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white text-sm leading-tight">{item.title}</p>
                    <p className="text-gray-500 text-xs mt-0.5">Google Диск</p>
                  </div>
                  <span className="shrink-0 text-purple-400 text-lg group-hover:translate-x-1 transition-transform">→</span>
                </motion.a>
              )
            )}
          </div>
        </section>

        {/* ── Запуск (закритий блок-апселл, для всіх без launch-доступу) ── */}
        {!isLaunch && launchUpsell}
      </div>

      <footer className="border-t border-white/5 py-8 text-center text-gray-500 text-sm">
        <p className="font-semibold text-gray-400">TikTok на максимум © 2026</p>
        <p className="mt-1">Розроблено з любов&apos;ю твій наставник Віталік</p>
      </footer>
    </main>
  );
}
