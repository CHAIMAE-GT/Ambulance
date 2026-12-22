import { createFileRoute, Link } from "@tanstack/react-router";
import { ArCtaBand } from "@/components/ar";
import { JsonLd, Phones, SmartImg } from "@/components/blocks";
import { PhotoCarousel } from "@/components/gallery";
import { aboutGalleryFr, equipmentGalleryFr, localizedPhotos } from "@/lib/gallery";
import { aboutAr, businessJsonLdAr, companyAr, servicesAr } from "@/lib/content-ar";
import { breadcrumbJsonLd, company, pageMeta, siteUrl, webPageJsonLd } from "@/lib/site";

const TITLE = "من نحن | تمودة إنجاد (TAMUDA INJAD)، النقل الصحي بتطوان";
const DESCRIPTION =
  "تمودة إنجاد (TAMUDA INJAD) شركة خاصة مستقلة متخصصة في النقل الصحي بتطوان، المغرب: خمس خدمات معلَن عنها، ثلاثة أرقام هاتفية وعنوان واحد.";

export const Route = createFileRoute("/_site/ar/a-propos")({
  head: () =>
    pageMeta(
      TITLE,
      DESCRIPTION,
      "/ar/a-propos",
      [],
      "/photos/agence-vue-aerienne.jpg",
    ),
  component: AboutAr,
});

function AboutAr() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar/a-propos", type: "AboutPage", name: TITLE, description: DESCRIPTION })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "الرئيسية", url: `${siteUrl}/ar` },
          { name: aboutAr.eyebrow, url: `${siteUrl}/ar/a-propos` },
        ])}
      />
      <JsonLd data={businessJsonLdAr()} />
      <header className="bg-white">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{aboutAr.eyebrow}</p>
            <h1 className="display mt-3 text-5xl text-navy md:text-6xl">{aboutAr.h1}</h1>
            <p className="mt-5 text-lg text-ink">{aboutAr.intro}</p>
            <p className="mt-4 text-lg text-ink">{aboutAr.disambiguation}</p>
          </div>
          <SmartImg
            src="/photos/agence-tamuda.jpg"
            alt={aboutAr.photoAlt}
            width={1365}
            height={768}
            className="aspect-video w-full rounded-2xl object-cover"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </header>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="display text-4xl text-navy">{aboutAr.whatTitle}</h2>
          <p>{aboutAr.whatP1}</p>
          <p>{aboutAr.whatP2}</p>
          <p>{aboutAr.whatP3}</p>
          <h2 className="display pt-6 text-4xl text-navy">{aboutAr.workTitle}</h2>
          <p>{aboutAr.workP}</p>
        </div>
        <aside className="card h-fit p-6 lg:col-span-5">
          <h2 className="text-lg font-semibold text-navy">{aboutAr.contactTitle}</h2>
          <p className="mt-3">
            {companyAr.street}
            <br />
            {companyAr.city}، {companyAr.country}
          </p>
          <div className="mt-4">
            <Phones />
          </div>
          <a className="mt-3 inline-block font-semibold text-navy" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </aside>
      </section>
      <section className="wrap py-16" aria-labelledby="galerie-apropos-ar">
        <p className="eyebrow">{aboutAr.imagesEyebrow}</p>
        <h2 id="galerie-apropos-ar" className="display mt-3 max-w-2xl text-4xl text-navy">
          {aboutAr.galleryTitle}
        </h2>
        <PhotoCarousel
          items={localizedPhotos(aboutGalleryFr, "ar")}
          lang="ar"
          label={aboutAr.galleryLabel}
        />
      </section>
      <section className="wrap pb-16" aria-labelledby="galerie-equipement-ar">
        <p className="eyebrow">{aboutAr.equipmentEyebrow}</p>
        <h2 id="galerie-equipement-ar" className="display mt-3 max-w-2xl text-4xl text-navy">
          {aboutAr.equipmentTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-muted">{aboutAr.equipmentText}</p>
        <PhotoCarousel
          items={localizedPhotos(equipmentGalleryFr, "ar")}
          lang="ar"
          label={aboutAr.equipmentLabel}
        />
      </section>
      <section className="bg-white py-14">
        <div className="wrap">
          <h2 className="display text-4xl text-navy">{aboutAr.servicesTitle}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {servicesAr.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/ar/services/$slug"
                  params={{ slug: service.slug }}
                  className="card block p-5 font-semibold text-navy hover:-translate-y-0.5"
                >
                  {service.nav}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ArCtaBand />
    </main>
  );
}
