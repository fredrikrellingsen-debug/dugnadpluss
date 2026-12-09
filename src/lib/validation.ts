import { z } from 'zod';

export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export function sanitizeSingleLine(input: string): string {
  return sanitizeText(input)
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email('Skriv inn en gyldig e-postadresse.')
    .max(150, 'E-postadressen er for lang.')
    .transform((v) => v.toLowerCase()),
  password: z
    .string()
    .min(4, 'Passord må være minst 4 tegn.')
    .max(128, 'Passordet er for langt.'),
});

export const orderItemInputSchema = z.object({
  productId: z.string().trim().min(1, 'Velg et produkt.').max(100),
  quantity: z.coerce
    .number()
    .int('Antall må være et heltall.')
    .min(1, 'Antall må være minst 1.')
    .max(200, 'Maks 200 pakker per varelinje.'),
});

export const createOrderSchema = z.object({
  source: z.literal('WEB_LINK').optional().default('WEB_LINK'),
  sellerSlug: z.string().trim().min(1, 'Ugyldig selgerlenke.').max(120),
  buyerName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Skriv inn ditt fulle navn (minst 2 tegn).')
        .max(100, 'Navnet kan ikke være lengre enn 100 tegn.')
    ),
  buyerEmail: z
    .string()
    .trim()
    .email('Skriv inn en gyldig e-postadresse.')
    .max(150, 'E-postadressen er for lang.')
    .transform((v) => v.toLowerCase()),
  buyerPhone: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(6, 'Skriv inn et gyldig telefonnummer.')
        .max(30, 'Telefonnummeret er for langt.')
    ),
  deliveryNote: z
    .string()
    .max(500, 'Leveringsmerknad kan ikke være lengre enn 500 tegn.')
    .optional()
    .default('')
    .transform(sanitizeText),
  items: z
    .array(orderItemInputSchema)
    .min(1, 'Velg minst ett produkt før du sender bestillingen.')
    .max(20, 'For mange varelinjer i samme bestilling.'),
  website: z.string().max(200).optional(),
});

export const createManualOrderSchema = z.object({
  source: z.literal('MANUAL'),
  sellerId: z.string().trim().min(1).max(100).optional(),
  buyerName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Skriv inn kjøperens navn (minst 2 tegn).')
        .max(100, 'Navnet er for langt.')
    ),
  buyerEmail: z
    .union([
      z.literal(''),
      z
        .string()
        .trim()
        .email('Skriv inn en gyldig e-postadresse.')
        .max(150)
        .transform((v) => v.toLowerCase()),
    ])
    .optional()
    .default(''),
  buyerPhone: z
    .string()
    .max(30, 'Telefonnummeret er for langt.')
    .optional()
    .default('')
    .transform(sanitizeSingleLine),
  deliveryNote: z
    .string()
    .max(500, 'Merknaden er for lang.')
    .optional()
    .default('')
    .transform(sanitizeText),
  items: z
    .array(orderItemInputSchema)
    .min(1, 'Velg minst ett produkt.')
    .max(20, 'For mange varelinjer i samme registrering.'),
});

export const createSellerSchema = z.object({
  childName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Barnets navn må være minst 2 tegn.')
        .max(80, 'Barnets navn er for langt.')
    ),
  name: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Kontaktpersonens navn må være minst 2 tegn.')
        .max(100, 'Kontaktpersonens navn er for langt.')
    ),
  email: z
    .string()
    .trim()
    .email('Skriv inn en gyldig e-postadresse.')
    .max(150)
    .transform((v) => v.toLowerCase()),
  password: z
    .string()
    .min(6, 'Passord må være minst 6 tegn.')
    .max(128, 'Passordet er for langt.')
    .optional()
    .default('dugnad2026'),
  personalMessage: z
    .string()
    .max(400, 'Personlig hilsen kan maks være 400 tegn.')
    .optional()
    .default('')
    .transform(sanitizeText),
});

export const updateTeamGoalSchema = z.object({
  goalAmount: z.coerce
    .number()
    .int('Sparemålet må være et heltall.')
    .min(1000, 'Sparemålet må være minst 1 000 kr.')
    .max(5000000, 'Sparemålet kan ikke overstige 5 000 000 kr.'),
});

export const createLeadSchema = z.object({
  teamName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Skriv inn navn på lag, klasse eller forening.')
        .max(120, 'Lagnavnet er for langt.')
    ),
  contactName: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Skriv inn navn på kontaktperson.')
        .max(100, 'Navnet er for langt.')
    ),
  email: z
    .string()
    .trim()
    .email('Skriv inn en gyldig e-postadresse.')
    .max(150)
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(6, 'Skriv inn et gyldig telefonnummer.')
        .max(30, 'Telefonnummeret er for langt.')
    ),
  memberCount: z.coerce
    .number()
    .int('Antall deltakere må være et heltall.')
    .min(1, 'Minst 1 deltaker.')
    .max(1000, 'Maks 1 000 deltakere.'),
  goalAmount: z.coerce
    .number()
    .int('Sparemål må være et heltall.')
    .min(1000, 'Sparemålet må være minst 1 000 kr.')
    .max(5000000, 'Sparemålet er for høyt.'),
  message: z
    .string()
    .max(1000, 'Meldingen kan maks være 1 000 tegn.')
    .optional()
    .default('')
    .transform(sanitizeText),
  website: z.string().max(200).optional(),
});
