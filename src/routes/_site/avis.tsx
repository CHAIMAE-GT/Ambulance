import { createFileRoute } from "@tanstack/react-router";
import { JsonLd } from "@/components/blocks";
import { ReviewCard, ReviewForm } from "@/components/reviews";
import { reviewCopy } from "@/components/reviews-copy";
import { getApprovedReviews } from "@/lib/reviews-fns";
import { businessJsonLd, pageMeta, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/avis")({
  loader: () => getApprovedReviews({ data: "fr" }),
  head: () => ({
    ...pageMeta(
      "Avis de nos clients | Ambulance Tétouan | TAMUDA INJAD",
      "Avis de nos clients sur TAMUDA INJAD, transport sanitaire à Tétouan. Seuls les avis vérifiés par l’entreprise sont publiés ; aucun avis n’est rédigé par le site.",
      "/avis",
    ),
    scripts: [],
  }),
  component: AvisPage,
});

function AvisPage() {
  const { reviews, storageReady } = Route.useLoaderData();
  const copy = reviewCopy.fr;

  return (
    <main id="contenu">
      <JsonLd data={businessJsonLd()} />
      <JsonLd
        data={webPageJsonLd({
          path: "/avis",
          name: copy.title,
          description:
            "Avis clients vérifiés de TAMUDA INJAD, transport sanitaire à Tétouan. Publication après relecture.",
          breadcrumb: [
            { name: "Accueil", url: "/" },
            { name: "Avis de nos clients", url: "/avis" },
          ],
        })}
      />
      <header className="wrap py-16">
        <p className="eyebrow">Avis clients</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">{copy.title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{copy.intro}</p>
      </header>

      <section className="wrap pb-16" aria-labelledby="avis-publies">
        <h2 id="avis-publies" className="sr-only">
          Avis publiés
        </h2>
        {reviews.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} lang="fr" />
            ))}
          </div>
        ) : (
          <div className="card p-8" role="status">
            <h3 className="text-lg font-semibold text-navy">{copy.emptyTitle}</h3>
            <p className="mt-2 max-w-2xl text-muted">{copy.emptyText}</p>
          </div>
        )}
      </section>

      <section className="wrap pb-20" aria-labelledby="deposer-avis">
        <h2 id="deposer-avis" className="sr-only">
          Déposer un avis
        </h2>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReviewForm lang="fr" storageReady={storageReady} />
          </div>
          <div className="lg:col-span-5">
            <div className="card h-full p-6">
              <h3 className="text-lg font-semibold text-navy">Comment un avis est publié</h3>
              <ol className="mt-3 grid gap-2 text-sm text-muted">
                <li>1. Vous envoyez le formulaire : l’avis arrive en attente, invisible sur le site.</li>
                <li>2. TAMUDA INJAD le relit : il est approuvé, refusé ou signalé.</li>
                <li>3. Seuls les avis approuvés apparaissent ici, avec la note et la date.</li>
              </ol>
              <p className="mt-4 text-sm text-muted">
                Un avis contenant une information médicale, un nom de patient, un numéro ou un lien n’est pas publié.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
