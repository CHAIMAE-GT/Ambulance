import { Link } from "@tanstack/react-router";
import { ArCtaBand } from "@/components/ar";
import { CtaBand, JsonLd, SmartImg } from "@/components/blocks";
import type { BlogBlock, BlogContent } from "@/lib/blog";
import { faqJsonLd, siteUrl, webPageJsonLd, type Faq } from "@/lib/site";

/**
 * Rendu d'un article de blog (FR ou AR) à partir des blocs de `src/lib/blog.ts`.
 * Les textes sont des chaînes venues du dépôt, jamais du HTML : rien n'est
 * injecté avec dangerouslySetInnerHTML ici, seul le JSON-LD l'utilise.
 */
function Block({ block, lang }: { block: BlogBlock; lang: "fr" | "ar" }) {
  switch (block.type) {
    case "h2":
      return <h2 className="display mt-12 text-4xl text-navy">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-8 text-xl font-semibold text-navy">{block.text}</h3>;
    case "p":
      return <p className="mt-4 leading-relaxed text-ink">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-ink">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <p className="mt-6 rounded-2xl border border-line bg-paper p-5 text-sm leading-relaxed text-navy">
          {block.text}
        </p>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} className="border border-line p-3 font-semibold text-navy">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink">
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) => (
                    <td
                      key={`${index}-${cell}`}
                      className={`border border-line p-3 ${index === 0 ? "font-semibold" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure className="mt-10" data-reveal>
          <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-navy/10">
            <SmartImg
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs leading-relaxed text-muted">{block.caption}</figcaption>
        </figure>
      );
    case "related":
      return (
        <div className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">
            {lang === "ar" ? "للقراءة أيضًا" : "À lire aussi"}
          </p>
          <ul className="mt-3 grid gap-2">
            {block.items.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="font-semibold text-navy underline decoration-red underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
    default:
      return null;
  }
}

export function BlogArticleView({
  content,
  lang,
  slug,
}: {
  content: BlogContent;
  lang: "fr" | "ar";
  slug: string;
}) {
  const firstImage = content.blocks.find(
    (block): block is Extract<BlogBlock, { type: "image" }> => block.type === "image",
  );
  const base = lang === "ar" ? "/ar/blog" : "/blog";
  const home = lang === "ar" ? "/ar" : "/";
  const homeLabel = lang === "ar" ? "الرئيسية" : "Accueil";
  const blogLabel = lang === "ar" ? "المدونة" : "Blog";

  return (
    <main id="contenu">
      <JsonLd
        data={webPageJsonLd({
          path: `${base}/${slug}`,
          name: content.title,
          description: content.description,
          breadcrumb: [
            { name: homeLabel, url: home },
            { name: blogLabel, url: base },
            { name: content.breadcrumb, url: `${base}/${slug}` },
          ],
        })}
      />
      {content.faqs.length > 0 ? <JsonLd data={faqJsonLd(content.faqs)} /> : null}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: content.title,
          description: content.description,
          inLanguage: lang === "ar" ? "ar-MA" : "fr-MA",
          datePublished: content.publishedAt,
          dateModified: content.updatedAt,
          author: { "@id": `${siteUrl}/#business` },
          publisher: { "@id": `${siteUrl}/#business` },
          mainEntityOfPage: `${siteUrl}${base}/${slug}`,
          image: [`${siteUrl}${firstImage ? firstImage.src : "/photos/ville.jpg"}`],
        }}
      />
      <header className="wrap py-16">
        <p className="eyebrow">
          {blogLabel} ·{" "}
          {lang === "ar" ? "نُشر في" : "Publié le"}{" "}
          <time dateTime={content.publishedAt}>{formatDate(content.publishedAt, lang)}</time>
        </p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">{content.title}</h1>
        {content.lead.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-5 max-w-2xl text-lg text-ink">
            {paragraph}
          </p>
        ))}
      </header>
      <article className="wrap max-w-3xl pb-8">
        {content.blocks.map((block, index) => (
          <Block key={`${block.type}-${index}`} block={block} lang={lang} />
        ))}
        {content.faqs.length > 0 ? (
          <section className="mt-14" aria-labelledby="faq-article">
            <h2 id="faq-article" className="display text-4xl text-navy">
              {lang === "ar" ? "أسئلة متكررة" : "Questions fréquentes"}
            </h2>
            {content.faqs.map((faq: Faq) => (
              <section key={faq.q} className="mt-6">
                <h3 className="text-xl font-semibold text-navy">{faq.q}</h3>
                <p className="mt-2 text-muted">{faq.a}</p>
              </section>
            ))}
          </section>
        ) : null}
      </article>
      {lang === "ar" ? <ArCtaBand /> : <CtaBand />}
    </main>
  );
}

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

function formatDate(iso: string, lang: "fr" | "ar"): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  if (lang === "ar") return `${day}/${String(month).padStart(2, "0")}/${year}`;
  return `${day} ${MONTHS_FR[month - 1]} ${year}`;
}
