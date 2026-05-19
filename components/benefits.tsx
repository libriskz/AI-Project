"use client";

import { motion } from "framer-motion";
import { Clock3, Coins, Gauge, Moon, TrendingDown } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionHeader } from "@/components/section-header";

const benefits = [
  { title: "Снижение нагрузки на сотрудников", icon: TrendingDown },
  { title: "Быстрая обработка обращений", icon: Gauge },
  { title: "24/7 поддержка", icon: Moon },
  { title: "Масштабируемость", icon: Clock3 },
  { title: "Экономия бюджета", icon: Coins },
];

export function Benefits() {
  return (
    <section id="benefits" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Преимущества"
          title="Поддержка работает быстрее, команда дышит свободнее"
          description="AI-Helpdesk закрывает рутину первой линии, чтобы специалисты занимались сложными кейсами и качеством сервиса."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.1] to-white/[0.03] p-8 shadow-2xl shadow-black/20 backdrop-blur-xl"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-cyan">Impact</p>
            <p className="mt-5 text-5xl font-semibold text-white">до 62%</p>
            <p className="mt-4 leading-7 text-slate-300">
              меньше ручной сортировки обращений при подключении автоматической
              классификации, приоритетов и кратких резюме для оператора.
            </p>
            <div className="mt-8 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-cyan"
                initial={{ width: 0 }}
                whileInView={{ width: "62%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={fadeUp}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl transition hover:border-cyan/45"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <p className="font-semibold text-white">{benefit.title}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
