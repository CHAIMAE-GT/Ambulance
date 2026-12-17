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
  seoTitle: "Organiser un transport sanitaire à Tétouan : les 6 informations à préparer",
  description:
    "Départ, destination, créneau, accès, position, contact : les six informations qui rendent une demande de transport sanitaire à Tétouan plus claire. Sans aucune donnée médicale à transmettre.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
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
  updatedAt: "2026-12-17",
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
      text: "أرقام الشركة الثلاثة متاحة في كل وقت، والعنوان في رياض أوشاك. حضّروا المعلومات الست، اتصلوا، واستمعوا إلى الجواب: الشركة تؤكّد أو تقول إنها لا تستطيع.",
    },
    {
      type: "related",
      items: [
        { to: "/ar/services/transport-sanitaire", label: "النقل الصحي: ما تشمله الخدمة" },
        { to: "/ar/contact", label: "الاتصال بـ TAMUDA INJAD" },
        { to: "/ar/blog/ambulance-privee-ou-samu", label: "سيارة إسعاف خاصة أم SAMU: من تتصلون به؟" },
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
    "Heure de sortie, service, documents remis par l’équipe, accès au domicile : ce qui rend un retour d’hôpital organisable à Tétouan. Le transport se confirme avec l’entreprise, pas sur cette page.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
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
  updatedAt: "2026-12-17",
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
  updatedAt: "2026-12-17",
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
  updatedAt: "2026-12-17",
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
  updatedAt: "2026-12-17",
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
  updatedAt: "2026-12-17",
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
    "Ce qui change sur un long trajet : durée, attente, retour, confirmation. Aucun tarif ni délai n’est publié ici, et aucune ville n’est annoncée comme desservie sans vérification.",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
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
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
