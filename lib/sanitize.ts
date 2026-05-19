const TEXT_LIMITS = {
  name: 120,
  company: 160,
  email: 254,
  phone: 40,
  business: 80,
  message: 2000,
} as const;

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return value;
  }

  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function optionalText(value: unknown, maxLength: number) {
  const cleaned = cleanText(value, maxLength);

  if (typeof cleaned === "string" && cleaned.length === 0) {
    return undefined;
  }

  return cleaned;
}

export function sanitizeLeadInput(input: unknown) {
  if (!input || typeof input !== "object") {
    return {};
  }

  const data = input as Record<string, unknown>;

  return {
    name: cleanText(data.name, TEXT_LIMITS.name),
    company: optionalText(data.company, TEXT_LIMITS.company),
    email:
      typeof data.email === "string"
        ? cleanText(data.email.toLowerCase(), TEXT_LIMITS.email)
        : data.email,
    phone: optionalText(data.phone, TEXT_LIMITS.phone),
    business: optionalText(data.business, TEXT_LIMITS.business),
    message: cleanText(data.message, TEXT_LIMITS.message),
  };
}
