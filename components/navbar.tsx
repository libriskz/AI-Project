import { Bot, Github, Linkedin } from "lucide-react";

const navItems = [
  { label: "Возможности", href: "#features" },
  { label: "Процесс", href: "#workflow" },
  { label: "Преимущества", href: "#benefits" },
  { label: "Заявка", href: "#lead" },
];

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-white/[0.06] px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-5">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-white shadow-glow">
            <Bot className="h-5 w-5" aria-hidden />
          </span>
          <span>AI-Helpdesk</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            aria-label="LinkedIn"
            href="https://www.linkedin.com"
            className="hidden rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/60 hover:text-white sm:inline-flex"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            aria-label="GitHub"
            href="https://github.com"
            className="hidden rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-cyan/60 hover:text-white sm:inline-flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#lead"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.03] hover:bg-cyan"
          >
            Заявка
          </a>
        </div>
      </nav>
    </header>
  );
}
