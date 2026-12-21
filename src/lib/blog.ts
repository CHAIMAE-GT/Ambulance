import { galleryPhotos, type GalleryPhoto } from "@/lib/gallery";
import type { Faq } from "@/lib/site";

/**
 * Articles du blog TAMUDA INJAD, en français et en arabe.
 *
 * Règles de rédaction (voir docs/strategie-contenu.md) : aucun tarif, aucun
 * délai, aucune statistique, aucun conseil médical, aucune zone desservie non
 * confirmée. Les articles parlent d'organisation, pas de soins. Les photos
 * insérées décrivent uniquement ce qui est visible (voir src/lib/gallery.ts).
 */
export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string }
  | { type: "image"; src: string; alt: string; caption: string; width: number; height: number }
  | { type: "related"; items: { to: string; label: string }[] };

/** Bloc image d'article, à partir d'une photo de la galerie. */
function img(photo: GalleryPhoto, lang: "fr" | "ar"): BlogBlock {
  const text = photo[lang];
  return {
    type: "image",
    src: photo.src,
    alt: text.alt,
    caption: text.caption,
    width: photo.width,
    height: photo.height,
  };
}

export type BlogContent = {
  title: string;
  seoTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  breadcrumb: string;
  lead: string[];
  blocks: BlogBlock[];
  faqs: Faq[];
};

export type BlogArticle = {
  slug: string;
  /** Date affichée sur la carte de l'index. */
  fr: BlogContent;
  ar: BlogContent;
};

const transportSanitaireFr: BlogContent = {
  title: "Organiser un transport sanitaire à Tétouan : les six informations à préparer",
  seoTitle: "Organiser un transport sanitaire à Tétouan : les 6 infos clés",
  description:
    "Départ, destination, créneau, accès, position, contact : les six informations pour préparer un transport sanitaire à Tétouan, sans donnée médicale.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Organiser un transport sanitaire à Tétouan",
  lead: [
    "Vous devez déplacer une personne vers un établissement de santé à Tétouan, ou l’en ramener. Ce qui fait gagner du temps au téléphone n’est pas un diagnostic : c’est la clarté de la demande. Voici les six informations à avoir sous la main avant d’appeler.",
    "Elles tiennent sur un seul écran. Les préparer à l’avance évite de rappeler plusieurs fois, et permet à l’entreprise de répondre par un oui ou un non franc.",
  ],
  blocks: [
    { type: "h2", text: "Les six informations, dans l’ordre de l’appel" },
    { type: "h3", text: "1. Le point de départ" },
    {
      type: "p",
      text: "L’adresse complète, avec le repère qui aide à la trouver : nom de l’immeuble, numéro, étage, porte. Si l’adresse est peu connue, mieux vaut indiquer un point d’accès connu à proximité (une rue, un commerce) plutôt qu’un itinéraire à la phrase.",
    },
    { type: "h3", text: "2. La destination" },
    {
      type: "p",
      text: "Le nom exact de l’établissement, le service concerné s’il est connu, et l’entrée à utiliser. Deux lieux peuvent porter un nom proche : c’est l’établissement qui compte, pas la ville seule.",
    },
    { type: "h3", text: "3. Le moment" },
    {
      type: "p",
      text: "La date et le créneau souhaités, en distinguant ce qui est fixe (l’heure d’un rendez-vous) de ce qui peut bouger. Un créneau dit « vers 9 h » n’a pas la même valeur qu’un rendez-vous à 9 h 30 : dites lequel des deux s’applique.",
    },
    { type: "h3", text: "4. L’accès au logement" },
    {
      type: "p",
      text: "Étage, ascenseur ou escalier, largeur de porte, marche éventuelle, place de stationnement devant l’immeuble. Ces détails décident du temps de prise en charge, et parfois du type de véhicule utile.",
    },
    { type: "h3", text: "5. La position de la personne" },
    {
      type: "p",
      text: "La question n’est pas « qu’a-t-elle ? » mais « comment voyagera-t-elle ? » : assise, allongée, en fauteuil roulant, capable ou non de rester assise pendant le trajet. Aucun diagnostic n’est demandé ; seule la contrainte de transport compte.",
    },
    { type: "h3", text: "6. Un point de contact joignable" },
    {
      type: "p",
      text: "Une personne — un proche, un accompagnant — qui peut être jointe pendant le trajet, pour confirmer un accès, ouvrir une porte ou signaler un changement. C’est souvent elle qui fait la différence à l’arrivée.",
    },

    img(galleryPhotos.equipe, "fr"),
    { type: "h2", text: "Ce qu’il ne faut pas écrire dans un formulaire" },
    {
      type: "p",
      text: "Le site ne recueille pas d’informations médicales. Il n’y a aucune raison de confier un diagnostic, un résultat d’examen, une ordonnance ou le nom d’un patient dans un champ de message : ce n’est utile ni au transport ni à la démonstration du besoin.",
    },
    {
      type: "p",
      text: "Le formulaire de contact du site prépare un e-mail ; il n’enregistre rien sur le site. Pour décrire une situation particulière, le téléphone reste le canal prévu : c’est là que sont dites les contraintes pratiques.",
    },
    {
      type: "note",
      text: "En cas de danger immédiat pour la vie, le 15 (Protection civile) ou le 141 (SAMU) restent les premiers numéros. TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },

    { type: "h2", text: "Et si le trajet change au dernier moment ?" },
    {
      type: "p",
      text: "Un changement d’heure, d’adresse de départ ou de destination se signale par téléphone dès qu’il est connu. Il ne remet pas en cause la règle du site : rien n’est engagé tant que l’entreprise n’a pas confirmé expressément le trajet. Une modification peut changer la disponibilité — c’est la confirmation qui le dit, pas le site.",
    },
    {
      type: "p",
      text: "Si l’établissement décale la sortie, prévenez l’entreprise : un véhicule mobilisé pour une heure qui ne correspond plus est un véhicule qui manque ailleurs.",
    },

    { type: "h2", text: "Ce que le transport ne décide pas" },
    {
      type: "p",
      text: "L’entreprise organise un déplacement ; elle n’interprète pas un état de santé, ne prescrit rien et ne remplace pas la régulation médicale. Quand la question est de savoir s’il faut des soins immédiats, elle se tranche par les secours publics, pas par ce site.",
    },

    { type: "h2", text: "Demander un transport" },
    {
      type: "p",
      text: "Les trois numéros de l’entreprise répondent à toute heure, et l’adresse est à Riad Ouchak. Préparez les six informations, appelez, écoutez la réponse : l’entreprise confirme, ou dit qu’elle ne peut pas.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire : ce que couvre la prestation" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
        { to: "/blog/ambulance-privee-ou-samu", label: "Ambulance privée ou SAMU : qui appeler, quand ?" },
        { to: "/blog/transport-patients-tetouan", label: "Transport de patients à Tétouan : informations pratiques et organisation" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
        { to: "/ambulance-mdiq", label: "Ambulance à M'diq : préparer sa demande" },
      ],
    },
  ],
  faqs: [
    {
      q: "Combien de temps à l’avance réserver un transport sanitaire ?",
      a: "Aucun délai n’est garanti sur ce site. Plus la demande est formulée tôt, plus la confirmation a de chances d’arriver avant le créneau souhaité. La disponibilité réelle est dite au téléphone, pour chaque demande.",
    },
    {
      q: "Le formulaire de contact vaut-il demande de transport ?",
      a: "Le formulaire prépare un e-mail ; il n’enregistre rien et ne réserve aucun trajet. Le téléphone reste le canal le plus direct : appel, description, confirmation.",
    },
    {
      q: "Peut-on demander à être accompagné pendant le trajet ?",
      a: "La demande d’accompagnement se fait dès le premier appel. L’entreprise confirme si cela est possible pour ce trajet-là, avec ses conditions.",
    },
    {
      q: "Faut-il transmettre un dossier médical ?",
      a: "Non. Le formulaire du site ne le demande pas et ne doit pas en recevoir. La contrainte de transport — assise ou allongée, accès, étage — suffit à décrire la demande.",
    },
  ],
};

const transportSanitaireAr: BlogContent = {
  title: "تنظيم نقل صحي بتطوان: ست معلومات يجب تحضيرها",
  seoTitle: "تنظيم نقل صحي بتطوان: ست معلومات يجب تحضيرها",
  description:
    "الانطلاق، الوصول، التوقيت، الولوج، وضعية الشخص، جهة الاتصال: ست معلومات تجعل طلب النقل الصحي بتطوان أوضح. دون أي معلومة طبية.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "تنظيم نقل صحي بتطوان",
  lead: [
    "تحتاجون إلى نقل شخص نحو مؤسسة صحية بتطوان، أو إعادته منها. ما يوفّر الوقت في الهاتف ليس التشخيص، بل وضوح الطلب. إليكم ست معلومات يجب أن تكون بين أيديكم قبل الاتصال.",
    "يمكن تحضيرها في دقيقة واحدة. إعدادها مسبقًا يجنّبكم الاتصال عدة مرات، ويمكّن الشركة من الإجابة بنعم أو لا.",
  ],
  blocks: [
    { type: "h2", text: "المعلومات الست، بترتيب الاتصال" },
    { type: "h3", text: "1. نقطة الانطلاق" },
    {
      type: "p",
      text: "العنوان الكامل، مع العلامة التي تسهّل العثور عليه: اسم العمارة، الرقم، الطابق، الباب. وإذا كان العنوان قليل الشهرة، فالأفضل ذكر معلَم قريب معروف (شارع، متجر) بدل شرح طريق طويل بالكلام.",
    },
    { type: "h3", text: "2. الوجهة" },
    {
      type: "p",
      text: "الاسم الدقيق للمؤسسة، والمصلحة المعنية إن كانت معروفة، والمدخل الذي يجب استعماله. قد تحمل مكانان اسمًا متقاربًا: المهمّ هو المؤسسة نفسها، لا المدينة وحدها.",
    },
    { type: "h3", text: "3. التوقيت" },
    {
      type: "p",
      text: "التاريخ والفترة المطلوبة، مع التمييز بين ما هو ثابت (موعد محدد) وما يمكن أن يتغيّر. «حوالي التاسعة» ليست مثل موعد في التاسعة والنصف: قولوا أيّهما ينطبق.",
    },
    { type: "h3", text: "4. الولوج إلى المنزل" },
    {
      type: "p",
      text: "الطابق، المصعد أو الدرج، عرض الباب، درجة إن وُجدت، مكان إيقاف السيارة أمام العمارة. هذه التفاصيل تحدد مدة الاستلام، وأحيانًا نوع السيارة المناسبة.",
    },
    { type: "h3", text: "5. وضعية الشخص" },
    {
      type: "p",
      text: "السؤال ليس «ما به؟» بل «كيف سينتقل؟»: جالسًا، مستلقيًا، على كرسي متحرك، قادرًا أو غير قادر على البقاء جالسًا خلال الطريق. لا يُطلب أي تشخيص؛ القيد الوحيد الذي يهم هو قيد النقل.",
    },
    { type: "h3", text: "6. جهة اتصال يمكن الوصول إليها" },
    {
      type: "p",
      text: "شخص — قريب أو مرافق — يمكن الاتصال به خلال الطريق، لتأكيد مدخل أو فتح باب أو الإشارة إلى تغيير.",
    },

    img(galleryPhotos.equipe, "ar"),
    { type: "h2", text: "ما لا يجب كتابته في الاستمارة" },
    {
      type: "p",
      text: "الموقع لا يجمع أي معلومات طبية. لا حاجة لكتابة تشخيص أو نتيجة فحص أو وصفة طبية أو اسم مريض في خانة الرسالة: لا فائدة من ذلك للنقل ولا لتوضيح الطلب.",
    },
    {
      type: "p",
      text: "استمارة الاتصال في الموقع تُعدّ بريدًا إلكترونيًا فقط؛ لا تسجّل شيئًا على الموقع. لوصف حالة خاصة، الهاتف هو القناة المخصصة لذلك.",
    },
    {
      type: "note",
      text: "في حالة خطر مباشر على الحياة، يبقى الرقمان 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة) أول ما يُتّصل به. TAMUDA INJAD شركة خاصة للنقل الصحي، وليست خدمة عمومية للطوارئ.",
    },

    { type: "h2", text: "وإذا تغيّر المسار في اللحظة الأخيرة؟" },
    {
      type: "p",
      text: "أي تغيير في التوقيت أو عنوان الانطلاق أو الوجهة يُبلَّغ بهاتف فور معرفته. وهو لا يغيّر قاعدة الموقع: لا شيء يُلتزم قبل تأكيد الشركة الصريح للمسار. قد يؤثر التغيير في التوفر، والتأكيد الهاتفي هو الذي يجيب، لا الموقع.",
    },
    {
      type: "p",
      text: "إذا أجّلت المؤسسة موعد الخروج، أخبروا الشركة: سيارة تُطلب لساعة لم تعد مناسبة هي سيارة تنقص في مكان آخر.",
    },

    { type: "h2", text: "ما لا يقرره النقل" },
    {
      type: "p",
      text: "الشركة تنظّم التنقّل؛ ولا تفسّر الحالة الصحية ولا تصف علاجًا ولا تحلّ محلّ التنظيم الطبي. السؤال عن ضرورة علاج عاجل يُجاب عنه من خلال الطوارئ العمومية، لا من خلال هذا الموقع.",
    },

    { type: "h2", text: "طلب نقل" },
    {
      type: "p",
      text: "أرقام الشركة الثلاثة متاحة في كل وقت، والعنوان في حي رياض العشاق. حضّروا المعلومات الست، اتصلوا، واستمعوا إلى الجواب: الشركة تؤكّد أو تقول إنها لا تستطيع.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي: ما تشمله الخدمة" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/blog/ambulance-privee-ou-samu", label: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟" },
        { to: "/ar/blog/transport-patients-tetouan", label: "نقل المرضى في تطوان: معلومات عملية وتنظيم النقل" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
      ],
    },
  ],
  faqs: [
    {
      q: "قبل كم من الوقت يجب حجز النقل الصحي؟",
      a: "لا توجد مدة مضمونة على هذا الموقع. كلما كان الطلب أبكر، زادت فرصة التأكيد قبل الفترة المطلوبة. التوفر الحقيقي يُقال هاتفيًا لكل طلب.",
    },
    {
      q: "هل تُعدّ استمارة الاتصال طلب نقل؟",
      a: "الاستمارة تُعدّ بريدًا إلكترونيًا فقط؛ لا تسجّل شيئًا ولا تحجز أي رحلة. الهاتف هو القناة الأكثر مباشرة: اتصال، وصف، تأكيد.",
    },
    {
      q: "هل يمكن طلب مرافقة خلال الطريق؟",
      a: "يُطلب ذلك من أول اتصال. تؤكّد الشركة إن كان ممكنًا لهذه الرحلة، وشروطه.",
    },
    {
      q: "هل يجب إرسال ملف طبي؟",
      a: "لا. استمارة الموقع لا تطلبه ولا يجب أن تتلقّاه. قيد النقل — جالسًا أو مستلقيًا، الولوج، الطابق — يكفي لوصف الطلب.",
    },
  ],
};

const sortieHopitalFr: BlogContent = {
  title: "Sortie d’hôpital à Tétouan : préparer le transport du retour",
  seoTitle: "Sortie d’hôpital à Tétouan : préparer le transport du retour",
  description:
    "Heure de sortie, service, documents, accès au domicile : ce qui rend un retour d’hôpital organisable à Tétouan. Le transport se confirme avec l’entreprise.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Sortie d’hôpital à Tétouan",
  lead: [
    "Une hospitalisation se termine par une sortie qui n’est jamais totalement prévue : l’équipe fixe le moment, la famille s’organise. Le trajet du retour fait partie de cette organisation. Voici ce qui se prépare la veille, le jour même, et à l’arrivée.",
    "Aucune partie de cet article ne remplace une décision médicale : ce qui concerne les soins reste entre les mains de l’équipe soignante.",
  ],
  blocks: [
    { type: "h2", text: "La veille : ce que l’établissement annonce" },
    {
      type: "p",
      text: "La veille, demandez trois choses à l’équipe du service : l’heure de sortie prévue (même approximative), le service et l’entrée par lesquels la sortie se fait, et ce qui sera remis à la personne (documents, ordonnances). C’est aussi le moment de demander si la personne pourra s’asseoir ou si elle devra rester allongée pendant le trajet : cette information vient de l’équipe, pas d’une estimation familiale.",
    },
    {
      type: "p",
      text: "Un créneau annoncé reste une estimation : l’heure réelle dépend de la visite du médecin et des formalités de sortie. Prévoyez une marge, et prévenez le contact qui accueille au domicile.",
    },

    { type: "h2", text: "Le jour J : les trois appels utiles" },
    {
      type: "ol",
      items: [
        "L’établissement, pour confirmer que la sortie tient à l’heure annoncée.",
        "L’entreprise, pour confirmer ou ajuster le trajet : heure, entrée, destination. Rien n’est engagé avant sa confirmation expresse.",
        "La personne qui accueille à l’arrivée, pour qu’elle soit là : porte ouverte, ascenseur dégagé, étage accessible.",
      ],
    },
    {
      type: "p",
      text: "Ces trois appels tiennent dans un quart d’heure et font l’essentiel de l’organisation. Si la sortie est décalée, c’est le deuxième appel qu’il faut refaire en premier.",
    },

    { type: "h2", text: "À l’arrivée : préparer l’accès" },
    {
      type: "p",
      text: "Un transfert ne se termine pas devant l’immeuble : il se termine à l’intérieur. Préparez ce qui conditionne la dernière étape — la place de stationnement devant la porte, la largeur du passage, l’ascenseur s’il en existe un, un lit ou un fauteuil prêt à l’arrivée, et si possible une deuxième personne pour tenir une porte ou porter un sac.",
    },

    img(galleryPhotos.ambulanceAgence, "fr"),
    { type: "h2", text: "Transfert hospitalier ou accompagnement : deux prestations distinctes" },
    {
      type: "p",
      text: "Le transfert hospitalier désigne un trajet entre établissements ou entre un établissement et un domicile. L’accompagnement médical désigne la présence prévue pendant le transport, dont les modalités sont confirmées par téléphone. Les deux pages décrivent ce qui est annoncé, sans promesse de qualification ni de matériel : les conditions se vérifient à chaque appel.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transfert-hospitalier", label: "Transfert hospitalier" },
        { to: "/services/accompagnement-medical", label: "Accompagnement médical" },
        { to: "/blog/transfert-hospitalier-tetouan", label: "Transfert hospitalier à Tétouan : organiser le transport d’un patient" },
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
      ],
    },

    { type: "h2", text: "Ce que le transporteur ne décide pas" },
    {
      type: "p",
      text: "La décision de sortie appartient à l’équipe soignante ; le mode de déplacement qui en découle aussi. L’entreprise organise le trajet, avec les contraintes que l’établissement et la famille décrivent. En cas de dégradation pendant la préparation ou le trajet, les secours publics — 15 ou 141 — reprennent la main immédiatement.",
    },

    { type: "h2", text: "Ce que le site ne publie pas" },
    {
      type: "p",
      text: "Aucun tarif et aucun délai ne sont affichés sur ce site. Les conditions du trajet sont confirmées par téléphone avant le départ, pour chaque demande. C’est la règle de l’entreprise, et celle de cet article.",
    },
  ],
  faqs: [
    {
      q: "Combien de temps avant la sortie faut-il appeler ?",
      a: "Dès que l’établissement annonce une date de sortie, même approximative : la demande part, l’entreprise répond selon sa disponibilité réelle.",
    },
    {
      q: "L’établissement peut-il annuler la sortie au dernier moment ?",
      a: "Oui, une sortie dépend de l’équipe soignante. Prévenez l’entreprise dès que le changement est connu ; une heure décalée peut modifier la disponibilité.",
    },
    {
      q: "Le prix du transfert est-il affiché ?",
      a: "Non. Le site ne publie aucun barème ; les conditions du trajet sont confirmées par téléphone avant le départ.",
    },
    {
      q: "Qui prévient le domicile de l’heure d’arrivée ?",
      a: "La famille, ou la personne que vous désignez comme point de contact : l’entreprise parle à la personne qui a appelé, pas à tous les proches.",
    },
  ],
};

const sortieHopitalAr: BlogContent = {
  title: "الخروج من المستشفى بتطوان: تحضير النقل",
  seoTitle: "الخروج من المستشفى بتطوان: تحضير النقل",
  description:
    "ساعة الخروج، المصلحة، الوثائق التي تُسلَّم، الولوج إلى المنزل: ما يجعل العودة من المستشفى منظمة. النقل يُؤكَّد مع الشركة، لا في هذه الصفحة.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "الخروج من المستشفى بتطوان",
  lead: [
    "تنتهي الإقامة في المستشفى بخروج لا يكون محددًا تمامًا: المصلحة تحدد الوقت، والعائلة تنظّم. رحلة العودة جزء من هذا التنظيم. إليكم ما يُحضَّر في المساء السابق، وفي يوم الخروج، وعند الوصول.",
    "لا شيء في هذا المقال يحلّ محلّ قرار طبي: ما يتعلق بالعلاج يبقى بين يدي الفريق المعالج.",
  ],
  blocks: [
    { type: "h2", text: "في المساء السابق: ما تعلنه المؤسسة" },
    {
      type: "p",
      text: "اطلبوا من فريق المصلحة ثلاثة أمور: ساعة الخروج المتوقعة (حتى لو تقريبية)، والمصلحة والمدخل الذي يتمّ منه الخروج، وما سيُسلَّم للشخص من وثائق. وهذه فرصة أيضًا لسؤال الفريق: هل سيجلس أم سيبقى مستلقيًا خلال الطريق؟ هذه المعلومة تأتي من الفريق، لا من تقدير العائلة.",
    },
    {
      type: "p",
      text: "الفترة المعلنة تبقى تقديرًا: الساعة الحقيقية رهينة زيارة الطبيب وإجراءات الخروج. احسبوا هامشًا، وأخبروا الشخص الذي يستقبل في المنزل.",
    },

    { type: "h2", text: "يوم الخروج: ثلاثة اتصالات مفيدة" },
    {
      type: "ol",
      items: [
        "المؤسسة، لتأكيد أن الخروج ما زال في الساعة المعلنة.",
        "الشركة، لتأكيد الرحلة أو تعديلها: الوقت، المدخل، الوجهة. لا شيء يُلتزم قبل تأكيدها الصريح.",
        "الشخص الذي يستقبل عند الوصول، ليكون حاضرًا: باب مفتوح، مصعد غير مشغول، طابق قابل للولوج.",
      ],
    },
    {
      type: "p",
      text: "هذه الاتصالات الثلاثة تستغرق ربع ساعة وتنجز أهمّ التحضير. وإذا تأخّر الخروج، فالاتصال الثاني هو أول ما يُعاد.",
    },

    { type: "h2", text: "عند الوصول: تحضير الولوج" },
    {
      type: "p",
      text: "النقل لا ينتهي أمام العمارة، بل داخلها. حضّروا ما يحدد الخطوة الأخيرة: مكان إيقاف السيارة أمام الباب، عرض الممر، المصعد إن وُجد، سرير أو كرسي جاهز عند الوصول، وشخصًا ثانيًا إن أمكن لفتح باب أو حمل حقيبة.",
    },

    img(galleryPhotos.ambulanceAgence, "ar"),
    { type: "h2", text: "النقل الاستشفائي أو المرافقة: خدمتان مختلفتان" },
    {
      type: "p",
      text: "النقل الاستشفائي هو رحلة بين مؤسستين أو بين مؤسسة ومنزل. المرافقة الطبية هي الحضور المنصوص عليه خلال النقل، وشروطها تُؤكَّد هاتفيًا. صفحتا الخدمتين تصفان ما هو معلن، دون وعد بشهادة أو تجهيز: الشروط تُتحقق لكل اتصال.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transfert-hospitalier", label: "النقل الاستشفائي" },
        { to: "/ar/services/accompagnement-medical", label: "المرافقة الطبية" },
        { to: "/ar/blog/transfert-hospitalier-tetouan", label: "النقل بين المؤسسات الاستشفائية بتطوان: تنظيم نقل المريض" },
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
      ],
    },

    { type: "h2", text: "ما لا يقرره الناقل" },
    {
      type: "p",
      text: "قرار الخروج يعود إلى الفريق المعالج، ومعه طريقة التنقل الناتجة عنه. الشركة تنظّم الرحلة بما تصفه المؤسسة والعائلة من قيود. وفي حال تدهور الحالة أثناء التحضير أو الطريق، تعود الأولوية فورًا للطوارئ العمومية: 15 أو 141.",
    },

    { type: "h2", text: "ما لا ينشره الموقع" },
    {
      type: "p",
      text: "لا تعريفة ولا مدة معلنة على هذا الموقع. شروط الرحلة تُؤكَّد هاتفيًا قبل الانطلاق، لكل طلب. هذه قاعدة الشركة، وهي قاعدة هذا المقال.",
    },
  ],
  faqs: [
    {
      q: "قبل كم من الوقت من الخروج يجب الاتصال؟",
      a: "فور إعلان المؤسسة تاريخ الخروج، حتى لو كان تقريبيًا: الطلب يُرسل، والشركة تجيب حسب توفرها الحقيقي.",
    },
    {
      q: "هل يمكن للمؤسسة تأجيل الخروج في اللحظة الأخيرة؟",
      a: "نعم، الخروج يتوقف على الفريق المعالج. أخبروا الشركة فور معرفة التغيير؛ ساعة متغيّرة قد تغيّر التوفر.",
    },
    {
      q: "هل ثمن النقل معلن؟",
      a: "لا. الموقع لا ينشر أي جدول أثمنة؛ شروط الرحلة تُؤكَّد هاتفيًا قبل الانطلاق.",
    },
    {
      q: "من يخبر المنزل بساعة الوصول؟",
      a: "العائلة، أو الشخص الذي تحددونه جهةَ اتصال: الشركة تتحدث إلى من اتصل، لا إلى جميع الأقارب.",
    },
  ],
};

const ambulancePriveeAr: BlogContent = {
  title: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟",
  seoTitle: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟",
  description:
    "خطر مباشر على الحياة: 15 أو 141. نقل منظّم: سيارة إسعاف خاصة. دليل اختيار الرقم المناسب بتطوان، مع جدول مقارنة بين المسارين.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "سيارة إسعاف خاصة أم SAMU",
  lead: [
    "في حالة خطر مباشر على الحياة بالمغرب، الرقمان 15 (الوقاية المدنية) و141 (المساعدة الطبية المستعجلة) هما الرقمان المنقذان. سيارة إسعاف خاصة مثل TAMUDA INJAD بتطوان تجيب عن النقل المنظَّم: مواعيد العلاج، الخروج من المستشفى، النقل بين المؤسسات، العودة إلى المنزل. التمييز بين المسارين يجنّب الاتصالات الخاطئة — والدقائق الضائعة.",
    "هذا المقال ليس بديلًا عن الطوارئ العمومية، ولا يقدّم أي نصيحة طبية.",
  ],
  blocks: [
    { type: "h2", text: "مساران، دوران" },
    {
      type: "p",
      text: "الطوارئ العمومية موجودة لحالة واحدة: حياة في خطر مباشر. شخص فاقد الوعي، صعوبة في التنفس، حادث، ألم صدري مفاجئ — هذه الحالات من اختصاص 15 أو 141، في كل مكان بالمغرب وفي كل وقت. دورهم يبدأ برأي طبي عبر الهاتف، ثم قرار الإرسال. لا شركة خاصة تحلّ محلّ هذا المسار.",
    },
    {
      type: "p",
      text: "سيارة الإسعاف الخاصة تجيب عن حاجة أخرى: نقل شخص عندما لا تصلح سيارة عادية، دون أن تكون الحالة مستعجلة على الحياة. الرحلة تُحضَّر — عنوان الانطلاق، الوجهة، الوقت، الولوج — وتُؤكَّد هاتفيًا قبل الانطلاق. في TAMUDA INJAD هذه القاعدة صريحة: ما لم يُعطَ التأكيد، لا شيء يُلتزم.",
    },
    {
      type: "p",
      text: "الالتباس بين المسارين شائع، وهو يكلّف وقتًا في الاتجاهين: الاتصال بشركة خاصة في حالة خطر يؤخّر الطوارئ، وإشغال 15 بنقل مبرمج يُشغل خدمة صُمّمت للاستعجال.",
    },

    img(galleryPhotos.cortege, "ar"),
    { type: "h2", text: "الجدول الذي يحسم" },
    {
      type: "table",
      head: ["الحالة", "الطوارئ العمومية", "سيارة إسعاف خاصة (TAMUDA INJAD)"],
      rows: [
        [
          "الرقم",
          "15 (الوقاية المدنية) · 141 (المساعدة الطبية المستعجلة) · 19 (الشرطة في المدينة) · 177 (الدرك)",
          "+212 667 082 907 · +212 539 962 323 · +212 539 965 656",
        ],
        ["من يدير", "الخدمة العمومية للطوارئ", "شركة خاصة للنقل الصحي، مقرها بتطوان"],
        [
          "متى يُتّصل به",
          "خطر مباشر، حالة مستعجلة، شكّ في خطورة الحالة",
          "نقل منظَّم: موعد، خروج من المستشفى، نقل بين مؤسستين، عودة إلى المنزل",
        ],
        [
          "كيف يُقرَّر",
          "تنظيم طبي عبر الهاتف، ثم إرسال الوسائل المناسبة",
          "وصف الرحلة، ثم تأكيد صريح من الشركة قبل الانطلاق",
        ],
        ["ما لا يُطلب منه", "نقل مبرمج للراحة", "رأي طبي أو تشخيص أو تنظيم حالة مستعجلة"],
      ],
    },

    { type: "h2", text: "أرقام الطوارئ في لمحة" },
    {
      type: "p",
      text: "في المغرب، تجيب الوقاية المدنية على 15: الحوادث، الحرائق، الإنقاذ. والمساعدة الطبية المستعجلة (SAMU) على 141 — لكنه ليس متاحًا بالطريقة نفسها في كل الجهات: إن لم يجب 141، أعدوا الاتصال بـ15. الشرطة في المدينة على 19، والدرك الملكي خارج المدار الحضري على 177.",
    },

    { type: "h2", text: "متى تكون سيارة الإسعاف الخاصة هي الاتصال الصحيح" },
    {
      type: "p",
      text: "بمجرد أن تخرج الحالة من الاستعجال على الحياة، يصبح النقل المنظَّم مسألة تنظيم: موعد علاج منتظم، خروج من الاستشفاء، نقل بين مؤسستين، عودة إلى المنزل، تنقّل شخص محدود الحركة. في كل هذه الحالات يكون الاتصال بأرقام الشركة، بعناصر الرحلة العملية — لا بملفّ طبي.",
    },

    { type: "h2", text: "كيف تقررون في ثوانٍ" },
    {
      type: "ol",
      items: [
        "هل الحياة في خطر مباشر؟ نعم: 15 أو 141، فورًا، قبل أي اتصال آخر.",
        "لا: هل يمكن للرحلة أن تنتظر تأكيدًا هاتفيًا؟ نعم: اتصلوا بالشركة الخاصة.",
        "هل بقي الشك؟ الشك يُحسم لصالح الطوارئ العمومية.",
      ],
    },

    { type: "h2", text: "ما لا تقرره صفحة ويب مكانكم" },
    {
      type: "p",
      text: "هذا الموقع لا يفسّر أي عرَض ولا يقدّم أي نصيحة طبية: ذلك دور منظّمي 15 و141. المقال يقتصر على توجيه الاتصال نحو المسار الصحيح.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/urgences-secours", label: "الطوارئ والإنقاذ: إطار التدخل" },
        { to: "/ar/services/intervention-24h", label: "التدخل 24 ساعة" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل يمكن الاتصال بسيارة إسعاف خاصة في حالة خطر على الحياة؟",
      a: "في الخطر المباشر، اتصلوا أولًا بـ15 أو 141. الطوارئ العمومية هي المخصصة لهذه الحالات. TAMUDA INJAD هي الاتصال الصحيح لنقل ليس مستعجلًا على الحياة، أو عندما توجهكم الطوارئ العمومية إلى نقل خاص.",
    },
    {
      q: "لم يجب 141، ماذا نفعل؟",
      a: "المساعدة الطبية المستعجلة ليست متاحة بالطريقة نفسها في كل جهات المغرب. إذا لم يجب 141، أعيدوا الاتصال بـ15: الوقاية المدنية تتلقى نداءات الطوارئ في كل البلاد.",
    },
    {
      q: "هل يمكن لسيارة إسعاف خاصة تنفيذ نقل نحو مدينة أخرى؟",
      a: "يمكن طلب وجهة أبعد؛ وهي غير موعودة مسبقًا. الشركة تؤكّد حالة بحالة إن كانت الرحلة ممكنة وشروطها. صفوا الانطلاق والوجهة والوقت المطلوب.",
    },
    {
      q: "كيف يُعرَف ثمن الرحلة؟",
      a: "بوصف الطلب هاتفيًا أو بالبريد الإلكتروني: الانطلاق، الوجهة، الوقت، الولوج. TAMUDA INJAD لا تنشر جدول أثمنة على موقعها؛ الشروط تُؤكَّد هاتفيًا قبل الانطلاق.",
    },
  ],
};

