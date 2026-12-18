# Validation métier — PHASE 2 : tableau des informations commerciales

Dernière mise à jour : 18 décembre 2026 (15 h 40 heure de Paris).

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

## Tableau de validation

| # | Information | Valeur actuellement utilisée | Source disponible | Fiabilité | Confirmation nécessaire | Impact SEO | Action proposée |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nom de l'entreprise | **TAMUDA INJAD** (pied de page, mentions, JSON-LD, `llms.txt`) | S1, S3 | Confirmée | Non (sauf changement) | Élevé (entité, NAP) | Aucune modification |
| 2 | Activité / catégorie | « Transport sanitaire privé », JSON-LD `LocalBusiness` + `EmergencyService` ; catégorie GBP proposée : « Service d'ambulance » | S1, S3, S6 | Confirmée pour l'activité ; catégorie GBP = recommandation | Oui pour le choix de la catégorie GBP | Élevé | Confirmer la catégorie au moment de la fiche Google |
| 3 | Adresse | **Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan, Maroc** (pied de page, contact FR/AR, mentions, JSON-LD, `llms.txt`) | S1, S3 | Confirmée | Non (sauf changement) | Élevé (NAP) | Aucune modification |
| 4 | Code postal | **93000** (JSON-LD FR et AR uniquement) | Aucune source écrite ; S4 (valeur par défaut) | **Non sourcée** | **OUI** | Moyen (NAP, cohérence GBP) | Demander le code postal exact → lot 2.1 |
| 5 | Coordonnées GPS | **35.5685, -5.3684** (JSON-LD FR et AR) | S4 : commentaire « centre de Tétouan, à remplacer par le GPS exact de l'immeuble Mtalssi » | **Approximative** | **OUI** | Moyen (Maps, itinéraires) | Demander un lien Google Maps sur l'entrée ou les coordonnées relevées → lot 2.1 |
| 6 | Repère d'accès / position exacte | Carte centrée sur « Avenue Hassan II, Riad Ouchak » ; FAQ : l'immeuble n'est pas un point distinct dans les données cartographiques publiques | S3, S4 | Moyenne | Souhaitable | Faible à moyen (UX) | Préciser le repère (entrée, étage, local) si l'entreprise veut l'afficher |
| 7 | Zone déclarée (`areaServed`) | **Tétouan uniquement** (JSON-LD LocalBusiness et Service, `llms.txt`) | S2, S3 | Validée (décision) | Non — **ne pas élargir sans validation** | Élevé | Aucune modification ; maintenir |
| 8 | Communes côtières | **Martil, M'diq, Fnideq : « au cas par cas, sans zone garantie »** (pages villes FR, article 7 FR/AR, `llms.txt`) | S2, S3 | Validée (décision du 18/12) | Non | Moyen | Aucune modification ; contrôle à chaque nouveau contenu |
| 9 | Prestation « Transport sanitaire » | Nommée (menu, page `/services/transport-sanitaire`, JSON-LD `hasOfferCatalog`, `llms.txt`) | S3, S4 ; pas de confirmation écrite dédiée | **Déclarée**, à reconfirmer | **OUI** | Élevé (prestation cœur) | Confirmer le libellé et son périmètre → lot 2.2 |
| 10 | Prestation « Intervention 24h/24 – 7j/7 » | Nommée (page `/services/intervention-24h`, JSON-LD, `llms.txt`) | S3, S4 | **Déclarée**, à reconfirmer | **OUI** | Élevé | Confirmer les horaires (ligne 16) → lot 2.2 |
| 11 | Prestation « Accompagnement médical » | Nommée (page `/services/accompagnement-medical`) ; l'ancienne URL `/services/transport-medicalise` redirige vers cette page | S3, S4 | **Déclarée**, à reconfirmer ; libellé « transport médicalisé » ou autre possible | **OUI** | Élevé | Confirmer le libellé exact et ce que la prestation recouvre → lot 2.2 |
| 12 | Prestation « Transfert hospitalier » | Nommée (page `/services/transfert-hospitalier`, JSON-LD, `llms.txt`) | S3, S4 | **Déclarée**, à reconfirmer | **OUI** | Moyen à élevé | Confirmer → lot 2.2 |
| 13 | Prestation « Urgences & secours » | Nommée (page `/services/urgences-secours`, cadre d'intervention + renvoi 15/141) | S3, S4 | **Déclarée**, à reconfirmer | **OUI** | Moyen | Confirmer que ce libellé convient (la page précise que l'entreprise n'est pas un service public d'urgence) → lot 2.2 |
| 14 | Autres prestations | Aucune autre présentée ; le site dit « rien d'autre n'est présenté comme une offre confirmée » | S3, S4 | n/a (par prudence) | **OUI** : une autre prestation réelle à nommer ? | Moyen | Demander la liste exhaustive ; ne rien ajouter sans confirmation → lot 2.2 |
| 15 | Équipements / qualifications / certifications | Aucun texte ne les nomme ; photos réelles de l'habitacle avec alt descriptifs (pousse-seringue, moniteur, OxyMag, sac de secours, colliers cervicaux, tensiomètre) | S7 (photos fournies), S3 | Photos : réelles ; aucune certification alléguée | OUI si un texte doit nommer un équipement ou une qualification | Faible à moyen | Ne rien ajouter au texte ; confirmer que les descriptifs des photos conviennent (déjà en ligne) |
| 16 | Horaires | **24h/24, 7j/7** : JSON-LD (tous les jours 00:00–23:59), page `/services/intervention-24h`, FAQ, articles 7/11/12, `llms.txt` | S3, S4 | **Déclarée**, jamais reconfirmée officiellement | **OUI, explicitement** | Élevé (GBP, promesse, confiance) | Confirmer « numéros joignables à toute heure, 7j/7 » ; sinon corriger partout → lot 2.2 |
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

