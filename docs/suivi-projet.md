# Suivi du projet TAMUDA INJAD — document central

Dernière mise à jour : 20 décembre 2026 — clôture technique (branche `docs-cloture-finale`, docs uniquement) : Grok/CSP corrigé (`VITE_GROK_EXTENSIONS=0`), GA4 configuré et actif (`VITE_GA_MEASUREMENT_ID` = `G-CK0M7ZKTQ4`, consentement et 3 événements vérifiés en production), Bing importé depuis Search Console (61 URL, 0 erreur), audit post-redéploiement réussi (61/61 en 200, `check-live` 41/41), `audit-cloture-pre-domaine` fusionnée (`main` = `f189aa5`). Voir `docs/plan-finalisation-lancement.md` §9, `docs/tableau-suivi-seo.md` §8, `docs/analytics.md`.

Ce document centralise l'état du projet, la feuille de route en 6 phases et les décisions validées. Il ne remplace pas les documents techniques détaillés (index en fin de fichier) mais donne la vue d'ensemble et les points de validation.

## Consignes de travail applicables

- Ne recommencer aucun travail déjà terminé et vérifié ; ne rien reconstruire.
- Conserver toutes les fonctionnalités, photos réelles, carrousels, articles et corrections en production.
- Ne pas modifier les contenus validés sans justification.
- Vérifier les branches GitHub et les déploiements Vercel avant chaque publication ; pas de force push sur `main`.
- Ne modifier aucun DNS, ne pas acheter/configurer le domaine `tamudainjad.com` avant la PHASE 6 ; le site reste sur `https://ambulancetamuda.vercel.app`.
- Exécuter uniquement les tâches techniques validées ; ne rien supprimer ; pas de migration destructive ; aucun secret dans le dépôt.
- Tester après chaque intervention ; mettre à jour ce document ; présenter un bilan et demander validation avant chaque phase suivante.
- Urgences vitales de l'entreprise : 15 (Protection civile) et 141 (SAMU), jamais l'inverse. Aucun tarif, délai, certification, équipement ni zone non confirmés.

## Feuille de route — 6 phases

| Phase | Contenu | Statut |
| --- | --- | --- |
| PHASE 1 | Finalisation technique et qualité du site | Validée par hamza (18/12) — LOTS A, B, C exécutés et vérifiés ; variable Vercel `VITE_GROK_EXTENSIONS=0` non posée, photos non touchées |
| PHASE 2 | Validation métier et SEO local | Terminée le 18/12 — lots 2.2 à 2.6 fusionnés dans `main` (`325ca92`) et déployés ; reste externe : GBP, annuaires, confirmations de localisation |
| PHASE 3 | Référencement, indexation et analytics | Préparation fusionnée et déployée (`99f7ea7`) — en attente des comptes et identifiants de hamza (Search Console, Bing, GA4) |
| PHASE 4 | Fonctionnalités, conversion et stratégie éditoriale | À venir |
| PHASE 5 | Audit global et validation finale avant lancement | À venir |
| PHASE 6 | Achat de `tamudainjad.com` (Namecheap) et connexion à Vercel — **dernière étape** | À venir après validation des phases 1 à 5 |

## État de référence vérifié — 18 décembre 2026

- **Dépôt** : `main` = `39c4978` (poussé), arbre propre. Toutes les branches (`seo-international-404-301`, `seo-master-audit-20261217`, `contenu-articles-11-12`, `contenu-article-7`, `doc-validation-phase2`, `doc-lot-2.1-localisation`, `code-lot-2-1-localisation`) sont contenues dans `main` (fusion en fast-forward), aucun commit d'avance, aucun conflit. Aucune branche de travail en cours.
- **Production** : `https://ambulancetamuda.vercel.app`, déployée depuis `main` (`1858db2`, article 7 inclus). `scripts/check-live.mjs` : **38/38**.
- **URL** : sitemap 53 URL (30 FR + 23 AR), 138 balises `xhtml:link`, 53/53 en 200 ; 4 URL avec `lastmod` au 2026-12-18 (article 7 FR/AR, `/blog`, `/ar/blog`).
- **Blog** : 12 articles FR + 12 AR en production — le calendrier des 12 articles est complet ; article 7 (`/blog/ambulance-martil-mdiq-fnideq`, `/ar/blog/ambulance-martil-mdiq-fnideq`) déployé le 18/12.
- **Outils** : `npm run typecheck` 0 erreur ; `npm run lint` 0 erreur, 0 avertissement ; `npm run build` OK ; tests lib 68/68 ; tests scripts 208 au total dont 200 réussis, 0 échec et 8 ignorés conditionnellement (consignes du gabarit `.grok` absentes du dépôt du site).
- **Fonctionnalités réelles** : avis clients inactifs (message explicite, formulaire masqué ; base Postgres et jeton non configurés) ; GA4 inactif (aucune bannière, aucune requête Google) ; Search Console non vérifiée ; WhatsApp masqué ; domaine toujours sur `.vercel.app`. Tout cela est volontairement reporté aux phases suivantes ou à la phase 6.

## PHASE 1 — Audit technique et finalisation du site existant

### Ce qui est vérifié comme sain (déjà fait, à ne pas refaire)

