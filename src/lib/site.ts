import siteConfig from "../../site.config.json";
import seoPages from "../../seo-pages.json";

// URL de base du site, définie à UN SEUL endroit :
// 1. variable d'environnement SITE_URL (à définir dans Vercel après l'achat du domaine),
// 2. sinon champ siteUrl de site.config.json,
// 3. sinon valeur par défaut provisoire (sous-domaine Vercel).
const FALLBACK_SITE_URL = "https://ambulancetamuda.vercel.app";

function normalizeSiteUrl(value: string | undefined | null): string {
  if (!value) return "";
  try {
    const url = new URL(value.trim());
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    ) {
      return "";
    }
    return url.origin;
  } catch {
    return "";
  }
}

export const siteUrl =
  normalizeSiteUrl(typeof process !== "undefined" ? process.env.SITE_URL : undefined) ||
  normalizeSiteUrl(siteConfig.siteUrl) ||
  FALLBACK_SITE_URL;

function absolute(path: string) {
  return `${siteUrl}${path}`;
}

// Identité bilingue confirmée par l'entreprise le 22/12/2026 :
// la graphie arabe officielle est « تمودة إنجاد » ; ne pas utiliser d'autre variante.
export const companyIdentity = {
  nameAr: "تمودة إنجاد",
  disambiguationFr:
    "Entreprise privée indépendante de transport sanitaire et de service ambulancier à Tétouan ; sans lien avec les secours publics (15, 141), les contrats d’assistance médicale « Injad » proposés par des banques ou des assureurs, ni avec le site archéologique ou la zone de Tamuda.",
  disambiguationAr:
    "شركة خاصة مستقلة للنقل الصحي وخدمة الإسعاف بتطوان؛ لا صلة لها بخدمات الإنقاذ العمومية (15 و141)، ولا بعقود المساعدة الطبية «إنجاد» التي تقدّمها البنوك أو شركات التأمين، ولا بموقع تمودة الأثري أو منطقته.",
  // URL exacte de la fiche Google Maps (place_id) : portée par hasMap et sameAs.
  mapsPlaceUrl: "https://www.google.com/maps/place/?q=place_id:ChIJVV9dCHhDCw0RjV1fu3EiaYs",
} as const;

export const company = {
  name: "TAMUDA INJAD",
  nameAr: companyIdentity.nameAr,
  tagline: "Transport sanitaire à Tétouan",
  email: "tamuda.injad@gmail.com",
  street: "Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak",
  city: "Tétouan",
  country: "Maroc",
  whatsappPhone: siteConfig.whatsappPhone,
  whatsappMessage: siteConfig.whatsappMessage,
  phones: [
    { display: "+212 667 082 907", tel: "+212667082907" },
    { display: "+212 539 962 323", tel: "+212539962323" },
    { display: "+212 539 965 656", tel: "+212539965656" },
  ],
} as const;

export const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    "TAMUDA INJAD, Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan, Maroc",
  );

export const mapEmbedUrl =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent("Avenue Hassan II, Riad Ouchak, Tétouan, Maroc") +
  "&z=16&hl=fr&output=embed";

export type Faq = { q: string; a: string; to?: string; toLabel?: string };

