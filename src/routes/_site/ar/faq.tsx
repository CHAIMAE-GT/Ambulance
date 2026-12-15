import { createFileRoute } from "@tanstack/react-router";
import { ArCtaBand } from "@/components/ar";
import { FaqList, JsonLd } from "@/components/blocks";
import { faqsAr, faqPageAr } from "@/lib/content-ar";
import { breadcrumbJsonLd, pageMeta, siteUrl, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/faq")({
  head: () =>
    pageMeta(
      "الأسئلة الشائعة حول النقل بتطوان | TAMUDA INJAD",
      "أجوبة واضحة: كيف تتواصل مع سيارة إسعاف بتطوان، كيف تنظّم نقلًا صحيًا أو نقلًا استشفائيًا أو مرافقة، ومن تتصل به في حالة طارئة تهدد الحياة.",
      "/ar/faq",
    ),
  component: FaqPageAr,
});

function FaqPageAr() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar/faq", name: "الأسئلة الشائعة حول النقل بتطوان | TAMUDA INJAD", description: "أجوبة واضحة: كيف تتواصل مع سيارة إسعاف بتطوان، كيف تنظّم نقلًا صحيًا أو نقلًا استشفائيًا أو مرافقة، ومن تتصل به في حالة طارئة تهدد الحياة." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "الرئيسية", url: `${siteUrl}/ar` },
          { name: "الأسئلة الشائعة", url: `${siteUrl}/ar/faq` },
        ])}
      />
      <header className="wrap py-16">
        <p className="eyebrow">FAQ</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">{faqPageAr.h1}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{faqPageAr.intro}</p>
      </header>
      <div className="wrap pb-16">
        <FaqList items={faqsAr} />
      </div>
      <ArCtaBand />
    </main>
  );
}
