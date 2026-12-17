import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, JsonLd, SmartImg } from "@/components/blocks";
import { articleFaqs, articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMeta, webPageJsonLd } from "@/lib/site";

export const Route = createFileRoute("/_site/blog/ambulance-privee-ou-samu")({
  head: () =>
    pageMeta(
      "Ambulance privée ou SAMU : qui appeler ? | TAMUDA INJAD",
      "Urgence vitale : 15 ou 141. Transport organisé : une ambulance privée. Le guide pour choisir le bon numéro à Tétouan, avec un tableau comparatif des deux circuits.",
      "/blog/ambulance-privee-ou-samu",
    ),
  component: Article,
});

function Article() {
  return (
    <main id="contenu">
      <JsonLd data={webPageJsonLd({ path: "/blog/ambulance-privee-ou-samu", name: "Ambulance privée ou SAMU : qui appeler ? | TAMUDA INJAD", description: "Urgence vitale : 15 ou 141. Transport organisé : une ambulance privée. Le guide pour choisir le bon numéro à Tétouan, avec un tableau comparatif des deux circuits." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: "Ambulance privée ou SAMU", url: "/blog/ambulance-privee-ou-samu" },
        ])}
      />
      <JsonLd data={articleJsonLd()} />
      <JsonLd data={faqJsonLd(articleFaqs)} />
      <header className="wrap py-16">
        <p className="eyebrow">Blog · Publié le 28 novembre 2026</p>
        <h1 className="display mt-3 max-w-3xl text-5xl text-navy md:text-6xl">
          Ambulance privée ou SAMU : qui appeler, quand ?
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-ink">
          En cas d’urgence vitale au Maroc, le 15 (Protection civile) et le 141 (SAMU) sont les numéros qui sauvent.
          Une ambulance privée comme TAMUDA INJAD, à Tétouan, répond aux transports qui s’organisent : rendez-vous de
          soins, sorties d’hôpital, transferts entre établissements, retours à domicile. Savoir distinguer les deux
          circuits évite les appels mal orientés — et les minutes perdues.
        </p>
      </header>
      <article className="wrap max-w-3xl pb-8">
        <h2 className="display text-4xl text-navy">Deux circuits, deux rôles</h2>
        <p className="mt-4 text-ink">
          Les secours publics existent pour une situation précise : une vie en danger immédiat. Personne inconsciente,
          respiration difficile, accident, incendie, douleur thoracique brutale — ces situations relèvent du 15
          (Protection civile) ou du 141 (SAMU), partout au Maroc, à toute heure. Leur rôle commence par un avis médical
          donné au téléphone, puis une décision d’envoi. Aucune entreprise privée ne remplace ce circuit.
        </p>
        <p className="mt-3 text-ink">
          Une ambulance privée répond à un autre besoin : déplacer une personne quand un véhicule ordinaire ne convient
          pas, sans que ce soit une détresse immédiate. Le trajet se prépare — adresse de départ, destination, moment,
          accès — et il est confirmé par téléphone avant le départ. Chez TAMUDA INJAD, cette confirmation est la règle :
          tant qu’elle n’est pas donnée, rien n’est engagé.
        </p>
        <p className="mt-3 text-ink">
          La confusion entre les deux circuits est fréquente, et elle coûte du temps dans les deux sens. Appeler une
          entreprise privée pour une urgence vitale retarde les secours publics. Inversement, saturer le 15 pour un
          transport programmé mobilise un service conçu pour l’urgence.
        </p>

        <figure className="mt-10" data-reveal>
          <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-navy/10">
            <SmartImg
              src="/photos/cortege-ambulances-aerien.jpg"
              alt="Vue aérienne d’une file d’ambulances TAMUDA INJAD dans une rue de la ville."
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs leading-relaxed text-muted">
            Vue aérienne d’une file d’ambulances TAMUDA INJAD dans une rue de la ville.
          </figcaption>
        </figure>

        <h2 className="display mt-12 text-4xl text-navy">Le tableau qui tranche</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                <th className="border border-line p-3 font-semibold text-navy">Situation</th>
                <th className="border border-line p-3 font-semibold text-navy">Secours publics</th>
                <th className="border border-line p-3 font-semibold text-navy">Ambulance privée (TAMUDA INJAD)</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              <tr>
                <td className="border border-line p-3 font-semibold">Numéro</td>
                <td className="border border-line p-3">15 (Protection civile) · 141 (SAMU) · 19 (police secours, ville) · 177 (gendarmerie)</td>
                <td className="border border-line p-3">+212 667 082 907 · +212 539 962 323 · +212 539 965 656</td>
              </tr>
              <tr>
                <td className="border border-line p-3 font-semibold">Qui gère</td>
                <td className="border border-line p-3">Le service public d’urgence</td>
                <td className="border border-line p-3">Une entreprise privée de transport sanitaire, établie à Tétouan</td>
              </tr>
              <tr>
                <td className="border border-line p-3 font-semibold">Quand l’appeler</td>
                <td className="border border-line p-3">Danger immédiat, détresse vitale, doute sur la gravité</td>
                <td className="border border-line p-3">Transport organisé : rendez-vous, sortie d’hôpital, transfert, retour à domicile</td>
              </tr>
              <tr>
                <td className="border border-line p-3 font-semibold">Comment ça se décide</td>
                <td className="border border-line p-3">Régulation médicale au téléphone, puis envoi des moyens adaptés</td>
                <td className="border border-line p-3">Description du trajet, puis confirmation expresse de l’entreprise avant le départ</td>
              </tr>
              <tr>
                <td className="border border-line p-3 font-semibold">Ce qu’on ne lui demande pas</td>
                <td className="border border-line p-3">Un transport programmé de confort</td>
                <td className="border border-line p-3">Un avis médical, un diagnostic ou une régulation d’urgence vitale</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="display mt-12 text-4xl text-navy">Les numéros publics, en un coup d’œil</h2>
        <p className="mt-4 text-ink">
          Au Maroc, la Protection civile répond au 15 : accidents, incendies, secours. Le SAMU, aide médicale urgente,
          répond au 141 — mais il n’est pas joignable de la même façon dans toutes les régions : si le 141 ne décroche
          pas, rappelez le 15. La police secours est au 19 en ville, la Gendarmerie royale au 177 hors agglomération.
        </p>

        <h2 className="display mt-12 text-4xl text-navy">Quand l’ambulance privée est le bon appel</h2>
        <p className="mt-4 text-ink">
          Dès que la situation n’est plus une urgence vitale, le transport organisé redevient un sujet d’organisation :
          un rendez-vous de soins régulier, une sortie d’hospitalisation, un transfert entre deux établissements, un
          retour à domicile, le déplacement d’une personne à mobilité réduite. Dans tous ces cas, l’appel se fait aux
          numéros de l’entreprise, avec les éléments pratiques du trajet — pas avec un dossier médical.
        </p>
        <p className="mt-3 text-ink">
          Il arrive aussi que les secours publics, après prise en charge, orientent la famille vers un transport privé
          pour la suite du parcours. C’est un cas courant de transfert : l’urgence a été réglée par le circuit public,
          le déplacement suivant s’organise avec l’entreprise.
        </p>

        <h2 className="display mt-12 text-4xl text-navy">Comment décider en quelques secondes</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink">
          <li>La vie est-elle en danger immédiat ? Oui : 15 ou 141, tout de suite, avant tout autre appel.</li>
          <li>Non : le trajet peut-il attendre une confirmation téléphonique ? Oui : contactez l’entreprise privée.</li>
          <li>Le doute persiste ? Le doute se tranche en faveur des secours publics. Ils sauront orienter.</li>
        </ol>

        <h2 className="display mt-12 text-4xl text-navy">Ce qu’une page web ne décide pas à votre place</h2>
        <p className="mt-4 text-ink">
          Ce site n’interprète aucun symptôme et ne donne aucun conseil médical : c’est le rôle des régulateurs du 15 et
          du 141. L’article se limite à orienter l’appel vers le bon circuit. Pour la suite — conditions du trajet,
          matériel, accompagnement — l’échange direct avec l’entreprise reste la seule source fiable.
        </p>

        <h2 className="display mt-12 text-4xl text-navy">Trois erreurs fréquentes</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink">
          <li>
            Appeler une ambulance privée pour une urgence vitale au lieu du 15 ou du 141. Dans le doute, ce sont les
            secours publics qui tranchent.
          </li>
          <li>
            Appeler le 15 ou le 141 pour un transport déjà programmé — un rendez-vous, une sortie d’hôpital — et
            mobiliser un service conçu pour l’urgence.
          </li>
          <li>
            Laisser tomber après un 141 sans réponse au lieu de rappeler le 15, qui prend les appels partout dans le
            pays.
          </li>
        </ol>

        <section className="mt-12" aria-labelledby="faq-article">
          <h2 id="faq-article" className="display text-4xl text-navy">
            Questions fréquentes
          </h2>
          {articleFaqs.map((item) => (
            <section key={item.q} className="mt-6">
              <h3 className="text-xl font-semibold text-navy">{item.q}</h3>
              <p className="mt-2 text-muted">{item.a}</p>
              {item.to && item.toLabel ? (
                <p className="mt-2">
                  <Link to={item.to} className="font-semibold text-navy underline decoration-red underline-offset-4">
                    {item.toLabel}
                  </Link>
                </p>
              ) : null}
            </section>
          ))}
        </section>
      </article>
      <CtaBand />
    </main>
  );
}