export type Service = {
  slug: string;
  nav: string;
  title: string;
  seoTitle: string;
  description: string;
  card: string;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[]; points?: string[]; steps?: string[] }[];
  secondary?: { src: string; alt: string; caption: string; width?: number; height?: number };
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "transport-sanitaire",
    nav: "Transport sanitaire",
    title: "Transport sanitaire à Tétouan",
    seoTitle: "Transport sanitaire à Tétouan | TAMUDA INJAD",
    description:
      "TAMUDA INJAD organise le transport sanitaire à Tétouan : trajet en ambulance confirmé par téléphone. Pas de tarif publié ; urgence vitale : 15 ou 141.",
    card: "Un trajet en ambulance lorsque la personne doit être déplacée dans des conditions adaptées à sa mobilité, après confirmation de la demande.",
    image: "/photos/flotte-tamuda.jpg",
    imageAlt: "Plusieurs ambulances TAMUDA INJAD stationnées en file le long d’une rue, à Tétouan.",
    imageCaption: "Ambulances TAMUDA INJAD stationnées en file dans une rue de Tétouan.",
    intro: [
      "Le transport sanitaire est le déplacement d’une personne en ambulance, lorsque marcher ou utiliser un véhicule ordinaire n’est pas adapté. TAMUDA INJAD, établie à Tétouan, prend ce type de demande et confirme ce qui peut être organisé avant le départ.",
      "Il ne s’agit ni d’une consultation, ni d’un avis sur un traitement. Le site décrit la prestation annoncée par l’entreprise. Le détail de chaque trajet — horaire, lieu de prise en charge, modalités — est fixé directement avec elle.",
    ],
    sections: [
      {
        heading: "Dans quelles situations appelle-t-on ?",
        paragraphs: [
          "Les familles et les établissements contactent l’entreprise lorsqu’une personne doit rejoindre un rendez-vous, quitter un lieu de soins ou rentrer à une adresse, et que le trajet demande une ambulance. La mobilité peut être allongée ou simplement difficile dans un véhicule classique.",
          "Ce site ne classe pas ces situations en offres distinctes. Patient alité, fauteuil ou séance de soins : tout cela se discute comme une demande de transport sanitaire, et l’entreprise dit ce qu’elle peut prendre en charge.",
        ],
      },
      {
        heading: "Ce qu’il est utile de préparer",
        paragraphs: [
          "Quelques informations logistiques suffisent pour que l’échange soit clair. Inutile d’envoyer un diagnostic ou un dossier médical par le formulaire du site.",
        ],
        points: [
          "Adresse précise de départ et adresse de destination.",
          "Date et créneau souhaités, et une éventuelle marge de temps.",
          "Nom et numéro d’une personne joignable le jour du trajet.",
          "Accès : étage, ascenseur, marches, code, point de rendez-vous.",
          "La personne sera-t-elle allongée ou assise.",
        ],
      },
      {
        heading: "Ce que l’entreprise confirme",
        paragraphs: [
          "Après l’appel ou le message, TAMUDA INJAD indique si le transport peut être organisé et dans quelles conditions. Tant que cette confirmation n’est pas donnée, le trajet n’est pas engagé. Aucun délai d’arrivée ni aucun tarif n’est affiché ici : ces éléments, lorsqu’ils existent, sont communiqués directement.",
        ],
      },
      {
        heading: "Ce que cette page n’est pas",
        paragraphs: [
          "Elle ne remplace pas les secours publics. En cas d’urgence vitale au Maroc, il faut appeler le 15 (Protection civile) ou le 141 (SAMU). Si le 141 ne répond pas, rappelez le 15. Le transport sanitaire de TAMUDA INJAD est une prestation privée, distincte de ces numéros.",
        ],
      },
      {
        heading: "Allongée ou assise : la question qui cadre le trajet",
        paragraphs: [
          "Parmi les informations utiles à l’appel, une compte plus que les autres : la personne sera-t-elle allongée ou assise pendant le trajet. La réponse oriente le véhicule et l’aménagement nécessaires, et elle évite les mauvaises surprises le jour du déplacement. Ce n’est pas une question médicale, c’est une question d’organisation : elle aide l’entreprise à dire quel véhicule correspond à la demande.",
          "Si vous ne savez pas, dites-le simplement. L’échange permet de trancher avec vous : une personne qui tient assise tout du long et une personne qui doit rester allongée n’appellent pas le même véhicule. Ce détail, fixé à l’avance, rend le trajet plus simple pour tout le monde.",
        ],
      },
      {
                heading: "Comment le prix est-il fixé ?",
        paragraphs: [
          "Pour un trajet en ambulance entre une adresse et un établissement de santé, TAMUDA INJAD ne publie pas de barème, et cette page n’en invente pas. Le montant se construit à partir du trajet décrit, puis il est confirmé par téléphone avant le départ : c’est à ce moment-là qu’un chiffre est évoqué, jamais à l’avance sur une page web.",
          "Ce qui entre dans l’évaluation, pour ce type de trajet : la distance réelle entre le point de départ et la destination, la forme du trajet — aller simple vers un rendez-vous, aller-retour, attente sur place pendant les soins —, le moment de la journée, le véhicule et le matériel nécessaires, et la durée totale de la mission. Une sortie d’hôpital avec attente au bureau des sorties ne se calcule pas comme un aller simple en pleine journée.",
          "Pour obtenir un chiffrage, décrivez le trajet par téléphone ou par e-mail : les deux adresses, le moment souhaité, la situation de la personne. La réponse porte sur ce trajet-là, avec ses conditions. Tant que la confirmation n’est pas donnée, rien n’est engagé et aucun montant n’a été promis.",
        ],
        points: [
          "Distance réelle entre le point de départ et l’établissement visé.",
          "Forme du trajet : aller simple, aller-retour, attente sur place.",
          "Moment de la journée : jour, nuit, week-end, jour férié.",
          "Véhicule et matériel nécessaires au transport.",
          "Durée totale de la mission, temps d’attente compris.",
        ],
      },
      {
                heading: "Comment faire votre demande",
        paragraphs: [
          "Chez TAMUDA INJAD, une demande de transport sanitaire suit toujours le même chemin : un premier contact, une description claire du trajet, puis une confirmation explicite avant tout départ. Voici les étapes, dans l’ordre.",
        ],
        steps: [
          "Appelez l’un des trois numéros — +212 667 082 907, +212 539 962 323 ou +212 539 965 656 — ou écrivez à tamuda.injad@gmail.com.",
          "Décrivez le trajet : adresse de départ, établissement ou destination d’arrivée, date et créneau souhaités.",
          "Précisez la position de la personne pendant le trajet — allongée ou assise — ainsi que l’accès : étage, ascenseur, code, point de rendez-vous.",
          "Attendez la confirmation : l’entreprise dit si le transport peut être organisé, avec quel véhicule et dans quelles conditions.",
          "Le jour du trajet, restez joignable et signalez tout changement par téléphone.",
        ],
      },
    ],
    secondary: {
      src: "/photos/brancard-ambulance.jpg",
      width: 1600,
      height: 900,
      alt: "Membre d’équipe TAMUDA INJAD ouvrant l’arrière d’une ambulance ; brancard visible à l’intérieur, sans patient.",
      caption: "Brancard dans une ambulance TAMUDA INJAD, sans patient.",
    },
    faqs: [
      {
        q: "Comment organiser un transport sanitaire à Tétouan ?",
        a: "Appelez l’un des trois numéros de TAMUDA INJAD ou écrivez à tamuda.injad@gmail.com. Indiquez le départ, la destination, le moment souhaité, une personne joignable et les conditions d’accès. L’entreprise confirme ensuite ce qui peut être fait. N’envoyez pas de diagnostic par le formulaire du site.",
        to: "/contact",
        toLabel: "Écrire ou appeler",
      },
      {
        q: "Le transport sanitaire est-il un service d’urgence ?",
        a: "Non. C’est un trajet en ambulance organisé avec l’entreprise. Pour une urgence vitale, contactez la Protection civile au 15 ou le SAMU au 141.",
        to: "/services/urgences-secours",
        toLabel: "Lire la page Urgences et secours",
      },
      {
        q: "Un prix est-il affiché ?",
        a: "Non. Aucun barème n’a été communiqué pour publication. Les conditions du trajet sont données directement par l’entreprise, après description de la demande.",
      },
    ],
  },
  {
    slug: "intervention-24h",
    nav: "Intervention 24h/24 – 7j/7",
    title: "Intervention 24h/24 et 7j/7 à Tétouan",
    seoTitle: "Ambulance 24h/24 à Tétouan | TAMUDA INJAD",
    description:
      "Intervention 24h/24 et 7j/7 annoncée par TAMUDA INJAD à Tétouan. Trois numéros pour appeler à toute heure ; le transport est confirmé à l’échange, sans délai.",
    card: "Une ligne ouverte de jour comme de nuit. La réalisation d’un trajet précis est confirmée au moment de l’appel, sans délai d’arrivée affiché.",
    image: "/photos/intervention-tamuda.jpg",
    imageAlt: "Convoi d’ambulances TAMUDA INJAD circulant sur une avenue de Tétouan.",
    imageCaption: "Convoi d’ambulances TAMUDA INJAD sur une avenue de Tétouan.",
    intro: [
      "L’intervention 24h/24 et 7j/7 est l’une des cinq prestations annoncées par TAMUDA INJAD. Concrètement, les trois numéros de l’entreprise peuvent être composés à toute heure, y compris la nuit, le week-end et les jours fériés.",
      "Décrocher ou rappeler ne signifie pas qu’un véhicule est déjà en route. Chaque transport est confirmé après un échange : lieu, destination, moment, personne joignable. Aucun délai d’arrivée n’est publié sur ce site, parce qu’aucun délai n’a été communiqué.",
    ],
    sections: [
      {
        heading: "Ce que l’on prépare avant d’appeler",
        paragraphs: [
          "De nuit comme de jour, les mêmes informations rendent l’échange utile. Plus l’adresse est précise, plus la demande est simple à étudier.",
        ],
        points: [
          "Ville, quartier, rue et un repère visible.",
          "Destination du trajet.",
          "Heure souhaitée.",
          "Numéro d’une personne qui répondra sur place.",
          "Accès : porte, étage, ascenseur, code.",
        ],
      },
      {
        heading: "Disponibilité et confirmation",
        paragraphs: [
          "L’entreprise annonce une intervention continue. Elle reste seule juge, au téléphone, de ce qu’elle peut engager à l’instant de la demande. Ce site ne promet pas une équipe déjà libre, ni un temps de trajet.",
          "Si la demande ne peut pas être prise, l’échange le dira. Dans ce cas, et surtout si la situation est grave, les secours publics restent le bon réflexe : 15 ou 141.",
        ],
      },
      {
        heading: "La nuit n’est pas une urgence vitale",
        paragraphs: [
          "Un appel tardif peut concerner un retour à domicile, un transfert prévu à une heure inhabituelle ou une demande qui ne peut pas attendre le matin. Cela reste distinct d’une détresse immédiate. Douleur thoracique, perte de connaissance, accident, incendie : ce sont les numéros publics qu’il faut composer en premier.",
        ],
      },
      {
        heading: "La nuit, le week-end, les jours fériés",
        paragraphs: [
          "L’intervention annoncée 24h/24 couvre aussi les heures où l’on hésite à déranger : la nuit, le dimanche, les jours fériés. Les trois numéros publiés sur cette page sont ceux de l’entreprise à toute heure ; il n’existe pas de numéro de nuit séparé.",
          "Ce qui ne change pas la nuit : la règle de la confirmation. Un appel nocturne décrit un trajet, l’entreprise dit ce qu’elle peut organiser, et le transport n’est engagé qu’après cet échange. Ce qui reste prioritaire à toute heure : un danger immédiat se signale d’abord au 15 ou au 141, avant tout appel à une entreprise privée.",
        ],
      },
      {
                heading: "Comment le prix est-il fixé ?",
        paragraphs: [
          "Sur cette page comme ailleurs, TAMUDA INJAD n’affiche pas de barème. La disponibilité de jour comme de nuit est annoncée ; le prix d’un trajet précis, lui, se confirme au téléphone, après description de la demande. Aucun chiffre n’est inventé ici, de jour comme de nuit.",
          "L’évaluation tient compte des mêmes éléments que pour tout transport : la distance entre le départ et l’arrivée, le type de trajet, le véhicule et le matériel nécessaires, la durée totale de la mission. Le moment de l’appel — pleine journée, soirée, nuit, week-end, jour férié — fait partie de ces éléments : il change l’organisation, pas la règle, qui reste la confirmation avant le départ.",
          "Que l’appel ait lieu à midi ou à trois heures du matin, la marche à suivre est la même : décrivez le trajet, l’entreprise dit ce qu’elle peut organiser et à quelles conditions. Tant que cette confirmation n’est pas donnée, rien n’est engagé.",
        ],
        points: [
          "Distance entre le départ et la destination.",
          "Type de trajet : aller simple, aller-retour, attente sur place.",
          "Moment de l’appel : jour, nuit, week-end, jour férié.",
          "Véhicule et matériel nécessaires au transport.",
          "Durée totale de la mission, attentes comprises.",
        ],
      },
      {
                heading: "Comment faire votre demande",
        paragraphs: [
          "Une demande de nuit ne change pas la marche à suivre : chez TAMUDA INJAD, elle reste la même qu’en journée — un appel, une description claire, une confirmation explicite. Seul le moment change.",
        ],
        steps: [
          "Appelez l’un des trois numéros — +212 667 082 907, +212 539 962 323 ou +212 539 965 656 — à l’heure qui convient, de jour comme de nuit.",
          "Décrivez le trajet : adresse de départ, destination, moment souhaité, et pourquoi le trajet ne peut pas attendre le lendemain si c’est le cas.",
          "Précisez l’accès : étage, ascenseur, code, personne joignable sur place à cette heure-là.",
          "Attendez la confirmation : la disponibilité annoncée 24h/24 ne préjuge pas d’un trajet précis ; c’est l’échange qui le dit.",
          "Restez joignable jusqu’au départ, surtout de nuit : un numéro qui ne répond pas retarde l’organisation.",
        ],
      },
    ],
    secondary: {
      src: "/photos/ambulances-file-rue.jpg",
      width: 1600,
      height: 900,
      alt: "File d’ambulances TAMUDA INJAD dans une rue bordée de palmiers.",
      caption: "Quatre ambulances TAMUDA INJAD en file dans une rue bordée de palmiers.",
    },
    faqs: [
      {
        q: "Peut-on appeler TAMUDA INJAD la nuit ?",
        a: "Oui. L’entreprise annonce une intervention 24h/24 et 7j/7. Les numéros +212 667 082 907, +212 539 962 323 et +212 539 965 656 sont les lignes à composer. La possibilité de réaliser le transport demandé est confirmée pendant l’appel.",
        to: "/contact",
        toLabel: "Voir les trois numéros",
      },
      {
        q: "Un délai d’arrivée est-il garanti ?",
        a: "Non. Aucun délai n’est publié, parce qu’aucun délai officiel n’a été communiqué. Seule la confirmation donnée par l’entreprise vaut pour le trajet concerné.",
      },
      {
        q: "Que faire si la situation est grave ?",
        a: "Appelez le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD n’est pas le service public d’urgence.",
        to: "/services/urgences-secours",
        toLabel: "Urgences et secours",
      },
    ],
  },
  {
    slug: "accompagnement-medical",
    nav: "Accompagnement médical",
    title: "Accompagnement médical pendant le transport",
    seoTitle: "Accompagnement médical à Tétouan | TAMUDA INJAD",
    description:
      "Accompagnement médical annoncé par TAMUDA INJAD à Tétouan : présence pendant le transport, modalités confirmées par l’entreprise, sans protocole de soins.",
    card: "Une présence prévue pendant le trajet, lorsque la demande le justifie. Les conditions exactes sont dites par l’entreprise, pas sur cette page.",
    image: "/photos/cabine-ambulance-interieur.jpg",
    imageAlt: "Membre d’équipe en tenue devant le moniteur patient, dans l’habitacle d’une ambulance TAMUDA INJAD.",
    imageCaption: "Dans l’habitacle d’une ambulance TAMUDA INJAD : un membre d’équipe devant le moniteur patient.",
    intro: [
      "L’accompagnement médical est une prestation distincte du simple déplacement. Elle désigne, dans l’offre annoncée par TAMUDA INJAD, une présence associée au trajet, lorsque la demande le prévoit.",
      "Ce site ne décrit pas qui monte à bord, quel diplôme est requis, ni quels gestes sont réalisés. Ces précisions n’ont pas été communiquées pour publication. Elles se demandent directement à l’entreprise, en même temps que le trajet.",
    ],
    sections: [
      {
        heading: "Différence avec le transport sanitaire",
        paragraphs: [
          "Le transport sanitaire organise le déplacement en ambulance. L’accompagnement médical ajoute, lorsque c’est demandé et confirmé, une présence pendant ce déplacement. Les deux peuvent être liés : beaucoup de demandes commencent par un trajet, puis l’échange clarifie si un accompagnement est prévu.",
          "Seul l’échange avec TAMUDA INJAD permet de savoir ce qui sera mis en place. Un professionnel de santé qui suit la personne peut aussi indiquer, de son côté, le niveau de surveillance qu’il estime nécessaire. Ce site ne donne pas cet avis.",
        ],
      },
      {
        heading: "Comment formuler la demande",
        paragraphs: [
          "Décrivez le trajet, le moment, les adresses et le fait qu’un accompagnement est souhaité. N’écrivez pas le diagnostic dans le formulaire. Si un document doit circuler, l’entreprise dira par quel canal le transmettre, en dehors des champs libres de ce site.",
        ],
        points: [
          "Départ, destination, date.",
          "Personne joignable.",
          "Le souhait d’un accompagnement pendant le trajet.",
          "Les contraintes d’accès au lieu de prise en charge.",
        ],
      },
      {
        heading: "Ce qui n’est pas écrit ici",
        paragraphs: [
          "Aucun équipement n’est listé comme présent à bord, aucune qualification n’est affichée, aucun geste de soin n’est expliqué. Publier ces éléments sans source serait inexact. La page reste donc sur ce qui est vérifié : le nom de la prestation, les coordonnées, et le principe d’une confirmation avant le départ.",
        ],
      },
      {
        heading: "Demander l’accompagnement dès le premier appel",
        paragraphs: [
          "L’accompagnement se demande en même temps que le trajet, pas après. Dès le premier échange, dites que vous souhaitez une présence pendant le transport : cela permet à TAMUDA INJAD d’étudier la demande complète, plutôt que de recomposer le trajet en deux fois.",
          "La famille a aussi un rôle à cette étape : poser les questions pratiques qui préoccupent — qui sera présent, comment la personne est installée, ce qu’il faut prévoir à l’arrivée. Le site n’y répond pas, parce qu’il ne décrit pas de protocole de soins ; l’entreprise, elle, répond au cas par cas, dans les limites de ce qu’elle organise.",
        ],
      },
      {
                heading: "Comment le prix est-il fixé ?",
        paragraphs: [
          "Pour un transport avec accompagnement, TAMUDA INJAD ne publie pas de barème, et cette page n’en invente pas. Le montant d’un trajet où une personne est accompagnée se construit comme pour tout transport, puis il est confirmé par téléphone avant le départ. Aucun supplément n’est annoncé sur cette page, faute d’information confirmée à ce sujet.",
          "Les éléments qui entrent dans l’évaluation : la distance entre le départ et l’arrivée, le type de trajet — aller simple, aller-retour, attente sur place —, le moment de la journée, le véhicule, le matériel et la durée totale de la mission. La présence prévue d’un accompagnant fait partie du contexte décrit à l’appel ; ses modalités exactes sont confirmées en même temps que le reste.",
          "Pour obtenir un chiffrage, décrivez la demande par téléphone ou par e-mail : les deux adresses, la personne transportée, la présence d’un accompagnant, le moment souhaité. La réponse porte sur votre demande, pas sur une moyenne théorique. Sans confirmation, rien n’est engagé.",
        ],
        points: [
          "Distance entre le départ et la destination.",
          "Type de trajet : aller simple, aller-retour, attente sur place.",
          "Moment de la journée : jour, nuit, week-end, jour férié.",
          "Véhicule, matériel et présence d’un accompagnant, selon ce qui est confirmé.",
          "Durée totale de la mission, attentes comprises.",
        ],
      },
      {
                heading: "Comment faire votre demande",
        paragraphs: [
          "Demander un transport avec accompagnement ne change pas la démarche : contact, description, confirmation. Ce qui change, c’est ce qu’il faut préciser pendant l’échange — la personne transportée et sa présence à bord.",
        ],
        steps: [
          "Appelez l’un des trois numéros — +212 667 082 907, +212 539 962 323 ou +212 539 965 656 — ou écrivez à tamuda.injad@gmail.com.",
          "Décrivez le trajet : départ, destination, date et créneau souhaités.",
          "Dites qui sera transporté et dans quelle position — allongée ou assise — et si un accompagnant est prévu à bord ; ses modalités se confirment à l’appel.",
          "Précisez l’accès aux deux adresses : étage, ascenseur, marches, personne joignable.",
          "Attendez la confirmation ; le jour du trajet, restez joignable et signalez tout changement.",
        ],
      },
    ],
    secondary: {
      src: "/photos/moniteur-patient.jpg",
      width: 1600,
      height: 900,
      alt: "Écran d’un moniteur patient allumé, à côté d’un détendeur de bouteille de gaz, dans l’habitacle.",
      caption: "Moniteur patient allumé dans l’habitacle d’une ambulance TAMUDA INJAD, sans patient.",
    },
    faqs: [
      {
        q: "Comment fonctionne l’accompagnement médical ?",
        a: "Vous contactez TAMUDA INJAD et vous indiquez qu’un accompagnement est souhaité pendant le transport. L’entreprise précise alors ce qu’elle peut organiser. Le site ne décrit pas de protocole de soins et ne publie pas de qualification du personnel.",
        to: "/contact",
        toLabel: "Poser la question à l’entreprise",
      },
      {
        q: "Dois-je envoyer un dossier médical ?",
        a: "Pas par le formulaire du site. N’y inscrivez ni diagnostic, ni compte rendu, ni numéro d’assuré. Si un document est nécessaire, l’entreprise indiquera le moyen de le transmettre.",
      },
      {
        q: "Est-ce la même chose qu’un transfert hospitalier ?",
        a: "Non. Le transfert hospitalier concerne le trajet entre établissements ou vers une adresse. L’accompagnement médical concerne la présence pendant le transport. Les deux peuvent être demandés ensemble et sont confirmés séparément dans l’échange.",
        to: "/services/transfert-hospitalier",
        toLabel: "Voir le transfert hospitalier",
      },
    ],
  },
  {
    slug: "transfert-hospitalier",
    nav: "Transfert hospitalier",
    title: "Transfert hospitalier à Tétouan",
    seoTitle: "Transfert hospitalier à Tétouan | TAMUDA INJAD",
    description:
      "Transfert hospitalier avec TAMUDA INJAD à Tétouan : trajet entre deux établissements ou vers une adresse, organisé après confirmation. Coordonnées.",
    card: "Organiser un trajet entre deux établissements de santé, ou entre un établissement et une adresse, une fois la demande confirmée.",
    image: "/photos/ambulance-tamuda.jpg",
    imageAlt: "Ambulances TAMUDA INJAD stationnées en file dans une rue de Tétouan, avec des membres de l’équipe.",
    imageCaption: "Ambulances TAMUDA INJAD stationnées en file, avec des membres de l’équipe.",
    intro: [
      "Le transfert hospitalier est le déplacement d’une personne depuis un établissement de santé vers un autre, ou entre un établissement et une adresse convenue — souvent le domicile. TAMUDA INJAD l’annonce parmi ses prestations, depuis Tétouan.",
      "L’entreprise ne se substitue pas à l’établissement. Elle organise le trajet qui lui est demandé, après en avoir confirmé la possibilité. L’heure de sortie, le service d’accueil et le nom d’un interlocuteur sur place sont les points qui rendent cette organisation possible.",
    ],
    sections: [
      {
        heading: "Entre deux établissements",
        paragraphs: [
          "Lorsque la personne change de structure, le départ et l’arrivée ne se résument pas à deux adresses. Il faut savoir quel service libère la personne, à quelle heure approximative, et qui la reçoit. Ces éléments se communiquent au téléphone. TAMUDA INJAD confirme ensuite si le transfert peut être placé.",
        ],
      },
      {
        heading: "De l’établissement vers une adresse",
        paragraphs: [
          "Le retour vers un domicile ou vers une autre adresse relève du même service lorsqu’une ambulance est demandée. Précisez l’étage, la présence d’un ascenseur et l’endroit exact où l’équipe doit se présenter. Une personne de la famille joignable évite les attentes devant une porte fermée.",
        ],
        points: [
          "Nom de l’établissement de départ et, si vous le connaissez, du service.",
          "Destination complète.",
          "Créneau annoncé par l’établissement, s’il existe.",
          "Téléphone d’une personne présente au départ et à l’arrivée.",
        ],
      },
      {
        heading: "Ce qui reste du ressort des soignants",
        paragraphs: [
          "La décision de sortir, le mode de transport indiqué par l’équipe soignante et les documents qu’elle remet ne sont pas décidés par ce site. TAMUDA INJAD transporte selon la demande qui lui est confirmée. Pour une aggravation brutale avant le départ, les secours publics (15 ou 141) priment sur un transfert déjà envisagé.",
        ],
      },
      {
        heading: "Les informations qui accélèrent l’organisation",
        paragraphs: [
          "Un transfert se prépare à deux bouts : celui qui libère la personne et celui qui la reçoit. Plus les éléments ci-dessous sont clairs dès le premier appel, plus l’organisation de TAMUDA INJAD est rapide, et moins il y a d’allers-retours téléphoniques.",
        ],
        points: [
          "Le nom de l’établissement de départ et, si possible, du service.",
          "L’heure de sortie annoncée par l’établissement, même approximative.",
          "La destination complète, avec l’accès : étage, ascenseur, code.",
          "Un téléphone qui répond au départ et un autre à l’arrivée.",
          "Le souhait d’un accompagnement, si la prestation est envisagée.",
        ],
      },
      {
                heading: "Comment le prix est-il fixé ?",
        paragraphs: [
          "Pour un transfert entre deux établissements, ou d’un établissement vers une adresse, TAMUDA INJAD ne publie pas de barème et cette page n’en invente pas. Le montant se construit à partir du transfert décrit, puis il est confirmé par téléphone avant le départ, comme pour tout autre trajet.",
          "L’évaluation reprend les éléments habituels : la distance réelle entre les deux établissements, ou entre l’établissement et l’adresse d’arrivée, la forme du trajet — aller simple, aller-retour, attente sur place —, le moment de la journée, le véhicule et le matériel nécessaires, et la durée totale, attentes au sein des établissements comprises. Un transfert programmé se prépare : plus la description est précise, plus la confirmation est nette.",
          "Pour obtenir un chiffrage, appelez avec les deux adresses — établissement de départ, établissement ou adresse d’arrivée —, le créneau envisagé et, si vous le connaissez, l’heure de sortie ou de rendez-vous. La réponse porte sur ce transfert-là. Sans confirmation explicite, rien n’est engagé.",
        ],
        points: [
          "Distance réelle entre les deux établissements, ou vers l’adresse d’arrivée.",
          "Forme du trajet : aller simple, aller-retour, attente sur place.",
          "Moment de la journée : jour, nuit, week-end, jour férié.",
          "Véhicule et matériel nécessaires au transfert.",
          "Durée totale, attentes dans les établissements comprises.",
        ],
      },
      {
                heading: "Comment faire votre demande",
        paragraphs: [
          "Un transfert entre établissements se prépare mieux qu’il ne s’improvise. La démarche reste celle de l’entreprise — contact, description, confirmation — mais la description porte sur deux établissements, parfois sur une sortie programmée.",
        ],
        steps: [
          "Appelez l’un des trois numéros — +212 667 082 907, +212 539 962 323 ou +212 539 965 656 — ou écrivez à tamuda.injad@gmail.com.",
          "Nommez l’établissement de départ et la destination — autre établissement ou adresse —, avec le service ou l’étage si vous les connaissez.",
          "Indiquez le créneau envisagé et, s’il est connu, l’heure de sortie ou de rendez-vous : un transfert programmé se confirme plus sereinement.",
          "Précisez la position de la personne pendant le trajet et l’accès aux deux adresses.",
          "Attendez la confirmation ; si l’heure de sortie change, prévenez au plus tôt par téléphone.",
        ],
      },
    ],
    secondary: {
      src: "/photos/materiel-etagere.jpg",
      width: 1600,
      height: 900,
      alt: "Étagère de matériel : boîtes de colliers cervicaux, tensiomètre et tubulures, dans une ambulance.",
      caption: "Étagère de matériel dans l’habitacle d’une ambulance TAMUDA INJAD, sans patient.",
    },
    faqs: [
      {
        q: "Comment demander un transfert hospitalier ?",
        a: "Contactez TAMUDA INJAD avec l’établissement de départ, la destination, le créneau envisagé et un numéro joignable. L’entreprise dit si le transfert peut être organisé. Le formulaire du site ne doit pas contenir de compte rendu médical.",
        to: "/contact",
        toLabel: "Formuler la demande",
      },
      {
        q: "Le transfert inclut-il l’accompagnement ?",
        a: "Pas automatiquement. L’accompagnement médical est une prestation à part, que l’on peut demander en même temps. Elle n’est mise en place que si l’entreprise la confirme.",
        to: "/services/accompagnement-medical",
        toLabel: "Accompagnement médical",
      },
      {
        q: "Peut-on réserver un retour à domicile ?",
        a: "Oui, c’est une demande de transfert vers une adresse. Décrivez l’accès (étage, ascenseur, point de rendez-vous). La faisabilité est confirmée par l’entreprise, pas par cette page.",
      },
    ],
  },
  {
    slug: "urgences-secours",
    nav: "Urgences & secours",
    title: "Urgences et secours : ce qu’il faut savoir",
    seoTitle: "Urgences et secours à Tétouan | TAMUDA INJAD",
    description:
      "TAMUDA INJAD est une entreprise de transport sanitaire à Tétouan, pas le SAMU. Urgence vitale : appelez le 15 ou le 141. Sinon, contactez l’entreprise.",
    card: "Une prestation annoncée par l’entreprise, distincte des secours publics. En danger immédiat : 15 ou 141, avant tout autre appel.",
    image: "/photos/base-tamuda.jpg",
    imageAlt: "Vue aérienne des ambulances et des locaux de TAMUDA INJAD à Tétouan.",
    imageCaption: "Vue aérienne des ambulances et des locaux de TAMUDA INJAD à Tétouan.",
    intro: [
      "Urgences et secours figure parmi les services annoncés par TAMUDA INJAD. Cette page sert d’abord à éviter une confusion : l’entreprise n’est pas la Protection civile et n’est pas le SAMU.",
      "Si une vie est en danger — personne inconsciente, qui respire mal, accident, incendie, douleur thoracique brutale — composez le 15 ou le 141 avant d’appeler TAMUDA INJAD. Ces numéros sont ceux des secours publics au Maroc.",
    ],
    sections: [
      {
        heading: "Les numéros publics, à garder en tête",
        paragraphs: [
          "Au Maroc, la Protection civile répond au 15 : accidents, incendies, secours. Le SAMU, aide médicale urgente, répond au 141. Le SAMU n’est pas joignable de la même façon dans toutes les régions : si le 141 ne décroche pas, rappelez le 15. La police secours est au 19 en ville, la Gendarmerie royale au 177 hors agglomération.",
          "Ce rappel est informatif. Il ne s’agit pas d’un conseil de geste ou d’un diagnostic. En cas de doute sur la gravité, ce sont ces standards qu’il faut composer.",
        ],
        points: [
          "15 — Protection civile",
          "141 — SAMU, aide médicale urgente",
          "19 — Police secours",
          "177 — Gendarmerie royale",
        ],
      },
      {
        heading: "Quand contacter TAMUDA INJAD",
        paragraphs: [
          "Lorsque la situation n’est pas une urgence vitale et qu’il faut un transport en ambulance — de jour ou de nuit — les numéros de l’entreprise sont les bons. L’intitulé « urgences et secours » correspond à cette prestation privée, confirmée au cas par cas.",
          "TAMUDA INJAD peut aussi être jointe pour exposer un besoin de transport alors que les secours publics ont déjà été appelés, si ceux-ci vous orientent vers un transport privé. Ne retardez pas le 15 ou le 141 pour passer d’abord par l’entreprise.",
        ],
      },
      {
        heading: "Ce que le site ne fera pas",
        paragraphs: [
          "Aucun symptôme n’est interprété ici, aucun médicament n’est conseillé, aucune manœuvre de secourisme n’est enseignée. Pour cela, les régulateurs du 15 et du 141 sont les interlocuteurs. La page se limite à orienter l’appel vers le bon numéro et à expliquer le rôle de l’entreprise.",
        ],
      },
      {
        heading: "En résumé : qui appeler, quand",
        paragraphs: [
          "Le réflexe tient en une phrase : le danger immédiat va aux secours publics, le transport organisé va à l’entreprise privée. Tout le reste — l’hésitation, le doute sur la gravité, une situation qui dégénère pendant l’attente — se règle en appelant le 15 ou le 141 d’abord.",
          "L’article « Ambulance privée ou SAMU : qui appeler, quand ? » du blog reprend ce choix en détail, avec un tableau comparatif des deux circuits.",
        ],
        points: [
          "Danger immédiat, détresse vitale : 15 ou 141, avant tout autre appel.",
          "Trajet organisé — rendez-vous, sortie d’hôpital, transfert, retour à domicile : les numéros de TAMUDA INJAD.",
          "Situation grave dont vous doutez : les secours publics, pas une entreprise privée.",
        ],
      },
      {
                heading: "Comment le prix est-il fixé ?",
        paragraphs: [
          "Pour les départs rapides qui relèvent d’une entreprise privée — un trajet vers un établissement quand la situation n’est pas une urgence vitale —, TAMUDA INJAD ne publie pas de barème et cette page n’en invente pas. Le montant d’un trajet de ce type se confirme par téléphone, au moment de l’appel, avant tout départ.",
          "Rappel utile avant de parler de prix : en danger immédiat, l’appel passe avant tout calcul. Le 15 (Protection civile) et le 141 (SAMU) sont les numéros à composer d’abord. Pour un transport organisé en urgence non vitale — une douleur qui ne met pas la vie en jeu, une sortie d’hôpital à organiser dans la journée —, l’évaluation reprend les éléments habituels : distance, forme du trajet, moment de la journée, véhicule et matériel, durée totale de la mission.",
          "Quand vous appelez pour un trajet de ce type, décrivez la situation telle qu’elle est, sans la minimiser ni la dramatiser : l’entreprise dit alors ce qu’elle peut organiser, et à quelles conditions. Le chiffre, s’il y en a un, est donné pendant cet échange, jamais après le départ.",
        ],
        points: [
          "Distance entre le départ et la destination.",
          "Forme du trajet : aller simple, aller-retour, attente sur place.",
          "Moment de l’appel : jour, nuit, week-end, jour férié.",
          "Véhicule et matériel nécessaires.",
          "Urgence vitale : 15 ou 141 d’abord, avant tout appel privé.",
        ],
      },
      {
                heading: "Comment faire votre demande",
        paragraphs: [
          "Avant toute chose, la règle qui prime : en danger immédiat, appelez le 15 (Protection civile) ou le 141 (SAMU) avant tout autre numéro. Pour un départ rapide qui n’est pas une urgence vitale, la démarche chez TAMUDA INJAD reste l’appel, la description, la confirmation.",
        ],
        steps: [
          "Vérifiez d’abord la nature de la situation : danger immédiat → 15 ou 141 ; transport organisé en urgence non vitale → les numéros de l’entreprise.",
          "Appelez l’un des trois numéros — +212 667 082 907, +212 539 962 323 ou +212 539 965 656.",
          "Décrivez la situation telle qu’elle est, sans la minimiser ni la dramatiser : ce qui se passe, où, depuis quand.",
          "Précisez le départ et la destination, et l’accès : étage, ascenseur, personne sur place.",
          "Attendez la confirmation de l’entreprise ; si la situation bascule vers une urgence vitale pendant l’échange, les secours publics restent le premier réflexe.",
        ],
      },
    ],
    secondary: {
      src: "/photos/sac-urgences-ouvert.jpg",
      width: 1600,
      height: 900,
      alt: "Sacoche de secours ouverte : gants d’examen, boîtes et matériel emballé.",
      caption: "Sacoche de secours ouverte : gants d’examen, boîtes et matériel emballé.",
    },
    faqs: [
      {
        q: "Quel numéro appeler en urgence vitale à Tétouan ?",
        a: "Le 15 (Protection civile) ou le 141 (SAMU). Si le 141 ne répond pas, rappelez le 15. N’attendez pas une réponse de TAMUDA INJAD pour un danger immédiat.",
      },
      {
        q: "TAMUDA INJAD est-elle une ambulance publique ?",
        a: "Non. C’est une entreprise privée de transport sanitaire, basée avenue Hassan II, Riad Ouchak, à Tétouan. Elle annonce aussi une prestation « urgences et secours », qui ne se confond pas avec les numéros 15 et 141.",
        to: "/a-propos",
        toLabel: "Présentation de l’entreprise",
      },
      {
        q: "Puis-je quand même appeler l’entreprise ?",
        a: "Oui, pour un transport qui n’est pas une urgence vitale, à toute heure : +212 667 082 907, +212 539 962 323 ou +212 539 965 656. Le trajet n’est engagé qu’après confirmation.",
        to: "/services/intervention-24h",
        toLabel: "Intervention 24h/24",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const faqs: Faq[] = [
  {
    q: "Comment contacter une ambulance à Tétouan ?",
    a: "Appelez TAMUDA INJAD au +212 667 082 907, au +212 539 962 323 ou au +212 539 965 656. Vous pouvez aussi écrire à tamuda.injad@gmail.com. Donnez le lieu de départ, la destination, le moment souhaité et un numéro pour vous rappeler. L’entreprise confirme ensuite ce qui peut être organisé.",
    to: "/contact",
    toLabel: "Page contact",
  },
  {
    q: "Comment organiser un transport sanitaire ?",
    a: "Décrivez le trajet et l’accès : adresses, date, étage, ascenseur, point de rendez-vous, personne joignable. Ne transmettez pas de diagnostic dans le formulaire. Le transport n’est pas engagé tant que TAMUDA INJAD ne l’a pas confirmé.",
    to: "/services/transport-sanitaire",
    toLabel: "Transport sanitaire",
  },
  {
    q: "Comment demander un transfert hospitalier ?",
    a: "Indiquez l’établissement de départ, la destination, le créneau envisagé et un contact joignable sur place. Le transfert entre deux établissements ou vers une adresse fait partie des prestations annoncées. Sa réalisation est confirmée au cas par cas.",
    to: "/services/transfert-hospitalier",
    toLabel: "Transfert hospitalier",
  },
  {
    q: "Comment fonctionne l’accompagnement médical ?",
    a: "C’est une présence prévue pendant le trajet, lorsque vous la demandez. Les conditions exactes — qui accompagne, selon quel besoin — sont précisées par l’entreprise pendant l’échange. Ce site ne publie ni qualification, ni liste de matériel, ni geste de soin.",
    to: "/services/accompagnement-medical",
    toLabel: "Accompagnement médical",
  },
  {
    q: "Quels sont les horaires annoncés ?",
    a: "TAMUDA INJAD annonce une intervention 24h/24 et 7j/7. Un appel peut donc être passé à toute heure. Cela ne publie pas un délai d’arrivée : la possibilité de faire le trajet demandé est dite au moment de l’échange.",
    to: "/services/intervention-24h",
    toLabel: "Intervention 24h/24",
  },
  {
    q: "Où se trouve TAMUDA INJAD ?",
    a: "Avenue Hassan II, immeuble Mtalssi, n° 2, Riad Ouchak, Tétouan, Maroc. Le repère affiché sur la carte correspond à cette adresse, avenue Hassan II dans le secteur de Riad Ouchak. L’immeuble n’est pas identifié comme un point séparé dans les données cartographiques publiques.",
    to: "/zone-intervention",
    toLabel: "Localisation et accès",
  },
  {
    q: "Comment obtenir des informations sur un transport ?",
    a: "Par téléphone ou par e-mail, avec le départ, la destination et la date. Le site ne publie pas de tarif. Les conditions sont communiquées directement par l’entreprise. Évitez d’écrire des informations médicales dans un message libre.",
    to: "/contact",
    toLabel: "Formulaire de contact",
  },
  {
    q: "TAMUDA INJAD remplace-t-elle le SAMU ?",
    a: "Non. En urgence vitale au Maroc, appelez le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée que l’on contacte pour organiser un transport sanitaire.",
    to: "/services/urgences-secours",
    toLabel: "Urgences et secours",
  },
  {
    q: "Quels services sont annoncés ?",
    a: "Cinq prestations : transport sanitaire, intervention 24h/24 et 7j/7, accompagnement médical, transfert hospitalier, urgences et secours. D’anciennes pages du site citaient d’autres intitulés ; ils ne sont plus présentés comme des offres distinctes.",
    to: "/services",
    toLabel: "Les cinq services",
  },
  {
    q: "L’entreprise se déplace-t-elle hors de Tétouan ?",
    a: "Elle est établie à Tétouan. Pour un départ ou une arrivée ailleurs, la faisabilité se confirme à chaque demande. Ce site ne publie pas de liste de villes garanties.",
    to: "/zone-intervention",
    toLabel: "Zone d’intervention",
  },
  {
    q: "Faut-il un dossier médical pour être rappelé ?",
    a: "Non. Le nom, un téléphone, le trajet et le moment suffisent pour une prise de contact. Les informations de santé détaillées ne vont pas dans le formulaire.",
  },
  {
    q: "Une prise en charge est-elle promise ?",
    a: "Non. Le site ne dit rien d’un remboursement, d’une assurance ou d’une convention. Ces questions se posent à l’organisme qui vous couvre, et les conditions du transport se demandent à l’entreprise.",
  },
  {
    q: "TAMUDA INJAD est-il lié aux contrats d’assistance « Injad » des banques ?",
    a: "Non. TAMUDA INJAD est une entreprise privée indépendante de transport sanitaire à Tétouan. Elle n’a aucun lien avec les contrats d’assistance médicale proposés par des banques ou des assureurs sous le nom « Injad », ni avec les secours publics (15, 141), ni avec le site archéologique ou la zone de Tamuda.",
    to: "/a-propos",
    toLabel: "À propos de TAMUDA INJAD",
  },
];

export const reasons = [
  {
    title: "Une adresse à Tétouan",
    text: "Avenue Hassan II, immeuble Mtalssi, n° 2, Riad Ouchak. L’entreprise peut être située et jointe, pas seulement décrite.",
  },
  {
    title: "Trois lignes et un e-mail",
    text: "Deux fixes et un mobile, plus tamuda.injad@gmail.com. Chaque numéro est un lien d’appel.",
  },
  {
    title: "Cinq prestations nommées",
    text: "Transport sanitaire, intervention 24h/24, accompagnement médical, transfert hospitalier, urgences et secours. Rien d’autre n’est présenté comme une offre confirmée.",
  },
  {
    title: "Une confirmation avant le départ",
    text: "Le trajet est discuté puis confirmé. Le site n’affiche ni prix, ni délai, ni agrément qui n’aurait pas été communiqué.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Vous appelez ou vous écrivez",
    text: "Départ, destination, moment souhaité, téléphone d’une personne joignable. Pas de diagnostic dans le message.",
  },
  {
    n: "02",
    title: "L’entreprise étudie la demande",
    text: "Elle vérifie ce qu’elle peut organiser. Cette étape se fait avec elle, pas automatiquement sur le site.",
  },
  {
    n: "03",
    title: "Vous recevez une confirmation",
    text: "Si le transport est retenu, les modalités convenues vous sont dites. Sans cette confirmation, rien n’est engagé.",
  },
  {
    n: "04",
    title: "Le trajet a lieu comme convenu",
    text: "Prise en charge au lieu annoncé et arrivée à la destination confirmée. Un changement se signale par téléphone.",
  },
];

// Paires FR/AR et pages indexables : source unique partagée avec le sitemap
// (seo-pages.json, lu aussi par scripts/sync-seo-files.mjs).
const AR_PATHS = new Set<string>(seoPages.pairs.map((pair) => pair.ar));

export function hasArVersion(path: string): boolean {
  const normalized = path === "" ? "/" : path;
  if (normalized === "/ar" || normalized.startsWith("/ar/")) return true;
  const arPath = normalized === "/" ? "/ar" : `/ar${normalized}`;
  return AR_PATHS.has(arPath);
}

/** URL absolue d'une page, avec la barre finale de la racine comme dans le sitemap. */
function pageUrl(path: string) {
  if (path === "/" || path === "") return `${siteUrl}/`;
  return new URL(path, `${siteUrl}/`).href;
}

const HREFLANG_FR = "fr-MA";
const HREFLANG_AR = "ar-MA";

export function pageMeta(
  title: string,
  description: string,
  path: string,
  extraLinks: (Record<string, string> & { rel: string })[] = [],
  image = "/photos/ville.jpg",
) {
  const canonical = pageUrl(path);
  const isAr = path === "/ar" || path.startsWith("/ar/");
  // `hrefLang` (casse React) et non `hreflang` : le HTML parse les noms
  // d'attributs sans tenir compte de la casse, et React n'émet aucune alerte
  // sur la casse canonique. Vérifié dans le DOM : l'attribut ressort en
  // `hreflang`.
  const links: (Record<string, string> & { rel: string })[] = [{ rel: "canonical", href: canonical }];
  const pair = seoPages.pairs.find((entry) => entry.fr === path || entry.ar === path);
  if (pair) {
    // hreflang croisé, uniquement lorsque la contrepartie existe réellement.
    links.push(
      { rel: "alternate", hrefLang: HREFLANG_FR, href: pageUrl(pair.fr) },
      { rel: "alternate", hrefLang: HREFLANG_AR, href: pageUrl(pair.ar) },
      { rel: "alternate", hrefLang: "x-default", href: pageUrl(pair.fr) },
    );
  }
  const ogImage = absolute(image);
  const twitterImage = absolute("/images/logo.png");
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: company.name },
      { property: "og:locale", content: isAr ? "ar_MA" : "fr_MA" },
      {
        property: "og:locale:alternate",
        content: isAr ? "fr_MA" : "ar_MA",
      },
      { property: "og:image", content: ogImage },
      { property: "og:image:alt", content: company.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: twitterImage },
      { name: "robots", content: "index, follow" },
      { name: "geo.placename", content: "Tétouan" },
      { name: "geo.region", content: "MA-01" },
    ],
    links: [...links, ...extraLinks],
  };
}

