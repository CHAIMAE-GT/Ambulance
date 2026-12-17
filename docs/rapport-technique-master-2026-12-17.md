# Rapport technique — Mission master TAMUDA INJAD

Date : 17 décembre 2026 (UTC). Branche de correction : `seo-master-audit-20261217` (depuis `80a5d1a`). Outils : lecture du dépôt, `git`, requêtes HTTP, analyse HTML/JSON-LD par script, Chromium/Playwright (mobile 390×844 et desktop 1280×900), `scripts/check-live.mjs`, `scripts/measure-cwv.mjs`, whois/DNS. Aucune modification de la production, du DNS ni de la base de données au moment de l'audit.

**Mise à jour — 17 décembre 2026, 23 h UTC** : après validation de hamza (« Déployer les corrections »), la branche `seo-master-audit-20261217` a été fusionnée en fast-forward dans `main` (commit `e91fc1f`) et déployée en production par Vercel. Contrôles en ligne après déploiement : `check-live` 38/38 ; les six corrections (crédits photo, `alt`/dimensions, légendes, `llms.txt`, H1 `/avis`, image JSON-LD) sont présentes ; 47 URL du sitemap en 200. La production est donc désormais sur `main` = `e91fc1f` (plus le présent commit de documentation).

## 1. Objectif

Vérifier l'état réel du dépôt et de la production, identifier les anomalies résiduelles, corriger ce qui est faisable sans accès manquant, mesurer les résultats, et fournir la matière des livrables (rapport exécutif, plan d'exécution, benchmark).

## 2. État initial vérifié

### 2.1 Dépôt et git

