# Validation métier — PHASE 2 : tableau des informations commerciales

Dernière mise à jour : 18 décembre 2026 (17 h 25 heure de Paris).

Document de travail de la PHASE 2. Il recense chaque information commerciale publiée sur le site, sa source, son niveau de fiabilité et ce qui reste à confirmer. **Aucune information non confirmée n'est publiée ou modifiée** ; chaque réponse de l'entreprise est consignée avec sa date et sa source.

## Méthode

- Une ligne par information ; la valeur indiquée est celle réellement servie en production au 18 décembre 2026 (code et pages en ligne).
- Les sources sont identifiées (S1 à S8 ci-dessous) ; une information trouvée sur Internet n'est jamais considérée comme officielle.
- **Niveau de fiabilité** :
  - **Confirmée** : écrite par l'entreprise (S1) ou décidée par elle (S2) ;
  - **Déclarée** : publiée sur le site, jamais reconfirmée par l'entreprise ;
  - **Non sourcée / approximative** : valeur posée par défaut, à confirmer ;
  - **Trouvée en ligne** : non officielle ;
  - **Inconnue** : aucune donnée.

## Sources disponibles

| ID | Source | Ce qu'elle établit | Limite |
| --- | --- | --- | --- |
| S1 | Brief client écrit du 15/12/2026 (message 19831472) | Nom, activité (« ambulance et transport sanitaire »), ville, adresse complète, trois téléphones, e-mail | Ne dit rien des services détaillés, des horaires, du code postal, du GPS, des réseaux |
| S2 | Décision de l'entreprise du 18/12/2026 (message 21749445 « Les 3 villes au cas par cas ») | Martil, M'diq, Fnideq étudiées au cas par cas, sans zone garantie | Ne fixe pas de trajets types |
| S3 | Site en production (pages, JSON-LD, `llms.txt`) | Ce qui est actuellement publié, y compris le NAP | Décrit l'existant, pas une confirmation de l'entreprise |
| S4 | Dépôt (`src/lib/site.ts`, `src/lib/content-ar.ts`, `src/lib/local-cities.ts`, `src/lib/blog.ts`, `site.config.json`) | Valeur exacte des champs et commentaires internes | Certaines valeurs ont été posées par défaut |
| S5 | Recherches publiques du 18/12/2026 (recherches web FR/AR, `site:telecontact.ma`) | Ce qui est visible en ligne : rien d'officiel pour TAMUDA INJAD ; publications Facebook tierces avec deux numéros différents | Un constat de recherche n'est pas une preuve d'absence ; les réseaux sociaux ne sont pas officiels |
| S6 | Audit PHASE 2 du 18/12/2026 (document joint à la conversation de la tâche) | Constats NAP, JSON-LD, présence en ligne, brouillons GBP FR/AR | Aucune modification de contenu |
| S7 | Photos réelles fournies par l'entreprise (17/12) | Matériel visible (pousse-seringue, moniteur, OxyMag, sac de secours, colliers cervicaux, tensiomètre) | Ne constitue pas une liste d'équipements contractuelle |
| S8 | Comptes Google / Vercel / Search Console / GA4 | — | Non accessibles : aucune vérification possible depuis le poste de travail |
| S9 | Message de hamza du 18/12/2026 (message 21783457) | Adresse confirmée par la propriétaire ; document de correspondance des codes postaux de la propriétaire (ligne `TETOUAN \| IMMEUBLE MTALSSI \| 93030` ; entrée distincte `RESIDENCE MTALSI \| 93020`) ; coordonnées GPS proposées 35.567056, -5.370667 (DMS `35°34'01.4"N 5°22'14.4"W`) | Document interne fourni par la propriétaire : la provenance officielle (Barid Al-Maghrib) reste à confirmer ; coordonnées proposées, entrée à confirmer |

## Tableau de validation

