# Plan d'exécution — Mission master TAMUDA INJAD

Date : 17 décembre 2026 (UTC). Ce plan découle de l'audit vérifié du 17/12 (`docs/rapport-technique-master-2026-12-17.md`) et du benchmark remis à jour (`docs/benchmark.md`). Chaque action porte une priorité **P0–P3** et l'un des cinq statuts imposés : **Terminé et vérifié**, **Réalisé mais non déployé**, **En attente d'accès**, **En attente de validation métier**, **Recommandé mais non commencé**. Aucune action n'est présentée comme réalisée si elle ne l'est pas.

**Mise à jour — 17 décembre 2026, 23 h UTC** : sur validation de hamza (« Déployer les corrections »), la branche `seo-master-audit-20261217` a été avancée en fast-forward dans `main` (`e91fc1f`) et déployée en production ; `check-live` 38/38. Les actions A04 à A08 passent donc de « Réalisé mais non déployé » à **Terminé et vérifié**. Les autres statuts restent inchangés.

## 1. Principes de travail

- Rien d'inventé : ni tarif, ni délai garanti, ni certification, ni équipement, ni prestation, ni zone non confirmée ; aucun faux avis ni chiffre.
- Urgences vitales : toujours renvoyer vers les secours publics vérifiés — 15 (Protection civile), 141 (SAMU).
- Ville de Tétouan confirmée ; Martil, M'diq, Fnideq restent conditionnelles tant que l'entreprise n'a pas confirmé.
- Aucune modification DNS, aucun changement de domaine, aucune migration, aucun déploiement en production sans accord explicite de hamza.
- Secrets jamais affichés, jamais commités ; accès manquants documentés proprement.
- Préserver URL, design, fonctionnalités, avis, données structurées et coordonnées officielles.

## 2. Inventaire des actions

| ID | Action | Priorité | Statut | Dépend de |
| --- | --- | --- | --- | --- |
| A01 | Audit complet dépôt + production (47 URL, statuts, canonicals, hreflang, JSON-LD, redirections, 404, perf, formulaires, avis, sécurité) | P1 | Terminé et vérifié | — |
| A02 | Benchmark des 5 concurrents revisité (rendu mobile compris) | P2 | Terminé et vérifié | — |
| A03 | Rapport exécutif, rapport technique, plan d'exécution | P1 | Terminé et vérifié | — |
| A04 | Crédits photographiques corrigés (pied de page FR/AR, mentions légales) | P1 | Réalisé mais non déployé | Accord hamza pour mise en production |
| A05 | `alt` et dimensions corrigés sur `/a-propos` (`agence-tamuda.jpg`) | P1 | Réalisé mais non déployé | idem |
| A06 | `llms.txt` corrigé (15/141, villes conditionnelles, mobilité) | P1 | Réalisé mais non déployé | idem |
| A07 | `/avis` : H1 factuel « Avis de nos clients » | P2 | Réalisé mais non déployé | idem |
| A08 | JSON-LD `LocalBusiness.image` = photo réelle ; légendes de 3 photos de service précisées | P2 | Réalisé mais non déployé | idem |
| A09 | Activer les avis : poser `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN`, `REVIEWS_SALT` ; redéployer ; test `scripts/e2e-avis.mjs` | P1 | En attente d'accès | Accès Vercel + base Postgres |
| A10 | Vérifier le domaine .com : nom exact, DNS Namecheap, www/non-www, HTTPS, redirections | P1 | En attente d'accès | Nom du domaine + accès/capture DNS |
| A11 | Search Console : vérification, envoi du sitemap, suivi des pages et requêtes | P1 | En attente d'accès | Accès Search Console |
| A12 | Google Business Profile : nom exact, catégorie, NAP, horaires, zone Tétouan seule, collecte d'avis réels | P1 | En attente d'accès | Accès GBP |
| A13 | GA4 : `VITE_GA_MEASUREMENT_ID` dans Vercel (bannière de consentement déjà prête) | P2 | En attente d'accès | Accès Vercel + identifiant GA4 |
| A14 | Confirmer la couverture réelle de Martil, M'diq, Fnideq ; décider du sort des 3 pages et de l'article 7 | P1 | En attente de validation métier | Réponse de hamza |
| A15 | Confirmer le libellé « transport médicalisé » / « accompagnement médical » | P1 | En attente de validation métier | Réponse de hamza |
| A16 | Fournir le GPS exact de l'immeuble et les profils sociaux officiels (`geo`, `sameAs`) | P3 | En attente de validation métier | Réponse de hamza |
| A17 | Rédiger et publier les articles 11 et 12 (FR/AR), puis 7 après confirmation des villes | P2 | Recommandé mais non commencé | Validation métier ; 1 article / 2 semaines |
| A18 | Alléger l'accueil : affiche seule au premier écran ou boucle vidéo plus courte (3,39 Mo sur 3,62 Mo) | P2 | Recommandé mais non commencé | Accord hamza sur le montage vidéo |
| A19 | Réduire 21 meta descriptions > 160 caractères et le title de 74 caractères | P3 | Recommandé mais non commencé | — |
| A20 | `lastmod` réel par page dans le sitemap | P3 | Recommandé mais non commencé | Décision technique |
| A21 | Supprimer les chaînes de redirection sur casse + barre finale (`/AR/`, `/temoignages/`, `/services//`) | P3 | Recommandé mais non commencé | — |
| A22 | Poser `VITE_GROK_EXTENSIONS=0` dans Vercel pour retirer le script tiers bloqué par la CSP | P3 | Recommandé mais non commencé | Accès Vercel |
| A23 | Ajouter un seuil de tentatives sur le login `/admin/avis` ; ajouter `/favicon.ico` | P3 | Recommandé mais non commencé | — |
| A24 | Validation Google officielle (Rich Results Test) et PageSpeed Insights | P2 | En attente d'accès | Accès Google / URL publique du domaine |
| A25 | Rapport mensuel de suivi (indexation, clics, requêtes locales, appels, avis, CWV) | P2 | Recommandé mais non commencé | Accès A11, A12, A13 |

