# Tableau de suivi SEO — TAMUDA INJAD

Dernière mise à jour : 20 décembre 2026 (UTC). Référence technique : production `main` = `f189aa5` (contenu applicatif `8429068`, docs uniquement ensuite), déploiement Vercel `8KTZXsMVG` avec `VITE_GROK_EXTENSIONS=0` et GA4 actif ; **61 URL / 162 alternates**, 16 articles FR/AR ; audit post-redéploiement : 61/61 en 200, `check-live` 41/41, hreflang réciproques 0 anomalie, 0 erreur console (détail `docs/plan-finalisation-lancement.md` §8 et §9).

**Règle** : aucune valeur Google n'est remplie sans lecture réelle dans Search Console. Une case vide = « non disponible », pas « zéro ». Les heures exactes des relevés GSC ne sont pas affichées par Google ; la date/heure de réception des captures est indiquée.

## 1. Indexation des articles 13 à 16 (FR/AR)

| URL | Sitemap (branche 61 URL) | HTTP (branche) | Dernier état Google connu | Test live | Indexation autorisée (côté site) | Demande d'indexation | Dernière vérification | Action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Article 13 FR `/blog/ambulance-privee-tetouan` | Oui | 200 | Non communiqué | Non obtenu (capture 404) | Oui (200, `index, follow`, SSR) | Non | 19/12/2026 02:04 UTC (captures) | Inspecter + test en direct ; demander l'indexation une seule fois si inconnue de Google |
| Article 13 AR `/ar/blog/ambulance-privee-tetouan` | Oui | 200 | Non communiqué | Non obtenu (capture 404) | Oui | Non | 19/12/2026 02:04 UTC | Idem |
| Article 14 FR `/blog/transport-rendez-vous-medical-tetouan` | Oui | 200 | Inconnue de Google au 18/12 23:04 UTC | Non obtenu (capture 404) | Oui | Non | 19/12/2026 02:04 UTC | Inspecter + test en direct ; demander l'indexation une seule fois si éligible |
| Article 14 AR `/ar/blog/transport-rendez-vous-medical-tetouan` | Oui | 200 | Inconnue de Google au 18/12 23:04 UTC | Non obtenu (capture 404) | Oui | Non | 19/12/2026 02:04 UTC | Idem |
| Article 15 FR `/blog/transfert-hospitalier-tetouan` | Oui (lastmod 2026-12-19) | 200 (production, 19/12/2026) | Non encore relevé dans GSC | Non obtenu (pas d'accès Google) | Oui (VÉRIFIÉ en production) | Non | 19/12/2026 (après déploiement) | Inspecter dans GSC + demander l'indexation une fois |
| Article 15 AR `/ar/blog/transfert-hospitalier-tetouan` | Oui (lastmod 2026-12-19) | 200 (production, 19/12/2026) | Non encore relevé dans GSC | Non obtenu | Oui (VÉRIFIÉ en production) | Non | 19/12/2026 (après déploiement) | Idem |
| Article 16 FR `/blog/transport-patients-tetouan` | Oui (lastmod 2026-12-19) | 200 (production, 19/12/2026) | Non encore relevé dans GSC | Non obtenu | Oui (VÉRIFIÉ en production) | Non | 19/12/2026 (après déploiement) | Idem |
| Article 16 AR `/ar/blog/transport-patients-tetouan` | Oui (lastmod 2026-12-19) | 200 (production, 19/12/2026) | Non encore relevé dans GSC | Non obtenu | Oui (VÉRIFIÉ en production) | Non | 19/12/2026 (après déploiement) | Idem |

## 2. Sitemap

| Élément | Valeur (capture du 19/12/2026 02:04 UTC, production à 57 URL) |
| --- | --- |
| Sitemap | `/sitemap.xml` |
| Submitted | Dec 18, 2026 |
| Last read | Dec 18, 2026 (heure non affichée) |
| Status | Success |
| Discovered pages | **53** (attendu alors : 57 ; manquaient 4 URL = paires articles 13 et 14) |
| Discovered videos | 0 |
| Erreurs / avertissements | Aucun affiché |

Côté site sur la branche (VÉRIFIÉ) : `sitemap.xml` 200, XML valide, **61 URL**, **162 alternates**, aucun doublon, `lastmod` 2026-12-19 pour articles 15/16, 61/61 en 200.

**Action après déploiement** : resoumettre `sitemap.xml` **une seule fois** ; vérifier plus tard « Last read » au 19-20/12 et « Discovered pages » = 61. Ne pas resoumettre en boucle ; ne pas modifier les `lastmod`.

## 3. Performances (capture du 19/12/2026 02:04 UTC, onglet 3 months, Search type Web (text))

| Période | Clics | Impressions | CTR moyen | Position moyenne | Statut |
| --- | --- | --- | --- | --- | --- |
| 7 derniers jours | — | — | — | — | Non fourni |
| 28 derniers jours | — | — | — | — | Non fourni |
| 3 derniers mois | **0** | **0** | **0 %** | **0** | Lu |

Note : position 0 affichée par GSC en l'absence d'impression. Aucune analyse de requêtes/pages possible sans impressions. Relever les onglets 7 et 28 jours et les onglets Requêtes/Pages après quelques semaines.

## 4. Plan de contrôle et d'action (après fusion/déploiement)

| Quand | Action | Qui |
| --- | --- | --- |
| J0 — après déploiement | Resoumettre `sitemap.xml` une seule fois | hamza (GSC) |
| J0 | Inspections d'URL + tests en direct des 8 URLs articles 13-16 FR/AR ; captures complètes (ne pas utiliser l'URL `.../search-console/inspect` sans paramètre) | hamza (GSC) |
| J0 | Demander l'indexation **une seule fois** par URL éligible (URL disponible pour Google + indexation autorisée) et jamais déjà demandée ; arrêter si « Quota dépassé » | hamza (GSC) |
| J1 | Vérifier Sitemaps : Last read récent, Discovered pages = 61 | hamza / Genspark |
| J2 | Ré-inspecter les 8 URLs sans nouvelle demande : état, dernière exploration | hamza (GSC) |
| J3–J4 | Relever Performances 7 et 28 jours, Indexation → Pages (motifs d'exclusion) | hamza (GSC) |
| J7 | Bilan : indexation des 8 URLs, pages découvertes, impressions ; décider (attendre / corriger) | Genspark + hamza |

## 5. Suivi technique associé

- `check-live` production (avant fusion) : 41/41 ; sur la branche après build local, contrôles HTTP/SEO équivalents décrits dans `docs/plan-finalisation-lancement.md`.
- Tableau détaillé historique des 53 URL (pages, indicateurs, requêtes, erreurs) : `docs/phase3-tableau-suivi.md`.
- Plan GA4 et événements : `docs/analytics.md`.


## 7. Audit de clôture pré-domaine — 19 décembre 2026 (soir)

| Contrôle (production) | Résultat |
| --- | --- |
| 61 URL du sitemap | 61/61 en 200 ; 61 URL / 162 alternates |
| `robots.txt` / `llms.txt` | 200 ; `robots.txt` déclare le sitemap, exclut `/admin` et `/api/` |
| Canonicals | 61/61 auto-référentes |
| Hreflang | 54 paires FR/AR + 7 pages FR seules ; réciprocité et x-default : 0 anomalie |
| JSON-LD | 0 bloc invalide sur 61 pages |
| Titres / descriptions | 0 vide, 0 doublon |
| H1 | 1 par page sur les 61 URL |
| Images sans `alt` | 0 |
| Liens internes | 111 distincts, 0 cassé, 0 redirection |
| Redirections | `/Temoignages` → `/avis` et `/Tarifs-Devis` → `/contact` en 301 direct ; variantes 301 vers l'URL finale |
| 404 | `/blog/article-inexistant` : 404 avec `noindex` |
| Articles 13-16 FR/AR | 200, 1 H1, JSON-LD WebPage + FAQPage + Article, 3-4 hreflang |
| Responsive (10 pages clés, 390 et 1280 px) | 200, 0 débordement, 0 image cassée |
| `check-live` | 41/41 |
| Commit déployé | correspond à `main` (`8429068` + docs `157416f`) |

Anomalie unique : erreur console CSP sur `https://grok.com/grok-app-builder/extensions.js` (script de plateforme, sans effet visiteur) — à supprimer via `VITE_GROK_EXTENSIONS=0` dans Vercel.

GA4 : inactif (pas de `VITE_GA_MEASUREMENT_ID`) ; code, consentement et événements vérifiés — action hamza : créer la propriété, ajouter la variable, redéployer. Bing : balise `msvalidate.01` supportée et testée, variable non fournie. Référencement local : kits Telecontact/Kerix/Kompass et GBP vérifiés, NAP identique partout, procédures Bing Places et Apple Business Connect préparées ; aucune fiche créée.

## 8. Clôture technique — 20 décembre 2026

- **Grok/CSP** : terminé — `VITE_GROK_EXTENSIONS=0` dans Vercel (Production et Preview), script `grok.com/.../extensions.js` absent, 0 erreur console.
- **GA4 et consentement** : terminé — `VITE_GA_MEASUREMENT_ID` = `G-CK0M7ZKTQ4` configurée dans Vercel (Production et Preview), bannière opérationnelle, 0 chargement Google avant acceptation, refus respecté, `anonymize_ip: true`, événements `clic_telephone`, `clic_email`, `ouverture_mailto` opérationnels ; `clic_whatsapp` conditionnel et inactif (aucun numéro WhatsApp officiel). Collecte réelle à suivre dans GA4 (détail `docs/analytics.md`).
- **Bing Webmaster Tools** : terminé — site importé depuis Search Console, sitemap connu (61 URL découvertes, 0 erreur, 0 avertissement, statut Processing).
- **Audit technique post-redéploiement** : terminé — 61/61 en 200, canonicals 61/61, hreflang 0 anomalie, JSON-LD valide, 111 liens internes sans casse, 301 directs, 404 en `noindex`, articles 13-16 FR/AR OK, responsive 20/20, `check-live` 41/41.
- **Fusion `audit-cloture-pre-domaine`** : terminée — fast-forward dans `main` (`f189aa5`), diff limité aux 4 fichiers `docs/`.

**Tâches restantes** : suivi des performances Google Search Console et Bing ; création et gestion de Google Business Profile ; publication des annuaires locaux ; confirmation des informations postales et GPS ; configuration de `DATABASE_URL` et `REVIEWS_ADMIN_TOKEN` si la fonctionnalité d'avis doit être activée ; achat et migration vers le domaine `.com`.
