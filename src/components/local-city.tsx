import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Breadcrumb, CtaBand, FaqList, JsonLd, SmartImg } from "@/components/blocks";
import { breadcrumbJsonLd, company, siteUrl, webPageJsonLd } from "@/lib/site";
import { localCities, localCityJsonLd, type LocalCity } from "@/lib/local-cities";

export function LocalCityBody({ city }: { city: LocalCity }) {
  const others = localCities.filter((item) => item.slug !== city.slug);
  return (
    <article>
      {siteUrl ? (
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Accueil", url: `${siteUrl}/` },
            { name: "Zone d'intervention", url: `${siteUrl}/zone-intervention` },
            { name: city.nav, url: `${siteUrl}/${city.slug}` },
          ])}
        />
      ) : null}
      <JsonLd data={localCityJsonLd(city)} />
      <JsonLd
        data={webPageJsonLd({
          path: `/${city.slug}`,
          name: city.seoTitle,
          description: city.description,
        })}
      />
      <header className="relative isolate overflow-hidden bg-navy text-white">
        <SmartImg
          src={city.image}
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
              { label: "Zone d'intervention", to: "/zone-intervention" },
              { label: city.nav },
            ]}
          />
          <p className="eyebrow mt-6 text-white before:bg-white">Transport vers et depuis {city.city}</p>
          <h1 className="display hero-rise mt-3 max-w-3xl text-5xl md:text-6xl">{city.title}</h1>
          <p className="hero-rise-2 mt-5 max-w-2xl text-lg text-white/85">{city.card}</p>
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
          {city.intro.map((paragraph) => (
            <p key={paragraph} className="text-lg text-ink">
              {paragraph}
            </p>
          ))}
          {city.sections.map((section) => (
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
              src={city.image}
              alt={city.imageAlt}
              className="aspect-4/3 w-full object-cover"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <div className="p-5 text-sm text-muted">
              <p>{city.imageAlt}</p>
              <div className="mt-4 border-t border-line pt-4">
                <p className="font-semibold text-navy">Joindre TAMUDA INJAD</p>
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
      <section className="wrap py-12" aria-labelledby="faq-ville">
        <h2 id="faq-ville" className="display text-4xl text-navy">
          Questions sur les transports à {city.city}
        </h2>
        <div className="mt-4">
          <FaqList items={city.faqs} />
        </div>
      </section>
      <section className="bg-white py-12" aria-labelledby="autres-villes">
        <div className="wrap">
          <h2 id="autres-villes" className="display text-3xl text-navy">
            Voir aussi
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/${item.slug}` as never}
                  className="card flex items-center justify-between px-5 py-4 font-semibold text-navy transition hover:-translate-y-0.5"
                >
                  {item.nav}
                  <ArrowRight className="size-4 text-red" aria-hidden />
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/services"
                className="card flex items-center justify-between px-5 py-4 font-semibold text-navy transition hover:-translate-y-0.5"
              >
                Les cinq prestations
                <ArrowRight className="size-4 text-red" aria-hidden />
              </Link>
            </li>
            <li>
              <Link
                to="/zone-intervention"
                className="card flex items-center justify-between px-5 py-4 font-semibold text-navy transition hover:-translate-y-0.5"
              >
                Zone d'intervention
                <ArrowRight className="size-4 text-red" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <CtaBand />
    </article>
  );
}
