import { createFileRoute } from "@tanstack/react-router";
import { ArCtaBand } from "@/components/ar";
import { FaqList, JsonLd } from "@/components/blocks";
import { faqsAr, faqPageAr } from "@/lib/content-ar";
import { breadcrumbJsonLd, pageMeta, siteUrl, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/faq")({
  head: () =>
    pageMeta(
      "الأسئلة الشائعة حول النقل بتطوان | تمودة إنجاد (TAMUDA INJAD)",
      "أجوبة واضحة حول خدمات تمودة إنجاد (TAMUDA INJAD) بتطوان: كيف تتواصل مع سيارة إسعاف، كيف تنظّم نقلًا صحيًا أو استشفائيًا أو مرافقة، ومتى تتصلون بـ 15 أو 141.",
      "/ar/faq",
    ),
  component: FaqPageAr,
});

function FaqPageAr() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar/faq", name: "الأسئلة الشائعة حول النقل بتطوان | تمودة إنجاد (TAMUDA INJAD)", description: "أجوبة واضحة حول خدمات تمودة إنجاد (TAMUDA INJAD) بتطوان: كيف تتواصل مع سيارة إسعاف، كيف تنظّم نقلًا صحيًا أو استشفائيًا أو مرافقة، ومتى تتصلون بـ 15 أو 141." })} />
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
