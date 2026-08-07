"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound, LogOut, X, Loader2 } from "lucide-react";
import type { Tier } from "@/config/access";

export default function AccessControls({ tier }: { tier: Tier }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        // Оновлюємо сторінку — сервер перечитає рівень доступу з cookie.
        window.location.reload();
      } else {
        setError(true);
        setLoading(false);
      }
    } catch {
      setError(true);
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {}
    window.location.href = "/login";
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-purple-200 border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 transition-colors"
        >
          <KeyRound className="w-4 h-4" />
          <span className="hidden sm:inline">Ввести новий пароль</span>
          <span className="sm:hidden">Пароль</span>
        </button>
        <button
          onClick={logout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-gray-300 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
          title="Вийти"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Вийти</span>
        </button>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ background: "rgba(0,0,0,0.7)" }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-white/10 p-6"
              style={{ background: "#141414" }}
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-5">
                <div className="inline-flex w-12 h-12 rounded-xl items-center justify-center mb-3"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}>
                  <KeyRound className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">Ввести новий пароль</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Після доплати введи пароль повного доступу — усе розблокується.
                </p>
              </div>

              <form onSubmit={submit} className="space-y-3">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  placeholder="Новий пароль"
                  autoFocus
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 outline-none transition-colors ${
                    error ? "border-pink-500/70" : "border-white/10 focus:border-purple-500/60"
                  }`}
                />
                {error && <p className="text-pink-400 text-sm px-1">Невірний пароль.</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #EC4899)" }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Перевіряємо…
                    </>
                  ) : (
                    "Підтвердити"
                  )}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