/**
 * WebPage de la page courante : rattache la page au site et à l'entreprise.
 * L'entreprise reste décrite une seule fois (businessJsonLd) ; Organization
 * serait un doublon du même nœud, LocalBusiness en étant un sous-type.
 */
export function webPageJsonLd(options: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage";
  breadcrumb?: { name: string; url: string }[];
}) {
  const url = pageUrl(options.path);
  const pageType = options.type ?? "WebPage";
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: options.path === "/ar" || options.path.startsWith("/ar/") ? "ar-MA" : "fr-MA",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#business` },
    ...(pageType !== "WebPage" ? { mainEntity: { "@id": `${siteUrl}/#business` } } : {}),
    ...(options.breadcrumb
      ? {
          // Fil d'Ariane imbriqué : sans @context interne, il hérite de celui
          // de la page dans le même bloc JSON-LD.
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: options.breadcrumb.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              item: item.url.startsWith("http") ? item.url : `${siteUrl}${item.url}`,
            })),
          },
        }
      : {}),
  };
}

export function businessJsonLd() {
  // sameAs : uniquement des URL officielles vérifiées. Au 22/12/2026, seul le lien
  // de la fiche Google Maps existe ; aucun réseau social officiel n'est identifié.
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EmergencyService"],
    "@id": `${siteUrl}/#business`,
    name: company.name,
    alternateName: companyIdentity.nameAr,
    url: `${siteUrl}/`,
    sameAs: [companyIdentity.mapsPlaceUrl],
    hasMap: companyIdentity.mapsPlaceUrl,
    image: [`${siteUrl}/photos/ambulance-devant-agence.jpg`, `${siteUrl}/images/logo.png`],
    logo: `${siteUrl}/images/logo.png`,
    telephone: company.phones.map((phone) => phone.tel),
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      addressLocality: company.city,
      addressRegion: "Tanger-Tétouan-Al Hoceïma",
      // Valeurs transmises par la propriétaire le 18/12/2026 (lot 2.1) :
      // code postal 93030 (document de correspondance, provenance officielle à confirmer) ;
      // GPS proposé, point d'entrée de l'immeuble à confirmer.
      // Voir docs/validation-metier-phase2.md.
      postalCode: "93030",
      addressCountry: "MA",
    },
    geo: { "@type": "GeoCoordinates", latitude: 35.567056, longitude: -5.370667 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    contactPoint: company.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "reservations",
      availableLanguage: ["fr", "ar"],
      areaServed: "MA",
    })),
    knowsLanguage: ["fr", "ar"],
    areaServed: { "@type": "City", name: "Tétouan" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations de transport sanitaire",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.nav,
          url: `${siteUrl}/services/${service.slug}`,
        },
      })),
    },
    description:
      "Entreprise de transport sanitaire à Tétouan : intervention 24h/24 et 7j/7, accompagnement médical, transfert hospitalier, urgences et secours. Distincte des secours publics (15 et 141).",
    disambiguatingDescription: companyIdentity.disambiguationFr,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "TAMUDA INJAD",
    url: `${siteUrl}/`,
    inLanguage: ["fr-MA", "ar-MA"],
    publisher: { "@id": `${siteUrl}/#business` },
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.nav,
    serviceType: service.nav,
    description: service.description,
    ...(siteUrl
      ? {
          url: `${siteUrl}/services/${service.slug}`,
          provider: { "@id": `${siteUrl}/#business` },
        }
      : {}),
    areaServed: { "@type": "City", name: "Tétouan" },
  };
}

