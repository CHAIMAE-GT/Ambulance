# Audit des annuaires professionnels marocains — TAMUDA INJAD

Date de l'audit : **21 décembre 2026**. Auteur : Spark (préparation documentaire).
Périmètre : Telecontact, Kerix, Kompass Maroc, Allo212, Welipro, Charika + recherche d'autres annuaires pertinents.
**Nature du document : audit et préparation uniquement.** Aucun compte créé, aucune fiche publiée, revendiquée ou modifiée, aucun formulaire soumis, aucun annuaire contacté, aucune formule payante souscrite. Le site, le dépôt Git, le DNS ne sont pas modifiés par cet audit.

Référence : site en production `https://ambulancetamuda.vercel.app/` (`main` = `6704cf3`), kit GBP validé, kit Bing Places validé, kit Apple Business et rapport technique Apple Business du 21/12/2026.

Sources et dates : chaque fait est sourcé dans `sources-et-verifications.md` (consultations du 21/12/2026).

---

## 1. NAP et données officielles à respecter (rappel)

| Champ | Valeur |
| --- | --- |
| Nom | **TAMUDA INJAD** |
| Adresse FR | Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030, Maroc |
| Adresse AR | شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض العشاق، تطوان، المغرب |
| Téléphones | 066 708 2907 (principal) ; 0539 96 23 23 ; 0539 96 56 56 |
| E-mail | tamuda.injad@gmail.com |
| Site | https://ambulancetamuda.vercel.app |
| Activité | Entreprise privée de transport sanitaire (ambulance), accompagnement médical |
| Zone | Tétouan ; Martil, M'diq, Fnideq étudiées au cas par cas, sans zone garantie |
| Horaires | 24h/24, 7j/7 annoncés sur le site — **ne rien saisir sans confirmation écrite du directeur** |
| Urgences vitales | 15 (Protection civile) ou 141 (SAMU) |
| Prestations (5, rien de plus) | transport sanitaire ; intervention 24h/24 – 7j/7 ; accompagnement médical ; transfert hospitalier ; urgences et secours |

Règles éditoriales : aucun tarif, délai, certification, équipement ou prestation non confirmés ; aucune promesse sur Martil, M'diq, Fnideq ; mention « entreprise privée, distincte des secours publics » ; jamais de mots-clés dans le nom.

---

## 2. Synthèse : annuaires réellement pertinents

| Annuaire | Pertinence | Fiche TAMUDA INJAD trouvée | Recommandation |
| --- | --- | --- | --- |
| **Telecontact.ma** | **Forte** — annuaire de référence (pages jaunes du Maroc, groupe Edicom), catégorie locale « Ambulances » à Tétouan existante, pages indexées | Aucune | **Prioritaire** |
| **Welipro** (maroc.welipro.com) | **Bonne** — annuaire des données légales (ICE, RC, IF, CNSS, patente) consulté pour vérifier une entreprise ; fiche revendiquable gratuitement, lien site/logo/présentation | Aucune | **Prioritaire sous condition** (e-mail professionnel au domaine + attestations ICE/RC) |
| **Kerix.net** | **Moyenne** — annuaire B2B (fournisseurs, devis) ; catégorie « Ambulances: services » existante | Aucune | **Secondaire** |
| **Allo212** (allo212.ma) | **Moyenne** — plateforme marocaine de mise en relation (demandes), avec un annuaire de professionnels ; utile pour capter des demandes, modèle au contact (crédits) | Aucune | **Secondaire** |
| **Kompass Maroc** (ma.kompass.com) | **Faible à moyenne** — base B2B internationale (équipements, fournisseurs), pas un annuaire grand public local | Aucune (recherche via index) | **Secondaire — faible priorité** |
| **Charika.ma** | **Faible pour le SEO local** — information légale et financière (Inforisk), base de 992 125 entreprises, rapports payants ; pas de vitrine commerciale | Aucune | **Secondaire (veille seulement)** |

