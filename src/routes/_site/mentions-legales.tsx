import { createFileRoute } from "@tanstack/react-router";
import { company, pageMeta, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";
import { JsonLd } from "@/components/blocks";

export const Route = createFileRoute("/_site/mentions-legales")({
  head: () =>
    pageMeta(
      "Mentions légales | TAMUDA INJAD",
      "Éditeur du site TAMUDA INJAD : adresse à Tétouan, téléphones et e-mail. Crédits des photographies illustratives.",
      "/mentions-legales",
    ),
  component: Mentions,
});

function Mentions() {
  return (
    <main id="contenu" className="wrap max-w-3xl py-16">
      <JsonLd data={webPageJsonLd({ path: "/mentions-legales", name: "Mentions légales | TAMUDA INJAD", description: "Éditeur du site TAMUDA INJAD : adresse à Tétouan, téléphones et e-mail. Crédits des photographies illustratives." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Mentions légales", url: "/mentions-legales" },
        ])}
      />
      <p className="eyebrow">Informations</p>
      <h1 className="display mt-3 text-5xl text-navy">Mentions légales</h1>
      <div className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-navy">Éditeur</h2>
        <p>
          {company.name} (<span lang="ar" dir="rtl">{company.nameAr}</span>)
          <br />
          {company.street}
          <br />
          {company.city}, {company.country}
        </p>
        <p>
          Téléphones : {company.phones.map((phone) => phone.display).join(" · ")}
          <br />
          E-mail : <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
        <p>
          Aucun numéro d’immatriculation, d’identifiant fiscal ou d’agrément n’est reproduit : ces références n’ont pas
          été communiquées pour le site.
        </p>
        <h2 className="pt-4 text-2xl font-semibold text-navy">Hébergement</h2>
        <p>
          Le site est servi par la plateforme sur laquelle il est publié. Le nom de l’hébergeur technique n’est pas
          figé dans ces mentions, afin de ne pas indiquer une société qui ne serait plus celle en place.
        </p>
        <h2 className="pt-4 text-2xl font-semibold text-navy">Photographies</h2>
        <p>
          Le logo est celui de TAMUDA INJAD. Les photographies de l’entreprise — locaux, véhicules, équipe et matériel
          — ont été fournies par TAMUDA INJAD ; les plaques d’immatriculation lisibles y ont été floutées avant
          publication. Les autres images, qui montrent la ville et des habitacles d’ambulance types, sont des
          photographies libres de Wikimedia Commons utilisées comme illustrations : elles ne représentent pas les
          véhicules, le personnel ni les locaux de l’entreprise.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
          <li>Tétouan, vue depuis la médina — Wikimedia Commons, fichier « Tetouan city from the Old Medina ».</li>
          <li>Architecture de Tétouan — Wikimedia Commons, fichier « Tetouan Morocco © 02 », Dickelbers.</li>
          <li>Ruelle de la médina — Wikimedia Commons, « Tetouan Old Medina streets ».</li>
          <li>Tétouan de nuit — Wikimedia Commons, « Tetouan at night ».</li>
          <li>Abords de la ville et du Rif — Wikimedia Commons, « Tetouan, near the Medina and Qasba ».</li>
          <li>Habitacles d’ambulance — Wikimedia Commons, « Ambulance-interior » et « Ambulance Volkswagen T5 interior ».</li>
        </ul>
        <p>Licences : Creative Commons, selon la notice de chaque fichier sur Wikimedia Commons.</p>
        <h2 className="pt-4 text-2xl font-semibold text-navy">Responsabilité</h2>
        <p>
          Les textes décrivent les prestations annoncées et les coordonnées vérifiées. Ils ne constituent pas un avis
          médical. En urgence vitale, appelez le 15 ou le 141.
        </p>
      </div>
    </main>
  );
}
