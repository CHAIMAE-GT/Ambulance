import { createFileRoute, Link } from "@tanstack/react-router";
import { JsonLd } from "@/components/blocks";
import { blogArticles } from "@/lib/blog";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/blog/")({
  head: () =>
    pageMeta(
      "المدونة | تمودة إنجاد، النقل الصحي بتطوان",
      "مقالات عملية من تمودة إنجاد (TAMUDA INJAD) حول النقل الصحي بتطوان: من تتصلون به، كيف تنظّمون الرحلة، وما تشمله سيارة الإسعاف الخاصة.",
      "/ar/blog",
    ),
  component: BlogIndexAr,
});

function BlogIndexAr() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/ar/blog", name: "المدونة | تمودة إنجاد", description: "مقالات عملية من تمودة إنجاد (TAMUDA INJAD) حول النقل الصحي بتطوان." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "الرئيسية", url: "/ar" },
          { name: "المدونة", url: "/ar/blog" },
        ])}
      />
      <header className="wrap py-16">
        <p className="eyebrow">المدونة</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">
          مراجع عملية قبل الاتصال.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          مقالات قصيرة، محصورة فيما هو متحقَّق منه: كيف تختارون الرقم المناسب، وكيف تحضّرون الطلب، وما لا يدّعيه
          الموقع. في حالة الخطر المباشر على الحياة، يبقى 15 و141 أول رقمين.
        </p>
      </header>
      <div className="wrap grid gap-6 pb-20 md:grid-cols-2">
        {blogArticles.map((article) => (
          <Link
            key={article.slug}
            to="/ar/blog/$slug"
            params={{ slug: article.slug }}
            className="card block p-8 transition duration-200 hover:-translate-y-1"
            data-reveal
          >
            <p className="eyebrow">نُشر في {article.ar.publishedAt.split("-").reverse().join("/")}</p>
            <h2 className="display mt-3 text-3xl text-navy">{article.ar.title}</h2>
            <p className="mt-3 max-w-2xl text-muted">{article.ar.description}</p>
            <span className="mt-4 inline-block font-semibold text-navy underline decoration-red underline-offset-4">
              اقرأوا المقال
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
