import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { sanitizeLeadInput } from "@/lib/sanitize";
import { leadInputSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "anonymous";

  const limit = rateLimit(`lead:${ip}`, 5, 60_000);

  if (!limit.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Слишком много запросов. Попробуйте отправить заявку позже.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil(limit.retryAfter / 1000).toString(),
        },
      },
    );
  }

  try {
    const body = await request.json();
    const sanitized = sanitizeLeadInput(body);
    const parsed = leadInputSchema.safeParse(sanitized);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Проверьте корректность заполнения формы.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const lead = await prisma.lead.create({
      data: parsed.data,
      select: {
        id: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Заявка отправлена. Мы свяжемся с вами в ближайшее время.",
        lead,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[POST /api/leads]", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Не удалось отправить заявку. Попробуйте еще раз.",
      },
      { status: 500 },
    );
  }
}