Aucun autre annuaire marocain spécifique au transport sanitaire n'a été identifié comme pertinent lors des recherches du 21/12/2026. Google Business Profile, Bing Places et Apple Business, déjà couverts par leurs kits respectifs, ne sont pas réaudités ici.

---

## 3. Audit détaillé par plateforme

### 3.1 Telecontact.ma (groupe Edicom) — prioritaire

- **Existence et fonctionnement** : site en ligne et fonctionnel (consultation 21/12/2026). Annuaire des professionnels du Maroc : recherche par ville, recherche nationale, recherche par téléphone (annuaire inversé), par marque, par ICE ; pharmacie de garde ; avis clients ; espace « MyTelecontact ».
- **Intérêt pour une ambulance privée** : fort. C'est l'annuaire de référence type « pages jaunes », utilisé par les particuliers et les entreprises locales ; la catégorie **« Ambulances » à Tétouan** existe et affiche 3 adresses (SAMUR, Compagnie Marocaine de Pompes Funèbres – CMPF Ambulance et CMPF Assistance, World Assistance Tétouan). Une page de catégorie locale bien indexée.
- **Fiche existante** : **aucune fiche TAMUDA INJAD** trouvée (recherche web `site:telecontact.ma` et page catégorie « Ambulances à Tétouan »). **Constat de recherche du 21/12/2026, à revérifier sur le site au moment du dépôt**, notamment via la recherche par téléphone et par ICE.
- **Homonymes / doublons** : aucun homonyme exact « TAMUDA INJAD ». Concurrents présents (SAMUR, CMPF, World Assistance Tétouan, SOS Tétouan en « Assistance médicale et sanitaire ») — à ne pas confondre. Risque de doublon faible si la recherche par téléphone (0667082907) est faite avant saisie.
- **Procédure officielle** : `telecontact.ma` → « Ajouter mon établissement » (`/ajouter-entreprise`) → choisir **« Une société »** (`/trouver/inscription_etablissement.php`) → formulaire en 4 étapes :
  1. **Informations de base** : raison sociale ; type (Siège, Succursale, Agence, Usine, Showroom) ; adresse ; ville ; quartier ; code postal ; téléphone 1 (obligatoire) + téléphone 2 ; e-mail (obligatoire) ; site web ; position sur la carte (longitude / latitude).
  2. **Informations juridiques** : forme juridique ; année de création ; effectif ; capital ; **ICE (exactement 15 chiffres)** ; **identifiant fiscal** ; **patente** ; **RC** ; **ville du RC**.
  3. **Informations dirigeants** : nom, prénom, fonction, téléphone, e-mail (possibilité d'ajouter plusieurs dirigeants).
  4. **Informations activités** : rubrique d'activité ; **description de l'activité limitée à 240 caractères** ; prestations/services (« Quelles sont vos prestations ou services ? ») ; question obligatoire « Commercialisez-vous des produits ? » ; marque ; case de consentement Edicom (données personnelles, loi 09-08, déclaration CNDP D-M-310/2015).
  À l'envoi : message « Votre établissement a bien été enregistré ! Nous vous enverrons un email dès sa mise en ligne. »
- **Gratuité / options payantes** : le formulaire d'inscription ne demande **aucun paiement** et ne mentionne aucune grille tarifaire. **Aucune mention explicite du mot « gratuit » n'a été trouvée sur les pages consultées le 21/12/2026** : la gratuité de l'inscription de base n'est donc pas confirmée par un texte officiel accessible — **à confirmer auprès de Telecontact avant soumission**. La page commerciale « Annoncer sur Telecontact » présente 4 offres payantes (référencement Telecontact + Google, campagnes publicitaires, valorisation en ligne — catalogue, galerie, vidéo, site, prise de rendez-vous) **sans prix affiché** ; les CGV indiquent que « les tarifs des insertions publicitaires figurent au recto du bon de commande ». → **Ne souscrire aucune option payante sans accord écrit.**
- **Documents administratifs obligatoires** : le formulaire exige la **saisie** de ICE, identifiant fiscal, patente, RC, ville du RC, forme juridique, année de création, effectif, capital et coordonnées du ou des dirigeants ; aucun téléversement de justificatif n'apparaît dans le formulaire. Ces informations sont **inconnues de ce dossier** et doivent être fournies par le directeur.
- **Modification / suppression** : espace « MyTelecontact » (`my.telecontact.ma/login`) et « Valoriser ma fiche » (`up.telecontact.ma/login`) ; CGU : modération humaine a priori de tous les contenus (compte, avis, photos) avec délai de traitement de **48 h maximum** (8 h–18 h) ; suppression d'un compte → dépublication des avis. **Suppression d'une fiche d'établissement non décrite** sur les pages consultées (à demander au service).
- **Délais** : pas de délai de publication affiché ; mise en ligne annoncée par e-mail ; modération jusqu'à 48 h ouvrées.
- **Indexation / valeur SEO locale** : pages indexées par Google (constat via résultats de recherche : `/liens/ambulances/tetouan.php`, fiches `/annonceur/...`). Valeur locale réelle : catégorie locale existante, NAP structuré, page « Ambulances à Tétouan ». Limite : le formulaire n'offre pas de champ libre pour une description longue (240 caractères), et les options de lien/visibilité peuvent être payantes.
- **Décision recommandée** : **prioritaire** — à faire en premier, après confirmation écrite de la gratuité et obtention des identifiants juridiques.

### 3.2 Welipro (maroc.welipro.com) — prioritaire sous condition

- **Existence et fonctionnement** : site en ligne (consultation via pages et index du 21/12/2026). Annuaire indépendant des entreprises marocaines regroupant les informations légales publiques : ICE, RC (avec ville du tribunal), IF, CNSS, taxe professionnelle (ex-patente), coordonnées. Recherche par nom, ICE, IF, RC ou téléphone. Prévoit un « espace entreprise ».
- **Intérêt pour une ambulance privée** : bonne crédibilité (données légales vérifiables, utilisé par les particuliers et professionnels pour contrôler une entreprise), et permet après revendication d'ajouter logo, présentation, coordonnées, site web, réseaux sociaux, horaires.
- **Fiche existante** : **aucune fiche TAMUDA INJAD** trouvée (recherche web `site:maroc.welipro.com` et requêtes « TAMUDA INJAD »). Constat de recherche du 21/12/2026. **Attention** : l'absence peut venir d'une dénomination juridique différente ou d'un enregistrement récent ; le site indique que « les entreprises immatriculées récemment sont ajoutées au fil des mises à jour du registre » et qu'il faut écrire avec son **ICE** si l'entreprise n'apparaît pas. À vérifier avec l'ICE du directeur.
- **Homonymes** : nombreux « Injad » et « Tamuda » : INJAD SECOURS (Casablanca, transport médical), INJAD AL MAGHRIB (assistance et transport sanitaire), INJAD ATLAS, AMBULANCE IMAD INJAD (Boujaâd), INJAD ZOUHAIR (Souk Sebt Oulad Nemma), INJAD HEALTHY LIFE (Laâyoune) ; à Tétouan : MTIOUA TRANSPORT ET ASSISTANCE, AFOURID ASSISTANCE, SOS TETOUAN (autres exploitants d'ambulance) — **aucun n'est TAMUDA INJAD**.
- **Procédure officielle de revendication** (page « Espace entreprise ») :
  1. Créer un compte avec une **adresse e-mail professionnelle au nom de domaine de la société** (Gmail, Outlook, Yahoo refusés), confirmée par un lien.
  2. Choisir l'entreprise par nom, ICE ou numéro RC.
  3. Joindre **deux justificatifs** : attestation ICE + attestation d'inscription au registre du commerce (**modèle J**) de **moins de trois mois** (PDF, JPG ou PNG) ; **mandat signé** par le représentant légal si la personne n'est pas gérant/président/directeur général.
  4. Vérification par l'équipe (**en général deux jours ouvrés**), puis gestion de la fiche.
- **Gratuité / options payantes** : « Créer un compte, revendiquer sa fiche et la compléter est gratuit », « Gratuit, sans engagement » ; les données officielles du registre restent affichées telles quelles. Aucune option payante mentionnée sur cette page.
- **Documents obligatoires** : attestation ICE, attestation RC modèle J < 3 mois, mandat éventuel, e-mail professionnel au domaine.
- **Modification / suppression** : après vérification, champs modifiables : logo, présentation (métier, produits et services, clients, zone d'intervention), coordonnées, site web et réseaux + bouton WhatsApp, horaires ; mention « Fiche gérée par l'entreprise ». Non modifiables : raison sociale, ICE, capital (données registre ; signaler une erreur avec justificatif). **Suppression de la fiche non mentionnée.**
- **Délais** : vérification en général **deux jours ouvrés**.
- **Indexation / valeur SEO locale** : pages indexées (constat via résultats de recherche). Fiche crédible avec données légales et lien vers le site ; valeur SEO locale modérée à bonne (« Fiche gérée par l'entreprise »).
- **Blocage actuel** : l'e-mail actuel `tamuda.injad@gmail.com` est refusé (Gmail) et le site est sur `*.vercel.app` (pas de domaine). **La revendication devient possible après l'achat de `tamudainjad.com` et la création d'une adresse e-mail au domaine**, et avec l'attestation ICE + le modèle J.
- **Décision recommandée** : **prioritaire sous condition** (à lancer dès que le domaine `.com` et une boîte au domaine existent, avec les attestations ICE/RC).

### 3.3 Kerix.net — secondaire

- **Existence et fonctionnement** : site en ligne, annuaire B2B (plus de 30 000 entreprises revendiquées par le site, plus de 500 000 visiteurs/mois revendiqués) ; accès gratuit ; versions FR et EN. Plateformes satellites : Maroc1000, Kerix-Export, Ekipotel, ExpoMaroc, ASKerix.
- **Intérêt pour une ambulance privée** : moyenne. C'est un annuaire B2B orienté fournisseurs, produits, devis et export, plus que grand public local. La catégorie **« Ambulances: services »** existe (14 entreprises trouvées, dont SALAH ASSISTANCE, ALLO TABIB, STAR SAMU, OMNIDOC ASSIST, NEW LIFE ASSISTANCE, SAKR ASSISTANCE, SAHARA ASSISTANCE — aucune de Tétouan parmi les rangs visibles le 21/12/2026). Une catégorie « Transports sanitaires » existe aussi.
- **Fiche existante** : **aucune fiche TAMUDA INJAD** trouvée (recherche `site:kerix.net`, catégorie « Ambulances: services »). Homonymes présents sur Kerix : **Cabinet Tamuda d'Ingénierie**, **Hôtel Sofitel Tamuda Bay & Spa**, **Conserves Tam** — autres sociétés « Tamuda » ; aucun homonyme « Tamuda Injad ».
- **Procédure officielle** : selon la FAQ, l'ajout se fait via le **formulaire d'inscription du site** ou par **e-mail** (adresse indiquée sur la FAQ) en fournissant raison sociale, activité, coordonnées et description ; **chaque demande est examinée et validée par l'équipe Kerix avant publication** ; la publication dépend de la décision de Kerix.
- **Gratuité / options payantes** : FAQ : « l'inscription de base est 100 % GRATUITE ». Options **payantes** : visibilité prioritaire, logo, plaquette commerciale/catalogue, vidéo, **liens vers site et réseaux sociaux**, mots-clés, hashtags, marques (offres selon budget, sans prix public). → **Ne rien souscrire.**
- **Documents obligatoires** : aucun document n'est explicitement mentionné ; seules des informations sont demandées (raison sociale, activité, coordonnées, description).
- **Modification / suppression** : sur la fiche, bouton « Corriger cette fiche » (connexion au compte) ; sans accès, formulaire ou e-mail ; l'équipe vérifie et valide les changements. Suppression non décrite.
- **Délais** : non précisé.
- **Indexation / valeur SEO locale** : pages indexées (constat via résultats de recherche). Valeur locale limitée : annuaire B2B national, pas de filtre par quartier, peu de trafic « ambulance Tétouan » ; l'option « lien vers site » semble payante, donc l'apport SEO sans souscription est incertain.
- **Décision recommandée** : **secondaire** — soumettre la fiche de base gratuite si le directeur le souhaite, sans option payante, sans en attendre un apport local majeur.

### 3.4 Allo212 (allo212.ma, redirection constatée depuis allo212.com) — secondaire

- **Existence et fonctionnement** : site en ligne ; `allo212.com` redirige vers `allo212.ma` (constat 21/12/2026). Plateforme marocaine de mise en relation (demandes de clients vers professionnels) avec un annuaire de professionnels, des annonces, l'emploi et des pages « métier + ville ». Pages dédiées **« Ambulance médicalisée à Tétouan »** (et région Tanger-Tétouan-Al Hoceïma, Martil, Asilah…), plus « Ambulance 212 » (ambulance privée, sortie d'hôpital, pompes funèbres, rapatriement). Interface et contenus en français et en arabe.
- **Intérêt pour une ambulance privée** : moyenne. Ce n'est pas un annuaire classique mais une **plateforme de captation de demandes** : le client décrit son besoin, laisse son numéro, des professionnels du secteur sont prévenus et le rappellent. Les pages « ambulance médicalisée Tétouan » sont des pages d'atterrissage sans liste d'entreprises nommées ni téléphones. Un annuaire de fiches existe par ailleurs (ex. fiches « professionnel/… » publiques, « TAMUDA TRAVEL » à Tétouan).
- **Fiche existante** : **aucune fiche TAMUDA INJAD** trouvée (recherche `site:allo212.ma` « TAMUDA », « Injad »). **Homonymes** : **Ambulance Haroune Injad** (Tanger — homonyme direct sur « Injad »), TAMUDA TRAVEL (Tétouan), Pharmacie Tamuda Bay (M'diq), Tamuda site historique (Tétouan), Sofitel Tamuda Bay. Risque de confusion modéré ; ne pas revendiquer ces fiches.
- **Procédure officielle** : côté professionnel, inscription via « **Devenir partenaire** » / « Rejoindre » : numéro de téléphone, métier, ville ; « **Profil vérifié avec vos papiers** » ; inscription gratuite ; ensuite le professionnel reçoit les demandes de son secteur et paie **un crédit par contact** (un crédit = un contact) uniquement quand le client lui confie le travail.
- **Gratuité / options payantes** : inscription pro **gratuite** ; **utilisation payante au contact** (crédits). Aucune grille de prix public consultée.
- **Documents obligatoires** : non détaillés publiquement ; la page mentionne une vérification « avec vos papiers » et un lien « Devenir partenaire » (formulaire non accessible sans compte).
- **Modification / suppression** : non documentées sur les pages publiques consultées.
- **Délais** : non précisés (vérification du profil).
- **Indexation / valeur SEO locale** : pages indexées (constat : pages ville/métier et fiches professionnelles). Valeur locale : plutôt captation de demandes et annuaire secondaire ; les pages « ambulance Tétouan » ne listent pas TAMUDA tant qu'elle n'y est pas inscrite ; le modèle au crédit rend le coût variable.
- **Décision recommandée** : **secondaire** — optionnel, uniquement si le directeur accepte le principe des crédits payants au contact ; aucune inscription gratuite « vitrine » n'est mise en avant.

### 3.5 Kompass Maroc (ma.kompass.com) — secondaire, faible priorité

- **Existence et fonctionnement** : site Kompass Maroc (réseau international B2B, données d'entreprises et solutions marketing/vente). **Limite d'audit** : `ma.kompass.com` bloque l'accès automatisé (réponse 403 / protection anti-robot) depuis l'environnement de travail ; les vérifications reposent sur des **résultats d'index publics du 21/12/2026** et non sur une consultation directe des pages.
- **Intérêt pour une ambulance privée** : faible à moyenne. Kompass est une base B2B internationale (fournisseurs, distributeurs, importateurs, exportateurs). Les catégories « Ambulances » trouvées pour le Maroc concernent des **distributeurs d'ambulances / équipements** (ex. ERAMEDIC), pas des services de transport sanitaire aux particuliers. Pour une activité locale B2C, l'intérêt est limité.
- **Fiche existante** : aucune fiche TAMUDA INJAD trouvée via l'index (`site:ma.kompass.com` « TAMUDA INJAD » → aucun résultat). Constat de recherche, non une preuve d'absence.
- **Homonymes / doublons** : résultats « ambulance » sur ma.kompass.com = sociétés françaises ou distributeurs ; aucun « Tamuda Injad ». Risque faible.
- **Procédure officielle** : sur les pages Kompass, bloc « **Enregistrer votre entreprise / Ajouter votre entreprise** » (« Votre entreprise est-elle référencée ? Enregistrer votre entreprise pour entrer dans notre réseau B2B international Kompass »). Le détail des étapes et des conditions n'a pas pu être consulté (protection anti-robot) : **à lire sur le site au moment de la saisie**.
- **Gratuité / options payantes** : aucune grille publique consultée ; Kompass commercialise des solutions B2B payantes (visibilité, données, marketing). **Ne rien souscrire sans conditions écrites.**
- **Documents obligatoires** : non vérifiables.
- **Modification / suppression** : non vérifiables.
- **Délais** : non vérifiables.
- **Indexation / valeur SEO locale** : pages Kompass indexées (constat), mais valeur locale faible pour Tétouan et pour un service de transport sanitaire.
- **Décision recommandée** : **secondaire — faible priorité** (voire à éviter en l'absence d'offre B2B ciblant les entreprises).

### 3.6 Charika.ma (Inforisk) — secondaire, veille

- **Existence et fonctionnement** : site en ligne (version arabe `ar.charika.ma` constatée). Plateforme d'information légale et financière sur les entreprises, éditée par **Inforisk SA** ; base de plus de **992 125 fiches** d'entreprises marocaines (données légales officielles, mises à jour quotidiennement selon le site) ; rapports payants (identité, bilans, dirigeants, historique, diagnostic financier) et service de surveillance.
- **Intérêt pour une ambulance privée** : faible pour le SEO local. Ce n'est pas un annuaire commercial : la fiche présente l'identité légale, l'activité déclarée, l'adresse, parfois le téléphone ; **pas de description commerciale, ni horaires, ni photos, ni site web** mis en avant comme dans un annuaire de proximité. Utile pour la crédibilité/transparence d'une entreprise, pas pour capter « ambulance Tétouan ».
- **Fiche existante** : **aucune fiche TAMUDA INJAD** trouvée (recherche `site:charika.ma` « TAMUDA INJAD »). **Homonymes très nombreux** : INJAD SECOURS (Casablanca, transport médical), INJAD AL MAGHRIB (transport sanitaire), INJAD ATLAS, TAMUDA FOOD INDUSTRIES, BETON TAMUDA, TAMUDA TRAVAUX, TETOUAN TAMUDA NEGOCE, CABINET TAMUDA D'INGENIERIE — **aucun n'est TAMUDA INJAD**.
- **Procédure officielle** : les fiches sont issues des données légales/registre ; aucun formulaire public « ajouter votre entreprise » n'a été trouvé sur les pages consultées. Chaque fiche comporte un lien « **Éditer les informations de cette entreprise** » (suggestion de correction). Si l'entreprise suit la procédure RC, elle devrait apparaître au fil des mises à jour (non vérifié sans identifiants).
- **Gratuité / options payantes** : consultation de la fiche d'identité **gratuite** ; **rapports payants** (ex. sur une fiche consultée le 21/12/2026 : Rapport Express 119 DH TTC, Rapport Gold 479 DH TTC avec promotion, Rapport Platinium 599 DH TTC, Rapport Ultimate 699 DH TTC) ; abonnement Analytix évoqué. **Aucune souscription ne se justifie pour le SEO local.**
- **Documents obligatoires** : aucun document fourni par l'entreprise pour la fiche de base ; correction via le formulaire « Éditer les informations » avec justificatif probable.
- **Modification / suppression** : lien « Éditer les informations de cette entreprise » ; pas de procédure de suppression décrite.
- **Délais** : mise à jour au fil du registre (quotidienne selon le site).
- **Indexation / valeur SEO locale** : pages indexées (constat). Valeur locale faible ; apport de crédibilité seulement.
- **Décision recommandée** : **secondaire (veille)** — vérifier la présence d'une fiche une fois les identifiants juridiques connus, sans action marketing ni achat de rapport.

---

## 4. Comparatif final

| Annuaire | Pertinence pour TAMUDA INJAD | Inscription gratuite ou payante | Documents nécessaires | Procédure | Délai estimé | Fiche actuelle | Risque de doublon | Valeur SEO locale | Décision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Telecontact.ma** | Forte | Formulaire sans paiement affiché ; gratuité non confirmée par un texte officiel le 21/12/2026 (à confirmer) ; options payantes facultatives sans prix public | Saisie : ICE (15 ch.), IF, patente, RC + ville RC, forme juridique, année, effectif, capital, dirigeant (nom, prénom, fonction, tél., e-mail) — pas de téléversement vu | Formulaire en 4 étapes `/ajouter-entreprise` → « Une société » → `/trouver/inscription_etablissement.php` | Non affiché ; mise en ligne par e-mail ; modération jusqu'à 48 h ouvrées | Aucune | Faible (chercher tél. 0667082907 + ICE avant) | Bonne (catégorie locale, pages indexées) | **Prioritaire** |
| **Welipro** | Bonne | Gratuite (« créer un compte, revendiquer et compléter est gratuit ») | E-mail professionnel @domaine (Gmail refusé) ; attestation ICE ; attestation RC modèle J < 3 mois ; mandat si non dirigeant | Compte → choisir l'entreprise → joindre les 2 justificatifs → vérification → compléter la fiche | ~2 jours ouvrés | Aucune | Faible (homonymes « Injad » à ne pas revendiquer) | Modérée à bonne (données légales, « fiche gérée par l'entreprise ») | **Prioritaire sous condition** (domaine + e-mail pro) |
| **Kerix.net** | Moyenne | Base 100 % gratuite (FAQ) ; options payantes (visibilité, logo, liens, mots-clés…) | Aucun document mentionné ; raison sociale, activité, coordonnées, description | Formulaire d'inscription ou e-mail à Kerix ; examen par l'équipe avant publication | Non précisé | Aucune | Faible (autres « Tamuda », pas « Tamuda Injad ») | Faible à moyenne (B2B, lien site peut-être payant) | **Secondaire** |
| **Allo212** | Moyenne | Inscription pro gratuite ; usage payant au contact (crédits : 1 crédit = 1 contact) | Non détaillés (« profil vérifié avec vos papiers ») | « Devenir partenaire » : téléphone, métier, ville | Non précisé | Aucune | Modéré (Ambulance Haroune Injad à Tanger, Tamuda Travel) | Moyenne (pages ville indexées, captation de demandes) | **Secondaire** |
| **Kompass Maroc** | Faible à moyenne | Non vérifiée (pas de grille publique consultée) ; solutions payantes B2B | Non vérifiables (site bloqué aux robots) | « Ajouter votre entreprise » sur `ma.kompass.com` ; conditions à lire sur place | Non vérifiable | Aucune (index) | Faible | Faible (B2B, équipements) | **Secondaire — faible priorité** |
| **Charika.ma** | Faible (SEO local) | Fiche de base gratuite ; rapports payants (119 à 699 DH TTC vus) | Aucun pour la fiche ; justificatif pour correction | Fiche issue du registre ; lien « Éditer les informations de cette entreprise » | Mise à jour au fil du registre | Aucune | Élevé sur « Tamuda »/« Injad » (homonymes nombreux, aucun TAMUDA INJAD) | Faible | **Secondaire (veille)** |

---

## 5. Risques de doublons et homonymes (synthèse)

- **Aucune fiche TAMUDA INJAD** trouvée sur les six plateformes le 21/12/2026 (constat de recherche, pas preuve d'absence).
- Avant chaque dépôt : rechercher **« TAMUDA INJAD »**, **« 0667082907 »**, **« 066 708 2907 »**, **« +212 667 082 907 »** et, si disponible, l'**ICE**. Utiliser la recherche par téléphone (Telecontact annuaire inversé) et la recherche par ICE (Welipro, Telecontact).
- **Homonymes / noms proches à ne jamais revendiquer** :
  - « Injad » : Ambulance Haroune Injad (Tanger, Allo212), INJAD SECOURS (Casablanca, Charika), INJAD AL MAGHRIB, INJAD ATLAS, AMBULANCE IMAD INJAD (Boujaâd), INJAD ZOUHAIR (Souk Sebt), INJAD HEALTHY LIFE (Laâyoune) — Welipro/Charika ;
  - « Tamuda » : Cabinet Tamuda d'Ingénierie (Kerix, Charika), Hôtel Sofitel Tamuda Bay & Spa (Kerix), Conserves Tam (Kerix), BETON TAMUDA, TAMUDA FOOD INDUSTRIES, TAMUDA TRAVAUX, TETOUAN TAMUDA NEGOCE (Charika), TAMUDA TRAVEL (Allo212), Pharmacie Tamuda Bay (Allo212) ;
  - Concurrents à Tétouan (à ne pas confondre, sans lien) : SAMUR, CMPF Ambulance, World Assistance Tétouan, SOS Tétouan (Telecontact) ; MTIOUA TRANSPORT ET ASSISTANCE, AFOURID ASSISTANCE, SOS TETOUAN (Welipro).
- Si une fiche existante est découverte sous TAMUDA INJAD : **la revendiquer / corriger**, ne jamais créer de doublon.

---

## 6. Décisions et documents réservés au directeur

La liste complète est dans `checklist-directeur-annuaires.md`. En résumé :
- documents juridiques : **dénomination juridique, forme juridique, ICE, IF, RC + ville, patente/taxe professionnelle, année de création, capital, effectif, identité du ou des dirigeants** ; pour Welipro : **attestation ICE + attestation RC modèle J (< 3 mois)** ;
- décision de créer/mettre à jour les fiches, **aucune option payante** (Telecontact, Kerix, Allo212, Charika, Kompass) ;
- achat du domaine `tamudainjad.com` et **création d'une adresse e-mail au domaine** (requis pour Welipro ; utile pour Apple) ;
- confirmation écrite des horaires 24h/24 7j/7, du point d'entrée exact, du CP 93030 ;
- calendrier : Telecontact d'abord, Welipro dès que l'e-mail au domaine existe ; Kerix et Allo212 optionnels ; Kompass et Charika en veille.

---

## 7. Limites de l'audit

1. **Kompass** : pages inaccessibles aux outils (protection anti-robot, réponse 403) ; constats via l'index de recherche seulement. Conditions, documents et délais « non vérifiés ».
2. **Welipro et Allo212** : crawl direct bloqué (403) pour Welipro ; informations obtenues via pages accessibles par extraction/analyse de contenu et résultats de recherche du 21/12/2026.
3. **Gratuité de Telecontact** : le formulaire ne demande pas de paiement mais aucune mention « gratuit » n'a été retrouvée sur les pages consultées le 21/12/2026 ; à confirmer auprès de l'éditeur avant soumission.
4. **Existence de fiches** : constats de recherche ; l'absence n'est jamais une preuve d'absence (vérifier par téléphone / ICE au moment du dépôt).
5. **Identifiants juridiques** : ICE, IF, RC, patente et dénomination juridique ne figurent dans aucun document du dépôt ; ils ne sont pas recherchés dans des sources non autorisées et restent à fournir par le directeur.
6. **Délais** : seuls Welipro (~2 jours ouvrés) et la modération Telecontact (48 h max pour les avis/comptes) sont documentés ; les autres plateformes n'annoncent pas de délai public.

---

*Document de préparation uniquement. Aucune inscription, aucun compte, aucune fiche, aucune revendication, aucune souscription, aucune modification du site, du dépôt ou du DNS.*