## 3. Les six phases de la mission — état au 17/12

### Phase 1 — Audit et diagnostic : **terminée pour ce qui est vérifiable en ligne**

- Dépôt réel, production, tests SEO, erreurs restantes, concurrents, état des lieux : faits (A01, A02, A03).
- Reste non vérifiable : domaine .com (A10), Search Console/GBP (A11, A12), propriété des comptes Google.

### Phase 2 — Corrections techniques : **6 corrections prêtes en branche, non déployées**

- Corrections A04–A08 faites sur `seo-master-audit-20261217`, testées localement.
- Reste : promotion en production après accord ; redirections P3 (A21) ; performance vidéo (A18) ; favicon (A23).

### Phase 3 — SEO local et international : **socle vérifié, local encore en attente d'accès**

- Vérifié : 20 paires FR/AR réciproques, canonicals, JSON-LD cohérents, maillage (48 liens internes, 0 cassé), pages arabes complètes (20 URL AR).
- En attente : fiche GBP (A12), domaine (A10), confirmation des villes (A14), libellé de service (A15).

### Phase 4 — Contenu et autorité : **9 articles FR + 9 AR en ligne ; plan seulement pour la suite**

- Pas de nouvel article dans cette mission (consigne respectée).
- Plan des articles prioritaires au §4. Aucune publication sans validation métier.

### Phase 5 — Conversion et analytics : **formulaire vérifié ; mesure en attente d'accès**

- Formulaire de contact testé (validation + brouillon e-mail, aucun stockage) ; boutons d'appel présents sur 47/47 pages ; `tel:` cliquable.
- En attente : GA4 (A13), Search Console (A11), suivi des clics d'appel et des formulaires.

### Phase 6 — Monitoring continu : **prêt à être planifié**

- Outils déjà en place : `scripts/check-live.mjs` (38 contrôles), `scripts/measure-cwv.mjs`, `scripts/e2e-avis.mjs`.
- À faire une fois les accès obtenus : contrôle hebdomadaire des anomalies (check-live + console), revue mensuelle Search Console/GA4, mise à jour du benchmark (fichier `docs/benchmark.md`), calendrier éditorial, rapport mensuel (A25).

## 4. Plan des articles prioritaires (aucune rédaction dans cette mission)

