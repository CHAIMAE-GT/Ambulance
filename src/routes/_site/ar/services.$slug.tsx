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


const guideLinksAr: Record<string, { to: string; label: string }[]> = {
  "transport-sanitaire": [
    { to: "/ar/blog/transport-patients-tetouan", label: "المدونة: نقل المرضى في تطوان" },
    { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "المدونة: النقل الصحي إلى موعد طبي" },
  ],
  "intervention-24h": [
    { to: "/ar/blog/ambulance-privee-tetouan", label: "المدونة: سيارة إسعاف خاصة بتطوان" },
  ],
  "accompagnement-medical": [
    { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "المدونة: النقل الصحي إلى موعد طبي" },
  ],
  "transfert-hospitalier": [
    { to: "/ar/blog/transfert-hospitalier-tetouan", label: "المدونة: النقل بين المؤسسات الاستشفائية" },
  ],
  "urgences-secours": [
    { to: "/ar/blog/ambulance-privee-tetouan", label: "المدونة: سيارة إسعاف خاصة بتطوان" },
  ],
};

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
          {(guideLinksAr[service.slug] ?? []).map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="font-semibold underline decoration-red underline-offset-4"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
