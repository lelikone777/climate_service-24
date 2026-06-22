import { z } from "zod";

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().or(z.literal(""));

export function getRussianPhoneDigits(value: string) {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("7")) return digits.slice(0, 11);
  if (digits.length === 10) return `7${digits}`;
  if (digits.startsWith("8")) return `7${digits.slice(1, 11)}`;
  return `7${digits.slice(0, 10)}`;
}

export function normalizeRussianPhone(value: string) {
  const digits = getRussianPhoneDigits(value);
  return /^7[3489]\d{9}$/.test(digits) ? `+${digits}` : null;
}

export function formatRussianPhone(value: string) {
  const digits = getRussianPhoneDigits(value);
  if (!digits) return "";

  const national = digits.slice(1);
  let result = "+7";
  if (national.length > 0) result += ` (${national.slice(0, 3)}`;
  if (national.length >= 3) result += ")";
  if (national.length > 3) result += ` ${national.slice(3, 6)}`;
  if (national.length > 6) result += `-${national.slice(6, 8)}`;
  if (national.length > 8) result += `-${national.slice(8, 10)}`;
  return result;
}

export const phoneSchema = z
  .string()
  .trim()
  .refine((value) => normalizeRussianPhone(value) !== null, {
    message: "Введите полный российский номер",
  });

export const leadFormSchema = z.object({
  name: optionalText(80),
  phone: phoneSchema,
  comment: optionalText(1000),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const leadPayloadSchema = leadFormSchema.extend({
  service: optionalText(300),
  pageUrl: optionalText(2000),
  city: optionalText(100),
  yclid: optionalText(200),
  clientId: optionalText(200),
  landingPage: optionalText(2000),
  referrer: optionalText(2000),
  firstTouchAt: optionalText(100),
  priceEstimate: z.number().nonnegative().max(100_000_000).optional(),
  utm: z.record(z.string(), z.string().max(500)).optional(),
  details: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
});

export type LeadFormData = z.infer<typeof leadFormSchema>;
export type LeadPayload = z.infer<typeof leadPayloadSchema>;
