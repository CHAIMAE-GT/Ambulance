# Rapport exécutif — Mission master TAMUDA INJAD

Date : 17 décembre 2026 (UTC). Auteur : Spark. Périmètre : dépôt `CHAIMAE-GT/Ambulance`, branche `seo-international-404-301` (= `main` = `80a5d1a`), site en production https://ambulancetamuda.vercel.app, branche de correction `seo-master-audit-20261217`. Toutes les affirmations de ce rapport ont été vérifiées dans le dépôt ou sur le site en ligne le 17 décembre 2026 ; rien n'est repris d'un audit précédent sans contrôle.

**Mise à jour — 17 décembre 2026, 23 h UTC** : sur le choix « Déployer les corrections » de hamza, la branche `seo-master-audit-20261217` a été avancée en fast-forward dans `main` (commit `e91fc1f`), poussée, et déployée en production par Vercel. Vérifié en ligne après déploiement : `check-live` 38/38 ; crédits photo FR/AR et mentions légales, `alt`/dimensions de `/a-propos`, H1 `/avis`, `llms.txt` et image JSON-LD corrigés. Les mentions « Réalisé mais non déployé » ci-dessous décrivent l'état juste avant ce déploiement ; ces six corrections sont désormais terminées et vérifiées en production.

## 1. Objectif

Répondre aux 10 questions de la mission master sur l'état réel de TAMUDA INJAD, livrer un rapport technique et un plan d'exécution, corriger seulement ce qui est faisable avec les accès disponibles, sans déploiement en production ni modification DNS, puis mettre à jour le benchmark des cinq concurrents.

## 2. Réponses explicites aux 10 questions

**1. Le site actuel est-il techniquement sain ? — Oui.**
47 URL du sitemap sur 47 répondent 200 ; 48 liens internes uniques testés, 0 cassé ; 47 pages contrôlées en fenêtre mobile 390 px : un seul H1, aucun débordement horizontal, aucune image cassée, toutes les images ont un `alt` ; page d'accueil et page service mesurées en 4G lente : LCP 2,22 s et 2,52 s, CLS 0,017 et 0,002 ; en-têtes de sécurité complets (CSP, HSTS, nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy) ; `node scripts/check-live.mjs` : 38/38 en production. Seule anomalie constatée sans impact visiteur : un script tiers injecté par la plateforme (`grok.com/grok-app-builder/extensions.js`) est bloqué par la CSP sur toutes les pages (erreur console uniquement).

**2. Les sept commits annoncés sont-ils toujours présents ? — Oui.**
Tous ancêtres de `main` = `80a5d1a` : `a91d57a` (hreflang/source unique), `5116991` (redirections/404), `64b75fa` (vidéo/polices), `54813a7` (avis), `5ef4151` (docs audit), `5c6b18a` (robustesse base), `1826cad` (mesure). Depuis, 19 commits (articles, mise en production, GA4, photos…) sont venus s'ajouter, sans réécriture d'historique.

**3. Les corrections SEO sont-elles réellement intégrées ? — Oui, en production.**
La production sert le dernier commit de `main` (`80a5d1a`) : paragraphe « Comment faire votre demande » recomposé (commits `0935bd5`), 2e série de photos en ligne (fichiers WebP 200), sitemap à 47 URL avec 120 alternates, hreflang, canonicals et JSON-LD vérifiés page par page. Les corrections de la présente mission sont sur la branche `seo-master-audit-20261217` et **pas encore déployées** (voir §4).

