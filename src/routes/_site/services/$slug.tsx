import { createFileRoute, notFound } from "@tanstack/react-router";
import { JsonLd, ServiceBody } from "@/components/blocks";
import { getService, pageMeta, serviceJsonLd } from "@/lib/site";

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
    </main>
  );
}
