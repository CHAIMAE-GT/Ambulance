# Benchmark concurrentiel — ambulance et transport sanitaire à Tétouan

Relevé du **17 décembre 2026** (remplace le relevé du 15 décembre 2026). Les cinq concurrents cités par la mission ont été **réellement revisités** : téléchargement du HTML servi, rendu réel dans Chromium (fenêtre mobile 390 × 844), extraction des métadonnées, des données structurées, des liens et des signaux visibles. Aucun concurrent n'est ajouté, aucune donnée de trafic, de position, de chiffre d'affaires ou de réputation n'est estimée : seules les informations publiquement vérifiables sont consignées.

## Tableau comparatif — ce que chaque site expose

| Concurrent | URL inspectée (17/12) | URL réellement trouvée | Title | Meta description | H1 | JSON-LD | hreflang | Canonical | Maillage interne | Mobile (390 px) | Confiance (éléments visibles) | Présence locale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Express Ambulance** | `expressambulance.ma/ambulance-t%C3%A9touan` | oui | « Ambulance Tétouan - Urgence & Transport Sanitaire 24/7 \| Express Ambulance » (rendu par JS ; le HTML brut porte le title générique « Express Ambulance - Service d'Ambulance Professionnel au Maroc ») | présente dans le rendu JS : « Service d'ambulance à Tétouan disponible 24h/24. Transport médicalisé vers Casablanca, Rabat et partout au Maroc. Urgence au 0660874492. » | « Ambulance à Tétouan 24h/24 » (rendu JS uniquement, absent du HTML servi) | **0** sur la page Tétouan ; accueil : `MedicalBusiness` + `AggregateRating`, avec `url` = `express-ambulance.ma` (domaine avec tiret) | 0 | **absent** sur la page Tétouan | ~98 liens rendus | pas de débordement horizontal ; page concentrée sur Casablanca (title d'accueil devenu « Ambulance Casablanca & Maroc… ») | 3 liens `tel:`, 1 WhatsApp ; promesses « N°1 », « type SAMU », « Agrément ministériel Catégorie A » affichées sur l'accueil | Casablanca d'abord ; Tétouan page secondaire, absente du `sitemap.xml` |
| **SOS Ambulances** | `sosambulances.ma/ambulance-privee-tetouan/` | oui | « Ambulance privée Tétouan \| TÉL: 06 64 54 40 10 » | présente, orientée Tétouan (filiale de My Health Assistance) | **absent** (HTML servi et DOM rendu) | 1 bloc générique (WebPage, BreadcrumbList, WebSite) ; pas de `LocalBusiness` | 0 | auto-référent | 54 liens (116 rendus) | pas de débordement ; ~85 requêtes, page mesurée lourde dans le bac à sable | 4 liens `tel:`, 1 WhatsApp ; « leader », « flotte moderne », « équipements médicaux de pointe » | Tétouan, adresse locale non vérifiée dans la page lue |
| **SOS Tétouan** | `sostetouan.ma/` | oui | « SOS Tétouan - Assistance médicale 24h/7j à domicile \| SOS Tetouan » | présente, tronquée par « … » (182 caractères) | « Consultation à domicile 24h / 7 jours en moins de 15 min » | 1 bloc `WebSite` seulement | 2 (`x-default`, `fr`) | auto-référent | 7 liens (12 rendus) | pas de débordement ; ~39 requêtes | 2 liens `tel:`, 1 WhatsApp, « ★★★★★ », « première société », « moins de 15 min » | Tétouan, M'diq, Martil, Cabo, Fnideq ; positionnement consultation à domicile |
| **Service Ambulance Tanger** | `serviceambulancetanger.ma/ambulance-tetouan/` | oui | « Ambulance Tetouan – Service d'Ambulance Privée 24h/24 et 7j/7 \| Service Ambulance Tanger » | présente, orientée Tétouan | **absent** (HTML servi et DOM rendu) | 1 bloc `emergencyservice` (type en minuscules) + `ImageObject` | 0 | auto-référent | 25 liens (36 rendus) | pas de débordement ; ~47 requêtes | 4 liens `tel:`, 2 WhatsApp, mention « agréé » | base Tanger, page ville Tétouan |
| **Omnidoc** | `omnidoc.ma/ambulance-maroc/` | oui | « Ambulance au Maroc : Transport Médicalisé 24/7 dans Votre Ville » | présente | « Ambulance Maroc : Réseau National, Transport Médicalisé dans Votre Ville » | 5 blocs : BreadcrumbList, Organization, WebPage, WebSite, Service, MedicalOrganization, FAQPage | 0 | auto-référent | 117 liens (211 rendus) | pas de débordement ; HTML servi de 559 Ko, ~94 requêtes | 10 liens `tel:`, 2 WhatsApp, e-mail, réseaux sociaux, adresse (Casablanca), `foundingDate` 2022 | réseau national, siège Casablanca, liste de ~50 villes ; pas de page arabe |

Notes de méthode :

- **Express Ambulance** : le site est une application rendue côté client (gabarit « Hostinger Horizons »). Toute URL inconnue répond **200** avec la même coque de 4,5 Ko (vérifié sur `/foo-bar-xyz`), et `/ambulance-tétouan` ne figure pas dans son `sitemap.xml` (33 URL, aucune ville). Le title et la meta changent après exécution du JavaScript.
- **SOS Ambulances** : page de ~98 Ko de HTML, 48 balises `<script>`, 6 images ; le H1 reste absent après exécution du JavaScript.
- **Service Ambulance Tanger** : `@type` JSON-LD écrit `emergencyservice` en minuscules (les types Schema.org sont sensibles à la casse).
- **SOS Tétouan** : la meta description est coupée par « … » dans la page elle-même ; le score ★★★★★ est un caractère visible, sans avis structuré ni explication.

## Ce que ces concurrents disent d'eux-mêmes (verbatim ou quasi)

- **Express Ambulance** : « Ambulance Casablanca & Partout au Maroc », « Intervention type SAMU avec équipe médicale », « Agrément ministériel Catégorie A » (accueil), transport de Tétouan vers Casablanca et Rabat.
- **SOS Ambulances** : « SOS Ambulances à Tétouan : Un Service d'Ambulance Privée de Référence », filiale de My Health Assistance, 24 h/24, 7 j/7.
- **SOS Tétouan** : « Consultation à domicile 24h / 7 jours en moins de 15 min », médecins à domicile, zones Tétouan, M'diq, Martil, Cabo, Fnideq.
- **Service Ambulance Tanger** : « Service d'ambulance privée 24h/24 pour transferts hospitaliers à domicile dans toute la région de Tétouan ».
- **Omnidoc** : « Premier réseau national d'ambulances au Maroc », « 24h/24 et 7j/7 », numéro 05 22 24 04 04.

## Points forts / faibles vérifiés et actions concrètes

| Concurrent | Point fort vérifié | Point faible vérifié | Opportunité pour TAMUDA INJAD | Action concrète |
| --- | --- | --- | --- | --- |
| Express Ambulance | Densité de pages (33 URL au sitemap), title localisé et téléphone visible | Page Tétouan sans canonical, sans JSON-LD, sans métadonnées dans le HTML servi ; toutes les URL inconnues répondent 200 (soft 404) ; page Tétouan absente du sitemap | Un site rendu côté serveur, avec une page Tétouan complète et unique | Conserver le rendu serveur et les métadonnées par page ; publier du contenu Tétouan vérifié (déjà 1 000+ mots sur les pages service) ; ne pas copier les promesses « type SAMU » |
| SOS Ambulances | Title local avec le téléphone, canonical propre, maillage fourni | Pas de H1, pas de `LocalBusiness`, pas de hreflang ni de page arabe | Un H1 et des données locales complets, deux langues | Maintenir H1 unique, `LocalBusiness`/`EmergencyService`, hreflang FR/AR ; ajouter le téléphone en title seulement après test Search Console |
| SOS Tétouan | H1 orienté requête, hreflang présent, couverture multi-villes | Page très courte (~300 mots rendus), JSON-LD limité à `WebSite`, délai « moins de 15 min » non vérifiable | Contenu de service détaillé et FAQ, sans promesse chiffrée | Étoffer les pages service (déjà 1 100–1 300 mots FR), garder les FAQ ; ne jamais afficher de délai sans engagement écrit |
| Service Ambulance Tanger | Title/meta localisés Tétouan, JSON-LD `EmergencyService`, WhatsApp | Pas de H1, base à Tanger, pas de hreflang, ~535 mots | Être l'acteur établi à Tétouan, avec adresse et photos réelles | Mettre en avant l'adresse et les photos de l'entreprise (fait) ; obtenir des citations locales (annuaires, Presse, associations) |
| Omnidoc | Contenu très riche (24 H2, 42 H3), FAQPage, 5 blocs JSON-LD, ~50 villes | Réseau national basé à Casablanca, pas de présence locale à Tétouan, pas de hreflang, pas de version arabe | Proximité locale, preuve visuelle, version arabe | Rester sur la preuve locale (adresse, équipe, matériel) et l'exactitude ; ne pas viser un volume national artificiel |

## Où TAMUDA INJAD se situe (vérifié le 17 décembre 2026)

| Critère | TAMUDA INJAD (production `ambulancetamuda.vercel.app`) | Les cinq pages relevées |
| --- | --- | --- |
| Sitemap | 47 URL, toutes en 200, 120 alternates `xhtml:link` | 1 site a un sitemap consultable (Express, 33 URL, sans page Tétouan) |
| Title / meta description | 47 titles uniques, 47 meta descriptions uniques | 5 titles localisés, 4 meta descriptions utiles |
| H1 | un seul H1 par page sur les 47 URL | absent sur 3 pages sur 5 |
| Canonical | auto-référentiel sur les 47 URL | absent chez Express Ambulance (page Tétouan) |
| hreflang FR/AR | 20 paires `fr-MA` / `ar-MA` / `x-default`, réciproques vérifiées ; 7 pages FR sans paire | 2 balises chez SOS Tétouan, 0 ailleurs |
| Données structurées | `LocalBusiness`+`EmergencyService`, `WebSite`, `WebPage`, `Service`, `BreadcrumbList`, `FAQPage`, `Article` sur les 47 pages, aucun `AggregateRating` | 0 à 5 blocs ; aucun modèle local complet |
| Version arabe | site complet `/ar` (20 pages AR au sitemap, RTL, JSON-LD arabes) | aucune page arabe relevée |
| Avis clients | section `/avis` et `/ar/avis` avec modération ; **aucun avis publié pour l'instant** (base non configurée) | non relevé sur les pages inspectées ; Express affiche un `AggregateRating` dans son JSON-LD |
| Mobile | 47 URL contrôlées en 390 px : pas de débordement, images avec alt, aucun lien cassé | pas de débordement relevé sur les 5 pages ; Express est une SPA |
| Performance mesurée | accueil mobile 4G lente : LCP 2 220 ms, CLS 0,017, 3,62 Mo dont 3,39 Mo de vidéo ; page service : LCP 2 516 ms, 0,23 Mo | poids HTML servi de 4,5 Ko (Express, coque seule) à 559 Ko (Omnidoc) ; rendus complets à 2,7–6,2 Mo selon la page (mesure indicative dans le bac à sable, non comparable à une mesure CWV) |
| Analytics / Search Console | aucun script de mesure actif constaté dans le HTML ; aucune balise de vérification Search Console | non vérifiable depuis l'extérieur |

**Observation des résultats de recherche (17 décembre 2026)** : deux recherches effectuées depuis le bac à sable (« ambulance Tétouan transport sanitaire » et « ambulance privée Tétouan ») ne montraient pas TAMUDA INJAD dans les résultats renvoyés, alors que les cinq concurrents inspectés apparaissaient dans la seconde. Ce constat ponctuel ne remplace pas une position mesurée dans Search Console, à laquelle nous n'avons pas accès.

## Ce que ces concurrents font et que TAMUDA INJAD ne fait pas (encore)

1. **Le téléphone dans le title** (SOS Ambulances). Piste à tester sur quatre semaines avec Search Console, une fois l'accès obtenu ; pas un préalable.
2. **Les promesses de délai** (« moins de 15 min », SOS Tétouan). À ne pas copier sans engagement écrit de l'entreprise.
3. **La couverture multi-villes affichée**. TAMUDA INJAD a trois pages (Martil, M'diq, Fnideq) rédigées prudemment (« demande étudiée ») ; la couverture réelle reste à confirmer par hamza.
4. **Les superlatifs** (« N°1 », « leader », « première société »). Non vérifiables ; le site de TAMUDA INJAD ne les reprend pas.

## Ce que TAMUDA INJAD fait mieux

- **Version arabe complète** (20 pages, RTL, hreflang croisés, JSON-LD arabes) : aucun concurrent inspecté n'en a.
- **Discours de sécurité explicite** : distinction avec les secours publics (15 Protection civile / 141 SAMU), aucun délai ni tarif promis, aucune certification affichée.
- **Données structurées cohérentes** : un seul `@id` d'entreprise réutilisé par les `Service` et les `WebPage`, sans `AggregateRating` tant qu'aucun avis réel n'est publié.
- **Rendu côté serveur** : métadonnées, canonical et contenu présents dans le HTML servi (contrairement à Express Ambulance).
- **Photos réelles de l'entreprise** (locaux, véhicules, équipe, matériel) désormais en ligne, avec crédits corrigés.

## Limites de ce benchmark

- Cinq pages inspectées, pas cinq entreprises exhaustives : d'autres acteurs existent surtout sur Facebook/Instagram (vus dans les résultats), non auditables de la même façon. `telecontact.ma` recense deux professionnels à Tétouan.
- Aucune donnée de trafic ni de position réelle : sans Search Console, la position sur « ambulance Tétouan » n'est pas mesurable ici ; l'observation SERP du 17/12 n'est qu'une photographie ponctuelle.
- Les temps de rendu des concurrents ont été mesurés sans limitation réseau dans le bac à sable : ils servent à comparer les poids et le nombre de requêtes, pas à classer les vitesses réelles.