- Dépôt local : `~/repos/Ambulance` ; remote `https://github.com/CHAIMAE-GT/Ambulance.git` ; branche `seo-international-404-301` = `main` = `origin/main` = `origin/seo-international-404-301` = `80a5d1a` (17/12/2026 19:24 UTC), arbre propre avant audit.
- 32 commits sur `main`. Les 7 commits annoncés sont tous ancêtres de `main` : `a91d57a`, `5116991`, `64b75fa`, `54813a7`, `5ef4151`, `5c6b18a`, `1826cad` (vérifié par `git merge-base --is-ancestor`). 19 commits supplémentaires depuis (articles, runbook, mise en production, GA4, photos, correctif services).
- Fichier de configuration : `vercel.json` (11 redirections 301/308, 6 blocs d'en-têtes, CSP, cache immuable `/assets`, 30 j `/photos` et `/videos`, noindex `/admin`). `site.config.json` : `siteUrl` vide, `whatsappPhone` vide (bouton WhatsApp non affiché, canal non validé).

### 2.2 Production et comparaison dépôt / production

- https://ambulancetamuda.vercel.app : 200, `server: Vercel`, TLS `*.vercel.app` (Google Trust Services, 31/10/2026 → 29/01/2027), HTTP → 308 → HTTPS, HSTS `max-age=63072000; includeSubDomains; preload`.
- La production porte bien `main` (`80a5d1a`) : paragraphe « Comment faire votre demande » recomposé présent (correctif `0935bd5`), chiffre « C h e z » absent ; 2e série de photos servie en 200 (`agence-aerienne-matin.webp`, `ambulances-file-rue.webp`, `moniteur-patient.webp`, `sac-urgences-ouvert.webp`, `cabine-ambulance-interieur.webp`) ; `check-live` 38/38.
- Aucune balise `google-site-verification`, aucun `googletagmanager`/`gtag` dans le HTML servi : Search Console et GA4 ne sont pas actifs côté public (le code GA4 à consentement est dans le dépôt depuis `f01fb7c`, inactif sans `VITE_GA_MEASUREMENT_ID`).

### 2.3 Routes, statuts, métadonnées (47 URL du sitemap)

- 47 URL = 27 FR + 20 AR ; 47/47 → 200 ; 47 titles uniques ; 47 meta descriptions uniques ; 1 H1 par page (47/47) ; 47 canonicals auto-référentiels (racine avec barre finale partout) ; `lang`/`dir` corrects (`fr`/`ltr`, `ar`/`rtl`).
- Longueurs : 1 title > 65 caractères (`/blog/organiser-transport-sanitaire-tetouan`, 74) ; 21 meta descriptions > 160 caractères (max 200 sur 4 pages villes/services).
- `robots` meta : `index, follow` sur toutes les URL du sitemap ; page 404 en `noindex`.
- 48 liens internes uniques testés : 0 cassé ; 1 seul lien externe (itinéraire Google Maps).

### 2.4 hreflang

- 20 paires FR/AR (source unique `seo-pages.json`) portent `fr-MA`, `ar-MA`, `x-default` (→ version FR). Réciprocité vérifiée page par page : 0 anomalie.
- 7 pages FR sans paire (`/a-propos`, `/zone-intervention`, `/ambulance-martil`, `/ambulance-mdiq`, `/ambulance-fnideq`, `/mentions-legales`, `/politique-confidentialite`) : pas d'alternate, comportement attendu.
- Réserve cosmétique : le HTML servi sérialise l'attribut `hrefLang` (React) ; le HTML le parse comme `hreflang` (insensible à la casse) et le DOM expose `hreflang` — pas d'impact moteur.

### 2.5 Sitemap, robots, llms.txt

- `/sitemap.xml` : 200, XML bien formé, 47 `<url>`, 120 `<xhtml:link>` ; `lastmod` unique `2026-12-17` sur toutes les URL (date de build) ; priorités et fréquences définies dans `seo-pages.json`.
- `/robots.txt` : 200 ; `Allow: /`, `Disallow: /admin`, `Disallow: /api/` ; 8 crawlers IA explicitement autorisés (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Google-Extended, ClaudeBot, Applebot-Extended) ; `Sitemap: https://ambulancetamuda.vercel.app/sitemap.xml`.
- `/llms.txt` : 200 ; contenait deux erreurs factuelles (voir §3).

### 2.6 Données structurées JSON-LD

- 47/47 pages avec JSON-LD analysable. Décompte des types (bloc principal + `@graph`) : `WebPage` 47, `FAQPage` 35, `BreadcrumbList` 26, `Article` 18, `Service` 13, `LocalBusiness`+`EmergencyService` 8, `WebSite` 2.
- `LocalBusiness` : `@id` unique `…/#business` réutilisé par `WebPage`/`Service` ; adresse postale correcte (`Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak`, Tétouan, 93000, MA) ; 3 téléphones ; horaires 00:00–23:59 7 j/7 ; `areaServed` = Tétouan ; `hasOfferCatalog` = 5 services ; pas de `priceRange`, pas de certification, pas d'`AggregateRating`, `sameAs` vide (volontaire).
- Limites connues : `geo` = centre de Tétouan (pas le GPS exact de l'immeuble) ; `image` du `LocalBusiness` pointait sur `/photos/ville.jpg` (photo Wikimedia) — corrigé en branche.
- Pas de validation Rich Results officielle (pas d'accès Google) : syntaxe JSON et cohérence sémantique vérifiées par script.

### 2.7 Redirections et 404

| URL testée | Réponse |
| --- | --- |
| `/AR`, `/Ar`, `/aR` | 301 → `/ar` (1 saut) |
| `/AR/services` | 301 → `/ar/services` |
| `/temoignages` | 301 → `/avis` |
| `/tarifs-devis` | 301 → `/contact` |
| `/services/`, `/ar/`, `/ar/avis/`, `/blog/…/`, `/services/transport-sanitaire/` | 301 → URL sans barre finale (1 saut) |
| `/blog/inexistant`, `/page-inexistante` | 404 avec `meta robots noindex` |
| `/wp-login.php`, `/.env`, `/index.html`, `/admin` | 404 |
| `/AR/`, `/temoignages/`, `/Blog/`, `/services//` | 2 sauts (301→301 ou 308→301) — cas marginaux P3 |
| `/api/` | 301 → `/api` (puis 404) |

### 2.8 Performance mesurée (production, profil 4G lente, 390×844, CPU ×4)

| Page | LCP | FCP | CLS | Transfert | Requêtes |
| --- | --- | --- | --- | --- | --- |
| `/` | 2 220 ms | 1 032 ms | 0,017 | 3,62 Mo (dont vidéo 480p 3,39 Mo) | 24 |
| `/services/transport-sanitaire` | 2 516 ms | 856 ms | 0,002 | 0,23 Mo | 22 |

- 94 % du poids de l'accueil est la vidéo `tamuda-injad-480.mp4` (3 394 970 octets) ; le poster est servi immédiatement, la vidéo est en `autoplay muted loop preload="none"`.
- Polices en `<link>` + `preconnect` ; cache `immutable` sur `/assets` ; photos WebP 1600×900 avec dimensions.

### 2.9 Formulaires et avis

- **Contact** (`/contact`, `/ar/contact`) : formulaire 100 % client, validation testée dans Chromium (envoi vide → 5 messages d'erreur + alerte ; envoi valide → « Message prêt. » + texte préparé, ouverture `mailto:tamuda.injad@gmail.com`). Champ piège `entreprise` ; rien n'est stocké ni transmis au site.
- **Avis** : `/avis` et `/ar/avis` → 200, message « La réception des avis n'est pas encore activée », repli e-mail. `/admin/avis` → 200 avec `X-Robots-Tag: noindex, nofollow` et message « Aucun jeton n'est configuré » après exécution JS. `reviewStorageReady()` faux car `DATABASE_URL` absent ; `reviewsAdminConfigured()` faux car `REVIEWS_ADMIN_TOKEN` absent.
- Code : migration `migrations/0001_reviews.sql` (statuts, contraintes, index), validation Zod serveur, honeypot, délai mini 4 s, 5 avis/h par empreinte SHA-256 salée (IP + user-agent, IP non stockée), doublons ignorés, texte échappé, session admin JWT 12 h non cookie, comparaison de jeton à temps constant. 65/65 tests bibliothèque passent.

### 2.10 Sécurité

- En-têtes production (vérifiés sur `/` et `/admin/avis`) : CSP complète (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `upgrade-insecure-requests`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, HSTS.
- `/admin/avis` : noindex par en-tête et par meta ; pas de données chargées sans session valide (la server function renvoie `reviews: []`).
- Aucun fichier `.env` dans le dépôt ; recherche de motifs postgres://, clés privées, jetons : seules des mentions de documentation et des fixtures de test (sans valeur réelle). Aucun secret n'a été affiché ni commité.
- Observations : `script-src` autorise `'unsafe-inline'` (composant du rendu SSR TanStack) ; il n'y a pas de limitation de tentatives sur le login admin (P3, jeton ≥ 24 caractères exigé).

### 2.11 Contenu

- Blog : 9 articles FR + 9 AR en ligne (sujets 1-6 et 8-10 du calendrier) ; manquent 7 (« demande d'ambulance depuis Martil, M'diq ou Fnideq » — bloqué par la confirmation des villes), 11 (« Transporter une personne âgée »), 12 (« Joindre une ambulance la nuit et le week-end »).
- Volumétrie (texte visible) : services FR 1 147–1 299 mots, services AR 899–1 010, pages villes 1 221–1 350, blog FR 640–1 192, blog AR 484–839 ; pages courtes assumées : `/services` 399, `/contact` 337, `/a-propos` 523, `/zone-intervention` 548.
- Vérifié : aucun tarif, délai, certification, équipement ou zone garantie inventé ; 15 (Protection civile) et 141 (SAMU) présents sur toutes les pages ; distinction ambulance privée / secours publics ; villes présentes avec formulation « demande étudiée ».
- **Incohérence majeure trouvée** : pied de page FR/AR et mentions légales affirmaient encore que les photos ne montraient ni véhicules, ni personnel, ni locaux de l'entreprise et créditaient uniquement Wikimedia, alors que 25 photos réelles de l'entreprise sont en ligne depuis les tâches #1 et #2. `llms.txt` (GEO) présentait en outre Martil/M'diq/Fnideq comme zones desservies et écrivait « le SAMU (15) ».

### 2.12 Domaine .com

- Nom exact non communiqué. Vérifications whois/DNS du 17/12 (lecture seule) : `tamudainjad.com`, `ambulancetamuda.com`, `tamuda-injad.com`, `ambulance-tetouan.com`, `tamudainjad.net` → whois « No match » ; `tamudainjad.ma`, `ambulancetamuda.ma`, `ambulance-tetouan.ma`, `tamuda-injad.ma` → aucun enregistrement DNS A (whois .ma : « No Object Found ») ; aucune entrée `www`. Rien n'a été modifié. La seule adresse vérifiable est le sous-domaine `ambulancetamuda.vercel.app`.

### 2.13 Benchmark concurrentiel

Relevé complet dans `docs/benchmark.md` (17/12). En bref : sur les cinq pages inspectées, 2 n'ont pas de H1 (SOS Ambulances, Service Ambulance Tanger), 4 n'ont aucun hreflang, Express Ambulance est une SPA dont toute URL inconnue répond 200, Omnidoc a le contenu le plus riche (24 H2, FAQPage) mais un ancrage Casablanca, aucun concurrent n'a de version arabe. Deux recherches web le 17/12 ne montraient pas TAMUDA INJAD dans les résultats renvoyés.

## 3. Problèmes détectés

| # | Priorité | Problème | Preuve | Traitement |
| --- | --- | --- | --- | --- |
| 1 | **P1** | Mentions photographiques fausses (pied de page FR/AR, mentions légales) : « les photos ne montrent pas les véhicules, le personnel ni les locaux » alors que 25 photos réelles de l'entreprise sont en ligne ; crédit « Wikimedia Commons » seul | `src/components/chrome.tsx:277,431` ; `src/lib/content-ar.ts:754,762` ; `/mentions-legales` en ligne | Corrigé sur branche |
| 2 | **P1** | `llms.txt` : « le SAMU (15) » (inversion 15/141) et zones Martil/M'diq/Fnideq annoncées comme desservies | `public/llms.txt:38` et `:4` ; servi sur `/llms.txt` | Corrigé sur branche |
| 3 | **P1** | `alt` erroné sur `/a-propos` (`agence-tamuda.jpg`) : « vue aérienne … plusieurs ambulances » alors que la photo montre la devanture et l'équipe, sans véhicule ; dimensions déclarées 1600×969 au lieu de 1365×768 | `src/routes/_site/a-propos.tsx:42-45` ; photo `public/photos/agence-tamuda.jpg` | Corrigé sur branche |
| 4 | **P1** | Avis en production non activés : `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN` (et `REVIEWS_SALT`) absents | `/avis` « réception … pas encore activée » ; `/admin/avis` « Aucun jeton n'est configuré » | En attente d'accès |
| 5 | **P1** | Domaine .com non vérifiable ; aucun nom fourni ; candidats non enregistrés | whois/DNS 17/12 | En attente d'accès |
| 6 | **P1** | Search Console / GBP / GA4 non actifs côté public | aucun tag de vérification ni gtag dans le HTML | En attente d'accès |
| 7 | **P1** | Couverture réelle Martil/M'diq/Fnideq et libellé « transport médicalisé / accompagnement médical » non confirmés | briefing + pages villes existantes | En attente de validation métier |
| 8 | **P2** | Légendes/alt imprécis sur 3 photos de service (flotte « devant les locaux », « équipe réunie » sur une photo de file d'ambulances, convoi qualifié de « rue ») | `src/lib/site.ts:94-95,204-205,411-412` | Corrigé sur branche |
| 9 | **P2** | `/avis` : H1 « Ils nous font confiance — Avis de nos clients » alors qu'aucun avis public | `/avis` en ligne ; `src/components/reviews.tsx:18` | Corrigé sur branche |
| 10 | **P2** | JSON-LD `LocalBusiness.image` = photo Wikimedia de la ville au lieu d'une photo de l'entreprise | `src/lib/site.ts:860` | Corrigé sur branche |
| 11 | **P2** | Accueil : vidéo = 3,39 Mo sur 3,62 Mo (94 %) | mesure CWV production | Recommandé (validation requise) |
| 12 | **P2** | 21 meta descriptions > 160 caractères ; 1 title > 65 | audit métadonnées | Recommandé |
| 13 | **P3** | `lastmod` identique sur toutes les URL du sitemap | `/sitemap.xml` | Recommandé |
| 14 | **P3** | Chaînes de redirection sur casse + barre finale (`/AR/`, `/temoignages/`, `/services//`) | tests curl | Recommandé |
| 15 | **P3** | Script plateforme `https://grok.com/grok-app-builder/extensions.js` bloqué par la CSP sur les 47 pages (erreur console, sans impact visiteur) | Playwright, console des 47 pages | Recommandé (`VITE_GROK_EXTENSIONS=0` dans Vercel) |
| 16 | **P3** | `/favicon.ico` en 404 (le site déclare `/favicon.svg`, servi 200) | curl | Recommandé |
| 17 | **P3** | Pas de limitation de tentatives sur le login admin | `src/lib/reviews.server.ts` | Recommandé |
| 18 | **P3** | `geo` JSON-LD au centre de Tétouan, `sameAs` vide | `src/lib/site.ts:876` | En attente de validation métier (GPS, profils) |

Aucun problème **P0** (pas d'indisponibilité, pas de faille ouverte, pas de perte de données, pas de secret exposé).

## 4. Preuves et URL concernées

- Audit 47 URL : statut, title, meta, H1, canonical, hreflang, JSON-LD, `lang/dir`, liens → script exécuté sur `https://ambulancetamuda.vercel.app` (sortie : 0 problème de statut/canonical/H1/meta/title/JSON-LD, 0 doublon, 0 hreflang non réciproque).
- Mobilité : 47 pages chargées dans Chromium 390×844 et 12 pages en 1280×900 : 0 débordement, 0 image cassée, 0 `img` sans `alt`, `lang/dir` conformes, lien `tel:` présent sur toutes les pages ; seule erreur console : le script `grok.com` bloqué par la CSP (47/47).
- Liens internes : 48 URL internes distinctes testées → 0 code ≠ 200.
- Redirections/404 : `curl -I` sur `/AR`, `/Ar`, `/aR`, `/temoignages`, `/tarifs-devis`, `/services/`, `/AR/`, `/temoignages/`, `/services//`, `/blog/inexistant`, `/page-inexistante`, `/wp-login.php`, `/.env`, `/admin`, `/admin/avis`, `/api/reviews`, `/index.html`, `/llms.txt`, `/robots.txt`, `/sitemap.xml`.
- Performance : `node scripts/measure-cwv.mjs https://ambulancetamuda.vercel.app/ 1` → 2 220 ms / 0,017 / 3,62 Mo / 24 requêtes ; idem `/services/transport-sanitaire` → 2 516 ms / 0,002 / 0,23 Mo.
- Formulaire : playwright sur `/contact` (envoi vide → 5 erreurs ; envoi rempli → « Message prêt. » avec le brouillon mailto).
- Sécurité : `curl -I` production (en-têtes complets) ; scan de motifs de secrets sur le dépôt (aucun secret réel) ; absence de `.env`.
- Fichiers sources : `src/lib/site.ts`, `src/lib/content-ar.ts`, `src/components/chrome.tsx`, `src/components/reviews.tsx`, `src/routes/_site/a-propos.tsx`, `src/routes/_site/mentions-legales.tsx`, `public/llms.txt`, `public/photos/agence-tamuda.jpg`.
- Benchmark : `docs/benchmark.md` ; pages concurrentes listées dans ce fichier ; relevé whois/DNS pour le domaine.

## 5. Actions réalisées

1. Audit complet dépôt + production (47 URL, mobile + desktop, redirections, 404, JSON-LD, sécurité, formulaires, avis, performance, domaine, concurrents).
2. Création de la branche `seo-master-audit-20261217` (depuis `80a5d1a`) et de 2 commits de correction :
   - `fix(contenu):` crédits photographiques exacts (pied de page FR/AR, mentions légales), `alt`/dimensions de `/a-propos`, légendes de 3 photos de service, `llms.txt` corrigé ;
   - `fix(avis): l'image du LocalBusiness et le titre H1 de /avis` (H1 « Avis de nos clients », `LocalBusiness.image` = photo réelle, sans retirer le modèle local).
3. Mise à jour complète de `docs/benchmark.md` (relevé du 17/12, rendu mobile, tableau point fort/faible/opportunité/action).
4. Rédaction des 3 livrables (`rapport-executif`, `rapport-technique`, `plan-execution`) dans `docs/`.
5. Vérifications : typecheck, lint, tests, build, contrôle local (`check-live` 35/38, seuls les 3 en-têtes Vercel manquent en local), Playwright FR/AR mobile + desktop sur le build local.

## 6. Fichiers modifiés

| Fichier | Nature |
| --- | --- |
| `src/components/chrome.tsx` | pied de page FR : phrase photos + crédit |
| `src/lib/content-ar.ts` | pied de page AR : phrase photos + crédit |
| `src/routes/_site/mentions-legales.tsx` | section Photographies : origine réelle des photos, plaque floutée, crédits Wikimedia pour les illustrations |
| `src/routes/_site/a-propos.tsx` | `alt` correct + dimensions 1365×768 |
| `src/lib/site.ts` | `alt`/légendes de 3 photos de service ; `businessJsonLd().image` → photo réelle |
| `src/components/reviews.tsx` | H1 FR `/avis` : « Avis de nos clients » |
| `public/llms.txt` | numéros d'urgence corrigés (15 Protection civile / 141 SAMU), villes conditionnelles, « décrire le trajet et la mobilité » |
| `docs/benchmark.md` | benchmark remis à jour (17/12) |
| `docs/rapport-executif-master-2026-12-17.md` | livrable |
| `docs/rapport-technique-master-2026-12-17.md` | livrable |
| `docs/plan-execution-master-2026-12-17.md` | livrable |

Aucune modification de `vercel.json`, `seo-pages.json`, des redirections, des routes, du design, des avis ni des secrets.

## 7. Tests effectués

| Test | Résultat |
| --- | --- |
| `npm run typecheck` | 0 erreur |
| `npm run lint` | 0 erreur, 1 avertissement préexistant (`reviews.tsx` : export de constante + composant) |
| `npm test` | 65/65 tests `src/lib` ; 8 échecs préexistants des scripts (identiques avant/après, hors périmètre) |
| `npm run build` | OK (preset Vercel, migration ignorée sans `DATABASE_URL`) ; sitemap/robots inchangés |
| `node scripts/check-live.mjs http://127.0.0.1:8083` (build local) | 35/38 — seuls échouent CSP, nosniff et Referrer-Policy, posés par Vercel uniquement |
| Playwright mobile + desktop sur 17 routes FR/AR du build local | 200, 1 H1, 0 débordement, 0 image cassée, footer/mentions/H1/JSON-LD corrigés, 0 erreur console hors grok.com |
| `node scripts/check-live.mjs https://ambulancetamuda.vercel.app` (production, avant correction) | 38/38 |
| Audit 47 URL production (statuts, canonical, hreflang, JSON-LD, doublons) | 0 anomalie |
| Playwright 47 URL mobile + 12 desktop production | 0 débordement, 1 H1, images alt OK, lang/dir OK, 0 lien cassé |
| Formulaire contact (Playwright production) | validation et brouillon mailto fonctionnels |
| `/admin/avis` (Playwright production) | message « Aucun jeton n'est configuré » ; en-tête noindex présent |
| Secrets | aucun secret dans le dépôt (hors exemples de documentation/tests) |

## 8. Résultats obtenus

- État de la production établi et documenté : site sain, 47/47 URL en 200, hreflang réciproques, 38/38 contrôles, LCP mobile 2,22 s (accueil) et 2,52 s (service), CLS 0,017 et 0,002.
- 6 corrections vérifiées localement sur la branche dédiée, prêtes à déployer (aucune en production).
- Benchmark des 5 concurrents refait intégralement avec données observées (titles, metas, H1, JSON-LD, hreflang, canonical, maillage, mobile, confiance, présence locale).
- 3 livrables rédigés + questions précises pour les accès manquants.

## 9. Points bloquants

1. `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN`, `REVIEWS_SALT` absents de Vercel → avis inactifs.
2. Accès Vercel absent → pas de déploiement production ni de consultation de la Preview (SSO) ni de gestion des variables.
3. Nom exact du domaine .com non fourni et aucun candidat enregistré → vérification DNS/Namecheap impossible (aucune modification faite).
4. Search Console, GA4 et Google Business Profile non accessibles → aucune mesure organique réelle, aucun suivi d'indexation.
5. Confirmations métier : villes Martil/M'diq/Fnideq, libellé « transport médicalisé / accompagnement médical », GPS exact, profils sociaux.
6. Preview Vercel protégée par SSO : non consultable depuis le bac à sable ; le build de production identique a été vérifié localement.

## 10. Prochaines actions

1. Faire relire et déployer `seo-master-audit-20261217` (puis `check-live` sur production : 38/38 attendu).
2. Obtenir les accès listés au §9, activer les avis et tester `scripts/e2e-avis.mjs`.
3. Ouvrir Search Console et GBP, soumettre le sitemap, mettre à jour la fiche Google (Tétouan seule).
4. Confirmer les points métier puis rédiger les articles 11 et 12 FR/AR (et 7 après confirmation des villes).
5. Alléger la vidéo d'accueil (validation du montage par l'entreprise), puis traiter les P3 (lastmod, chaînes de redirection, `VITE_GROK_EXTENSIONS=0`, meta descriptions trop longues, compteur d'échecs login admin).

## 11. Rapport par rôle (les 6 rôles de la mission)

### Agent 1 — SEO technique & développement

- **Objectif** : dépôt, production, métadonnées, canonical, hreflang, sitemap, robots, 404/redirections, JSON-LD, performance, accessibilité technique, sécurité.
- **État vérifié** : §2.1 à §2.10.
- **Problèmes** : P1 n°1 à 3 ; P2 n°8 à 10 ; P3 n°13 à 17.
- **Actions réalisées** : corrections 1, 2, 3, 5, 6, 7, 8 du tableau du rapport exécutif (branche).
- **Fichiers** : `chrome.tsx`, `content-ar.ts`, `mentions-legales.tsx`, `a-propos.tsx`, `site.ts`, `reviews.tsx`, `llms.txt`.
- **Tests** : §7.
- **Résultats** : build OK, 65/65 tests lib, 35/38 local (3 en-têtes Vercel), Playwright FR/AR OK.
- **Bloquants** : Vercel (Preview/prod), accès Google.
- **Prochaines actions** : déployer la branche après accord ; traiter les P3.

### Agent 2 — SEO local & Google Business Profile

- **Objectif** : NAP, fiche GBP, catégories, avis réels, citations, concurrence locale.
- **État vérifié** : NAP cohérent sur le site (adresse, 3 numéros, e-mail) ; `areaServed` JSON-LD = Tétouan ; villes non garanties ; aucune preuve que la fiche GBP existe ou soit gérée ; recherche web : une page Facebook « شركة تمودة إنجاد – تطوان » visible, aucun site TAMUDA dans les résultats des deux requêtes testées ; benchmark §2.13.
- **Problèmes** : P1 n°5 (domaine), n°6 (GBP inaccessible), n°7 (villes à confirmer) ; P3 n°18 (GPS, sameAs).
- **Actions réalisées** : benchmark concurrentiel local ; vérification whois/DNS ; aucun changement.
- **Fichiers** : `docs/benchmark.md`.
- **Tests** : relevés HTTP/Playwright des 5 concurrents ; whois/DNS.
- **Résultats** : cartographie concurrentielle à jour ; recommandations concrètes.
- **Bloquants** : accès GBP, confirmation des villes, nom du .com.
- **Prochaines actions** : créer/compléter la fiche GBP (Tétouan seule), collecter de vrais avis, citations cohérentes.

### Agent 3 — Contenu & stratégie éditoriale

- **Objectif** : cohérence rédactionnelle FR/AR, calendrier 12 articles, FAQ, maillage, exactitude.
- **État vérifié** : 9 articles FR + 9 AR en ligne ; articles 7, 11, 12 non rédigés ; volumétrie §2.11 ; erreurs factuelles trouvées (crédits photos, `llms.txt`).
- **Problèmes** : P1 n°1, n°2, n°3 ; P2 n°8, n°9.
- **Actions réalisées** : corrections de crédits photographiques, mentions légales, légendes/alt ; `llms.txt` ; H1 `/avis`.
- **Fichiers** : voir §6.
- **Tests** : relecture du rendu FR/AR local et production ; aucun nouvel article publié.
- **Résultats** : textes conformes aux règles de la mission (aucun tarif, délai, certification, zone inventée).
- **Bloquants** : validation métier des villes et du libellé « accompagnement médical » ; article 7 dépend des villes.
- **Prochaines actions** : plan d'articles 11, 12 puis 7 (voir plan d'exécution) ; une publication toutes les deux semaines après validation.

### Agent 4 — GEO / AEO / IA Search

- **Objectif** : citations et compréhension par les moteurs génératifs, sans artifice.
- **État vérifié** : `robots.txt` autorise 8 crawlers IA ; `llms.txt` présent mais avec 2 erreurs ; JSON-LD complet ; FAQ structurées sur 35 pages ; réponse directe « 15 Protection civile / 141 SAMU » sur les pages.
- **Problèmes** : P1 n°2 (llms.txt), P2 n°10 (image JSON-LD).
- **Actions réalisées** : correction de `llms.txt` et de l'image `LocalBusiness`.
- **Fichiers** : `public/llms.txt`, `src/lib/site.ts`.
- **Tests** : JSON-LD revalidé sur le build local ; `llms.txt` relu.
- **Résultats** : information factuelle cohérente entre pages, robots, `llms.txt` et JSON-LD.
- **Bloquants** : aucun accès aux moteurs génératifs pour mesurer les citations ; aucune garantie de citation.
- **Prochaines actions** : maintenir les FAQ, publier de vrais avis, mesurer les requêtes dans Search Console.

### Agent 5 — UX/UI & conversion

- **Objectif** : parcours d'appel, lisibilité, mobile, accessibilité, cohérence FR/AR.
- **État vérifié** : boutons d'appel et barre d'appel présents ; lien `tel:` sur 47/47 pages ; formulaire contact simple et sans stockage ; pas de WhatsApp affiché (canal non validé) ; 47 pages mobiles sans débordement ; aucun texte sous contraste signalé à l'œil ; `alt` erroné sur `/a-propos` ; H1 trompeur sur `/avis`.
- **Problèmes** : P1 n°3, P2 n°9, P2 n°11 (poids vidéo).
- **Actions réalisées** : `alt` et dimensions `/a-propos`, H1 `/avis` factuel, légendes de photos.
- **Fichiers** : `a-propos.tsx`, `reviews.tsx`, `site.ts`, `chrome.tsx`, `content-ar.ts`.
- **Tests** : Playwright mobile/desktop 17 routes sur le build local ; 47 routes production.
- **Résultats** : aucun débordement, images décrites, titres honnêtes.
- **Bloquants** : validation de l'allègement vidéo ; pas d'outil de test de contraste automatisé installé (revue visuelle seulement).
- **Prochaines actions** : affiche seule au premier écran ou vidéo plus courte (après accord) ; mesure des clics d'appel via GA4 quand il sera actif.

### Agent 6 — Analytics, monitoring & reporting

- **Objectif** : mesurer sans inventer ; préparer Search Console, GA4, GBP, CWV.
- **État vérifié** : aucun script de mesure dans le HTML de production ; aucune balise de vérification Search Console ; code GA4 derrière consentement prêt mais inactif (`VITE_GA_MEASUREMENT_ID` absent) ; CWV mesurées §2.8 ; `check-live` 38/38.
- **Problèmes** : P1 n°6 (accès), P2 n°11.
- **Actions réalisées** : mesures reproductibles, rapports ; aucun chiffre inventé.
- **Fichiers** : rapports, `docs/benchmark.md`.
- **Tests** : `measure-cwv.mjs` (production), `check-live.mjs` (production et local).
- **Résultats** : base de comparaison chiffrée pour le suivi mensuel.
- **Bloquants** : Search Console, GA4, GBP ; aucune donnée organique disponible.
- **Prochaines actions** : activer GA4 sous consentement, poser la vérification Search Console, créer le tableau de bord mensuel (indexation, clics, requêtes locales, LCP/CLS, avis).
