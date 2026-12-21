# Plan de finalisation et dossier de passation — TAMUDA INJAD

Date : 19 décembre 2026 (UTC). Auteur : Spark (exécution technique et SEO).
Branches de travail : `contenu-articles-15-16` (contenu) et `seo-technique-finalisation` (corrections techniques et documentation, empilée sur la première). **Fusionnées dans `main` en fast-forward le 19 décembre 2026 (`main` = `8429068`) et déployées en production** sur `https://ambulancetamuda.vercel.app/` après validation de hamza ; contrôle post-déploiement : 61 URL au sitemap, check-live 41/41, redirections directes en 301.

Ce document centralise l'état final, le dossier de passation et l'audit avant lancement. Documents liés : `docs/suivi-projet.md` (journal), `docs/tableau-suivi-seo.md` (suivi Search Console), `docs/guide-migration-domaine.md` (migration vers `tamudainjad.com`), `docs/analytics.md`, `docs/annuaires-locaux-maroc.md`, `docs/google-business-profile-kit.md`, `docs/strategie-contenu.md`.

---

## 1. État final du site

### 1.1 Production (VÉRIFIÉ le 19/12/2026, après fusion et audit de clôture)

| Élément | Valeur |
| --- | --- |
| Branche principale | `main` = `f189aa5` (contenu applicatif `8429068` ; `157416f` et `f189aa5` = docs uniquement) |
| URL | https://ambulancetamuda.vercel.app |
| `check-live` production | 41/41 |
| Sitemap production | **61 URL / 162 alternates**, 61/61 en 200 |
| Blog production | **16 articles FR + 16 AR** (jusqu'à l'article 16) |
| Search Console | propriété vérifiée (balise dans le `<head>` SSR) ; dernier relevé : sitemap lu le 18/12 avec 53 pages découvertes, avant ajout des articles 13 à 16 — resoumission et suivi des performances à faire par hamza, voir `docs/tableau-suivi-seo.md` |
| GA4 | **configuré et actif** (déploiement `8KTZXsMVG` : `VITE_GA_MEASUREMENT_ID` = `G-CK0M7ZKTQ4`, consentement, 3 événements opérationnels — détail `docs/analytics.md`) |
| Bing Webmaster Tools | **site importé depuis Search Console** ; sitemap connu : 61 URL découvertes, 0 erreur, 0 avertissement, statut Processing (aucune balise `msvalidate.01` nécessaire) |
| Domaine | toujours `ambulancetamuda.vercel.app` |

### 1.2 Branches préparées (fusionnées le 19 décembre 2026)

| Branche | Commit | Contenu |
| --- | --- | --- |
| `contenu-articles-15-16` | `473253a` | Articles 15 et 16 FR/AR, liens croisés 13→16, `seo-pages.json` + `public/sitemap.xml` (57 → **61 URL**, 162 alternates), `docs/strategie-contenu.md` |
| `seo-technique-finalisation` | `8429068` | Redirections 301 directes `/Temoignages` → `/avis` et `/Tarifs-Devis` → `/contact`, test `scripts/redirects.test.mjs`, mise à jour documentation, audit final |

Tests de la branche de contenu au moment du commit `473253a` : typecheck 0, lint 0, tests 200 réussis / 8 ignorés (208) + 73/73 lib, build OK ; 61/61 URL en 200 sur le build local, 1 H1 chacune, canonical et hreflang OK, 111 liens internes distincts sans aucun non-200 ; nouveau article 15 FR/AR et article 16 FR/AR vérifiés en desktop 1280, tablette 820 et mobile 390 : aucun débordement, 0 image cassée, 0 erreur console.

### 1.3 Articles du blog (production)

16 articles FR + 16 AR, soit 32 pages d'articles. Les 4 derniers déployés : `/blog/transfert-hospitalier-tetouan`, `/ar/blog/transfert-hospitalier-tetouan`, `/blog/transport-patients-tetouan`, `/ar/blog/transport-patients-tetouan`. Les 61 URL et leurs paires sont dans `seo-pages.json` (source unique du sitemap et du hreflang).

---

## 2. Travaux SEO réalisés (par phase)

### PHASE 0 — Audit initial (VÉRIFIÉ)