export const articleFaqs: Faq[] = [
  {
    q: "Puis-je appeler une ambulance privée en cas d’urgence vitale ?",
    a: "En danger immédiat, appelez d’abord le 15 (Protection civile) ou le 141 (SAMU). Les secours publics sont conçus pour ces situations. Une ambulance privée comme TAMUDA INJAD est le bon contact pour un transport qui n’est pas une urgence vitale, ou lorsque les secours publics vous orientent vers un transport privé.",
    to: "/services/urgences-secours",
    toLabel: "Voir la page Urgences et secours",
  },
  {
    q: "Le 141 ne répond pas, que faire ?",
    a: "Le SAMU n’est pas joignable de la même façon dans toutes les régions du Maroc. Si le 141 ne décroche pas, rappelez le 15 : la Protection civile prend les appels d’urgence partout dans le pays.",
  },
  {
    q: "Une ambulance privée peut-elle faire un transfert vers une autre ville ?",
    a: "Une destination plus lointaine peut être demandée ; elle n’est pas promise à l’avance. L’entreprise confirme appel par appel si le trajet est possible, avec ses conditions. Décrivez le départ, la destination et le moment souhaité.",
    to: "/zone-intervention",
    toLabel: "Zone d’intervention",
  },
  {
    q: "Comment obtenir le prix d’un trajet en ambulance privée ?",
    a: "En décrivant la demande par téléphone ou par e-mail : départ, destination, moment, accès. TAMUDA INJAD ne publie pas de barème sur son site ; les conditions du trajet sont confirmées par téléphone avant le départ.",
    to: "/contact",
    toLabel: "Contacter l’entreprise",
  },
];

export function articleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Ambulance privée ou SAMU : qui appeler, quand ?",
    description:
      "Urgence vitale : 15 ou 141. Transport organisé : une ambulance privée. Le guide pour choisir le bon numéro à Tétouan, avec un tableau comparatif et les erreurs à éviter.",
    inLanguage: "fr",
    datePublished: "2026-11-28",
    dateModified: "2026-12-17",
    author: { "@id": `${siteUrl}/#business` },
    publisher: { "@id": `${siteUrl}/#business` },
    mainEntityOfPage: `${siteUrl}/blog/ambulance-privee-ou-samu`,
    image: [`${siteUrl}/photos/cortege-ambulances-aerien.jpg`],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${siteUrl}${item.url}`,
    })),
  };
}
