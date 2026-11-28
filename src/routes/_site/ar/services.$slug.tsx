import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArServiceBody } from "@/components/ar";
import { getServiceAr, servicesAr } from "@/lib/content-ar";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/services/$slug")({
  loader: ({ params }) => {
    const service = getServiceAr(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return pageMeta(loaderData.seoTitle, loaderData.description, `/ar/services/${loaderData.slug}`);
  },
  component: Page,
});

function Page() {
  const service = Route.useLoaderData();
  return (
    <main id="contenu">
      <ArServiceBody service={service} />
      <section className="wrap pb-20" aria-labelledby="voir-aussi-ar">
        <h2 id="voir-aussi-ar" className="display text-3xl text-navy">
          انظر أيضًا
        </h2>
        <ul className="mt-5 grid gap-2 text-navy md:grid-cols-2">
          {servicesAr
            .filter((item) => item.slug !== service.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  to="/ar/services/$slug"
                  params={{ slug: item.slug }}
                  className="font-semibold underline decoration-red underline-offset-4"
                >
                  {item.nav}
                </Link>
              </li>
            ))}
          <li>
            <Link to="/ar/faq" className="font-semibold underline decoration-red underline-offset-4">
              الأسئلة الشائعة
            </Link>
          </li>
          <li>
            <Link to="/ar/contact" className="font-semibold underline decoration-red underline-offset-4">
              الاتصال بالشركة
            </Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
