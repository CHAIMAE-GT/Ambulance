/**
 * Couche serveur des avis clients. Aucun import de ce fichier ne doit atteindre
 * le navigateur : `@/lib/db` refuse de s'initialiser côté client.
 */
import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { dbSource, getSql } from "@/lib/db";
import { createAttemptLimiter } from "@/lib/login-rate-limit";
import {
  REVIEW_RATE_LIMIT_PER_HOUR,
  checkReviewContent,
  cleanText,
  submitReviewSchema,
  type ModeratedReview,
  type PublicReview,
  type ReviewStatus,
  type SubmitReviewErrorCode,
} from "@/lib/reviews";

const ADMIN_SESSION_HOURS = 12;
const adminLoginLimiter = createAttemptLimiter();

/** Jeton d'administration, fourni par variable d'environnement uniquement. */
function adminToken(): string | null {
  const token = process.env.REVIEWS_ADMIN_TOKEN?.trim();
  // Un jeton court serait devinable : on refuse de démarrer l'admin sans lui.
  if (!token || token.length < 24) return null;
  return token;
}

function adminKey(token: string): Uint8Array {
  return new Uint8Array(createHash("sha256").update(`tamuda-avis:${token}`).digest());
}

/** `true` quand un stockage durable existe pour les avis. */
export function reviewsStorageReady(): boolean {
  // Sans DATABASE_URL, le repli PGLite vit en mémoire par instance (et n'existe
  // pas du tout dans un build de production) : les avis seraient perdus. On
  // préfère l'annoncer au visiteur que d'encaisser des avis fantômes.
  if (dbSource === "neon") return true;
  return process.env.NODE_ENV !== "production" && !process.env.VERCEL;
}

export function reviewsAdminConfigured(): boolean {
  return adminToken() !== null;
}

function hashSubmitter(ip: string, userAgent: string): string {
  const salt = process.env.REVIEWS_SALT?.trim() || adminToken() || "tamuda-avis-local";
  return createHash("sha256").update(`${salt}|${ip}|${userAgent}`).digest("hex");
}

export function requestIdentity(headers: Headers): { ip: string; userAgent: string } {
  const forwarded = headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || headers.get("x-real-ip") || "0.0.0.0";
  const userAgent = (headers.get("user-agent") ?? "").slice(0, 200);
  return { ip, userAgent };
}

type ReviewRow = {
  id: string;
  created_at: string | Date;
  lang: "fr" | "ar";
  display_name: string;
  rating: number;
  comment: string;
  service: string | null;
  show_name: boolean;
  status: ReviewStatus;
  moderation_note: string | null;
};

function toPublic(row: ReviewRow): PublicReview {
  return {
    id: row.id,
    // Le nom n'est publié que si le client y a consenti ; sinon un prénom
    // générique est affiché, sans jamais rendre l'avis anonyme faux.
    displayName: row.show_name ? row.display_name : "Client TAMUDA INJAD",
    rating: Number(row.rating),
    comment: row.comment,
    service: row.service,
    publishedAt: new Date(row.created_at).toISOString(),
    showName: row.show_name,
  };
}

export async function listApprovedReviews(lang: "fr" | "ar", limit = 24): Promise<PublicReview[]> {
  if (!reviewsStorageReady()) return [];
  try {
    return await readApprovedReviews(lang, limit);
  } catch (error) {
    // Une base indisponible ne doit pas casser la page : la liste reste vide et
    // le formulaire affiche son message. L'erreur part dans les journaux.
    console.error("[avis] lecture impossible", error);
    return [];
  }
}

async function readApprovedReviews(lang: "fr" | "ar", limit: number): Promise<PublicReview[]> {
  const sql = await getSql();
  const rows = await sql<ReviewRow>`
    select id, created_at, lang, display_name, rating, comment, service, show_name, status, moderation_note
    from reviews
    where status = 'approved' and lang = ${lang}
    order by created_at desc
    limit ${Math.min(Math.max(limit, 1), 60)}
  `;
  return rows.map(toPublic);
}