**4. Le domaine .com est-il correctement configuré ? — Non vérifiable en l'état ; rien n'a été modifié.**
Le nom exact du .com n'a pas été communiqué. Les noms plausibles vérifiés le 17/12 par whois/DNS (`tamudainjad.com`, `ambulancetamuda.com`, `tamuda-injad.com`, `ambulance-tetouan.com`, `tamudainjad.net`, `tamudainjad.ma`, `ambulancetamuda.ma`, `ambulance-tetouan.ma`, `tamuda-injad.ma`) ne sont **pas enregistrés/résolvables** (whois « No match » / « No Object Found », aucune réponse A ou www). Aucun accès Namecheap ni Vercel n'est disponible ici. Seul constat sûr : `https://ambulancetamuda.vercel.app` fonctionne (TLS `*.vercel.app` valide jusqu'au 29 janvier 2027, HTTP → 308 → HTTPS, HSTS). **Question à hamza : quel est le nom exact du .com existant ?**

**5. Le sitemap est-il valide ? — Oui, avec une réserve.**
`/sitemap.xml` répond 200, XML bien formé, 47 URL = 27 FR + 20 AR, 120 balises `xhtml:link` (`fr-MA`, `ar-MA`, `x-default`), toutes les URL en 200. Réserve (P3) : le `lastmod` est identique (`2026-12-17`, date de build) sur toutes les URL ; ce n'est pas une erreur mais un signal de fraîcheur peu précis.

**6. Les 29 URL sont-elles accessibles ? — Oui, et elles sont désormais 47.**
Le sitemap compte 47 URL (27 FR + 20 AR) ; les 47 répondent 200, dont les 29 de l'ancien relevé. Aucune URL du sitemap en 301, en 404 ou en `noindex`.

**7. Les versions FR/AR sont-elles correctement liées ? — Oui.**
20 paires FR/AR déclarées dans `seo-pages.json`, chacune portant `fr-MA`, `ar-MA` et `x-default` ; réciprocité vérifiée sur les 47 pages : 0 anomalie ; `x-default` pointe sur la version FR ; les 7 pages sans traduction (à propos, zone, 3 villes, mentions, confidentialité) ne portent pas d'alternate, ce qui est cohérent. `lang`/`dir` corrects sur les 47 pages (`ar` + `rtl` sur `/ar…`).

**8. Les données structurées sont-elles valides ? — Oui (syntaxe et structure), validation Google officielle non faite.**
47/47 pages portent du JSON-LD analysable : `LocalBusiness`+`EmergencyService` (8), `WebSite` (2), `WebPage` (47), `Service` (13), `BreadcrumbList` (26), `FAQPage` (35), `Article` (18, 9 FR + 9 AR). Aucun `AggregateRating` (aucun avis publié). Pas de test Rich Results officiel possible sans accès Google ; les FAQ structurées correspondent à du texte visible. Une incohérence corrigée en branche : l'image du `LocalBusiness` pointait sur une photo Wikimedia de la ville (`ville.jpg`) au lieu d'une photo réelle de l'entreprise.

**9. Les formulaires et le système d'avis fonctionnent-ils ? — Formulaire de contact : oui. Avis : prêt mais non activé.**
Formulaire de contact : validation côté client testée en navigateur (messages d'erreur sur envoi vide ; envoi valide → « Message prêt. » + texte préparé ; ouvre `mailto:tamuda.injad@gmail.com` ; champ piège contre robots ; rien n'est enregistré sur le site — conforme à la politique de confidentialité).
Avis : `/avis` et `/ar/avis` affichent « La réception des avis n'est pas encore activée » avec repli e-mail ; `/admin/avis` répond 200 avec `X-Robots-Tag: noindex, nofollow` et indique « Aucun jeton n'est configuré ». Cause vérifiée : `DATABASE_URL` et `REVIEWS_ADMIN_TOKEN` absents de la production (`reviewStorageReady` faux ; admin non configuré). Le code (validation Zod, honeypot, délai mini 4 s, 5 avis/h par empreinte salée, modération `pending/approved/rejected/flagged`, aucune donnée de santé) est complet et couvert par 65 tests unitaires.

**10. Dix prochaines actions prioritaires** — voir §5.

## 3. Ce qui a été corrigé dans cette mission

Branche dédiée `seo-master-audit-20261217` créée depuis `80a5d1a`, commits poussés sur GitHub, **aucun déploiement en production, aucun changement DNS, aucune migration**.

| # | Correction | Priorité | Statut | Fichier(s) |
| --- | --- | --- | --- | --- |
| 1 | Mentions photographiques fausses : le pied de page FR/AR et les mentions légales affirmaient que les photos ne montraient ni véhicules, ni personnel, ni locaux, alors que 25 photos réelles de l'entreprise sont en ligne (et créditaient uniquement Wikimedia) | P1 | Réalisé mais non déployé | `src/components/chrome.tsx`, `src/lib/content-ar.ts`, `src/routes/_site/mentions-legales.tsx` |
| 2 | `a-propos` : `alt` erroné (« vue aérienne … plusieurs ambulances ») sur une photo de devanture avec l'équipe ; dimensions 1600×969 au lieu de 1365×768 | P1 | Réalisé mais non déployé | `src/routes/_site/a-propos.tsx` |
| 3 | Légendes/alt trompeurs sur trois photos de service (flotte, convoi, équipe) reformulés d'après ce que montre réellement chaque image | P2 | Réalisé mais non déployé | `src/lib/site.ts` |
| 4 | `llms.txt` : erreur factuelle « le SAMU (15) » (le 15 est la Protection civile, le 141 le SAMU) et villes Martil/M'diq/Fnideq présentées comme zones desservies alors qu'elles restent conditionnelles | P1 | Réalisé mais non déployé | `public/llms.txt` |
| 5 | `/avis` : H1 « Ils nous font confiance — Avis de nos clients » alors qu'aucun avis n'est publié → « Avis de nos clients » | P2 | Réalisé mais non déployé | `src/components/reviews.tsx` |
| 6 | JSON-LD `LocalBusiness.image` : photo Wikimedia de la ville remplacée par une photo réelle de l'entreprise (`ambulance-devant-agence.jpg`) | P2 | Réalisé mais non déployé | `src/lib/site.ts` |
| 7 | Benchmark des 5 concurrents entièrement remis à jour (relevé du 17/12, rendu mobile inclus) | — | Terminé et vérifié | `docs/benchmark.md` |
| 8 | Rapports exécutif, technique et plan d'exécution | — | Terminé et vérifié | `docs/rapport-*.md`, `docs/plan-execution-*.md` |

Vérifications de la branche : typecheck 0 erreur, lint 0 erreur (1 avertissement préexistant), 65/65 tests bibliothèque (8 échecs préexistants des scripts inchangés), build OK, contrôle local 35/38 (les 3 seuls écarts sont les en-têtes CSP/nosniff/Referrer, posés uniquement par Vercel), 17 routes FR/AR vérifiées en mobile et desktop sur le build local (200, un H1, footer et mentions corrigés, 0 image cassée, 0 débordement).

## 4. Ce qui reste ouvert

| Sujet | Priorité | Statut | Détail |
| --- | --- | --- | --- |
| Publier les corrections de la branche `seo-master-audit-20261217` | P1 | Réalisé mais non déployé | Attend l'accord de hamza (aucun déploiement production dans cette mission) |
| Activer les avis : `DATABASE_URL` (Postgres) + `REVIEWS_ADMIN_TOKEN` (≥ 24 caractères) + `REVIEWS_SALT` | P1 | En attente d'accès | Variables Vercel manquantes ; sans elles `/avis` reste inactif |
| Vérifier le domaine .com (nom exact, DNS Namecheap, www/non-www, HTTPS) | P1 | En attente d'accès | Aucun nom .com fourni ; candidats vérifiés non enregistrés ; rien modifié |
| Search Console : propriété du domaine, envoi du sitemap, suivi des performances | P1 | En attente d'accès | Aucune balise de vérification dans le HTML ; accès non fourni |
| Analytics GA4 : `VITE_GA_MEASUREMENT_ID` dans Vercel | P2 | En attente d'accès | Code + bannière de consentement prêts, aucun script actif constaté en production |
| Google Business Profile : catégorie, NAP, horaires, zone réellement desservie, avis réels | P1 | En attente d'accès | Aucun accès ; une page Facebook de l'entreprise ressort dans les recherches, aucun site TAMUDA |
| Couverture réelle de Martil, M'diq, Fnideq | P1 | En attente de validation métier | 3 pages existent, prudentes (« demande étudiée »), dans le sitemap ; à confirmer ou retirer |
| Libellés « transport médicalisé » / « accompagnement médical » | P1 | En attente de validation métier | Le site utilise « accompagnement médical » ; à confirmer |
| Articles 7, 11, 12 du calendrier | P2 | Recommandé mais non commencé | Aucun nouvel article dans cette mission ; 7 dépend des villes, 11 et 12 sont prêts à rédiger après validation |
| Performance accueil : 94 % du poids est la vidéo (3,39 Mo sur 3,62 Mo) | P2 | Recommandé mais non commencé | Piste : affiche seule au premier écran ou boucle plus courte — change le contenu de la vidéo, donc validation requise |
| Chaînes de redirection sur casse + barre finale (`/AR/`, `/temoignages/`, `/services//`) | P3 | Recommandé mais non commencé | Cas marginaux, 2 sauts au lieu d'un ; les URL normales sont en 1 saut |
| `lastmod` du sitemap identique sur toutes les URL | P3 | Recommandé mais non commencé | Nécessite des dates réelles par page |
| Script tiers `grok.com/grok-app-builder/extensions.js` bloqué par la CSP (erreur console sur toutes les pages) | P3 | Recommandé mais non commencé | Poser `VITE_GROK_EXTENSIONS=0` dans les variables de build Vercel (accès requis) |
| 21 meta descriptions > 160 caractères, 1 title > 65 caractères | P3 | Recommandé mais non commencé | Ajustement éditorial à faire sans casser les mots-clés |
| Pas de pare-feu anti-force brute sur `/admin/avis` | P3 | Recommandé mais non commencé | Jeton ≥ 24 caractères exigé ; ajout d'un seuil de tentatives à envisager |
| Validation Google officielle des données structurées (Rich Results Test) | P2 | En attente d'accès | Accès Google / Search Console |

## 5. Dix prochaines actions prioritaires (dans l'ordre)

1. **P1 — En attente d'accès** : poser `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN`, `REVIEWS_SALT` dans Vercel (Production), redéployer, puis tester le parcours avis de bout en bout (envoi → modération → publication) avec `scripts/e2e-avis.mjs`.
2. **P1 — En attente de validation par hamza** : relire et déployer la branche `seo-master-audit-20261217` (corrections de crédits photos, `llms.txt`, H1 `/avis`, image JSON-LD), puis passer `check-live` (38/38 attendu).
3. **P1 — En attente d'accès** : communiquer le nom exact du .com et l'accès Namecheap pour vérifier DNS/www/non-www/HTTPS sans rien changer ; si aucun domaine n'existe, acheter `tamudainjad.ma` (ou le .com) et suivre le plan `docs/lancement-domaine-google.md`.
4. **P1 — En attente d'accès** : ouvrir Search Console (vérification DNS ou balise), soumettre `sitemap.xml`, suivre les pages indexées et les requêtes locales quatre semaines avant toute décision de title.
5. **P1 — En attente d'accès** : reprendre Google Business Profile (nom exact, catégorie « Service d'ambulance », adresse, 3 numéros, horaires 24/7, zone = Tétouan seule tant que le reste n'est pas confirmé) ; CHAQUE avis réel reçu doit être sollicité par un canal neutre (fiche, e-mail post-trajet), jamais acheté ni rédigé.
6. **P1 — En attente de validation métier** : confirmer (a) la couverture réelle de Martil, M'diq, Fnideq (garder/retirer les 3 pages et l'article 7), (b) le libellé « accompagnement médical » vs « transport médicalisé », (c) l'adresse GPS exacte de l'immeuble pour le JSON-LD.
7. **P2 — En attente d'accès** : activer GA4 (`VITE_GA_MEASUREMENT_ID`) derrière le consentement existant ; créer un objectif de clic `tel:` et de clic « Préparer l'e-mail ».
8. **P2 — Recommandé non commencé** : publier les articles 11 (« Transporter une personne âgée à Tétouan ») et 12 (« Joindre une ambulance à Tétouan la nuit et le week-end ») en FR et AR, après validation métier, à raison d'un article toutes les deux semaines ; l'article 7 attend les villes.
9. **P2 — Recommandé non commencé** : alléger l'accueil (vidéo = 3,39 Mo sur 3,62 Mo) — affiche seule puis chargement différé ou boucle plus courte, avec validation du rendu par hamza.
10. **P2 — Recommandé non commencé** : construire la preuve locale — citations cohérentes (annuaires vérifiés, page Facebook existante, fiche Maps), photos réelles déjà en place (terminé), puis rapport mensuel simple (indexation, clics, appels, avis reçus).

