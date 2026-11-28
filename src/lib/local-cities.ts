import { siteUrl, type Faq } from "./site";

export type LocalCity = {
  slug: string;
  city: string;
  nav: string;
  title: string;
  seoTitle: string;
  description: string;
  card: string;
  image: string;
  imageAlt: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[]; points?: string[]; steps?: string[] }[];
  faqs: Faq[];
};

// Sections partagées entre les pages de communes, pour garder le même
// discours honnête partout : pas de tarif, pas de délai, confirmation avant départ.
const prixSection = {
  heading: "Comment le prix est-il fixé ?",
  paragraphs: [
    "TAMUDA INJAD ne publie pas de barème, et cette page n'en invente pas. Un prix se construit à partir d'éléments concrets, puis il est confirmé par téléphone avant le départ : c'est à ce moment-là qu'un montant est évoqué, pour le trajet décrit, jamais à l'avance sur une page web.",
    "Les facteurs qui entrent dans cette évaluation sont simples : la distance entre le départ et l'arrivée, le type de trajet — aller simple, aller-retour, attente sur place —, le moment de la journée, le véhicule et le matériel nécessaires, et la durée totale de la mission, attentes comprises. Un trajet de nuit ou une longue attente à l'hôpital ne se discutent pas comme un trajet simple en journée.",
    "Pour obtenir un chiffrage, décrivez la demande par téléphone ou par e-mail. La réponse porte sur votre trajet à vous, avec ses conditions et ses modalités. Tant que la confirmation n'est pas donnée, rien n'est engagé, et aucun montant n'a été promis.",
  ],
  points: [
    "Distance entre le départ et la destination.",
    "Type de trajet : aller simple, aller-retour, attente sur place.",
    "Moment de la journée : jour, nuit, week-end, jour férié.",
    "Véhicule et matériel nécessaires au transport.",
    "Durée totale de la mission, attentes comprises.",
  ],
};

const demandeSection = {
  heading: "Comment faire votre demande",
  paragraphs: [
    "La demande suit toujours le même chemin chez TAMUDA INJAD : un premier contact, une description claire, puis une confirmation explicite avant tout départ. Voici les étapes, dans l'ordre.",
  ],
  steps: [
    "Appelez l'un des trois numéros — +212 667 082 907, +212 539 962 323 ou +212 539 965 656 — ou écrivez à tamuda.injad@gmail.com.",
    "Décrivez le trajet : adresse de départ, destination, date et créneau souhaités.",
    "Précisez l'accès et le contexte : étage, ascenseur, code, point de rendez-vous, personne joignable sur place.",
    "Attendez la confirmation : l'entreprise dit si le transport peut être organisé et dans quelles conditions.",
    "Le jour du trajet, restez joignable et signalez tout changement par téléphone.",
  ],
};

