# TAMUDA INJAD — site web

Site de TAMUDA INJAD, ambulance et transport sanitaire à Tétouan (Maroc) : présentation des services, zone d'intervention, FAQ, blog bilingue et avis clients modérés.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # build de production (preset Vercel) + migrations si DATABASE_URL est définie
npm run preview    # sert le build sur http://localhost:8081
npm test           # suite de tests (8 échecs préexistants liés au gabarit, hors périmètre)
npm run lint
node scripts/check-live.mjs https://tamudainjad.com   # contrôle d'un site déployé
npm run check:redirects   # 301 de l'ancien host ambulancetamuda.vercel.app vers le domaine
```

Node 22 est requis (le projet utilise `--experimental-strip-types` dans les tests).

## Structure

| Dossier | Rôle |
| --- | --- |
| `src/routes/_site/` | Pages publiques françaises (`/`, `/services`, `/faq`, `/contact`, `/avis`, `/blog`…) |
| `src/routes/_site/ar/` | Pages arabes (RTL) : `/ar`, `/ar/services`, `/ar/avis`, `/ar/blog`… |
| `src/routes/admin/avis.tsx` | Modération des avis (`/admin/avis`) |
| `src/lib/site.ts` | Contenu français, métadonnées, JSON-LD, `pageMeta()` |
| `src/lib/content-ar.ts`, `src/lib/local-cities.ts` | Contenu arabe, pages villes |
| `src/lib/blog.ts` | Articles du blog (FR et AR) |
| `src/lib/reviews*.ts` | Avis clients : validation, stockage, server functions |
| `src/lib/redirects.ts` | Redirections 301 et normalisation des URL |
| `seo-pages.json` | Source unique des pages indexables et des paires FR/AR |
| `scripts/` | `sync-seo-files.mjs` (sitemap/robots), `check-live.mjs`, `check-redirects-domaine.mjs`, `measure-cwv.mjs`, `e2e-avis.mjs`, `migrate.mjs` |
| `migrations/` | Schéma de base (`0001_reviews.sql`) |
| `docs/` | Audit SEO, performance, avis clients, stratégie de contenu, benchmark, mise en production |
| `media-source/` | Notes sur la vidéo source (le fichier de 141 Mo n'est pas versionné) |

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `DATABASE_URL` | Postgres (Neon ou équivalent). Sans elle, `/avis` affiche « la réception des avis n'est pas encore activée ». |
| `REVIEWS_ADMIN_TOKEN` | Jeton d'accès à `/admin/avis` (24 caractères minimum). |
| `REVIEWS_SALT` | Sel des empreintes anti-spam (facultatif). |
| `VITE_GA_MEASUREMENT_ID` | Identifiant de mesure Google Analytics 4 (`G-XXXXXXXXXX`). Sans lui, aucune bannière de consentement et aucun script de mesure ne s'affichent. |

Aucune valeur secrète n'est stockée dans le dépôt. Voir `docs/mise-en-production.md`.

## Documentation

- `docs/audit-seo-2026-12-15.md` — audit initial, constats classés par gravité et corrections.
- `docs/performance.md` — mesures Core Web Vitals avant/après (LCP 4,8 s → 2,2 s).
- `docs/avis-clients.md` — fonctionnement des avis et de la modération.
- `docs/strategie-contenu.md` — mots-clés, calendrier éditorial, suivi mensuel.
- `docs/benchmark.md` — concurrents réels et tableau comparatif (relevé du 17 décembre 2026).
- `docs/mise-en-production.md` — procédure de déploiement Vercel et retour arrière.
- `docs/redirection-ancien-domaine.md` — 301 de `ambulancetamuda.vercel.app` vers `https://tamudainjad.com` : règles, tests, batterie post-déploiement.
- `docs/changement-adresse-gsc.md` — outil Changement d'adresse Search Console : pré-vérifications, échec de validation du 27/12/2026 et procédure manuelle de nouvelle tentative.
- `docs/rapport-executif-master-2026-12-17.md`, `docs/rapport-technique-master-2026-12-17.md`, `docs/plan-execution-master-2026-12-17.md` — mission master : réponses aux 10 questions, audit vérifié, plan P0–P3.

## Vidéos

Les vidéos de `public/videos/` sont gérées par Git LFS (`.gitattributes`). Le fichier source 1080p60 d'origine (141 Mo) n'est pas dans le dépôt : il dépasse la limite de GitHub.
