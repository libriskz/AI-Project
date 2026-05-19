import { Bot, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white shadow-glow">
            <Bot className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-white">AI-Helpdesk</p>
            <p className="text-sm text-slate-400">Первая линия поддержки бизнеса</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            aria-label="Email"
            href="mailto:hello@ai-helpdesk.local"
            className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/60 hover:text-white"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            aria-label="LinkedIn"
            href="https://www.linkedin.com"
            className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/60 hover:text-white"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            aria-label="GitHub"
            href="https://github.com"
            className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/60 hover:text-white"
          >
            <Github className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
