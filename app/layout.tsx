import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const viewport: Viewport = {
  themeColor: "#0B1020",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI-Helpdesk — Первая линия поддержки бизнеса",
    template: "%s | AI-Helpdesk",
  },
  description:
    "Интеллектуальный AI-ассистент для автоматизации обработки обращений, заявок и поддержки клиентов.",
  applicationName: "AI-Helpdesk",
  keywords: [
    "AI Helpdesk",
    "автоматизация поддержки",
    "AI ассистент",
    "заявки клиентов",
    "CRM интеграции",
  ],
  authors: [{ name: "AI-Helpdesk" }],
  creator: "AI-Helpdesk",
  openGraph: {
    title: "AI-Helpdesk — Первая линия поддержки бизнеса",
    description:
      "AI-сервис для обработки обращений, маршрутизации заявок и поддержки клиентов 24/7.",
    url: siteUrl,
    siteName: "AI-Helpdesk",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AI-Helpdesk dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-Helpdesk — Первая линия поддержки бизнеса",
    description:
      "Интеллектуальная первая линия поддержки для бизнеса, заявок и клиентских обращений.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.variable} bg-background font-sans text-text antialiased`}>
        {children}
      </body>
    </html>
  );
}
