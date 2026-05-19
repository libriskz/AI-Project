"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BotMessageSquare,
  MessagesSquare,
  Network,
  Send,
  Workflow,
} from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeader } from "@/components/section-header";

const features = [
  {
    title: "AI-обработка обращений",
    description: "Классификация, приоритизация и подготовка ответа до передачи оператору.",
    icon: BotMessageSquare,
  },
  {
    title: "Интеграция с Telegram",
    description: "Прием заявок из каналов, ботов и клиентских чатов без ручного копирования.",
    icon: Send,
  },
  {
    title: "Работа через WhatsApp",
    description: "Единая логика обработки обращений в привычном клиентском канале.",
    icon: MessagesSquare,
  },
  {
    title: "Автоматизация поддержки",
    description: "Сценарии, статусы, SLA и маршруты помогают команде не терять контекст.",
    icon: Workflow,
  },
  {
    title: "CRM-интеграции",
    description: "Заявки можно связывать с клиентами, сделками и внутренними процессами.",
    icon: Network,
  },
  {
    title: "Аналитика обращений",
    description: "Дашборды показывают нагрузку, темы, скорость реакции и узкие места.",
    icon: BarChart3,
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Возможности"
          title="AI берет первую линию на себя"
          description="Сервис собирает обращения из ключевых каналов, понимает намерение клиента и помогает оператору быстрее закрывать задачи."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group rounded-lg border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/10 backdrop-blur-xl transition hover:border-cyan/45 hover:bg-white/[0.08]"
            >
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-accent to-cyan text-white shadow-glow">
                <feature.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
