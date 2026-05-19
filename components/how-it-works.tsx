"use client";

import { motion } from "framer-motion";
import { Check, GitBranch, MessageCircle, Route, Sparkles } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeader } from "@/components/section-header";

const steps = [
  {
    title: "Клиент отправляет запрос",
    description: "Сообщение поступает из Telegram, WhatsApp, формы или будущей CRM-интеграции.",
    icon: MessageCircle,
  },
  {
    title: "AI анализирует обращение",
    description: "Модель определяет тему, срочность, тональность и недостающие данные.",
    icon: Sparkles,
  },
  {
    title: "Система маршрутизирует заявку",
    description: "Заявка получает категорию, приоритет, SLA и нужную команду обработки.",
    icon: Route,
  },
  {
    title: "Оператор получает готовый результат",
    description: "Сотрудник видит краткое резюме, контекст и рекомендуемый следующий шаг.",
    icon: GitBranch,
  },
];

export function HowItWorks() {
  return (
    <section id="workflow" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Как это работает"
          title="От сообщения до понятной задачи"
          description="Процесс построен так, чтобы сократить ручную сортировку и сохранить полный контекст обращения."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative grid gap-4 lg:grid-cols-4"
        >
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent lg:block" />
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              variants={fadeUp}
              className="relative rounded-lg border border-white/10 bg-slate-950/55 p-6 backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-lg bg-white/[0.07] text-cyan ring-1 ring-white/10">
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-semibold text-white shadow-glow">
                  {index + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{step.description}</p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan/10 px-3 py-2 text-sm text-cyan">
                <Check className="h-4 w-4" />
                Автоматизировано
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
