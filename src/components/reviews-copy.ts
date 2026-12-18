import { REVIEW_MAX_COMMENT, REVIEW_MIN_COMMENT, type SubmitReviewErrorCode } from "@/lib/reviews";

export const reviewCopy = {
  fr: {
    title: "Avis de nos clients",
    intro:
      "Chaque avis est lu avant publication. Le site n’affiche que les avis vérifiés par TAMUDA INJAD : aucun avis n’est rédigé par l’entreprise.",
    emptyTitle: "Aucun avis publié pour l’instant.",
    emptyText:
      "Cette section s’ouvre avec les premiers retours reçus et vérifiés. Si vous avez été transporté par TAMUDA INJAD, vous pouvez partager votre expérience ci-dessous : il sera relu avant publication.",
    pendingNote: "Vérifié avant publication",
    formTitle: "Partager votre expérience",
    formIntro:
      "Votre avis sera relu avant d’apparaître sur le site. N’indiquez aucune information médicale, aucun nom de patient, aucun numéro de téléphone ni adresse e-mail.",
    nameLabel: "Nom ou pseudonyme",
    nameHint: "2 à 40 caractères. Vous choisissez ci-dessous s’il est affiché.",
    ratingLabel: "Votre note",
    commentLabel: "Votre commentaire",
    commentHint: `Entre ${REVIEW_MIN_COMMENT} et ${REVIEW_MAX_COMMENT} caractères.`,
    serviceLabel: "Type de service (facultatif)",
    serviceNone: "Je préfère ne pas préciser",
    consentPublish:
      "J’accepte que mon commentaire soit publié sur le site après vérification par TAMUDA INJAD.",
    consentName: "J’accepte que le nom ou pseudonyme saisi soit affiché à côté de mon avis (facultatif).",
    privacy:
      "Les champs marqués sont nécessaires pour traiter l’avis. Aucune donnée de santé n’est demandée. Voir la politique de confidentialité.",
    submit: "Envoyer mon avis",
    sending: "Envoi…",
    successTitle: "Merci, votre avis a été reçu.",
    successText:
      "Il n’apparaît pas encore sur le site : il sera relu avant publication. Aucune action supplémentaire n’est nécessaire.",
    another: "Envoyer un autre avis",
    errors: {
      invalid:
        "Le formulaire est incomplet ou contient un élément non autorisé (lien, e-mail, numéro de téléphone). Vérifiez les champs.",
      too_fast: "Envoi trop rapide. Merci de prendre le temps de rédiger votre avis.",
      honeypot: "Envoi refusé.",
      rate_limited: "Trop d’avis envoyés récemment depuis cet appareil. Réessayez plus tard.",
      storage_unavailable:
        "La réception des avis n’est pas encore activée sur ce site. En attendant, vous pouvez écrire à tamuda.injad@gmail.com.",
      already_submitted: "Cet avis a déjà été envoyé.",
      server_error: "L’envoi a échoué. Réessayez dans un instant ou écrivez à tamuda.injad@gmail.com.",
    } as Record<SubmitReviewErrorCode, string>,
  },
  ar: {
    title: "آراء عملائنا",
    intro:
      "كل رأي يُقرأ قبل نشره. لا يعرض الموقع إلا الآراء التي تحققت منها TAMUDA INJAD: لا رأي مكتوب من الشركة.",
    emptyTitle: "لا يوجد رأي منشور حاليًا.",
    emptyText:
      "هذا القسم يُفتح مع أول الآراء التي تصل ويتم التحقق منها. إذا نقلتكم TAMUDA INJAD، يمكنكم مشاركة تجربتكم أدناه، وسيُعاد قراءتها قبل النشر.",
    pendingNote: "تم التحقق قبل النشر",
    formTitle: "شاركوا تجربتكم",
    formIntro:
      "سيُقرأ رأيكم قبل ظهوره على الموقع. لا تكتبوا أي معلومة طبية، ولا اسم مريض، ولا رقم هاتف أو بريد إلكتروني.",
    nameLabel: "الاسم أو الاسم المستعار",
    ratingLabel: "تقييمكم",
    nameHint: "من 2 إلى 40 حرفًا. تختارون أدناه ما إذا كان يظهر.",
    commentLabel: "تعليقكم",
    commentHint: `بين ${REVIEW_MIN_COMMENT} و${REVIEW_MAX_COMMENT} حرفًا.`,
    serviceLabel: "نوع الخدمة (اختياري)",
    serviceNone: "أفضّل عدم التحديد",
    consentPublish: "أوافق على نشر تعليقي على الموقع بعد تحقق TAMUDA INJAD.",
    consentName: "أوافق على عرض الاسم أو الاسم المستعار بجانب رأيي (اختياري).",
    privacy: "الحقول المطلوبة ضرورية لمعالجة الرأي. لا تُطلب أي معطيات صحية. راجعوا سياسة الخصوصية.",
    submit: "إرسال رأيي",
    sending: "جارٍ الإرسال…",
    successTitle: "شكرًا، تم استلام رأيكم.",
    successText: "لا يظهر بعد على الموقع: ستتم قراءته قبل النشر. لا حاجة إلى أي إجراء آخر.",
    another: "إرسال رأي آخر",
    errors: {
      invalid:
        "الاستمارة ناقصة أو تحتوي على عنصر غير مسموح (رابط، بريد إلكتروني، رقم هاتف). تحققوا من الحقول.",
      too_fast: "الإرسال سريع جدًا. خذوا وقتكم في كتابة الرأي.",
      honeypot: "تم رفض الإرسال.",
      rate_limited: "تم إرسال آراء كثيرة من هذا الجهاز مؤخرًا. حاولوا لاحقًا.",
      storage_unavailable:
        "استقبال الآراء غير مُفعّل بعد على هذا الموقع. في الانتظار، يمكنكم الكتابة إلى tamuda.injad@gmail.com.",
      already_submitted: "تم إرسال هذا الرأي من قبل.",
      server_error: "فشل الإرسال. حاولوا بعد قليل أو اكتبوا إلى tamuda.injad@gmail.com.",
    } as Record<SubmitReviewErrorCode, string>,
  },
} as const;
