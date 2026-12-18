# PHASE 3 — Démarrage : indexation et mesure SEO (lots 3.1 à 3.4)

Date : 18 décembre 2026. Branche `phase3-execution` (depuis `main` `b411c99`), commit `ae21a14`. **Non fusionnée, production inchangée.**
Aucun identifiant Google, aucune balise de vérification et aucune donnée analytique n'ont été inventés : tout ce qui doit venir de hamza est marqué « à fournir ».

## 1. Audit de l'existant (lecture seule, 18/12/2026)

| Élément | Constat |
| --- | --- |
| Search Console | Aucune balise `google-site-verification` dans le HTML servi en production ; aucun fichier de vérification dans `public/` ; aucune propriété ne peut être créée depuis le sandbox (compte Google requis) |
| Bing Webmaster Tools | Aucune balise `msvalidate.01` ; rien de configuré |
| Google Analytics 4 | Intégration complète mais **inactive** : `src/lib/analytics.ts` (validation de l'identifiant, consentement, injection de `gtag.js`, `anonymize_ip`), bannière FR/AR `src/components/analytics-consent.tsx`, lien « Gérer les cookies » du pied de page, CSP déjà ouverte (`vercel.json`). Aucune variable `VITE_GA_MEASUREMENT_ID` définie ; rien n'est chargé sans identifiant |
| Événements de conversion | Aucun suivi d'événement n'existait (ni clic téléphone, ni WhatsApp, ni formulaire) |
| Formulaire de contact | `ContactForm` (`src/components/blocks.tsx`) ne fait qu'ouvrir un e-mail `mailto:` — **aucun envoi serveur** ; il n'existe donc pas de « soumission serveur » à mesurer aujourd'hui |
| Sitemap / robots | `sitemap.xml` : 53 URL, 138 alternates, `lastmod` ; `robots.txt` avec `Sitemap:` ; prêts pour la soumission |
| Vérification en production | `check-live` 38/38, 53 URL en 200, aucun meta de vérification, aucun script Google chargé sans consentement |

## 2. Lot 3.1 — Google Search Console

### Préparé

- **Type de propriété** : « Préfixe d'URL » → `https://ambulancetamuda.vercel.app/`. Une propriété « Domaine » exige un enregistrement DNS sur `tamudainjad.com` : elle sera créée en PHASE 6, après l'achat du domaine.
- **Méthode de vérification** : balise meta HTML `google-site-verification`.
- **Emplacement d'intégration** : variable d'environnement Vercel **`VITE_GOOGLE_SITE_VERIFICATION`** (Production et Preview). Le composant `src/lib/site-verification.ts` lit la variable au build et le `head` de `src/routes/__root.tsx` rend `<meta name="google-site-verification" content="…">` **uniquement si la variable est renseignée et valide**. Sans variable : aucune balise, aucune valeur par défaut.
- **Alternative** : si Google propose un fichier HTML, le déposer dans `public/` sur une branche (même méta est préférable, pas de fichier à versionner).
- **Soumission du sitemap** : `https://ambulancetamuda.vercel.app/sitemap.xml` (53 URL, dernière modification 18/12/2026 pour 3 pages).
- **Liste prioritaire à inspecter** (Inspection d'URL) :

| Priorité | URL |
| --- | --- |
| 1 | `/`, `/ar` |
| 1 | `/services`, `/ar/services`, les 5 pages `/services/...` et leurs 5 équivalents `/ar/services/...` |
| 1 | `/contact`, `/ar/contact`, `/faq`, `/ar/faq` |
| 2 | `/zone-intervention`, `/a-propos`, `/avis`, `/ar/avis`, `/blog`, `/ar/blog` |
| 2 | `/ambulance-martil`, `/ambulance-mdiq`, `/ambulance-fnideq` (FR seules) |
| 2 | `/blog/ambulance-martil-mdiq-fnideq` et sa version AR ; `/blog/ambulance-nuit-tetouan` et sa version AR ; `/blog/transport-personne-agee-tetouan` et sa version AR |

La liste complète des 53 URL est dans `docs/phase3-tableau-suivi.md`.

### Étapes qui nécessitent le compte Google de hamza

1. https://search.google.com/search-console → *Ajouter une propriété* → « Préfixe d'URL » → `https://ambulancetamuda.vercel.app/`.
2. Choisir **balise HTML** et copier la valeur du contenu (la chaîne fournie par Google).
3. Me la transmettre (ou l'ajouter directement dans Vercel → Settings → Environment Variables → `VITE_GOOGLE_SITE_VERIFICATION`, Production + Preview, puis redéployer).
4. Cliquer sur **Vérifier** une fois le déploiement fait.
5. Dans *Sitemaps* : saisir `sitemap.xml` et envoyer.
6. *Inspection d'URL* sur la liste prioritaire (demande d'indexation pour les pages prioritaires).
7. Donner accès (Paramètres → Utilisateurs et autorisations) au compte de suivi si différent.

## 3. Lot 3.2 — Bing Webmaster Tools

### Préparé

- **Import depuis Google Search Console** (méthode recommandée : Bing reprend la propriété, le sitemap et l'historique) ou vérification par balise meta `msvalidate.01`.
- **Emplacement d'intégration** : variable d'environnement Vercel **`VITE_BING_SITE_VERIFICATION`** ; le `head` rend `<meta name="msvalidate.01" content="…">` uniquement si renseignée et valide.
- **Sitemap** : même URL que Google (`https://ambulancetamuda.vercel.app/sitemap.xml`).
- **Robots** : `robots.txt` autorise l'exploration, exclut `/admin` et `/api/` et déclare les bots d'IA ; rien à modifier.

### Étapes qui nécessitent le compte de hamza

1. https://www.bing.com/webmasters → connexion avec le compte Microsoft de l'entreprise.
2. Choisir « Importer depuis Google Search Console » (autoriser l'accès), ou ajouter le site par « Préfixe d'URL » avec la balise `msvalidate.01`.
3. Me transmettre la valeur `msvalidate.01` si l'import n'est pas utilisé.
4. Vérifier la propriété, soumettre (ou importer) le sitemap, consulter les pages indexées et les erreurs.

## 4. Lot 3.3 — Google Analytics 4

### Audit de la bannière et de l'intégration

- Sans `VITE_GA_MEASUREMENT_ID` : aucune bannière, aucun script, aucune requête. Vérifié en navigateur.
- Avec un identifiant (test local uniquement, requêtes externes bloquées) : rien n'est chargé avant « Accepter » (`window.dataLayer` et `window.gtag` absents, 0 script `googletagmanager`, aucune requête Google) ; « Accepter » charge `gtag.js` ; « Refuser » ne charge rien et pose `ga-disable-G-…` ; « Gérer les cookies » réaffiche la bannière.
- `grep` des tests existants : `src/lib/analytics.test.ts` couvre la validation de l'identifiant et le stockage du consentement.
- Aucune variable dans `site.config.json` ; l'identifiant ne vient que de `VITE_GA_MEASUREMENT_ID` (Vercel, Production et Preview).

### Événements de conversion préparés (aucune donnée personnelle)

| Événement | Déclenchement | Paramètre |
| --- | --- | --- |
| `clic_telephone` | clic sur un lien `tel:` (trois numéros officiels, 15, 141) | `page_path` |
| `clic_whatsapp` | clic sur le lien WhatsApp — présent seulement si `whatsappPhone` est renseigné | `page_path` |
| `clic_email` | clic sur un lien `mailto:` de la page | `page_path` |
| `ouverture_mailto` | formulaire de contact validé, client e-mail ouvert | `page_path` |
| `demande_envoyee` | réservé : véritable soumission serveur — **non émis** (aucun endpoint n'existe) | — |

Règles appliquées : envoi uniquement si `VITE_GA_MEASUREMENT_ID` est défini **et** consentement « Accepter » **et** `gtag` chargé (`trackEvent` vérifie les trois) ; aucun numéro de téléphone ni contenu de message n'est envoyé ; aucun événement n'est émis avant consentement ni après refus.

### Ce qui reste à fournir

- L'identifiant `G-…` de la propriété GA4 (création par hamza : fuseau **GMT+1 (Casablanca)**, devise **MAD**, flux de données Web sur l'URL du site) et la variable `VITE_GA_MEASUREMENT_ID` dans Vercel (Production + Preview), puis redéploiement.
- Une fois l'identifiant en place : déclarer `ouverture_mailto` (et `clic_telephone`) comme événements clés dans GA4, vérifier en Temps réel.

## 5. Lot 3.4 — Tableau de suivi

`docs/phase3-tableau-suivi.md` : tableau unique à remplir avec les données réelles (aucune case préremplie) :

- les 53 URL (langue, priorité, date d'inspection, statut GSC, remarque) ;
- indicateurs hebdomadaires (impressions, clics, CTR, position moyenne, pages indexées/exclues, erreurs) ;
- top 10 des requêtes ;
- suivi des erreurs d'indexation ;
- événements de conversion et événements clés GA4 ;
- synthèse mensuelle.

## 6. Fichiers modifiés et justification

| Fichier | Changement | Pourquoi |
| --- | --- | --- |
| `src/lib/site-verification.ts` (nouveau) | Lecture et validation des variables `VITE_GOOGLE_SITE_VERIFICATION` / `VITE_BING_SITE_VERIFICATION` ; rend les balises meta correspondantes, vide sinon | Poser l'emplacement de la vraie balise sans aucune valeur fictive |
| `src/routes/__root.tsx` | Ajoute `...searchVerificationMeta()` aux meta du document | La balise doit être dans le `<head>` de toutes les pages (vérification Google) |
| `src/lib/analytics.ts` | `CONVERSION_EVENTS`, `conversionEventForHref`, `trackEvent` (identifiant + consentement + gtag requis), `installConversionTracking` (écoute des clics `tel:`, `mailto:`, WhatsApp) | Événements de conversion sans collecte non autorisée |
| `src/components/analytics-consent.tsx` | Installe l'écoute des clics quand un identifiant existe | Brancher les événements sur le cycle de consentement existant |
| `src/components/blocks.tsx` | `ContactForm` émet `ouverture_mailto` après validation et avant l'ouverture du `mailto:` | Distinguer l'ouverture d'un e-mail d'une véritable soumission (inexistante) ; le piège anti-robot n'émet rien |
| `src/lib/analytics.test.ts`, `src/lib/site-verification.test.ts` (nouveau), `package.json` | Tests des nouveaux comportements ; fichier ajouté à la commande `test` | Vérifier les règles sans identifiant réel |
| `docs/phase3-tableau-suivi.md` (nouveau), `docs/phase3-demarrage.md` (ce document), `docs/analytics.md`, `docs/suivi-projet.md` | Documentation et référence de suivi | Suivi et reprise |

**Non modifiés** : design, contenus visibles, photos, composants existants, sitemap, `site.config.json`, `seo-pages.json`.

## 7. Tests exécutés

- `npm run typecheck` : 0 erreur ; `npm run lint` : 0 erreur ; `npm test` : 200 tests scripts OK (8 ignorés) + **73/73** tests lib (5 nouveaux) ; `npm run build` : OK.
- Build local sans variables : aucune balise de vérification (FR et AR), aucun script Google, `check-live` local 35/38 (3 en-têtes Vercel, comme avant).
- Build local avec des valeurs de test **locales uniquement** (jamais commitées, requêtes externes bloquées dans le navigateur) : balises `google-site-verification` et `msvalidate.01` présentes en FR et AR ; avant « Accepter » : `dataLayer` et `gtag` absents, 0 script `googletagmanager` ; après « Accepter » : événements `clic_telephone` (avec `page_path: "/"`) et `ouverture_mailto` (avec `page_path: "/contact"`) émis ; après « Refuser » : rien n'est chargé ni émis.
- Le build final de la branche a été refait **sans** ces valeurs de test.

## 8. Actions nécessitant l'intervention de hamza

1. Search Console : créer la propriété « Préfixe d'URL » et me transmettre la balise `google-site-verification` (ou renseigner `VITE_GOOGLE_SITE_VERIFICATION` dans Vercel), puis vérifier, envoyer le sitemap, inspecter les URL prioritaires.
2. Bing Webmaster Tools : importer depuis Search Console ou me transmettre la balise `msvalidate.01` ; vérifier et soumettre le sitemap.
3. GA4 : créer la propriété et le flux Web, me transmettre l'identifiant `G-…` ; renseigner `VITE_GA_MEASUREMENT_ID` dans Vercel (Production + Preview) puis redéployer ; déclarer les événements clés.
4. Autoriser la fusion et le déploiement de `phase3-execution` après validation.

## 9. Bloqué par l'absence d'identifiants ou d'accès

- Toute action dans Search Console, Bing Webmaster Tools et GA4 (comptes et authentification).
- La vérification réelle des balises et le versement du sitemap.
- La réception des événements GA4 et la validation dans GA4 (identifiant `G-…` absent).
- Le remplissage du tableau de suivi (aucune donnée réelle disponible avant ouverture des accès).

Rien de technique ne bloque ces lots : le code est prêt, testé, sans identifiant fictif.

## 10. Plan de validation avant fusion

1. **Relecture** : diff des commits de `phase3-execution` (code + docs uniquement ; pas de contenu visible ni de design).
2. **Preview** : vérifier que les pages restent en 200 avec un H1 et sans débordement ; vérifier qu'aucune balise de vérification ni aucun script Google n'apparaît sans variables ; vérifier qu'aucune requête Google n'est émise avant consentement.
3. **Après réception des identifiants réels** (optionnel avant fusion, ou après en suivant ton choix) : les ajouter en variables Vercel Preview (pas dans le dépôt), redéployer la Preview, contrôler la balise dans le HTML et, pour GA4, les événements en Temps réel avec requêtes réelles.
4. **Fusion** : fast-forward dans `main` uniquement après ton accord explicite ; déploiement Vercel ; `check-live` 38/38 ; contrôle du HTML servi (balise présente si variable posée, aucune requête avant consentement).
5. **Retour arrière** : `git revert` du commit ; aucun changement de schéma, de contenu ni de design.
