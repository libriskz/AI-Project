"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import type { LeadInput } from "@/types/lead";
import { leadInputSchema } from "@/lib/validators";

type SubmitState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const businessOptions = [
  "E-commerce",
  "SaaS",
  "Образование",
  "Медицина",
  "Финансы",
  "Другое",
];

export function LeadFormSection() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
    message: "",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadInputSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      business: "",
      message: "",
    },
  });

  async function onSubmit(values: LeadInput) {
    setSubmitState({ status: "idle", message: "" });

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const payload = (await response.json()) as { message?: string };

    if (!response.ok) {
      setSubmitState({
        status: "error",
        message: payload.message ?? "Не удалось отправить заявку.",
      });
      return;
    }

    setSubmitState({
      status: "success",
      message: payload.message ?? "Заявка отправлена.",
    });
    reset();
  }

  return (
    <section id="lead" className="px-4 py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan">
            Заявка
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-5xl">
            Покажем, как AI-Helpdesk подойдет вашему бизнесу
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Оставьте контакты и кратко опишите задачу. Данные формы проходят
            клиентскую и серверную валидацию, затем сохраняются в PostgreSQL.
          </p>

          <div className="mt-8 grid gap-3">
            {["Безопасная обработка данных", "Ответ в течение рабочего дня", "Готовность к CRM-интеграциям"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3 text-slate-200"
                >
                  <CheckCircle2 className="h-5 w-5 text-cyan" />
                  {item}
                </div>
              ),
            )}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-lg border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Имя" error={errors.name?.message}>
              <input
                {...register("name")}
                autoComplete="name"
                placeholder="Анна Иванова"
                className="input"
              />
            </Field>

            <Field label="Компания" error={errors.company?.message}>
              <input
                {...register("company")}
                autoComplete="organization"
                placeholder="Acme Support"
                className="input"
              />
            </Field>

            <Field label="Email" error={errors.email?.message}>
              <input
                {...register("email")}
                autoComplete="email"
                type="email"
                placeholder="hello@company.ru"
                className="input"
              />
            </Field>

            <Field label="Телефон" error={errors.phone?.message}>
              <input
                {...register("phone")}
                autoComplete="tel"
                placeholder="+7 900 000-00-00"
                className="input"
              />
            </Field>

            <Field label="Тип бизнеса" error={errors.business?.message}>
              <select {...register("business")} className="input">
                <option value="">Выберите тип</option>
                {businessOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <div className="mb-3 h-3 w-24 animate-pulse rounded-full bg-white/10" />
              <div className="space-y-2">
                <div className="h-2 rounded-full bg-white/10" />
                <div className="h-2 w-4/5 rounded-full bg-white/10" />
                <div className="h-2 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          </div>

          <Field label="Сообщение" error={errors.message?.message} className="mt-5">
            <textarea
              {...register("message")}
              rows={5}
              placeholder="Расскажите, какие обращения нужно автоматизировать..."
              className="input min-h-36 resize-y"
            />
          </Field>

          {submitState.status !== "idle" && (
            <div
              className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
                submitState.status === "success"
                  ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                  : "border-red-400/30 bg-red-400/10 text-red-200"
              }`}
              role="status"
            >
              {submitState.status === "success" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <span>{submitState.message}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent to-cyan px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Отправляем...
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                Отправить заявку
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-red-300">{error}</span> : null}
    </label>
  );
}