## 6. Questions précises à hamza

**Accès**
1. Quel est le **nom exact du domaine .com** existant chez Namecheap (ex. `tamudainjad.com`, autre) ? Un accès Namecheap ou une capture de la zone DNS suffit pour vérifier sans modifier.
2. Accès **Vercel** (invitation au projet `ambulancetamuda`) pour : vérifier les variables d'environnement, consulter la Preview, poser `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN`, `REVIEWS_SALT`, `VITE_GA_MEASUREMENT_ID`, `VITE_GROK_EXTENSIONS=0`.
3. Accès **Google Search Console** (accès complet ou propriétaire délégué) et confirmation du compte **Google Business Profile** (existe-t-il déjà ? qui le gère ?).
4. Fournir une base **Postgres** (Neon, Supabase…) pour les avis ou autoriser la création d'une base Neon gratuite.
5. `VITE_GA_MEASUREMENT_ID` (identifiant `G-XXXXXXXXXX` du compte GA4 de l'entreprise).

**Validations métier** (aucune invention possible sans réponse)
6. Martil, M'diq, Fnideq : l'entreprise y intervient-elle réellement (oui / non / au cas par cas) ? Que faire des 3 pages et de l'article 7 ?
7. « Transport médicalisé » et « accompagnement médical » : le libellé affiché sur le site (« accompagnement médical ») est-il exact ? Faut-il un autre intitulé ?
8. Coordonnées GPS exactes de l'immeuble Mtalssi (pour remplacer le point approximatif du JSON-LD) ; profils sociaux officiels (Facebook, Instagram…) pour `sameAs`.
9. Acceptez-vous les corrections de la branche `seo-master-audit-20261217` (crédits photo, `llms.txt`, H1 `/avis`, image JSON-LD) pour mise en production ?
10. La vidéo d'accueil peut-elle être remplacée par une boucle plus courte ou chargée après l'affiche (allègement de 3,4 Mo sur mobile) ?

## 7. risques et points de vigilance

- **Avis** : le code est prêt, mais tant que la base n'est pas branchée, aucun avis réel ne peut être collecté ni publié — c'est le principal frein à la confiance et au GEO (les moteurs génératifs citent les sources avec des avis visibles).
- **Domaine** : sans domaine propre ni Search Console, aucune mesure de performance organique locale n'est possible ; le site repose sur un sous-domaine Vercel.
- **Villes non confirmées** : les pages Martil/M'diq/Fnideq restent prudentes, mais `llms.txt` les présentait comme servies — c'est corrigé en branche ; ne pas promouvoir ces villes tant que l'entreprise n'a pas confirmé.
- **Promesses** : aucun délai, tarif, certification ni équipement non confirmé n'est publié — la ligne de sécurité des pages (15 / 141) est bien présente sur toutes les pages contrôlées.
- **Aucune migration, aucun DNS, aucun push sur main** n'a été effectué dans cette mission : la production reste sur `80a5d1a`.
