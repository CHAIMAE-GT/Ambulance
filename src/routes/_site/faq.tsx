import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, FaqList, JsonLd } from "@/components/blocks";
import { faqs, pageMeta, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/faq")({
  head: () =>
    pageMeta(
      "FAQ ambulance à Tétouan | TAMUDA INJAD",
      "Réponses claires : comment joindre une ambulance à Tétouan, organiser un transport sanitaire, un transfert ou un accompagnement, et qui appeler en urgence vitale.",
      "/faq",
    ),
  component: FaqPage,
});

function FaqPage() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/faq", name: "FAQ ambulance à Tétouan | TAMUDA INJAD", description: "Réponses claires : comment joindre une ambulance à Tétouan, organiser un transport sanitaire, un transfert ou un accompagnement, et qui appeler en urgence vitale." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "FAQ", url: "/faq" },
        ])}
      />
      <header className="wrap py-16">
        <p className="eyebrow">FAQ</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">
          Questions fréquentes sur le transport à Tétouan.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Des réponses courtes, limitées à ce qui est vérifié. Elles n’interprètent pas un symptôme et ne remplacent pas
          un appel au 15 ou au 141.
        </p>
      </header>
      <div className="wrap pb-16">
        <FaqList items={faqs} />
      </div>
      <CtaBand />
    </main>
  );
}