## Questions en attente

1. Code postal exact et point GPS de l'entrée de l'immeuble Mtalssi (lien Google Maps ou coordonnées).
2. Prestations : les cinq libellés sont-ils exacts ? « accompagnement médical » est-il le bon terme, ou « transport médicalisé » ou autre chose ? Une autre prestation réelle doit-elle être nommée ? Les horaires officiels sont-ils **24h/24 et 7j/7** ?
3. Numéros Facebook `06 70 13 28 38` et `06 67 38 60 98` : ceux de l'entreprise ou de tiers ?
4. WhatsApp : un numéro officiel existe-t-il ? Lequel ?
5. Réseaux sociaux : des profils officiels existent-ils (liens) ?
6. Google Business Profile : une fiche existe-t-elle (qui la gère) ? Sinon, accord pour la créer et sur quel compte Google ?
7. `telecontact.ma` : accord pour créer une fiche au NAP exact ?
8. Facultatif : conventions ou prises en charge à mentionner ? identifiants légaux (immatriculation, IF, agrément) à publier dans les mentions ?

## Lots de la PHASE 2

| Lot | Objet | État au 18/12/2026 |
| --- | --- | --- |
| 2.0 | Document de validation métier (ce document) | Rédigé sur la branche `doc-validation-phase2` ; en attente de fusion dans `main` |
| 2.1 | Code postal et GPS exacts (`src/lib/site.ts`, `src/lib/content-ar.ts`) | En attente des données de l'entreprise |
| 2.2 | Prestations et horaires | En attente des réponses de l'entreprise |
| 2.3 | Canaux officiels : WhatsApp, réseaux sociaux, `sameAs` | En attente des réponses de l'entreprise |
| 2.4 | Google Business Profile | Nécessite l'accord et le compte Google de l'entreprise |
| 2.5 | `telecontact.ma` et annuaires | Nécessite l'accord de l'entreprise |
| 2.6 | Contrôle final NAP / SEO local (lecture seule) | À lancer après les lots 2.1 à 2.5 |

## Références

- `docs/suivi-projet.md` — suivi central du projet (phases, état de référence, journal des décisions)
- `docs/strategie-contenu.md` — calendrier éditorial et suivi SEO
- Audit PHASE 2 du 18/12/2026 (document joint à la conversation de la tâche)
- `docs/rapport-technique-master-2026-12-17.md` — rapport technique de la mission master