const dialyseFr: BlogContent = {
  title: "Transport pour dialyse à Tétouan : organiser les allers-retours",
  seoTitle: "Transport pour dialyse à Tétouan : organiser les allers-retours",
  description:
    "Séances régulières, mêmes horaires : comment décrire une demande récurrente, ce qui se confirme à chaque trajet, et pourquoi aucun tarif n’est publié ici.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Transport pour dialyse à Tétouan",
  lead: [
    "Quand les séances reviennent chaque semaine aux mêmes horaires, la question n’est plus « comment organiser un trajet » mais « comment organiser le même trajet, plusieurs fois ». Voici comment décrire une demande récurrente et ce qui reste à confirmer à chaque fois.",
    "Cet article ne dit rien de la fréquence ou des modalités des séances : elles appartiennent à l’équipe soignante. Il traite seulement du déplacement.",
  ],
  blocks: [
    { type: "h2", text: "Décrire une demande qui se répète" },
    {
      type: "p",
      text: "Une demande récurrente se décrit une première fois en entier : lieu de départ, établissement et entrée, jours et créneaux habituels, accès au logement, position de la personne pendant le trajet. Une fois ce cadre posé, chaque séance n’est plus qu’une confirmation — ou une modification.",
    },
    {
      type: "p",
      text: "Le site ne publie aucun engagement de récurrence : il décrit ce que l’entreprise annonce. Ce qu’elle peut confirmer, et selon quelles conditions, se dit au téléphone, séance par séance ou pour une période convenue.",
    },

    { type: "h2", text: "Ce qui peut changer d’une séance à l’autre" },
    {
      type: "ul",
      items: [
        "L’heure de la séance, décalée par l’établissement.",
        "La durée sur place, qui décide de l’heure de retour.",
        "La position de la personne pendant le trajet, si elle change.",
        "L’accès au logement ou au service, en cas de travaux ou de déménagement.",
      ],
    },
    {
      type: "p",
      text: "Chacun de ces changements se signale par téléphone dès qu’il est connu. La règle reste celle de tous les trajets : rien n’est engagé sans confirmation expresse de l’entreprise.",
    },

    img(galleryPhotos.conducteur, "fr"),
    { type: "h2", text: "Attente sur place ou retour" },
    {
      type: "p",
      text: "Deux organisations existent : le véhicule attend sur place, ou il revient chercher la personne à l’heure convenue. Laquelle s’applique à votre séance dépend de la disponibilité du moment — c’est une question à poser, pas une promesse à supposer. Demandez-le explicitement au premier appel, et faites-le confirmer pour chaque séance où l’horaire de fin est incertain.",
    },

    { type: "h2", text: "Questions à poser au premier appel" },
    {
      type: "ol",
      items: [
        "La demande peut-elle être confirmée séance par séance ?",
        "Que se passe-t-il si la séance se termine plus tôt ou plus tard que prévu ?",
        "Un changement d’heure doit-il être signalé la veille ou le jour même ?",
        "Quelles informations l’entreprise souhaite-t-elle recevoir à chaque appel ?",
      ],
    },

    { type: "h2", text: "Ce que le site ne dit pas" },
    {
      type: "p",
      text: "Aucune fréquence de séances, aucun tarif, aucun délai : ces éléments ne sont ni publiés ni supposés ici. La fréquence relève de l’équipe soignante ; les conditions du trajet, de l’entreprise, au téléphone.",
    },
    {
      type: "note",
      text: "En cas de danger immédiat pour la vie, le 15 (Protection civile) ou le 141 (SAMU) restent les premiers numéros. TAMUDA INJAD est une entreprise privée de transport sanitaire.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire : ce que couvre la prestation" },
        { to: "/services/intervention-24h", label: "Intervention 24h/24" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
      ],
    },
  ],
  faqs: [
    {
      q: "La fréquence des séances est-elle décidée par le transporteur ?",
      a: "Non. La fréquence et les modalités des séances relèvent de l’équipe soignante. L’entreprise organise le déplacement aux jours et heures convenus.",
    },
    {
      q: "Peut-on demander un transport récurrent ?",
      a: "La demande se décrit une fois, puis se confirme trajet par trajet. L’entreprise dit au téléphone ce qu’elle peut confirmer et pour quelle période.",
    },
    {
      q: "Le véhicule peut-il attendre sur place ?",
      a: "C’est une des deux organisations possibles, avec le retour à l’heure convenue. Laquelle s’applique dépend de la disponibilité : à demander et à faire confirmer.",
    },
    {
      q: "Un tarif pour les allers-retours est-il publié ?",
      a: "Non. Le site ne publie aucun barème ; les conditions sont confirmées par téléphone avant le départ.",
    },
  ],
};

const dialyseAr: BlogContent = {
  title: "غسيل الكلى بتطوان: تنظيم الذهاب والإياب",
  seoTitle: "غسيل الكلى بتطوان: تنظيم الذهاب والإياب",
  description:
    "حصص منتظمة وفي التوقيت نفسه: كيف تصفون طلبًا متكررًا، وما يُؤكَّد في كل رحلة، ولماذا لا تُنشر أي تعريفة هنا.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "غسيل الكلى بتطوان",
  lead: [
    "عندما تتكرر الحصص كل أسبوع في التوقيت نفسه، لم يعد السؤال «كيف ننظّم رحلة؟» بل «كيف ننظّم الرحلة نفسها مرات عديدة؟». إليكم كيف تصفون طلبًا متكررًا وما يبقى للتأكيد في كل مرة.",
    "هذا المقال لا يقول شيئًا عن عدد الحصص أو شروطها: ذلك من شأن الفريق المعالج. هو يتناول التنقل فقط.",
  ],
  blocks: [
    { type: "h2", text: "وصف طلب متكرر" },
    {
      type: "p",
      text: "الطلب المتكرر يوصف مرة واحدة بالكامل: مكان الانطلاق، المؤسسة والمدخل، الأيام والفترات المعتادة، الولوج إلى المنزل، وضعية الشخص خلال الطريق. بعد هذا الإطار، لا تبقى لكل حصة إلا إعادة تأكيد — أو تعديل.",
    },
    {
      type: "p",
      text: "الموقع لا ينشر أي التزام بالتكرار: هو يصف ما تعلنه الشركة. وما يمكنها تأكيده وشروطه يُقال هاتفيًا، حصة بحصة أو لفترة متفق عليها.",
    },

    { type: "h2", text: "ما قد يتغيّر من حصة إلى أخرى" },
    {
      type: "ul",
      items: [
        "توقيت الحصة، إذا أجّلته المؤسسة.",
        "مدة البقاء في المكان، وهي التي تحدد ساعة العودة.",
        "وضعية الشخص خلال الطريق، إن تغيّرت.",
        "الولوج إلى المنزل أو إلى المصلحة، في حال أشغال أو انتقال.",
      ],
    },
    {
      type: "p",
      text: "كل تغيير من هذه يُبلَّغ بهاتف فور معرفته. والقاعدة هي قاعدة كل الرحلات: لا شيء يُلتزم دون تأكيد صريح من الشركة.",
    },

    img(galleryPhotos.conducteur, "ar"),
    { type: "h2", text: "الانتظار في المكان أم العودة" },
    {
      type: "p",
      text: "هناك تنظيمان: أن تنتظر السيارة في المكان، أو أن تعود لاستقبال الشخص في الساعة المتفق عليها. أيّهما ينطبق على حصتكم يتوقف على التوفر في تلك اللحظة — وهو سؤال يُطرح، لا وعد يُفترض. اسألوا عنه صراحة عند أول اتصال، واطلبوا تأكيده في كل حصة يكون توقيت نهايتها غير مؤكد.",
    },

    { type: "h2", text: "أسئلة تُطرح عند أول اتصال" },
    {
      type: "ol",
      items: [
        "هل يمكن تأكيد الطلب حصة بحصة؟",
        "ماذا يحدث إذا انتهت الحصة أبكر أو متأخرة عن المتوقع؟",
        "هل يجب الإبلاغ عن تغيير التوقيت في المساء السابق أم في اليوم نفسه؟",
        "ما المعلومات التي تريد الشركة استلامها في كل اتصال؟",
      ],
    },

    { type: "h2", text: "ما لا يقوله الموقع" },
    {
      type: "p",
      text: "لا عدد حصص، ولا تعريفة، ولا مدة: هذه العناصر لا تُنشر ولا تُفترض هنا. العدد من شأن الفريق المعالج؛ وشروط الرحلة من شأن الشركة، هاتفيًا.",
    },
    {
      type: "note",
      text: "في حالة خطر مباشر على الحياة، يبقى الرقمان 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة) أول ما يُتّصل به. TAMUDA INJAD شركة خاصة للنقل الصحي.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي: ما تشمله الخدمة" },
        { to: "/ar/services/intervention-24h", label: "التدخل 24 ساعة" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل يحدّد الناقل عدد الحصص؟",
      a: "لا. عدد الحصص وشروطها من شأن الفريق المعالج. الشركة تنظّم التنقّل في الأيام والساعات المتفق عليها.",
    },
    {
      q: "هل يمكن طلب نقل متكرر؟",
      a: "الطلب يوصف مرة واحدة ثم يُؤكَّد رحلة برحلة. الشركة تقول هاتفيًا ما يمكنها تأكيده ولأي فترة.",
    },
    {
      q: "هل يمكن للسيارة أن تنتظر في المكان؟",
      a: "هذا أحد التنظيمين الممكنين، إلى جانب العودة في الساعة المتفق عليها. أيّهما ينطبق يتوقف على التوفر: اسألوا واطلبوا التأكيد.",
    },
    {
      q: "هل تُنشر تعريفة للذهاب والإياب؟",
      a: "لا. الموقع لا ينشر أي جدول أثمنة؛ الشروط تُؤكَّد هاتفيًا قبل الانطلاق.",
    },
  ],
};

const personneAliteeFr: BlogContent = {
  title: "Personne alitée ou en fauteuil : quel transport demander à Tétouan ?",
  seoTitle: "Personne alitée ou en fauteuil : quel transport demander ?",
  description:
    "Allongée ou assise, étage, ascenseur, largeur de porte : les éléments qui déterminent le véhicule adapté, expliqués sans jargon et sans promesse de disponibilité.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Personne alitée ou en fauteuil",
  lead: [
    "Une personne qui ne peut plus marcher, ou plus rester assise longtemps, ne se déplace pas comme les autres. La bonne question n’est pas « quel véhicule existe ? » mais « comment la personne voyagera-t-elle ? ». Voici ce qui aide à le dire clairement.",
    "Ce site n’annonce aucun type de véhicule ni de matériel : l’entreprise dit au téléphone ce qui est possible, trajet par trajet.",
  ],
  blocks: [
    { type: "h2", text: "La question qui décide : allongée ou assise" },
    {
      type: "p",
      text: "Tout part d’une seule information : la personne peut-elle rester assise pendant le trajet, oui ou non ? Si oui, un transport assis convient. Si non, le trajet doit permettre l’allongement. Cette réponse vient de l’équipe soignante ou de la famille qui connaît la personne — jamais de ce site.",
    },
    {
      type: "p",
      text: "Elle ne demande aucun diagnostic à écrire : « elle ne peut pas rester assise » suffit, et se dit au téléphone, pas dans un formulaire.",
    },

    { type: "h2", text: "Ce que l’accès change" },
    {
      type: "ul",
      items: [
        "L’étage : ascenseur, escalier, escalier étroit.",
        "La porte d’entrée et le couloir : largeur, seuil, marche.",
        "La place disponible devant l’immeuble pour s’arrêter.",
        "La présence de quelqu’un pour aider à l’intérieur.",
      ],
    },
    {
      type: "p",
      text: "Ces éléments ne se devinent pas sur une carte : ils se disent. Un escalier sans ascenseur ne rend pas forcément un trajet impossible ; il le rend plus long, et l’entreprise a besoin de le savoir avant de répondre.",
    },

    img(galleryPhotos.brancard, "fr"),
    { type: "h2", text: "Préparer le passage au domicile" },
    {
      type: "ul",
      items: [
        "Dégager le chemin de la porte au lit ou au fauteuil.",
        "Prévoir un fauteuil ou un lit prêt à l’arrivée.",
        "Demander à une deuxième personne d’être là pour tenir une porte ou porter un sac.",
        "Éclairer l’escalier si le trajet se fait de nuit.",
      ],
    },

    { type: "h2", text: "Demander confirmation" },
    {
      type: "p",
      text: "Le site n’annonce ni brancard, ni siège, ni véhicule particulier : il ne peut pas promettre ce que l’entreprise n’a pas confirmé. Décrivez la position de la personne et l’accès, puis laissez l’entreprise répondre : elle dit ce qu’elle peut assurer pour ce trajet-là.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire" },
        { to: "/zone-intervention", label: "Zone d’intervention" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
        { to: "/blog/transport-patients-tetouan", label: "Transport de patients à Tétouan : informations pratiques et organisation" },
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
      ],
    },
  ],
  faqs: [
    {
      q: "Faut-il un brancard pour une personne alitée ?",
      a: "La contrainte se décrit — la personne ne peut pas rester assise — et l’entreprise dit ce qu’elle peut assurer pour ce trajet. Le site ne présume aucun matériel.",
    },
    {
      q: "Un logement en étage sans ascenseur est-il un obstacle ?",
      a: "C’est une information à donner, pas une raison de renoncer. Elle fait partie de la demande et l’entreprise répond en connaissance de cause.",
    },
    {
      q: "Le fauteuil roulant voyage-t-il avec la personne ?",
      a: "À demander dès le premier appel : l’entreprise confirme si cela est possible pour ce trajet-là.",
    },
    {
      q: "Quelles informations donner sans parler de diagnostic ?",
      a: "Assise ou allongée, étage et accès, largeur de porte, personne présente à l’intérieur. C’est tout ce dont l’organisation a besoin.",
    },
  ],
};

const personneAliteeAr: BlogContent = {
  title: "شخص طريح الفراش أو على كرسي متحرك: أي وسيلة نقل بتطوان؟",
  seoTitle: "شخص طريح الفراش أو على كرسي متحرك: أي وسيلة نقل؟",
  description:
    "مستلقيًا أم جالسًا، الطابق، المصعد، عرض الباب: العناصر التي تحدد السيارة المناسبة، بشرح بسيط ودون وعد بالتوفر.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "شخص طريح الفراش أو على كرسي متحرك",
  lead: [
    "من لم يعد قادرًا على المشي، أو على البقاء جالسًا طويلًا، لا ينتقل كغيره. السؤال الصحيح ليس «أي سيارة توجد؟» بل «كيف سينتقل الشخص؟». إليكم ما يساعد على قول ذلك بوضوح.",
    "هذا الموقع لا يعلن أي نوع سيارة أو تجهيز: الشركة تقول هاتفيًا ما هو ممكن، رحلة برحلة.",
  ],
  blocks: [
    { type: "h2", text: "السؤال الذي يحسم: مستلقيًا أم جالسًا" },
    {
      type: "p",
      text: "كل شيء يبدأ بمعلومة واحدة: هل يمكن للشخص أن يبقى جالسًا خلال الطريق، نعم أم لا؟ إن كان نعم، فنقل جالس مناسب. وإن كان لا، فيجب أن يسمح المسار بالاستلقاء. هذا الجواب يأتي من الفريق المعالج أو من العائلة التي تعرف الشخص — لا من هذا الموقع.",
    },
    {
      type: "p",
      text: "ولا يستلزم ذلك كتابة أي تشخيص: عبارة «لا يستطيع البقاء جالسًا» تكفي، وتُقال هاتفيًا لا في استمارة.",
    },

    { type: "h2", text: "ما يغيّره الولوج" },
    {
      type: "ul",
      items: [
        "الطابق: مصعد، درج، درج ضيّق.",
        "باب البيت والممر: العرض، العتبة، الدرجة.",
        "المكان المتاح أمام العمارة للتوقف.",
        "وجود شخص يساعد في الداخل.",
      ],
    },
    {
      type: "p",
      text: "هذه العناصر لا تُخمَّن على الخريطة: تُقال. درج بلا مصعد لا يجعل الرحلة مستحيلة بالضرورة، لكنه يجعلها أطول، والشركة تحتاج أن تعرف ذلك قبل أن تجيب.",
    },

    img(galleryPhotos.brancard, "ar"),
    { type: "h2", text: "تحضير الولوج إلى المنزل" },
    {
      type: "ul",
      items: [
        "إخلاء الطريق من الباب إلى السرير أو الكرسي.",
        "تجهيز كرسي أو سرير عند الوصول.",
        "الطلب من شخص ثانٍ الحضور لفتح باب أو حمل حقيبة.",
        "إنارة الدرج إذا كانت الرحلة ليلًا.",
      ],
    },

    { type: "h2", text: "طلب التأكيد" },
    {
      type: "p",
      text: "الموقع لا يعلن نقالة ولا مقعدًا ولا سيارة بعينها: لا يمكنه أن يوعد بما لم تؤكّده الشركة. صفوا وضعية الشخص والولوج، ثم اتركوا للشركة الجواب: هي تقول ما تستطيع تأمينه لتلك الرحلة.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي" },
        { to: "/ar/services", label: "الخدمات" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/blog/transport-patients-tetouan", label: "نقل المرضى في تطوان: معلومات عملية وتنظيم النقل" },
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل تلزم نقالة لشخص طريح الفراش؟",
      a: "القيد يُوصف — الشخص لا يستطيع البقاء جالسًا — والشركة تقول ما تستطيع تأمينه لتلك الرحلة. الموقع لا يفترض أي تجهيز.",
    },
    {
      q: "هل يشكّل سكنٌ في طابق بلا مصعد عائقًا؟",
      a: "هذه معلومة تُعطى، وليست سببًا للتراجع. هي جزء من الطلب والشركة تجيب عن بيّنة.",
    },
    {
      q: "هل يسافر الكرسي المتحرك مع الشخص؟",
      a: "يُسأل عنه من أول اتصال: الشركة تؤكّد إن كان ممكنًا لتلك الرحلة.",
    },
    {
      q: "ما المعلومات التي تُعطى دون الحديث عن التشخيص؟",
      a: "جالسًا أم مستلقيًا، الطابق والولوج، عرض الباب، الشخص الحاضر في الداخل. هذا كل ما يحتاجه التنظيم.",
    },
  ],
};

