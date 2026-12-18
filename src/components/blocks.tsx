import type { ImgHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Navigation } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CONVERSION_EVENTS, trackEvent } from "@/lib/analytics";
import {
  company,
  breadcrumbJsonLd,
  directionsUrl,
  faqJsonLd,
  mapEmbedUrl,
  siteUrl,
  services,
  webPageJsonLd,
  type Faq,
  type Service,
} from "@/lib/site";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function SmartImg(props: ImgHTMLAttributes<HTMLImageElement>) {
  const webp = typeof props.src === "string" ? props.src.replace(/\.(jpe?g|png)$/i, ".webp") : undefined;
  return (
    <picture className="contents">
      {webp ? <source type="image/webp" srcSet={webp} /> : null}
      <img {...props} />
    </picture>
  );
}

export function Phones({ light = false }: { light?: boolean }) {
  return (
    <ul className="flex flex-col gap-1">
      {company.phones.map((phone) => (
        <li key={phone.tel}>
          <a
            href={`tel:${phone.tel}`}
            className={`text-lg font-semibold tracking-tight ${light ? "text-white hover:text-white/80" : "text-navy hover:text-red"}`}
          >
            {phone.display}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function WhatsAppLink({ className }: { className: string }) {
  const digits = company.whatsappPhone.replace(/\D/g, "");
  if (!digits) return null;
  if (!/^\d{8,15}$/.test(digits)) {
    throw new Error("site.config.json whatsappPhone must be an international phone number.");
  }

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(company.whatsappMessage)}`;
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à TAMUDA INJAD sur WhatsApp pour une demande non urgente (nouvel onglet)"
    >
      <MessageCircle className="size-4" aria-hidden />
      WhatsApp — demande non urgente
    </a>
  );
}

export function Photo({
  src,
  alt,
  caption,
  priority = false,
  className = "",
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
  className?: string;
  width: number;
  height: number;
}) {
  return (
    <figure className={className}>
      <SmartImg
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-full w-full object-cover"
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
      <figcaption className="mt-2 text-xs leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      <JsonLd data={faqJsonLd(items)} />
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            <h3 className="faq-question">{item.q}</h3>
          </summary>
          <div className="answer">
            <p>{item.a}</p>
            {item.to && item.toLabel ? (
              <p className="mt-3">
                <Link to={item.to} className="font-semibold text-navy underline decoration-red underline-offset-4">
                  {item.toLabel}
                </Link>
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}

export function MapBlock() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-12">
      <div className="card overflow-hidden lg:col-span-7">
        <iframe
          title="Carte : TAMUDA INJAD, Avenue Hassan II, Riad Ouchak, Tétouan"
          src={mapEmbedUrl}
          className="h-80 w-full border-0 lg:h-full lg:min-h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="card flex flex-col justify-between p-7 lg:col-span-5">
        <div>
          <p className="eyebrow">Localisation et accès</p>
          <h2 className="display mt-3 text-4xl text-navy">Tétouan, Riad Ouchak</h2>
          <address className="mt-4 text-ink not-italic">
            {company.name}
            <br />
            {company.street}
            <br />
            {company.city}, {company.country}
          </address>
          <p className="mt-4 text-sm text-muted">
            Le marqueur suit l’adresse officielle, avenue Hassan II, secteur Riad Ouchak. L’immeuble Mtalssi n’apparaît
            pas comme un bâtiment distinct dans les cartes publiques : l’itinéraire ouvre néanmoins l’adresse complète.
          </p>
        </div>
        <a href={directionsUrl} className="btn btn-navy magnetic mt-6 w-fit" data-magnetic target="_blank" rel="noreferrer">
          <Navigation className="size-4" aria-hidden />
          Obtenir l'itinéraire
        </a>
      </div>
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="bg-navy text-white" aria-labelledby="cta-final">
      <div className="wrap grid gap-8 py-16 md:grid-cols-2 md:items-end">
        <div>
          <p className="eyebrow text-white before:bg-white">Parler à l’entreprise</p>
          <h2 id="cta-final" className="display mt-3 text-5xl">
            Trois numéros, une adresse, un e-mail.
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Décrivez le trajet. TAMUDA INJAD confirme ce qui peut être organisé. Pour une urgence vitale, composez
            d’abord le 15 ou le 141.
          </p>
        </div>
        <div>
          <Phones light />
          <a href={`mailto:${company.email}`} className="mt-3 inline-block text-white/80 underline underline-offset-4">
            {company.email}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic" data-magnetic>
              Appeler
            </a>
            <Link to="/contact" className="btn btn-ghost magnetic" data-magnetic>
              Écrire
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumb({ items, light = false }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Fil d'Ariane" className={`text-sm ${light ? "text-white/75" : "text-muted"}`}>
      <ol className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden>/</span> : null}
            {item.to ? (
              <Link to={item.to} className={light ? "text-white" : "text-navy"}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ServiceBody({ service }: { service: Service }) {
  const others = services.filter((item) => item.slug !== service.slug);
  return (
    <article>
      {siteUrl ? (
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Accueil", url: `${siteUrl}/` },
            { name: "Services", url: `${siteUrl}/services` },
            { name: service.nav, url: `${siteUrl}/services/${service.slug}` },
          ])}
        />
      ) : null}
      <JsonLd
        data={webPageJsonLd({
          path: `/services/${service.slug}`,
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
              { label: "Accueil", to: "/" },
              { label: "Services", to: "/services" },
              { label: service.nav },
            ]}
          />
          <p className="eyebrow mt-6 text-white before:bg-white">Prestation annoncée</p>
          <h1 className="display hero-rise mt-3 max-w-3xl text-5xl md:text-6xl">{service.title}</h1>
          <p className="hero-rise-2 mt-5 max-w-2xl text-lg text-white/85">{service.card}</p>
          <div className="hero-rise-3 mt-8 flex flex-wrap gap-3">
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic" data-magnetic>
              Appeler
            </a>
            <Link to="/contact" className="btn btn-ghost magnetic" data-magnetic>
              Décrire le trajet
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
              <p>{service.imageCaption ?? service.secondary?.caption ?? "Image illustrative, distincte des moyens de l’entreprise."}</p>
              <div className="mt-4 border-t border-line pt-4">
                <p className="font-semibold text-navy">Joindre TAMUDA INJAD</p>
                <Phones />
              </div>
            </div>
          </div>
        </aside>
      </div>
      {service.secondary ? (
        <div className="wrap pb-4" data-reveal>
          <Photo
            src={service.secondary.src}
            alt={service.secondary.alt}
            caption={service.secondary.caption}
            width={service.secondary.width ?? 1280}
            height={service.secondary.height ?? 960}
            className="overflow-hidden"
          />
        </div>
      ) : null}
      <section className="wrap py-12" aria-labelledby="faq-service">
        <h2 id="faq-service" className="display text-4xl text-navy">
          Questions sur cette prestation
        </h2>
        <div className="mt-4">
          <FaqList items={service.faqs} />
        </div>
      </section>
      <section className="bg-white py-12" aria-labelledby="autres">
        <div className="wrap">
          <h2 id="autres" className="display text-3xl text-navy">
            Les autres prestations
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/services/$slug"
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
      <CtaBand />
    </article>
  );
}

export function ContactForm() {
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
    if (nom.length < 2) next.nom = "Indiquez votre nom.";
    if (telephone.length < 8) next.telephone = "Indiquez un numéro joignable.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Cet e-mail ne semble pas valide.";
    if (!service) next.service = "Choisissez une prestation, ou « autre demande ».";
    if (depart.length < 2) next.depart = "Indiquez un lieu de départ.";
    if (destination.length < 2) next.destination = "Indiquez une destination.";
    if (message.length > 800) next.message = "800 caractères maximum.";
    if (!consent) next.consent = "Confirmez que le message ne contient pas d’information médicale.";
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
      `Nom : ${nom}`,
      `Téléphone : ${telephone}`,
      email ? `E-mail : ${email}` : null,
      `Prestation : ${service}`,
      `Départ : ${depart}`,
      `Destination : ${destination}`,
      date ? `Date souhaitée : ${date}` : null,
      "",
      message || "(pas de précision supplémentaire)",
      "",
      "Le message ne contient pas de diagnostic ni de dossier médical.",
    ]
      .filter(Boolean)
      .join("\n");
    const href = `mailto:${company.email}?subject=${encodeURIComponent("Demande de transport — " + service)}&body=${encodeURIComponent(body)}`;
    setDraft(body);
    setStatus("ready");
    setCopyStatus("idle");
    // Le formulaire ne fait qu'ouvrir le client e-mail (aucun envoi serveur) :
    // l'événement marque cette ouverture, pas une demande envoyée.
    trackEvent(CONVERSION_EVENTS.mailtoOpen);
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
          Ne pas remplir ce champ
          <input type="text" name="entreprise" tabIndex={-1} autoComplete="off" className="hidden" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nom" name="nom" error={errors.nom} autoComplete="name" required />
        <Field label="Téléphone" name="telephone" error={errors.telephone} type="tel" autoComplete="tel" required />
      </div>
      <Field label="E-mail (facultatif)" name="email" error={errors.email} autoComplete="email" type="email" />
      <label className="block text-sm font-semibold text-navy">
        Prestation
        <select
          name="service"
          className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3 text-base font-normal text-ink"
          defaultValue=""
          required
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
        >
          <option value="" disabled>
            Choisir
          </option>
          {services.map((service) => (
            <option key={service.slug}>{service.nav}</option>
          ))}
          <option>Autre demande de transport</option>
        </select>
        {errors.service ? (
          <span id="service-error" className="mt-1 block font-normal text-red">
            {errors.service}
          </span>
        ) : null}
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Lieu de départ" name="depart" error={errors.depart} required />
        <Field label="Destination" name="destination" error={errors.destination} required />
      </div>
      <Field label="Date souhaitée (facultatif)" name="date" type="date" />
      <label className="block text-sm font-semibold text-navy">
        Message
        <textarea
          name="message"
          rows={5}
          maxLength={800}
          className="mt-1 w-full rounded-xl border border-line px-3 py-3 text-base font-normal text-ink"
          placeholder="Repères d’accès, créneau, personne à prévenir. Pas de diagnostic."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <span id="message-error" className="mt-1 block font-normal text-red">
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
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <span>Je ne transmets ni diagnostic, ni compte rendu, ni numéro d’assuré dans ce message.</span>
      </label>
      {errors.consent ? (
        <p id="consent-error" className="text-sm text-red">
          {errors.consent}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red" role="alert">
          Corrigez les champs signalés avant de préparer l’e-mail.
        </p>
      ) : null}
      <button type="submit" className="btn btn-red magnetic" data-magnetic>
        Préparer l’e-mail
      </button>
      <p className="text-sm text-muted">
        Le formulaire ouvre votre messagerie vers {company.email}. Rien n’est enregistré sur ce site. Si le logiciel de
        mail ne s’ouvre pas, copiez le texte ci-dessous.
      </p>
      {status === "ready" ? (
        <div className="rounded-xl bg-paper p-4" role="status">
          <p className="text-sm font-semibold text-navy">Message prêt.</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-ink">{draft}</pre>
          <button type="button" className="btn btn-line mt-3" onClick={copy}>
            Copier le message
          </button>
          {copyStatus === "copied" ? (
            <p className="mt-2 text-sm text-navy" role="status">
              Message copié.
            </p>
          ) : null}
          {copyStatus === "failed" ? (
            <p className="mt-2 text-sm text-red" role="alert">
              La copie automatique a échoué. Sélectionnez et copiez le texte affiché ci-dessus.
            </p>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

function Field({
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
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error ? (
        <span id={`${name}-error`} className="mt-1 block font-normal text-red">
          {error}
        </span>
      ) : null}
    </label>
  );
}
