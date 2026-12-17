import { createFileRoute } from "@tanstack/react-router";
import { company, pageMeta, breadcrumbJsonLd, webPageJsonLd } from "@/lib/site";
import { JsonLd } from "@/components/blocks";

export const Route = createFileRoute("/_site/politique-confidentialite")({
  head: () =>
    pageMeta(
      "Politique de confidentialité | TAMUDA INJAD",
      "Le formulaire de TAMUDA INJAD ouvre votre messagerie. Le site ne conserve pas les messages ni de dossier médical.",
      "/politique-confidentialite",
    ),
  component: Privacy,
});

function Privacy() {
  return (
    <main id="contenu" className="wrap max-w-3xl py-16">
      <JsonLd data={webPageJsonLd({ path: "/politique-confidentialite", name: "Politique de confidentialité | TAMUDA INJAD", description: "Le formulaire de TAMUDA INJAD ouvre votre messagerie. Le site ne conserve pas les messages ni de dossier médical." })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", url: "/" },
          { name: "Politique de confidentialité", url: "/politique-confidentialite" },
        ])}
      />
      <p className="eyebrow">Informations</p>
      <h1 className="display mt-3 text-5xl text-navy">Confidentialité</h1>
      <div className="mt-8 space-y-4">
        <p>
          Le responsable des coordonnées publiées est {company.name}, {company.street}, {company.city}. Contact :{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a>.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-navy">Formulaire</h2>
        <p>
          Le formulaire ne crée pas de compte et n’envoie rien à une base de données du site. Il compose un message
          puis ouvre le logiciel de messagerie de votre appareil, adressé à {company.email}. Tant que vous n’envoyez
          pas cet e-mail, l’entreprise ne le reçoit pas. Le texte peut aussi être copié à la main.
        </p>
        <p>
          N’y placez pas de diagnostic, de compte rendu ni de numéro d’assuré. Si un document de santé est nécessaire,
          l’entreprise indiquera un autre canal.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-navy">Ce que le site ne fait pas</h2>
        <p>
          Il ne publie pas de témoignage, ne demande pas de créer un profil et ne vend pas de liste de contacts. Il ne
          dépose pas de cookie publicitaire propre. La plateforme qui affiche le site peut utiliser des mécanismes
          techniques de fonctionnement : ils ne servent pas ici à profiler une demande de transport.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-navy">Mesure d’audience</h2>
        <p>
          Google Analytics 4 n’est chargé que si vous cliquez « Accepter » sur la bannière qui s’affiche à votre
          première visite. Avant ce clic, aucun script de mesure n’est chargé et aucune donnée n’est envoyée à Google.
          Votre choix est gardé dans le stockage local de votre navigateur ; vous pouvez le modifier à tout moment par
          le lien « Gérer les cookies » en bas de page. Google Analytics 4 n’enregistre pas l’adresse IP complète des
          visiteurs ; l’outil sert à connaître les pages consultées, pas à identifier une personne.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-navy">Ressources externes</h2>
        <p>
          Le site charge des polices depuis Google Fonts et affiche une carte Google Maps. Le navigateur contacte ces
          fournisseurs pour afficher ces contenus. Ces chargements sont distincts du formulaire de contact.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-navy">Vos messages</h2>
        <p>
          Un e-mail envoyé à l’entreprise est traité par elle pour répondre à la demande de transport. Pour une question
          sur un message déjà envoyé, écrivez à la même adresse ou appelez l’un des trois numéros.
        </p>
      </div>
    </main>
  );
}
