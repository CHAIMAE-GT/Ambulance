# PHASE 2 — Rapport de clôture : prestations, canaux, présence locale, audit final

Date : 18 décembre 2026. Périmètre : lots 2.2 à 2.6 du plan PHASE 2 validé par hamza.
Branche : `phase2-execution` (empilée sur `doc-lot-2.2-audit`), **non fusionnée dans `main`** ; production inchangée (`main` = `19b2f8e`).

## 1. État de référence

- `main` = `19b2f8e` : 53 URL au sitemap (30 FR + 23 AR, soit 23 paires FR/AR et 7 pages FR seules), `check-live` 38/38, `postalCode` 93030, `geo` 35.567056, -5.370667.
- Branche `phase2-execution` : audit des lots 2.2 et 2.3 (commit `6ba66d7`), corrections de cohérence FR/AR et de lien interne (`ba11843`), dates `lastmod` (`d1364c0`), puis ce rapport et les documents de clôture.
- Preview Vercel : https://ambulancetamuda-git-phase2-execution-chama-f6af.vercel.app/ (accessible avec la connexion Vercel habituelle).
- Rien n'a été fusionné dans `main`, rien n'a été déployé en production, aucun compte externe créé, aucun achat.

## 2. Lot 2.2 — Prestations et horaires

### Ce que le site affirme, et où

| # | Libellé FR | Libellé AR | Pages FR / AR | Aussi dans |
| --- | --- | --- | --- | --- |
| 1 | Transport sanitaire | النقل الصحي | `/services/transport-sanitaire` · `/ar/services/transport-sanitaire` | JSON-LD `hasOfferCatalog`, menu, FAQ, `llms.txt` |
| 2 | Intervention 24h/24 – 7j/7 | التدخل 24 ساعة/24 – 7 أيام/7 | `/services/intervention-24h` · `/ar/services/intervention-24h` | idem |
| 3 | Accompagnement médical | المرافقة الطبية | `/services/accompagnement-medical` · `/ar/services/accompagnement-medical` | idem |
| 4 | Transfert hospitalier | النقل بين المؤسسات الاستشفائية | `/services/transfert-hospitalier` · `/ar/services/transfert-hospitalier` | idem |
| 5 | Urgences et secours | الحالات الطارئة والإنقاذ | `/services/urgences-secours` · `/ar/services/urgences-secours` | idem |

Horaires : `openingHoursSpecification` dans les JSON-LD FR (`src/lib/site.ts`) et AR (`src/lib/content-ar.ts`) — 7 jours, `00:00`–`23:59` ; page `/services/intervention-24h` (FR et AR), FAQ (« Quels sont les horaires annoncés ? » / « ما هي الأوقات المعلَن عنها؟ »), accueil, `__root.tsx`, article 12 (`ambulance-nuit-tetouan` FR et AR), `public/llms.txt` (« Horaires : 24h/24, 7j/7 »).
Occurrences dans `src/` et `public/` : « 24h/24 » 28, « 7j/7 » 16, « accompagnement médical » 22 (dont 1 commentaire de code).

### Vérifications FR / AR (lecture des données du dépôt et du HTML servi)

- 5 services des deux côtés, mêmes slugs, mêmes nombres de sections et de paragraphes (une seule différence trouvée, corrigée ci-dessous).
- 12 questions de FAQ FR et 12 AR, deux à deux correspondantes.
- Horaires identiques dans les deux JSON-LD (7 jours, 00:00–23:59) et dans les deux FAQ.
- Formulations prudentes conservées : l'entreprise « annonce » ; aucun délai d'arrivée, aucun tarif, aucun équipement, aucune qualification, aucune convention, aucun identifiant légal n'est publié.

### Corrections appliquées

- **Parité AR** : le paragraphe français de `/services/urgences-secours` renvoyant à l'article « Ambulance privée ou SAMU : qui appeler, quand ? » n'avait pas d'équivalent arabe. Ajout du paragraphe correspondant dans `src/lib/content-ar.ts` (même section « En résumé »).

### Ce qui n'a pas été modifié, et pourquoi

Les cinq libellés et les horaires 24h/24–7j/7 sont les informations publiées par l'entreprise sur son site, validées en production et reprises dans le dossier de validation (`docs/validation-metier-phase2.md`). L'audit ne trouve aucune contradiction interne ni aucune affirmation plus forte que ces informations : ils sont conservés tels quels. Aucune source écrite supplémentaire (conventions, équipements, qualifications, identifiants) n'existe dans le projet ; rien n'a été ajouté.

## 3. Lot 2.3 — Canaux officiels

