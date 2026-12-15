import { useId, useMemo, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { postReview } from "@/lib/reviews-fns";
import {
  REVIEW_MAX_COMMENT,
  REVIEW_MIN_COMMENT,
  formatReviewDate,
  type PublicReview,
  type SubmitReviewErrorCode,
} from "@/lib/reviews";
import { services } from "@/lib/site";
import { servicesAr } from "@/lib/content-ar";

type Lang = "fr" | "ar";

export const reviewCopy = {
  fr: {
    title: "Ils nous font confiance — Avis de nos clients",
    intro:
      "Chaque avis est lu avant publication. Le site n’affiche que les avis vérifiés par TAMUDA INJAD : aucun avis n’est rédigé par l’entreprise.",
    emptyTitle: "Aucun avis publié pour l’instant.",
    emptyText:
      "Cette section s’ouvre avec les premiers retours reçus et vérifiés. Si vous avez été transporté par TAMUDA INJAD, vous pouvez partager votre expérience ci-dessous : il sera relu avant publication.",
    pendingNote: "Vérifié avant publication",
    formTitle: "Partager votre expérience",
    formIntro:
      "Votre avis sera relu avant d’apparaître sur le site. N’indiquez aucune information médicale, aucun nom de patient, aucun numéro de téléphone ni adresse e-mail.",
    nameLabel: "Nom ou pseudonyme",
    nameHint: "2 à 40 caractères. Vous choisissez ci-dessous s’il est affiché.",
    ratingLabel: "Votre note",
    commentLabel: "Votre commentaire",
    commentHint: `Entre ${REVIEW_MIN_COMMENT} et ${REVIEW_MAX_COMMENT} caractères.`,
    serviceLabel: "Type de service (facultatif)",
    serviceNone: "Je préfère ne pas préciser",
    consentPublish:
      "J’accepte que mon commentaire soit publié sur le site après vérification par TAMUDA INJAD.",
    consentName: "J’accepte que le nom ou pseudonyme saisi soit affiché à côté de mon avis (facultatif).",
    privacy:
      "Les champs marqués sont nécessaires pour traiter l’avis. Aucune donnée de santé n’est demandée. Voir la politique de confidentialité.",
    submit: "Envoyer mon avis",
    sending: "Envoi…",
    successTitle: "Merci, votre avis a été reçu.",
    successText:
      "Il n’apparaît pas encore sur le site : il sera relu avant publication. Aucune action supplémentaire n’est nécessaire.",
    another: "Envoyer un autre avis",
    errors: {
      invalid:
        "Le formulaire est incomplet ou contient un élément non autorisé (lien, e-mail, numéro de téléphone). Vérifiez les champs.",
      too_fast: "Envoi trop rapide. Merci de prendre le temps de rédiger votre avis.",
      honeypot: "Envoi refusé.",
      rate_limited: "Trop d’avis envoyés récemment depuis cet appareil. Réessayez plus tard.",
      storage_unavailable:
        "La réception des avis n’est pas encore activée sur ce site. En attendant, vous pouvez écrire à tamuda.injad@gmail.com.",
      already_submitted: "Cet avis a déjà été envoyé.",
      server_error: "L’envoi a échoué. Réessayez dans un instant ou écrivez à tamuda.injad@gmail.com.",
    } as Record<SubmitReviewErrorCode, string>,
  },
  ar: {
    title: "آراء عملائنا",
    intro:
      "كل رأي يُقرأ قبل نشره. لا يعرض الموقع إلا الآراء التي تحققت منها TAMUDA INJAD: لا رأي مكتوب من الشركة.",
    emptyTitle: "لا يوجد رأي منشور حاليًا.",
    emptyText:
      "هذا القسم يُفتح مع أول الآراء التي تصل ويتم التحقق منها. إذا نقلتكم TAMUDA INJAD، يمكنكم مشاركة تجربتكم أدناه، وسيُعاد قراءتها قبل النشر.",
    pendingNote: "تم التحقق قبل النشر",
    formTitle: "شاركوا تجربتكم",
    formIntro:
      "سيُقرأ رأيكم قبل ظهوره على الموقع. لا تكتبوا أي معلومة طبية، ولا اسم مريض، ولا رقم هاتف أو بريد إلكتروني.",
    nameLabel: "الاسم أو الاسم المستعار",
    ratingLabel: "تقييمكم",
    nameHint: "من 2 إلى 40 حرفًا. تختارون أدناه ما إذا كان يظهر.",
    commentLabel: "تعليقكم",
    commentHint: `بين ${REVIEW_MIN_COMMENT} و${REVIEW_MAX_COMMENT} حرفًا.`,
    serviceLabel: "نوع الخدمة (اختياري)",
    serviceNone: "أفضّل عدم التحديد",
    consentPublish: "أوافق على نشر تعليقي على الموقع بعد تحقق TAMUDA INJAD.",
    consentName: "أوافق على عرض الاسم أو الاسم المستعار بجانب رأيي (اختياري).",
    privacy: "الحقول المطلوبة ضرورية لمعالجة الرأي. لا تُطلب أي معطيات صحية. راجعوا سياسة الخصوصية.",
    submit: "إرسال رأيي",
    sending: "جارٍ الإرسال…",
    successTitle: "شكرًا، تم استلام رأيكم.",
    successText: "لا يظهر بعد على الموقع: ستتم قراءته قبل النشر. لا حاجة إلى أي إجراء آخر.",
    another: "إرسال رأي آخر",
    errors: {
      invalid:
        "الاستمارة ناقصة أو تحتوي على عنصر غير مسموح (رابط، بريد إلكتروني، رقم هاتف). تحققوا من الحقول.",
      too_fast: "الإرسال سريع جدًا. خذوا وقتكم في كتابة الرأي.",
      honeypot: "تم رفض الإرسال.",
      rate_limited: "تم إرسال آراء كثيرة من هذا الجهاز مؤخرًا. حاولوا لاحقًا.",
      storage_unavailable:
        "استقبال الآراء غير مُفعّل بعد على هذا الموقع. في الانتظار، يمكنكم الكتابة إلى tamuda.injad@gmail.com.",
      already_submitted: "تم إرسال هذا الرأي من قبل.",
      server_error: "فشل الإرسال. حاولوا بعد قليل أو اكتبوا إلى tamuda.injad@gmail.com.",
    } as Record<SubmitReviewErrorCode, string>,
  },
} as const;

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
