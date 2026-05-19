"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, CheckCircle2, Cpu, MessageSquareText } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

const dashboardItems = [
  { label: "Telegram", value: "128", tone: "bg-cyan/20 text-cyan" },
  { label: "WhatsApp", value: "74", tone: "bg-emerald-400/15 text-emerald-300" },
  { label: "Email", value: "41", tone: "bg-accent/20 text-indigo-200" },
];

export function HeroSection() {
  return (
    <section id="top" className="relative px-4 pb-20 pt-32 sm:pt-36 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm text-cyan shadow-cyan backdrop-blur"
          >
            <Cpu className="h-4 w-4" />
            AI-first поддержка для растущих команд
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="max-w-4xl text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl"
          >
            AI-Helpdesk — Первая линия поддержки бизнеса
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl"
          >
            Интеллектуальный AI-ассистент для автоматизации обработки обращений,
            заявок и поддержки клиентов.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#lead"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:bg-indigo-500"
            >
              Оставить заявку
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.06] px-6 py-4 text-sm font-semibold text-white backdrop-blur transition hover:scale-[1.02] hover:border-cyan/50 hover:bg-white/[0.1]"
            >
              Узнать больше
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-lg bg-gradient-to-br from-accent/40 via-cyan/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-lg border border-white/12 bg-slate-950/70 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">AI Control Center</p>
                <h2 className="mt-1 text-xl font-semibold text-white">Очередь обращений</h2>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                Live
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {dashboardItems.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="rounded-lg border border-white/10 bg-white/[0.05] p-4"
                >
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                  <span
                    className={`mt-3 inline-flex rounded-full px-2 py-1 text-xs ${item.tone}`}
                  >
                    +18% сегодня
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquareText className="h-5 w-5 text-cyan" />
                    <span className="font-medium">AI анализ</span>
                  </div>
                  <span className="text-xs text-slate-400">92% auto-ready</span>
                </div>
                <div className="space-y-3">
                  {[82, 64, 91].map((width, index) => (
                    <div key={width} className="h-3 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-cyan"
                        initial={{ width: 0 }}
                        animate={{ width: `${width}%` }}
                        transition={{ duration: 1.2, delay: 0.4 + index * 0.14 }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-cyan" />
                  <span className="font-medium">SLA</span>
                </div>
                <p className="mt-4 text-4xl font-semibold text-white">1.8 мин</p>
                <p className="mt-2 text-sm text-slate-400">средняя первичная реакция</p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.05] p-4">
              <div className="flex flex-wrap items-center gap-3">
                {["Классификация", "Приоритет", "Маршрут", "Ответ оператору"].map(
                  (label) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-2 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-cyan" />
                      {label}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
