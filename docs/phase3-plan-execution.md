# PHASE 3 — Plan d'exécution : visibilité Google et analytics

Date : 18 décembre 2026. Préparé après l'audit final de la PHASE 2. Mise en œuvre démarrée le 18/12/2026 sur la branche `phase3-execution` : voir `docs/phase3-demarrage.md` (audit, fichiers, tests, actions de hamza) et `docs/phase3-tableau-suivi.md`. **Aucune action externe effectuée : aucun identifiant inventé, aucune balise fictive, aucun compte créé.**

## 1. Ce qui est déjà prêt dans le site

| Élément | État |
| --- | --- |
| `https://ambulancetamuda.vercel.app/sitemap.xml` | 53 URL, 138 alternates, `lastmod` à jour — prêt à être soumis |
| `robots.txt` | `Sitemap:` présent, `/admin` et `/api/` exclus, bots d'IA autorisés |
| Canonicals, hreflang `fr-MA` / `ar-MA` / `x-default` | Réciproques sur les 23 paires ; 0 anomalie |
| JSON-LD | Valide sur les 53 URL, 1 `LocalBusiness` par page, sans doublon |
| Balise GA4 et bannière de consentement | Codées (`src/lib/analytics.ts`, `src/components/analytics-consent.tsx`) ; **inactives** sans `VITE_GA_MEASUREMENT_ID`. Rien n'est chargé avant « Accepter » |
| CSP | Autorise `googletagmanager.com` et `google-analytics.com` (déjà en place dans `vercel.json`) |
| Documentation | `docs/analytics.md` (fonctionnement et activation), `docs/lancement-domaine-google.md` (§ Google) |

## 2. Ordre d'exécution

1. **3.1 — Google Search Console** (propriété URL préfixe sur le domaine actuel, vérification HTML)
2. **3.2 — Sitemap et contrôle d'indexation**
3. **3.3 — Bing Webmaster Tools** (import depuis Search Console)
4. **3.4 — Google Analytics 4** (propriété, flux web, variable, événements de conversion)
5. **3.5 — Suivi** (indexation FR/AR, requêtes, performances, puis propriété de domaine en PHASE 6)

Une étape ne démarre que lorsque la précédente est vérifiée. Chaque étape indique ce que **hamza** doit faire (compte, accès, validation) et ce que **je** prépare ou vérifie.

## 3. Étape 3.1 — Google Search Console

### Ce que je peux préparer sans accès

- La valeur exacte à vérifier : l'URL `https://ambulancetamuda.vercel.app/` en propriété « Préfixe d'URL » (une propriété « Domaine » exige un accès DNS, impossible sur `*.vercel.app` ; elle deviendra la bonne méthode en PHASE 6 avec `tamudainjad.com`).
- La balise meta de vérification ou le fichier HTML fournis par Google : je les insère sur une branche dédiée (`src/routes/__root.tsx` pour une meta `google-site-verification`, ou `public/` pour un fichier), avec tests et Preview, après ton accord.
- La liste des 53 URL à inspecter et les critères d'acceptation (voir § 3.2).

### Ce que hamza doit faire

1. Se connecter à https://search.google.com/search-console avec le compte Google de l'entreprise.
2. *Ajouter une propriété* → « Préfixe d'URL » → `https://ambulancetamuda.vercel.app/`.
3. Choisir la vérification par **balise HTML** (le plus simple ici) ou par fichier HTML ; me transmettre la balise ou le fichier (ou la partager dans un message).
4. Après déploiement de la vérification, cliquer sur *Vérifier*.
5. Donner accès (Paramètres → Utilisateurs et autorisations) au compte que tu veux utiliser pour le suivi, si ce n'est pas le même.

### Critères d'acceptation

- Propriété vérifiée ; aucune erreur de couverture.
- `sitemap.xml` accepté (statut « Réussite ») ; 53 URL découvertes.
- La section « Indexation des pages » indique les pages indexées et exclues, sans erreur serveur.

## 4. Étape 3.2 — Sitemap et contrôle d'indexation

### Actions

1. Dans GSC → Sitemaps : soumettre `sitemap.xml`.
2. Vérifier les types de données structurées dans GSC (rapport « Données structurées ») : `LocalBusiness`, `Service`, `Article`, `FAQPage`, `BreadcrumbList`.
3. Inspection d'URL sur un échantillon puis sur les 53 URL : demande d'indexation possible pour les pages importantes (`/`, `/ar`, les 5 services FR et AR, `/contact`, `/ar/contact`, `/blog`, `/ar/blog`).
4. Rapport hebdomadaire pendant 4 semaines : pages indexées, exclues, erreurs 404/5xx, requêtes et impressions FR/AR.

### Ce qui est prévu comme livrable

- Tableau des 53 URL avec statut (indexée / non indexée / exclue), date de dernière exploration, canonical choisi par Google, éventuels écarts avec le canonical du site.
- Points d'attention : pages AR indexées avec la bonne langue, pages villes FR seules (sans version AR), articles 7/11/12.

### Ce que hamza doit faire

- Valider les demandes d'indexation et lire les alertes GSC (aucune action technique n'est possible sans accès à la propriété).

