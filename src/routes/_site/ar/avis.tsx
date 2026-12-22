import { createFileRoute } from "@tanstack/react-router";
import { ArCtaBand } from "@/components/ar";
import { JsonLd } from "@/components/blocks";
import { ReviewCard, ReviewForm } from "@/components/reviews";
import { reviewCopy } from "@/components/reviews-copy";
import { getApprovedReviews } from "@/lib/reviews-fns";
import { businessJsonLdAr } from "@/lib/content-ar";
import { pageMeta, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/avis")({
  loader: () => getApprovedReviews({ data: "ar" }),
  head: () =>
    pageMeta(
      "آراء عملائنا | سيارة إسعاف تطوان | تمودة إنجاد",
      "آراء عملاء تمودة إنجاد (TAMUDA INJAD)، النقل الصحي بتطوان. لا تُنشر إلا الآراء التي تحققت منها الشركة، ولا يكتب الموقع أي رأي.",
      "/ar/avis",
    ),
  component: AvisPageAr,
});

function AvisPageAr() {
  const { reviews, storageReady } = Route.useLoaderData();
  const copy = reviewCopy.ar;

  return (
    <main id="contenu">
      <JsonLd data={businessJsonLdAr()} />
      <JsonLd
        data={webPageJsonLd({
          path: "/ar/avis",
          name: copy.title,
          description: "آراء عملاء تم التحقق منها لشركة تمودة إنجاد (TAMUDA INJAD)، النقل الصحي بتطوان.",
          breadcrumb: [
            { name: "الرئيسية", url: "/ar" },
            { name: "آراء عملائنا", url: "/ar/avis" },
          ],
        })}
      />
      <header className="wrap py-16">
        <p className="eyebrow">آراء العملاء</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">{copy.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{copy.intro}</p>
      </header>

      <section className="wrap pb-16" aria-labelledby="avis-publies-ar">
        <h2 id="avis-publies-ar" className="sr-only">
          الآراء المنشورة
        </h2>
        {reviews.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} lang="ar" />
            ))}
          </div>
        ) : (
          <div className="card p-8" role="status">
            <h3 className="text-lg font-semibold text-navy">{copy.emptyTitle}</h3>
            <p className="mt-2 max-w-2xl text-muted">{copy.emptyText}</p>
          </div>
        )}
      </section>

      <section className="wrap pb-20" aria-labelledby="deposer-avis-ar">
        <h2 id="deposer-avis-ar" className="sr-only">
          إرسال رأي
        </h2>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReviewForm lang="ar" storageReady={storageReady} />
          </div>
          <div className="lg:col-span-5">
            <div className="card h-full p-6">
              <h3 className="text-lg font-semibold text-navy">كيف يُنشر الرأي</h3>
              <ol className="mt-3 grid gap-2 text-sm text-muted">
                <li>1. ترسلون الاستمارة: يصل الرأي في حالة انتظار، ولا يظهر على الموقع.</li>
                <li>2. تقرأه TAMUDA INJAD: يُقبل أو يُرفض أو يُشار إليه.</li>
                <li>3. تظهر هنا الآراء المقبولة فقط، مع التقييم والتاريخ.</li>
              </ol>
              <p className="mt-4 text-sm text-muted">
                لا يُنشر أي رأي يتضمن معلومة طبية أو اسم مريض أو رقم هاتف أو رابطًا.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ArCtaBand />
    </main>
  );
}