- `main` = `bb18baa`, arbre propre ; production 41/41 ; sitemap 57 URL / 150 alternates ; 57/57 en 200 ; 26 paires FR/AR + 7 pages FR seules ; blog 14 articles FR/AR.
- Canonicals auto-référentes, hreflang réciproques (0 anomalie), JSON-LD valide (LocalBusiness/EmergencyService, WebPage, Service, Article, FAQPage, BreadcrumbList), `robots.txt` et `llms.txt` servis, aucune `noindex` involontaire, SSR présent.
- Deux chaînes de redirection en 2 sauts détectées : `/Temoignages` → `/temoignages` → `/avis` et `/Tarifs-Devis` → `/tarifs-devis` → `/contact` (corrigées sur la branche `seo-technique-finalisation`).
- `og:image` et `twitter:image` absents du HTML servi sur `*.vercel.app` : règle du plugin de la plateforme (`scripts/grok-pwa-shared.mjs`, « rejects Vercel system hosts as og:image origins ») — comportement attendu, l'image réapparaîtra avec le domaine personnalisé. Non corrigé.
- Photos : 266 balises `<img>` sur les 61 pages, 0 `alt` manquant, 0 dimension manquante, 128 en `loading="lazy"`.
- CWV mobile locale (profil 4G lente, script `scripts/measure-cwv.mjs`) : accueil LCP 2 152 ms, FCP 648 ms, CLS 0,017, transfert 0,71 Mo ; article 15 LCP 1 148 ms, FCP 592 ms, CLS 0,002, transfert 0,05 Mo.

### PHASE 1 — Contenu (fait sur `contenu-articles-15-16`)

- **Article 15 — Transfert hospitalier** : FR 1 169 mots, AR 876 mots, 8 H2, 7 FAQ, 2 photos réelles (`brancard`, `agenceAerienne`), liens vers `/services/transfert-hospitalier`, `/services/transport-sanitaire`, `/contact`, articles 13/14/16, sortie d'hôpital. Titre SEO FR : « Transfert hospitalier à Tétouan : organiser le transport ». AR : `النقل بين المؤسسات الاستشفائية بتطوان: تنظيم نقل المريض`.
- **Article 16 — Transport de patients** : FR 1 249 mots, AR 971 mots, 9 H2, 8 FAQ, 2 photos réelles (`conducteur`, `brancard`), page hub vers services et articles 3, 4, 5, 11, 12, 13, 14, 15, contact. Titre SEO FR : « Transport de patients à Tétouan : informations pratiques ».
- Liens croisés ajoutés entre 13, 14, 15 et 16 (FR et AR) ; aucune duplication d'intention : 13 = demande d'ambulance privée, 14 = rendez-vous médical, 15 = transfert entre établissements, 16 = vue d'ensemble pratique.
- Sitemap : 57 → **61 URL**, 150 → **162 alternates**, `lastmod` 2026-12-19 pour les 4 nouvelles pages.
- **Actualisation éditoriale** : les 14 articles existants ont été relus pour l'occasion (titres, intentions, liens). Aucun contenu obsolète ni contradiction détectée ; aucune réécriture n'a été jugée nécessaire. Seule modification des contenus existants : ajout de liens contextuels vers les articles 15 et 16 dans les blocs « related » des articles 13 et 14 (FR/AR) — valeur SEO réelle (maillage), pas de changement de texte.

### PHASE 2 — Optimisation SEO technique (branche `seo-technique-finalisation`)

- Audit approfondi des 61 pages du build local : 61/61 en 200, 1 H1, canonique auto, hreflang réciproque (27 paires, 0 anomalie), `lang`/`dir` corrects (fr/ltr, ar/rtl), titres ≤ 65 caractères (0 dépassement), descriptions ≤ 165 caractères (0 dépassement), JSON-LD valide (0 invalide), aucune noindex.
- Liens internes : 111 liens distincts sur 61 pages, 0 non-200.
- **Correction appliquée** : ajout de deux redirections 301 directes dans `vercel.json` — `/Temoignages` et `/Temoignages/` → `/avis` ; `/Tarifs-Devis` et `/Tarifs-Devis/` → `/contact` (supprime les chaînes à 2 sauts). Test ajouté : `scripts/redirects.test.mjs` (2 tests).
- 404 : `/blog/inconnu-xyz` et `/ambulance-tetouan` en 404 ; redirections avec/sans slash et casse vérifiées.
- `llms.txt` : vérifié, cohérent (aucune modification nécessaire).
- Non modifiés car non fautifs : `og:image` (règle de plateforme sur `*.vercel.app`), `robots.txt`, `sitemap` (déjà généré), design.
- Aucune contradiction FR/AR détectée sur les faits contrôlés (horaires 24h/24–7j/7, coordonnées, zone Tétouan, 15/141, services). Point de forme corrigé le 21/12/2026 : formulation arabe officielle du quartier retenue `حي رياض العشاق`, harmonisée sur le site et dans les documents de préparation (branches dédiées).