1. **Disponibilité et rendu** : 51/51 URL en 200, un seul H1 par page, aucun débordement horizontal sur mobile (390 px) sur les 51 pages, images chargées avec `alt` et dimensions (`0` image sans `alt`, `0` sans dimensions).
2. **SEO technique** : titles et meta descriptions uniques (aucun doublon), canonical auto-référent sur les 51 URL, hreflang réciproques `fr-MA` / `ar-MA` / `x-default` sur les 22 paires, 7 pages FR sans traduction arabe sans hreflang (normal), JSON-LD valide sans doublon (LocalBusiness/EmergencyService, WebSite, WebPage, FAQPage, Article, BreadcrumbList), `lang`/`dir` corrects FR/AR.
3. **Liens et routes** : 135 liens internes testés, aucun lien cassé (le seul 404 détecté, `/__grok/manifest.webmanifest` en HEAD, répond 200 en GET : faux positif) ; 404 personnalisée avec statut 404 et `noindex` ; redirections 301 fonctionnelles (`/AR`, `/temoignages`, `/tarifs-devis`, slashs).
4. **Indexation** : `sitemap.xml` 51 URL + 132 alternates ; `robots.txt` avec `Sitemap:` et autorisation des robots IA (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Google-Extended, ClaudeBot, Applebot-Extended), `Disallow: /admin`, `/api/` ; `llms.txt` en 200.
5. **Sécurité** : CSP, HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy actifs en production ; `/admin` en `noindex` + `X-Robots-Tag` ; aucun secret dans le dépôt, aucun `.env` versionné ; scan de motifs sensibles vide.
6. **Accessibilité de base** : aucun champ de formulaire sans libellé, aucun `id` dupliqué, aucun lien vide ; contrastes et structure à revoir seulement si une phase dédiée est demandée.
7. **Contenus techniques** : polices chargées sans blocage, vidéos légères (`tamuda-injad-480.mp4` 3,3 Mo, `720` 6,8 Mo), images WebP prioritaires via `SmartImg`, cache long sur `/assets`, `/photos`, `/videos`.
8. **Fonctions vérifiées** : formulaire de contact (prépare un e-mail, ne stocke rien), liens `tel:` sur toutes les pages, 404 blog, redirections des anciennes pages, mentions légales et politique de confidentialité à jour.

### Problèmes restants classés et corrections proposées (rien n'est exécuté sans validation)

