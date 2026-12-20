import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ArCtaBand, ArMapBlock } from "@/components/ar";
import { FaqList, JsonLd, SmartImg } from "@/components/blocks";
import { PhotoCarousel } from "@/components/gallery";
import { galleryPhotos, homeGalleryAr, localizedPhotos } from "@/lib/gallery";
import { businessJsonLdAr, faqsAr, homeAr, reasonsAr, servicesAr, stepsAr, websiteJsonLdAr } from "@/lib/content-ar";
import { company, pageMeta, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/")({
  head: () =>
    pageMeta(
      "سيارة إسعاف بتطوان | النقل الصحي | TAMUDA INJAD",
      "TAMUDA INJAD، سيارة إسعاف ونقل صحي بتطوان. تدخل على مدار 24 ساعة، مرافقة طبية، نقل بين المؤسسات الاستشفائية، حالات طارئة وإنقاذ. شارع الحسن الثاني، حي رياض العشاق.",
      "/ar",
      [{ rel: "preload", as: "image", href: "/photos/ambulance-marquage-arabe.webp" }],
      "/photos/ambulance-marquage-arabe.jpg",
    ),
  component: Home,
});

function Home() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar", name: "سيارة إسعاف بتطوان | النقل الصحي | TAMUDA INJAD", description: "TAMUDA INJAD، سيارة إسعاف ونقل صحي بتطوان. تدخل على مدار 24 ساعة، مرافقة طبية، نقل بين المؤسسات الاستشفائية، حالات طارئة وإنقاذ. شارع الحسن الثاني، حي رياض العشاق." })} />
      <JsonLd data={businessJsonLdAr()} />
      <JsonLd data={websiteJsonLdAr()} />
      <section className="relative isolate min-h-[88vh] overflow-hidden bg-navy text-white">
        <SmartImg
          src={galleryPhotos.marquageArabe.src}
          alt={galleryPhotos.marquageArabe.ar.alt}
          width={galleryPhotos.marquageArabe.width}
          height={galleryPhotos.marquageArabe.height}
          data-parallax
          className="hero-photo absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-navy/65" />
        <div className="wrap relative flex min-h-[88vh] flex-col justify-end py-16 md:py-20">
          <p className="eyebrow hero-rise text-white before:bg-white">{homeAr.eyebrow}</p>
          <h1 className="display hero-rise-2 mt-4 max-w-3xl text-5xl text-white md:text-7xl">{homeAr.h1}</h1>
          <p className="hero-rise-3 mt-5 max-w-xl text-lg text-white/85">{homeAr.heroText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${company.phones[0].tel}`} className="btn btn-red magnetic" data-magnetic>
              {homeAr.ctaCall} {company.phones[0].display}
            </a>
            <Link to="/ar/contact" className="btn btn-ghost magnetic" data-magnetic>
              {homeAr.ctaDescribe}
            </Link>
          </div>
          <p className="mt-6 max-w-xl text-xs text-white/70">{homeAr.photoNote}</p>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-12" aria-labelledby="intro-ar">
        <div className="lg:col-span-5" data-reveal>
          <div className="card inline-block p-6">
            <SmartImg
              src="/images/logo.png"
              alt="شعار TAMUDA INJAD، سيارة إسعاف وجبال"
              width={280}
              height={248}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="lg:col-span-7" data-reveal>
          <p className="eyebrow">{homeAr.introEyebrow}</p>
          <h2 id="intro-ar" className="display mt-3 text-5xl text-navy">
            {homeAr.introTitle}
          </h2>
          <p className="mt-4 text-lg text-ink">{homeAr.introP1}</p>
          <p className="mt-3 text-muted">{homeAr.introP2}</p>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="services-titre-ar">
        <div className="wrap">
          <p className="eyebrow">{homeAr.servicesEyebrow}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 id="services-titre-ar" className="display max-w-xl text-5xl text-navy">
              {homeAr.servicesTitle}
            </h2>
            <Link to="/ar/services" className="font-semibold text-navy underline decoration-red underline-offset-4">
              {homeAr.servicesLink}
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {servicesAr.map((service, index) => (
              <Link
                key={service.slug}
                to="/ar/services/$slug"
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
                    {homeAr.knowMore} <ArrowRight className="size-4 text-red transition group-hover:-translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="pourquoi-ar">
        <p className="eyebrow">{homeAr.reasonsEyebrow}</p>
        <h2 id="pourquoi-ar" className="display mt-3 max-w-2xl text-5xl text-navy">
          {homeAr.reasonsTitle}
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {reasonsAr.map((reason, index) => (
            <li key={reason.title} className="bg-white p-7" data-reveal>
              <p className="display text-3xl text-red">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold text-navy">{reason.title}</h3>
              <p className="mt-2 text-muted">{reason.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white py-20" aria-labelledby="etapes-ar">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{homeAr.stepsEyebrow}</p>
            <h2 id="etapes-ar" className="display mt-3 text-5xl text-navy">
              {homeAr.stepsTitle}
            </h2>
            <p className="mt-4 text-muted">{homeAr.stepsText}</p>
          </div>
          <ol className="space-y-6 lg:col-span-8">
            {stepsAr.map((step) => (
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

      <section className="wrap py-20" aria-labelledby="galerie-ar">
        <p className="eyebrow">بالصور</p>
        <h2 id="galerie-ar" className="display mt-3 max-w-2xl text-5xl text-navy">
          TAMUDA INJAD وتطوان بالصور.
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          صور للشركة وسيارات الإسعاف والمدينة. التعليقات تصف ما يظهر في الصورة فقط.
        </p>
        <PhotoCarousel
          items={localizedPhotos(homeGalleryAr, "ar")}
          lang="ar"
          label="معرض صور TAMUDA INJAD بتطوان"
        />
      </section>

      <section className="wrap py-20" aria-labelledby="lieu-ar">
        <h2 id="lieu-ar" className="sr-only">
          الموقع والوصول
        </h2>
        <ArMapBlock />
      </section>

      <section className="wrap py-16" aria-labelledby="avis-home-ar">
        <div className="card flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="avis-home-ar" className="display text-3xl text-navy">
              آراء عملائنا
            </h2>
            <p className="mt-2 max-w-2xl text-muted">
              كل رأي يُقرأ قبل النشر: لا تظهر إلا الآراء التي تم التحقق منها. لا يكتب الموقع أي رأي.
            </p>
          </div>
          <Link to="/ar/avis" className="btn btn-line shrink-0">
            اقرأوا الآراء أو أرسلوا رأيكم
          </Link>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="faq-home-ar">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-home-ar" className="display mt-3 text-5xl text-navy">
              {homeAr.faqTitle}
            </h2>
            <Link to="/ar/faq" className="mt-4 inline-block font-semibold text-navy underline decoration-red underline-offset-4">
              {homeAr.allQuestions}
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faqsAr.slice(0, 5)} />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-16 md:grid-cols-2" aria-label="أرقام الهاتف">
        <div>
          <p className="eyebrow">{homeAr.phonesEyebrow}</p>
          <h2 className="display mt-3 text-4xl text-navy">{homeAr.phonesTitle}</h2>
        </div>
        <ul className="flex flex-col gap-1">
          {company.phones.map((phone) => (
            <li key={phone.tel}>
              <a href={`tel:${phone.tel}`} className="text-lg font-semibold tracking-tight text-navy hover:text-red">
                {phone.display}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <ArCtaBand />
    </main>
  );
}