### PHASE 3 — GA4 et mesure (actif depuis le 20/12/2026, voir §9)

- Code déjà en place et testé : `src/lib/analytics.ts`, consentement `src/components/analytics-consent.tsx`, événements `clic_telephone`, `clic_email`, `ouverture_mailto`, `clic_whatsapp` (conditionnel, aucun numéro WhatsApp configuré : `whatsappPhone` vide dans `site.config.json`).
- Variable manquante : `VITE_GA_MEASUREMENT_ID`. Sans elle : aucune bannière, aucun script Google.
- Procédure exacte de création de la propriété GA4, du flux Web et des événements clés : `docs/analytics.md` (mis à jour).
- À faire par hamza : créer la propriété GA4 (TAMUDA INJAD, fuseau Casablanca, devise MAD, flux Web `https://ambulancetamuda.vercel.app` puis `https://tamudainjad.com`), copier `G-…` dans Vercel (`VITE_GA_MEASUREMENT_ID`, Production + Preview), redéployer, déclarer `clic_telephone` et `ouverture_mailto` comme événements clés, vérifier dans Temps réel après acceptation.
- Aucun chiffre GA4 ne peut être affirmé aujourd'hui : GA4 n'est pas actif.

### PHASE 4 — Search Console (documenté, en attente d'accès)

