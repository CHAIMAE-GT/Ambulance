import { useId, useMemo, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { postReview } from "@/lib/reviews-fns";
import {
  REVIEW_MAX_COMMENT,
  REVIEW_MIN_COMMENT,
  formatReviewDate,
  type PublicReview,
} from "@/lib/reviews";
import { services } from "@/lib/site";
import { servicesAr } from "@/lib/content-ar";
import { reviewCopy } from "@/components/reviews-copy";

type Lang = "fr" | "ar";

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={`size-4 ${value <= rating ? "fill-red text-red" : "text-line"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function ReviewCard({ review, lang }: { review: PublicReview; lang: Lang }) {
  const copy = reviewCopy[lang];
  return (
    <article className="card flex h-full flex-col gap-3 p-6">
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} />
        <time className="text-xs text-muted" dateTime={review.publishedAt}>
          {formatReviewDate(review.publishedAt, lang)}
        </time>
      </div>
      <p className="text-[0.95rem] leading-relaxed text-navy">{review.comment}</p>
      <div className="mt-auto text-sm">
        <p className="font-semibold text-navy">{review.displayName}</p>
        <p className="text-xs text-muted">
          {review.service ? `${review.service} · ` : ""}
          {copy.pendingNote}
        </p>
      </div>
    </article>
  );
}

export function ReviewForm({ lang, storageReady }: { lang: Lang; storageReady: boolean }) {
  const copy = reviewCopy[lang];
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const openedAt = useMemo(() => Date.now(), []);
  const formId = useId();
  const serviceOptions = lang === "ar" ? servicesAr : services;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = new FormData(event.currentTarget);
    setError(null);
    setState("sending");
    const result = await postReview({
      data: {
        lang,
        displayName: String(form.get("displayName") ?? ""),
        rating: Number(form.get("rating") ?? 0),
        comment: String(form.get("comment") ?? ""),
        service: String(form.get("service") ?? "") || null,
        showName: form.get("showName") === "on",
        consentPublish: form.get("consentPublish") === "on",
        honeypot: String(form.get("website") ?? ""),
        formOpenedAt: openedAt,
      },
    });
    if (result.ok) {
      setState("sent");
      return;
    }
    setState("idle");
    setError(copy.errors[result.code] ?? copy.errors.server_error);
  }

  if (!storageReady) {
    return (
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-navy">{copy.formTitle}</h2>
        <p className="mt-2 text-sm text-muted">{copy.errors.storage_unavailable}</p>
      </div>
    );
  }

  if (state === "sent") {
    return (
      <div className="card p-6" role="status" aria-live="polite">
        <h2 className="text-lg font-semibold text-navy">{copy.successTitle}</h2>
        <p className="mt-2 text-sm text-muted">{copy.successText}</p>
        <button type="button" className="btn btn-line mt-4" onClick={() => setState("idle")}>
          {copy.another}
        </button>
      </div>
    );
  }

  return (
    <form className="card p-6" onSubmit={onSubmit} noValidate>
      <h2 className="text-lg font-semibold text-navy">{copy.formTitle}</h2>
      <p className="mt-2 text-sm text-muted">{copy.formIntro}</p>

      <div className="mt-5 grid gap-4">
        <div>
          <label htmlFor={`${formId}-name`} className="text-sm font-semibold text-navy">
            {copy.nameLabel} *
          </label>
          <input
            id={`${formId}-name`}
            name="displayName"
            required
            minLength={2}
            maxLength={40}
            autoComplete="nickname"
            className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2"
          />
          <p className="mt-1 text-xs text-muted">{copy.nameHint}</p>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">{copy.ratingLabel} *</legend>
          <div className="mt-2 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((value) => (
              <label key={value} className="group cursor-pointer" title={`${value}/5`}>
                <input
                  type="radio"
                  name="rating"
                  value={value}
                  required
                  className="peer sr-only"
                  onChange={() => setRating(value)}
                />
                <Star
                  className={`pointer-events-none size-7 transition ${value <= rating ? "fill-red text-red" : "text-line group-hover:text-red"}`}
                  aria-hidden
                />
                <span className="sr-only">{value}</span>
              </label>
            ))}
            <span className="ml-2 text-sm text-muted">{rating ? `${rating}/5` : ""}</span>
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${formId}-comment`} className="text-sm font-semibold text-navy">
            {copy.commentLabel} *
          </label>
          <textarea
            id={`${formId}-comment`}
            name="comment"
            required
            minLength={REVIEW_MIN_COMMENT}
            maxLength={REVIEW_MAX_COMMENT}
            rows={5}
            className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2"
          />
          <p className="mt-1 text-xs text-muted">{copy.commentHint}</p>
        </div>

        <div>
          <label htmlFor={`${formId}-service`} className="text-sm font-semibold text-navy">
            {copy.serviceLabel}
          </label>
          <select
            id={`${formId}-service`}
            name="service"
            defaultValue=""
            className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2"
          >
            <option value="">{copy.serviceNone}</option>
            {serviceOptions.map((service) => (
              <option key={service.slug} value={service.nav}>
                {service.nav}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-start gap-2 text-sm text-navy">
          <input type="checkbox" name="consentPublish" required className="mt-1 size-4" />
          <span>{copy.consentPublish} *</span>
        </label>
        <label className="flex items-start gap-2 text-sm text-navy">
          <input type="checkbox" name="showName" className="mt-1 size-4" />
          <span>{copy.consentName}</span>
        </label>

        {/* Pot de miel : hors écran, jamais rempli par un humain. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={`${formId}-website`}>Website</label>
          <input id={`${formId}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {error ? (
          <p className="rounded-xl bg-paper px-3 py-2 text-sm text-red" role="alert">
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn btn-red" disabled={state === "sending"}>
            {state === "sending" ? copy.sending : copy.submit}
          </button>
          <p className="max-w-sm text-xs text-muted">{copy.privacy}</p>
        </div>
      </div>
    </form>
  );
}
