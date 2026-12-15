import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, JsonLd, SmartImg } from "@/components/blocks";
import { pageMeta, services, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/services/")({
  head: () =>
    pageMeta(
      "Services d’ambulance à Tétouan | TAMUDA INJAD",
      "Les cinq prestations de TAMUDA INJAD à Tétouan : transport sanitaire, intervention 24h/24, accompagnement médical, transfert hospitalier, urgences et secours.",
      "/services",
    ),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/services", name: "Services d’ambulance à Tétouan | TAMUDA INJAD", description: "Les cinq prestations de TAMUDA INJAD à Tétouan : transport sanitaire, intervention 24h/24, accompagnement médical, transfert hospitalier, urgences et secours." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Services", url: "/services" },
        ])}
      />
      <header className="wrap py-16">
        <p className="eyebrow">Nos services</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">
          Cinq façons de demander un transport à Tétouan.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Chaque page décrit une prestation annoncée, ce qu’il est utile de préparer, et ce que le site ne prétend pas.
          Le choix définitif se fait au téléphone, avec l’entreprise.
        </p>
      </header>
      <div className="wrap grid gap-6 pb-16">
        {services.map((service) => (
          <Link
            key={service.slug}
            to="/services/$slug"
            params={{ slug: service.slug }}
            className="card grid overflow-hidden transition hover:-translate-y-1 md:grid-cols-5"
          >
            <SmartImg
              src={service.image}
              alt={service.imageAlt}
              className="h-56 w-full object-cover md:col-span-2 md:h-full"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <div className="p-6 md:col-span-3 md:p-8">
              <h2 className="display text-4xl text-navy">{service.nav}</h2>
              <p className="mt-3 text-muted">{service.card}</p>
              <p className="mt-4 text-sm font-semibold text-red">Lire la page</p>
            </div>
          </Link>
        ))}
      </div>
      <CtaBand />
    </main>
  );
}