export const localCities: LocalCity[] = [
  {
    slug: "ambulance-martil",
    city: "Martil",
    nav: "Ambulance à Martil",
    title: "Ambulance à Martil : demander un transport avec TAMUDA INJAD",
    seoTitle: "Ambulance Martil | Transport sanitaire | TAMUDA INJAD",
    description:
      "TAMUDA INJAD, établie à Tétouan, étudie les demandes de transport sanitaire dont le départ ou l'arrivée est à Martil. Comment formuler la demande, ce qu'il faut préparer, ce que la page ne promet pas.",
    card: "Un trajet vers ou depuis Martil, organisé après confirmation au téléphone. La page décrit la démarche, pas une zone garantie.",
    image: "/photos/cabine.jpg",
    imageAlt:
      "Illustration d'une cabine sanitaire avec brancard, sans patient. Image non contractuelle, ce n'est pas un véhicule de TAMUDA INJAD.",
    intro: [
      "Martil est une commune côtière de la province de Tétouan. TAMUDA INJAD, établie avenue Hassan II à Tétouan, reçoit des demandes de transport sanitaire dont le départ ou l'arrivée se situe à Martil. Cette page explique comment formuler une telle demande et ce qu'il est utile de préparer.",
      "Elle ne promet rien d'avance : ni zone desservie de façon garantie, ni tarif, ni délai. Chaque trajet — vers Tétouan, vers un établissement, vers une autre commune — se décrit au téléphone et se confirme avant d'être engagé.",
    ],
    sections: [
      {
        heading: "Un trajet entre Martil et Tétouan",
        paragraphs: [
          "Les demandes qui concernent Martil sont en général des trajets reliés à la ville de Tétouan : rejoindre un rendez-vous médical, quitter un établissement de soins après une sortie, revenir à domicile. Ce sont des exemples de demandes que l'entreprise étudie, pas une liste de trajets garantis.",
          "Dans chaque cas, la démarche reste la même : l'appel décrit le trajet, l'entreprise dit ce qu'elle peut organiser, et le transport n'est engagé qu'après cette confirmation. Si la demande ne peut pas être prise, l'échange le dit tout aussi clairement.",
        ],
      },
      {
        heading: "Ce qu'il faut préciser quand le départ est à Martil",
        paragraphs: [
          "Une commune côtière mêle résidences principales, résidences saisonnières et rues secondaires. Plus l'adresse est précise, plus l'échange est simple : un nom de rue seul ne suffit pas toujours. Les points suivants rendent la demande exploitable dès le premier appel.",
        ],
        points: [
          "L'adresse exacte à Martil, avec un repère visible si possible.",
          "L'accès : étage, ascenseur, marches, code, porte ou point de rendez-vous.",
          "La destination complète, à Tétouan ou ailleurs.",
          "La date et le créneau souhaités, avec une marge de temps si le rendez-vous est fixé.",
          "Le téléphone d'une personne joignable au départ et à l'arrivée.",
        ],
      },
      {
        heading: "Ce que cette page ne promet pas",
        paragraphs: [
          "Elle n'affiche pas de liste de communes desservies de façon garantie, pas plus qu'elle n'affiche de tarif ou de délai. L'entreprise confirme appel par appel si le trajet demandé peut être organisé. En cas d'urgence vitale à Martil comme ailleurs, les secours publics restent le premier réflexe : le 15 (Protection civile) ou le 141 (SAMU).",
        ],
      },
      prixSection,
      demandeSection,
      {
        heading: "En résumé",
        paragraphs: [
          "Pour un transport dont le départ ou l'arrivée est à Martil, contactez l'entreprise avec les deux adresses, le moment souhaité et un numéro joignable. La confirmation vaut contrat de la démarche : sans elle, rien n'est engagé.",
        ],
        points: [
          "Trajet organisé — rendez-vous, sortie d'hôpital, retour à domicile : les numéros de TAMUDA INJAD.",
          "Danger immédiat : 15 ou 141, avant tout autre appel.",
          "Aucun tarif, aucun délai, aucune zone garantie sur cette page : tout se confirme au téléphone.",
        ],
      },
    ],
    faqs: [
      {
        q: "Organisez-vous un transport depuis Martil ?",
        a: "L'entreprise étudie chaque demande dont le départ ou l'arrivée est à Martil, comme toute autre demande. Décrivez le trajet par téléphone ; elle confirme si le transport peut être organisé et dans quelles conditions. Cette page ne promet pas de zone desservie de façon garantie.",
        to: "/contact",
        toLabel: "Contacter l'entreprise",
      },
      {
        q: "Le trajet peut-il relier Martil à une autre ville que Tétouan ?",
        a: "Une destination plus lointaine peut être demandée ; elle n'est pas promise à l'avance. L'entreprise confirme appel par appel si le trajet est possible, avec ses conditions. Décrivez le départ, la destination et le moment souhaité.",
        to: "/zone-intervention",
        toLabel: "Zone d'intervention",
      },
      {
        q: "Combien de temps à l'avance faut-il appeler ?",
        a: "Il n'existe pas de règle publiée. Plus la demande est décrite tôt, plus l'organisation est simple, notamment pour un transfert avec un créneau de sortie. La faisabilité reste confirmée au moment de l'échange, jamais à l'avance sur une page.",
      },
      {
        q: "Urgence à Martil : quel numéro appeler ?",
        a: "En urgence vitale, appelez le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport, distincte des secours publics. Pour un trajet organisé qui n'est pas une urgence vitale, ses trois numéros sont les bons.",
        to: "/services/urgences-secours",
        toLabel: "Urgences et secours",
      },
    ],
  },
  {
    slug: "ambulance-mdiq",
    city: "M'diq",
    nav: "Ambulance à M'diq",
    title: "Ambulance à M'diq : demander un transport avec TAMUDA INJAD",
    seoTitle: "Ambulance M'diq | Transport sanitaire | TAMUDA INJAD",
    description:
      "TAMUDA INJAD, établie à Tétouan, étudie les demandes de transport sanitaire dont le départ ou l'arrivée est à M'diq. Comment formuler la demande, ce qu'il faut préparer, ce que la page ne promet pas.",
    card: "Un trajet vers ou depuis M'diq, organisé après confirmation au téléphone. La page décrit la démarche, pas une zone garantie.",
    image: "/photos/interieur.jpg",
    imageAlt:
      "Illustration d'un habitacle d'ambulance avec un brancard vide. Image non contractuelle, ce n'est pas un véhicule de TAMUDA INJAD.",
    intro: [
      "M'diq est une commune côtière du nord de la province de Tétouan. TAMUDA INJAD, établie avenue Hassan II à Tétouan, reçoit des demandes de transport sanitaire dont le départ ou l'arrivée se situe à M'diq. Cette page explique comment formuler une telle demande.",
      "Comme pour les autres communes, elle ne promet rien d'avance : la faisabilité de chaque trajet se confirme au téléphone, après une description claire. Aucun tarif, aucun délai, aucune zone garantie n'est affiché ici.",
    ],
    sections: [
      {
        heading: "Des trajets qui traversent la côte",
        paragraphs: [
          "Les demandes qui concernent M'diq relient souvent la commune à Tétouan ou aux communes voisines du littoral : rendez-vous médicaux, sorties d'établissement, retours à domicile, accompagnement d'un proche âgé ou à mobilité réduite. Ce sont des exemples de demandes que l'entreprise étudie, pas des trajets garantis.",
          "La règle ne change pas d'une commune à l'autre : l'appel décrit le trajet, l'entreprise dit ce qu'elle peut organiser, et le départ n'a lieu qu'après confirmation. Un refus se dit aussi franchement qu'une acceptation.",
        ],
      },
      {
        heading: "Ce qu'il faut préciser quand le départ est à M'diq",
        paragraphs: [
          "Entre la corniche, les quartiers résidentiels et les rues qui descendent vers la mer, l'adresse mérite d'être décrite en détail. Un point de rendez-vous clair — entrée d'immeuble, repère visible — évite les recherches le jour du trajet.",
        ],
        points: [
          "L'adresse exacte à M'diq, avec un repère si possible.",
          "L'accès : étage, ascenseur, marches, code.",
          "La destination complète, avec les mêmes précisions.",
          "La date, le créneau souhaité et une marge de temps éventuelle.",
          "Une personne joignable au départ et une autre à l'arrivée, si elles diffèrent.",
        ],
      },
      {
        heading: "Ce que cette page ne promet pas",
        paragraphs: [
          "Pas de zone desservie de façon garantie, pas de tarif, pas de délai. L'entreprise reste seule juge, au téléphone, de ce qu'elle peut engager. En cas d'urgence vitale, les numéros publics priment : le 15 (Protection civile) ou le 141 (SAMU), avant tout appel à une entreprise privée.",
        ],
      },
      prixSection,
      demandeSection,
      {
        heading: "En résumé",
        paragraphs: [
          "Pour un transport dont le départ ou l'arrivée est à M'diq, décrivez le trajet par téléphone avec les adresses complètes, le créneau et un contact joignable. La confirmation de l'entreprise est ce qui engage le trajet — rien d'autre.",
        ],
        points: [
          "Trajet organisé — rendez-vous, sortie d'hôpital, retour à domicile : les numéros de TAMUDA INJAD.",
          "Danger immédiat : 15 ou 141, avant tout autre appel.",
          "Tout se confirme au téléphone : tarif, conditions, faisabilité.",
        ],
      },
    ],
    faqs: [
      {
        q: "Organisez-vous un transport depuis M'diq ?",
        a: "L'entreprise étudie chaque demande dont le départ ou l'arrivée est à M'diq. Décrivez le trajet par téléphone ; elle confirme si le transport peut être organisé. Aucune zone n'est promise à l'avance sur cette page.",
        to: "/contact",
        toLabel: "Contacter l'entreprise",
      },
      {
        q: "Peut-on demander un trajet M'diq – Tétouan aller-retour ?",
        a: "Oui, un aller-retour se décrit comme un trajet : les deux adresses, les deux moments. Le retour n'est engagé qu'une fois confirmé lui aussi, car les conditions peuvent différer d'un sens à l'autre.",
      },
      {
        q: "Et si la personne doit voyager allongée ?",
        a: "Dites-le dès le premier appel. Allongée ou assise, la réponse oriente le véhicule et l'aménagement nécessaires. Ce détail, fixé à l'avance, évite les mauvaises surprises le jour du trajet.",
        to: "/services/transport-sanitaire",
        toLabel: "Transport sanitaire",
      },
      {
        q: "Urgence à M'diq : quel numéro appeler ?",
        a: "En urgence vitale, appelez le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée, distincte des secours publics. Pour un transport organisé, ses trois numéros sont les bons.",
        to: "/services/urgences-secours",
        toLabel: "Urgences et secours",
      },
    ],
  },
  {
    slug: "ambulance-fnideq",
    city: "Fnideq",
    nav: "Ambulance à Fnideq",
    title: "Ambulance à Fnideq : demander un transport avec TAMUDA INJAD",
    seoTitle: "Ambulance Fnideq | Transport sanitaire | TAMUDA INJAD",
    description:
      "TAMUDA INJAD, établie à Tétouan, étudie les demandes de transport sanitaire dont le départ ou l'arrivée est à Fnideq. Comment formuler la demande, ce qu'il faut préparer, ce que la page ne promet pas.",
    card: "Un trajet vers ou depuis Fnideq, organisé après confirmation au téléphone. La page décrit la démarche, pas une zone garantie.",
    image: "/photos/interieur.jpg",
    imageAlt:
      "Illustration d'un habitacle sanitaire avec brancard vide, sans patient. Image non contractuelle, ce n'est pas un véhicule de TAMUDA INJAD.",
    intro: [
      "Fnideq est une commune du nord de la province de Tétouan, connue pour son point de passage vers Ceuta. TAMUDA INJAD, établie avenue Hassan II à Tétouan, reçoit des demandes de transport sanitaire dont le départ ou l'arrivée se situe à Fnideq. Cette page explique comment formuler une telle demande.",
      "La même honnêteté vaut ici : la page décrit la démarche, elle ne promet pas de zone. La faisabilité du trajet, ses conditions et son chiffrage se confirment au téléphone, trajet par trajet.",
    ],
    sections: [
      {
        heading: "Un trajet entre Fnideq et Tétouan",
        paragraphs: [
          "Les demandes qui concernent Fnideq relient en général la commune à Tétouan : rendez-vous médicaux, sorties d'établissement de soins, retours à domicile, transferts vers une autre commune du littoral comme Martil ou M'diq. Ce sont des exemples de demandes étudiées, pas une liste de trajets garantis.",
          "Comme partout, le trajet n'est engagé qu'après la confirmation donnée au téléphone. Si l'entreprise ne peut pas le prendre, l'échange le dit, et les secours publics restent le réflexe en cas de danger immédiat.",
        ],
      },
      {
        heading: "Ce qu'il faut préciser quand le départ est à Fnideq",
        paragraphs: [
          "Une adresse claire avec un repère visible, l'accès au logement et une personne joignable : ces éléments rendent la demande exploitable dès le premier appel, et évitent les allers-retours téléphoniques le jour du trajet.",
        ],
        points: [
          "L'adresse exacte à Fnideq, avec un repère si possible.",
          "L'accès : étage, ascenseur, marches, code, point de rendez-vous.",
          "La destination complète, à Tétouan, sur le littoral ou ailleurs.",
          "La date et le créneau souhaités.",
          "Le téléphone d'une personne présente au départ et d'une autre à l'arrivée, si elles diffèrent.",
        ],
      },
      {
        heading: "Ce que cette page ne promet pas",
        paragraphs: [
          "Aucune zone garantie, aucun tarif, aucun délai. L'entreprise confirme appel par appel ce qu'elle peut organiser. En urgence vitale, le 15 (Protection civile) et le 141 (SAMU) priment sur tout autre appel.",
        ],
      },
      prixSection,
      demandeSection,
      {
        heading: "En résumé",
        paragraphs: [
          "Pour un transport dont le départ ou l'arrivée est à Fnideq, contactez l'entreprise avec les adresses complètes, le moment souhaité et un numéro joignable. La confirmation au téléphone est seule à engager le trajet.",
        ],
        points: [
          "Trajet organisé — rendez-vous, sortie d'hôpital, retour à domicile : les numéros de TAMUDA INJAD.",
          "Danger immédiat : 15 ou 141, avant tout autre appel.",
          "Faisabilité, conditions et prix se confirment au téléphone, trajet par trajet.",
        ],
      },
    ],
    faqs: [
      {
        q: "Organisez-vous un transport depuis Fnideq ?",
        a: "L'entreprise étudie chaque demande dont le départ ou l'arrivée est à Fnideq, au cas par cas. Décrivez le trajet par téléphone ; la confirmation dit si le transport peut être organisé. Cette page ne promet pas de zone desservie.",
        to: "/contact",
        toLabel: "Contacter l'entreprise",
      },
      {
        q: "Un trajet Fnideq – Martil ou M'diq est-il possible ?",
        a: "Un trajet entre deux communes du littoral se demande comme les autres : deux adresses, un moment, un contact joignable. La faisabilité se confirme au téléphone ; elle n'est pas promise à l'avance.",
        to: "/ambulance-mdiq",
        toLabel: "Page M'diq",
      },
      {
        q: "Combien coûte un trajet depuis Fnideq ?",
        a: "Aucun barème n'est publié. Le prix se construit à partir de la distance, du type de trajet, du moment, du véhicule nécessaire et de la durée totale, puis se confirme par téléphone avant le départ.",
        to: "/tarifs-devis",
        toLabel: "Page tarifs et devis",
      },
      {
        q: "Urgence à Fnideq : quel numéro appeler ?",
        a: "En urgence vitale, appelez le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport, distincte des secours publics.",
        to: "/services/urgences-secours",
        toLabel: "Urgences et secours",
      },
    ],
  },
];

export function getLocalCity(slug: string) {
  return localCities.find((city) => city.slug === slug);
}

export function localCityJsonLd(city: LocalCity) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: city.nav,
    serviceType: "Transport sanitaire",
    description: city.description,
    ...(siteUrl
      ? {
          url: `${siteUrl}/${city.slug}`,
          provider: { "@id": `${siteUrl}/#business` },
        }
      : {}),
    areaServed: { "@type": "City", name: city.city },
  };
}