- **WhatsApp** : `site.config.json` → `whatsappPhone` vide. Le composant `WhatsAppLink` (`src/components/blocks.tsx`) retourne `null` tant que le numéro est vide : **aucun lien `wa.me` n'est rendu** (vérifié sur 19 routes FR/AR, desktop et mobile : 0 lien WhatsApp).
- **Réseaux sociaux / `sameAs`** : aucun champ `sameAs` dans le JSON-LD FR ni AR ; aucune URL de réseau social dans le code.
- **Numéros trouvés sur Facebook** (`06 70 13 28 38`, `06 67 38 60 98`) : absents du site, non officiels — maintenus hors du site.
- **Liens téléphoniques** : 5 liens `tel:` distincts par page — les trois numéros officiels (`+212667082907`, `+212539962323`, `+212539965656`) et les numéros publics 15 et 141 —, vérifiés en desktop et mobile.
- **Activation future (quand un numéro officiel existera)** : renseigner `whatsappPhone` (format international) et le message dans `site.config.json` ; le bouton apparaît alors dans l'en-tête FR, la barre d'appel mobile et la page contact FR/AR. Le composant refuse un numéro qui n'a pas 8 à 15 chiffres. `sameAs` ne sera ajouté qu'avec une URL officielle confirmée.
- Aucun compte créé, aucune inscription, rien activé.

## 4. Lot 2.4 — Google Business Profile

