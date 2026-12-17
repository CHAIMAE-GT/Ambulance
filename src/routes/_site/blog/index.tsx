import { createFileRoute, Link } from "@tanstack/react-router";
import { JsonLd } from "@/components/blocks";
import { blogArticles } from "@/lib/blog";
import { breadcrumbJsonLd, pageMeta, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/blog/")({
  head: () =>
    pageMeta(
      "Blog | TAMUDA INJAD, transport sanitaire à Tétouan",
      "Articles pratiques sur le transport sanitaire à Tétouan : qui appeler, comment organiser un trajet, ce que couvre une ambulance privée.",
      "/blog",
    ),
  component: BlogIndex,
});

const MONTHS_FR = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

function frenchDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS_FR[(month ?? 1) - 1]} ${year}`;
}

function BlogIndex() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/blog", name: "Blog", description: "Articles pratiques sur le transport sanitaire à Tétouan." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Blog", url: "/blog" },
        ])}
      />
      <header className="wrap py-16">
        <p className="eyebrow">Blog</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">
          Des repères concrets avant d’appeler.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Des articles courts, limités à ce qui est vérifié : comment choisir le bon numéro, comment préparer une
          demande, ce que le site ne prétend pas. En urgence vitale, le 15 et le 141 restent les premiers numéros.
        </p>
      </header>
      <div className="wrap grid gap-6 pb-20 md:grid-cols-2">
        {blogArticles.map((article) => (
          <Link
            key={article.slug}
            to="/blog/$slug"
            params={{ slug: article.slug }}
            className="card block p-8 transition duration-200 hover:-translate-y-1"
            data-reveal
          >
            <p className="eyebrow">Publié le {frenchDate(article.fr.publishedAt)}</p>
            <h2 className="display mt-3 text-3xl text-navy">{article.fr.title}</h2>
            <p className="mt-3 max-w-2xl text-muted">{article.fr.description}</p>
            <span className="mt-4 inline-block font-semibold text-navy underline decoration-red underline-offset-4">
              Lire l’article
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
