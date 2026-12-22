import { Link } from "@tanstack/react-router";
import { ArrowRight, Navigation } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Breadcrumb, FaqList, JsonLd, SmartImg } from "@/components/blocks";
import { company, breadcrumbJsonLd, directionsUrl, mapEmbedUrl, siteUrl, webPageJsonLd, type Faq, type Service } from "@/lib/site";
import {
  contactAr,
  serviceJsonLdAr,
  servicesAr,
} from "@/lib/content-ar";

export function ArCtaBand() {
  return (
    <section className="bg-navy text-white" aria-labelledby="cta-final-ar">
      <div className="wrap grid gap-8 py-16 md:grid-cols-2 md:items-end">
        <div>
          <p className="eyebrow text-white before:bg-white">التحدث مع الشركة</p>
          <h2 id="cta-final-ar" className="display mt-3 text-5xl">
            ثلاثة أرقام، عنوان واحد، بريد إلكتروني واحد.
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            صِف الرحلة. تؤكد تمودة إنجاد (TAMUDA INJAD) ما يمكن تنظيمه. في حالة طارئة تهدد الحياة، اتصل أولًا بالرقم 15 أو 141.
          </p>
        </div>
        <div>
          <ul className="flex flex-col gap-1">
            {company.phones.map((phone) => (
              <li key={phone.tel}>
                <a href={`tel:${phone.tel}`} className="text-lg font-semibold tracking-tight text-white hover:text-white/80">
                  {phone.display}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${company.email}`} className="mt-3 inline-block text-white/80 underline underline-offset-4">
            {company.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic" data-magnetic>
              الاتصال
            </a>
            <Link to="/ar/contact" className="btn btn-ghost magnetic" data-magnetic>
              الكتابة
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArMapBlock() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-12">
      <div className="card overflow-hidden lg:col-span-7">
        <iframe
          title="الخريطة: تمودة إنجاد (TAMUDA INJAD)، شارع الحسن الثاني، حي رياض العشاق، تطوان"
          src={mapEmbedUrl}
          className="h-80 w-full border-0 lg:h-full lg:min-h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="card flex flex-col justify-between p-7 lg:col-span-5">
        <div>
          <p className="eyebrow">الموقع والوصول</p>
          <h2 className="display mt-3 text-4xl text-navy">تطوان، حي رياض العشاق</h2>
          <address className="mt-4 text-ink not-italic">
            {company.name}
            <br />
            شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق
            <br />
            تطوان، المغرب
          </address>
          <p className="mt-4 text-sm text-muted">
            يتبع المؤشر العنوان الرسمي، شارع الحسن الثاني، حي رياض العشاق. العمارة متلسي لا تظهر كمبنى منفصل في الخرائط
            العمومية: فتفتح الاتجاهات مع ذلك العنوان الكامل.
          </p>
        </div>
        <a href={directionsUrl} className="btn btn-navy magnetic mt-6 w-fit" data-magnetic target="_blank" rel="noreferrer">
          <Navigation className="size-4" aria-hidden />
          الحصول على الاتجاهات
        </a>
      </div>
    </div>
  );
}

export function ArServiceBody({ service }: { service: Service }) {
  const others = servicesAr.filter((item) => item.slug !== service.slug);
  return (
    <article>
      {siteUrl ? (
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "الرئيسية", url: `${siteUrl}/ar` },
            { name: "الخدمات", url: `${siteUrl}/ar/services` },
            { name: service.nav, url: `${siteUrl}/ar/services/${service.slug}` },
          ])}
        />
      ) : null}
      <JsonLd data={serviceJsonLdAr(service)} />
      <JsonLd
        data={webPageJsonLd({
          path: `/ar/services/${service.slug}`,
          name: service.title,
          description: service.description,
        })}
      />
      <header className="relative isolate overflow-hidden bg-navy text-white">
        <SmartImg
          src={service.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          width={1600}
          height={1000}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="wrap relative py-16 md:py-24">
          <Breadcrumb
            light
            items={[
              { label: "الرئيسية", to: "/ar" },
              { label: "الخدمات", to: "/ar/services" },
              { label: service.nav },
            ]}
          />
          <p className="eyebrow mt-6 text-white before:bg-white">خدمة معلَن عنها</p>
          <h1 className="display hero-rise mt-3 max-w-3xl text-5xl md:text-6xl">{service.title}</h1>
          <p className="hero-rise-2 mt-5 max-w-2xl text-lg text-white/85">{service.card}</p>
          <div className="hero-rise-3 mt-8 flex flex-wrap gap-3">
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic" data-magnetic>
              الاتصال
            </a>
            <Link to="/ar/contact" className="btn btn-ghost magnetic" data-magnetic>
              وصف الرحلة
            </Link>
          </div>
        </div>
      </header>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-12">
        <div className="prose-block lg:col-span-7">
          {service.intro.map((paragraph) => (
            <p key={paragraph} className="text-lg text-ink">
              {paragraph}
            </p>
          ))}
          {service.sections.map((section) => (
            <section key={section.heading} className="mt-10" data-reveal>
              <h2 className="display text-4xl text-navy">{section.heading}</h2>
              <div className="mt-4 space-y-3 text-ink">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.points ? (
                <ul className="mt-4 space-y-2">
                  {section.points.map((point) => (
                    <li key={point} className="border-l-2 border-red pl-3 text-ink">
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.steps ? (
                <ol className="mt-4 list-decimal space-y-2 pl-5">
                  {section.steps.map((step) => (
                    <li key={step} className="text-ink">
                      {step}
                    </li>
                  ))}
                </ol>
              ) : null}
            </section>
          ))}
        </div>
        <aside className="lg:col-span-5">
          <div className="card sticky top-28 overflow-hidden" data-reveal>
            <SmartImg
              src={service.image}
              alt={service.imageAlt}
              className="aspect-4/3 w-full object-cover"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <div className="p-5 text-sm text-muted">
              <p>{service.imageCaption ?? service.secondary?.caption ?? "صورة توضيحية، تختلف عن إمكانات الشركة."}</p>
              <div className="mt-4 border-t border-line pt-4">
                <p className="font-semibold text-navy">الاتصال بتمودة إنجاد (TAMUDA INJAD)</p>
                <ul className="mt-1 flex flex-col gap-1">
                  {company.phones.map((phone) => (
                    <li key={phone.tel}>
                      <a
                        href={`tel:${phone.tel}`}
                        className="text-lg font-semibold tracking-tight text-navy hover:text-red"
                      >
                        {phone.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>
      {service.secondary ? (
        <div className="wrap pb-4" data-reveal>
          <figure className="overflow-hidden">
            <SmartImg
              src={service.secondary.src}
              alt={service.secondary.alt}
              width={service.secondary.width ?? 1280}
              height={service.secondary.height ?? 960}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mt-2 text-xs leading-relaxed text-muted">{service.secondary.caption}</figcaption>
          </figure>
        </div>
      ) : null}
      <section className="wrap py-12" aria-labelledby="faq-service-ar">
        <h2 id="faq-service-ar" className="display text-4xl text-navy">
          أسئلة حول هذه الخدمة
        </h2>
        <div className="mt-4">
          <FaqList items={service.faqs} />
        </div>
      </section>
      <section className="bg-white py-12" aria-labelledby="autres-ar">
        <div className="wrap">
          <h2 id="autres-ar" className="display text-3xl text-navy">
            الخدمات الأخرى
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/ar/services/$slug"
                  params={{ slug: item.slug }}
                  className="card flex items-center justify-between px-5 py-4 font-semibold text-navy transition hover:-translate-y-0.5"
                >
                  {item.nav}
                  <ArrowRight className="size-4 text-red" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ArCtaBand />
    </article>
  );
}

export function ArContactForm() {
  const [status, setStatus] = useState<"idle" | "error" | "ready">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nom = String(data.get("nom") || "").trim();
    const telephone = String(data.get("telephone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const depart = String(data.get("depart") || "").trim();
    const destination = String(data.get("destination") || "").trim();
    const date = String(data.get("date") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent");
    const honeypot = String(data.get("entreprise") || "").trim();
    const next: Record<string, string> = {};
    if (nom.length < 2) next.nom = contactAr.errNom;
    if (telephone.length < 8) next.telephone = contactAr.errTel;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "هذا البريد لا يبدو صحيحًا.";
    if (!service) next.service = contactAr.errService;
    if (depart.length < 2) next.depart = contactAr.errDepart;
    if (destination.length < 2) next.destination = contactAr.errDest;
    if (message.length > 800) next.message = "800 حرفًا كحد أقصى.";
    if (!consent) next.consent = contactAr.errConsent;
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      const firstInvalidField = Object.keys(next)[0];
      if (firstInvalidField) {
        const field = event.currentTarget.elements.namedItem(firstInvalidField);
        if (field instanceof HTMLElement) field.focus();
      }
      return;
    }
    if (honeypot) {
      // Champ piège rempli : requête de robot, on ne déclenche rien.
      return;
    }
    const body = [
      `الاسم : ${nom}`,
      `الهاتف : ${telephone}`,
      email ? `البريد الإلكتروني : ${email}` : null,
      `الخدمة : ${service}`,
      `الانطلاق : ${depart}`,
      `الوجهة : ${destination}`,
      date ? `التاريخ المطلوب : ${date}` : null,
      "",
      message || "(بدون توضيح إضافي)",
      "",
      contactAr.noMedical,
    ]
      .filter(Boolean)
      .join("\n");
    const href = `mailto:${company.email}?subject=${encodeURIComponent(contactAr.subject + service)}&body=${encodeURIComponent(body)}`;
    setDraft(body);
    setStatus("ready");
    setCopyStatus("idle");
    window.location.href = href;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 md:p-8" noValidate>
      <div className="hidden" aria-hidden="true">
        <label>
          لا تملأ هذا الحقل
          <input type="text" name="entreprise" tabIndex={-1} autoComplete="off" className="hidden" />
        </label>
      </div>
      <p className="text-lg font-semibold text-navy">{contactAr.formTitle}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <ArField label={contactAr.fNom} name="nom" error={errors.nom} autoComplete="name" required />
        <ArField label={contactAr.fTel} name="telephone" error={errors.telephone} type="tel" autoComplete="tel" required />
      </div>
      <ArField label={contactAr.fEmail} name="email" error={errors.email} autoComplete="email" type="email" />
      <label className="block text-sm font-semibold text-navy">
        {contactAr.fService}
        <select
          name="service"
          className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 text-base font-normal text-ink"
          defaultValue=""
          required
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "ar-service-error" : undefined}
        >
          <option value="" disabled>
            {contactAr.fChoose}
          </option>
          {servicesAr.map((service) => (
            <option key={service.slug}>{service.nav}</option>
          ))}
          <option>{contactAr.fOther}</option>
        </select>
        {errors.service ? (
          <span id="ar-service-error" className="mt-1 block font-normal text-red">
            {errors.service}
          </span>
        ) : null}
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <ArField label={contactAr.fDepart} name="depart" error={errors.depart} required />
        <ArField label={contactAr.fDest} name="destination" error={errors.destination} required />
      </div>
      <ArField label={contactAr.fDate} name="date" type="date" />
      <label className="block text-sm font-semibold text-navy">
        {contactAr.fMessage}
        <textarea
          name="message"
          rows={5}
          maxLength={800}
          className="mt-1 w-full rounded-xl border border-line px-3 py-3 text-base font-normal text-ink"
          placeholder={contactAr.fPlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "ar-message-error" : undefined}
        />
        {errors.message ? (
          <span id="ar-message-error" className="mt-1 block font-normal text-red">
            {errors.message}
          </span>
        ) : null}
      </label>
      <label className="flex items-start gap-3 text-sm text-ink">
        <input
          name="consent"
          type="checkbox"
          className="mt-1 size-4 accent-red"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "ar-consent-error" : undefined}
        />
        <span>{contactAr.fConsent}</span>
      </label>
      {errors.consent ? (
        <p id="ar-consent-error" className="text-sm text-red">
          {errors.consent}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red" role="alert">
          صحّح الحقول المشار إليها قبل تحضير البريد الإلكتروني.
        </p>
      ) : null}
      <button type="submit" className="btn btn-red magnetic" data-magnetic>
        {contactAr.fSubmit}
      </button>
      <p className="text-sm text-muted">{contactAr.fNote}</p>
      {status === "ready" ? (
        <div className="rounded-xl bg-paper p-4" role="status">
          <p className="text-sm font-semibold text-navy">الرسالة جاهزة.</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-ink">{draft}</pre>
          <button type="button" className="btn btn-line mt-3" onClick={copy}>
            نسخ الرسالة
          </button>
          {copyStatus === "copied" ? (
            <p className="mt-2 text-sm text-navy" role="status">
              تم نسخ الرسالة.
            </p>
          ) : null}
          {copyStatus === "failed" ? (
            <p className="mt-2 text-sm text-red" role="alert">
              فشل النسخ التلقائي. حدّد النص المعروض أعلاه وانسخه يدويًا.
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

function ArField({
  label,
  name,
  error,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  error?: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-semibold text-navy">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-1 w-full rounded-xl border border-line px-3 py-3 text-base font-normal text-ink"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `ar-${name}-error` : undefined}
      />
      {error ? (
        <span id={`ar-${name}-error`} className="mt-1 block font-normal text-red">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export type FaqItems = { items: Faq[] };
