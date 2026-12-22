import { createFileRoute, Link } from "@tanstack/react-router";
import { ArCtaBand } from "@/components/ar";
import { JsonLd, SmartImg } from "@/components/blocks";
import { servicesAr, servicesIndexAr } from "@/lib/content-ar";
import { breadcrumbJsonLd, pageMeta, siteUrl, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/services/")({
  head: () =>
    pageMeta(
      "خدمات النقل الصحي بتطوان | تمودة إنجاد (TAMUDA INJAD)",
      "الخدمات الخمس لتمودة إنجاد (TAMUDA INJAD) بتطوان: النقل الصحي، التدخل 24 ساعة/24، المرافقة الطبية، النقل بين المؤسسات الاستشفائية، الحالات الطارئة والإنقاذ.",
      "/ar/services",
    ),
  component: ServicesIndexAr,
});

function ServicesIndexAr() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar/services", name: "خدمات النقل الصحي بتطوان | تمودة إنجاد (TAMUDA INJAD)", description: "الخدمات الخمس لتمودة إنجاد (TAMUDA INJAD) بتطوان: النقل الصحي، التدخل 24 ساعة/24، المرافقة الطبية، النقل بين المؤسسات الاستشفائية، الحالات الطارئة والإنقاذ." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "الرئيسية", url: `${siteUrl}/ar` },
          { name: "الخدمات", url: `${siteUrl}/ar/services` },
        ])}
      />
      <header className="wrap py-16">
        <p className="eyebrow">{servicesIndexAr.eyebrow}</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">{servicesIndexAr.h1}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{servicesIndexAr.intro}</p>
      </header>
      <div className="wrap grid gap-6 pb-16">
        {servicesAr.map((service) => (
          <Link
            key={service.slug}
            to="/ar/services/$slug"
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
              <p className="mt-4 text-sm font-semibold text-red">{servicesIndexAr.readPage}</p>
            </div>
          </Link>
        ))}
      </div>
      <ArCtaBand />
    </main>
  );
}