- **Vérification d'existence (18/12/2026)** : aucune fiche « TAMUDA INJAD » visible dans les recherches publiques FR/AR ; les résultats renvoient des publications Facebook de comptes personnels et des ambulances d'autres villes. C'est un constat de recherche, pas une preuve d'absence : la vérification définitive se fait dans Google Maps avec le compte Google de l'entreprise.
- **Kit prêt** : `docs/google-business-profile-kit.md` — NAP exact, catégorie, descriptions FR/AR (sans chiffre ni promesse), services, zone (Tétouan seule ; Martil/M'diq/Fnideq hors zone desservie), photos réelles du site, procédure de création/revendication/vérification, contrôle de cohérence avec le site et le JSON-LD.
- **Actions qui restent à hamza** : vérifier l'existence d'une fiche depuis son compte Google ; si elle existe, la revendiquer plutôt que d'en créer une seconde ; sinon la créer sous son compte ; réaliser la vérification si Google la demande ; valider les textes FR/AR.
- **Après publication** : ajouter le lien de la fiche dans `sameAs` (branche dédiée, tests, Preview) et contrôler NAP site ↔ fiche.

## 5. Lot 2.5 — Annuaires professionnels

Étude dans `docs/annuaires-locaux-maroc.md` :

- **telecontact.ma** (pages jaunes du Maroc, groupe Edicom, plus de 270 000 professionnels) : enregistrement de base annoncé gratuit ; options de valorisation payantes, facultatives et non souscrites. Priorité 1.
- **Kompass Maroc** (`ma.kompass.com`) : base B2B, 5 875 entreprises « services aux entreprises » ; fiche à créer ou revendiquer selon les conditions du site. Priorité 2.
- **Kerix.net** : annuaire professionnel marocain (accès gratuit) ; fiche à vérifier. Priorité 3.
- À écarter : annuaires généralistes sans vérification, inscriptions en masse, liens payants artificiels.
- NAP prêt à coller, identique au JSON-LD. **Aucune inscription ni compte créé** ; aucune souscription payante sans accord écrit. Les conditions et éventuels frais devront être lus sur la page d'inscription au moment de l'action.

## 6. Lot 2.6 — Audit final des 53 URL

### Méthode

Crawl complet de la production (`main` = `19b2f8e`) et du build local de la branche (`phase2-execution`) : statut HTTP, `<title>`, meta description, canonical, hreflang, H1, `lang`/`dir`, JSON-LD (validité, types, valeurs du `LocalBusiness`), liens internes, robots.txt, sitemap.xml (URL et alternates), redirections, pages 404, recherche de mentions non confirmées.

### Résultats (production, 53 URL)

| Contrôle | Résultat |
| --- | --- |
| Statut HTTP | 53/53 en 200 |
| H1 | 1 H1 unique sur les 53 pages |
| Canonical | exact sur les 53 pages, sur l'origine du site |
| hreflang | réciproques sur les 23 paires FR/AR (`fr-MA`, `ar-MA`, `x-default`) ; 138 balises `xhtml:link` au sitemap ; 0 écart tête ↔ sitemap |
| `lang` / `dir` | `fr`/`ltr` sur les pages FR ; `ar`/`rtl` sur les 23 pages AR |
| `title` / description | uniques sur les 53 pages, aucune description vide |
| JSON-LD | valide sur les 53 pages ; 1 seul `LocalBusiness` par page (8 pages porteuses : `/`, `/a-propos`, `/contact`, `/avis`, `/zone-intervention`, `/ar`, `/ar/contact`, `/ar/avis`) |
| NAP du `LocalBusiness` | nom TAMUDA INJAD, 3 téléphones, e-mail, `postalCode` 93030, `geo` 35.567056 / -5.370667, horaires 7 jours, 5 offres au `hasOfferCatalog`, `areaServed` Tétouan (تطوان en AR) |
| Pages services (10) | `Service` + `FAQPage` + `BreadcrumbList` + `WebPage` |
| Articles (24) | `Article` + `FAQPage` + `WebPage`, `inLanguage` `fr-MA` / `ar-MA` |
| Liens internes | 55 liens uniques testés : 1 pointait vers une redirection (`/tarifs-devis`), corrigé ; 0 lien cassé |
| Sitemap / robots.txt | 53 URL, 53 `lastmod`, 138 alternates ; robots.txt avec `Sitemap:` et `Disallow: /admin`, `/api/` |
| Redirections | `/AR`, `/Ar`, `/aR` → 301 `/ar` ; `/temoignages` → 301 `/avis` ; `/tarifs-devis` → 301 `/contact` ; anciennes pages services → 301 vers la bonne prestation ; casse et slash normalisés |
| Erreurs | `/page-qui-nexiste-pas`, `/blog/article-inexistant`, `/wp-login.php`, `/.env`, `/admin` → 404 |
| Mentions non confirmées | aucun montant, aucun délai, aucune certification, aucun avis, aucune zone garantie trouvés sur les 53 pages |
| Cohérence FR/AR | services, FAQ, horaires, téléphones et adresse alignés après correction |

### Anomalies relevées et corrigées sur la branche

1. **`/ar/avis`** utilisait le JSON-LD `LocalBusiness` français (`businessJsonLd`) au lieu de la version arabe (`businessJsonLdAr`) → corrigé (`src/routes/_site/ar/avis.tsx`).
2. **Page `/ambulance-fnideq`** : un lien de FAQ pointait vers `/tarifs-devis`, redirigé en 301 vers `/contact` (lien interne vers une redirection) → pointe directement sur `/contact`.
3. **`/ar/services/urgences-secours`** : paragraphe de renvoi à l'article blog présent en FR, absent en AR → ajouté.
4. Dates `lastmod` des trois pages modifiées passées au 18/12/2026 (`seo-pages.json`).

### Points restant ouverts (aucune correction possible sans information ou action externe)

| Point | Statut | Ce qu'il faut |
| --- | --- | --- |
| Provenance officielle du code postal 93030 | Document de la propriétaire fourni ; source Barid Al-Maghrib non vérifiée | Confirmation écrite ou page officielle |
| Point d'entrée exact du GPS 35.567056, -5.370667 | Cohérent avec l'avenue Hassan II / Riad Ouchak ; entrée de l'Immeuble Mtalssi non confirmée par une source publique | Vérification sur place (photo de la porte) |
| Google Business Profile | Aucune fiche visible ; existence à vérifier depuis le compte Google | Compte Google et action de hamza (voir lot 2.4) |
| `telecontact.ma` et autres annuaires | Aucune fiche trouvée ; rien créé | Accord et compte ou validation de hamza (voir lot 2.5) |
| Numéro WhatsApp et profils sociaux officiels | Aucun connu | Communication des valeurs (lot 2.3) |
| Équipements, qualifications, conventions, identifiants légaux | Non communiqués ; rien publié (conforme) | Documents écrits si l'entreprise veut les afficher |
| `sameAs` | Vide | URL officielle de la fiche Google ou d'un profil |

## 7. Conclusion

Le site est cohérent sur les 53 URL : NAP unique et exact, JSON-LD valide sans doublon, hreflang réciproque, canonicals exacts, sitemap et robots corrects, aucune mention non confirmée, aucune page orpheline ou cassée. Les trois anomalies internes trouvées sont corrigées sur la branche `phase2-execution`, qui reste à valider et à fusionner. Les points ouverts relèvent d'une confirmation externe (code postal officiel, entrée GPS, GBP, annuaires, WhatsApp, réseaux) ; ils ne bloquent pas la clôture technique de la PHASE 2.

Voir aussi : `docs/validation-metier-phase2.md` (tableau mis à jour), `docs/google-business-profile-kit.md`, `docs/annuaires-locaux-maroc.md`, `docs/phase3-plan-execution.md` (plan PHASE 3).