- Suivi consolidé : `docs/tableau-suivi-seo.md` (créé) ; tableau détaillé historique des 53 pages : `docs/phase3-tableau-suivi.md`.
- Dernier état connu (captures du 19/12/2026 02:04 UTC) : sitemap `Success`, lu le 18/12/2026, **53 pages découvertes** (4 de moins que les 57 d'alors = paires articles 13 et 14 non encore relues) ; captures d'inspection illisibles (pages 404) ; performances 3 mois : 0 clic, 0 impression, CTR 0 %, position 0.
- Aucune action Search Console depuis le sandbox (pas de session authentifiée) ; procédures manuelles détaillées dans le tableau de suivi (resoumettre le sitemap une seul fois après mise à jour, refaire les inspections, demander l'indexation une seule fois par URL si éligible et non déjà demandée).
- À surveiller en priorité : articles 13 à 16 FR/AR (8 URLs).

### PHASE 5 — Référencement local et annuaires (préparé)

- **Annuaires** : `docs/annuaires-locaux-maroc.md` complété avec le kit prêt à publier (NAP, descriptions FR/AR, champs propres à Telecontact, Kerix et Kompass, checklist anti-doublon, tableau de suivi). Vérification du 19/12/2026 : aucune fiche TAMUDA INJAD sur Telecontact, Kerix ou Kompass (recherche `site:` et recherche web).
- **Google Business Profile** : revérifié en recherche publique Google Maps le 19/12/2026 — « Impossible de trouver TAMUDA INJAD dans Google Maps » pour le nom et pour le numéro `0667082907`. Kit complété (FAQ FR/AR, informations de validation requises). Aucune fiche créée ni revendiquée ; création réservée au directeur/hamza avec le compte Google de l'entreprise.
- **Bing Places et Apple Business Connect** : procédures préparées dans `docs/annuaires-locaux-maroc.md` (aucun compte créé). Pertinence : Bing Places = complément gratuit de la présence Microsoft/Bing, utile après la fiche Google (import possible depuis Google Business Profile une fois la fiche validée) ; Apple Business Connect = présence Apple Maps, à conditionner à la disponibilité pour le Maroc et à un identifiant Apple de l'entreprise.

### PHASE 6 — Présence numérique (audité)

- Coordonnées cohérentes sur tout le site (liens `tel:` limités aux 3 numéros officiels + 15 et 141 ; `mailto:` = `tamuda.injad@gmail.com`).
- Formulaire de contact : prépare un e-mail (`mailto:`), aucun envoi serveur, aucune donnée conservée ; événement `ouverture_mailto` préparé.
- Liens sociaux : aucun lien social sur le site (aucun profil officiel fourni) — ne rien inventer ; favicon SVG, `apple-touch-icon` et manifest servis (`/__grok/...`) ; pages légales `/mentions-legales` et `/politique-confidentialite` en 200, lien dans le pied de page ; logo dans `public/images/` et `public/images/logo.png`.
- Image de partage : `public/og.jpg` présent ; son émission en `<meta property="og:image">` est bloquée sur `*.vercel.app` par la règle de plateforme (voir § 2 PHASE 0) ; elle sera rendue sur le domaine personnalisé.

### PHASE 7 — Performance et UX (audité)

- Audits Playwright mobile 390, tablette 820, desktop 1280 sur 10 pages clés (accueil FR/AR, service FR/AR, contact FR/AR, articles 15 et 16 FR/AR) : 200, 1 H1, `lang`/`dir` corrects, aucun débordement horizontal, 0 `alt` manquant, 0 erreur console, 0 requête échouée.
- CWV mobile locale mesurés (voir PHASE 0) ; photos réelles en WebP/JPEG avec dimensions et lazy loading ; vidéo d'accueil allégée (12 s, 480p/720p, `preload="none"`).
- Aucune régression visuelle introduite : aucun changement de design.

### PHASE 8 — Audit final avant lancement

Voir § 6 (classification A / B / C).

### PHASE 9 — Dossier de passation

Voir § 3 à § 6 ci-dessous et `docs/guide-migration-domaine.md`.

### PHASE 10 — Domaine personnalisé (préparé, non exécuté)

Voir `docs/guide-migration-domaine.md` : achat de `tamudainjad.com`, DNS, Vercel, `SITE_URL`, redirections 301 de l'ancien domaine, mises à jour canonicals/hreflang/sitemap/JSON-LD/liens/annuaires/GSC/GA4, correspondance exacte des 61 URLs, audit après migration. Rien n'a été modifié dans Vercel ni dans les DNS.

---

## 3. Dossier de passation au directeur

### 3.1 État final du site

- Production actuelle : `https://ambulancetamuda.vercel.app/` (Vercel Hobby), `main` = `8429068`.
- Branches prêtes à valider : `contenu-articles-15-16` puis `seo-technique-finalisation` (61 URL, 16 articles FR/AR, redirections corrigées, documentation).
- 61/61 pages en 200 sur le build local ; production 57/57 en 200 ; `check-live` 41/41 en production.

### 3.2 État des travaux SEO

| Sujet | État |
| --- | --- |
| Blog FR/AR jusqu'à l'article 14 | Publié en production |
| Articles 15 et 16 FR/AR | Rédigés, testés, sur branche `contenu-articles-15-16`, non fusionnés |
| Maillage 13/14/15/16 | Prêt sur branche |
| Sitemap 61 URL | Prêt sur branche (production : 57) |
| Robots, llms, canonicals, hreflang, JSON-LD | Vérifiés, conformes |
| Redirections 2 sauts corrigées | Prête sur `seo-technique-finalisation` + test |
| Search Console | Propriété vérifiée ; suivi à reprendre après fusion/redéploiement (`docs/tableau-suivi-seo.md`) |
| GA4 | Intégration prête, inactive faute de `VITE_GA_MEASUREMENT_ID` |
| Annuaires | Kit prêt, aucune fiche ; vérification 19/12 : absente des 3 annuaires |
| GBP | Aucune fiche publique trouvée le 19/12 ; kit + FAQ prêts ; création/vérification à faire par le directeur |
| Bing Places / Apple Business Connect | Procédures préparées, aucun compte |
| Domaine | Plan de migration prêt (`docs/guide-migration-domaine.md`), rien exécuté |

### 3.3 Variables d'environnement restantes (Vercel)

| Variable | État actuel | À faire |
| --- | --- | --- |
| `VITE_GOOGLE_SITE_VERIFICATION` | Renseignée en Production (balise visible dans le head SSR, valeur non reproduite ici) | Conserver ; à remettre dans le nouveau projet/domaine si besoin |
| `VITE_GA_MEASUREMENT_ID` | **Absente** | Créer la propriété GA4, coller l'identifiant `G-…`, redéployer |
| `VITE_BING_SITE_VERIFICATION` | **Absente** | Fournir la balise Bing (ou importer depuis GSC), renseigner |
| `SITE_URL` | Non définie (défaut = `https://ambulancetamuda.vercel.app` dans `src/lib/site.ts`) | À définir `https://tamudainjad.com` lors de la migration (Production), puis redéployer |
| `VITE_GROK_EXTENSIONS` | Non définie | Variable citée en PHASE 1 ; non liée au SEO — statu quo |

### 3.4 Accès nécessaires

- Compte Google de l'entreprise : Search Console (propriété existante), Google Business Profile, GA4.
- Compte Vercel : variables d'environnement, domaines (à faire par le directeur).
- Registrar / DNS du domaine `tamudainjad.com`.
- Comptes annuaires : Telecontact, Kerix, Kompass (et éventuellement Bing Places, Apple Business Connect).
- Aucune de ces actions n'a été faite depuis le sandbox.

### 3.5 Procédures domaine

Voir `docs/guide-migration-domaine.md` (§ 1 à § 16 demandés + correspondance des 61 URLs).

### 3.6 Validations attendues du directeur / hamza

1. Fusionner `contenu-articles-15-16` puis `seo-technique-finalisation` dans `main` et déployer (jamais fait ici).
2. Valider les textes FR/AR des articles 15 et 16 et les liens ajoutés aux articles 13 et 14.
3. Resoumettre le sitemap dans GSC après le déploiement et refaire les inspections (voir tableau).
4. Créer la fiche Google Business Profile (ou la revendiquer) avec le compte Google de l'entreprise.
5. Créer/revendiquer les fiches annuaires avec le NAP fourni.
6. Fournir `VITE_GA_MEASUREMENT_ID` et `VITE_BING_SITE_VERIFICATION`.
7. Confirmer les horaires (déjà publiés sur le site) et la zone Tétouan seulement.
8. Acheter `tamudainjad.com` et exécuter le guide de migration (dernière étape).

---

## 4. Ce qui est terminé / préparé / bloqué

| Catégorie | Éléments |
| --- | --- |
| **Terminé et vérifié (branche)** | Articles 15 et 16 FR/AR (1 169/876 et 1 249/971 mots, 2 photos chacun, 7/8 FAQ), liens croisés 13-16, sitemap 61 URL/162 alternates, `docs/strategie-contenu.md`, redirections 301 directes + test, audits 61 URL, UX 3 tailles, CWV mobile, documentation |
| **Terminé et vérifié (production)** | 57 URL en 200, `check-live` 41/41, robots/llms/canonicals/hreflang/JSON-LD, articles 1 à 14 FR/AR |
| **Préparé mais non publié** | Articles 15-16, lien 13-16, redirections, docs, kit annuaires, kit GBP + FAQ, procédures Bing/Apple, guide migration, suivi SEO, dossier de passation |
| **Bloqué faute d'accès / externes** | Données Search Console (lecture compte), création fiche GBP, création fiches annuaires, propriété GA4 + identifiant, Bing, achat/NPS du domaine, DNS/Vercel, numéro WhatsApp/profils sociaux officiels |

---

## 5. Prochaines étapes (ordre recommandé)

1. hamza : relire la Preview de `contenu-articles-15-16`, valider la fusion, puis la branche `seo-technique-finalisation`.
2. Après déploiement : resoumettre `sitemap.xml` **une seule fois** dans GSC ; vérifier « Last read » et « Discovered pages » = 61 ; inspecter les 8 URLs articles 13-16 FR/AR ; demander l'indexation une fois par URL si éligible et aucune demande récente.
3. Créer la propriété GA4 et renseigner `VITE_GA_MEASUREMENT_ID` ; déclarer les événements clés ; renseigner `VITE_BING_SITE_VERIFICATION`.
4. Créer/revendiquer la fiche Google Business Profile puis les fiches annuaires avec le kit.
5. Quand le domaine est prêt : exécuter `docs/guide-migration-domaine.md` (dernière phase).

---

## 6. Audit final avant lancement (classification)

### A. Bloquant avant lancement

**Aucun** — sur le périmètre technique et contenu. Articles 15-16 et redirections 301 directes fusionnés et déployés le 19/12/2026 (`main` = `8429068`, docs `157416f`). Le seul blocage pour le lancement sur domaine personnalisé est l'achat du domaine, qui dépend du directeur (hors technique).

### B. Important mais non bloquant

1. **Search Console** : sitemap lu avec 53 pages (ancienne version) au 19/12 02:04 UTC ; après déploiement à 61 URL, resoumission unique puis contrôle des 8 URLs articles 13-16. Aucune inspection valide fournie (captures en 404).
2. **GA4 actif** : `VITE_GA_MEASUREMENT_ID` configurée dans Vercel ; tests techniques réussis — la collecte réelle des statistiques reste à suivre dans GA4.
3. **Bing** : site importé dans Bing Webmaster Tools depuis Search Console (61 URL, 0 erreur) ; Bing Places non créé.
4. **Google Business Profile** : aucune fiche publique trouvée (19/12), à créer/revendiquer par le directeur.
5. **Annuaires** : aucune citation (Telecontact, Kerix, Kompass), kit prêt.
6. **Domaine** : plan prêt, non exécuté (dernière étape).
7. **`og:image` absent sur `*.vercel.app`** : règle de la plateforme, sera résolu par le domaine personnalisé ; aucune action technique possible ici.
8. **Erreur console `grok.com/.../extensions.js`** : corrigée le 20/12/2026 par `VITE_GROK_EXTENSIONS=0` dans Vercel — plus de script ni d'erreur console.

### C. Amélioration ultérieure

1. Photos : conversion de toutes les photos anciennes en WebP ≤ 100 Ko (déjà fait pour la majorité, voir `docs/performance.md`) et préchargement de l'image LCP sur les pages service.
2. Demande d'avis Google réels après validation de la fiche (jamais d'avis rédigé à la place d'un client).
3. Actualisation éditoriale continue basée sur les requêtes GSC après 30 jours de données.
4. Ajout de `sameAs` dans le JSON-LD si des profils officiels (réseaux sociaux, annuaires, GBP) sont créés et confirmés.
5. Corriger les éventuelles futures chaînes de redirection ou pages 404 observées via les logs/outils.

---

## 7. Traçabilité des fichiers modifiés et commits

**Branche `contenu-articles-15-16`** (commit `473253a`) :
- `src/lib/blog.ts` (articles 15 et 16 FR/AR + liens croisés 13→16)
- `seo-pages.json` (2 paires + lastmod 2026-12-19)
- `public/sitemap.xml` (régénéré : 61 URL, 162 alternates)
- `docs/strategie-contenu.md` (tableau + fiches 15/16)

**Branche `seo-technique-finalisation`** (commit à venir) :
- `vercel.json` (redirections 301 directes `/Temoignages`, `/Temoignages/`, `/Tarifs-Devis`, `/Tarifs-Devis/`)
- `scripts/redirects.test.mjs` (nouveau test)
- `docs/plan-finalisation-lancement.md` (ce document)
- `docs/tableau-suivi-seo.md` (nouveau)
- `docs/guide-migration-domaine.md` (nouveau)
- `docs/suivi-projet.md`, `docs/annuaires-locaux-maroc.md`, `docs/google-business-profile-kit.md`, `docs/analytics.md` (mises à jour)

**Tests finaux sur `seo-technique-finalisation` (exécutés le 19/12/2026)** : `npm run typecheck` 0 erreur ; `npm run lint` 0 erreur ; `npm test` 202 réussis / 8 ignorés (210 tests scripts, dont les 2 nouveaux tests de redirection) + 73/73 tests lib ; `npm run build` OK ; `public/sitemap.xml` 61 URL / 162 alternates ; 61/61 pages en 200 sur le build local ; audits UX mobile 390 / tablette 820 / desktop 1280 sur 10 pages clés : 0 débordement, 0 `alt` manquant, 0 erreur console ; CWV mobile locaux : accueil LCP 2 152 ms / CLS 0,017, article 15 LCP 1 148 ms / CLS 0,002. Les redirections ajoutées sont vérifiées par test unitaire ; le contrôle en production attend le déploiement (production toujours `main` = `bb18baa`, 41/41).


---

## 8. Audit de clôture pré-domaine (19 décembre 2026, soir)

Audit en lecture seule sur la production `https://ambulancetamuda.vercel.app` (aucune modification du site, aucun compte créé), puis mise à jour documentaire sur la branche `audit-cloture-pre-domaine`.

### 8.1 Vérification de production — résultats

| Contrôle | Résultat |
| --- | --- |
| URL du sitemap | **61/61 en 200** ; sitemap 61 URL / 162 alternates ; `robots.txt` 200 (Sitemap déclaré, `/admin` et `/api/` exclus) ; `llms.txt` 200 |
| Canonicals | 61/61 auto-référentes (canonical = URL du sitemap) |
| Hreflang | 54 paires FR/AR (27 paires × 2 langues) + 7 pages FR seules ; réciprocité et x-default vérifiés : **0 anomalie** ; attribut `lang` et `dir` cohérents (FR ltr / AR rtl) |
| JSON-LD | 0 bloc invalide sur les 61 pages (LocalBusiness/EmergencyService, WebPage, Article, FAQPage, Service, BreadcrumbList) |
| Titres / descriptions | 0 vide, 0 doublon sur les 61 pages ; une seule balise `<title>` et `<meta name="description">` par page |
| `noindex` | aucun (hors pages 404, en `noindex`) |
| H1 | un seul H1 par page sur les 61 URL |
| Images | 0 `alt` manquant sur les 61 pages |
| Liens internes | 111 liens internes distincts vérifiés : 0 cassé, 0 redirection |
| Redirections | `/Temoignages` → `/avis`, `/Tarifs-Devis` → `/contact` en **301 direct** ; variantes avec slash, minuscules et `/AR/` en 301 vers l'URL finale ; `/services/` → `/services`, `/blog/` → `/blog`, `/blog/<slug>/` → `/blog/<slug>` en 301 |
| 404 | `/blog/article-inexistant` et `/nimportequoi-xyz` : 404 avec `noindex` |
| Articles 13 à 16 | FR et AR en 200, 1 H1, JSON-LD WebPage + FAQPage + Article, images réelles, 3 ou 4 balises hreflang |
| Responsive | 10 pages clés (accueil FR/AR + articles 13-16 FR/AR) en 390×844 et 1280×900 : 200, aucun débordement horizontal, aucune image cassée |
| `check-live` | **41/41** |
| Commit déployé | la production sert les éléments de `8429068` (sitemap 61 URL, articles 15-16, redirections directes) et `157416f` ne touche que `docs/` : le build déployé correspond à `main` |

Anomalie unique relevée : erreur console (CSP) sur `https://grok.com/grok-app-builder/extensions.js`, script de plateforme sans incidence pour le visiteur ; correction par variable Vercel `VITE_GROK_EXTENSIONS=0` (étape hamza) ou, si le badge plateforme est souhaité, ajout de `https://grok.com` à `script-src` dans `vercel.json` (non modifié ici).

### 8.2 GA4 — état vérifié

- Implémentation présente et couverte par tests : `src/lib/analytics.ts` (validation `G-…`, consentement dans `localStorage`, chargement idempotent de `gtag.js` après « Accepter », `anonymize_ip`), bannière `src/components/analytics-consent.tsx` montée dans `chrome.tsx`, lien « Gérer les cookies » dans le pied de page.
- Événements de conversion définis et branchés : `clic_telephone`, `clic_email`, `ouverture_mailto`, `clic_whatsapp` (conditionnel — `whatsappPhone` vide, aucun lien WhatsApp affiché). Écoute installée au montage (`installConversionTracking`).
- CSP de `vercel.json` autorise `googletagmanager.com` (script), `google-analytics.com` et `*.analytics.google.com` (requêtes) : rien à modifier.
- Production : aucun `googletagmanager`, aucun `G-…` dans le HTML servi, aucune bannière tant que l'identifiant manque.
- Action attendue (hamza) : créer la propriété GA4, copier `G-…`, ajouter `VITE_GA_MEASUREMENT_ID` dans Vercel (Production et Preview), redéployer, déclarer `clic_telephone` et `ouverture_mailto` comme événements clés. Détail : `docs/analytics.md`.

### 8.3 Bing Webmaster Tools — état vérifié

- `src/lib/site-verification.ts` gère `VITE_BING_SITE_VERIFICATION` (`<meta name="msvalidate.01">`, format contrôlé, jamais inventé) ; testé dans `src/lib/site-verification.test.ts` ; `check-live` vérifie l'unicité et le format de la balise si présente.
- Production : balise Google présente, aucune balise `msvalidate.01` (variable non fournie).
- Procédure : soit importer le site depuis Google Search Console dans Bing Webmaster Tools (compte Microsoft de l'entreprise), soit ajouter `VITE_BING_SITE_VERIFICATION` = jeton `msvalidate.01` dans Vercel puis redéployer et cliquer « Vérifier » dans Bing ; soumettre ensuite `https://ambulancetamuda.vercel.app/sitemap.xml`. Aucun compte créé ici.

### 8.4 Référencement local — kits vérifiés le 19/12/2026

- **Telecontact / Kerix / Kompass** : kit complet dans `docs/annuaires-locaux-maroc.md` §7 (NAP exact, descriptions FR/AR, champs par annuaire, checklist anti-doublon, tableau de suivi). Aucune fiche, aucun compte, aucune souscription.
- **Google Business Profile** : kit dans `docs/google-business-profile-kit.md` (catégorie, description FR/AR, services, photos, procédure). Aucune fiche publique trouvée au 19/12.
- **Bing Places for Business** et **Apple Business Connect** : procédures préparées dans `docs/annuaires-locaux-maroc.md` §7.4 et §7.5 (aucun compte créé ; disponibilité Apple Business Connect au Maroc à vérifier au moment de la création).
- **NAP** : identique dans le JSON-LD de production (FR et AR : TAMUDA INJAD ; Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak ; Tétouan 93030 ; +212 667 082 907 / +212 539 962 323 / +212 539 965 656 ; tamuda.injad@gmail.com ; zone Tétouan), le `llms.txt`, les kits annuaires et le kit GBP. Seule réserve déjà notée : code postal 93030 à confirmer par une source officielle.

### 8.5 Actions restantes avant migration du domaine

Côté hamza / directeur (accès externes) :

**Terminés depuis le 19 décembre 2026 (soir) :** `VITE_GROK_EXTENSIONS=0` dans Vercel (plus de script Grok ni d'erreur CSP), `VITE_GA_MEASUREMENT_ID` configurée dans Vercel Production et Preview (GA4 actif, consentement vérifié), import Bing Webmaster Tools depuis Search Console avec sitemap connu (61 URL, 0 erreur, 0 avertissement), audit technique post-redéploiement réussi, fusion de `audit-cloture-pre-domaine` dans `main` (`f189aa5`).

Restent à faire (côté hamza / directeur, accès externes) :

1. **Search Console / Bing** : suivre les performances et l'indexation (resoumission du sitemap dans Search Console et inspection des 8 URL articles 13-16 si ce n'est pas déjà fait).
2. **Google Business Profile** : créer/revendiquer la fiche à Tétouan (`docs/google-business-profile-kit.md`).
3. **Annuaires** : publier les fiches Telecontact, Kerix, Kompass, Bing Places, Apple Business Connect à partir des kits (`docs/annuaires-locaux-maroc.md` §7).
4. **Vérifications postales et GPS** : confirmer le code postal 93030 par source officielle et le repère GPS de l'entrée (35.567056, -5.370667).
5. **Optionnel** : fournir `DATABASE_URL` et `REVIEWS_ADMIN_TOKEN` si la fonctionnalité d'avis doit être activée.
6. **Domaine `.com`** : achat et migration vers `tamudainjad.com` (nom exact à confirmer, DNS via `docs/guide-migration-domaine.md` §1 à §17).

Réservé au directeur : achat du domaine, modification des DNS, comptes Google / Bing / Apple / annuaires, publication des fiches, fusion de la branche documentaire `docs-cloture-finale`.


---

## 9. Clôture technique (20 décembre 2026)

Après le redéploiement Vercel `8KTZXsMVG` (Production, Ready / Current) et l'ajout des variables dans Vercel (Production et Preview), l'audit post-redéploiement a été refait sur la production :

| Point | Résultat |
| --- | --- |
| Grok / CSP | script `grok.com/grok-app-builder/extensions.js` absent du HTML et du DOM ; 0 erreur console sur toutes les pages testées (`VITE_GROK_EXTENSIONS=0`) |
| GA4 | `VITE_GA_MEASUREMENT_ID` = `G-CK0M7ZKTQ4` dans le bundle ; bannière de consentement visible ; 0 requête Google avant « Accepter » ; gtag chargé après acceptation avec `anonymize_ip: true` ; refus respecté (0 requête, choix `denied`) |
| Événements | `clic_telephone`, `clic_email`, `ouverture_mailto` envoyés dans `dataLayer` ; `clic_whatsapp` conditionnel et inactif (aucun numéro WhatsApp officiel) |
| SEO technique | sitemap 61 URL / 162 alternates, 61/61 en 200, canonicals 61/61, hreflang 54 paires + 7 pages FR seules sans anomalie, JSON-LD valide partout, 1 H1/page, 0 `alt` manquant, 111 liens internes sans casse, 301 directs, 404 en `noindex` |
| Articles 13 à 16 | FR et AR en 200, 1 H1, JSON-LD WebPage + FAQPage + Article |
| `check-live` | 41/41 |
| Responsive | 10 pages clés en 390×844 et 1280×900 : 200, 0 débordement, 0 image cassée, 0 erreur console |
| Build | branche `audit-cloture-pre-domaine` basée sur `main` (`157416f`), diff limité à 4 fichiers `docs/`, fusion fast-forward sans conflit → `main` = `f189aa5` ; production revérifiée après rebuild |

**Terminés** : configuration Grok/CSP, configuration GA4 et consentement, importation Bing et connaissance du sitemap (61 URL, 0 erreur, 0 avertissement, statut Processing), audit technique post-redéploiement, fusion de `audit-cloture-pre-domaine`.

**Restants** : suivi des performances Google Search Console et Bing ; Google Business Profile ; publication des annuaires locaux ; confirmation des informations postales et GPS ; configuration de `DATABASE_URL` et `REVIEWS_ADMIN_TOKEN` si la fonctionnalité d'avis doit être activée ; achat et migration vers le domaine `.com`.

Les tests GA4 valident le déclenchement technique côté navigateur ; la collecte réelle des statistiques reste à suivre dans GA4 → Temps réel puis dans les rapports standards (voir `docs/analytics.md`).
