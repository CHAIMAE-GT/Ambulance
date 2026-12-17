import type { Faq } from "@/lib/site";

/**
 * Articles du blog TAMUDA INJAD, en français et en arabe.
 *
 * Règles de rédaction (voir docs/strategie-contenu.md) : aucun tarif, aucun
 * délai, aucune statistique, aucun conseil médical, aucune zone desservie non
 * confirmée. Les articles parlent d'organisation, pas de soins.
 */
export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string }
  | { type: "related"; items: { to: string; label: string }[] };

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
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
