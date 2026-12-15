import { z } from "zod";

/** Statuts de modération : seuls les avis `approved` sont publics. */
export const REVIEW_STATUSES = ["pending", "approved", "rejected", "flagged"] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export const REVIEW_MIN_COMMENT = 40;
export const REVIEW_MAX_COMMENT = 1200;
export const REVIEW_MAX_NAME = 40;
export const REVIEW_RATE_LIMIT_PER_HOUR = 5;

/** Avis tel qu'exposé publiquement (aucune donnée de modération interne). */
export type PublicReview = {
  id: string;
  displayName: string;
  rating: number;
  comment: string;
  service: string | null;
  publishedAt: string;
  showName: boolean;
};

/** Avis tel qu'exposé à la modération. */
export type ModeratedReview = PublicReview & {
  lang: "fr" | "ar";
  status: ReviewStatus;
  createdAt: string;
  moderationNote: string | null;
};

export type SubmitReviewResult =
  | { ok: true }
  | { ok: false; code: SubmitReviewErrorCode };

export type SubmitReviewErrorCode =
  | "invalid"
  | "too_fast"
  | "honeypot"
  | "rate_limited"
  | "storage_unavailable"
  | "already_submitted"
  | "server_error";

export const submitReviewSchema = z.object({
  lang: z.enum(["fr", "ar"]),
  displayName: z.string().trim().min(2).max(REVIEW_MAX_NAME),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(REVIEW_MIN_COMMENT).max(REVIEW_MAX_COMMENT),
  service: z.string().trim().max(80).optional().nullable(),
  showName: z.boolean(),
  consentPublish: z.boolean(),
  // Champs techniques du formulaire, jamais affichés.
  honeypot: z.string().max(200).optional(),
  formOpenedAt: z.coerce.number().int().nonnegative().optional(),
});

export type SubmitReviewInput = z.infer<typeof submitReviewSchema>;

/**
 * Ce qu'un avis ne doit jamais contenir : lien, e-mail ou téléphone. Le premier
 * protège des fermes de liens, les deux autres évitent de publier les
 * coordonnées d'un patient par accident.
 */
const URL_PATTERN = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(?:com|ma|fr|net|org|info|xyz|top)\b)/i;
const EMAIL_PATTERN = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
// Un numéro = au moins 9 chiffres dans un même groupe. Le seuil évite de
// refuser une date, un horaire ou « 24h/24 » écrit dans un avis.
const PHONE_CANDIDATE = /\+?\d[\d\s.\-()]{7,}\d/g;
const DATE_PATTERN = /\b\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?)?Z?\b/g;

function looksLikePhone(text: string): boolean {
  const withoutDates = text.replace(DATE_PATTERN, " ");
  return (withoutDates.match(PHONE_CANDIDATE) ?? []).some(
    (candidate) => (candidate.match(/\d/g) ?? []).length >= 9,
  );
}

/** Nettoie le texte libre : pas de balise, pas d'espaces multiples. */
export function cleanText(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    // eslint-disable-next-line no-control-regex -- on nettoie justement les caractères de contrôle
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type ContentCheck = { ok: true } | { ok: false; reason: "link" | "email" | "phone" | "repetition" };

export function checkReviewContent(comment: string, displayName: string): ContentCheck {
  const text = `${comment} ${displayName}`;
  if (URL_PATTERN.test(text)) return { ok: false, reason: "link" };
  if (EMAIL_PATTERN.test(text)) return { ok: false, reason: "email" };
  if (looksLikePhone(text.replace(/\b(?:15|141|19|177)\b/g, " "))) return { ok: false, reason: "phone" };
  // « aaaaaaaa » ou « !!!!!! » : au moins 12 caractères identiques d'affilée.
  if (/(.)\1{11,}/.test(comment)) return { ok: false, reason: "repetition" };
  return { ok: true };
}

/** Date ISO -> « 12 décembre 2026 » / « 12 دجنبر 2026 ». */
const MONTHS_FR = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

export function formatReviewDate(iso: string, lang: "fr" | "ar"): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const day = date.getUTCDate();
  const month = date.getUTCMonth();
  const year = date.getUTCFullYear();
  if (lang === "ar") return `${day}/${String(month + 1).padStart(2, "0")}/${year}`;
  return `${day} ${MONTHS_FR[month]} ${year}`;
}
