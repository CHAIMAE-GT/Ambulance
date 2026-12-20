import { createFileRoute } from "@tanstack/react-router";
import { ArContactForm } from "@/components/ar";
import { JsonLd, Phones, SmartImg } from "@/components/blocks";
import { businessJsonLdAr, contactAr } from "@/lib/content-ar";
import { galleryPhotos } from "@/lib/gallery";
import { breadcrumbJsonLd, company, pageMeta, siteUrl, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/contact")({
  head: () =>
    pageMeta(
      "الاتصال بسيارة إسعاف بتطوان | TAMUDA INJAD",
      "اتصل بـ TAMUDA INJAD على ‎+212 667 082 907 أو ‎+212 539 962 323 أو ‎+212 539 965 656، أو اكتب إلى tamuda.injad@gmail.com. شارع الحسن الثاني، حي رياض العشاق، تطوان.",
      "/ar/contact",
      [],
      "/photos/ambulance-marquage-arabe.jpg",
    ),
  component: ContactPageAr,
});

function ContactPageAr() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar/contact", name: "الاتصال بسيارة إسعاف بتطوان | TAMUDA INJAD", description: "اتصل بـ TAMUDA INJAD على ‎+212 667 082 907 أو ‎+212 539 962 323 أو ‎+212 539 965 656، أو اكتب إلى tamuda.injad@gmail.com. شارع الحسن الثاني، حي رياض العشاق، تطوان." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "الرئيسية", url: `${siteUrl}/ar` },
          { name: "الاتصال", url: `${siteUrl}/ar/contact` },
        ])}
      />
      <JsonLd data={businessJsonLdAr()} />
      <header className="wrap py-16">
        <p className="eyebrow">الاتصال</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">{contactAr.h1}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{contactAr.intro}</p>
      </header>
      <div className="wrap grid gap-10 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <figure className="mb-6 overflow-hidden rounded-2xl border border-line bg-white">
            <SmartImg
              src={galleryPhotos.marquageArabe.src}
              alt={galleryPhotos.marquageArabe.ar.alt}
              width={galleryPhotos.marquageArabe.width}
              height={galleryPhotos.marquageArabe.height}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover"
            />
            <figcaption className="p-4 text-xs leading-relaxed text-muted">
              {galleryPhotos.marquageArabe.ar.caption}
            </figcaption>
          </figure>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-navy">{contactAr.phones}</h2>
            <div className="mt-3">
              <Phones />
            </div>
            <h2 className="mt-6 text-lg font-semibold text-navy">{contactAr.email}</h2>
            <a className="mt-2 inline-block font-semibold text-navy" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            <h2 className="mt-6 text-lg font-semibold text-navy">{contactAr.address}</h2>
            <p className="mt-2">
              {company.street}
              <br />
              {company.city}, {company.country}
            </p>
            <p className="mt-6 text-sm text-muted">
              {contactAr.urgent} <a href="tel:15">15</a> أو <a href="tel:141">141</a>
              {contactAr.urgentNot}
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ArContactForm />
        </div>
      </div>
    </main>
  );
}