## 5. Étape 3.3 — Bing Webmaster Tools

### Actions

1. Créer ou utiliser le compte Bing Webmaster Tools de l'entreprise (compte Microsoft).
2. **Importer depuis Google Search Console** si l'accès est déjà en place : Bing reprend la propriété, le sitemap et l'historique.
3. Sinon : vérifier par balise meta (même mécanique que GSC) ou par fichier ; soumettre `sitemap.xml`.
4. Contrôler l'indexation : pages indexées, erreurs d'exploration, soumission de l'URL racine.
5. Vérifier que les directives `robots.txt` (dont les bots d'IA) sont lues correctement.

### Ce que hamza doit faire

- Créer le compte Microsoft/Bing et m'indiquer la méthode de vérification choisie ; me transmettre la balise ou le fichier de validation.

### Critères d'acceptation

- Propriété vérifiée, sitemap soumis et traité, 0 erreur bloquante.

## 6. Étape 3.4 — Google Analytics 4

### Ce qui existe déjà (aucune modification nécessaire pour activer)

- Bannière de consentement bilingue FR/AR : rien n'est chargé avant « Accepter » ; le refus désactive la mesure ; lien « Gérer les cookies » dans le pied de page.
- Injection conditionnelle de `gtag.js` uniquement si `VITE_GA_MEASUREMENT_ID` est défini au build.
- CSP déjà ouverte aux domaines Google Analytics/GTM.

### Ce que hamza doit faire

1. Dans https://analytics.google.com : créer la propriété `TAMUDA INJAD`, fuseau **GMT+1 (Casablanca)**, devise **MAD** (reprendre `docs/analytics.md`).
2. Créer un **flux de données Web** avec l'URL du site actuelle (`https://ambulancetamuda.vercel.app/`) — à remplacer par le domaine final en PHASE 6.
3. Copier l'**identifiant de mesure** `G-…` et me le transmettre (ce n'est pas un secret).
4. Dans Vercel → Settings → Environment Variables (Production et Preview) : ajouter `VITE_GA_MEASUREMENT_ID = G-…`, puis redéployer.

### Ce que je prépare ensuite (branche dédiée, tests, Preview)

- **Événements de conversion** à envoyer à GA4 après consentement :
  - clic sur un lien `tel:` (`appel_telephone`, avec le numéro en paramètre non personnel) ;
  - clic sur le lien WhatsApp (`clic_whatsapp`) — quand un numéro officiel existera ;
  - soumission du formulaire de contact (`demande_contact`, sachant que le formulaire prépare un e-mail `mailto:` sans envoyer de données) ;
  - éventuellement clic sur le bouton d'appel de la barre mobile (`appel_mobile`).
- Vérifier dans GA4 → Rapport en temps réel et dans DebugView : événements visibles après « Accepter », rien avant ; aucun événement si « Refuser ».
- Déclarer les événements clés (conversions) dans GA4.
- Documenter dans `docs/analytics.md` les événements, leurs paramètres et la marche à suivre pour les tester.

### Critères d'acceptation

- Aucune requête vers Google avant consentement (vérifié au navigateur).
- Page vue enregistrée après acceptation ; événements `appel_telephone` et `demande_contact` visibles dans GA4.
- Aucune donnée personnelle envoyée dans les paramètres d'événement.

**Règle absolue** : aucun identifiant de mesure fictif, aucune balise ajoutée sans identifiant réel fourni par hamza.

## 7. Étape 3.5 — Suivi

- **Hebdomadaire pendant 4 semaines** : indexation (pages indexées/exclues), requêtes FR/AR, erreurs d'exploration, Core Web Vitals (GSC).
- **Mensuel** : rapport de performances (impressions, clics, positions), conversions téléphoniques et formulaire, cohérence NAP (fiche Google et annuaires), contrôle des mentions non confirmées.
- **Après achat du domaine (PHASE 6)** : nouvelle propriété GSC « Domaine » sur `tamudainjad.com` (vérification DNS TXT), redirection de l'ancienne URL, mise à jour de `SITE_URL` et du flux GA4, puis contrôle final.
- Aucun calendrier automatique n'est créé sans ton accord.

## 8. Récapitulatif : qui fait quoi

| Étape | Ce que je prépare | Ce que hamza doit fournir / faire |
| --- | --- | --- |
| GSC | Balise ou fichier de vérification sur branche ; liste des URL | Compte Google, création de la propriété, vérification |
| Sitemap / indexation | Contrôle des 53 URL, tableau de suivi | Lire les alertes, valider les demandes d'indexation |
| Bing WMT | Balise ou fichier de vérification sur branche | Compte Microsoft, création de la propriété |
| GA4 | Événements de conversion sur branche après ID reçu | Propriété GA4, flux web, identifiant `G-…`, variable Vercel |
| Suivi | Rapports périodiques | Validation des cadences de suivi |

## 9. Ce qui ne peut pas être fait depuis le sandbox

- Se connecter à un compte Google, Bing ou Analytics : aucune de ces connexions n'est disponible ni autorisée.
- Modifier les DNS (PHASE 6, domaine `tamudainjad.com`) : hors périmètre et interdit sans accord.
- Créer un compte, un projet ou une propriété : action de hamza.
