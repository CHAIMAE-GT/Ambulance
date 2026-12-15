import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { z } from "zod";
import type { ModeratedReview, PublicReview, ReviewStatus, SubmitReviewResult } from "@/lib/reviews";

/**
 * Server functions des avis : point d'entrée unique côté client. Chaque handler
 * importe dynamiquement `reviews.server` pour que `@/lib/db` ne parte jamais
 * dans le bundle navigateur.
 */

const langSchema = z.enum(["fr", "ar"]);
const sessionSchema = z.string().min(20).max(2000);

export const getApprovedReviews = createServerFn({ method: "GET" })
  .validator((lang: unknown) => langSchema.parse(lang))
  .handler(async ({ data: lang }): Promise<{ reviews: PublicReview[]; storageReady: boolean }> => {
    const { listApprovedReviews, reviewsStorageReady } = await import("@/lib/reviews.server");
    const [reviews, storageReady] = [await listApprovedReviews(lang), reviewsStorageReady()];
    return { reviews, storageReady };
  });

export const postReview = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SubmitReviewResult> => {
    const { requestIdentity, submitReview } = await import("@/lib/reviews.server");
    try {
      return await submitReview(data, requestIdentity(getRequestHeaders() as unknown as Headers));
    } catch (error) {
      console.error("[avis] envoi impossible", error);
      return { ok: false, code: "server_error" };
    }
  });

/* ------------------------------------------------------------------- admin */

export const getReviewAdminState = createServerFn({ method: "POST" })
  .validator((session: unknown) => (session === null ? null : sessionSchema.parse(session)))
  .handler(
    async ({
      data: session,
    }): Promise<{ authenticated: boolean; configured: boolean; reviews: ModeratedReview[] }> => {
      const { adminListReviews, reviewsAdminConfigured, verifyAdminSession } = await import("@/lib/reviews.server");
      const configured = reviewsAdminConfigured();
      const authenticated = configured && (await verifyAdminSession(session));
      if (!authenticated) return { authenticated: false, configured, reviews: [] };
      return { authenticated, configured, reviews: await adminListReviews("all") };
    },
  );

export const loginReviewAdmin = createServerFn({ method: "POST" })
  .validator((password: unknown) => z.string().max(200).parse(password))
  .handler(async ({ data: password }): Promise<{ ok: boolean; session?: string; code?: string }> => {
    const { adminLogin, createAdminSession } = await import("@/lib/reviews.server");
    const result = await adminLogin(password);
    if (!result.ok) return result;
    return { ok: true, session: await createAdminSession() };
  });

const moderationSchema = z.object({
  session: sessionSchema,
  id: z.string().min(8).max(80),
  status: z.enum(["pending", "approved", "rejected", "flagged"]),
  note: z.string().max(500).optional().nullable(),
});

export const moderateReview = createServerFn({ method: "POST" })
  .validator((input: unknown) => moderationSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { adminSetStatus, verifyAdminSession } = await import("@/lib/reviews.server");
    if (!(await verifyAdminSession(data.session))) return { ok: false };
    const status: ReviewStatus = data.status;
    return { ok: await adminSetStatus(data.id, status, data.note ?? null) };
  });

const deleteSchema = z.object({ session: sessionSchema, id: z.string().min(8).max(80) });

export const deleteReview = createServerFn({ method: "POST" })
  .validator((input: unknown) => deleteSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { adminDeleteReview, verifyAdminSession } = await import("@/lib/reviews.server");
    if (!(await verifyAdminSession(data.session))) return { ok: false };
    return { ok: await adminDeleteReview(data.id) };
  });
