import { z } from "zod";

const optionalString = (max: number) =>
  z.preprocess(
    (value) => {
      if (typeof value === "string" && value.trim().length === 0) {
        return undefined;
      }

      return value;
    },
    z.string().trim().max(max, `Не более ${max} символов`).optional(),
  );

export const leadInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Введите имя")
    .max(120, "Имя слишком длинное"),
  company: optionalString(160),
  email: z
    .string()
    .trim()
    .min(1, "Введите email")
    .email("Введите корректный email")
    .max(254, "Email слишком длинный"),
  phone: optionalString(40),
  business: optionalString(80),
  message: z
    .string()
    .trim()
    .min(20, "Сообщение должно быть не короче 20 символов")
    .max(2000, "Сообщение слишком длинное"),
});
