import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { JsonLd, ServiceBody } from "@/components/blocks";
import { getService, pageMeta, serviceJsonLd, services } from "@/lib/site";

export const Route = createFileRoute("/_site/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return pageMeta(loaderData.seoTitle, loaderData.description, `/services/${loaderData.slug}`);
  },
  component: Page,
});

function Page() {
  const service = Route.useLoaderData();
  return (
    <main id="contenu">
      <JsonLd data={serviceJsonLd(service)} />
      <ServiceBody service={service} />
      <section className="wrap pb-20" aria-labelledby="voir-aussi">
        <h2 id="voir-aussi" className="display text-3xl text-navy">
          Voir aussi
        </h2>
        <ul className="mt-5 grid gap-2 text-navy md:grid-cols-2">
          {services
            .filter((item) => item.slug !== service.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: item.slug }}
                  className="font-semibold underline decoration-red underline-offset-4"
                >
                  {item.nav}
                </Link>
              </li>
            ))}
          <li>
            <Link to="/zone-intervention" className="font-semibold underline decoration-red underline-offset-4">
              Zone d'intervention
            </Link>
          </li>
          <li>
            <Link to="/faq" className="font-semibold underline decoration-red underline-offset-4">
              Questions fréquentes (FAQ)
            </Link>
          </li>
          <li>
            <Link to="/contact" className="font-semibold underline decoration-red underline-offset-4">
              Contacter l'entreprise
            </Link>
          </li>
          {service.slug === "urgences-secours" ? (
            <li>
              <Link
                to="/blog/ambulance-privee-ou-samu"
                className="font-semibold underline decoration-red underline-offset-4"
              >
                Article : ambulance privée ou SAMU ?
              </Link>
            </li>
          ) : null}
        </ul>
      </section>
    </main>
  );
}
