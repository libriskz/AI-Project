# AI-Helpdesk: Первая линия поддержки

Production-ready учебный web-проект: современный landing page, API для заявок, Prisma ORM и PostgreSQL.

## Стек

- Next.js 15, App Router, React 19, TypeScript
- TailwindCSS, Framer Motion, Lucide Icons
- React Hook Form + Zod
- Next.js Route Handler `POST /api/leads`
- Prisma ORM + PostgreSQL
- ESLint, Prettier, dotenv-compatible `.env`

## Быстрый запуск

1. Установите зависимости:

```bash
npm install
```

2. Создайте `.env` на основе примера:

```bash
cp .env.example .env
```

В PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Укажите строку подключения PostgreSQL:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ai_helpdesk?schema=public"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

4. Примените миграцию и сгенерируйте Prisma Client:

```bash
npm run prisma:migrate
```

5. Запустите проект:

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## API

### `POST /api/leads`

Принимает JSON:

```json
{
  "name": "Анна Иванова",
  "company": "Acme Support",
  "email": "anna@company.ru",
  "phone": "+7 900 000-00-00",
  "business": "SaaS",
  "message": "Хотим автоматизировать первичную обработку клиентских обращений."
}
```

Возвращает:

```json
{
  "ok": true,
  "message": "Заявка отправлена. Мы свяжемся с вами в ближайшее время.",
  "lead": {
    "id": "cl...",
    "createdAt": "2026-05-19T..."
  }
}
```

## Безопасность

- Клиентская и серверная валидация через Zod
- Нормализация и базовая sanitization входных данных
- In-memory rate limit: 5 заявок в минуту на IP
- Унифицированная обработка ошибок

Для production с несколькими инстансами лучше заменить in-memory rate limit на Redis или managed rate limiter.

## Структура

```text
app/
  api/leads/route.ts
  layout.tsx
  page.tsx
components/
lib/
prisma/
  migrations/
  schema.prisma
public/
styles/
types/
```

## Полезные команды

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run format
npm run prisma:studio
npm run prisma:deploy
```