| # | Information | Valeur actuellement utilisée | Source disponible | Fiabilité | Confirmation nécessaire | Impact SEO | Action proposée |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nom de l'entreprise | **TAMUDA INJAD** (pied de page, mentions, JSON-LD, `llms.txt`) | S1, S3 | Confirmée | Non (sauf changement) | Élevé (entité, NAP) | Aucune modification |
| 2 | Activité / catégorie | « Transport sanitaire privé », JSON-LD `LocalBusiness` + `EmergencyService` ; catégorie GBP proposée : « Service d'ambulance » | S1, S3, S6 | Confirmée pour l'activité ; catégorie GBP = recommandation | Oui pour le choix de la catégorie GBP | Élevé | Confirmer la catégorie au moment de la fiche Google |
| 3 | Adresse | **Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan, Maroc** (pied de page, contact FR/AR, mentions, JSON-LD, `llms.txt`) | S1, S3, S9 | **Confirmée par la propriétaire** (18/12/2026) | Non (sauf changement) | Élevé (NAP) | Aucune modification |
| 4 | Code postal | **93030** (JSON-LD FR et AR depuis le 18/12/2026) | S9 : document de correspondance des codes postaux fourni par la propriétaire, ligne `TETOUAN \| IMMEUBLE MTALSSI \| 93030` (entrée distincte `RESIDENCE MTALSI \| 93020` à ne pas confondre) | **Correspondance exacte dans le document fourni ; source officielle (Barid Al-Maghrib) à confirmer** | **OUI** : confirmer la provenance officielle (`codepostal.ma` / bureau de poste) | Moyen (NAP, cohérence GBP) | Appliqué en production le 18/12/2026 (`39c4978`) ; confirmer la provenance officielle pour clore le point |
| 5 | Coordonnées GPS | **35.567056, -5.370667** (JSON-LD FR et AR depuis le 18/12/2026 ; DMS `35°34'01.4"N 5°22'14.4"W`) | S9 : coordonnées proposées par la propriétaire via hamza ; DMS et décimal concordants | **Proposée** — cohérente avec le secteur Avenue Hassan II / Riad Ouchak (6 m du bord sud de la chaussée, ~130 m du jardin Riyad Al Ochak, ~260 m de l'ancien point provisoire) ; **emplacement exact de l'entrée non confirmé par une source publique** | **OUI** : confirmer sur place que le point est la porte de l'Immeuble Mtalssi (N° 2) | Moyen (Maps, itinéraires) | Appliqué en production le 18/12/2026 (`39c4978`) ; confirmer le point d'entrée sur place |
| 6 | Repère d'accès / position exacte | Carte centrée sur « Avenue Hassan II, Riad Ouchak » ; FAQ : l'immeuble n'est pas un point distinct dans les données cartographiques publiques | S3, S4 | Moyenne | Souhaitable | Faible à moyen (UX) | Préciser le repère (entrée, étage, local) si l'entreprise veut l'afficher |
| 7 | Zone déclarée (`areaServed`) | **Tétouan uniquement** (JSON-LD LocalBusiness et Service, `llms.txt`) | S2, S3 | Validée (décision) | Non — **ne pas élargir sans validation** | Élevé | Aucune modification ; maintenir |
| 8 | Communes côtières | **Martil, M'diq, Fnideq : « au cas par cas, sans zone garantie »** (pages villes FR, article 7 FR/AR, `llms.txt`) | S2, S3 | Validée (décision du 18/12) | Non | Moyen | Aucune modification ; contrôle à chaque nouveau contenu |
| 9 | Prestation « Transport sanitaire » | Nommée (menu, page `/services/transport-sanitaire`, JSON-LD `hasOfferCatalog`, `llms.txt`) | S3, S4 ; pas de confirmation écrite dédiée | **Déclarée**, à reconfirmer | **OUI** | Élevé (prestation cœur) | Audité le 18/12/2026 (lot 2.2) : libellé et cohérence FR/AR vérifiés, conservé → `docs/phase2-rapport-cloture.md` |
| 10 | Prestation « Intervention 24h/24 – 7j/7 » | Nommée (page `/services/intervention-24h`, JSON-LD, `llms.txt`) | S3, S4 | **Déclarée**, à reconfirmer | **OUI** | Élevé | Audité le 18/12/2026 : libellé identique FR/AR, horaire 24h/24–7j/7 partout, conservé → rapport de clôture |
| 11 | Prestation « Accompagnement médical » | Nommée (page `/services/accompagnement-medical`) ; l'ancienne URL `/services/transport-medicalise` redirige vers cette page | S3, S4 | **Déclarée**, à reconfirmer ; libellé « transport médicalisé » ou autre possible | **OUI** | Élevé | Audité le 18/12/2026 : libellé « accompagnement médical » conservé (aucun autre terme dans les sources) → rapport de clôture |
| 12 | Prestation « Transfert hospitalier » | Nommée (page `/services/transfert-hospitalier`, JSON-LD, `llms.txt`) | S3, S4 | **Déclarée**, à reconfirmer | **OUI** | Moyen à élevé | Audité le 18/12/2026 : libellé FR/AR cohérent, conservé → rapport de clôture |
| 13 | Prestation « Urgences & secours » | Nommée (page `/services/urgences-secours`, cadre d'intervention + renvoi 15/141) | S3, S4 | **Déclarée**, à reconfirmer | **OUI** | Moyen | Audité le 18/12/2026 : libellé cohérent FR/AR, renvoi 15/141 présent → rapport de clôture ; paragraphe AR manquant ajouté |
| 14 | Autres prestations | Aucune autre présentée ; le site dit « rien d'autre n'est présenté comme une offre confirmée » | S3, S4 | n/a (par prudence) | **OUI** : une autre prestation réelle à nommer ? | Moyen | Audité le 18/12/2026 : aucune autre prestation présentée ; rien ajouté → rapport de clôture |
| 15 | Équipements / qualifications / certifications | Aucun texte ne les nomme ; photos réelles de l'habitacle avec alt descriptifs (pousse-seringue, moniteur, OxyMag, sac de secours, colliers cervicaux, tensiomètre) | S7 (photos fournies), S3 | Photos : réelles ; aucune certification alléguée | OUI si un texte doit nommer un équipement ou une qualification | Faible à moyen | Audité le 18/12/2026 : aucun équipement/qualification nommé ; alt descriptifs des photos réelles conservés → rapport de clôture |
| 16 | Horaires | **24h/24, 7j/7** : JSON-LD (tous les jours 00:00–23:59), page `/services/intervention-24h`, FAQ, articles 7/11/12, `llms.txt` | S3, S4 | **Déclarée**, jamais reconfirmée officiellement | **OUI, explicitement** | Élevé (GBP, promesse, confiance) | Audité le 18/12/2026 : 24h/24–7j/7 cohérent (JSON-LD FR/AR, page intervention, FAQ, article 12, `llms.txt`), conservé → rapport de clôture |
| 17 | Téléphone mobile | **+212 667 082 907** (`066 708 2907`) | S1, S3 | Confirmé | Non ; préciser s'il est le **numéro principal** pour GBP | Élevé | Aucune modification ; désigner le numéro principal pour la fiche Google |
| 18 | Deux téléphones fixes | **+212 539 962 323** (`0539 96 23 23`) et **+212 539 965 656** (`0539 96 56 56`) | S1, S3 | Confirmés | Non | Élevé | Aucune modification |
| 19 | Numéros trouvés sur Facebook | **06 70 13 28 38** et **06 67 38 60 98** — publications Facebook de comptes personnels (« شركة تمودة إنجاد – تطوان »), par ex. `facebook.com/tarik.abattouy.35/videos/…` et `facebook.com/rby.abw.zyd.406702/posts/…` | S5 | **Trouvés en ligne — non officiels** | **OUI** : ceux de l'entreprise ou de tiers ? | Moyen (risque de confusion) | **Ne pas intégrer** ; si ce sont ceux de l'entreprise, le dire ; sinon voir pour un signalement/correction (action externe, accord requis) |
| 20 | E-mail | **tamuda.injad@gmail.com** (contact, mentions, JSON-LD, `llms.txt`) | S1, S3 | Confirmé | Non | Moyen | Aucune modification ; adresse professionnelle = PHASE 6 |
| 21 | WhatsApp | **Aucun** : `whatsappPhone` vide dans `site.config.json` → lien masqué | S4 | n/a (absent) | **OUI** : numéro officiel ? | Moyen (conversion) | Ne rien activer avant confirmation → lot 2.3 |
| 22 | Réseaux sociaux officiels | **Aucun** : `sameAs` vide ; aucune page officielle trouvée dans les recherches du 18/12 | S3, S4, S5 | **Inconnue** (constat de recherche, pas preuve d'absence) | **OUI** : liens officiels ? | Moyen à élevé (entité) | Donner les liens officiels s'ils existent ; sinon créer une page avec accord puis renseigner `sameAs` → lot 2.3 |
| 23 | Google Business Profile | **Aucune fiche visible** dans les recherches publiques ; non vérifiable sans compte Google | S5, S6, S8 | **Inconnue / non vérifiée** | **OUI** : fiche existante ? qui la gère ? accord pour créer/revendiquer ? | Très élevé (pack local, Maps) | Vérifier avec le compte Google, puis créer ou revendiquer au NAP exact → lot 2.4 |
| 24 | `telecontact.ma` et annuaires | **Aucune fiche trouvée** (`site:telecontact.ma TAMUDA INJAD` : aucun résultat) | S5 | Constat de recherche | **OUI** : accord pour créer une fiche ? | Moyen | Créer au NAP exact après accord → lot 2.5 |
| 25 | Avis clients | **Aucun avis publié** ; système inactif (base Postgres et jeton non configurés) | S3, S4 | Conforme (aucun faux avis) | n/a | Moyen (confiance) | Ne rien inventer ; conditions d'activation = PHASE 4 |
| 26 | Prix, délais, statistiques | **Aucun publié** (vérifié) | S3, S4 | Conforme | n/a | — | Maintenir l'absence ; aucun barème, délai ni chiffre sans source écrite |
| 27 | Prise en charge, remboursement, conventions | Le site n'affirme rien (pas de barème, pas de remboursement promis ; FAQ : « le site ne dit rien d'un remboursement, d'une assurance ou d'une convention ») | S3, S4 | Conforme par prudence | **OUI** : une convention existe-t-elle à mentionner ? | Moyen | Si oui, fournir le document écrit avant toute mention ; sinon ne rien écrire |
| 28 | Identifiants légaux (immatriculation, identifiant fiscal, agrément) | **Absents** ; les mentions légales indiquent qu'ils n'ont pas été communiqués | S3, S4 | Absent volontairement | **OUI** (facultatif) | Faible (SEO) ; confiance | Si fournis, compléter les mentions légales ; sinon laisser tel quel |
| 29 | Domaine | Site sur `ambulancetamuda.vercel.app` ; `tamudainjad.com` disponible (WHOIS + RDAP du 18/12 à 14 h 35 UTC) | S5 (WHOIS) | Vérifié à cet instant | PHASE 6 — rien maintenant | Moyen (futur) | Ne rien acheter ; revérifier au moment prévu en PHASE 6 |
| 30 | E-mail professionnel | **Inexistant** | S1, S8 | n/a | PHASE 6 | — | Ne rien créer ; ne pas supprimer le Gmail tant que la nouvelle adresse n'est pas opérationnelle |

## Réponses de l'entreprise (journal)

| Date | Point | Réponse | Source | Suite donnée |
| --- | --- | --- | --- | --- |
| 15/12/2026 | Identité, adresse, téléphones, e-mail | Nom TAMUDA INJAD ; Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan ; 066 708 2907 ; 0539 96 23 23 ; 0539 96 56 56 ; tamuda.injad@gmail.com | Brief écrit (message 19831472) | Publié sur le site (adresse, trois numéros, e-mail) |
| 18/12/2026 | Martil / M'diq / Fnideq | Demandes étudiées au cas par cas, sans zone garantie | Message 21749445 | Pages villes conservées ; article 7 FR/AR publié ; `areaServed` = Tétouan |
| 18/12/2026 | Adresse | Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan — confirmée par la propriétaire | Message 21783457 | Inchangée sur le site ; statut « confirmée par la propriétaire » |
| 18/12/2026 | Code postal | **93030 proposé** — document de correspondance des codes postaux de la propriétaire, ligne `TETOUAN \| IMMEUBLE MTALSSI \| 93030` (entrée distincte `RESIDENCE MTALSI \| 93020`) | Message 21783457 | Documenté ; source officielle à confirmer ; **appliqué en production le 18/12/2026 (`39c4978`)** |
| 18/12/2026 | Coordonnées GPS | **35.567056, -5.370667 proposé** — `35°34'01.4"N 5°22'14.4"W` | Message 21783457 | Documenté ; cohérence géographique partielle, entrée exacte à confirmer ; **appliqué en production le 18/12/2026 (`39c4978`)** |

## Questions en attente

1. Code postal : confirmer la provenance officielle de `93030` (`codepostal.ma` ou bureau de poste). GPS : confirmer sur place que `35.567056, -5.370667` est la porte de l'Immeuble Mtalssi (N° 2).
2. Prestations et horaires : audités et vérifiés le 18/12/2026 (lot 2.2) — libellés et 24h/24–7j/7 conservés ; une confirmation écrite dédiée reste souhaitable si l'entreprise veut modifier un libellé.
3. Numéros Facebook `06 70 13 28 38` et `06 67 38 60 98` : ceux de l'entreprise ou de tiers ?
4. WhatsApp : un numéro officiel existe-t-il ? Lequel ?
5. Réseaux sociaux : des profils officiels existent-ils (liens) ?
6. Google Business Profile : une fiche existe-t-elle (qui la gère) ? Sinon, accord pour la créer et sur quel compte Google ?
7. `telecontact.ma` : accord pour créer une fiche au NAP exact ?
8. Facultatif : conventions ou prises en charge à mentionner ? identifiants légaux (immatriculation, IF, agrément) à publier dans les mentions ?

## Lots de la PHASE 2

| Lot | Objet | État au 18/12/2026 |
| --- | --- | --- |
| 2.0 | Document de validation métier (ce document) | Fusionné dans `main` le 18/12/2026 (`cd9d686`) |
| 2.1 | Code postal et GPS exacts (`src/lib/site.ts`, `src/lib/content-ar.ts`) | Appliqué en production le 18/12/2026 (`39c4978`) : `postalCode` 93030 et `geo` 35.567056, -5.370667 dans les JSON-LD FR/AR ; restent à confirmer la provenance officielle du code postal et le point d'entrée |
| 2.2 | Prestations et horaires | Audit et vérifications FR/AR faits le 18/12/2026 ; une correction AR (paragraphe manquant) sur la branche `phase2-execution` ; libellés et horaires conservés (cohérents, aucune contradiction) ; voir `docs/phase2-rapport-cloture.md` |
| 2.3 | Canaux officiels : WhatsApp, réseaux sociaux, `sameAs` | Vérifié le 18/12/2026 : WhatsApp masqué (`whatsappPhone` vide), `sameAs` absent, numéros Facebook hors site, liens `tel:` OK ; rien activé ; voir `docs/phase2-rapport-cloture.md` |
| 2.4 | Google Business Profile | Kit prêt (`docs/google-business-profile-kit.md`) ; aucune fiche visible le 18/12/2026 ; création/revendication par hamza avec son compte Google |
| 2.5 | `telecontact.ma` et annuaires | Étude prête (`docs/annuaires-locaux-maroc.md`) : telecontact.ma, Kompass Maroc, Kerix.net ; aucune inscription créée |
| 2.6 | Contrôle final NAP / SEO local (lecture seule) | Audit des 53 URL fait le 18/12/2026 : 3 anomalies internes corrigées sur la branche `phase2-execution` ; rapport dans `docs/phase2-rapport-cloture.md` |

## Lot 2.1 — localisation : vérifications du 18 décembre 2026

### Statuts de validation

| Information | Valeur proposée | Statut exact | Ce qui manque |
| --- | --- | --- | --- |
| Adresse | Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan, Maroc | **Communiquée et confirmée par la propriétaire** | Rien |
| Code postal | **93030** | **Correspondance exacte dans le document fourni par la propriétaire** (ligne `TETOUAN \| IMMEUBLE MTALSSI \| 93030` ; ne pas confondre avec `RESIDENCE MTALSI \| 93020`) ; **source officielle à confirmer** | Preuve de la provenance officielle (Barid Al-Maghrib / `codepostal.ma` ou bureau de poste) |
| Coordonnées GPS | **35.567056, -5.370667** (`35°34'01.4"N 5°22'14.4"W`) | **Coordonnées proposées** ; cohérentes avec le secteur Avenue Hassan II / Riad Ouchak ; **emplacement exact de l'entrée de l'immeuble à confirmer** | Confirmation sur place que le point est la porte de l'Immeuble Mtalssi (N° 2) |

Les trois éléments n'ont pas le même niveau de vérification : l'adresse est confirmée par la propriétaire ; le code postal repose sur un document interne (provenance officielle à vérifier) ; le GPS est une proposition dont l'entrée reste à confirmer.

**Mise en œuvre (18/12/2026)** : `postalCode` et `geo` ont été appliqués en production après validation de hamza (`main` `39c4978`, branche `code-lot-2-1-localisation` fusionnée en fast-forward). Contrôle des 53 URL de production : les 8 pages `LocalBusiness` portent `"postalCode":"93030"` et `"latitude":35.567056,"longitude":-5.370667`, aucune ancienne valeur (`93000`, `35.5685`, `-5.3684`) ne subsiste, JSON-LD valide, `check-live` 38/38.

### Vérification géographique du point proposé (18/12/2026)

Méthodes : concordance DMS ↔ décimal ; géocodage inverse OpenStreetMap (Nominatim / Photon, données OSM) ; données OSM autour du point ; ouverture du point dans Google Maps ; recherche Google Maps de l'adresse « Imm. Mtalssi, Avenue Hassan II, Tétouan » ; calculs de distance.

- **DMS ↔ décimal** : `35°34'01.4"N = 35.567056` et `5°22'14.4"W = -5.370667` — concordance exacte.
- **OpenStreetMap** : le point est dans Tétouan (quartier Médina), à ~6 m du centre de la chaussée taguée « Boulevard Hassan II » (OSM nomme la voie « Boulevard Hassan II » là où l'adresse et Google utilisent « Avenue Hassan II / Av. Hassan II »). Le point est sur le bord sud de la voie.
- **Distance** : ~131 m du point OSM « Riyad Al Ochak » (jardin/park), ~260 m au sud-ouest de l'ancien point provisoire `35.5685, -5.3684` (centre-ville). Le point n'est pas dans le jardin Riyad Al Ochak.
- **Google Maps** : à ces coordonnées, le repère n'est rattaché à aucun lieu nommé (Plus code `HJ8H+RPG Tétouan`) ; la recherche « Imm. Mtalssi, Avenue Hassan II, Tétouan » ne retourne aucune fiche « Immeuble Mtalssi » (homonymes affichés : « Imm. Solymar, 15 Av. Hassan II, Tétouan 93000 », « IMM.YASSAMINE », « logement social mtalsi »…).
- **Limite explicite** : aucune source publique ne permet de confirmer que ce point précis est la porte de l'Immeuble Mtalssi (N° 2). Les coordonnées sont **retenues comme proposées** ; l'entrée exacte reste à confirmer (photo de la porte avec le repère, ou vérification sur place au seuil).
- **Constat à recouper pour le code postal** : OpenStreetMap indique `93013` comme code postal du tronçon, et les suggestions Google Maps affichent `93000` pour des adresses « Av. Hassan II » — deux sources non officielles et divergentes, qui ne remplacent pas le document de la propriétaire (93030) ni la vérification Barid Al-Maghrib.

### Audit SEO local — où ces informations sont utilisées

| Élément | Fichier(s) | État actuel |
| --- | --- | --- |
| `PostalAddress.postalCode` (FR) | `src/lib/site.ts` (~ligne 869, `businessJsonLd`) | `"93000"` — à passer à `93030` après autorisation |
| `PostalAddress.postalCode` (AR) | `src/lib/content-ar.ts` (~ligne 784, `businessJsonLdAr`) | `"93000"` — même modification à prévoir |
| `geo.latitude` / `geo.longitude` (FR) | `src/lib/site.ts` (~ligne 874) | `35.5685` / `-5.3684` — provisoire ; à passer à `35.567056` / `-5.370667` après autorisation |
| `geo.latitude` / `geo.longitude` (AR) | `src/lib/content-ar.ts` (~ligne 787) | idem |
| `streetAddress` / `addressLocality` / `addressRegion` | `src/lib/site.ts` (JSON-LD FR), `src/lib/content-ar.ts` (JSON-LD AR) | conformes et identiques ; adresse française et arabe cohérentes |
| Adresse affichée (pied de page, contact FR/AR, mentions, FAQ, `llms.txt`) | via `company` (`src/lib/site.ts` ligne 43) et `content-ar.ts` | aucune coordonnée ni code postal visible sur les pages — pas de modification prévue |
| Liens de carte (`directionsUrl`, `mapEmbedUrl`) | `src/lib/site.ts` (~lignes 55-65) | requêtes par l'adresse en texte, pas par coordonnées — inchangés |
| Métadonnées `geo.placename` / `geo.region` | `src/lib/site.ts` (~lignes 804-805) | « Tétouan » / « MA-01 » — inchangées |
| `LocalBusiness` JSON-LD rendu sur | `/`, `/contact`, `/a-propos`, `/avis`, `/zone-intervention` ; en AR `/ar`, `/ar/contact`, `/ar/avis` | pas de doublon ; pas de modification architecturale prévue |

**Incohérences relevées** : aucune autre occurrence de `93000` ni de `35.5685 / -5.3684` dans le code ou les pages (vérifié par recherche dans `src/`, `public/`, `docs/`). Point d'attention sans urgence : `/ar/avis` utilise le JSON-LD français (`businessJsonLd`) et non `businessJsonLdAr` — à examiner hors lot 2.1.

**Recommandations (à faire seulement après ton autorisation, dans le lot 2.1 code)** :

1. Remplacer `postalCode` et `geo` dans les **deux** fichiers (`site.ts` et `content-ar.ts`) pour garder FR et AR identiques ; mettre à jour le commentaire « centre de Tétouan ».
2. Vérifier après déploiement que le JSON-LD des pages concernées (FR/AR) porte les nouvelles valeurs et reste valide ; `check-live` 38/38.
3. Quand la fiche Google Business Profile existera (lot 2.4), reprendre exactement le même code postal et le même point (ou le point ajusté sur l'entrée) pour la cohérence NAP.
4. Ne pas ajouter de coordonnées dans le texte visible des pages (la carte et les itinéraires restent basés sur l'adresse).

## Lot 2.2 — audit préalable (lecture seule) du 18 décembre 2026

Constat : `main` = `19b2f8e`, 53 URL en production, site inchangé. Aucun code modifié. L'audit recense ce que le site affirme aujourd'hui sur les prestations, les horaires, les équipements et les conventions, pour que l'entreprise confirme ou corrige.

### Les cinq prestations affichées

| # | Libellé FR (menu, JSON-LD, `llms.txt`) | Version AR | URL FR / AR | Ligne du tableau |
| --- | --- | --- | --- | --- |
| 1 | Transport sanitaire | النقل الصحي | `/services/transport-sanitaire` · `/ar/services/transport-sanitaire` | 9 |
| 2 | Intervention 24h/24 – 7j/7 | التدخل 24 ساعة/24 – 7 أيام/7 | `/services/intervention-24h` · `/ar/services/intervention-24h` | 10 |
| 3 | Accompagnement médical | المرافقة الطبية | `/services/accompagnement-medical` · `/ar/services/accompagnement-medical` | 11 |
| 4 | Transfert hospitalier | النقل بين المؤسسات الاستشفائية | `/services/transfert-hospitalier` · `/ar/services/transfert-hospitalier` | 12 |
| 5 | Urgences et secours | الحالات الطارئة والإنقاذ | `/services/urgences-secours` · `/ar/services/urgences-secours` | 13 |

Ces cinq noms figurent aussi dans `hasOfferCatalog` du JSON-LD (`src/lib/site.ts` lignes 894-907, `src/lib/content-ar.ts` lignes 812-826), dans la FAQ (« Cinq prestations… »), dans `public/llms.txt` (lignes 21-25) et dans le menu. Aucune autre prestation n'est présentée.

Anciennes URL redirigées (aucun doublon de page) : `/services/transport-medicalise` → `/services/accompagnement-medical` ; `/services/ambulance-24h-24` → `/services/intervention-24h` (`src/routes/_site/services/ambulance-24h-24.tsx`, `bounceService`).

### Horaires affichés

- **JSON-LD** : `openingHoursSpecification` dans `businessJsonLd` (`src/lib/site.ts` ligne 877) et `businessJsonLdAr` (`src/lib/content-ar.ts` ligne 791) — sept jours `Monday` à `Sunday`, `opens "00:00"`, `closes "23:59"`.
- **Pages et contenus** : page `/services/intervention-24h` (FR et AR, titre, meta, texte, FAQ), FAQ générale (« TAMUDA INJAD annonce une intervention 24h/24 et 7j/7 »), page d'accueil, `src/routes/__root.tsx`, article 12 du blog (`ambulance-nuit-tetouan` FR et AR, titre H2 « Ce qui est annoncé : 24h/24, 7j/7 »), libellés de liens internes vers la page intervention, `public/llms.txt` (ligne 12 : « Horaires : 24h/24, 7j/7 »).
- **Occurrences mesurées dans `src/` et `public/`** : « 24h/24 » 28 (dont 1 commentaire de code dans `src/lib/reviews.ts`) ; « 7j/7 » 16 ; « 24h » 77 au total (dont sitemap et arborescence générée).
- **Précision publiée** : les pages ne promettent aucun délai d'arrivée ; elles disent que la disponibilité du trajet est confirmée à l'appel, et qu'il n'existe pas de numéro de nuit distinct.

### Équipements, qualifications, conventions, identifiants

- **Aucun texte ne nomme d'équipement, de qualification ou de certification.** La page `/services/accompagnement-medical` indique elle-même qu'aucun équipement n'est listé et qu'aucune qualification n'est affichée (`src/lib/site.ts` ligne 337).
- Les photos réelles portent des `alt` descriptifs du matériel visible (pousse-seringue, moniteur, OxyMag, sac de secours, colliers cervicaux, tensiomètre) — ils décrivent la photo, pas une dotation contractuelle.
- **Conventions, remboursements, assurances** : le site n'affirme rien ; la FAQ le dit explicitement (`src/lib/site.ts` ligne 692).
- **Identifiants légaux** : absents ; les mentions légales indiquent qu'ils n'ont pas été communiqués.

### Où une correction s'appliquerait si un libellé ou un horaire change

`src/lib/site.ts` (services, FAQ, `businessJsonLd`), `src/lib/content-ar.ts`, `src/lib/blog.ts` (article 12 FR/AR), `public/llms.txt`, `src/routes/__root.tsx`, `src/routes/_site/index.tsx`, `src/routes/_site/services/index.tsx`, page `accompagnement-medical`, plus les meta des pages services concernées. Une branche dédiée + tests + Preview serait nécessaire, sans fusion sans accord.

### Ce que l'entreprise doit confirmer (lignes 9 à 16, 27, 28)

1. Les cinq libellés ci-dessus sont-ils exacts ?
2. « Accompagnement médical » est-il le terme juste, ou un autre (« transport médicalisé », « ambulance médicalisée »…) ? Que recouvre la prestation ?
3. Une autre prestation réelle manque-t-elle ?
4. Les horaires officiels sont-ils bien **24h/24 et 7j/7** (appels reçus à toute heure, week-ends et jours fériés compris) ? Les horaires de l'agence sont-ils différents de la disponibilité téléphonique ?
5. Y a-t-il des équipements, qualifications ou agréments à afficher ? (sinon, ne rien écrire)
6. Une convention, un remboursement ou des identifiants légaux à mentionner ? (document écrit exigé avant toute mention)

## Lot 2.3 — audit préalable (lecture seule) du 18 décembre 2026

- **WhatsApp** : `site.config.json` → `whatsappPhone` vide, `whatsappMessage` prérempli en français (« Bonjour, je souhaite demander des informations sur un trajet de transport sanitaire. »). `WhatsAppLink` (`src/components/blocks.tsx` ligne 49) retourne `null` tant que le numéro est vide : aucun bouton WhatsApp n'est rendu — en-tête et barre mobile (`src/components/chrome.tsx` lignes 161 et 450), page contact (`src/routes/_site/contact.tsx` ligne 61). Aucune modification nécessaire pour le masquage ; il suffirait de renseigner un numéro international pour que les boutons apparaissent (en-tête FR seulement ; barre mobile et contact FR/AR).
- **Réseaux sociaux / `sameAs`** : aucun champ `sameAs` dans le JSON-LD FR (commentaire ligne 852 de `src/lib/site.ts` : « à ajouter uniquement avec des profils réels ») ni dans le JSON-LD AR. Aucune URL de réseau social dans le code.
- **Numéros trouvés sur Facebook** (`06 70 13 28 38`, `06 67 38 60 98`) : absents du code, non officiels (ligne 19 du tableau) — ne pas intégrer sans confirmation.
- **Ce que l'entreprise doit confirmer** : numéro WhatsApp officiel (ou « aucun »), liens des profils officiels (ou « aucun »), statut des deux numéros Facebook.

## Exécution du 18 décembre 2026 — résultats des lots 2.2 à 2.6

Voir le détail dans `docs/phase2-rapport-cloture.md`. Résumé :

- **2.2 — Prestations et horaires** : les cinq libellés et les horaires 24h/24–7j/7 sont cohérents entre FR et AR, dans les pages, la FAQ, l'article 12, les JSON-LD et `llms.txt` ; aucun tarif, délai, équipement, qualification, convention ou identifiant n'est publié. Aucune contradiction trouvée : rien retiré. Une correction de parité AR : paragraphe manquant sur `/ar/services/urgences-secours` (renvoi vers l'article blog) ajouté dans `src/lib/content-ar.ts`.
- **2.3 — Canaux** : WhatsApp masqué (`whatsappPhone` vide → aucun lien `wa.me`), `sameAs` absent, numéros Facebook hors site ; 5 liens `tel:` par page vers les trois numéros officiels, vérifiés desktop et mobile. Activation future par `site.config.json` uniquement.
- **2.4 — Google Business Profile** : kit prêt dans `docs/google-business-profile-kit.md` ; aucune fiche visible le 18/12/2026 ; création/revendication et vérification = étapes de hamza avec son compte Google.
- **2.5 — Annuaires** : étude dans `docs/annuaires-locaux-maroc.md` (telecontact.ma, Kompass Maroc, Kerix.net ; NAP prêt ; rien créé).
- **2.6 — Audit final des 53 URL** : 53/53 en 200, 1 H1, canonicals exacts, hreflang réciproques, JSON-LD valide sans doublon (8 pages `LocalBusiness`), NAP 93030 / 35.567056, -5.370667, 1 lien interne vers une redirection corrigé, 0 mention non confirmée. Trois corrections sur la branche `phase2-execution` : JSON-LD arabe sur `/ar/avis`, lien Fnideq vers `/contact`, paragraphe AR urgences.

## Références

- `docs/suivi-projet.md` — suivi central du projet (phases, état de référence, journal des décisions)
- `docs/strategie-contenu.md` — calendrier éditorial et suivi SEO
- Audit PHASE 2 du 18/12/2026 (document joint à la conversation de la tâche)
- `docs/rapport-technique-master-2026-12-17.md` — rapport technique de la mission master
- `docs/phase2-rapport-cloture.md` — rapport de clôture PHASE 2 (lots 2.2 à 2.6)
- `docs/google-business-profile-kit.md`, `docs/annuaires-locaux-maroc.md`, `docs/phase3-plan-execution.md`
