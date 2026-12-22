import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand, FaqList, JsonLd, MapBlock, Phones, SmartImg } from "@/components/blocks";
import { PhotoCarousel } from "@/components/gallery";
import { homeGalleryFr, localizedPhotos } from "@/lib/gallery";
import { businessJsonLd, company, faqs, pageMeta, reasons, services, steps, webPageJsonLd, websiteJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/")({
  head: () =>
    pageMeta(
      "Ambulance à Tétouan | Transport sanitaire | TAMUDA INJAD",
      "TAMUDA INJAD, ambulance et transport sanitaire à Tétouan : intervention 24h/24, accompagnement médical, transfert hospitalier. Avenue Hassan II, Riad Ouchak.",
      "/",
      // Pas de preload de la vidéo : le fichier pèse plusieurs mégaoctets et
      // freinait le LCP. L'affiche (poster) est servie tout de suite, la vidéo
      // démarre ensuite, en 480p sous 768 px.
      [],
      "/photos/agence-vue-aerienne.jpg",
    ),
  component: Home,
});

function Home() {
  return (
    <main id="contenu">
      <JsonLd data={businessJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <JsonLd
        data={webPageJsonLd({
          path: "/",
          name: "Ambulance à Tétouan, joignable à toute heure.",
          description:
            "TAMUDA INJAD, ambulance et transport sanitaire à Tétouan : cinq prestations annoncées, trois numéros, une adresse à Riad Ouchak.",
        })}
      />
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-navy text-white">
        <video
          className="hero-photo absolute inset-0 h-full w-full object-cover"
          poster="/photos/agence-tamuda.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label="Vidéo de présentation de TAMUDA INJAD"
        >
          <source src="/videos/tamuda-injad-480.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/tamuda-injad-720.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-navy/65" />
        <div className="wrap relative flex min-h-[88vh] flex-col justify-end py-16 md:py-20">
          <p className="eyebrow hero-rise text-white before:bg-white">Tétouan · Transport sanitaire</p>
          <h1 className="display hero-rise-2 mt-4 max-w-3xl text-5xl text-white md:text-7xl">
            Ambulance à Tétouan, joignable à toute heure.
          </h1>
          <p className="hero-rise-3 mt-5 max-w-xl text-lg text-white/85">
            TAMUDA INJAD (en arabe&nbsp;: <span lang="ar" dir="rtl">تمودة إنجاد</span>) organise le transport sanitaire,
            l’accompagnement médical, les transferts hospitaliers et les demandes d’intervention, de jour comme de nuit.
            L’entreprise est établie à Riad Ouchak, avenue Hassan II.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic" data-magnetic>
              Appeler {company.phones[0].display}
            </a>
            <Link to="/contact" className="btn btn-ghost magnetic" data-magnetic>
              Décrire un trajet
            </Link>
          </div>
          <p className="mt-6 max-w-xl text-xs text-white/70">
            Vidéo de présentation de l’entreprise. En urgence vitale : 15 ou 141.
          </p>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-12" aria-labelledby="intro">
        <div className="lg:col-span-5" data-reveal>
          <div className="card inline-block p-6">
            <SmartImg
              src="/images/logo.png"
              alt="Logo TAMUDA INJAD, ambulance et montagnes"
              width={280}
              height={248}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="lg:col-span-7" data-reveal>
          <p className="eyebrow">L’entreprise</p>
          <h2 id="intro" className="display mt-3 text-5xl text-navy">
            TAMUDA INJAD, à Tétouan.
          </h2>
          <p className="mt-4 text-lg text-ink">
            L’entreprise annonce cinq prestations de transport sanitaire. On la joint par trois numéros de téléphone ou
            par e-mail. Chaque trajet est confirmé avant d’être engagé : ce site ne publie ni tarif, ni délai
            d’arrivée, ni agrément.
          </p>
          <p className="mt-3 text-muted">
            Elle n’est pas le SAMU et n’est pas la Protection civile. Pour un danger immédiat, les numéros publics
            restent le 15 et le 141.
          </p>
          <Link to="/a-propos" className="mt-6 inline-flex items-center gap-2 font-semibold text-navy">
            Lire la présentation <ArrowRight className="size-4 text-red" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="services-titre">
        <div className="wrap">
          <p className="eyebrow">Nos services</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 id="services-titre" className="display max-w-xl text-5xl text-navy">
              Cinq prestations, pas une de plus.
            </h2>
            <Link to="/services" className="font-semibold text-navy underline decoration-red underline-offset-4">
              Voir le détail
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                to="/services/$slug"
                params={{ slug: service.slug }}
                data-reveal
                className={`card group overflow-hidden transition duration-200 hover:-translate-y-1 ${index === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}
              >
                <SmartImg
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03] ${index === 0 ? "md:h-full" : ""}`}
                  width={1280}
                  height={960}
                />
                <div className="p-6">
                  <p className="text-sm font-semibold tracking-widest text-red">0{index + 1}</p>
                  <h3 className="display mt-2 text-3xl text-navy">{service.nav}</h3>
                  <p className="mt-3 text-muted">{service.card}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    En savoir plus <ArrowRight className="size-4 text-red transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="pourquoi">
        <p className="eyebrow">Pourquoi appeler</p>
        <h2 id="pourquoi" className="display mt-3 max-w-2xl text-5xl text-navy">
          Des faits, pas des promesses chiffrées.
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {reasons.map((reason, index) => (
            <li key={reason.title} className="bg-white p-7" data-reveal>
              <p className="display text-3xl text-red">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold text-navy">{reason.title}</h3>
              <p className="mt-2 text-muted">{reason.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white py-20" aria-labelledby="etapes">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Comment ça se passe</p>
            <h2 id="etapes" className="display mt-3 text-5xl text-navy">
              Une demande, puis une confirmation.
            </h2>
            <p className="mt-4 text-muted">
              Rien n’est automatique. Le site sert à expliquer l’échange ; c’est l’entreprise qui dit si le trajet peut
              avoir lieu.
            </p>
          </div>
          <ol className="space-y-6 lg:col-span-8">
            {steps.map((step) => (
              <li key={step.n} className="grid grid-cols-[auto_1fr] gap-5" data-reveal>
                <span className="display text-4xl text-red">{step.n}</span>
                <div>
                  <h3 className="text-xl font-semibold text-navy">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="galerie">
        <p className="eyebrow">En images</p>
        <h2 id="galerie" className="display mt-3 max-w-2xl text-5xl text-navy">
          L’entreprise et la ville en images.
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Photos de l’entreprise, de ses ambulances et de la ville. Les légendes décrivent ce qui est visible, sans
          plus.
        </p>
        <PhotoCarousel
          items={localizedPhotos(homeGalleryFr, "fr")}
          lang="fr"
          label="Galerie de photos TAMUDA INJAD à Tétouan"
        />
      </section>

      <section className="wrap py-20" aria-labelledby="lieu">
        <h2 id="lieu" className="sr-only">
          Localisation et accès
        </h2>
        <MapBlock />
      </section>

      <section className="wrap py-16" aria-labelledby="avis-home">
        <div className="card flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="avis-home" className="display text-3xl text-navy">
              Les avis de nos clients
            </h2>
            <p className="mt-2 max-w-2xl text-muted">
              Chaque avis est relu avant publication : seuls les retours vérifiés apparaissent. Aucun avis n’est
              rédigé par l’entreprise.
            </p>
          </div>
          <Link to="/avis" className="btn btn-line shrink-0">
            Lire les avis, déposer le vôtre
          </Link>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="faq-home">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-home" className="display mt-3 text-5xl text-navy">
              Questions utiles avant d’appeler.
            </h2>
            <Link to="/faq" className="mt-4 inline-block font-semibold text-navy underline decoration-red underline-offset-4">
              Toutes les questions
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqs.slice(0, 5)} />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-16 md:grid-cols-2" aria-label="Numéros de téléphone">
        <div>
          <p className="eyebrow">Téléphones</p>
          <h2 className="display mt-3 text-4xl text-navy">Les trois lignes de l’entreprise.</h2>
        </div>
        <Phones />
      </section>
      <CtaBand />
    </main>
  );
}