export async function submitReview(
  rawInput: unknown,
  identity: { ip: string; userAgent: string },
): Promise<{ ok: true } | { ok: false; code: SubmitReviewErrorCode }> {
  if (!reviewsStorageReady()) return { ok: false, code: "storage_unavailable" };

  const parsed = submitReviewSchema.safeParse(rawInput);
  if (!parsed.success) return { ok: false, code: "invalid" };
  const input = parsed.data;

  // 1. Pot de miel : un humain ne le remplit jamais.
  if (input.honeypot && input.honeypot.trim() !== "") return { ok: false, code: "honeypot" };
  // 2. Formulaire rempli en moins de 4 s : robot.
  if (input.formOpenedAt && Date.now() - input.formOpenedAt < 4000) return { ok: false, code: "too_fast" };
  // 3. Consentement à publier obligatoire ; le nom est un choix séparé.
  if (!input.consentPublish) return { ok: false, code: "invalid" };

  const comment = cleanText(input.comment);
  const displayName = cleanText(input.displayName);
  const service = input.service ? cleanText(input.service).slice(0, 80) : null;

  if (comment.length < 40 || displayName.length < 2) return { ok: false, code: "invalid" };
  if (!checkReviewContent(comment, displayName).ok) return { ok: false, code: "invalid" };

  const submitterHash = hashSubmitter(identity.ip, identity.userAgent);
  let sql;
  try {
    sql = await getSql();
  } catch (error) {
    console.error("[avis] base indisponible", error);
    return { ok: false, code: "storage_unavailable" };
  }

  // 4. Limitation d'envoi par visiteur, sur une heure glissante.
  const recent = await sql<{ count: number }>`
    select count(*)::int as count from reviews
    where submitter_hash = ${submitterHash} and created_at > now() - interval '1 hour'
  `;
  if ((recent[0]?.count ?? 0) >= REVIEW_RATE_LIMIT_PER_HOUR) return { ok: false, code: "rate_limited" };

  // 5. Même commentaire déjà envoyé : on ignore silencieusement le doublon.
  const duplicate = await sql<{ count: number }>`
    select count(*)::int as count from reviews
    where submitter_hash = ${submitterHash} and comment = ${comment}
  `;
  if ((duplicate[0]?.count ?? 0) > 0) return { ok: false, code: "already_submitted" };

  await sql`
    insert into reviews (id, lang, display_name, rating, comment, service, show_name, consent_publish, status, submitter_hash)
    values (${randomUUID()}, ${input.lang}, ${displayName}, ${input.rating}, ${comment}, ${service},
            ${input.showName}, ${input.consentPublish}, 'pending', ${submitterHash})
  `;
  return { ok: true };
}

/* ---------------------------------------------------------------- modération */

export async function adminLogin(password: string): Promise<{ ok: boolean; code?: string }> {
  const token = adminToken();
  if (!token) return { ok: false, code: "admin_not_configured" };
  if (adminLoginLimiter.isLocked()) return { ok: false, code: "rate_limited" };
  const given = createHash("sha256").update(password ?? "").digest();
  const expected = createHash("sha256").update(token).digest();
  if (!timingSafeEqual(given, expected)) {
    adminLoginLimiter.recordFailure();
    return { ok: false, code: "invalid_credentials" };
  }
  adminLoginLimiter.recordSuccess();
  return { ok: true };
}

/**
 * Jeton de session admin. Il n'est pas posé en cookie : les appels de server
 * functions ne transportent pas le cookie de façon fiable (vérifié en dev :
 * en-tête Cookie absent), donc la session voyage dans le corps de chaque appel,
 * après vérification côté serveur, et le client la garde en sessionStorage.
 */
export async function createAdminSession(): Promise<string> {
  const token = adminToken();
  if (!token) throw new Error("admin_not_configured");
  return new SignJWT({ role: "avis-admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_SESSION_HOURS}h`)
    .sign(adminKey(token));
}

export async function verifyAdminSession(session: string | undefined | null): Promise<boolean> {
  const token = adminToken();
  if (!token || !session) return false;
  try {
    const { payload } = await jwtVerify(session, adminKey(token));
    return payload.role === "avis-admin";
  } catch {
    return false;
  }
}

export async function adminListReviews(status: ReviewStatus | "all" = "pending"): Promise<ModeratedReview[]> {
  const sql = await getSql();
  const rows =
    status === "all"
      ? await sql<ReviewRow>`
          select id, created_at, lang, display_name, rating, comment, service, show_name, status, moderation_note
          from reviews order by created_at desc limit 200`
      : await sql<ReviewRow>`
          select id, created_at, lang, display_name, rating, comment, service, show_name, status, moderation_note
          from reviews where status = ${status} order by created_at desc limit 200`;
  return rows.map((row) => ({
    ...toPublic(row),
    lang: row.lang,
    status: row.status,
    createdAt: new Date(row.created_at).toISOString(),
    moderationNote: row.moderation_note,
  }));
}

export async function adminSetStatus(
  id: string,
  status: ReviewStatus,
  note?: string | null,
): Promise<boolean> {
  const sql = await getSql();
  const rows = await sql<{ id: string }>`
    update reviews
    set status = ${status},
        moderation_note = ${note?.slice(0, 500) ?? null},
        moderated_at = now(),
        updated_at = now()
    where id = ${id}
    returning id
  `;
  return rows.length > 0;
}

export async function adminDeleteReview(id: string): Promise<boolean> {
  const sql = await getSql();
  const rows = await sql<{ id: string }>`delete from reviews where id = ${id} returning id`;
  return rows.length > 0;
}