const accompagnerFr: BlogContent = {
  title: "Accompagner un proche pendant un transport sanitaire : ce qu’il faut prévoir",
  seoTitle: "Accompagner un proche pendant un transport sanitaire",
  description:
    "Qui monte à bord, ce que l’entreprise confirme, ce que la famille prépare à l’arrivée : le rôle de chacun, sans protocole de soins.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "Accompagner un proche pendant un transport sanitaire",
  lead: [
    "Accompagner une personne transportée n’est pas la même chose que conduire ou soigner. C’est un rôle simple s’il est préparé : savoir qui peut monter, ce qu’on apporte, ce qu’on fait à l’arrivée.",
    "Ce site ne décrit aucun soin : il décrit l’organisation. Les décisions qui touchent à la santé restent à l’équipe soignante.",
  ],
  blocks: [
    { type: "h2", text: "Demander l’accompagnement dès le premier appel" },
    {
      type: "p",
      text: "Deux choses se demandent au même moment : si un proche peut monter dans le véhicule pendant le trajet, et si l’accompagnement — la prestation annoncée sur le site, présence prévue pendant le transport, modalités confirmées par téléphone — s’applique à ce trajet. L’entreprise répond pour chaque demande ; le site ne promet ni place ni prestation.",
    },

    { type: "h2", text: "Ce que la famille prépare" },
    {
      type: "ul",
      items: [
        "Les documents remis par l’établissement — sans en photographier le contenu ni les envoyer par formulaire.",
        "Les effets personnels de la personne.",
        "Un point de contact joignable pendant le trajet.",
        "L’accès au domicile : porte, ascenseur, place disponible.",
        "L’heure d’arrivée estimée, pour que quelqu’un soit là.",
      ],
    },

    img(galleryPhotos.marquageArabe, "fr"),
    { type: "h2", text: "Pendant le trajet" },
    {
      type: "p",
      text: "L’accompagnant rassure, tient une main, parle — il ne soigne pas et ne monte pas à la place de quelqu’un d’autre. Le nombre de personnes autorisées à bord est une décision de l’entreprise, dite au téléphone : ne le supposez pas.",
    },

    img(galleryPhotos.cabineInterieur, "fr"),
    { type: "h2", text: "À l’arrivée" },
    {
      type: "p",
      text: "Prévoyez la dernière étape comme le reste du trajet : quelqu’un pour ouvrir, un lit ou un fauteuil prêt, un accès dégagé. C’est souvent là que l’accompagnement compte le plus, et c’est la partie que la famille maîtrise entièrement.",
    },
    {
      type: "note",
      text: "En cas de danger immédiat pour la vie, le 15 (Protection civile) ou le 141 (SAMU) restent les premiers numéros.",
    },
    {
      type: "related",
      items: [
        { to: "/services/accompagnement-medical", label: "Accompagnement médical" },
        { to: "/faq", label: "Questions fréquentes" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "Puis-je monter dans le véhicule avec la personne transportée ?",
      a: "À demander dès le premier appel : l’entreprise dit si c’est possible pour ce trajet-là et combien de personnes peuvent monter à bord.",
    },
    {
      q: "Un accompagnant est-il obligatoire ?",
      a: "Selon les trajets, cela se décide avec l’établissement et l’entreprise. Le site ne l’impose ni ne l’exclut.",
    },
    {
      q: "L’accompagnement médical, est-ce la même chose qu’un proche à bord ?",
      a: "Non. L’accompagnement médical est une prestation distincte — une présence prévue pendant le transport, dont les modalités sont confirmées par téléphone. La présence d’un proche se demande séparément.",
    },
    {
      q: "Que faut-il apporter le jour du trajet ?",
      a: "Les documents remis par l’établissement, les effets personnels de la personne et un point de contact joignable. Ni diagnostic ni dossier médical ne se transmettent par le formulaire du site.",
    },
  ],
};

const accompagnerAr: BlogContent = {
  title: "مرافقة قريب أثناء النقل الصحي: ما يجب تحضيره",
  seoTitle: "مرافقة قريب أثناء النقل الصحي",
  description:
    "من يصعد إلى السيارة، وما تؤكّده الشركة، وما تحضّره العائلة عند الوصول: دور كل طرف، دون بروتوكول علاج.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "مرافقة قريب أثناء النقل الصحي",
  lead: [
    "مرافقة شخص منقول ليست القيادة ولا العلاج. هي دور بسيط إذا حُضِّر: معرفة من يمكنه الصعود، وما يُحمل، وما يُفعل عند الوصول.",
    "هذا الموقع لا يصف أي علاج: هو يصف التنظيم. والقرارات المرتبطة بالصحة تبقى للفريق المعالج.",
  ],
  blocks: [
    { type: "h2", text: "طلب المرافقة من أول اتصال" },
    {
      type: "p",
      text: "يُسأل أمران في الوقت نفسه: هل يمكن لقريب أن يصعد إلى السيارة خلال الطريق، وهل تنطبق على هذه الرحلة خدمة المرافقة — كما هي معلنة على الموقع، حضور منصوص عليه خلال النقل وشروطه تُؤكَّد هاتفيًا. الشركة تجيب لكل طلب؛ والموقع لا يوعد بمقعد ولا بخدمة.",
    },

    { type: "h2", text: "ما تحضّره العائلة" },
    {
      type: "ul",
      items: [
        "الوثائق التي سلّمتها المؤسسة — دون تصوير محتواها أو إرسالها عبر استمارة.",
        "أغراض الشخص الخاصة.",
        "جهة اتصال يمكن الوصول إليها خلال الطريق.",
        "الولوج إلى المنزل: الباب، المصعد، المكان المتاح.",
        "ساعة الوصول المتوقعة، ليكون أحدهم حاضرًا.",
      ],
    },

    img(galleryPhotos.marquageArabe, "ar"),
    { type: "h2", text: "خلال الطريق" },
    {
      type: "p",
      text: "المرافق يطمئن، يمسك يدًا، يتحدث — ولا يعالج ولا يصعد مكان أحد. عدد الأشخاص المسموح لهم بالصعود قرار الشركة، يُقال هاتفيًا: لا تفترضوه.",
    },

    img(galleryPhotos.cabineInterieur, "ar"),
    { type: "h2", text: "عند الوصول" },
    {
      type: "p",
      text: "حضّروا الخطوة الأخيرة كما تحضّرون بقية الرحلة: شخص يفتح، سرير أو كرسي جاهز، طريق خالٍ. هنا تكون المرافقة أهمّ ما تكون، وهذه هي الجزء الذي تتحكم فيه العائلة كاملًا.",
    },
    {
      type: "note",
      text: "في حالة خطر مباشر على الحياة، يبقى الرقمان 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة) أول ما يُتّصل به.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/accompagnement-medical", label: "المرافقة الطبية" },
        { to: "/ar/faq", label: "الأسئلة الشائعة" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل يمكنني الصعود إلى السيارة مع الشخص المنقول؟",
      a: "يُسأل عن ذلك من أول اتصال: الشركة تقول إن كان ممكنًا لتلك الرحلة وكم شخصًا يمكنه الصعود.",
    },
    {
      q: "هل المرافق إلزامي؟",
      a: "حسب الرحلات، يُقرَّر ذلك مع المؤسسة والشركة. الموقع لا يفرضه ولا يستبعده.",
    },
    {
      q: "هل المرافقة الطبية هي نفسها وجود قريب على المتن؟",
      a: "لا. المرافقة الطبية خدمة مستقلة — حضور منصوص عليه خلال النقل وشروطه تُؤكَّد هاتفيًا. أما وجود قريب فيُطلب على حدة.",
    },
    {
      q: "ماذا يُحمل يوم الرحلة؟",
      a: "الوثائق التي سلّمتها المؤسسة، أغراض الشخص الخاصة، وجهة اتصال يمكن الوصول إليها. ولا تشخيص ولا ملف طبي يُرسل عبر استمارة الموقع.",
    },
  ],
};

const trajetsIntervillesFr: BlogContent = {
  title: "Transport sanitaire entre Tétouan et Tanger, Rabat ou Casablanca",
  seoTitle: "Transport sanitaire entre Tétouan et Tanger, Rabat ou Casablanca",
  description:
    "Ce qui change sur un long trajet : durée, attente, retour, confirmation. Aucun tarif ni délai publié, aucune ville annoncée comme desservie sans vérification.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Trajets entre villes depuis Tétouan",
  lead: [
    "Un trajet entre Tétouan et une autre ville ne s’organise pas comme une course dans Tétouan : le temps de route, l’attente sur place, le retour éventuel et l’accès à l’arrivée pèsent davantage. Voici ce qui se prépare.",
    "Ce site n’annonce aucune liste de destinations desservies. Chaque demande est confirmée ou refusée par l’entreprise, au téléphone, pour ce trajet-là.",
  ],
  blocks: [
    { type: "h2", text: "Un long trajet se prépare différemment" },
    {
      type: "p",
      text: "Plus la route est longue, plus la demande doit être précise : heure de départ souhaitée, marge avant un rendez-vous, accès à l’arrivée (entrée de l’établissement, étage, place disponible), et question du retour. Trois de ces éléments se règlent au premier appel ; les autres se confirment ensuite.",
    },
    {
      type: "p",
      text: "L’entreprise ne publie ni durée ni tarif : elle dit ce qu’elle peut faire pour la demande décrite, et à quelles conditions. Le site n’avance aucune estimation.",
    },

    { type: "h2", text: "Aller simple ou aller-retour" },
    {
      type: "p",
      text: "Deux formules organisent le trajet : le véhicule attend sur place, ou il revient chercher la personne à l’heure convenue. Sur un trajet inter-villes, la durée d’attente change tout — demandez explicitement laquelle est possible avant de compter sur l’une ou l’autre.",
    },
    {
      type: "p",
      text: "Précisez aussi si la personne doit être ramenée le jour même, et ce qui est prévu si le rendez-vous se prolonge.",
    },

    img(galleryPhotos.avenue, "fr"),
    { type: "h2", text: "Ce que l’entreprise confirme" },
    {
      type: "p",
      text: "Aucune ville n’est annoncée comme desservie sur ce site. La règle est simple : vous décrivez le départ, la destination et le moment ; l’entreprise répond oui, non, ou « à confirmer ». Elle ne s’engage que par cette confirmation.",
    },

    { type: "h2", text: "Comment décrire la demande" },
    {
      type: "ol",
      items: [
        "Le point de départ exact (adresse, étage, accès).",
        "La destination exacte (établissement, entrée, service).",
        "Le moment et la marge disponible avant le rendez-vous.",
        "La position de la personne pendant le trajet : assise ou allongée.",
        "Un point de contact joignable pendant la route.",
      ],
    },
    {
      type: "note",
      text: "En cas de danger immédiat pour la vie, le 15 (Protection civile) ou le 141 (SAMU) restent les premiers numéros. TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },
    {
      type: "related",
      items: [
        { to: "/zone-intervention", label: "Zone d’intervention" },
        { to: "/services/transport-sanitaire", label: "Transport sanitaire" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
        { to: "/ambulance-mdiq", label: "Ambulance à M'diq : préparer sa demande" },
      ],
    },
  ],
  faqs: [
    {
      q: "TAMUDA INJAD intervient-elle à Tanger, Rabat ou Casablanca ?",
      a: "Le site ne l’annonce pas. Demandez le trajet précis au téléphone : l’entreprise répond pour chaque demande, et ne confirme que ce qu’elle peut assurer.",
    },
    {
      q: "Combien de temps dure un trajet vers Casablanca ?",
      a: "Aucune durée n’est publiée sur ce site. L’entreprise la veut bien dire au téléphone pour la demande décrite.",
    },
    {
      q: "Un aller-retour dans la journée est-il possible ?",
      a: "Cela dépend de l’attente sur place et de la disponibilité. À demander : c’est l’entreprise qui confirme ou non ce point.",
    },
    {
      q: "Un long trajet coûte-t-il plus cher ?",
      a: "Le site ne publie aucun barème. Les conditions sont confirmées par téléphone avant le départ, pour chaque trajet.",
    },
  ],
};

const trajetsIntervillesAr: BlogContent = {
  title: "النقل الصحي بين تطوان وطنجة والرباط والدار البيضاء",
  seoTitle: "النقل الصحي بين تطوان وطنجة والرباط والدار البيضاء",
  description:
    "ما يتغيّر في الرحلة الطويلة: المدة، الانتظار، العودة، التأكيد. لا تعريفة ولا مدة منشورة هنا، ولا مدينة تُعلن كمخدومة دون تحقق.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "التنقل بين المدن انطلاقًا من تطوان",
  lead: [
    "الرحلة بين تطوان ومدينة أخرى لا تُنظَّم مثل تنقّل داخل تطوان: مدت الطريق، والانتظار في المكان، والعودة المحتملة، والولوج عند الوصول، كلها تزد في الوزن. إليكم ما يُحضَّر.",
    "هذا الموقع لا يعلن أي قائمة وجهات مخدومة. كل طلب تؤكّده الشركة أو ترفضه، هاتفيًا، لتلك الرحلة بالذات.",
  ],
  blocks: [
    { type: "h2", text: "الرحلة الطويلة تُحضَّر بطريقة مختلفة" },
    {
      type: "p",
      text: "كلما طال الطريق، وجب أن يكون الطلب أدقّ: ساعة الانطلاق المطلوبة، والهامش قبل موعد، والولوج عند الوصول (مدخل المؤسسة، الطابق، المكان المتاح)، ومسألة العودة. ثلاثة من هذه تُحسم عند أول اتصال، والبقية تُؤكَّد بعدها.",
    },
    {
      type: "p",
      text: "الشركة لا تنشر مدة ولا تعريفة: هي تقول ما تستطيع القيام به للطلب الموصوف، وبأي شروط. والموقع لا يقدّم أي تقدير.",
    },

    { type: "h2", text: "ذهاب فقط أم ذهاب وإياب" },
    {
      type: "p",
      text: "تنظيمان للرحلة: أن تنتظر السيارة في المكان، أو أن تعود لاستقبال الشخص في الساعة المتفق عليها. في رحلة بين مدينتين، مدة الانتظار تغيّر كل شيء — اسألوا صراحة أيّهما ممكن قبل الاعتماد على الآخر.",
    },
    {
      type: "p",
      text: "وضّحوا أيضًا إن كان يجب إرجاع الشخص في اليوم نفسه، وما هو مقدَّر إن امتدّ الموعد.",
    },

    img(galleryPhotos.avenue, "ar"),
    { type: "h2", text: "ما تؤكّده الشركة" },
    {
      type: "p",
      text: "لا مدينة تُعلن كمخدومة على هذا الموقع. القاعدة بسيطة: تصفون الانطلاق والوجهة والوقت؛ والشركة تجيب بنعم أو لا أو «قيد التأكيد». وهي لا تلتزم إلا بذلك التأكيد.",
    },

    { type: "h2", text: "كيف تصفون الطلب" },
    {
      type: "ol",
      items: [
        "نقطة الانطلاق بدقة (العنوان، الطابق، الولوج).",
        "الوجهة بدقة (المؤسسة، المدخل، المصلحة).",
        "الوقت والهامش المتاح قبل الموعد.",
        "وضعية الشخص خلال الطريق: جالسًا أم مستلقيًا.",
        "جهة اتصال يمكن الوصول إليها خلال الطريق.",
      ],
    },
    {
      type: "note",
      text: "في حالة خطر مباشر على الحياة، يبقى الرقمان 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة) أول ما يُتّصل به. TAMUDA INJAD شركة خاصة للنقل الصحي، وليست خدمة عمومية للطوارئ.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي" },
        { to: "/ar/services/intervention-24h", label: "التدخل 24 ساعة" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل تعمل TAMUDA INJAD بطنجة أو الرباط أو الدار البيضاء؟",
      a: "الموقع لا يعلن ذلك. اطلبوا الرحلة المحددة هاتفيًا: الشركة تجيب لكل طلب، ولا تؤكّد إلا ما تستطيع تأمينه.",
    },
    {
      q: "كم تستغرق الرحلة نحو الدار البيضاء؟",
      a: "لا مدة منشورة على هذا الموقع. الشركة تبيّنها هاتفيًا للطلب الموصوف.",
    },
    {
      q: "هل يمكن الذهاب والعودة في اليوم نفسه؟",
      a: "يتوقف ذلك على الانتظار في المكان وعلى التوفر. اسألوا: الشركة هي التي تؤكّد هذا أو لا.",
    },
    {
      q: "هل الرحلة الطويلة أغلى؟",
      a: "الموقع لا ينشر أي جدول أثمنة. الشروط تُؤكَّد هاتفيًا قبل الانطلاق، لكل رحلة.",
    },
  ],
};

const factureFr: BlogContent = {
  title: "Facture de transport sanitaire : ce qu’elle contient, ce qu’elle ne dit pas",
  seoTitle: "Facture de transport sanitaire : ce qu’elle contient",
  description:
    "Les éléments qu’une facture de transport détaille en principe, les questions à poser sur une prise en charge, et pourquoi le site ne publie aucun barème.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "Facture de transport sanitaire",
  lead: [
    "Une facture de transport sanitaire est un document simple à lire si l’on sait ce qu’on y cherche. Voici ce qu’on y retrouve en principe, ce qu’elle ne peut pas trancher à votre place, et pourquoi ce site ne publie aucun prix.",
    "Rien ici n’est un conseil juridique ou financier : pour une prise en charge, c’est votre organisme qu’il faut interroger.",
  ],
  blocks: [
    { type: "h2", text: "Ce qu’on retrouve en principe sur une facture" },
    {
      type: "ul",
      items: [
        "La date du trajet.",
        "Le départ et la destination.",
        "La prestation à laquelle elle correspond : transport, transfert, accompagnement.",
        "Le nom de la personne ou de l’entreprise qui a demandé le trajet.",
        "Le montant et les conditions convenues lors de la confirmation téléphonique.",
      ],
    },
    {
      type: "p",
      text: "Le contenu exact dépend de l’entreprise : demandez-lui les précisions au moment où elle établit le document, plutôt que de les supposer après coup.",
    },

    { type: "h2", text: "Remboursement : à qui demander" },
    {
      type: "p",
      text: "La réponse dépend de votre situation — organisme dont vous dépendez, mutuelle, employeur. L’entreprise peut établir une facture ; elle ne décide pas de ce qui est pris en charge. La question se pose à votre organisme, avant ou après le trajet, avec la facture.",
    },

    { type: "h2", text: "Ce que le site ne dit pas" },
    {
      type: "p",
      text: "Aucun tarif, aucun barème, aucun montant, aucune règle de prise en charge n’est publié ici. Le site ne promet ni remboursement ni exonération. Les conditions d’un trajet sont confirmées par téléphone avant le départ.",
    },

    { type: "h2", text: "Questions à poser sur la facture" },
    {
      type: "ol",
      items: [
        "Qui émet la facture, et à quel nom ?",
        "Quelles informations y figurent : date, trajet, prestation, montant ?",
        "Une copie par e-mail suffit-elle pour votre organisme ?",
        "À qui s’adresser pour une correction, si une ligne manque ?",
      ],
    },
    {
      type: "related",
      items: [
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
        { to: "/faq", label: "Questions fréquentes" },
        { to: "/mentions-legales", label: "Mentions légales" },
      ],
    },
  ],
  faqs: [
    {
      q: "Le site publie-t-il un tarif ou un barème ?",
      a: "Non. Aucun barème n’est publié ; les conditions sont confirmées par téléphone avant le départ, pour chaque trajet.",
    },
    {
      q: "Une facture est-elle remise à chaque trajet ?",
      a: "À demander à l’entreprise : le site ne le présume pas. Si vous avez besoin d’un document, signalez-le au moment de la demande.",
    },
    {
      q: "Comment obtenir une facture ou la corriger ?",
      a: "Par téléphone ou par e-mail, auprès de TAMUDA INJAD, avec la date et le trajet concernés.",
    },
    {
      q: "Mon organisme rembourse-t-il ce trajet ?",
      a: "C’est une question pour votre organisme, pas pour le site. Demandez-lui les pièces qu’il faut fournir, avec la facture du trajet.",
    },
  ],
};

const factureAr: BlogContent = {
  title: "فاتورة النقل الصحي: ماذا تتضمن؟",
  seoTitle: "فاتورة النقل الصحي: ماذا تتضمن؟",
  description:
    "العناصر التي تفصّلها فاتورة النقل عادةً، والأسئلة التي تُطرح حول التكفّل، ولماذا لا ينشر الموقع أي جدول أثمنة.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "فاتورة النقل الصحي",
  lead: [
    "فاتورة النقل الصحي وثيقة بسيطة القراءة إذا عُرف ما يُبحث عنه فيها. إليكم ما يوجد فيها عادةً، وما لا تستطيع حسمه عنكم، ولماذا لا ينشر هذا الموقع أي ثمن.",
    "لا شيء هنا نصيحة قانونية أو مالية: بخصوص التكفّل، الجهة التي تتبعونها هي التي تُسأل.",
  ],
  blocks: [
    { type: "h2", text: "ما يوجد عادةً في الفاتورة" },
    {
      type: "ul",
      items: [
        "تاريخ الرحلة.",
        "الانطلاق والوجهة.",
        "الخدمة التي تقابلها: نقل، نقل استشفائي، مرافقة.",
        "اسم الشخص أو الشركة التي طلبت الرحلة.",
        "المبلغ والشروط المتفق عليها عند التأكيد الهاتفي.",
      ],
    },
    {
      type: "p",
      text: "المحتوى الدقيق يتوقف على الشركة: اطلبوا منها التوضيحات عند إعداد الوثيقة، بدل افتراضها بعد ذلك.",
    },

    { type: "h2", text: "التعويض: من يُسأل؟" },
    {
      type: "p",
      text: "الجواب يتوقف على وضعيتكم — الجهة التي تتبعونها، أو التأمين، أو المشغّل. الشركة تستطيع إعداد فاتورة؛ لكنها لا تقرر ما يُتكفَّل به. السؤال يُطرح على جهتكم، قبل الرحلة أو بعدها، مع الفاتورة.",
    },

    { type: "h2", text: "ما لا يقوله الموقع" },
    {
      type: "p",
      text: "لا تعريفة، ولا جدول أثمنة، ولا مبلغ، ولا قاعدة تكفّل تُنشر هنا. الموقع لا يوعد بتعويض ولا بإعفاء. شروط الرحلة تُؤكَّد هاتفيًا قبل الانطلاق.",
    },

    { type: "h2", text: "أسئلة تُطرح حول الفاتورة" },
    {
      type: "ol",
      items: [
        "من يُصدر الفاتورة، وباسم من؟",
        "ما المعلومات الواردة فيها: التاريخ، الرحلة، الخدمة، المبلغ؟",
        "هل تكفي نسخة بالبريد الإلكتروني لجهتكم؟",
        "إلى من يُتّجه لتصحيح خطأ، إن نقص سطر؟",
      ],
    },
    {
      type: "related",
      items: [
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/faq", label: "الأسئلة الشائعة" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل ينشر الموقع تعريفة أو جدول أثمنة؟",
      a: "لا. لا يُنشر أي جدول؛ الشروط تُؤكَّد هاتفيًا قبل الانطلاق، لكل رحلة.",
    },
    {
      q: "هل تُسلَّم فاتورة في كل رحلة؟",
      a: "يُسأل عن ذلك الشركة: الموقع لا يفترضه. إذا كنتم بحاجة إلى وثيقة، أشاروا إلى ذلك عند الطلب.",
    },
    {
      q: "كيف نحصل على فاتورة أو نصحّحها؟",
      a: "هاتفيًا أو بالبريد الإلكتروني، لدى TAMUDA INJAD، مع تاريخ الرحلة والمعنيين بها.",
    },
    {
      q: "هل تعوّض جهتكم هذه الرحلة؟",
      a: "هذا سؤال لجهتكم، لا للموقع. اطلبوا منها الوثائق المطلوبة، مع فاتورة الرحلة.",
    },
  ],
};

const numerosUrgenceFr: BlogContent = {
  title: "15, 141, 19, 177 : qui fait quoi au Maroc",
  seoTitle: "15, 141, 19, 177 : quel numéro d’urgence appeler au Maroc ?",
  description:
    "Protection civile, SAMU, police secours, gendarmerie : à quoi correspond chaque numéro, et à quel moment une ambulance privée est le bon interlocuteur.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "15, 141, 19, 177 : les numéros d’urgence",
  lead: [
    "Quatre numéros, quatre missions. Les confondre fait perdre du temps au moment où l’on n’en a pas. Voici ce que chacun couvre, en une page — et où s’arrête le rôle d’une ambulance privée.",
    "En cas de danger immédiat pour la vie, appelez le 15 ou le 141 d’abord. Ce site ne constitue pas un service d’urgence.",
  ],
  blocks: [
    { type: "h2", text: "Les quatre numéros, un par un" },
    { type: "h3", text: "15 — Protection civile" },
    {
      type: "p",
      text: "Accidents, incendies, secours : la Protection civile prend les appels d’urgence partout au Maroc, à toute heure. C’est le numéro à connaître quand on ne sait pas lequel composer.",
    },
    { type: "h3", text: "141 — SAMU (aide médicale urgente)" },
    {
      type: "p",
      text: "Le SAMU prend en charge les urgences médicales. Il n’est pas joignable de la même façon dans toutes les régions : si le 141 ne décroche pas, rappelez le 15, qui prend les appels partout dans le pays.",
    },
    { type: "h3", text: "19 — Police secours" },
    {
      type: "p",
      text: "Police secours répond en ville : troubles, accidents, interventions de police. En zone rurale, c’est la gendarmerie qui prend le relais.",
    },
    { type: "h3", text: "177 — Gendarmerie royale" },
    {
      type: "p",
      text: "La Gendarmerie royale intervient hors agglomération, sur les routes et dans les zones rurales.",
    },

    { type: "h2", text: "Ce qu’il faut avoir sous la main" },
    {
      type: "ul",
      items: [
        "L’adresse exacte et un point de repère.",
        "Le nombre de personnes concernées.",
        "Ce que vous constatez, en vos mots — sans essayer de poser un diagnostic.",
        "Un numéro sur lequel être rappelé.",
      ],
    },

    { type: "h2", text: "Ambulance privée : quand, pourquoi" },
    {
      type: "p",
      text: "Une ambulance privée comme TAMUDA INJAD organise les transports qui ne relèvent pas de l’urgence vitale : rendez-vous, sortie d’hôpital, transfert entre établissements, retour à domicile. Elle ne remplace aucun des quatre numéros ci-dessus ; elle prend le relais quand la situation n’est plus une urgence et que le trajet doit s’organiser.",
    },

    { type: "h2", text: "Récapitulatif" },
    {
      type: "table",
      head: ["Numéro", "Service", "Pour quoi"],
      rows: [
        ["15", "Protection civile", "Accidents, incendies, secours — partout au Maroc"],
        ["141", "SAMU", "Urgences médicales — joignabilité variable selon les régions"],
        ["19", "Police secours", "Police en ville"],
        ["177", "Gendarmerie royale", "Hors agglomération, routes, zones rurales"],
      ],
    },
    {
      type: "related",
      items: [
        { to: "/services/urgences-secours", label: "Urgences et secours : le cadre d’intervention" },
        { to: "/blog/ambulance-privee-ou-samu", label: "Ambulance privée ou SAMU : qui appeler, quand ?" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "Le 141 ne répond pas, que faire ?",
      a: "Rappelez le 15 : la Protection civile prend les appels d’urgence partout dans le pays. Le SAMU n’est pas joignable de la même façon dans toutes les régions.",
    },
    {
      q: "Quel numéro appeler pour une ambulance privée ?",
      a: "Les trois numéros de TAMUDA INJAD : +212 667 082 907, +212 539 962 323 et +212 539 965 656. Ce ne sont pas des numéros d’urgence publique.",
    },
    {
      q: "Faut-il appeler le 15 pour un transport programmé ?",
      a: "Non : le 15 et le 141 sont faits pour l’urgence vitale. Un rendez-vous ou une sortie d’hôpital s’organise avec une entreprise de transport sanitaire.",
    },
    {
      q: "19 ou 177 ?",
      a: "19 en ville (police secours), 177 hors agglomération (Gendarmerie royale).",
    },
  ],
};

const numerosUrgenceAr: BlogContent = {
  title: "أرقام الطوارئ في المغرب: 15، 141، 19، 177",
  seoTitle: "أرقام الطوارئ في المغرب: 15، 141، 19، 177",
  description:
    "الوقاية المدنية، المساعدة الطبية المستعجلة، الشرطة، الدرك: ما يقابل كل رقم، ومتى تكون سيارة الإسعاف الخاصة هي المخاطَب الصحيح.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  breadcrumb: "أرقام الطوارئ: 15، 141، 19، 177",
  lead: [
    "أربعة أرقام، أربع مهام. الخلط بينها يضيّع وقتًا في لحظة لا يُحتمل فيها الضياع. إليكم ما يغطيه كل رقم، في صفحة واحدة — وأين ينتهي دور سيارة الإسعاف الخاصة.",
    "في حالة خطر مباشر على الحياة، اتصلوا أولًا بـ15 أو 141. هذا الموقع ليس خدمة طوارئ.",
  ],
  blocks: [
    { type: "h2", text: "الأرقام الأربعة، واحدًا واحدًا" },
    { type: "h3", text: "15 — الوقاية المدنية" },
    {
      type: "p",
      text: "الحوادث، الحرائق، الإنقاذ: الوقاية المدنية تتلقى نداءات الطوارئ في كل المغرب، في كل وقت. هو الرقم الذي يجب حفظه عندما لا تعرفون أيّ رقم تطلبون.",
    },
    { type: "h3", text: "141 — المساعدة الطبية المستعجلة (SAMU)" },
    {
      type: "p",
      text: "تتكفّل المساعدة الطبية المستعجلة بالحالات الطبية المستعجلة. وهي ليست متاحة بالطريقة نفسها في كل الجهات: إن لم يجب 141، أعيدوا الاتصال بـ15 الذي يتلقى النداءات في كل البلاد.",
    },
    { type: "h3", text: "19 — الشرطة (النجدة)" },
    {
      type: "p",
      text: "نجدة الشرطة تجيب في المدينة: الإخلال بالأمن، الحوادث، تدخلات الشرطة. وفي المجال القروي، يأخذ الدرك المهمة.",
    },
    { type: "h3", text: "177 — الدرك الملكي" },
    {
      type: "p",
      text: "يتدخل الدرك الملكي خارج المدار الحضري، على الطرق وفي المجالات القروية.",
    },

    { type: "h2", text: "ما يجب أن يكون بين أيديكم" },
    {
      type: "ul",
      items: [
        "العنوان الدقيق وعلامة قريبة.",
        "عدد الأشخاص المعنيين.",
        "ما تلاحظونه بكلماتكم — دون محاولة وضع تشخيص.",
        "رقم يمكن الاتصال بكم عليه.",
      ],
    },

    { type: "h2", text: "سيارة الإسعاف الخاصة: متى ولماذا" },
    {
      type: "p",
      text: "سيارة إسعاف خاصة مثل TAMUDA INJAD تنظّم النقل الذي لا يدخل في الاستعجال على الحياة: موعد، خروج من المستشفى، نقل بين مؤسستين، عودة إلى المنزل. وهي لا تحلّ محلّ أيّ من الأرقام الأربعة أعلاه؛ بل تتولّى الأمر عندما تخرج الحالة من الاستعجال وتحتاج الرحلة إلى تنظيم.",
    },

    { type: "h2", text: "خلاصة" },
    {
      type: "table",
      head: ["الرقم", "الخدمة", "لماذا"],
      rows: [
        ["15", "الوقاية المدنية", "الحوادث، الحرائق، الإنقاذ — في كل المغرب"],
        ["141", "المساعدة الطبية المستعجلة", "الحالات الطبية المستعجلة — التوفر يختلف حسب الجهات"],
        ["19", "نجدة الشرطة", "الشرطة في المدينة"],
        ["177", "الدرك الملكي", "خارج المدار الحضري، الطرق، المجالات القروية"],
      ],
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/urgences-secours", label: "الطوارئ والإنقاذ: إطار التدخل" },
        { to: "/ar/blog/ambulance-privee-ou-samu", label: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "لم يجب 141، ماذا نفعل؟",
      a: "أعيدوا الاتصال بـ15: الوقاية المدنية تتلقى نداءات الطوارئ في كل البلاد. والمساعدة الطبية المستعجلة ليست متاحة بالطريقة نفسها في كل الجهات.",
    },
    {
      q: "بأي رقم يُتصل بسيارة إسعاف خاصة؟",
      a: "أرقام TAMUDA INJAD الثلاثة: ‎+212 667 082 907 و‎+212 539 962 323 و‎+212 539 965 656. وليست أرقام طوارئ عمومية.",
    },
    {
      q: "هل يجب الاتصال بـ15 لنقل مبرمج؟",
      a: "لا: 15 و141 مخصصان للاستعجال على الحياة. الموعد أو الخروج من المستشفى يُنظَّم مع شركة نقل صحي.",
    },
    {
      q: "19 أم 177؟",
      a: "19 في المدينة (نجدة الشرطة)، و177 خارج المدار الحضري (الدرك الملكي).",
    },
  ],
};

const personneAgeeFr: BlogContent = {
  title: "Transporter un parent âgé à Tétouan sans voiture adaptée",
  seoTitle: "Transporter un parent âgé à Tétouan sans voiture adaptée",
  description:
    "Rendez-vous médical quand la marche devient difficile : taxi, véhicule adapté, ambulance. Ce qui se décide au téléphone et ce que le site ne décide pas.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Transporter un parent âgé à Tétouan",
  lead: [
    "Un parent âgé qui marche de moins en moins bien garde souvent ses rendez-vous médicaux à Tétouan : consultation, contrôle, séance de soins. Quand la voiture de la famille ne suffit plus et qu’un taxi n’est pas adapté, la question devient très concrète : quel véhicule peut le prendre à sa porte et le déposer à l’entrée de l’établissement ?",
    "Voici trois situations courantes, ce qu’il faut préparer avant le rendez-vous, et ce qui se décide au téléphone avec l’entreprise. En cas de danger immédiat pour la vie, ce sont les secours publics qui prennent la main : 15 ou 141.",
  ],
  blocks: [
    { type: "h2", text: "Trois situations, trois réponses" },
    {
      type: "p",
      text: "La difficulté ne se mesure pas à l’âge mais à ce que la personne peut faire le jour du rendez-vous : marcher quelques mètres, monter dans une voiture ordinaire, rester assise pendant le trajet, ou au contraire rester allongée. C’est cette réponse, et elle seule, qui oriente le choix du véhicule.",
    },
    { type: "h3", text: "1. La personne marche encore, mais peu" },
    {
      type: "p",
      text: "Si elle peut s’asseoir sur un siège ordinaire, se relever et descendre avec l’aide d’un proche, un taxi ou la voiture de la famille reste une option pour un rendez-vous dans Tétouan. Le déplacement n’est alors pas un transport sanitaire : aucun personnel n’est prévu pour aider à monter ou à sortir. La vraie question est de savoir si quelqu’un sera là pour porter le sac, tenir la porte et accompagner jusqu’à la salle d’attente.",
    },
    { type: "h3", text: "2. Elle s’assoit, mais monter et descendre est difficile" },
    {
      type: "p",
      text: "Quand le siège est trop bas, la marche pour entrer dans le véhicule trop haute ou l’équilibre incertain, un taxi ne convient plus. C’est le cas d’un transport sanitaire : un véhicule de l’entreprise vient chercher la personne à domicile et la dépose à l’arrivée. Dites au téléphone ce qui bloque précisément — s’asseoir, se relever, garder l’équilibre, monter une marche — plutôt qu’un diagnostic. La présence d’un proche pendant le trajet se demande au même moment : c’est la prestation d’accompagnement médical, dont l’entreprise confirme les modalités à chaque appel.",
    },
    { type: "h3", text: "3. Elle ne peut plus rester assise" },
    {
      type: "p",
      text: "Si la personne doit voyager allongée, le transport se fait sur brancard. Décrivez l’accès au logement : étage, ascenseur ou escalier, largeur de porte, place devant l’immeuble. L’entreprise dit si elle peut assurer ce trajet et avec quel véhicule, selon sa disponibilité réelle. L’article consacré aux personnes alitées ou en fauteuil détaille ces contraintes côté domicile.",
    },

    img(galleryPhotos.brancard, "fr"),
    { type: "h2", text: "Préparer le rendez-vous" },
    {
      type: "p",
      text: "Un rendez-vous médical à Tétouan s’organise la veille, en quelques appels. Notez d’abord ce que l’établissement a annoncé : le jour, l’heure exacte, le service, l’entrée à utiliser et l’étage. Si un document doit être remis, préparez un dossier : l’équipe soignante remet parfois des résultats ou une ordonnance à la sortie, et mieux vaut avoir de quoi les ranger.",
    },
    {
      type: "p",
      text: "Préparez ensuite le domicile : une place libre devant l’immeuble, le passage dégagé, l’ascenseur disponible si la personne ne prend pas l’escalier. Un second proche à l’arrivée est souvent utile pour tenir une porte ou ouvrir l’appartement. Enfin, désignez un point de contact unique, joignable pendant le trajet, pour confirmer un accès ou signaler un changement.",
    },
    {
      type: "ul",
      items: [
        "La date, l’heure exacte du rendez-vous et le temps de marge souhaité.",
        "L’adresse de départ, avec l’étage et les accès (ascenseur, escalier, largeur de porte).",
        "La position de la personne pendant le trajet : assise, allongée ou en fauteuil.",
        "Le nom exact de l’établissement, le service et l’entrée à utiliser.",
        "Le souhait d’un accompagnement pendant le trajet, s’il est envisagé.",
        "Un numéro de téléphone joignable le jour du rendez-vous.",
      ],
    },
    {
      type: "p",
      text: "Le formulaire du site ne demande aucune donnée médicale et ne doit pas en recevoir : un diagnostic, un résultat d’examen ou une ordonnance ne servent pas à organiser le trajet. Les contraintes pratiques suffisent, et le téléphone reste le canal prévu pour décrire une situation particulière.",
    },

    img(galleryPhotos.conducteur, "fr"),
    { type: "h2", text: "Le retour compte autant que l’aller" },
    {
      type: "p",
      text: "Le trajet du retour s’organise en même temps que l’aller, pas après. Deux formules sont possibles selon la disponibilité de l’entreprise : le véhicule attend sur place, ou il revient chercher la personne à l’heure convenue à la sortie. Demandez explicitement laquelle est confirmée pour ce rendez-vous ; quand un rendez-vous peut se prolonger, mieux vaut le savoir avant de partir.",
    },
    {
      type: "p",
      text: "Si le retour se fait avec un proche, dites-le aussi : ce n’est pas le même besoin. Et si l’état de la personne change pendant l’attente ou sur le trajet, ce ne sont plus les mêmes interlocuteurs : les secours publics, 15 ou 141, reprennent la main immédiatement.",
    },
    {
      type: "p",
      text: "Aucun tarif et aucun délai ne sont publiés sur ce site. Le site ne promet ni disponibilité ni prise en charge : les conditions du trajet sont dites par téléphone, avant le départ, pour chaque demande.",
    },

    { type: "h2", text: "Qui décide du mode de transport" },
    {
      type: "p",
      text: "Trois décisions différentes se mêlent souvent dans une même famille. La première est médicale : savoir si la personne peut voyager assise ou si elle doit rester allongée appartient à l’équipe soignante qui la suit, pas à la famille et pas à ce site. La deuxième est pratique : décrire l’accès, les horaires et la présence d’un proche. La troisième appartient à l’entreprise : dire si elle peut assurer ce trajet-là, avec quel véhicule et à quelles conditions.",
    },
    {
      type: "p",
      text: "TAMUDA INJAD organise le déplacement ; elle n’interprète pas un état de santé, ne prescrit rien et ne remplace pas la régulation médicale. Les pages du site décrivent ce qui est annoncé — transport sanitaire, accompagnement médical, transfert hospitalier — sans promesse de qualification ni de matériel. Toute demande au départ ou à destination de Martil, M’diq ou Fnideq est étudiée au cas par cas, sans zone garantie.",
    },
    {
      type: "note",
      text: "En cas de danger immédiat pour la vie, le 15 (Protection civile) ou le 141 (SAMU) restent les premiers numéros. TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },

    { type: "h2", text: "Demander un transport" },
    {
      type: "p",
      text: "Les trois numéros de l’entreprise répondent à toute heure : +212 667 082 907, +212 539 962 323 et +212 539 965 656. L’adresse est Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, à Tétouan. Appelez avec les informations listées plus haut, écoutez la réponse : l’entreprise confirme, propose autre chose, ou dit qu’elle ne peut pas.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire : ce que couvre la prestation" },
        { to: "/services/accompagnement-medical", label: "Accompagnement médical pendant le transport" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
      ],
    },
  ],
  faqs: [
    {
      q: "Un taxi peut-il suffire pour emmener un parent âgé à un rendez-vous ?",
      a: "Si la personne peut monter et descendre d’une voiture ordinaire avec l’aide d’un proche, oui. Si le siège est trop bas ou l’équilibre précaire, un transport sanitaire est plus adapté. C’est la situation décrite au téléphone qui permet de le confirmer.",
    },
    {
      q: "Le site propose-t-il un « transport médicalisé » ?",
      a: "Le site ne présente pas cette formule comme une offre confirmée. Ce qui est annoncé : le transport sanitaire et l’accompagnement médical, une présence pendant le trajet dont les modalités sont confirmées par téléphone.",
    },
    {
      q: "Peut-on organiser plusieurs allers-retours à l’avance ?",
      a: "Oui, en décrivant le rythme souhaité dès le premier appel. Chaque trajet est ensuite confirmé selon la disponibilité réelle de l’entreprise.",
    },
    {
      q: "Le prix du trajet est-il donné à l’avance ?",
      a: "Aucun tarif n’est publié sur le site. Les conditions sont confirmées par téléphone avant le départ, pour chaque demande.",
    },
  ],
};

const personneAgeeAr: BlogContent = {
  title: "نقل شخص مسنّ بتطوان دون سيارة مهيأة",
  seoTitle: "نقل شخص مسنّ بتطوان دون سيارة مهيأة",
  description:
    "الخيارات الحقيقية لموعد طبي حين يصبح المشي صعبًا: سيارة أجرة، مركبة مناسبة، أو سيارة إسعاف. ما يُحسم هاتفيًا، وما لا يقرره الموقع.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "نقل شخص مسنّ بتطوان",
  lead: [
    "شخص مسنّ يتعب في المشي شيئًا فشيئًا، لكنه يحتفظ بمواعيده الطبية بتطوان: استشارة، مراقبة، حصة علاج. وحين لا تكفي سيارة العائلة ولا تصلح سيارة أجرة عادية، يصبح السؤال عمليًا جدًا: أي وسيلة تنقله من بابه إلى مدخل المؤسسة؟",
    "إليكم ثلاث حالات متداولة، وما يجب تحضيره قبل الموعد، وما يُحسم في الهاتف مع الشركة. وفي حالة الخطر المباشر على الحياة، تعود الأولوية للطوارئ العمومية: 15 أو 141.",
  ],
  blocks: [
    { type: "h2", text: "ثلاث حالات، ثلاث إجابات" },
    {
      type: "p",
      text: "الصعوبة لا تُقاس بالعمر وحده، بل بما تستطيع الشخصية فعله يوم الموعد: المشي بضع خطوات، الصعود إلى سيارة عادية، البقاء جالسة خلال الطريق، أو الاضطرار إلى الاستلقاء. هذا الجواب وحده هو الذي يحدد نوع الوسيلة.",
    },
    { type: "h3", text: "1. لا تزال تمشي، لكن قليلًا" },
    {
      type: "p",
      text: "إذا كانت تستطيع الجلوس على مقعد عادي والنهوض والنزول بمساعدة قريب، فسيارة الأجرة أو سيارة العائلة تبقى خيارًا داخل تطوان. التنقّل في هذه الحالة ليس نقلًا صحيًا: لا يُخصَّص له طاقم يعين على الصعود والنزول. المهمّ أن يكون هناك من يحمل الحقيبة ويفتح الباب ويرافق إلى قاعة الانتظار.",
    },
    { type: "h3", text: "2. تجلس، لكن الصعود والنزول صعبان" },
    {
      type: "p",
      text: "حين يكون المقعد منخفضًا جدًا، أو درجة الصعود عالية، أو التوازن غير مطمئن، لم تعد سيارة الأجرة مناسبة. هنا يبدأ النقل الصحي: سيارة من الشركة تأتي إلى المنزل وتُنزل الشخص عند الوصول. قولوا في الهاتف ما يعيقكم بالتحديد — الجلوس، النهوض، الحفاظ على التوازن، صعود درجة — بدل ذكر تشخيص. أما مرافقة قريب خلال الطريق فتُطلب في الاتصال نفسه: هي خدمة المرافقة الطبية، وتؤكد الشركة تفاصيلها في كل اتصال.",
    },
    { type: "h3", text: "3. لم تعد قادرة على البقاء جالسة" },
    {
      type: "p",
      text: "إذا كان الشخص مضطرًا للسفر مستلقيًا، فيتم النقل على حِمالة. صفوا الولوج إلى المنزل: الطابق، المصعد أو الدرج، عرض الباب، مكان إيقاف السيارة أمام العمارة. والشركة تقول إن كانت تستطيع تأمين هذه الرحلة وبأي سيارة، حسب توفرها الحقيقي. المقال المخصص للأشخاص طريحي الفراش أو أصحاب الكراسي المتحركة يفصّل هذه القيود.",
    },

    img(galleryPhotos.brancard, "ar"),
    { type: "h2", text: "تحضير الموعد" },
    {
      type: "p",
      text: "موعد طبي بتطوان يُحضَّر من اليوم السابق، باتصالات قليلة. دوّنوا أولًا ما أعلنته المؤسسة: اليوم، الساعة الدقيقة، المصلحة، المدخل، الطابق. وإذا كان يجب تسليم وثيقة، جهّزوا ملفًا: الفريق العلاجي يسلّم أحيانًا نتائج أو وصفة عند الخروج، والأفضل أن يكون لديكم ما يحفظها.",
    },
    {
      type: "p",
      text: "بعد ذلك جهّزوا المنزل: مكان خالٍ أمام العمارة، ممرّ غير مسدود، المصعد متاحًا إن لم يكن الشخص يستعمل الدرج. وجود قريب ثانٍ عند الوصول مفيد غالبًا لفتح الباب أو الشقة. وأخيرًا عيّنوا جهة اتصال واحدة، يمكن الوصول إليها خلال الطريق، لتأكيد مدخل أو الإشارة إلى تغيير.",
    },
    {
      type: "ul",
      items: [
        "التاريخ والساعة الدقيقة للموعد، والوقت الإضافي المرغوب.",
        "عنوان الانطلاق، مع الطابق ومنافذ الولوج (المصعد، الدرج، عرض الباب).",
        "وضعية الشخص خلال الطريق: جالس، مستلقٍ، أو على كرسي متحرك.",
        "الاسم الدقيق للمؤسسة، والمصلحة، والمدخل الذي يجب استعماله.",
        "الرغبة في المرافقة خلال الطريق، إن كانت مطروحة.",
        "رقم هاتف يمكن الاتصال به يوم الموعد.",
      ],
    },
    {
      type: "p",
      text: "استمارة الموقع لا تطلب أي معطى طبي ولا يجب أن تتلقّاه: التشخيص أو نتيجة الفحص أو الوصفة لا تفيد في تنظيم الرحلة. القيود العملية وحدها تكفي، والهاتف يبقى القناة المخصصة لوصف حالة خاصة.",
    },

    img(galleryPhotos.conducteur, "ar"),
    { type: "h2", text: "العودة لا تقلّ أهمية عن الذهاب" },
    {
      type: "p",
      text: "رحلة العودة تُنظَّم مع الذهاب، لا بعده. هناك صيغتان ممكنتان حسب توفر الشركة: أن تنتظر السيارة في المكان، أو أن تعود لجلب الشخص في الساعة المتفق عليها عند الخروج. اسألوا صراحة أيّ الصيغتين مؤكدة لهذا الموعد؛ ففي موعد قد يطول، من الأفضل معرفة ذلك قبل الانطلاق.",
    },
    {
      type: "p",
      text: "إذا كانت العودة ستتم مع قريب، قولوا ذلك أيضًا: الحاجة ليست نفسها. وإذا تغيّرت حالة الشخص أثناء الانتظار أو في الطريق، فالمخاطَبون يتغيّرون: الطوارئ العمومية — 15 أو 141 — تتولّى الأمر فورًا.",
    },
    {
      type: "p",
      text: "لا تعريفة ولا مدة تُنشر على هذا الموقع. الموقع لا يعد بتوفّر ولا بتكفّل: شروط الرحلة تُقال هاتفيًا قبل الانطلاق، لكل طلب.",
    },

    { type: "h2", text: "من يقرر طريقة النقل؟" },
    {
      type: "p",
      text: "ثلاثة قرارات مختلفة تختلط غالبًا داخل الأسرة الواحدة. الأول طبي: معرفة ما إذا كان الشخص يستطيع السفر جالسًا أو يجب أن يبقى مستلقيًا من اختصاص الفريق العلاجي الذي يتابعه، لا الأسرة ولا هذا الموقع. الثاني عملي: وصف الولوج والتوقيت ووجود قريب. الثالث من اختصاص الشركة: أن تقول إن كانت تستطيع تأمين هذه الرحلة، وبأي سيارة وبأي شروط.",
    },
    {
      type: "p",
      text: "TAMUDA INJAD تنظّم التنقّل؛ لا تفسّر الحالة الصحية ولا تصف علاجًا ولا تحلّ محلّ التنظيم الطبي. صفحات الموقع تصف ما هو معلن — النقل الصحي، المرافقة الطبية، النقل الاستشفائي — دون وعد بتأهيل أو تجهيز. وكل طلب انطلاقًا من مرتيل أو المضيق أو الفنيدق أو وصولًا إليها يُدرس حالة بحالة، دون منطقة مضمونة.",
    },
    {
      type: "note",
      text: "في حالة خطر مباشر على الحياة، يبقى الرقمان 15 (الوقاية المدنية) و141 (المساعدة الطبية المستعجلة) أول ما يُتّصل به. TAMUDA INJAD شركة خاصة للنقل الصحي، وليست خدمة عمومية للطوارئ.",
    },

    { type: "h2", text: "طلب نقل" },
    {
      type: "p",
      text: "أرقام الشركة الثلاثة متاحة في كل وقت: ‎+212 667 082 907 و‎+212 539 962 323 و‎+212 539 965 656. والعنوان: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان. اتصلوا ومعكم المعلومات المذكورة أعلاه، واستمعوا إلى الجواب: الشركة تؤكّد، أو تقترح حلًا آخر، أو تقول إنها لا تستطيع.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي: ما تشمله الخدمة" },
        { to: "/ar/services/accompagnement-medical", label: "المرافقة الطبية خلال النقل" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل تكفي سيارة أجرة لموعد طبي لشخص مسنّ؟",
      a: "إذا كان يستطيع الصعود والنزول من سيارة عادية بمساعدة قريب، فنعم. أما إذا كان المقعد منخفضًا أو التوازن غير مطمئن، فالنقل الصحي أنسب. الحالة الموصوفة هاتفيًا هي التي تحسم.",
    },
    {
      q: "هل يقدّم الموقع خدمة «النقل الطبي المجهّز»؟",
      a: "لا يقدّم الموقع هذه الصيغة كخدمة مؤكدة. المعلن هو النقل الصحي والمرافقة الطبية: حضور خلال الرحلة تُؤكَّد تفاصيله هاتفيًا.",
    },
    {
      q: "هل يمكن تنظيم عدة ذهاب وإياب مسبقًا؟",
      a: "نعم، بوصف الوتيرة المرغوبة من أول اتصال. ثم تُؤكَّد كل رحلة حسب التوفر الحقيقي للشركة.",
    },
    {
      q: "هل يُعطى ثمن الرحلة مسبقًا؟",
      a: "لا تُنشر أي تعريفة على الموقع. الشروط تُؤكَّد هاتفيًا قبل الانطلاق، لكل طلب.",
    },
  ],
};

const ambulanceNuitFr: BlogContent = {
  title: "Ambulance de nuit à Tétouan : comment joindre l’entreprise",
  seoTitle: "Ambulance de nuit à Tétouan : comment joindre l’entreprise",
  description:
    "Trois numéros, une adresse, un e-mail : ce qui se passe quand on appelle à 2 h du matin, ce qu’il faut avoir sous la main, et pourquoi aucun délai n’est garanti.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "Ambulance de nuit à Tétouan",
  lead: [
    "La nuit, un week-end ou un jour férié, la plupart des interlocuteurs habituels sont fermés : cabinets, secrétariats, transporteurs. Pour une sortie d’hôpital tardive, un transfert entre deux établissements ou un trajet qui ne peut pas attendre le matin, la question devient simple : qui appeler à cette heure-là, et que dire ?",
    "TAMUDA INJAD annonce une présence 24h/24 et 7j/7, trois numéros et une adresse à Tétouan. Voici comment s’y prendre, ce qu’il faut préparer, ce que l’appel garantit — et ce qu’il ne garantit pas. En cas de danger immédiat pour la vie, ce sont les secours publics qui prennent la main : 15 ou 141.",
  ],
  blocks: [
    { type: "h2", text: "Ce qui est annoncé : 24h/24, 7j/7" },
    {
      type: "p",
      text: "Le site de l’entreprise annonce des numéros joignables à toute heure, sept jours sur sept, y compris le week-end et les jours fériés. C’est une promesse d’accueil téléphonique : quelqu’un décroche et prend la demande, quelle que soit l’heure. Ce n’est pas une garantie qu’un véhicule sera disponible immédiatement pour chaque demande.",
    },
    {
      type: "p",
      text: "Les trois numéros à utiliser : +212 667 082 907, +212 539 962 323 et +212 539 965 656. Si une ligne ne répond pas, essayez la suivante.",
    },
    {
      type: "p",
      text: "Le site n’indique ni délai d’intervention ni tarif de nuit. Le prix et le moment possible sont dits par téléphone, au moment de la demande ; le site ne les avance pas.",
    },
    {
      type: "p",
      text: "Le week-end et les jours fériés ne changent rien au fonctionnement annoncé : l’accueil téléphonique est présenté comme continu. En revanche, la disponibilité d’un véhicule à une date donnée reste une question à poser à l’appel, pas une évidence à supposer.",
    },

    img(galleryPhotos.cortege, "fr"),
    { type: "h2", text: "Ce qu’il faut avoir sous la main" },
    {
      type: "p",
      text: "Un appel à 2 h du matin se prépare vite, souvent dans la panique. Pour éviter de rappeler trois fois, gardez à portée de main les éléments suivants, dans l’ordre où ils seront demandés :",
    },
    {
      type: "ol",
      items: [
        "Votre position exacte ou celle de la personne à prendre : adresse, immeuble, étage, nom de la rue si le quartier est peu connu.",
        "La destination : le nom exact de l’établissement, l’entrée, le service ou l’étage.",
        "L’accès au logement : ascenseur ou escalier, largeur de porte, place de stationnement devant l’immeuble.",
        "La position de la personne pendant le trajet : assise, allongée, en fauteuil.",
        "Un numéro de téléphone joignable pendant l’appel et le trajet, si ce n’est pas le vôtre.",
        "Le nom de la personne qui appelle ou qui recevra le véhicule à l’arrivée.",
      ],
    },
    {
      type: "p",
      text: "Si vous appelez pour une sortie d’hôpital, demandez aussi à l’établissement par quelle entrée la sortie se fera la nuit : certains accès sont fermés à certaines heures. C’est une information que l’établissement donne, pas le site.",
    },
    {
      type: "p",
      text: "À la nuit, l’accès à l’immeuble change souvent : interphone, code, gardien, portail fermé. Dites à l’avance qui ouvrira la porte et sur quel numéro on sonnera, et veillez à ce que le chemin de la porte à la voiture soit éclairé. Cela évite les allers-retours et les minutes perdues au moment du départ.",
    },
    {
      type: "p",
      text: "Ne transmettez pas de diagnostic, de résultat d’examen ni de posologie : ce n’est utile ni à l’organisation du trajet ni au choix du véhicule. Décrivez la contrainte pratique, c’est tout.",
    },

    img(galleryPhotos.conducteur, "fr"),
    { type: "h2", text: "Ce que l’appel ne garantit pas" },
    {
      type: "p",
      text: "Le site ne publie aucun délai d’arrivée et ne promet aucune place laissée libre à une heure précise. Quand vous appelez, l’entreprise dit ce qu’elle peut faire pour la demande décrite, selon sa disponibilité réelle à ce moment-là. Une réponse positive est une confirmation pour ce trajet ; le site ne l’est pas.",
    },
    {
      type: "p",
      text: "Un appel ne vaut pas engagement tant que l’entreprise n’a pas confirmé expressément : l’heure, l’adresse, la destination et les conditions. Si la situation change — la sortie est avancée, la personne est finalement prête, l’adresse de dépôt change — rappelez pour le dire. Une annulation non signalée mobilise un véhicule qui pourrait manquer ailleurs.",
    },
    {
      type: "p",
      text: "Le week-end et les jours fériés ne changent pas la règle : la disponibilité est dite à l’appel, pas sur cette page.",
    },

    { type: "h2", text: "Si c’est vital : 15 ou 141" },
    {
      type: "p",
      text: "Il faut le dire nettement : TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence. Quand le danger est immédiat — perte de connaissance, difficulté à respirer, douleur intense, accident — le numéro à composer en premier est le 15 (Protection civile) ou le 141 (SAMU). Ces services régulent l’urgence vitale ; l’entreprise organise les transports, les sorties d’hôpital et les transferts qui relèvent de l’organisation, pas de la régulation médicale.",
    },
    {
      type: "p",
      text: "Si vous hésitez entre les deux circuits, l’article « Ambulance privée ou SAMU : qui appeler, quand ? » et le récapitulatif des numéros 15, 141, 19 et 177 détaillent le rôle de chaque service.",
    },
    {
      type: "related",
      items: [
        { to: "/services/urgences-secours", label: "Urgences et secours : le cadre d’intervention" },
        { to: "/blog/ambulance-privee-ou-samu", label: "Ambulance privée ou SAMU : qui appeler, quand ?" },
        { to: "/blog/numeros-urgence-maroc", label: "15, 141, 19, 177 : qui fait quoi au Maroc" },
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
      ],
    },

    { type: "h2", text: "Appeler l’entreprise la nuit" },
    {
      type: "p",
      text: "Les demandes de nuit se font par téléphone : le formulaire de contact du site prépare un e-mail, il n’est pas relevé en temps réel et ne réserve aucun trajet. Appelez l’un des trois numéros, décrivez le trajet et la situation de la personne, écoutez la réponse.",
    },
    {
      type: "p",
      text: "Au téléphone, une phrase suffit pour commencer : qui est la personne à prendre, où elle se trouve, où elle doit aller et à quelle heure. Le reste se précise au fil de la conversation. Si vous appelez pour quelqu’un d’autre, dites tout de suite que vous n’êtes pas sur place.",
    },
    {
      type: "p",
      text: "L’adresse, si le trajet part de chez l’entreprise : Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, à Tétouan. L’e-mail tamuda.injad@gmail.com reste utile pour un document ou une question qui peut attendre le matin.",
    },
    {
      type: "related",
      items: [
        { to: "/services/intervention-24h", label: "Intervention 24h/24 et 7j/7 : ce qui est annoncé" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "Les numéros répondent-ils vraiment la nuit ?",
      a: "L’entreprise annonce des numéros joignables 24h/24 et 7j/7, week-ends et jours fériés compris. C’est ce que dit le site ; aucun délai d’intervention n’est garanti.",
    },
    {
      q: "Peut-on réserver un transport la veille pour une sortie tôt le matin ?",
      a: "Oui : appelez dès que l’heure de sortie est connue, même approximative. La disponibilité est confirmée pour ce créneau-là.",
    },
    {
      q: "Que faire si aucune ligne ne répond ?",
      a: "Essayez les autres numéros. En cas de danger immédiat pour la vie, appelez le 15 ou le 141.",
    },
    {
      q: "Le tarif de nuit est-il majoré ?",
      a: "Le site ne publie aucun tarif ni majoration. Les conditions sont confirmées par téléphone avant le départ.",
    },
  ],
};

const ambulanceNuitAr: BlogContent = {
  title: "سيارة إسعاف ليلاً بتطوان",
  seoTitle: "سيارة إسعاف ليلاً بتطوان: كيف تتصلون بالشركة",
  description:
    "ثلاثة أرقام وعنوان وبريد إلكتروني: ما يحدث عندما تتصلون في الثانية صباحًا، وما يجب أن يكون بين أيديكم، ولماذا لا تُضمن أي مدة.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-21",
  breadcrumb: "سيارة إسعاف ليلاً بتطوان",
  lead: [
    "في الليل، أو في نهاية الأسبوع، أو في يوم عطلة، تكون معظم الجهات المعتادة مغلقة: العيادات، الأمانات، شركات النقل. ولخروج متأخر من المستشفى أو نقل بين مؤسستين أو رحلة لا تحتمل الانتظار إلى الصباح، يصبح السؤال بسيطًا: من نتصل به في هذه الساعة، وماذا نقول؟",
    "TAMUDA INJAD تعلن حضورًا 24 ساعة على 24 و7 أيام في الأسبوع، ثلاثة أرقام وعنوانًا بتطوان. إليكم كيف تُدار المكالمة، وما يجب تحضيره، وما تضمنه المكالمة — وما لا تضمنه. وفي حالة الخطر المباشر على الحياة، تعود الأولوية للطوارئ العمومية: 15 أو 141.",
  ],
  blocks: [
    { type: "h2", text: "المعلن: 24 ساعة على 24، 7 أيام في الأسبوع" },
    {
      type: "p",
      text: "موقع الشركة يعلن أرقامًا يمكن الاتصال بها في كل وقت، سبعة أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل. هذا وعد باستقبال المكالمة: شخص يردّ ويسجّل الطلب، أيًّا كانت الساعة. وليس ضمانًا لتوفّر سيارة فورًا لكل طلب.",
    },
    {
      type: "p",
      text: "الأرقام الثلاثة للاتصال: ‎+212 667 082 907 و‎+212 539 962 323 و‎+212 539 965 656. إذا لم يجب أحد على خط، جرّبوا الخط التالي.",
    },
    {
      type: "p",
      text: "الموقع لا يذكر أي مدة تدخّل ولا أي تعريفة ليلية. الثمن والوقت الممكن يُقالان هاتفيًا عند الطلب؛ الموقع لا يتقدّم بهما.",
    },
    {
      type: "p",
      text: "نهاية الأسبوع وأيام العطل لا تغيّران شيئًا في طريقة العمل المعلنة: استقبال المكالمات مُقدَّم على أنه متواصل. أما توفّر سيارة في تاريخ معيّن فسؤال يُطرح في المكالمة، لا أمر يُفترض.",
    },

    img(galleryPhotos.cortege, "ar"),
    { type: "h2", text: "ما يجب أن يكون بين أيديكم" },
    {
      type: "p",
      text: "مكالمة في الثانية صباحًا تُحضَّر بسرعة، وغالبًا في حالة ارتباك. لتجنّب إعادة الاتصال ثلاث مرات، أبقوا قريبًا منكم العناصر التالية، بالترتيب الذي ستُطلب به:",
    },
    {
      type: "ol",
      items: [
        "موقعكم بدقة أو موقع الشخص المطلوب نقله: العنوان، العمارة، الطابق، اسم الشارع إن كان الحي قليل الشهرة.",
        "الوجهة: الاسم الدقيق للمؤسسة، المدخل، المصلحة أو الطابق.",
        "الولوج إلى المنزل: المصعد أو الدرج، عرض الباب، مكان إيقاف السيارة أمام العمارة.",
        "وضعية الشخص خلال الطريق: جالس، مستلقٍ، أو على كرسي متحرك.",
        "رقم هاتف يمكن الاتصال به أثناء المكالمة والطريق، إن لم يكن رقمكم.",
        "اسم الشخص الذي يتصل أو الذي سيستقبل السيارة عند الوصول.",
      ],
    },
    {
      type: "p",
      text: "إذا كان الاتصال من أجل الخروج من المستشفى، اسألوا المؤسسة أيضًا من أي مدخل سيتم الخروج ليلًا: بعض المنافذ تُغلق في بعض الساعات. المعلومة تعطيها المؤسسة، لا الموقع.",
    },
    {
      type: "p",
      text: "في الليل يتغيّر الولوج إلى العمارة غالبًا: إنترفون، رمز، حارس، بوابة مغلقة. حدّدوا مسبقًا من سيُفتح الباب وعلى أي رقم ستُقرَع الجرس، وتأكدوا من أن الطريق من الباب إلى السيارة مُضاء. هذا يوفّر الذهاب والإياب والدقائق الضائعة عند الانطلاق.",
    },
    {
      type: "p",
      text: "لا تُرسِلوا تشخيصًا ولا نتيجة فحص ولا جرعة دواء: لا فائدة منها في تنظيم الرحلة ولا في اختيار السيارة. صفوا القيد العملي، هذا كل شيء.",
    },

    img(galleryPhotos.conducteur, "ar"),
    { type: "h2", text: "ما لا تضمنه المكالمة" },
    {
      type: "p",
      text: "الموقع لا ينشر أي مدة للوصول ولا يعد بمكان شاغر في ساعة معينة. عند الاتصال، تقول الشركة ما يمكنها فعله للطلب الموصوف، حسب توفرها الحقيقي في تلك اللحظة. الجواب الإيجابي تأكيد لهذه الرحلة؛ أما الموقع فليس تأكيدًا.",
    },
    {
      type: "p",
      text: "المكالمة لا تُلزم بشيء ما لم تؤكّد الشركة صراحةً: الساعة، العنوان، الوجهة والشروط. وإذا تغيّرت الحالة — تقدّم الخروج، أصبح الشخص جاهزًا، تغيّر عنوان الوصول — أعيدوا الاتصال لإعلامها. الإلغاء الذي لا يُبلَّغ يشغل سيارة قد تنقص في مكان آخر.",
    },
    {
      type: "p",
      text: "نهاية الأسبوع وأيام العطل لا تغيّران القاعدة: التوفر يُقال في المكالمة، لا في هذه الصفحة.",
    },

    { type: "h2", text: "إذا كان الأمر حيويًا: 15 أو 141" },
    {
      type: "p",
      text: "يجب أن نقولها بوضوح: TAMUDA INJAD شركة خاصة للنقل الصحي، وليست خدمة عمومية للطوارئ. حين يكون الخطر مباشرًا — فقدان الوعي، صعوبة في التنفس، ألم شديد، حادثة — فالرقم الذي يُطلب أولًا هو 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة). هذه الخدمات تنظّم الاستعجال على الحياة؛ أما الشركة فتنظّم النقل والخروج من المستشفى والتحويلات التي تدخل في التنظيم، لا في التنظيم الطبي المستعجل.",
    },
    {
      type: "p",
      text: "إذا تردّدتم بين المسارين، فمقال «سيارة إسعاف خاصة أم SAMU: من تتصلون به؟» وجدول أرقام الطوارئ 15 و141 و19 و177 يفصّلان مهمة كل جهة.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/urgences-secours", label: "الطوارئ والإنقاذ: إطار التدخل" },
        { to: "/ar/blog/ambulance-privee-ou-samu", label: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟" },
        { to: "/ar/blog/numeros-urgence-maroc", label: "أرقام الطوارئ في المغرب: 15، 141، 19، 177" },
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
      ],
    },

    { type: "h2", text: "الاتصال بالشركة ليلًا" },
    {
      type: "p",
      text: "طلبات الليل تُقدَّم هاتفيًا: استمارة الاتصال في الموقع تُعدّ بريدًا إلكترونيًا، ولا تُقرأ في الوقت الحقيقي ولا تحجز أي رحلة. اتصلوا بأحد الأرقام الثلاثة، صفوا الرحلة وحالة الشخص، واستمعوا إلى الجواب.",
    },
    {
      type: "p",
      text: "في الهاتف تكفي جملة واحدة للبدء: من هو الشخص المطلوب نقله، وأين يوجد، وإلى أين يجب أن يذهب، وفي أي ساعة. والباقي يتّضح خلال المحادثة. وإذا كنتم تتصلون نيابة عن غيركم، قولوا فورًا إنكم لستم في المكان.",
    },
    {
      type: "p",
      text: "العنوان، إن كانت الرحلة تنطلق من مقر الشركة: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان. والبريد الإلكتروني tamuda.injad@gmail.com مفيد لوثيقة أو سؤال يمكن أن ينتظر الصباح.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/intervention-24h", label: "التدخل 24 ساعة على 24 و7 أيام في الأسبوع: ما هو معلن" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل تجيب الأرقام فعلًا في الليل؟",
      a: "الشركة تعلن أرقامًا يمكن الاتصال بها 24 ساعة على 24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل. هذا ما يقوله الموقع؛ ولا تُضمن أي مدة للتدخل.",
    },
    {
      q: "هل يمكن حجز نقل مسبقًا لخروج مبكر؟",
      a: "نعم: اتصلوا فور معرفة ساعة الخروج، حتى لو كانت تقريبية. يُؤكَّد التوفر لهذه الفترة.",
    },
    {
      q: "ماذا نفعل إذا لم يجب أيّ خط؟",
      a: "جرّبوا الأرقام الأخرى. وفي حالة الخطر المباشر على الحياة، اتصلوا بـ15 أو 141.",
    },
    {
      q: "هل تُطبَّق زيادة ليلية على الثمن؟",
      a: "الموقع لا ينشر أي تعريفة ولا أي زيادة. الشروط تُؤكَّد هاتفيًا قبل الانطلاق.",
    },
  ],
};

const martilMdiqFnideqFr: BlogContent = {
  title: "Ambulance depuis Martil, M'diq ou Fnideq : comment demander",
  seoTitle: "Ambulance depuis Martil, M'diq ou Fnideq : comment demander",
  description:
    "Départ de la côte, arrivée à Tétouan ou ailleurs : ce qu’il faut préciser, et pourquoi la faisabilité se confirme à chaque demande.",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  breadcrumb: "Ambulance depuis Martil, M'diq ou Fnideq",
  lead: [
    "Martil, M'diq et Fnideq sont trois communes côtières au nord de Tétouan. De là partent des demandes de transport vers un hôpital, un rendez-vous médical, une sortie d’établissement ou un retour à domicile. Le trajet est possible, mais il ne se promet pas à l’avance : voici ce qui change quand on part de la côte, et comment formuler la demande pour obtenir une réponse claire.",
    "TAMUDA INJAD étudie au cas par cas toute demande dont le départ ou l’arrivée se situe dans l’une de ces trois communes, sans zone garantie. Ce que l’entreprise confirme, c’est le trajet précis que vous décrivez, à la date que vous demandez. En cas de danger immédiat pour la vie, ce sont les secours publics qui prennent la main : 15 ou 141.",
  ],
  blocks: [
    { type: "h2", text: "Ce qui change quand on part de la côte" },
    {
      type: "p",
      text: "À l’intérieur de Tétouan, l’adresse de départ et l’établissement d’arrivée sont souvent dans la même ville : le trajet est court et la demande simple. Depuis Martil, M'diq ou Fnideq, il faut d’abord compter avec la route : le véhicule quitte Tétouan, rejoint la côte, puis revient — ou poursuit vers une autre destination. Ce temps de route fait partie de ce que l’entreprise évalue.",
    },
    {
      type: "p",
      text: "Trois éléments pèsent dans cette évaluation, et ce sont souvent ceux qui manquent au premier appel :",
    },
    {
      type: "ul",
      items: [
        "La distance exacte entre les deux adresses. Martil s’étire le long du rivage, M'diq s’étend sur la côte au-delà de l’agglomération, et Fnideq se trouve à l’extrémité nord, près de Ceuta : deux points de la même commune ne donnent pas le même trajet.",
        "Le moment retenu : un rendez-vous tôt le matin, une sortie d’hôpital en fin de journée ou un retour le soir ne se préparent pas de la même façon.",
        "La précision de l’adresse : un nom de rue seul, une résidence saisonnière, une rue secondaire sans numéro visible allongent la recherche. Un repère connu à proximité vaut mieux qu’une phrase d’itinéraire.",
      ],
    },
    {
      type: "p",
      text: "Ces éléments changent la disponibilité et les conditions que l’entreprise peut annoncer.",
    },

    img(galleryPhotos.cortege, "fr"),
    { type: "h2", text: "Le trajet vers Tétouan" },
    {
      type: "p",
      text: "Les demandes depuis la côte concernent souvent Tétouan : un rendez-vous médical, une consultation, une sortie d’établissement, un retour à domicile après une hospitalisation. Le principe est celui d’un transport sanitaire : le véhicule vient chercher la personne à l’adresse indiquée et la dépose à la destination convenue, une fois le trajet confirmé.",
    },
    {
      type: "p",
      text: "Pour ce trajet, préparez les informations suivantes avant d’appeler :",
    },
    {
      type: "ul",
      items: [
        "L’adresse exacte du départ à Martil, M'diq ou Fnideq, avec étage, ascenseur ou escalier, largeur de porte et place de stationnement devant l’immeuble.",
        "La destination complète à Tétouan : nom de l’établissement, service concerné s’il est connu, entrée à utiliser.",
        "La date, l’heure du rendez-vous et la marge de temps souhaitée.",
        "La position de la personne pendant le trajet : assise, allongée, en fauteuil roulant.",
        "Un numéro de téléphone joignable au départ et à l’arrivée.",
      ],
    },
    {
      type: "p",
      text: "Deux détails compliquent souvent les demandes. D’abord l’entrée de l’établissement : demandez à celui-ci par où la personne entrera, ou sortira, car un mauvais point de rendez-vous fait tourner le véhicule dans le quartier. Ensuite le retour : demandez-vous, dès le premier appel, si le véhicule attend sur place ou revient chercher la personne à l’heure convenue. Les deux formules existent ; l’entreprise dit laquelle elle peut confirmer pour ce rendez-vous.",
    },
    {
      type: "p",
      text: "Un troisième point compte : l’accompagnement. Si un proche doit voyager avec la personne, dites-le dès le premier appel : la place de l’accompagnant se confirme avec le trajet, rien ne se suppose à l’avance.",
    },
    {
      type: "related",
      items: [
        { to: "/ambulance-martil", label: "Ambulance à Martil : la démarche de demande" },
        { to: "/ambulance-mdiq", label: "Ambulance à M'diq : préparer sa demande" },
        { to: "/ambulance-fnideq", label: "Ambulance à Fnideq : les points à préciser" },
        { to: "/blog/accompagner-proche-transport-sanitaire", label: "Accompagner un proche pendant un transport sanitaire" },
      ],
    },

    { type: "h2", text: "Vers Tanger ou une autre ville : un trajet plus long" },
    {
      type: "p",
      text: "Toutes les demandes ne s’arrêtent pas à Tétouan. Depuis la côte, une famille peut vouloir rejoindre un établissement de Tanger, ou une autre ville du Royaume pour un examen, une consultation spécialisée ou un transfert programmé. Ce trajet ne se prépare pas comme une course urbaine : la route est plus longue, les conditions comptent davantage, et il faut poser la question du retour dès le premier appel.",
    },
    {
      type: "p",
      text: "La demande se construit de la même façon : les deux adresses complètes, le moment souhaité, les contraintes d’accès et la position de la personne. Un aller simple, un aller-retour ou une attente sur place ne représentent pas la même organisation ; dites la formule que vous souhaitez et écoutez ce que l’entreprise peut confirmer.",
    },
    {
      type: "p",
      text: "Aucun tarif et aucun délai ne sont publiés sur ce site, ni pour la côte, ni pour Tanger, ni pour une autre destination. Les conditions sont dites par téléphone, trajet par trajet, avant le départ.",
    },

    { type: "h2", text: "Confirmer avant de compter dessus" },
    {
      type: "p",
      text: "La règle est la même pour les trois communes : la demande est étudiée au cas par cas, sans zone garantie. L’entreprise ne promet pas de véhicule disponible à toute heure pour un départ de la côte, et les pages du site ne l’affirment nulle part. Elle dit, au téléphone, si le trajet peut être organisé et à quelles conditions.",
    },
    {
      type: "p",
      text: "Trois principes en découlent :",
    },
    {
      type: "ol",
      items: [
        "L’appel décrit le trajet : départ, destination, moment, accès, position de la personne. Sans ces éléments, la réponse ne peut pas être utile.",
        "La réponse peut être oui, non, ou une proposition ajustée : un autre créneau, une autre formule. Un refus se dit aussi clairement qu’une acceptation.",
        "Rien n’est engagé tant que l’entreprise n’a pas confirmé expressément le trajet et ses conditions.",
      ],
    },
    {
      type: "p",
      text: "Il ne faut donc pas compter sur une place « réservée d’avance » depuis une page web, ni sur un délai d’arrivée affiché. Le site décrit la démarche ; le téléphone dit ce qui est possible pour votre trajet. Et si un changement survient — heure avancée, porte bloquée, adresse modifiée —, signalez-le par téléphone dès qu’il est connu : une annulation non signalée mobilise un véhicule qui pourrait manquer ailleurs.",
    },

    img(galleryPhotos.ambulancesFileRue, "fr"),
    { type: "h2", text: "Demander un transport depuis la côte" },
    {
      type: "p",
      text: "Les trois numéros de l’entreprise répondent à toute heure : +212 667 082 907, +212 539 962 323 et +212 539 965 656. L’adresse, si le trajet part de chez l’entreprise : Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, à Tétouan. L’e-mail tamuda.injad@gmail.com convient pour une question ou un document qui peut attendre. Le formulaire de contact du site prépare un e-mail : il n’enregistre rien et ne réserve aucun trajet.",
    },
    {
      type: "p",
      text: "Au téléphone, une phrase suffit pour commencer : d’où part la personne (adresse précise à Martil, M'diq ou Fnideq), où elle doit aller, quand, et comment elle voyagera. Le reste se précise au fil de l’échange. Si vous appelez pour quelqu’un d’autre, dites tout de suite que vous n’êtes pas sur place.",
    },
    {
      type: "note",
      text: "En cas de danger immédiat pour la vie — perte de connaissance, difficulté à respirer, douleur intense, accident —, appelez d’abord le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport sanitaire, distincte des secours publics : elle n’est pas un service d’urgence.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire : ce que couvre la prestation" },
        { to: "/services/intervention-24h", label: "Intervention 24h/24 et 7j/7 : ce qui est annoncé" },
        { to: "/zone-intervention", label: "Zone d’intervention : ce qui est annoncé" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "Un trajet depuis Martil, M'diq ou Fnideq est-il garanti ?",
      a: "Non. Toute demande dont le départ ou l’arrivée se situe dans l’une de ces trois communes est étudiée au cas par cas, sans zone garantie. L’entreprise dit au téléphone si le trajet peut être organisé et à quelles conditions.",
    },
    {
      q: "Comment se déroule un trajet vers Tétouan ?",
      a: "Une fois le trajet confirmé, le véhicule vient chercher la personne à l’adresse indiquée et la dépose à la destination convenue. Décrivez l’adresse exacte, l’établissement et son entrée, le créneau, l’accès au logement et la position de la personne pendant le trajet.",
    },
    {
      q: "Peut-on demander un trajet de Fnideq vers Tanger ?",
      a: "Un trajet plus long peut être demandé depuis n’importe laquelle des trois communes. Il n’est pas promis à l’avance : l’entreprise confirme s’il peut être organisé, pour quelle date et à quelles conditions. Aucun tarif ni délai n’est publié.",
    },
    {
      q: "Que faire en cas d’urgence à Martil, M'diq ou Fnideq ?",
      a: "En urgence vitale, appelez le 15 (Protection civile) ou le 141 (SAMU) avant tout autre appel. TAMUDA INJAD est une entreprise privée de transport sanitaire, distincte des secours publics.",
    },
  ],
};

const martilMdiqFnideqAr: BlogContent = {
  title: "سيارة إسعاف من مرتيل، المضيق أو الفنيدق",
  seoTitle: "سيارة إسعاف من مرتيل، المضيق أو الفنيدق: كيف تطلبونها",
  description:
    "الانطلاق من الساحل نحو تطوان أو نحو وجهة أخرى: ما يجب توضيحه، ولماذا يُؤكَّد توفر كل رحلة عند كل طلب.",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  breadcrumb: "سيارة إسعاف من مرتيل، المضيق أو الفنيدق",
  lead: [
    "مرتيل والمضيق والفنيدق ثلاث جماعات ساحلية شمال تطوان. منها تنطلق طلبات نقل نحو مستشفى أو موعد طبي أو خروج من مؤسسة صحية أو عودة إلى المنزل. الرحلة ممكنة، لكنها لا تُوعَد مسبقًا: إليكم ما يتغيّر حين يكون الانطلاق من الساحل، وكيف تصفون الطلب لتحصلوا على جواب واضح.",
    "TAMUDA INJAD تدرس حالة بحالة كل طلب يكون انطلاقه أو وصوله في إحدى هذه الجماعات الثلاث، دون منطقة مضمونة. ما تؤكّده الشركة هو الرحلة المحددة التي تصفونها، في التاريخ الذي تطلبونه. وفي حالة الخطر المباشر على الحياة، تعود الأولوية للطوارئ العمومية: 15 أو 141.",
  ],
  blocks: [
    { type: "h2", text: "ما يتغيّر حين يكون الانطلاق من الساحل" },
    {
      type: "p",
      text: "داخل تطوان، غالبًا ما يكون عنوان الانطلاق ومؤسسة الوصول في المدينة نفسها: الرحلة قصيرة والطلب بسيط. أما من مرتيل أو المضيق أو الفنيدق، فالطريق تُحسب أولًا. السيارة تخرج من تطوان، تصل إلى الساحل، ثم تعود — أو تكمل نحو وجهة أخرى. زمن الطريق هذا جزء مما تقيّمه الشركة حين تجيب على طلب.",
    },
    {
      type: "p",
      text: "ثلاثة عناصر تزن في هذا التقييم، وهي غالبًا ما ينقص في أول مكالمة:",
    },
    {
      type: "ul",
      items: [
        "المسافة الدقيقة بين العنوانين. مرتيل تمتدّ بمحاذاة الشاطئ، والمضيق يمتدّ على الساحل بعد مدينة تطوان، والفنيدق في أقصى الشمال قرب سبتة: فالنقطتان في الجماعة نفسها لا تعطيان الرحلة نفسها.",
        "الوقت المختار: موعد في أول الصباح، أو خروج من المستشفى في آخر النهار، أو عودة في المساء، لا تُحضَّر بالطريقة نفسها.",
        "دقّة العنوان: اسم شارع وحده، أو إقامة موسمية، أو شارع فرعي بلا رقم ظاهر، كلها تطيل البحث. وعلامة بارزة قريبة أنفع من شرح مسار.",
      ],
    },
    {
      type: "p",
      text: "هذه العناصر ليست شكلية: هي التي تغيّر التوفر والشروط التي يمكن للشركة أن تعلنها. وكلما وُصفت بدقة، كان الجواب أوضح.",
    },

    img(galleryPhotos.cortege, "ar"),
    { type: "h2", text: "الرحلة نحو تطوان" },
    {
      type: "p",
      text: "الطلبات من الساحل تتعلّق غالبًا بتطوان: موعد طبي، استشارة، خروج من مؤسسة صحية، عودة إلى المنزل بعد الاستشفاء. والمبدأ هو مبدأ النقل الصحي: السيارة تأتي لتنقل الشخص من العنوان المحدد وتنزله في الوجهة المتفق عليها، بعد تأكيد الرحلة.",
    },
    {
      type: "p",
      text: "لهذه الرحلة، حضّروا المعلومات التالية قبل الاتصال:",
    },
    {
      type: "ul",
      items: [
        "عنوان الانطلاق الدقيق في مرتيل أو المضيق أو الفنيدق، مع الطابق، والمصعد أو الدرج، وعرض الباب، ومكان إيقاف السيارة أمام العمارة.",
        "الوجهة كاملة في تطوان: اسم المؤسسة، والمصلحة إن كانت معروفة، والمدخل الذي يجب استعماله.",
        "التاريخ وساعة الموعد والهامش الزمني المرغوب.",
        "وضعية الشخص خلال الطريق: جالس، مستلقٍ، أو على كرسي متحرك.",
        "رقم هاتف يمكن الاتصال به عند الانطلاق وعند الوصول.",
      ],
    },
    {
      type: "p",
      text: "تفصيلان يتكرران في الطلبات التي تتعثّر لنقص الدقة. الأول مدخل المؤسسة: اسألوا المؤسسة من أي جهة سيدخل الشخص أو سيخرج، لأن نقطة لقاء خاطئة تجعل السيارة تدور في الحي. والثاني العودة: اسألوا من أول مكالمة إن كانت السيارة ستنتظر في المكان أو ستعود لجلب الشخص في الساعة المتفق عليها. الصيغتان موجودتان؛ والشركة تقول أيّهما يمكنها تأكيدها لهذا الموعد.",
    },
    {
      type: "p",
      text: "وثالثة تزن بالقدر نفسه: المرافقة. إذا كان على قريب أن يسافر مع الشخص، قولوا ذلك من أول مكالمة، لأن مكان المرافق وكيفية المرافقة يُؤكَّدان مع الرحلة. ولا يُفترض شيء مسبقًا: لا وجود شخص ثانٍ في السيارة، ولا طريقة العودة.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/blog/accompagner-proche-transport-sanitaire", label: "مرافقة قريب أثناء النقل الصحي" },
      ],
    },

    { type: "h2", text: "نحو طنجة أو مدينة أخرى: رحلة أطول" },
    {
      type: "p",
      text: "ليست كل الطلبات تنتهي في تطوان. من الساحل، قد ترغب أسرة في الوصول إلى مؤسسة بطنجة، أو إلى مدينة أخرى بالمملكة لفحص أو استشارة متخصصة أو تحويل مبرمج. هذه الرحلة لا تُحضَّر مثل تنقّل داخل المدينة: الطريق أطول، والشروط أهم، ويجب طرح سؤال العودة من أول مكالمة.",
    },
    {
      type: "p",
      text: "الطلب يُبنى بالطريقة نفسها: العنوانان كاملين، والوقت المرغوب، وقيود الولوج، ووضعية الشخص. الذهاب فقط، أو الذهاب والإياب، أو الانتظار في المكان، ليست كلها تنظيمًا واحدًا؛ قولوا الصيغة التي تريدونها واستمعوا إلى ما يمكن للشركة تأكيده.",
    },
    {
      type: "p",
      text: "لا تُنشر على هذا الموقع أي تعريفة ولا أي مدة، لا من الساحل ولا نحو طنجة ولا نحو أي وجهة أخرى. الشروط تُقال هاتفيًا، رحلة برحلة، قبل الانطلاق.",
    },

    { type: "h2", text: "التأكيد قبل الاعتماد على الرحلة" },
    {
      type: "p",
      text: "القاعدة واحدة في الجماعات الثلاث: الطلب يُدرس حالة بحالة، دون منطقة مضمونة. الشركة لا تعِد بسيارة متوفرة في كل ساعة لانطلاق من الساحل، ولا تقول صفحات الموقع ذلك. هي تقول، في الهاتف، إن كانت الرحلة ممكنة وبأي شروط.",
    },
    {
      type: "p",
      text: "ثلاثة مبادئ تترتّب على ذلك:",
    },
    {
      type: "ol",
      items: [
        "المكالمة تصف الرحلة: الانطلاق، والوجهة، والوقت، والولوج، ووضعية الشخص. بدون هذه العناصر لا يمكن أن يكون الجواب مفيدًا.",
        "الجواب قد يكون نعم، أو لا، أو اقتراحًا معدّلًا: وقت آخر، أو صيغة أخرى. والرفض يُقال بوضوح كما يُقال القبول.",
        "لا شيء يُلزم قبل أن تؤكّد الشركة صراحةً الرحلة وشروطها.",
      ],
    },
    {
      type: "p",
      text: "لذلك لا تعتمدوا على مكان «محجوز مسبقًا» من صفحة ويب، ولا على مدة وصول معروضة. الموقع يصف المسار؛ والهاتف يقول ما هو ممكن لرحلتكم. وإذا جدّ تغيير — تقدّم الوقت، أو باب مغلق، أو تغيّر العنوان — فأبلغوا هاتفيًا فور معرفته: فالإلغاء الذي لا يُبلَّغ يشغل سيارة قد تنقص في مكان آخر.",
    },

    img(galleryPhotos.ambulancesFileRue, "ar"),
    { type: "h2", text: "طلب نقل من الساحل" },
    {
      type: "p",
      text: "اتصلوا بأحد أرقام الشركة الثلاثة، المتاحة في كل وقت: ‎+212 667 082 907 و‎+212 539 962 323 و‎+212 539 965 656. والعنوان، إن انطلقت الرحلة من مقر الشركة: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان. والبريد الإلكتروني tamuda.injad@gmail.com مناسب لسؤال أو وثيقة يمكن أن تنتظر. أما استمارة الاتصال في الموقع فتُعدّ بريدًا إلكترونيًا: لا تحفظ شيئًا ولا تحجز أي رحلة.",
    },
    {
      type: "p",
      text: "في الهاتف تكفي جملة واحدة للبدء: من أين ينطلق الشخص (عنوان دقيق في مرتيل أو المضيق أو الفنيدق)، وإلى أين، ومتى، وكيف سيسافر. والباقي يتّضح خلال المحادثة. وإذا كنتم تتصلون نيابة عن غيركم، قولوا فورًا إنكم لستم في المكان.",
    },
    {
      type: "note",
      text: "في حالة خطر مباشر على الحياة — فقدان الوعي، صعوبة في التنفس، ألم شديد، حادثة — اتصلوا أولًا بـ15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة). TAMUDA INJAD شركة خاصة للنقل الصحي، متميزة عن الطوارئ العمومية: وليست خدمة استعجالية.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي: ما تشمله الخدمة" },
        { to: "/ar/services/intervention-24h", label: "التدخل 24 ساعة على 24 و7 أيام في الأسبوع: ما هو معلن" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca", label: "النقل الصحي بين تطوان وطنجة والرباط والدار البيضاء" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل رحلة من مرتيل أو المضيق أو الفنيدق مضمونة؟",
      a: "لا. كل طلب يكون انطلاقه أو وصوله في إحدى هذه الجماعات الثلاث يُدرس حالة بحالة، دون منطقة مضمونة. والشركة تقول هاتفيًا إن كانت الرحلة ممكنة وبأي شروط.",
    },
    {
      q: "كيف تتم الرحلة نحو تطوان؟",
      a: "بعد تأكيد الرحلة، تأتي السيارة لتنقل الشخص من العنوان المحدد وتنزله في الوجهة المتفق عليها. صفوا العنوان الدقيق، والمؤسسة ومدخلها، والوقت، والولوج إلى المنزل، ووضعية الشخص خلال الطريق.",
    },
    {
      q: "هل يمكن طلب رحلة من الفنيدق إلى طنجة؟",
      a: "يمكن طلب رحلة أطول من أي من الجماعات الثلاث. وهي غير مضمونة مسبقًا: الشركة تؤكّد إن كانت ممكنة، ولأي تاريخ وبأي شروط. ولا تُنشر أي تعريفة ولا أي مدة.",
    },
    {
      q: "ماذا نفعل في حالة طارئة بمرتيل أو المضيق أو الفنيدق؟",
      a: "في حالة الخطر المباشر على الحياة، اتصلوا بـ15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة) قبل أي اتصال آخر. TAMUDA INJAD شركة خاصة للنقل الصحي، متميزة عن الطوارئ العمومية.",
    },
  ],
};

const ambulancePriveeTetouanFr: BlogContent = {
  title: "Ambulance privée à Tétouan : comment demander un transport sanitaire",
  seoTitle: "Ambulance privée à Tétouan : comment demander un transport",
  description:
    "Ambulance privée à Tétouan : ce que recouvre le terme, quand appeler le 15 ou le 141, et les informations à préparer pour demander un transport sanitaire.",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-21",
  breadcrumb: "Ambulance privée à Tétouan",
  lead: [
    "Vous cherchez une ambulance privée à Tétouan pour sortir un proche de l’hôpital, préparer un transfert entre deux établissements ou assurer un rendez-vous médical. Le mot « privé » ne dit pas tout : il faut d’abord savoir à quel circuit on a affaire, puis préparer une demande claire.",
    "TAMUDA INJAD est une entreprise privée de transport sanitaire à Tétouan. Voici ce qu’elle annonce, ce qui relève des secours publics, et comment faire une demande sans perdre de temps.",
  ],
  blocks: [
    { type: "h2", text: "« Ambulance privée » à Tétouan : de quoi parle-t-on ?" },
    {
      type: "p",
      text: "Une ambulance privée est le véhicule d’une entreprise, distinct des services publics d’urgence. À Tétouan, TAMUDA INJAD se présente comme une entreprise de transport sanitaire : elle annonce cinq prestations — transport sanitaire, intervention 24h/24 – 7j/7, accompagnement médical, transfert hospitalier, urgences et secours — et un accueil téléphonique à toute heure, sept jours sur sept.",
    },
    {
      type: "p",
      text: "Le mot « privée » ne veut pas dire « hors organisation » : il indique que le trajet est organisé par une entreprise, selon les conditions confirmées à l’appel. Pour une urgence vitale, ce ne sont pas ces lignes qu’il faut composer en premier : voir plus bas.",
    },
    {
      type: "p",
      text: "L’entreprise publie trois numéros — +212 667 082 907, +212 539 962 323 et +212 539 965 656 —, une adresse, Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030, et l’e-mail tamuda.injad@gmail.com.",
    },

    img(galleryPhotos.ambulanceAgence, "fr"),
    { type: "h2", text: "Avant tout : ambulance privée, SAMU ou Protection civile ?" },
    {
      type: "p",
      text: "La première question à se poser n’est pas « quelle entreprise appeler ? » mais « à qui revient ce trajet ? ». En cas de danger immédiat pour la vie — malaise grave, difficulté à respirer, accident, douleur intense —, les numéros à composer en premier sont le 15 (Protection civile) et le 141 (SAMU). Ces services régulent l’urgence vitale.",
    },
    {
      type: "p",
      text: "L’ambulance privée intervient pour l’organisation : sortie d’hôpital, transfert entre deux établissements, transport vers un rendez-vous ou un centre de dialyse, trajet d’une personne qui ne peut plus prendre un taxi. Si vous hésitez entre les deux circuits, appelez d’abord le 15 ou le 141 ; l’article « Ambulance privée ou SAMU : qui appeler, quand ? » reprend le détail.",
    },
    {
      type: "related",
      items: [
        { to: "/services/urgences-secours", label: "Urgences et secours : le cadre d’intervention" },
        { to: "/blog/ambulance-privee-ou-samu", label: "Ambulance privée ou SAMU : qui appeler, quand ?" },
      ],
    },

    { type: "h2", text: "Dans quels cas demander une ambulance privée à Tétouan ?" },
    {
      type: "ul",
      items: [
        "Une sortie d’hôpital : le retour à domicile après une hospitalisation, quand la personne ne peut pas voyager assise dans une voiture ordinaire.",
        "Un transfert hospitalier : un déplacement entre deux établissements de santé, programmé par les équipes ou la famille.",
        "Un rendez-vous médical ou des séances régulières, comme la dialyse, quand les allers-retours ne peuvent pas se faire autrement.",
        "Le transport d’une personne âgée ou alitée, sans voiture adaptée à domicile.",
        "Un trajet avec un accompagnant, quand la présence d’un proche est nécessaire pendant le voyage.",
      ],
    },
    {
      type: "p",
      text: "Pour un départ de Martil, M’diq ou Fnideq, l’entreprise étudie la demande au cas par cas : aucune zone n’est garantie au-delà de Tétouan. Le mieux est de poser la question à l’appel.",
    },

    { type: "h2", text: "Ce que TAMUDA INJAD publie — et ce qu’elle ne publie pas" },
    {
      type: "p",
      text: "Le site de l’entreprise annonce une présence téléphonique 24h/24 et 7j/7, trois numéros, une adresse à Tétouan et cinq prestations. Il précise que la disponibilité d’un véhicule et le tarif sont confirmés par téléphone avant le départ.",
    },
    {
      type: "p",
      text: "Il ne publie ni tarif, ni délai d’intervention, ni liste d’équipements, ni certification, ni convention ou prise en charge. Ces informations ne sont pas affirmées tant qu’elles ne sont pas confirmées. En pratique, la question se pose directement à l’appel, pour le trajet précis que vous demandez.",
    },

    img(galleryPhotos.equipe, "fr"),
    { type: "h2", text: "Comment faire la demande, étape par étape" },
    {
      type: "p",
      text: "Le canal prévu pour une demande qui ne peut pas attendre est le téléphone. Le formulaire de contact du site prépare un e-mail vers l’entreprise : il n’enregistre rien sur le site, n’est pas relevé en temps réel et ne réserve aucun trajet.",
    },
    {
      type: "ol",
      items: [
        "Appelez l’un des trois numéros (+212 667 082 907, +212 539 962 323, +212 539 965 656). Si une ligne ne répond pas, essayez la suivante.",
        "Dites le point de départ exact : adresse, immeuble, numéro, étage, porte, et un repère si la rue est peu connue.",
        "Dites la destination : nom exact de l’établissement, entrée, service ou étage.",
        "Précisez la date et le créneau souhaités, en distinguant une heure fixe (rendez-vous) d’une plage approximative.",
        "Décrivez l’accès et la position de la personne : ascenseur ou escalier, largeur de porte, place devant l’immeuble ; assise, allongée, en fauteuil roulant.",
        "Donnez un numéro joignable pendant l’appel et le trajet, et le nom de la personne qui ouvrira ou recevra le véhicule.",
        "Écoutez la réponse et faites confirmer ce qui est retenu : heure, adresse, destination, conditions.",
      ],
    },
    {
      type: "p",
      text: "Aucun diagnostic, aucun résultat d’examen, aucun nom de traitement n’est nécessaire pour organiser le trajet. Ce qui compte, c’est la contrainte pratique du transport — comment la personne voyagera — et non ce qu’a dit le médecin.",
    },
    {
      type: "p",
      text: "Si vous appelez pour une sortie d’hôpital, demandez aussi à l’établissement par quelle entrée la sortie se fera : certains accès sont fermés à certaines heures. C’est une information de l’établissement, pas du site.",
    },

    { type: "h2", text: "Que demander avant de réserver ?" },
    { type: "p", text: "Quelques questions, à poser avant de raccrocher, évitent les malentendus :" },
    {
      type: "ul",
      items: [
        "L’heure et le lieu de prise en charge sont-ils confirmés pour ce trajet ?",
        "Le véhicule peut-il prendre la personne dans la position décrite (assise, allongée, fauteuil) ?",
        "Quel est le prix ou la condition indiquée pour ce trajet ? Le site n’en publie aucun : la réponse est donnée à l’appel.",
        "Le départ ou l’arrivée est-il dans une commune autre que Tétouan ? Si oui, la demande est étudiée au cas par cas.",
        "Que faire si l’heure d’un rendez-vous change ou si la sortie d’hôpital est avancée ?",
      ],
    },
    {
      type: "p",
      text: "Demandez aussi s’il y a une information à donner à l’entrée de l’établissement ou un document à préparer côté transport. Chaque établissement a sa propre procédure : l’entreprise vous dira ce qu’elle attend.",
    },

    { type: "h2", text: "Si quelque chose change, prévenez l’entreprise" },
    {
      type: "p",
      text: "La sortie est avancée, la personne est finalement prête, l’adresse de dépôt n’est plus la même : rappelez l’entreprise pour le dire. Une annulation non signalée mobilise un véhicule qui pourrait manquer ailleurs, et une heure non confirmée ne réserve rien.",
    },
    {
      type: "p",
      text: "Si un proche vient vous remplacer pour accueillir le véhicule, transmettez le nom et le numéro de la personne qui sera sur place.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire à Tétouan : la prestation" },
        { to: "/services/accompagnement-medical", label: "Accompagnement médical : ce qui est proposé" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
        { to: "/blog/transfert-hospitalier-tetouan", label: "Transfert hospitalier à Tétouan : organiser le transport d’un patient" },
        { to: "/blog/transport-patients-tetouan", label: "Transport de patients à Tétouan : informations pratiques et organisation" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "Une ambulance privée peut-elle venir la nuit à Tétouan ?",
      a: "L’entreprise annonce des numéros joignables 24h/24 et 7j/7, week-ends et jours fériés compris. En pratique, appelez l’un des trois numéros : la disponibilité pour ce trajet précis est dite au téléphone. Aucun délai n’est garanti sur le site.",
    },
    {
      q: "Quelle est la différence entre ambulance privée, SAMU et Protection civile ?",
      a: "Le 15 (Protection civile) et le 141 (SAMU) régulent l’urgence vitale. Une ambulance privée organise un transport : sortie d’hôpital, transfert entre établissements, rendez-vous. En cas de danger immédiat, appelez d’abord le 15 ou le 141.",
    },
    {
      q: "Une ambulance privée peut-elle transporter une personne alitée ou en fauteuil roulant ?",
      a: "Décrivez la situation à l’appel : la position pendant le trajet (assise, allongée, fauteuil) et l’accès au logement. L’entreprise dit ce qu’elle peut organiser pour ce trajet précis.",
    },
    {
      q: "Comment réserver un transport pour une sortie d’hôpital ?",
      a: "Appelez dès que l’heure de sortie est connue, même approximative, avec l’entrée de l’établissement et l’adresse de retour. La disponibilité est confirmée pour ce créneau-là.",
    },
    {
      q: "Le formulaire de contact réserve-t-il un trajet ?",
      a: "Non. Il prépare un e-mail vers tamuda.injad@gmail.com ; il n’est pas relevé en temps réel et ne réserve rien. Pour une demande urgente ou le jour même, appelez.",
    },
    {
      q: "Comment se passe une demande au départ de Martil, M’diq ou Fnideq ?",
      a: "Les demandes au départ ou à destination de ces communes sont étudiées au cas par cas, sans zone garantie. Posez la question à l’appel.",
    },
  ],
};

const ambulancePriveeTetouanAr: BlogContent = {
  title: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟",
  seoTitle: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟",
  description:
    "سيارة إسعاف خاصة بتطوان: ما يعنيه المصطلح، ومتى تتصلون بالرقم 15 أو 141، والمعلومات التي تُحضّرونها لطلب نقل صحي.",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-21",
  breadcrumb: "سيارة إسعاف خاصة بتطوان",
  lead: [
    "تبحثون عن سيارة إسعاف خاصة بتطوان لنقل قريب لكم من المستشفى، أو لتنظيم نقل بين مؤسستين، أو لموعد طبي. كلمة «خاصة» لا تكفي وحدها: من المفيد أولًا أن نعرف إلى أي مسار يتعلق الأمر، ثم نُحضّر طلبًا واضحًا.",
    "TAMUDA INJAD شركة خاصة للنقل الصحي بتطوان. هذا ما تعلنه الشركة، وما يخصّ خدمات الطوارئ العمومية، وكيف تُقدّمون الطلب دون تضييع الوقت.",
  ],
  blocks: [
    { type: "h2", text: "«سيارة إسعاف خاصة» بتطوان: ما المقصود؟" },
    {
      type: "p",
      text: "سيارة الإسعاف الخاصة هي مركبة تتبع شركة، تختلف عن خدمات الطوارئ العمومية. بتطوان، تُعرّف TAMUDA INJAD نفسها بأنها شركة للنقل الصحي: تعلن خمس خدمات — النقل الصحي، والتدخل 24 ساعة على 24 طوال 7 أيام في الأسبوع، والمرافقة الطبية، والنقل بين المؤسسات الاستشفائية، والحالات الطارئة والإنقاذ — واستقبالًا هاتفيًا في كل وقت، سبعة أيام في الأسبوع.",
    },
    {
      type: "p",
      text: "«خاصة» لا تعني «دون تنظيم»: تعني أن الرحلة تنظّمها شركة وفق الشروط التي تُؤكَّد في المكالمة. وفي حالة الخطر المباشر على الحياة، ليست هذه الأرقام أول ما يُطلب: انظروا أدناه.",
    },
    {
      type: "p",
      text: "تعلن الشركة ثلاثة أرقام — ‎+212 667 082 907 و‎+212 539 962 323 و‎+212 539 965 656 — وعنوانًا: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان 93030، وبريدًا إلكترونيًا: tamuda.injad@gmail.com.",
    },

    img(galleryPhotos.ambulanceAgence, "ar"),
    { type: "h2", text: "قبل كل شيء: سيارة إسعاف خاصة أم SAMU أم الوقاية المدنية؟" },
    {
      type: "p",
      text: "السؤال الأول ليس «أي شركة نتصل؟» بل «لمن تعود هذه الرحلة؟». في حالة الخطر المباشر على الحياة — إغماء خطير، صعوبة في التنفس، حادثة، ألم شديد — الرقمان اللذان يُطلبان أولًا هما 15 (الوقاية المدنية) و141 (المساعدة الطبية المستعجلة). هاتان الخدمتان تنظّمان الاستعجال على الحياة.",
    },
    {
      type: "p",
      text: "أما سيارة الإسعاف الخاصة فتدخل في التنظيم: الخروج من المستشفى، النقل بين مؤسستين، النقل إلى موعد طبي أو إلى مركز غسيل الكلى، أو رحلة شخص لم يعد قادرًا على أخذ سيارة أجرة. وإذا تردّدتم بين المسارين، اتصلوا أولًا بـ15 أو 141؛ ومقال «سيارة إسعاف خاصة أم SAMU: من تتصلون به؟» يفصّل الفرق.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/urgences-secours", label: "الطوارئ والإنقاذ: إطار التدخل" },
        { to: "/ar/blog/ambulance-privee-ou-samu", label: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟" },
      ],
    },

    { type: "h2", text: "متى تطلبون سيارة إسعاف خاصة بتطوان؟" },
    {
      type: "ul",
      items: [
        "خروج من المستشفى: العودة إلى المنزل بعد الإقامة، حين لا يستطيع الشخص السفر جالسًا في سيارة عادية.",
        "نقل بين مؤسستين استشفائيتين: انتقال مبرمج بين مؤسستين، تنظّمه الفرق أو الأسرة.",
        "موعد طبي أو جلسات منتظمة، مثل غسيل الكلى، حين لا يمكن تنظيم الذهاب والإياب بطريقة أخرى.",
        "نقل شخص مسنّ أو طريح الفراش، دون سيارة مهيأة في المنزل.",
        "رحلة بصحبة مرافق، حين يكون حضور قريب ضروريًا خلال الطريق.",
      ],
    },
    {
      type: "p",
      text: "أما الانطلاق من مرتيل أو المضيق أو الفنيدق، فكل طلب يُدرس حالة بحالة: لا توجد منطقة مضمونة خارج تطوان. الأفضل طرح السؤال في المكالمة.",
    },

    { type: "h2", text: "ما تعلنه TAMUDA INJAD وما لا تعلنه" },
    {
      type: "p",
      text: "يعلن الموقع استقبالًا هاتفيًا 24 ساعة على 24 و7 أيام في الأسبوع، وثلاثة أرقام، وعنوانًا بتطوان، وخمس خدمات. ويوضح أن توفر سيارة والتعريفة يُؤكَّدان هاتفيًا قبل الانطلاق.",
    },
    {
      type: "p",
      text: "ولا ينشر الموقع تعريفة، ولا مدة تدخل، ولا قائمة تجهيزات، ولا شهادة، ولا اتفاقية أو تغطية. هذه المعلومات لا تُعلن إلا بعد تأكيدها. وعمليًا، تُطرح هذه الأسئلة مباشرة في المكالمة، للرحلة التي تطلبونها بالتحديد.",
    },

    img(galleryPhotos.equipe, "ar"),
    { type: "h2", text: "كيف تُقدّمون الطلب، خطوة بخطوة" },
    {
      type: "p",
      text: "القناة المخصصة للطلب الذي لا يحتمل الانتظار هي الهاتف. استمارة الاتصال في الموقع تُعدّ بريدًا إلكترونيًا نحو الشركة: لا تسجّل شيئًا في الموقع، ولا تُقرأ في الوقت الحقيقي، ولا تحجز أي رحلة.",
    },
    {
      type: "ol",
      items: [
        "اتصلوا بأحد الأرقام الثلاثة (‎+212 667 082 907، ‎+212 539 962 323، ‎+212 539 965 656). وإذا لم يجب أحد على خط، جرّبوا التالي.",
        "قولوا نقطة الانطلاق بدقة: العنوان، العمارة، الرقم، الطابق، الباب، مع علامة إن كان الشارع قليل الشهرة.",
        "قولوا الوجهة: الاسم الدقيق للمؤسسة، المدخل، المصلحة أو الطابق.",
        "حدّدوا التاريخ والفترة المطلوبة، مع التمييز بين ساعة ثابتة (موعد) وفترة تقريبية.",
        "صفوا الولوج ووضعية الشخص: مصعد أم درج، عرض الباب، مكان أمام العمارة؛ جالس، مستلقٍ، على كرسي متحرك.",
        "أعطوا رقمًا يمكن الاتصال به أثناء المكالمة والطريق، واسم الشخص الذي سيفتح أو سيستقبل السيارة.",
        "استمعوا إلى الجواب واطلبوا تأكيد ما تقرّر: الساعة، العنوان، الوجهة، الشروط.",
      ],
    },
    {
      type: "p",
      text: "لا حاجة إلى تشخيص ولا إلى نتيجة فحص ولا إلى اسم دواء لتنظيم الرحلة. المهم هو القيد العملي للنقل — كيف سيسافر الشخص — لا ما قاله الطبيب.",
    },
    {
      type: "p",
      text: "إذا كان الاتصال من أجل الخروج من المستشفى، اسألوا المؤسسة أيضًا من أي مدخل سيتم الخروج: بعض المنافذ تُغلق في بعض الساعات. المعلومة تعطيها المؤسسة، لا الموقع.",
    },

    { type: "h2", text: "ماذا تسألون قبل الحجز؟" },
    { type: "p", text: "بضعة أسئلة تُطرحونها قبل إنهاء المكالمة تجنّب سوء الفهم:" },
    {
      type: "ul",
      items: [
        "هل الساعة ومكان الاستقبال مؤكدان لهذه الرحلة؟",
        "هل يمكن للسيارة استقبال الشخص في الوضعية الموصوفة (جالسًا، مستلقيًا، على كرسي متحرك)؟",
        "ما هو الثمن أو الشرط المعلن لهذه الرحلة؟ الموقع لا ينشر أي تعريفة: الجواب يُعطى في المكالمة.",
        "هل الانطلاق أو الوصول في جماعة أخرى غير تطوان؟ إذا كان الأمر كذلك، يُدرس الطلب حالة بحالة.",
        "ماذا نفعل إذا تغيّرت ساعة الموعد أو تقدّم الخروج من المستشفى؟",
      ],
    },
    {
      type: "p",
      text: "اسألوا أيضًا إن كانت هناك معلومة يجب تقديمها عند مدخل المؤسسة أو وثيقة يجب تحضيرها من جهة النقل. لكل مؤسسة إجراءاتها: الشركة ستقول لكم ما تنتظره.",
    },

    { type: "h2", text: "إذا تغيّر شيء، أبلغوا الشركة" },
    {
      type: "p",
      text: "تقدّم الخروج، أصبح الشخص جاهزًا، تغيّر عنوان الوصول: أعيدوا الاتصال بالشركة لإعلامها. الإلغاء الذي لا يُبلَّغ يشغل سيارة قد تنقص في مكان آخر، والساعة التي لا تُؤكَّد لا تحجز شيئًا.",
    },
    {
      type: "p",
      text: "وإذا جاء قريب آخر ليستقبل السيارة، أعطوا اسم الشخص ورقم الهاتف الذي سيكون في المكان.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي بتطوان: الخدمة" },
        { to: "/ar/services/accompagnement-medical", label: "المرافقة الطبية: ما هو مقترح" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
        { to: "/ar/blog/transfert-hospitalier-tetouan", label: "النقل بين المؤسسات الاستشفائية بتطوان: تنظيم نقل المريض" },
        { to: "/ar/blog/transport-patients-tetouan", label: "نقل المرضى في تطوان: معلومات عملية وتنظيم النقل" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },
  ],
  faqs: [
    {
      q: "هل تأتي سيارة إسعاف خاصة ليلًا إلى تطوان؟",
      a: "تعلن الشركة أرقامًا يمكن الاتصال بها 24 ساعة على 24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل. عمليًا، اتصلوا بأحد الأرقام الثلاثة: توفر السيارة لهذه الرحلة يُقال في الهاتف. ولا تُنشر أي مدة مضمونة.",
    },
    {
      q: "ما الفرق بين سيارة إسعاف خاصة وSAMU والوقاية المدنية؟",
      a: "15 (الوقاية المدنية) و141 (المساعدة الطبية المستعجلة) ينظّمان الاستعجال على الحياة. سيارة الإسعاف الخاصة تنظّم النقل: الخروج من المستشفى، النقل بين مؤسستين، المواعيد. وفي حالة الخطر المباشر اتصلوا أولًا بـ15 أو 141.",
    },
    {
      q: "هل يمكن نقل شخص طريح الفراش أو على كرسي متحرك؟",
      a: "صفوا الحالة في المكالمة: وضعية الشخص خلال الطريق (جالسًا أو مستلقيًا أو على كرسي متحرك) والولوج إلى المنزل. الشركة تقول ما يمكن تنظيمه لهذه الرحلة بالتحديد.",
    },
    {
      q: "كيف نحجز نقلًا للخروج من المستشفى؟",
      a: "اتصلوا بمجرد معرفة ساعة الخروج، حتى تقريبية، مع مدخل المؤسسة وعنوان العودة. التوفر يُؤكَّد لتلك الفترة.",
    },
    {
      q: "هل تحجز الاستمارة رحلة؟",
      a: "لا. تُعدّ بريدًا إلكترونيًا نحو tamuda.injad@gmail.com، ولا تُقرأ في الوقت الحقيقي ولا تحجز شيئًا. للطلب العاجل أو لنفس اليوم، اتصلوا هاتفيًا.",
    },
    {
      q: "كيف تُقدَّم الطلبات من مرتيل أو المضيق أو الفنيدق؟",
      a: "تُدرس الطلبات من هذه الجماعات أو إليها حالة بحالة، دون منطقة مضمونة. اطرحوا السؤال في المكالمة مع العنوان الدقيق.",
    },
  ],
};

const transportRendezVousMedicalFr: BlogContent = {
  title: "Transport sanitaire pour un rendez-vous médical à Tétouan : comment organiser le déplacement ?",
  seoTitle: "Transport sanitaire pour un rendez-vous médical à Tétouan",
  description:
    "Transport sanitaire pour un rendez-vous médical à Tétouan : préparer le trajet, les informations à donner à l’appel et la gestion des imprévus.",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-21",
  breadcrumb: "Transport sanitaire et rendez-vous médical à Tétouan",
  lead: [
    "Un rendez-vous médical à Tétouan — consultation, examen, contrôle ou séance régulière — se prépare aussi côté déplacement. Quand la personne ne peut plus prendre un taxi ou voyager assise dans une voiture ordinaire, il faut organiser le trajet à l’avance et donner à l’entreprise les informations qui comptent.",
    "Voici comment préparer la demande, ce qu’il faut dire au téléphone et comment gérer les imprévus d’un rendez-vous.",
  ],
  blocks: [
    { type: "h2", text: "Dans quels cas organiser un transport sanitaire pour un rendez-vous médical ?" },
    {
      type: "p",
      text: "Un transport sanitaire pour un rendez-vous s’organise quand le trajet ne peut pas se faire comme d’habitude : la personne se déplace difficilement, ne tient plus assise longtemps, utilise un fauteuil roulant, ou vit seule sans quelqu’un pour la conduire. Le trajet peut être un aller simple, un aller-retour, ou seulement le retour.",
    },
    {
      type: "p",
      text: "Les cas les plus fréquents : une consultation spécialisée, un examen programmé (radio, scanner, échographie, prises de sang), un contrôle de suivi, ou une séance régulière comme la dialyse. Il peut aussi s’agir du rendez-vous d’un proche âgé que vous ne pouvez pas accompagner.",
    },
    {
      type: "p",
      text: "TAMUDA INJAD annonce cinq prestations — transport sanitaire, intervention 24h/24 – 7j/7, accompagnement médical, transfert hospitalier, urgences et secours. Pour un rendez-vous, c’est le transport sanitaire qui correspond au besoin ; le reste dépend de la situation et se confirme à l’appel.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire à Tétouan : la prestation" },
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
      ],
    },

    { type: "h2", text: "Avant tout : urgence ou rendez-vous ?" },
    {
      type: "p",
      text: "Un rendez-vous se planifie ; une urgence ne s’organise pas. En cas de danger immédiat pour la vie — malaise grave, difficulté à respirer, accident, douleur intense —, composez d’abord le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },
    {
      type: "p",
      text: "Si l’état de la personne change avant le rendez-vous et que vous hésitez, appelez le 15 ou le 141 ; l’article « Ambulance privée ou SAMU : qui appeler, quand ? » détaille les deux circuits.",
    },
    {
      type: "related",
      items: [
        { to: "/services/urgences-secours", label: "Urgences et secours : le cadre d’intervention" },
        { to: "/blog/ambulance-privee-ou-samu", label: "Ambulance privée ou SAMU : qui appeler, quand ?" },
      ],
    },

    img(galleryPhotos.conducteur, "fr"),
    { type: "h2", text: "Comment préparer un déplacement vers un établissement de santé ?" },
    {
      type: "p",
      text: "Préparez d’abord le cadre du rendez-vous : le nom exact de l’établissement, son adresse, le service ou le bâtiment, le jour et l’heure. Beaucoup d’établissements ont plusieurs accès : demandez au secrétariat quelle entrée utiliser.",
    },
    {
      type: "p",
      text: "Préparez ensuite le trajet : adresse complète, étage, ascenseur ou escalier, place devant l’immeuble ; combien de temps la personne peut rester assise ; et si elle utilise une aide (canne, déambulateur, fauteuil roulant).",
    },
    {
      type: "p",
      text: "Enfin, pensez au retour : un rendez-vous finit rarement à l’heure prévue. S’il n’est pas réservé, gardez le numéro de l’entreprise pour rappeler dès la fin de la consultation.",
    },
    {
      type: "p",
      text: "Aucun diagnostic n’est demandé pour organiser le trajet : seule compte la contrainte pratique du transport.",
    },

    img(galleryPhotos.agenceAerienneMatin, "fr"),
    { type: "h2", text: "Quelles informations communiquer lors de la demande ?" },
    {
      type: "p",
      text: "Le téléphone est le canal prévu pour une demande qui ne peut pas attendre. Le formulaire de contact prépare un e-mail vers l’entreprise : il n’enregistre rien sur le site et ne réserve aucun trajet.",
    },
    {
      type: "ol",
      items: [
        "Appelez l’un des trois numéros (+212 667 082 907, +212 539 962 323, +212 539 965 656). Si une ligne ne répond pas, essayez la suivante.",
        "Dites qu’il s’agit d’un transport pour un rendez-vous médical, avec le jour et l’heure.",
        "Donnez l’adresse de départ exacte et l’adresse de destination : établissement, entrée, service.",
        "Précisez si vous demandez l’aller, le retour, ou les deux.",
        "Décrivez l’accès et la position de la personne : étage, ascenseur ou escalier, assise, allongée, fauteuil roulant.",
        "Donnez le nom et le numéro de la personne qui accompagnera ou accueillera le véhicule.",
        "Demandez ce qui est confirmé pour ce trajet : heure de prise en charge, lieu, conditions.",
      ],
    },
    {
      type: "p",
      text: "Pour le trajet, rien de médical n’est demandé : seules les contraintes pratiques (adresse, rendez-vous, entrée, accès, position) sont utiles à l’entreprise.",
    },

    { type: "h2", text: "Comment anticiper les contraintes liées au rendez-vous ?" },
    {
      type: "p",
      text: "Un rendez-vous comporte toujours une part d’incertitude : attente, examen qui se prolonge, sortie plus tardive que prévu. La question à poser à l’appel est simple : que se passe-t-il si l’horaire change ?",
    },
    {
      type: "ul",
      items: [
        "Un changement d’heure ou d’adresse se signale par téléphone dès qu’il est connu.",
        "Une heure non confirmée par l’entreprise ne réserve rien : la confirmation vaut pour le trajet et le créneau indiqués.",
        "Si le rendez-vous doit être déplacé, prévenez l’entreprise le plus tôt possible ; une annulation non signalée mobilise un véhicule qui pourrait manquer ailleurs.",
        "Pour un aller-retour, demandez comment le retour est organisé : pris au même appel, ou à rappeler le jour même en fin de consultation.",
      ],
    },
    {
      type: "p",
      text: "Le jour du rendez-vous, gardez le téléphone à portée de main : c’est par ce numéro que le véhicule ou la personne sur place se joignent.",
    },

    { type: "h2", text: "Transport sanitaire et accompagnement médical : comprendre la différence selon les prestations réellement proposées" },
    {
      type: "p",
      text: "Le site de TAMUDA INJAD présente « accompagnement médical » et « transport sanitaire » comme deux prestations distinctes, aux côtés de l’intervention 24h/24 – 7j/7, du transfert hospitalier et des urgences et secours. Le transport sanitaire concerne le déplacement d’une personne vers un établissement ou entre deux lieux ; le contenu exact de l’accompagnement médical n’est pas détaillé sur le site public.",
    },
    {
      type: "p",
      text: "Il est donc préférable de ne rien supposer : le site ne publie ni liste d’équipements, ni qualification du personnel, ni présence d’un soignant, ni convention avec les établissements. Tous les transports ne sont pas médicalisés, et la présence d’un accompagnateur n’est pas systématique : posez la question à l’appel.",
    },
    {
      type: "p",
      text: "Le site ne donne aucun tarif : le prix et les conditions sont confirmés par téléphone avant le départ. Pour une commune hors de Tétouan — Martil, M’diq, Fnideq —, la demande s’étudie au cas par cas, sans engagement de zone.",
    },

    { type: "h2", text: "Comment contacter TAMUDA INJAD à Tétouan ?" },
    {
      type: "p",
      text: "Pour joindre l’entreprise au sujet d’un rendez-vous médical, appelez le +212 667 082 907, le +212 539 962 323 ou le +212 539 965 656. L’adresse publiée est Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030 ; l’e-mail tamuda.injad@gmail.com peut servir pour une question qui peut attendre.",
    },
    {
      type: "p",
      text: "Les trois numéros sont annoncés joignables 24h/24 et 7j/7, week-ends et jours fériés compris : en dehors des horaires d’un secrétariat, le téléphone reste le canal prévu.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire à Tétouan : la prestation" },
        { to: "/services/accompagnement-medical", label: "Accompagnement médical : ce qui est proposé" },
        { to: "/blog/transfert-hospitalier-tetouan", label: "Transfert hospitalier à Tétouan : organiser le transport d’un patient" },
        { to: "/blog/transport-patients-tetouan", label: "Transport de patients à Tétouan : informations pratiques et organisation" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },

    { type: "h2", text: "En résumé : un rendez-vous se prépare aussi côté trajet" },
    {
      type: "p",
      text: "Un rendez-vous médical à Tétouan se prépare avec quelques informations : l’adresse exacte de l’établissement et son entrée, la date et l’heure, la position de la personne pendant le trajet et un numéro joignable. Appelez l’un des trois numéros ou écrivez à tamuda.injad@gmail.com.",
    },
  ],
  faqs: [
    {
      q: "Peut-on demander un transport sanitaire pour une simple consultation ?",
      a: "Oui, quand le déplacement est difficile : demandez un transport sanitaire pour l’aller et, si besoin, le retour. La disponibilité et les conditions sont confirmées à l’appel, pour le trajet précis.",
    },
    {
      q: "Comment organiser le retour après un rendez-vous médical ?",
      a: "Précisez à l’appel si vous voulez un aller simple, un aller-retour ou seulement le retour. Un rendez-vous finit rarement à l’heure prévue : demandez si le retour se prend au même appel ou s’il faut rappeler en fin de consultation.",
    },
    {
      q: "Que faire si le rendez-vous se prolonge ou change d’heure ?",
      a: "Prévenez l’entreprise par téléphone dès que le changement est connu. Une heure non confirmée ne réserve rien : la confirmation vaut pour le trajet et le créneau indiqués.",
    },
    {
      q: "Faut-il transmettre une ordonnance ou un dossier médical à l’entreprise de transport ?",
      a: "Non. Le dossier médical et les documents d’examen restent avec l’établissement. Pour le trajet, seules comptent les informations pratiques : lieux, heure, accès et position de la personne.",
    },
    {
      q: "Quelle différence entre transport sanitaire et accompagnement médical ?",
      a: "Ce sont deux prestations distinctes annoncées par l’entreprise. Le contenu exact de l’accompagnement médical n’est pas détaillé sur le site : demandez-le à l’appel.",
    },
    {
      q: "Comment préparer un transport pour des séances régulières, comme la dialyse ?",
      a: "Indiquez le rythme des séances et le créneau annoncé par l’établissement, puis demandez pour chaque trajet ce qui est confirmé. Le site ne publie ni tarif ni délai : les conditions sont dites à l’appel.",
    },
  ],
};

const transportRendezVousMedicalAr: BlogContent = {
  title: "النقل الصحي لحضور موعد طبي في تطوان: كيف تنظمون التنقل؟",
  seoTitle: "النقل الصحي لحضور موعد طبي في تطوان: كيف تنظمون التنقل؟",
  description:
    "النقل الصحي لحضور موعد طبي في تطوان: كيف تحضّرون الرحلة، وما المعلومات التي تعطونها في المكالمة، وكيف تتعاملون مع تغيّر الموعد.",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-21",
  breadcrumb: "النقل الصحي لحضور موعد طبي في تطوان",
  lead: [
    "الموعد الطبي في تطوان لا يحتاج فقط إلى تحضير الملف: الرحلة نفسها قد تحتاج تنظيمًا مسبقًا، خاصة حين لا يعود الشخص قادرًا على أخذ سيارة أجرة أو الجلوس في سيارة عادية. من المفيد إذن تحضير المعلومات التي تجعل الطلب واضحًا من أول مكالمة.",
    "TAMUDA INJAD شركة خاصة للنقل الصحي بتطوان. وهذا الدليل يشرح متى يُطلب النقل الصحي لموعد طبي، وما يُقال في الهاتف، وكيف يُتعامل مع تأخّر الموعد أو تغيّر ساعته.",
  ],
  blocks: [
    { type: "h2", text: "متى تنظّمون نقلًا صحيًا لحضور موعد طبي؟" },
    {
      type: "p",
      text: "يلزم النقل الصحي حين يصبح التنقل إلى المؤسسة الصحية صعبًا: شخص يتعب في المشي، أو لا يتحمّل الجلوس طويلًا، أو يستعمل كرسيًا متحركًا، أو يقيم وحده دون من يستطيع إيصاله. وقد يكون الطلب ذهابًا فقط، أو ذهابًا وإيابًا، أو إيابًا فقط.",
    },
    {
      type: "p",
      text: "من الحالات الشائعة: استشارة عند مختص، أو فحص مبرمج (أشعة، تصوير بالصدى، تحليلات)، أو موعد تتبّع، أو حصة منتظمة مثل غسيل الكلى. وكذلك موعد لقريب مسنّ لا تستطيعون مرافقته ذلك اليوم.",
    },
    {
      type: "p",
      text: "تعلن TAMUDA INJAD خمس خدمات: النقل الصحي، والتدخل 24 ساعة على 24 و7 أيام في الأسبوع، والمرافقة الطبية، والنقل بين المؤسسات الاستشفائية، والحالات الطارئة والإنقاذ. والموعد الطبي يخصّ أساسًا خدمة النقل الصحي؛ وما عدا ذلك يُؤكَّد في المكالمة حسب الحالة.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي بتطوان: الخدمة" },
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
      ],
    },

    { type: "h2", text: "قبل كل شيء: موعد أم حالة مستعجلة؟" },
    {
      type: "p",
      text: "الموعد الطبي يُبرمَج، أما الحالة المستعجلة فلا تُنظَّم. في حالة الخطر المباشر على الحياة — إغماء خطير، صعوبة في التنفس، حادثة، ألم شديد — الرقمان الأولان هما 15 (الوقاية المدنية) و141 (المساعدة الطبية المستعجلة). TAMUDA INJAD شركة خاصة للنقل الصحي، وليست خدمة عمومية للطوارئ.",
    },
    {
      type: "p",
      text: "وإذا تغيّرت حالة الشخص قبل الموعد وتردّدتم، اتصلوا أولًا بـ15 أو 141؛ ومقال «سيارة إسعاف خاصة أم SAMU: من تتصلون به؟» يوضح الفرق بين المسارين.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/urgences-secours", label: "الطوارئ والإنقاذ: إطار التدخل" },
        { to: "/ar/blog/ambulance-privee-ou-samu", label: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟" },
      ],
    },

    img(galleryPhotos.conducteur, "ar"),
    { type: "h2", text: "كيف تحضّرون الرحلة إلى مؤسسة صحية؟" },
    {
      type: "p",
      text: "ابدأوا بإطار الموعد: الاسم الدقيق للمؤسسة وعنوانها والمدخل الذي يُستعمل، والمصلحة أو الطابق، واليوم والساعة. لكثير من المؤسسات أكثر من مدخل؛ اسألوا مكتب الاستقبال من أي مدخل تُستقبل حالات المصلحة المعنية.",
    },
    {
      type: "p",
      text: "ثم حضّروا الرحلة: من أين ينطلق الشخص (العنوان الكامل، الطابق، مصعد أم درج، مكان أمام العمارة)، وكم يستطيع الجلوس، وهل يستعمل عكّازًا أو مشّاية أو كرسيًا متحركًا.",
    },
    {
      type: "p",
      text: "ولا تنسوا الإياب: قليلًا ما ينتهي الموعد في الساعة المحددة. إن لم يكن الإياب محجوزًا مسبقًا، احفظوا رقم الشركة لتتصلوا بمجرد انتهاء الاستشارة.",
    },
    {
      type: "ul",
      items: [
        "اسم المؤسسة وعنوانها والمدخل والمصلحة؛",
        "يوم الموعد وساعته، والمدة التقريبية التي أُعلنت لكم؛",
        "عنوان الانطلاق وكيفية الولوج إلى المنزل؛",
        "وضعية الشخص خلال الطريق (جالسًا، مستلقيًا، على كرسي متحرك)؛",
        "رقم هاتف يمكن الاتصال به يوم الموعد؛",
        "الوثائق التي يطلبها الاستقبال، تُحضَّر من الليلة السابقة.",
      ],
    },
    {
      type: "p",
      text: "لا يُطلب أي تشخيص لتنظيم الرحلة: المهم هو القيد العملي للنقل، لا مضمون الموعد الطبي.",
    },

    img(galleryPhotos.agenceAerienneMatin, "ar"),
    { type: "h2", text: "ما المعلومات التي تعطونها عند تقديم الطلب؟" },
    {
      type: "p",
      text: "الهاتف هو القناة المخصصة للطلب الذي لا يحتمل الانتظار. استمارة الاتصال في الموقع تُعدّ بريدًا إلكترونيًا نحو الشركة: لا تسجّل شيئًا في الموقع، ولا تُقرأ في الوقت الحقيقي، ولا تحجز أي رحلة.",
    },
    {
      type: "ol",
      items: [
        "اتصلوا بأحد الأرقام الثلاثة (‎+212 667 082 907، ‎+212 539 962 323، ‎+212 539 965 656). وإذا لم يجب أحد على خط، جرّبوا التالي.",
        "قولوا إن الأمر يتعلق بنقل إلى موعد طبي، مع اليوم والساعة.",
        "أعطوا عنوان الانطلاق بدقة وعنوان الوصول: المؤسسة، المدخل، المصلحة.",
        "حدّدوا هل تطلبون الذهاب فقط، أو الإياب فقط، أو الاثنين.",
        "صفوا الولوج ووضعية الشخص: الطابق، مصعد أم درج، جالس أم مستلقٍ أم على كرسي متحرك.",
        "أعطوا اسم الشخص الذي سيرافق أو سيستقبل السيارة ورقم هاتفه.",
        "اسألوا عمّا تأكّد لهذه الرحلة: ساعة الاستقبال، المكان، الشروط.",
      ],
    },
    {
      type: "p",
      text: "لا ترسلوا تشخيصًا ولا نتيجة فحص ولا دواء: هذه المعلومات لا تفيد في تنظيم النقل، ولا حاجة إلى ذكرها في الهاتف أو الاستمارة.",
    },

    { type: "h2", text: "كيف تتعاملون مع التغيّرات المرتبطة بالموعد؟" },
    {
      type: "p",
      text: "في كل موعد جزء من عدم اليقين: انتظار، فحص قد يطول، خروج متأخر عن المتوقع. والسؤال البسيط الذي يُطرح في المكالمة هو: ماذا يحدث إذا تغيّر الوقت؟",
    },
    {
      type: "ul",
      items: [
        "أي تغيير في الساعة أو العنوان يُبلَّغ هاتفيًا بمجرد معرفته.",
        "الساعة التي لم تؤكّدها الشركة لا تحجز شيئًا: التأكيد يخصّ الرحلة والفترة المذكورتين.",
        "إذا تقرّر تأجيل الموعد، أبلغوا الشركة في أقرب وقت؛ فالإلغاء غير المُبلَّغ يشغل سيارة قد تنقص في مكان آخر.",
        "في حالة الذهاب والإياب، اسألوا كيف يُنظَّم الإياب: في نفس المكالمة، أم بمكالمة يوم الموعد عند نهاية الاستشارة.",
      ],
    },
    {
      type: "p",
      text: "يوم الموعد، أبقوا الهاتف قريبًا منكم طوال مدة الاستشارة: فهو الرقم الذي ستتصل به السيارة أو الشخص الموجود في المكان.",
    },

    { type: "h2", text: "النقل الصحي والمرافقة الطبية: ما الفرق بحسب الخدمات المعلنة؟" },
    {
      type: "p",
      text: "يعرض موقع TAMUDA INJAD «المرافقة الطبية» و«النقل الصحي» كخدمتين مختلفتين، إلى جانب التدخل 24 ساعة على 24 و7 أيام في الأسبوع، والنقل بين المؤسسات الاستشفائية، والحالات الطارئة والإنقاذ. النقل الصحي يعني نقل شخص إلى مؤسسة أو من مكان إلى آخر؛ أما المرافقة الطبية فخدمة أخرى لا يفصّل الموقع مضمونها الدقيق.",
    },
    {
      type: "p",
      text: "لذلك لا يُفترض شيء: الموقع لا ينشر قائمة تجهيزات، ولا مؤهلات الفريق، ولا وجود طاقم تمريضي، ولا اتفاقيات مع المؤسسات. ليست كل الرحلات مجهّزة تجهيزًا طبيًا، ولا يُعتبر المرافق متوفرًا دائمًا: اطرحوا السؤال في المكالمة، لحالة الشخص بالتحديد.",
    },
    {
      type: "p",
      text: "وبالمثل لا تُنشر أي تعريفة: يُعطى الثمن أو الشروط هاتفيًا قبل الانطلاق، للرحلة المطلوبة. أما الطلبات من مرتيل أو المضيق أو الفنيدق أو إليها فتُدرس حالة بحالة، دون منطقة مضمونة.",
    },

    { type: "h2", text: "كيف تتصلون بـ TAMUDA INJAD في تطوان؟" },
    {
      type: "p",
      text: "TAMUDA INJAD شركة خاصة للنقل الصحي مقرّها بتطوان. تنشر ثلاثة أرقام: ‎+212 667 082 907، ‎+212 539 962 323، ‎+212 539 965 656. والعنوان: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان 93030، والبريد الإلكتروني: tamuda.injad@gmail.com.",
    },
    {
      type: "p",
      text: "وتعلن الشركة استقبالًا هاتفيًا 24 ساعة على 24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل. وخارج أوقات عمل كتابة الإدارة، يبقى الهاتف هو القناة المخصصة.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي بتطوان: الخدمة" },
        { to: "/ar/services/accompagnement-medical", label: "المرافقة الطبية: ما هو مقترح" },
        { to: "/ar/blog/transfert-hospitalier-tetouan", label: "النقل بين المؤسسات الاستشفائية بتطوان: تنظيم نقل المريض" },
        { to: "/ar/blog/transport-patients-tetouan", label: "نقل المرضى في تطوان: معلومات عملية وتنظيم النقل" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },

    { type: "h2", text: "خلاصة: الموعد الناجح يُحضَّر أيضًا من جهة الطريق" },
    {
      type: "p",
      text: "موعد طبي في تطوان يحتاج تحضيرًا مسبقًا بسيطًا: العنوان الدقيق للمؤسسة ومدخلها، والتاريخ والساعة، ووضعية الشخص خلال الطريق، ورقم هاتف يمكن الاتصال به يوم الموعد. لأي استفسار عن تنقّل، اتصلوا بأحد الأرقام الثلاثة أو اكتبوا إلى tamuda.injad@gmail.com.",
    },
  ],
  faqs: [
    {
      q: "هل يمكن طلب نقل صحي لموعد استشارة عادي؟",
      a: "نعم، إذا كان التنقل صعبًا يمكن طلب النقل الصحي للذهاب إلى الموعد، وللإياب إن لزم. التوفر والشروط يُؤكَّدان في المكالمة للرحلة المحددة.",
    },
    {
      q: "كيف تنظّمون الإياب بعد انتهاء الموعد الطبي؟",
      a: "وضّحوا في المكالمة ما إذا كنتم تطلبون الذهاب فقط أو الذهاب والإياب أو الإياب فقط. قليلًا ما ينتهي الموعد في الساعة المحددة: اسألوا هل يُحجز الإياب في نفس المكالمة أم يُتصل بالشركة عند انتهاء الاستشارة.",
    },
    {
      q: "ماذا تفعلون إذا امتد الموعد أو تغيّرت ساعته؟",
      a: "أبلغوا الشركة هاتفيًا بمجرد معرفة التغيير. الساعة التي لم تؤكّدها الشركة لا تحجز شيئًا: التأكيد يخصّ الرحلة والفترة المذكورتين.",
    },
    {
      q: "هل يجب إرسال وصفة طبية أو ملف طبي إلى شركة النقل؟",
      a: "لا. الملف الطبي ووثائق الفحص تبقى لدى المؤسسة. لتنظيم الرحلة تهمّ المعلومات العملية فقط: الأماكن، الساعة، الولوج ووضعية الشخص.",
    },
    {
      q: "ما الفرق بين النقل الصحي والمرافقة الطبية؟",
      a: "خدمتان مختلفتان تعلنهما الشركة. مضمون المرافقة الطبية غير مفصّل في الموقع: اسألوا عنه في المكالمة.",
    },
    {
      q: "كيف تحضّرون نقلًا لحصص منتظمة مثل غسيل الكلى؟",
      a: "اذكروا إيقاع الحصص والفترة التي حدّدتها المؤسسة، ثم اسألوا لكل رحلة عمّا تم تأكيده. الموقع لا ينشر تعريفة ولا مدة: الشروط تُقال في المكالمة.",
    },
  ],
};

const transfertHospitalierFr: BlogContent = {
  title: "Transfert hospitalier à Tétouan : comment organiser le transport d’un patient ?",
  seoTitle: "Transfert hospitalier à Tétouan : organiser le transport",
  description:
    "Transfert hospitalier à Tétouan : préparer les deux établissements, les informations à donner à l’appel et ce qui reste du ressort des soignants.",
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-21",
  breadcrumb: "Transfert hospitalier à Tétouan",
  lead: [
    "Un transfert hospitalier déplace une personne d’un établissement de santé vers un autre, ou d’un établissement vers une adresse convenue, souvent le domicile. À Tétouan, ce trajet se prépare à deux bouts : celui qui libère le patient et celui qui l’accueille.",
    "Voici comment organiser la demande auprès de TAMUDA INJAD, les informations à réunir et les points qui ne dépendent pas de l’entreprise.",
  ],
  blocks: [
    { type: "h2", text: "Qu’appelle-t-on transfert hospitalier ?" },
    {
      type: "p",
      text: "Le transfert hospitalier est le déplacement d’une personne entre deux établissements de santé, ou entre un établissement et une adresse. Il peut s’agir d’un changement entre deux hôpitaux ou cliniques, d’un retour vers le domicile lorsqu’une ambulance est demandée, ou d’un trajet vers un établissement qui reçoit la personne.",
    },
    {
      type: "p",
      text: "Il se distingue d’un simple rendez-vous : le départ n’est pas seulement une adresse, mais un service qui libère un patient, avec une heure de sortie parfois approximative. L’arrivée est elle aussi un lieu précis, avec un interlocuteur qui attend. Pour un rendez-vous classique, l’article consacré au transport pour rendez-vous médical détaille l’organisation côté patient.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transfert-hospitalier", label: "Transfert hospitalier à Tétouan : la prestation" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
      ],
    },

    { type: "h2", text: "Ce que TAMUDA INJAD annonce — et ce qu’elle ne décide pas" },
    {
      type: "p",
      text: "TAMUDA INJAD annonce cinq prestations : transport sanitaire, intervention 24h/24 – 7j/7, accompagnement médical, transfert hospitalier, urgences et secours. Le transfert hospitalier est l’une de ces prestations. L’entreprise organise le trajet demandé après avoir confirmé qu’il peut être assuré.",
    },
    {
      type: "p",
      text: "En revanche, la décision de transférer ou de faire sortir une personne, le mode de transport indiqué par l’équipe soignante et les documents qu’elle remet ne relèvent pas de l’entreprise de transport. Le site ne publie pas de liste d’équipements, de qualification du personnel, de présence d’un soignant ni de convention avec les établissements : tous les transports ne sont pas médicalisés, et ces points se demandent à l’appel selon la situation.",
    },
    {
      type: "p",
      text: "En cas d’aggravation brutale avant le départ, ce sont les secours publics qui priment : 15 (Protection civile) ou 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },

    { type: "h2", text: "Préparer le transfert : les deux bouts à coordonner" },
    {
      type: "p",
      text: "Un transfert se prépare auprès de l’établissement de départ et de celui d’arrivée. Demandez à l’établissement qui libère la personne : le nom exact du service, l’heure de sortie annoncée, même approximative, et le nom d’un interlocuteur. Demandez à l’établissement d’arrivée : le service, l’entrée à utiliser et la personne qui accueillera le patient.",
    },
    {
      type: "p",
      text: "Si ces informations ne sont pas encore connues au moment de l’appel, dites-le : mieux vaut une demande claire avec une heure approximative qu’un dossier incomplet. Une personne joignable au départ et une autre à l’arrivée simplifient le passage des équipes.",
    },

    { type: "h2", text: "Les informations à réunir avant l’appel" },
    {
      type: "ul",
      items: [
        "nom et adresse de l’établissement de départ, service si connu ;",
        "heure de sortie ou créneau annoncé par l’établissement ;",
        "nom et adresse de l’établissement d’arrivée, entrée et service ;",
        "position de la personne pendant le trajet : assise ou allongée ;",
        "accès à l’arrivée : étage, ascenseur, escalier, code, place devant l’immeuble ;",
        "deux numéros joignables : une personne au départ, une à l’arrivée ;",
        "si un accompagnement est souhaité, pour le demander à l’appel.",
      ],
    },
    {
      type: "p",
      text: "Aucun diagnostic, résultat d’examen ou traitement n’a besoin d’être communiqué pour un transfert : les lieux, l’heure, l’accès et la position de la personne suffisent à l’organisation.",
    },

    img(galleryPhotos.brancard, "fr"),
    { type: "h2", text: "Le jour du transfert : ce qui peut changer" },
    {
      type: "p",
      text: "Une sortie d’établissement comporte une part d’imprévu : attente dans le service, transport interne, formalités de sortie, horaire décalé. TAMUDA INJAD ne publie aucun délai d’intervention ni aucun tarif : la possibilité du trajet et les conditions sont confirmées par téléphone avant le départ.",
    },
    {
      type: "p",
      text: "Si l’heure de sortie change, prévenez l’entreprise dès que possible. Gardez le téléphone à portée de main pendant les formalités. Une heure non confirmée ne réserve pas de véhicule : la confirmation vaut pour le trajet et le créneau indiqués.",
    },

    img(galleryPhotos.agenceAerienne, "fr"),
    { type: "h2", text: "Transfert hospitalier, sortie d’hôpital, examen : ne pas confondre" },
    {
      type: "p",
      text: "Un transfert entre deux établissements n’est pas une sortie d’hôpital vers le domicile, ni un aller-retour pour un examen. Les informations à préparer se ressemblent, mais le départ et l’arrivée changent. Pour un retour au domicile, consultez l’article sur la sortie d’hôpital ; pour un rendez-vous, l’article sur le transport pour rendez-vous médical.",
    },
    {
      type: "related",
      items: [
        { to: "/blog/sortie-hopital-tetouan", label: "Sortie d’hôpital à Tétouan : préparer le transport du retour" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
      ],
    },

    { type: "h2", text: "Comment contacter TAMUDA INJAD à Tétouan ?" },
    {
      type: "p",
      text: "Pour un transfert entre deux établissements, TAMUDA INJAD publie trois numéros — 066 708 2907, 0539 96 23 23 et 0539 96 56 56 —, l’adresse Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030, et l’e-mail tamuda.injad@gmail.com. La présence téléphonique est annoncée 24h/24 et 7j/7, week-ends et jours fériés inclus. Le formulaire de contact prépare un e-mail ; il ne réserve aucun trajet.",
    },
    {
      type: "p",
      text: "Pour un transfert entre deux établissements, appelez avec les deux adresses et le créneau annoncé. Pour une demande au départ ou à destination de Martil, M’diq ou Fnideq, la réponse est donnée au cas par cas, sans zone garantie.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transfert-hospitalier", label: "Transfert hospitalier à Tétouan : la prestation" },
        { to: "/services/transport-sanitaire", label: "Transport sanitaire à Tétouan : la prestation" },
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
        { to: "/blog/transport-patients-tetouan", label: "Transport de patients à Tétouan : informations pratiques et organisation" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },

    { type: "h2", text: "En résumé" },
    {
      type: "p",
      text: "Un transfert hospitalier réussi se prépare à deux bouts : un service qui libère la personne et un lieu qui l’accueille. Avec le nom des établissements, une heure approximative, l’accès et un numéro joignable à chaque extrémité, l’appel est court et la réponse claire. En cas de changement, prévenez l’entreprise ; en cas d’aggravation, appelez le 15 ou le 141.",
    },
  ],
  faqs: [
    {
      q: "Qui décide d’un transfert entre deux établissements de santé ?",
      a: "L’équipe soignante et les établissements concernés décident du transfert et du mode de transport. TAMUDA INJAD organise le trajet demandé, après confirmation.",
    },
    {
      q: "Comment coordonner l’heure de sortie entre l’établissement de départ et l’arrivée ?",
      a: "Demandez au service qui libère la personne une heure de sortie, même approximative, et un interlocuteur ; à l’établissement d’arrivée, le service, l’entrée et la personne qui accueille. Communiquez ces deux points à l’entreprise lors de l’appel.",
    },
    {
      q: "Que faut-il préparer pour l’arrivée dans le second établissement ?",
      a: "Le nom exact de l’établissement, l’entrée à utiliser, le service ou l’étage et un numéro joignable sur place. L’accès au bâtiment et la position du patient pendant le trajet (assis ou allongé) complètent la demande.",
    },
    {
      q: "Faut-il transmettre le dossier médical à l’entreprise de transport ?",
      a: "Non. Donnez seulement les informations pratiques : lieux, heure, accès, position. Les documents médicaux relèvent des établissements et des soignants.",
    },
    {
      q: "Peut-on demander un accompagnement médical pour un transfert ?",
      a: "C’est l’une des cinq prestations annoncées par TAMUDA INJAD. Le contenu exact n’est pas détaillé sur le site : demandez-le à l’appel, pour le transfert précis à organiser.",
    },
    {
      q: "Que faire si l’état de la personne s’aggrave avant le transfert ?",
      a: "Appelez d’abord le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },
  ],
};

const transfertHospitalierAr: BlogContent = {
  title: "النقل بين المؤسسات الاستشفائية بتطوان: كيف يتم تنظيم نقل المريض؟",
  seoTitle: "النقل بين المؤسسات الاستشفائية بتطوان: تنظيم نقل المريض",
  description:
    "النقل بين المؤسسات الاستشفائية بتطوان: تحضير الطرفين، المعلومات التي تُعطى في المكالمة، وما يبقى من اختصاص الفريق الطبي.",
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-21",
  breadcrumb: "النقل بين المؤسسات الاستشفائية بتطوان",
  lead: [
    "النقل بين المؤسسات الاستشفائية يعني نقل شخص من مؤسسة صحية إلى أخرى، أو من مؤسسة إلى عنوان متفق عليه، غالبًا المنزل. في تطوان، تُحضَّر هذه الرحلة من طرفين: الجهة التي تُخرج المريض والجهة التي تستقبله.",
    "هذا الدليل يشرح كيف تنظّم الطلب لدى TAMUDA INJAD، وما المعلومات التي تُجمع قبل المكالمة، وما لا يتوقف على شركة النقل.",
  ],
  blocks: [
    { type: "h2", text: "ما المقصود بالنقل بين المؤسسات الاستشفائية؟" },
    {
      type: "p",
      text: "هو انتقال شخص بين مؤسستين صحيتين، أو بين مؤسسة وعنوان محدد. قد يتعلق الأمر بتغيير بين مستشفى وعيادة، أو بعودة إلى المنزل عندما تُطلب سيارة إسعاف، أو بالذهاب إلى مؤسسة تستقبل المريض.",
    },
    {
      type: "p",
      text: "ويختلف عن الموعد الطبي العادي: الانطلاق ليس عنوانًا فقط، بل مصلحة تُخرج مريضًا في وقت قد يكون تقريبيًا. والوصول كذلك مكان محدد فيه شخص يستقبل. ولموعد عادي، يمكن الرجوع إلى المقال المخصص للنقل الصحي لحضور موعد طبي.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transfert-hospitalier", label: "النقل بين المؤسسات الاستشفائية بتطوان: الخدمة" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
      ],
    },

    { type: "h2", text: "ما تعلنه TAMUDA INJAD وما لا تقرره" },
    {
      type: "p",
      text: "تعلن TAMUDA INJAD خمس خدمات: النقل الصحي، التدخل 24 ساعة/24 و7 أيام في الأسبوع، المرافقة الطبية، النقل بين المؤسسات الاستشفائية، الحالات الطارئة والإنقاذ. النقل بين المؤسسات إحدى هذه الخدمات، وتنظّم الشركة الرحلة المطلوبة بعد تأكيد إمكانيتها.",
    },
    {
      type: "p",
      text: "أما قرار النقل أو خروج المريض، وطريقة النقل التي يحددها الفريق المعالج، والوثائق التي يسلّمها فهي ليست من اختصاص شركة النقل. الموقع لا ينشر قائمة تجهيزات ولا مؤهلات الفريق ولا وجود طاقم تمريضي ولا اتفاقيات مع المؤسسات: ليست كل الرحلات مجهّزة طبيًا، وهذه النقاط تُطرَح في المكالمة حسب الحالة.",
    },
    {
      type: "p",
      text: "وفي حال تدهور مفاجئ قبل الانطلاق، تُقدَّم خدمات الإنقاذ العمومية: 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة). TAMUDA INJAD شركة خاصة للنقل الصحي وليست خدمة عمومية للطوارئ.",
    },

    { type: "h2", text: "تحضير النقل: تنسيق الطرفين" },
    {
      type: "p",
      text: "يُحضَّر النقل مع مؤسسة الانطلاق ومؤسسة الوصول. اسألوا المؤسسة التي تُخرج المريض عن: اسم المصلحة بدقة، وساعة الخروج المعلنة ولو تقريبية، واسم شخص يمكن التواصل معه. واسألوا مؤسسة الوصول عن: المصلحة، والمدخل الذي يُستعمل، والشخص الذي سيستقبل المريض.",
    },
    {
      type: "p",
      text: "إذا لم تكن هذه المعلومات متوفرة وقت المكالمة، قولوا ذلك: طلب واضح بوقت تقريبي أفضل من ملف ناقص. ووجود شخص يمكن الاتصال به عند الانطلاق وآخر عند الوصول يسهّل عمل الفريق.",
    },

    { type: "h2", text: "المعلومات التي تُجمع قبل المكالمة" },
    {
      type: "ul",
      items: [
        "اسم وعنوان مؤسسة الانطلاق، والمصلحة إن عُرفت؛",
        "ساعة الخروج أو الفترة التي أعلنتها المؤسسة؛",
        "اسم وعنوان مؤسسة الوصول، والمدخل والمصلحة؛",
        "وضعية الشخص خلال الطريق: جالس أم مستلقٍ؛",
        "الولوج عند الوصول: الطابق، مصعد، درج، رمز، مكان أمام العمارة؛",
        "رقمان للتواصل: شخص عند الانطلاق وآخر عند الوصول؛",
        "إن كانت المرافقة مطلوبة، تُطلب في المكالمة.",
      ],
    },
    {
      type: "p",
      text: "لا ترسلوا تشخيصًا ولا نتيجة فحص ولا دواء: هذه المعلومات لا تفيد في تنظيم الرحلة ولا حاجة إلى ذكرها في الهاتف أو الاستمارة.",
    },

    img(galleryPhotos.brancard, "ar"),
    { type: "h2", text: "يوم النقل: ما قد يتغير" },
    {
      type: "p",
      text: "في خروج المريض جزء من عدم اليقين: انتظار في المصلحة، نقل داخلي، إجراءات خروج، وقت يتأخر. لا تنشر TAMUDA INJAD أي مدة للتدخل ولا أي تعريفة: إمكانية الرحلة والشروط تُؤكَّدان هاتفيًا قبل الانطلاق.",
    },
    {
      type: "p",
      text: "إذا تغير وقت الخروج، أبلغوا الشركة في أقرب وقت. أبقوا الهاتف قريبًا خلال الإجراءات. الساعة غير المؤكَّدة لا تحجز سيارة: التأكيد يخصّ الرحلة والفترة المذكورتين.",
    },

    img(galleryPhotos.agenceAerienne, "ar"),
    { type: "h2", text: "النقل بين المؤسسات، الخروج من المستشفى، الفحص: لا تخلطوا بينها" },
    {
      type: "p",
      text: "النقل بين مؤسستين ليس خروجًا من المستشفى نحو المنزل، ولا ذهابًا وإيابًا لفحص. تتشابه المعلومات المطلوبة، لكن الانطلاق والوصول يختلفان. للعودة إلى المنزل راجعوا مقال الخروج من المستشفى، ولموعد طبي راجعوا مقال النقل الصحي لحضور موعد طبي.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/blog/sortie-hopital-tetouan", label: "الخروج من المستشفى بتطوان: تحضير النقل إلى المنزل" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
      ],
    },

    { type: "h2", text: "كيف تتصلون بـ TAMUDA INJAD في تطوان؟" },
    {
      type: "p",
      text: "TAMUDA INJAD شركة خاصة للنقل الصحي بتطوان. ثلاثة أرقام: 066 708 2907، 0539 96 23 23، 0539 96 56 56. العنوان: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان 93030؛ البريد: tamuda.injad@gmail.com. تعلن الشركة استقبالًا هاتفيًا 24 ساعة/24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل. استمارة الاتصال تُعدّ بريدًا إلكترونيًا ولا تحجز أي رحلة.",
    },
    {
      type: "p",
      text: "للنقل بين مؤسستين اتصلوا مع العنوانين والفترة المعلنة. وللطلبات من مرتيل أو المضيق أو الفنيدق أو إليها يُجاب حالة بحالة، دون منطقة مضمونة.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transfert-hospitalier", label: "النقل بين المؤسسات الاستشفائية بتطوان: الخدمة" },
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي بتطوان: الخدمة" },
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
        { to: "/ar/blog/transport-patients-tetouan", label: "نقل المرضى في تطوان: معلومات عملية وتنظيم النقل" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },

    { type: "h2", text: "خلاصة" },
    {
      type: "p",
      text: "النقل بين المؤسسات الاستشفائية يُحضَّر من الطرفين: مصلحة تُخرج المريض ومكان يستقبله. بمعرفة اسمي المؤسستين ووقت تقريبي والولوج ورقم هاتف في كل طرف، تصبح المكالمة قصيرة والجواب واضحًا. عند أي تغيير أبلغوا الشركة؛ وفي حال تدهور الحالة اتصلوا بـ15 أو 141.",
    },
  ],
  faqs: [
    {
      q: "من يقرر النقل بين مؤسستين استشفائيتين؟",
      a: "الفريق المعالج والمؤسستان المعنيتان يقرران النقل وطريقته. TAMUDA INJAD تنظّم الرحلة المطلوبة بعد تأكيد إمكانيتها.",
    },
    {
      q: "كيف ننسّق ساعة خروج المريض بين مؤسسة الانطلاق ومؤسسة الوصول؟",
      a: "اسألوا المصلحة التي تُخرج المريض عن ساعة الخروج المعلَنة، ولو كانت تقريبية، وعن اسم شخص يمكن التواصل معه؛ واسألوا مؤسسة الوصول عن المصلحة والمدخل والشخص الذي سيستقبل المريض. ثم أعطوا هذه المعلومات للشركة عند الاتصال.",
    },
    {
      q: "ما الذي نُحضّره عند وصول المريض إلى المؤسسة الثانية؟",
      a: "اسم المؤسسة بدقة، والمدخل الذي يُستعمل، والمصلحة أو الطابق، ورقم هاتف يمكن الاتصال به في المكان. ويكتمل الطلب بمعلومات الولوج إلى المبنى ووضعية المريض خلال الطريق (جالسًا أو مستلقيًا).",
    },
    {
      q: "هل نُرسل الملف الطبي أو الوصفة إلى شركة النقل؟",
      a: "لا. أعطوا المعلومات العملية فقط: الأماكن، والساعة، والولوج، والوضعية. أما الملفات الطبية فهي من مسؤولية المؤسسات والفريق المعالج.",
    },
    {
      q: "هل يمكن طلب مرافقة طبية خلال نقل بين مؤسستين؟",
      a: "هي إحدى الخدمات الخمس المعلَنة من TAMUDA INJAD. مضمونها الدقيق غير مفصّل على الموقع: اسألوا عنه عند الاتصال، لهذا النقل بالتحديد.",
    },
    {
      q: "ماذا نفعل إذا ساءت حالة المريض قبل النقل؟",
      a: "اتصلوا أولًا بـ15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة). TAMUDA INJAD شركة خاصة للنقل الصحي وليست خدمة عمومية للطوارئ.",
    },
  ],
};

const transportPatientsFr: BlogContent = {
  title: "Transport de patients à Tétouan : informations pratiques et organisation",
  seoTitle: "Transport de patients à Tétouan : informations pratiques",
  description:
    "Transport de patients à Tétouan : les cinq prestations annoncées, les informations à préparer, le déroulé d’une demande et ce que l’entreprise ne publie pas.",
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-21",
  breadcrumb: "Transport de patients à Tétouan",
  lead: [
    "Le transport de patients à Tétouan recouvre des situations différentes : un rendez-vous, une sortie d’hôpital, une séance régulière ou un transfert entre deux établissements. Cette page rassemble les informations pratiques pour préparer la demande et savoir à quoi s’attendre.",
    "TAMUDA INJAD est une entreprise privée de transport sanitaire établie à Tétouan ; voici ce qu’elle annonce, ce qu’elle demande pour organiser un trajet et ce qui reste à confirmer au téléphone.",
  ],
  blocks: [
    { type: "h2", text: "Qu’entend-on par transport de patients ?" },
    {
      type: "p",
      text: "Le transport de patients désigne le déplacement d’une personne qui ne peut pas se rendre à un soin ou rentrer chez elle par les moyens habituels : taxi, voiture d’un proche, transports en commun. Selon les cas, la personne voyage assise ou allongée ; l’entreprise ne publie pas de liste de véhicules ni d’équipements, et tous les transports ne sont pas médicalisés.",
    },
    {
      type: "p",
      text: "Il ne s’agit pas de soins : le transport organise le trajet. Toute décision médicale, tout mode de transport indiqué par un soignant ou tout document remis relève des professionnels de santé, pas de l’entreprise de transport.",
    },

    { type: "h2", text: "Les cinq prestations annoncées par TAMUDA INJAD" },
    {
      type: "ul",
      items: [
        "Transport sanitaire : le déplacement d’une personne en ambulance lorsque le trajet demande un véhicule adapté ;",
        "Intervention 24h/24 – 7j/7 : une présence téléphonique annoncée jour et nuit, week-ends et jours fériés compris ;",
        "Accompagnement médical : une prestation distincte, dont le contenu exact n’est pas détaillé sur le site ;",
        "Transfert hospitalier : un trajet entre deux établissements de santé, ou entre un établissement et une adresse ;",
        "Urgences et secours : une prestation annoncée par l’entreprise, qui reste privée et distincte des secours publics.",
      ],
    },
    {
      type: "p",
      text: "Ces cinq intitulés sont les seuls présentés comme des offres confirmées. Aucun tarif, aucun délai, aucune certification, aucun équipement ni convention hospitalière n’est publié. Pour l’accompagnement médical, les conditions exactes (qui accompagne, selon quel besoin) sont précisées pendant l’échange téléphonique.",
    },
    {
      type: "related",
      items: [
        { to: "/services/transport-sanitaire", label: "Transport sanitaire à Tétouan : la prestation" },
        { to: "/services/accompagnement-medical", label: "Accompagnement médical : ce qui est proposé" },
        { to: "/services/transfert-hospitalier", label: "Transfert hospitalier à Tétouan : la prestation" },
      ],
    },

    { type: "h2", text: "Situations courantes : quel article lire ?" },
    {
      type: "p",
      text: "Chaque situation a ses points propres. Pour aller plus loin, les articles du blog détaillent l’organisation selon le cas :",
    },
    {
      type: "related",
      items: [
        { to: "/blog/ambulance-privee-tetouan", label: "Ambulance privée à Tétouan : comment demander un transport sanitaire" },
        { to: "/blog/transport-rendez-vous-medical-tetouan", label: "Transport sanitaire pour un rendez-vous médical à Tétouan" },
        { to: "/blog/transfert-hospitalier-tetouan", label: "Transfert hospitalier à Tétouan : organiser le transport d’un patient" },
        { to: "/blog/sortie-hopital-tetouan", label: "Sortie d’hôpital à Tétouan : préparer le transport du retour" },
        { to: "/blog/transport-dialyse-tetouan", label: "Transport pour dialyse à Tétouan : organiser les allers-retours" },
        { to: "/blog/personne-alitee-fauteuil-roulant", label: "Personne alitée ou en fauteuil : quel transport demander à Tétouan ?" },
        { to: "/blog/ambulance-nuit-tetouan", label: "Ambulance de nuit à Tétouan : comment joindre l’entreprise" },
      ],
    },

    { type: "h2", text: "Préparer sa demande : les informations pratiques" },
    {
      type: "p",
      text: "Pour organiser un transport, l’entreprise a besoin d’éléments pratiques. Ils se préparent en quelques minutes :",
    },
    {
      type: "ul",
      items: [
        "le motif général du déplacement (rendez-vous, sortie d’hôpital, transfert, séance), sans détail médical ;",
        "l’adresse exacte de départ et celle d’arrivée, avec étage, ascenseur ou escalier ;",
        "le jour et l’heure souhaités, ou le créneau annoncé par l’établissement ;",
        "la position de la personne pendant le trajet : assise ou allongée ;",
        "un numéro joignable le jour du trajet et le nom de la personne qui accueillera le véhicule ;",
        "si un accompagnement est souhaité.",
      ],
    },
    {
      type: "p",
      text: "Vous pouvez appeler l’un des trois numéros publiés ou utiliser le formulaire de contact. Le formulaire prépare un e-mail vers l’entreprise : il n’enregistre rien sur le site, n’est pas relevé en temps réel et ne réserve aucun trajet. Le téléphone reste le canal prévu pour une demande qui ne peut pas attendre.",
    },

    img(galleryPhotos.conducteur, "fr"),
    { type: "h2", text: "Accompagnant, documents et questions pratiques" },
    {
      type: "p",
      text: "La présence d’un proche pendant le trajet dépend des conditions du transport et de la place disponible : demandez-le à l’appel plutôt que de le supposer. Les documents utiles au rendez-vous ou à l’admission se préparent avec l’établissement ou le médecin ; l’entreprise de transport ne les choisit pas. Ne transmettez ni diagnostic, ni résultat d’examen, ni traitement par téléphone ou formulaire.",
    },
    {
      type: "p",
      text: "Pour les demandes au départ ou à destination de Martil, M’diq ou Fnideq, la réponse est donnée au cas par cas, sans zone garantie. La zone principale annoncée est Tétouan.",
    },

    { type: "h2", text: "Le jour du transport : déroulé et imprévus" },
    {
      type: "p",
      text: "Préparez l’accès au logement et assurez-vous qu’une personne peut ouvrir ou guider l’équipe. Gardez votre téléphone à portée de main : un changement d’heure ou d’adresse se signale dès qu’il est connu. Une heure non confirmée par l’entreprise ne réserve rien ; la confirmation vaut pour le trajet et le créneau indiqués.",
    },
    {
      type: "p",
      text: "Le jour même, un retard de l’établissement, une formalité plus longue ou un examen qui se prolonge peuvent décaler le départ. L’entreprise ne publie pas de délai d’intervention : la disponibilité et les conditions sont dites au téléphone.",
    },

    { type: "h2", text: "Tarifs, délais, zones : ce qui est publié — et ce qui ne l’est pas" },
    {
      type: "p",
      text: "Aucun tarif n’est publié : le prix ou les conditions sont confirmés par téléphone avant le départ, pour le trajet demandé. Aucun délai d’intervention n’est publié. L’entreprise annonce une présence téléphonique 24h/24 et 7j/7, week-ends et jours fériés compris, et une zone principale à Tétouan. Pour une urgence vitale, TAMUDA INJAD n’est pas un service public : appelez le 15 (Protection civile) ou le 141 (SAMU).",
    },

    { type: "h2", text: "Comment contacter TAMUDA INJAD à Tétouan ?" },
    {
      type: "p",
      text: "Le site publie trois numéros — +212 667 082 907, +212 539 962 323 et +212 539 965 656 —, l’adresse Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030, et le courriel tamuda.injad@gmail.com. La permanence téléphonique annoncée couvre 24h/24 et 7j/7, week-ends et jours fériés inclus.",
    },
    {
      type: "related",
      items: [
        { to: "/services", label: "Les cinq services de TAMUDA INJAD" },
        { to: "/services/urgences-secours", label: "Urgences et secours : le cadre d’intervention" },
        { to: "/contact", label: "Contacter TAMUDA INJAD" },
      ],
    },

    { type: "h2", text: "En résumé" },
    {
      type: "p",
      text: "Un transport de patients se prépare avec des informations simples : qui se déplace, d’où vers où, quand, dans quelle position et avec quel numéro joignable. Appelez pour confirmer la disponibilité et les conditions ; en cas d’urgence vitale, appelez d’abord le 15 ou le 141.",
    },
  ],
  faqs: [
    {
      q: "Quelle différence entre transport sanitaire et ambulance privée ?",
      a: "Dans ce site, « ambulance privée » désigne l’entreprise privée de transport sanitaire, par opposition aux secours publics (SAMU, Protection civile). La prestation annoncée s’appelle « transport sanitaire ».",
    },
    {
      q: "Quelles informations réunir avant d’appeler pour un transport de patient ?",
      a: "Le motif général du déplacement (sans détail médical), l’adresse exacte de départ et d’arrivée avec l’accès, le jour et le créneau souhaités, la position de la personne pendant le trajet (assise ou allongée) et un numéro joignable le jour du trajet.",
    },
    {
      q: "Un proche peut-il accompagner le patient ?",
      a: "Demandez-le à l’appel : la présence d’un accompagnant dépend du transport et de la place disponible. Le site ne publie pas de règle générale.",
    },
    {
      q: "Faut-il un document médical pour demander un transport ?",
      a: "Aucun document médical n’est demandé par l’entreprise pour organiser le trajet. Les documents d’admission ou d’examen se préparent avec l’établissement.",
    },
    {
      q: "Le prix du transport est-il publié ?",
      a: "Aucun tarif n’est publié sur le site : le prix ou les conditions sont confirmés par téléphone avant le départ, pour le trajet demandé.",
    },
    {
      q: "Peut-on organiser un transport la nuit ou le week-end ?",
      a: "L’entreprise annonce une présence téléphonique 24h/24 et 7j/7, week-ends et jours fériés compris. La disponibilité pour le trajet demandé est dite au téléphone.",
    },
    {
      q: "Les demandes au départ de Martil, M’diq ou Fnideq sont-elles prises en charge ?",
      a: "Ces demandes sont étudiées au cas par cas, sans zone garantie. Posez la question à l’appel avec l’adresse exacte.",
    },
    {
      q: "Que faire en cas d’urgence vitale ?",
      a: "Appelez le 15 (Protection civile) ou le 141 (SAMU). TAMUDA INJAD est une entreprise privée de transport sanitaire, pas un service public d’urgence.",
    },
  ],
};

const transportPatientsAr: BlogContent = {
  title: "نقل المرضى في تطوان: معلومات عملية وتنظيم عملية النقل",
  seoTitle: "نقل المرضى في تطوان: معلومات عملية وتنظيم النقل",
  description:
    "نقل المرضى في تطوان: الخدمات الخمس المعلَنة، والمعلومات التي تُحضَّر قبل الطلب، وسير الطلب، وما لا تنشره الشركة من أسعار أو مدد.",
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-21",
  breadcrumb: "نقل المرضى في تطوان",
  lead: [
    "نقل المرضى في تطوان يشمل حالات مختلفة: موعدًا طبيًا، أو خروجًا من المستشفى، أو حصة منتظمة، أو نقلًا بين مؤسستين استشفائيتين. تجمع هذه الصفحة المعلومات العملية لتحضير الطلب ومعرفة ما ينبغي توقعه.",
    "TAMUDA INJAD شركة خاصة للنقل الصحي مقرّها بتطوان؛ وهذا ما تعلنه، وما تطلبه لتنظيم الرحلة، وما يبقى للتأكيد في المكالمة.",
  ],
  blocks: [
    { type: "h2", text: "ما المقصود بنقل المرضى؟" },
    {
      type: "p",
      text: "نقل المرضى يعني نقل شخص لا يستطيع الوصول إلى العلاج أو العودة إلى منزله بالوسائل المعتادة: سيارة أجرة، أو سيارة قريب، أو النقل العمومي. حسب الحالة، يجلس الشخص أو يستلقي خلال الطريق؛ والشركة لا تنشر قائمة سيارات ولا تجهيزات، وليست كل الرحلات مجهّزة طبيًا.",
    },
    {
      type: "p",
      text: "الأمر لا يتعلق بالعلاج: النقل ينظّم الرحلة فقط. أي قرار طبي، أو طريقة نقل يحددها الفريق المعالج، أو وثيقة يسلّمها، تبقى من مسؤولية المهنيين الصحيين لا من مسؤولية شركة النقل.",
    },

    { type: "h2", text: "الخدمات الخمس التي تعلنها TAMUDA INJAD" },
    {
      type: "ul",
      items: [
        "النقل الصحي: نقل شخص بسيارة إسعاف عندما تتطلب الرحلة سيارة مهيأة؛",
        "التدخل 24 ساعة/24 و7 أيام في الأسبوع: استقبال هاتفي معلَن ليلًا ونهارًا، بما في ذلك نهاية الأسبوع وأيام العطل؛",
        "المرافقة الطبية: خدمة منفصلة لا يُفصّل الموقع مضمونها الدقيق؛",
        "النقل بين المؤسسات الاستشفائية: رحلة بين مؤسستين صحيتين، أو بين مؤسسة وعنوان محدد؛",
        "الحالات الطارئة والإنقاذ: خدمة تعلنها الشركة، وهي شركة خاصة تختلف عن خدمات الإنقاذ العمومية.",
      ],
    },
    {
      type: "p",
      text: "هذه الأسماء الخمسة هي الوحيدة المعروضة كخدمات مؤكدة. لا تُنشر أي تعريفة، ولا أي مدة، ولا أي شهادة، ولا تجهيزات، ولا اتفاقيات مع المؤسسات. وفي ما يخص المرافقة الطبية، تُوضَّح الشروط الدقيقة (من يرافق، وحسب أي حاجة) أثناء التواصل الهاتفي.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي بتطوان: الخدمة" },
        { to: "/ar/services/accompagnement-medical", label: "المرافقة الطبية: ما هو مقترح" },
        { to: "/ar/services/transfert-hospitalier", label: "النقل بين المؤسسات الاستشفائية بتطوان: الخدمة" },
      ],
    },

    { type: "h2", text: "حالات شائعة: أي مقال تقرأون؟" },
    {
      type: "p",
      text: "لكل حالة تفاصيلها. ولمعرفة المزيد، تتناول مقالات المدونة تنظيم النقل حسب الحالة:",
    },
    {
      type: "related",
      items: [
        { to: "/ar/blog/ambulance-privee-tetouan", label: "سيارة إسعاف خاصة بتطوان: كيف تطلبون النقل الصحي؟" },
        { to: "/ar/blog/transport-rendez-vous-medical-tetouan", label: "النقل الصحي لحضور موعد طبي في تطوان" },
        { to: "/ar/blog/transfert-hospitalier-tetouan", label: "النقل بين المؤسسات الاستشفائية بتطوان: تنظيم نقل المريض" },
        { to: "/ar/blog/sortie-hopital-tetouan", label: "الخروج من المستشفى بتطوان: تحضير النقل إلى المنزل" },
        { to: "/ar/blog/transport-dialyse-tetouan", label: "النقل لتصفية الكلى بتطوان: تنظيم الذهاب والإياب" },
        { to: "/ar/blog/personne-alitee-fauteuil-roulant", label: "شخص طريح الفراش أو على كرسي متحرك: أي نقل تطلبون؟" },
        { to: "/ar/blog/ambulance-nuit-tetouan", label: "سيارة إسعاف ليلًا بتطوان: كيف تتصلون بالشركة؟" },
      ],
    },

    { type: "h2", text: "تحضير الطلب: المعلومات العملية" },
    {
      type: "p",
      text: "لتنظيم النقل تحتاج الشركة إلى عناصر عملية، تُحضَّر في دقائق:",
    },
    {
      type: "ul",
      items: [
        "السبب العام للتنقل (موعد، خروج من المستشفى، نقل بين مؤسستين، حصة علاج)، دون تفاصيل طبية؛",
        "العنوان الدقيق للانطلاق والعنوان للوصول، مع الطابق والمصعد أو الدرج؛",
        "اليوم والساعة المطلوبتان، أو الفترة التي أعلنتها المؤسسة؛",
        "وضعية الشخص خلال الطريق: جالس أم مستلقٍ؛",
        "رقم هاتف يمكن الاتصال به يوم الرحلة، واسم الشخص الذي سيستقبل السيارة؛",
        "إن كانت المرافقة مطلوبة.",
      ],
    },
    {
      type: "p",
      text: "يمكن الاتصال بأحد الأرقام الثلاثة المنشورة أو استعمال استمارة الاتصال. الاستمارة تُعدّ بريدًا إلكترونيًا نحو الشركة: لا تسجّل شيئًا في الموقع، ولا تُقرأ في الوقت الحقيقي، ولا تحجز أي رحلة. والهاتف هو القناة المخصصة للطلب الذي لا يحتمل الانتظار.",
    },

    img(galleryPhotos.conducteur, "ar"),
    { type: "h2", text: "المرافق والوثائق وأسئلة عملية" },
    {
      type: "p",
      text: "وجود قريب خلال الرحلة يتوقف على شروط النقل والمكان المتوفر: اسألوا عن ذلك في المكالمة بدل افتراضه. أما الوثائق المفيدة للموعد أو القبول فتُحضَّر مع المؤسسة أو الطبيب؛ وشركة النقل لا تختارها. لا ترسلوا تشخيصًا ولا نتيجة فحص ولا دواء في الهاتف أو الاستمارة.",
    },
    {
      type: "p",
      text: "أما الطلبات من مرتيل أو المضيق أو الفنيدق أو إليها فيُجاب عنها حالة بحالة، دون منطقة مضمونة. والمنطقة الرئيسية المعلَنة هي تطوان.",
    },

    { type: "h2", text: "يوم النقل: السير والمفاجآت" },
    {
      type: "p",
      text: "حضّروا الولوج إلى المنزل وتأكدوا من وجود شخص يستطيع فتح الباب أو إرشاد الفريق. أبقوا الهاتف قريبًا: أي تغيير في الساعة أو العنوان يُبلَّغ بمجرد معرفته. الساعة التي لم تؤكّدها الشركة لا تحجز شيئًا؛ والتأكيد يخصّ الرحلة والفترة المذكورتين.",
    },
    {
      type: "p",
      text: "في يوم الرحلة، قد يتأخر موعد المؤسسة، أو تطول إجراءات، أو يمتد فحص، فيتأخر الانطلاق. لا تنشر الشركة أي مدة للتدخل: التوفر والشروط يُقالان في الهاتف.",
    },

    { type: "h2", text: "الأسعار والمدد والمنطقة: ما يُنشر وما لا يُنشر" },
    {
      type: "p",
      text: "لا تُنشر أي تعريفة: الثمن أو الشروط يُؤكَّدان هاتفيًا قبل الانطلاق، للرحلة المطلوبة. ولا تُنشر أي مدة للتدخل. وتعلن الشركة استقبالًا هاتفيًا 24 ساعة/24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل، ومنطقة رئيسية هي تطوان. وفي حالة الخطر المباشر على الحياة، TAMUDA INJAD ليست خدمة عمومية: اتصلوا بـ15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة).",
    },

    { type: "h2", text: "كيف تتصلون بـ TAMUDA INJAD في تطوان؟" },
    {
      type: "p",
      text: "TAMUDA INJAD شركة خاصة للنقل الصحي بتطوان. ثلاثة أرقام: 066 708 2907، 0539 96 23 23، 0539 96 56 56. العنوان: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان 93030؛ البريد: tamuda.injad@gmail.com. وتعلن الشركة استقبالًا هاتفيًا 24 ساعة/24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services", label: "خدمات TAMUDA INJAD الخمس" },
        { to: "/ar/services/urgences-secours", label: "الحالات الطارئة والإنقاذ: إطار التدخل" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
      ],
    },

    { type: "h2", text: "خلاصة" },
    {
      type: "p",
      text: "نقل المرضى يُحضَّر بمعلومات بسيطة: من ينتقل، ومن أين إلى أين، ومتى، وفي أي وضعية، وبأي رقم يمكن الاتصال به. اتصلوا لتأكيد التوفر والشروط؛ وفي حالة الخطر المباشر على الحياة اتصلوا أولًا بـ15 أو 141.",
    },
  ],
  faqs: [
    {
      q: "ما الفرق بين النقل الصحي وسيارة الإسعاف الخاصة؟",
      a: "في هذا الموقع، «سيارة إسعاف خاصة» تعني الشركة الخاصة للنقل الصحي، مقابل خدمات الإنقاذ العمومية (SAMU والوقاية المدنية). والخدمة المعلَنة تسمى «النقل الصحي».",
    },
    {
      q: "ما المعلومات التي نجمعها قبل الاتصال لتنظيم نقل مريض؟",
      a: "الغرض العام من التنقّل (دون تفاصيل طبية)، وعنوان الانطلاق والوصول بدقة مع الولوج، واليوم والفترة المطلوبان، ووضعية المريض خلال الطريق (جالسًا أو مستلقيًا)، ورقم هاتف يمكن الاتصال به يوم الرحلة.",
    },
    {
      q: "هل يمكن لقريب مرافقة المريض؟",
      a: "اسألوا في المكالمة: الشروط تتوقف على نوع النقل والمكان المتوفر؛ والموقع لا ينشر قاعدة عامة.",
    },
    {
      q: "هل تُطلب وثيقة طبية لتنظيم النقل؟",
      a: "لا تطلب الشركة أي وثيقة طبية لتنظيم الرحلة. أما وثائق القبول أو الفحص فتُحضَّر مع المؤسسة.",
    },
    {
      q: "كم يكلف النقل؟",
      a: "لا تُنشر أي تعريفة على الموقع: الثمن أو الشروط يُؤكَّدان هاتفيًا قبل الانطلاق، للرحلة المطلوبة.",
    },
    {
      q: "هل يمكن تنظيم نقل ليلًا أو في نهاية الأسبوع؟",
      a: "تعلن الشركة استقبالًا هاتفيًا 24 ساعة/24 و7 أيام في الأسبوع، بما في ذلك نهاية الأسبوع وأيام العطل. التوفر يُؤكَّد في المكالمة.",
    },
    {
      q: "وماذا عن مرتيل أو المضيق أو الفنيدق؟",
      a: "تُدرس هذه الطلبات حالة بحالة، دون منطقة مضمونة. اطرحوا السؤال في المكالمة مع العنوان الدقيق.",
    },
    {
      q: "ماذا نفعل في حالة الخطر المباشر على الحياة؟",
      a: "اتصلوا بـ15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة). TAMUDA INJAD شركة خاصة للنقل الصحي وليست خدمة عمومية للطوارئ.",
    },
  ],
};

export const blogArticles: BlogArticle[] = [
  {
    slug: "ambulance-privee-ou-samu",
    // Le texte français de cet article est rendu par sa page dédiée (plus riche);
    // ce bloc sert à l'index, au sélecteur de langue et au sitemap.
    fr: {
      title: "Ambulance privée ou SAMU : qui appeler, quand ?",
      seoTitle: "Ambulance privée ou SAMU : qui appeler ? | TAMUDA INJAD",
      description:
        "Urgence vitale : 15 ou 141. Transport organisé : une ambulance privée. Le guide pour choisir le bon numéro à Tétouan, avec un tableau comparatif des deux circuits.",
      publishedAt: "2026-11-28",
      updatedAt: "2026-12-17",
      breadcrumb: "Ambulance privée ou SAMU",
      lead: [],
      blocks: [],
      faqs: [],
    },
    ar: ambulancePriveeAr,
  },
  {
    slug: "organiser-transport-sanitaire-tetouan",
    fr: transportSanitaireFr,
    ar: transportSanitaireAr,
  },
  {
    slug: "sortie-hopital-tetouan",
    fr: sortieHopitalFr,
    ar: sortieHopitalAr,
  },
  {
    slug: "transport-dialyse-tetouan",
    fr: dialyseFr,
    ar: dialyseAr,
  },
  {
    slug: "personne-alitee-fauteuil-roulant",
    fr: personneAliteeFr,
    ar: personneAliteeAr,
  },
  {
    slug: "accompagner-proche-transport-sanitaire",
    fr: accompagnerFr,
    ar: accompagnerAr,
  },
  {
    slug: "transport-sanitaire-tetouan-tanger-rabat-casablanca",
    fr: trajetsIntervillesFr,
    ar: trajetsIntervillesAr,
  },
  {
    slug: "facture-transport-sanitaire",
    fr: factureFr,
    ar: factureAr,
  },
  {
    slug: "numeros-urgence-maroc",
    fr: numerosUrgenceFr,
    ar: numerosUrgenceAr,
  },
  {
    slug: "transport-personne-agee-tetouan",
    fr: personneAgeeFr,
    ar: personneAgeeAr,
  },
  {
    slug: "ambulance-nuit-tetouan",
    fr: ambulanceNuitFr,
    ar: ambulanceNuitAr,
  },
  {
    slug: "ambulance-martil-mdiq-fnideq",
    fr: martilMdiqFnideqFr,
    ar: martilMdiqFnideqAr,
  },
  {
    slug: "ambulance-privee-tetouan",
    fr: ambulancePriveeTetouanFr,
    ar: ambulancePriveeTetouanAr,
  },
  {
    slug: "transport-rendez-vous-medical-tetouan",
    fr: transportRendezVousMedicalFr,
    ar: transportRendezVousMedicalAr,
  },
  {
    slug: "transfert-hospitalier-tetouan",
    fr: transfertHospitalierFr,
    ar: transfertHospitalierAr,
  },
  {
    slug: "transport-patients-tetouan",
    fr: transportPatientsFr,
    ar: transportPatientsAr,
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
