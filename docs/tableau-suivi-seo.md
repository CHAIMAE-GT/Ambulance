# Tableau de suivi SEO — TAMUDA INJAD

Dernière mise à jour : 19 décembre 2026 (UTC). Référence technique : production `main` = `8429068` (**61 URL / 162 alternates**, 16 articles FR/AR, 19/12/2026) ; `contenu-articles-15-16` (`473253a`) et `seo-technique-finalisation` (`8429068`) fusionnées et déployées.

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