| Priorité | Article | Statut | Prérequis |
| --- | --- | --- | --- |
| 1 | n° 11 — « Transporter une personne âgée à Tétouan » (FR + AR) | Recommandé mais non commencé | Validation métier du libellé de service ; aucune donnée nouvelle à inventer |
| 2 | n° 12 — « Joindre une ambulance à Tétouan la nuit et le week-end » (FR + AR) | Recommandé mais non commencé | Rappel : aucun délai promis, seulement la disponibilité annoncée et les numéros |
| 3 | n° 7 — « Demande d'ambulance depuis Martil, M'diq ou Fnideq » (FR + AR) | En attente de validation métier | Confirmation écrite de la couverture réelle des trois communes |
| 4 | Mise à jour de l'article « Ambulance privée ou SAMU » et des FAQ si un libellé de service change | Recommandé mais non commencé | Réponse à A15 |

Cadence proposée : un article toutes les deux semaines après validation ; chaque article avec title/meta uniques, H1/H2/H3, FAQ, liens internes, version arabe relue, CTA d'appel, 900–1 400 mots lorsque le sujet le justifie, sans quota artificiel.

## 5. Plan de mesure (à activer dès accès)

| Indicateur | Source | Fréquence |
| --- | --- | --- |
| Pages indexées, impressions, clics, CTR, position moyenne, requêtes locales | Search Console | Hebdomadaire (début) puis mensuel |
| Clics sur les numéros, clics « Préparer l'e-mail », sessions | GA4 (après consentement) | Mensuel |
| LCP, INP, CLS | CrUX / PageSpeed Insights + `measure-cwv.mjs` | Mensuel |
| Avis reçus / publiés / refusés | `/admin/avis` | Mensuel |
| Anomalies techniques (statuts, hreflang, 404, en-têtes) | `check-live.mjs` | Hebdomadaire |
| Concurrents (titles, H1, JSON-LD, nouveautés) | `docs/benchmark.md` | Mensuel |

Aucun chiffre ne sera publié tant que la source n'est pas accessible : les rapports diront « non mesurable sans accès » plutôt que d'estimer.

## 6. Accès et validations à obtenir (questions précises)

1. **Nom exact du domaine .com** existant chez Namecheap + accès ou capture de la zone DNS (vérification seule, aucune modification).
2. **Vercel** : invitation au projet `ambulancetamuda` (variables d'environnement, Preview, déploiement ; poser `DATABASE_URL`, `REVIEWS_ADMIN_TOKEN`, `REVIEWS_SALT`, `VITE_GA_MEASUREMENT_ID`, `VITE_GROK_EXTENSIONS=0`).
3. **Postgres** (Neon/Supabase ou création d'une base Neon gratuite) pour les avis.
4. **Google Search Console** et **Google Business Profile** (accès délégué), identifiant **GA4** (`G-XXXXXXXXXX`).
5. **Validation métier** : couverture réelle Martil/M'diq/Fnideq ; libellé « accompagnement médical » / « transport médicalisé » ; GPS exact et profils sociaux ; accord pour déployer `seo-master-audit-20261217` ; accord sur l'allègement de la vidéo d'accueil.

## 7. Séquence recommandée sur 4 semaines

**Semaine 1** — Obtenir les accès (A9–A13) ; relire et déployer la branche de corrections (A04–A08) ; poser les variables Vercel et activer les avis avec test de bout en bout.

**Semaine 2** — Vérifier le domaine .com (A10) ; ouvrir Search Console, soumettre le sitemap ; reprendre la fiche GBP (Tétouan seule) ; activer GA4.

**Semaine 3** — Réponses métier (A14–A16) ; rédiger l'article 11 FR/AR (A17) après validation ; corriger les P3 faciles (A19, A22, A23).

**Semaine 4** — Publier l'article 12 FR/AR ; premier rapport mensuel (A25) ; décider de l'allègement vidéo (A18) et du sort des pages villes.

## 8. Critères de réussite (rappel de la mission)

La visibilité organique réelle, la présence dans les recherches locales, la qualité et l'exactitude des informations, la confiance des visiteurs, la performance, l'accessibilité, les demandes de contact pertinentes et la qualité de l'expérience en français et en arabe. Pas le nombre d'articles ni un score SEO artificiel.
