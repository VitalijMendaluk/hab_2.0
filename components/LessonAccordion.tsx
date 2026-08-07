"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Play, Lock, ChevronDown } from "lucide-react";
import { Lesson, getYouTubeId, getYouTubeThumb, getYouTubeEmbed } from "@/config/lessons";

interface LessonAccordionProps {
  index: number;
  lesson: Lesson;
  watched: boolean;
  open: boolean;
  onOpen: () => void;
  onToggleWatched: () => void;
  locked?: boolean;
}

export default function LessonAccordion({
  index,
  lesson,
  watched,
  open,
  onOpen,
  onToggleWatched,
  locked = false,
}: LessonAccordionProps) {
  const videoId = getYouTubeId(lesson.youtube);
  const hasVideo = !!videoId;
  const interactive = hasVideo && !locked;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.04 }}
      className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
        locked
          ? "border-white/10 bg-white/[0.03]"
          : watched
          ? "border-purple-500/50 bg-purple-500/5"
          : "border-white/10 bg-white/5 hover:border-purple-500/30"
      }`}
    >
      {/* Header row */}
      <button
        onClick={interactive ? onOpen : undefined}
        disabled={!interactive}
        className={`w-full flex items-center gap-4 p-3 text-left ${
          interactive ? "cursor-pointer" : "cursor-not-allowed"
        }`}
      >
        {/* Thumbnail */}
        <div className="relative shrink-0 w-28 h-16 rounded-lg overflow-hidden bg-black/40">
          {locked ? (
            <div className="w-full h-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #7C3AED22, #EC489922)" }}>
              <Lock className="w-5 h-5 text-purple-300/70" />
            </div>
          ) : hasVideo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getYouTubeThumb(videoId!)}
                alt={lesson.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                <div className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}>
                  <Play className="w-4 h-4 text-white ml-0.5" fill="white" />
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #7C3AED22, #EC489922)" }}>
              <Lock className="w-5 h-5 text-gray-500" />
            </div>
          )}
        </div>

        {/* Number + title */}
        <div className="flex-1 min-w-0">
          <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">
            Урок {index + 1}
          </span>
          <p className={`font-semibold text-sm leading-snug mt-0.5 ${locked || watched ? "text-gray-400" : "text-white"}`}>
            {lesson.title}
          </p>
          {locked ? (
            <p className="text-xs text-purple-300/70 mt-0.5">🔒 Відкриється з повним доступом</p>
          ) : (
            !hasVideo && <p className="text-xs text-gray-500 mt-0.5">Скоро</p>
          )}
        </div>

        {/* Right side: lock / toggle + chevron */}
        {locked ? (
          <Lock className="shrink-0 w-5 h-5 text-purple-300/60" />
        ) : (
          <>
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatched();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  onToggleWatched();
                }
              }}
              className="shrink-0 transition-transform hover:scale-110 focus:outline-none"
              title={watched ? "Позначити як непереглянуте" : "Позначити як переглянуте"}
            >
              {watched ? (
                <CheckCircle2 className="w-6 h-6 text-purple-400" />
              ) : (
                <div className="w-6 h-6 rounded-full border-2 border-white/20 hover:border-purple-400 transition-colors" />
              )}
            </div>

            {hasVideo && (
              <ChevronDown
                className={`shrink-0 w-5 h-5 text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              />
            )}
          </>
        )}
      </button>

      {/* Accordion body: video */}
      <AnimatePresence initial={false}>
        {open && interactive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-3 pt-0">
              <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "16 / 9" }}>
                <iframe
                  src={getYouTubeEmbed(videoId!)}
                  title={lesson.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