| ID | Priorité | Problème vérifié | Correction proposée | Fichiers / paramètres | Risque | Résultat attendu |
| --- | --- | --- | --- | --- | --- | --- |
| P1-1 — **fait (LOT A)** | **P1** | `npm test` échouait : 8 tests sur 207 attendent des fichiers du gabarit absents du dépôt (`.grok/skills/og/SKILL.md`, `.grok/app-env.json`, sections d'AGENTS.md). | **Appliqué** : ces blocs sont ignorés conditionnellement quand les fichiers gabarit n'existent pas ; les 65 tests applicatifs et les autres tests de scripts restent actifs. | `scripts/brand-check.test.mjs`, `scripts/check-auth-invariant.test.mjs`, `scripts/with-app-env.test.mjs`, `scripts/write-atomic.test.mjs` | Faible (tests uniquement, aucun runtime) | ✅ `npm test` sort en 0 : 199 réussis, 0 échec, 8 ignorés (gabarit absent) + 65/65 lib |
| P1-2 — **fait (LOT A)** | **P1** | 1 avertissement ESLint : `react-refresh/only-export-components` sur `src/components/reviews.tsx`. | **Appliqué** : `reviewCopy` sorti dans `src/components/reviews-copy.ts` ; imports mis à jour dans `reviews.tsx`, `_site/avis.tsx`, `_site/ar/avis.tsx`. Aucun changement de texte ni de rendu. | `src/components/reviews.tsx`, `src/components/reviews-copy.ts` (nouveau), `src/routes/_site/avis.tsx`, `src/routes/_site/ar/avis.tsx` | Très faible | ✅ `npm run lint` : 0 erreur, 0 avertissement |
| P2-1 — **en attente** | **P2** | Erreur console sur les 51 pages : script plateforme `https://grok.com/grok-app-builder/extensions.js` bloqué par la CSP (aucun impact visiteur). | Poser `VITE_GROK_EXTENSIONS=0` dans les variables de build Vercel (Production + Preview) puis redéployer ; le code gère déjà ce cas (test existant). **Non modifié** : validation explicite requise et accès Vercel absent. | Variable Vercel `VITE_GROK_EXTENSIONS` | Nul à faible (vérifier pages après) | Console propre sur les 51 pages |
| P2-2 — **fait (LOT C textes)** | **P2** | 14 meta descriptions dépassaient 165 caractères et 1 title dépassait 65. | **Appliqué** (textes soumis et validés) : 14 descriptions ramenées entre 147 et 158 caractères, title `/blog/organiser-transport-sanitaire-tetouan` à 61 caractères. Sens, mots-clés et garde-fous conservés. | `src/lib/site.ts`, `src/lib/local-cities.ts`, `src/routes/_site/index.tsx`, `src/routes/_site/zone-intervention.tsx`, `src/lib/blog.ts` | Faible | ✅ Audit production : 0 title > 65, 0 description > 165 sur les 51 URL ; `check-live` 38/38 ; commit `a6ee879` |
| P2-3 — **fait (LOT C vidéo)** | **P2** | Accueil : la vidéo représentait l'essentiel du poids mobile (480p 3,3 Mo ; 720p 6,8 Mo). | **Appliqué** après validation de la boucle de 12 s : `public/videos/tamuda-injad-480.mp4` = 678 Ko et `-720.mp4` = 1,4 Mo (passage 0–12 s du même montage, sans recadrage, audio retiré) ; `media-source/README.md` et `docs/performance.md` mis à jour. Mesure locale après build : transfert mobile 0,71 Mo, LCP 2 212 ms, FCP 680 ms, CLS 0,017 ; vidéo lue en boucle 12 s en 854×480. | `public/videos/tamuda-injad-480.mp4`, `public/videos/tamuda-injad-720.mp4`, `media-source/README.md`, `docs/performance.md` | Moyen (rendu validé par l'entreprise avant remplacement) | ✅ Production : fichiers servis à 694 009 et 1 401 274 octets, vidéo 12 s lue en 854×480, `check-live` 38/38 ; commit `40d40e8` |
| P2-4 — **fait (LOT B)** | **P2** | Chaînes de redirection sur variantes de casse/barre finale (`/AR/` → `/AR` → `/ar`, etc.). | **Appliqué** : règles 301 directes dans `vercel.json` pour `/AR/`, `/Ar/`, `/aR/` → `/ar`, `/temoignages/` → `/avis`, `/tarifs-devis/` → `/contact`. | `vercel.json` | Faible | ✅ Vérifié en production (avec cache-buster) : un seul saut 301 ; la normalisation `//` en 308 reste faite par Vercel en amont (aucun lien interne concerné) |
| P2-5 — **fait (LOT B)** | **P2** | `/favicon.ico` répondait 404 (le site sert `/favicon.svg`, 200). | **Appliqué** : 301 `/favicon.ico` → `/favicon.svg` dans `vercel.json` (aucun nouveau fichier image). | `vercel.json` | Faible | ✅ `/favicon.ico` → 301 vers `/favicon.svg` (200) |
| P3-1 — **fait (LOT B)** | P3 | `lastmod` prenait la date du build sur toutes les URL. | **Appliqué** : table `lastmod` dans `seo-pages.json` (51 chemins, date `2026-12-17` de dernière mise à jour de contenu), lue par `renderSitemap` ; repli sur la date du jour pour une page non déclarée ; test ajouté. | `seo-pages.json`, `scripts/sync-seo-files.mjs`, `scripts/sync-seo-files.test.mjs` | Faible | ✅ Sitemap en ligne : 51 `<lastmod>2026-12-17</lastmod>` stables entre les builds |
| P3-2 — **fait (LOT B)** | P3 | Pas de limitation de tentatives sur le login admin (`adminLogin`). | **Appliqué** : module `src/lib/login-rate-limit.ts` (verrou de 30 s après 5 échecs, remise à zéro sur succès), branché dans `adminLogin` ; message « Trop de tentatives » dans `/admin/avis` ; test unitaire ajouté. | `src/lib/login-rate-limit.ts` (nouveau), `src/lib/login-rate-limit.test.ts` (nouveau), `src/lib/reviews.server.ts`, `src/routes/admin/avis.tsx`, `package.json` | Faible (mémoire par instance serverless : frein, pas barrière partagée ; avis inactifs jusqu'à la Phase 4) | ✅ 3 tests unitaires verts ; aucun changement du jeton ni de la session |
| P3-3 — **non traité (choix)** | P3 | Dossier `public/photos` à 12 Mo. | Non inclus dans le LOT B pour respecter la consigne de conserver les photos à l'identique : aucune suppression ni recompression. | — | — | Photos inchangées |
| P3-4 — **fait (LOT B)** | P3 | Documentation partiellement datée. | **Appliqué** : renvoi ajouté en tête de `docs/mise-en-production.md` vers ce document central, sans réécrire l'historique. | `docs/mise-en-production.md` | Nul | ✅ Point d'entrée de suivi clair |

### LOT A — exécuté et vérifié le 18 décembre 2026

- P1-1 et P1-2 appliqués (ci-dessus).
- Vérifications après correction : `npm test` exit 0 (207 tests : 199 réussis, 0 échec, 8 ignorés gabarit ; 65/65 lib), `npm run lint` 0 erreur / 0 avertissement, `npm run typecheck` 0 erreur, `npm run build` OK.
- Vérification fonctionnelle locale (Playwright 390 px) : `/avis`, `/ar/avis`, `/admin/avis`, `/`, `/blog/ambulance-nuit-tetouan` en 200, un seul H1, aucun débordement, aucune erreur console applicative ; `check-live` local 35/38 (les 3 contrôles restants sont les en-têtes propres à Vercel).
- Aucun changement de contenu, de photo, de carrousel ni de design. Aucun DNS ni variable Vercel touchés.

### LOT B — exécuté et vérifié le 18 décembre 2026

- B1 à B5 appliqués (ci-dessus). Commit `84e9d2b`.
- Vérifications après correction : `npm test` exit 0 (208 tests scripts : 200 réussis, 0 échec, 8 ignorés gabarit ; 68/68 lib dont 3 nouveaux tests de limitation), `npm run lint` 0 erreur / 0 avertissement, `npm run typecheck` 0 erreur, `npm run build` OK.
- Production après déploiement : `check-live` 38/38 ; `/AR/`, `/Ar/`, `/aR/` → 301 direct `/ar` ; `/temoignages/` → 301 `/avis` ; `/tarifs-devis/` → 301 `/contact` ; `/favicon.ico` → 301 `/favicon.svg` (200) ; `/services/` et `/blog/.../` un seul saut ; sitemap 51 URL, 132 alternates, 51 `lastmod` à `2026-12-17` ; `/admin/avis` en 200.
- Aucun design, aucune photo, aucun carrousel, aucun texte visible modifiés ; domaine toujours non touché.

### LOT C — textes et vidéo appliqués le 18 décembre 2026 ; variable en attente

- P2-2 appliqué (14 descriptions + 1 title), commit `a6ee879`, production revérifiée : audit des 51 URL sans title > 65 ni description > 165, `check-live` 38/38. Vérifications : `npm test` 0 (208 scripts : 200 réussis, 8 ignorés ; 68/68 lib), lint 0/0, typecheck 0, build OK.
- P2-3 : essai montré puis validé par hamza (« Appliquer la boucle vidéo 12 s ») ; boucle remplacée dans `public/videos` (678 Ko / 1,4 Mo), docs mises à jour, vérifié en production (12 s, 854×480, `check-live` 38/38), commit `40d40e8`.
- P2-1 : variable Vercel `VITE_GROK_EXTENSIONS=0` non posée ; attente de validation et d'accès Vercel.

### Bilan PHASE 1 (à valider par hamza avant la PHASE 2)

- **Terminé et vérifié** : LOT A (tests du gabarit conditionnels, lint 0/0), LOT B (redirections directes, favicon, `lastmod` par page, frein admin, renvoi doc), LOT C textes (14 meta descriptions + 1 title) et vidéo (boucle 12 s, 1,4 Mo / 678 Ko).
- **Vérifié à chaque étape** : typecheck 0 erreur, lint 0 erreur / 0 avertissement, `npm test` sort en 0 (208 tests scripts : 200 réussis, 8 ignorés gabarit ; 68/68 lib), build OK. Production : `check-live` 38/38, 51 URL, 132 alternates, 0 title > 65, 0 description > 165, vidéo 12 s 854×480.
- **Restant hors exécution** : P2-1 (variable Vercel `VITE_GROK_EXTENSIONS=0`, accord et accès attendus) ; P3-3 (photos, volontairement non touchées).
- **Prêt pour la PHASE 2** : validation métier et SEO local (villes, libellés, GPS, réseaux, WhatsApp, Google Business Profile).

## PHASE 2 — Validation métier et SEO local

> Tableau de validation des informations commerciales (valeurs, sources, fiabilité, actions) : [`docs/validation-metier-phase2.md`](validation-metier-phase2.md) — lot 2.0, créé le 18/12/2026 depuis l'audit PHASE 2.

### État vérifié le 18 décembre 2026 (14 h 15 UTC)

- **NAP conforme** : nom `TAMUDA INJAD`, adresse Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan, trois téléphones et `tamuda.injad@gmail.com` identiques sur `/`, `/contact`, `/ar/contact`, `/mentions-legales`, `/a-propos`, `/zone-intervention` et dans le JSON-LD.
- **JSON-LD** : `LocalBusiness` + `EmergencyService` valide, `areaServed` Tétouan, horaires 24h/24, 5 prestations ; `sameAs` vide (aucun réseau officiel vérifié) ; `geo` = `35.567056, -5.370667` et `postalCode` `93030` (appliqués en production le 18/12/2026, `39c4978` ; provenance officielle du code postal et point d'entrée à confirmer).
- **Pages villes** : `/ambulance-martil`, `/ambulance-mdiq`, `/ambulance-fnideq` existent, FR seulement, dans le sitemap, textes prudents (demandes étudiées au cas par cas, sans promesse) ; elles restent telles quelles après la réponse « au cas par cas » du 18/12. **Article 7** : déployé en production le 18/12 (slug `ambulance-martil-mdiq-fnideq`, FR et AR) ; `areaServed` reste limité à Tétouan.
- **Présence en ligne** : le site n'apparaît pas dans les recherches publiques « TAMUDA INJAD ambulance Tétouan » ni en arabe ; aucune fiche `telecontact.ma` trouvée ; aucune fiche Google Business Profile vérifiable sans compte Google ; des publications Facebook tierces « شركة تمودة إنجاد – تطوان » circulent avec des numéros **06 70 13 28 38** et **06 67 38 60 98** différents des numéros officiels.
- **WhatsApp** : masqué (`whatsappPhone` vide).

### Points ouverts Phase 2 (détail et brouillons GBP dans le document joint à la conversation)

| ID | Priorité | Point | Action proposée | Statut |
| --- | --- | --- | --- | --- |
| M1 | **P1** | Villes Martil/M'diq/Fnideq non confirmées | Scénario (b) retenu par hamza le 18/12 : les trois communes au cas par cas, sans zone garantie. Pages villes conservées telles quelles, `areaServed` Tétouan inchangé, article 7 FR/AR déployé en production (`main` `1858db2`) | ✅ Répondu et déployé (18/12) |
| M2 | **P1** | GPS et code postal initialement approximatifs/non confirmés | Reçus et appliqués le 18/12 : adresse confirmée ; code postal 93030 (document de la propriétaire ; source officielle à confirmer) ; GPS 35.567056, -5.370667 (point d'entrée à confirmer). JSON-LD FR/AR déployés (`39c4978`), vérifiés sur 53 URL + `check-live` 38/38 | Appliqué ; restent 2 confirmations (provenance officielle, point d'entrée) |
| M3 | **P1** | Aucune fiche Google Business Profile vérifiée | Kit prêt (`docs/google-business-profile-kit.md`) : NAP exact, catégorie, descriptions FR/AR, services, zone, photos, procédure | Prêt ; attente compte Google de hamza (lot 2.4) |
| M4 | **P1** | Publications Facebook tierces avec des numéros différents | Confirmés hors site (lot 2.3) ; profils officiels inconnus ; `sameAs` reste vide | Attente réponse hamza |
| M5 | **P2** | Libellés des 5 services et horaires à reconfirmer | Audités le 18/12/2026 (lot 2.2) : cohérents FR/AR, conservés ; correction de parité AR urgences | ✅ Traité (lot 2.2) |
| M6 | **P2** | WhatsApp masqué | Vérifié (lot 2.3) : aucun lien `wa.me` rendu ; activation par `site.config.json` seulement | Attente d'un numéro officiel |
| M7 | **P2** | Aucune citation/annuaire identifié | Étude prête (`docs/annuaires-locaux-maroc.md`) : telecontact.ma, Kompass Maroc, Kerix.net ; rien créé | Prêt ; attente accord de hamza (lot 2.5) |
| M8 | **P3** | Pages villes sans version arabe ; article 7 non publié | Article 7 FR/AR déployé (lié aux pages villes en FR, aux pages arabes existantes en AR) ; versions arabes des pages villes non créées (villes non confirmées comme zones garanties) | ✅ Article 7 déployé (18/12) ; pages villes AR non prévues |

### Déjà traités les jours précédents (pour mémoire, ne pas refaire)

- Article 7 FR/AR « Ambulance depuis Martil, M'diq ou Fnideq » déployé le 18 décembre 2026 (`4e9d85a`, `1858db2`) ; sitemap 51 → 53 URL ; villes confirmées « au cas par cas », pages villes inchangées.
- Articles 11 et 12 FR/AR publiés et déployés (`1bdb577`, `dcd7ba1`) ; sitemap 47 → 51 URL.
- Corrections de la mission master déployées (crédits photo, `llms.txt` 15/141, H1 `/avis`, image JSON-LD, alt et légendes, benchmark).
- 9 photos de l'habitacle, du matériel et de la flotte intégrées ; carrousels accessibles FR/AR ; formulaire d'avis et modération codés (inactifs tant que la base n'est pas branchée).
- GA4 codé derrière consentement (inactif tant que l'identifiant n'est pas fourni) ; Search Console non ouverte.

### Points qui ne sont pas de la Phase 1 (rappel du placement)

- **Phase 2** : confirmation des villes Martil/M'diq/Fnideq et article 7 ; libellé « accompagnement médical » ; GPS exact et code postal ; réseaux sociaux (`sameAs`) ; numéro WhatsApp ; horaires 24/7 ; Google Business Profile.
- **Phase 3** : Search Console (vérification, sitemap, indexation), GA4 (`VITE_GA_MEASUREMENT_ID`), Bing Webmaster Tools, suivi 90 jours.
- **Phase 4** : activation des avis (PostgreSQL `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN`, `REVIEWS_SALT`), WhatsApp si confirmé, calendrier éditorial suivant, conversions.
- **Phase 6** : achat de `tamudainjad.com` chez Namecheap et connexion à Vercel (`SITE_URL`, redirections, vérifications) — rien avant.

## Journal des décisions

- 18 décembre 2026 — Branche `lien-article-13-14` fusionnée dans `main` en fast-forward (`36929bd` → `de1b713`) et poussée après validation de hamza (« Pousser main et déployer ») : ajout du lien contextuel article 13 → article 14 FR (`/blog/transport-rendez-vous-medical-tetouan`) et AR (`/ar/blog/transport-rendez-vous-medical-tetouan`) dans le bloc « related » final (`src/lib/blog.ts`, 2 lignes). Vérifié en production : `check-live` 41/41, les deux pages article 13 en 200 avec un seul H1 et le lien présent dans le HTML, sitemap inchangé 57 URL (150 alternates).
- 18 décembre 2026 — Branche `contenu-article-14` fusionnée dans `main` en fast-forward (`b2da406` → `aa25ba3`) et poussée, après validation de hamza (« Fusionner et déployer la branche ») : article 14 FR/AR « Transport sanitaire pour un rendez-vous médical à Tétouan » (`/blog/transport-rendez-vous-medical-tetouan`, `/ar/blog/transport-rendez-vous-medical-tetouan`, 7 FAQ FR / 8 FAQ AR, 2 photos réelles), paire hreflang réciproque, sitemap 55 → 57 URL (150 alternates), `docs/strategie-contenu.md` mis à jour. Vérifié en production : `check-live` 41/41, les deux routes en 200 (1 H1, canonical, hreflang fr-MA/ar-MA/x-default, JSON-LD Article + FAQPage, images 200), sitemap 57 URL avec les deux nouvelles entrées.
- 18 décembre 2026 — Branche `contenu-article-13` fusionnée dans `main` en fast-forward (`f63cfe8` → `9ecd0e6`) et poussée, après validation de hamza (« Fusionner et déployer la branche ») : article 13 FR/AR « Ambulance privée à Tétouan » (`/blog/ambulance-privee-tetouan`, `/ar/blog/ambulance-privee-tetouan`, 7 FAQ chacun, 2 photos réelles), paire hreflang réciproque, sitemap 53 → 55 URL (144 alternates). Vérifié en production : `check-live` 41/41, les deux routes en 200 (1 H1, canonical, hreflang FR/AR/x-default, JSON-LD unique avec Article et FAQPage, images 200), sitemap 55 URL avec les deux nouvelles entrées.
- 18 décembre 2026 — Branche `fix-boucle-blog` fusionnée dans `main` en fast-forward (`ea90e0b` → `a9b0815`) après validation de hamza : `vercel.json` ajoute une règle 301 `"/blog/"` → `"/blog"` (la règle générique `/blog/:path*/` renvoyait `/blog/` vers elle-même) ; `scripts/check-live.mjs` contrôle désormais `/blog/` → 301 `/blog`. Vérifié en production : `/blog/` → 301 `/blog` → 200 (plus de boucle), `/blog/<article>/` inchangé, `check-live` 41/41.
- 18 décembre 2026 — Branche `check-live-balise` fusionnée dans `main` en fast-forward (`66504c5` → `607a817`) après validation de hamza : `scripts/check-live.mjs` exige désormais `<meta name="google-site-verification">` dans le `<head>` SSR (une balise, format valide) et compare la valeur si `VITE_GOOGLE_SITE_VERIFICATION` est définie sans l'afficher ; `msvalidate.01` contrôlée si présente. Vérifié : production 40/40, build local sans variable → « absente », mauvais jeton → échec. Diagnostic balise (message 21819675) : présence confirmée dans le HTML SSR, cause = décalage de promotion du déploiement Vercel.
- 18 décembre 2026 — Branche `phase3-execution` fusionnée dans `main` en fast-forward (`b411c99` → `99f7ea7`) et poussée, après validation de hamza (« Fusionner et déployer la branche ») ; Vercel production à jour ; vérifié en ligne : `check-live` 38/38, sitemap 53 URL, aucune balise de vérification rendue sans variable, aucun script Google dans le HTML, bundle contenant `clic_telephone` / `ouverture_mailto` déployé, audit des 53 URL 0 anomalie. En attente : balise Search Console, Bing, identifiant GA4 `G-…` et variables Vercel correspondantes.
- 18 décembre 2026 — PHASE 3 démarrée sur la branche `phase3-execution` (`ae21a14`, non fusionnée ; `main` = `b411c99`) : `src/lib/site-verification.ts` + `__root.tsx` (balises `google-site-verification` / `msvalidate.01` rendues seulement si `VITE_GOOGLE_SITE_VERIFICATION` / `VITE_BING_SITE_VERIFICATION` sont définies) ; `analytics.ts` (événements `clic_telephone`, `clic_whatsapp`, `clic_email`, `ouverture_mailto`, `trackEvent` soumis à consentement + identifiant, `installConversionTracking`), `analytics-consent.tsx`, `ContactForm` (`ouverture_mailto` avant l'ouverture du `mailto:`) ; docs `phase3-demarrage.md`, `phase3-tableau-suivi.md`, `analytics.md`. Tests : typecheck/lint 0, 200 scripts + 73/73 lib, build OK, vérifs navigateur consentement/événements en build local avec valeurs de test jamais commitées. Aucun identifiant réel, aucune fusion.
- 18 décembre 2026 — Branche `phase2-execution` fusionnée dans `main` en fast-forward (`19b2f8e` → `325ca92`) et poussée, après validation de hamza (« Fusionner et déployer la branche ») ; Vercel production à jour ; `check-live` 38/38 ; sitemap 53 URL (138 alternates) ; vérifié en ligne : JSON-LD arabe sur `/ar/avis` (`areaServed` تطوان), plus de lien `/tarifs-devis` sur `/ambulance-fnideq`, paragraphe AR ajouté sur `/ar/services/urgences-secours`, `lastmod` au 18/12 sur ces 3 pages ; audit des 53 URL : 0 anomalie, 54 liens internes sans lien cassé.
- 18 décembre 2026 — PHASE 2, lots 2.2 à 2.6 exécutés sur la branche `phase2-execution` (empilée sur `doc-lot-2.2-audit`, poussée, **non fusionnée**) : audit prestations/horaires FR/AR et corrections (`ba11843` : JSON-LD arabe sur `/ar/avis`, lien Fnideq vers `/contact`, paragraphe AR urgences), `lastmod` (`d1364c0`) ; documents `docs/phase2-rapport-cloture.md`, `docs/google-business-profile-kit.md`, `docs/annuaires-locaux-maroc.md`, `docs/phase3-plan-execution.md` ; `docs/validation-metier-phase2.md` mis à jour. Audit final des 53 URL : 53/53 en 200, 1 H1, canonicals et hreflang OK, JSON-LD valide sans doublon, 1 lien interne vers redirection corrigé. Production inchangée (`main` `19b2f8e`).
- 18 décembre 2026 — Plan opérationnel PHASE 2 (lots 2.2 à 2.6) validé par hamza (choix « Valider le plan PHASE 2 »). Lot 2.2 : audit préalable en lecture seule réalisé (recensement des 5 prestations, horaires, équipements et conventions affichés ; occurrences et fichiers concernés) et consigné dans `docs/validation-metier-phase2.md` sur la branche `doc-lot-2.2-audit`. Aucune modification de code ; en attente des informations de l'entreprise (prestations, libellé « accompagnement médical », horaires, équipements/conventions) et, pour le lot 2.3, du numéro WhatsApp et des profils officiels.
- 18 décembre 2026 — Lot 2.1 code déployé en production après validation de hamza (« Déployer en production ») : `main` `b552255` → `39c4978` (fast-forward de `code-lot-2-1-localisation`), Vercel production à jour, `check-live` 38/38 ; sur les 53 URL : 8 pages `LocalBusiness` portent `"postalCode":"93030"` et `"geo": 35.567056, -5.370667`, plus aucune ancienne valeur. Restent à confirmer : provenance officielle du code postal et point d'entrée.
- 18 décembre 2026 — Lot 2.1 : documentation fusionnée dans `main` après validation de hamza (`516d015` → `36a9644`, fast-forward) ; code du site inchangé. Restent à confirmer : source officielle du code postal 93030, point d'entrée exact du GPS, puis autorisation de modifier `postalCode` et `geo`.
- 18 décembre 2026 — Lot 2.1 (documentaire) : hamza transmet l'adresse confirmée par la propriétaire, le code postal proposé 93030 (document de correspondance des codes postaux de la propriétaire : `TETOUAN | IMMEUBLE MTALSSI | 93030` ; entrée distincte `RESIDENCE MTALSI | 93020`) et le GPS proposé 35.567056, -5.370667 (`35°34'01.4"N 5°22'14.4"W`). Vérification géographique partielle (point sur le bord sud de la voie « Boulevard Hassan II » selon OSM, à ~131 m du jardin Riyad Al Ochak et ~260 m du point provisoire ; aucune source publique ne confirme l'entrée de l'Immeuble Mtalssi). `docs/validation-metier-phase2.md` et ce document mis à jour sur la branche `doc-lot-2.1-localisation` ; `postalCode` et `geo` du code inchangés (accord requis).
- 18 décembre 2026 — Lot 2.0 (documentation seule) : `docs/validation-metier-phase2.md` créé sur la branche `doc-validation-phase2` (tableau des 30 informations commerciales, sources S1–S8, réponses connues, lots 2.0 à 2.6) ; lien ajouté dans ce document. Fusionné dans `main` le 18/12 après autorisation de hamza (`383aa71` → `cd9d686`). Aucune modification de `src/`, `public/` ni `site.config.json`.
- 18 décembre 2026 — Article 7 déployé en production après validation de hamza (« Déployer en production ») : `main` `9b5c3de` → `1858db2` (fast-forward), Vercel production à jour, `check-live` 38/38, sitemap 53 URL, article FR/AR et 3 pages villes vérifiés en ligne (desktop et mobile), blog complet (12 articles FR + 12 AR).
- 18 décembre 2026 — Réponse de hamza sur les villes (M1) : Martil, M'diq et Fnideq sont traitées **au cas par cas**, sans zone garantie. Scénario (b) appliqué : les trois pages villes restent telles quelles, `areaServed` reste Tétouan, et l'article 7 est rédigé FR/AR (slug `ambulance-martil-mdiq-fnideq`) sur la branche `contenu-article-7`, soumis à validation avant fusion et production. Sitemap passé de 51 à 53 URL sur la branche.
- 17-18 décembre 2026 — Articles 11 et 12 du blog rédigés en FR et AR, publiés en production (`main` `592de8c` → `dcd7ba1`), 51 URL, `check-live` 38/38.
- 18 décembre 2026 — Réordonnancement du projet : le domaine `tamudainjad.com` devient la PHASE 6, après validation des phases 1 à 5. Le site reste sur `ambulancetamuda.vercel.app`.
- 18 décembre 2026 — PHASE 1 validée par hamza ; PHASE 2 lancée : audit SEO local livré, aucune modification effectuée, confirmations métier attendues.
- 18 décembre 2026 — PHASE 1 : audit technique livré ; aucune correction exécutée avant validation.
- 18 décembre 2026 — LOT C (vidéo) validé et exécuté : boucle 12 s appliquée, documentation mise à jour, production revérifiée (`40d40e8`).
- 18 décembre 2026 — LOT C (textes) validé et exécuté : 14 meta descriptions et 1 title raccourcis ; déployé sur `main` (`a6ee879`). Essai vidéo 12 s présenté ; variable Vercel non modifiée.
- 18 décembre 2026 — LOT B validé et exécuté : redirections directes, favicon, `lastmod` par page, frein de connexion admin, renvoi documentaire ; déployé sur `main` (`84e9d2b`), production revérifiée.
- 18 décembre 2026 — LOT A validé et exécuté : P1-1 (tests du gabarit conditionnels) et P1-2 (`reviewCopy` isolé) ; tests, lint, typecheck et build verts ; déployé sur `main` (`917cb40`, suivi `c643ab0`), production revérifiée : `check-live` 38/38, `/avis`, `/ar/avis`, `/admin/avis` en 200 avec le message d'inactivité attendu, aucune erreur console applicative.

## Mission globale de finalisation — 19 décembre 2026

- **PHASE 0** : état réel vérifié — `main` = `bb18baa`, production 41/41, sitemap 57 URL / 150 alternates, 57/57 en 200, blog 14 articles FR/AR ; deux chaînes de redirection en 2 sauts (`/Temoignages`, `/Tarifs-Devis`) détectées ; `og:image` retiré sur `*.vercel.app` par la règle de plateforme (sera rendu sur domaine personnalisé) ; 266 `<img>` sans alt ni dimensions manquants.
- **PHASE 1** (branche `contenu-articles-15-16`, commit `473253a`, poussée, non fusionnée) : article 15 « Transfert hospitalier à Tétouan » FR (1 169 mots) / AR (876 mots), article 16 « Transport de patients à Tétouan » FR (1 249 mots) / AR (971 mots), 7/8 FAQ, 2 photos réelles chacun ; liens croisés 13-16 ; sitemap 57 → **61 URL / 162 alternates** ; `docs/strategie-contenu.md` mis à jour. Preview : https://ambulancetamuda-git-contenu-articles-15-16-chama-f6af.vercel.app/ (SSO).
- **Fusion et déploiement du 19 décembre 2026** : `seo-technique-finalisation` (`8429068`) fusionnée dans `main` en fast-forward (inclut `contenu-articles-15-16` `473253a`) et poussée sur `origin/main` ; production `https://ambulancetamuda.vercel.app/` vérifiée après déploiement : sitemap **61 URL / 162 alternates**, articles 15 et 16 FR/AR en 200 (1 H1, 3 blocs JSON-LD, hreflang fr-MA / ar-MA / x-default), `/Temoignages` → `/avis` et `/Tarifs-Devis` → `/contact` en 301 direct, `scripts/check-live.mjs` **41/41** ; typecheck, lint, tests (73/73 lib + scripts dont `redirects.test.mjs`) et build OK avant push.
- **Audit de clôture pré-domaine du 19 décembre 2026 (soir)** (branche `audit-cloture-pre-domaine`, docs seuls) : production 61/61 en 200 (sitemap 61 URL / 162 alternates), canonicals 61/61, hreflang 54 paires + 7 pages FR seules sans anomalie, JSON-LD valide partout, 0 `alt` manquant, 111 liens internes sans casse, redirections 301 directes, 404 en noindex, 10 pages clés responsive 390/1280 px OK, `check-live` 41/41 ; GA4 inactif faute de `VITE_GA_MEASUREMENT_ID`, Bing sans `VITE_BING_SITE_VERIFICATION` ; kits Telecontact/Kerix/Kompass, GBP et procédures Bing Places/Apple Business Connect vérifiés, NAP identique au JSON-LD ; seule anomalie : erreur console CSP `grok.com/.../extensions.js` (à couper via `VITE_GROK_EXTENSIONS=0`). Rapport : `docs/plan-finalisation-lancement.md` §8.
- **Clôture technique du 20 décembre 2026** : redéploiement Vercel `8KTZXsMVG` avec `VITE_GROK_EXTENSIONS=0` et `VITE_GA_MEASUREMENT_ID` (GA4 actif, `G-CK0M7ZKTQ4`) ; audit production : script Grok absent, 0 erreur console, bannière de consentement opérationnelle, 0 requête Google avant « Accepter », refus respecté, `anonymize_ip: true`, événements `clic_telephone`/`clic_email`/`ouverture_mailto` envoyés, `clic_whatsapp` conditionnel inactif ; 61/61 en 200, hreflang 0 anomalie, 111 liens OK, responsive 20/20, `check-live` 41/41 ; `audit-cloture-pre-domaine` fusionnée dans `main` (`f189aa5`, 4 fichiers docs). Documentation de clôture sur branche `docs-cloture-finale` (`docs/analytics.md`, `docs/plan-finalisation-lancement.md`, `docs/tableau-suivi-seo.md`, `docs/suivi-projet.md`). Restent : suivi GSC/Bing, GBP, annuaires, code postal/GPS, `DATABASE_URL`/`REVIEWS_ADMIN_TOKEN`, domaine `.com`.
- **PHASE 2** (branche `seo-technique-finalisation`, empilée, non fusionnée) : audit des 61 pages (0 anomalie canonique/hreflang/JSON-LD/titre/description/lang-dir/noindex, 111 liens internes sans 404), redirections 301 directes `/Temoignages` → `/avis` et `/Tarifs-Devis` → `/contact` (avant : 2 sauts) + `scripts/redirects.test.mjs`.
- **PHASES 3 à 10** : GA4 préparé et documenté (inactif, `VITE_GA_MEASUREMENT_ID` absent) ; suivi Search Console consolidé (`docs/tableau-suivi-seo.md`) ; kit annuaires complété et vérifié absent des 3 annuaires + procédures Bing Places/Apple Business Connect ; GBP kit complété (FAQ, validation) et recherche Maps du 19/12 sans fiche ; présence numérique auditée ; tests UX mobile/tablette/desktop et CWV mobile locaux ; dossier de passation et audit final A/B/C dans `docs/plan-finalisation-lancement.md` ; plan de migration `tamudainjad.com` dans `docs/guide-migration-domaine.md` (61 correspondances URL). Aucune fusion, aucun déploiement, aucun changement DNS/Vercel.

## Index des documents

| Document | Contenu |
| --- | --- |
| `docs/suivi-projet.md` | Ce document : vue d'ensemble, roadmap, état par phase, décisions |
| `docs/validation-metier-phase2.md` | Tableau de validation des informations commerciales (PHASE 2) : valeurs, sources, fiabilité, actions |
| `docs/phase2-rapport-cloture.md` | Rapport de clôture PHASE 2 (lots 2.2 à 2.6) et audit final des 53 URL |
| `docs/google-business-profile-kit.md` | Kit Google Business Profile : NAP, catégorie, descriptions FR/AR, services, photos, procédure |
| `docs/annuaires-locaux-maroc.md` | Étude des annuaires professionnels marocains et NAP prêt |
| `docs/phase3-plan-execution.md` | Plan d'exécution PHASE 3 : Search Console, Bing, GA4, suivi |
| `docs/phase3-demarrage.md` | PHASE 3 — démarrage : audit, préparation des lots 3.1 à 3.4, fichiers, tests, actions de hamza |
| `docs/phase3-tableau-suivi.md` | Tableau de référence du suivi (53 URL, indicateurs, requêtes, erreurs, événements) |
| `docs/strategie-contenu.md` | Calendrier éditorial, suivi mensuel SEO |
| `docs/audit-seo-2026-12-15.md` | Audit SEO initial |
| `docs/rapport-executif-master-2026-12-17.md`, `docs/rapport-technique-master-2026-12-17.md`, `docs/plan-execution-master-2026-12-17.md` | Mission master : rapport, preuves, plan |
| `docs/benchmark.md` | Benchmark concurrentiel local |
| `docs/performance.md` | Mesures LCP/CLS et poids, historique des photos |
| `docs/avis-clients.md` | Fonctionnement, sécurité et activation des avis |
| `docs/analytics.md` | GA4 et consentement |
| `docs/lancement-domaine-google.md` | Plan domaine, Search Console, Google Business Profile |
| `docs/mise-en-production.md` | Procédure de mise en production et retour arrière |
| `docs/plan-finalisation-lancement.md` | Plan de finalisation, dossier de passation (14 points) et audit final A/B/C |
| `docs/tableau-suivi-seo.md` | Tableau de suivi SEO consolidé (articles 13-16 FR/AR, sitemap, performances, plan 7 jours) |
| `docs/guide-migration-domaine.md` | Plan complet de migration vers `tamudainjad.com` et correspondance des 61 URL |
| Plan finalisation / indexation SEO (livré en conversation) | Plan priorisé antérieur au réordonnancement en 6 phases |
