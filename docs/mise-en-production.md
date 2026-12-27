# Mise en production — TAMUDA INJAD

> Pour l'état actuel du projet, la feuille de route en 6 phases et le suivi des interventions, voir le document central [`docs/suivi-projet.md`](./suivi-projet.md). Ce document reste la procédure de mise en production.

État au 17 décembre 2026, branche `seo-international-404-301`.

**Mise à jour du 17 décembre 2026 (23 h UTC)** : la production est en ligne sur `main` = `e91fc1f` (check-live 38/38 ; sitemap 47 URL) ; les corrections de la mission master (`seo-master-audit-20261217`) ont été déployées après validation de hamza. Ce document reste la procédure de référence pour les mises en production suivantes ; les variables de l'étape 2 restent à définir (avis inactifs).

## 1. Ce qui sera publié

- Audit et corrections SEO : sitemap avec alternates (47 URL), hreflang `fr-MA` / `ar-MA` / `x-default`, canonicals, 301 sans chaîne, 404 réelle du blog, `WebPage` sur toutes les pages.
- Performance : vidéo d'accueil 141 Mo → 6,8 Mo (3,3 Mo sur mobile), polices non bloquantes, LCP mobile mesuré 4,8 s → 2,2 s.
- Section avis FR/AR avec modération (`/avis`, `/ar/avis`, `/admin/avis`), sans aucun avis fictif.
- Blog en deux langues : `/blog` et `/ar/blog`, 9 articles publiés.
- Documentation dans `docs/`.

## 2. Ce qu'il faut définir avant de promouvoir

Dans Vercel → projet → Settings → Environment Variables, pour **Production** (et Preview pour tester) :

| Variable | Obligatoire | Effet si elle manque |
| --- | --- | --- |
| `DATABASE_URL` | oui, pour activer les avis | `/avis` affiche « la réception des avis n'est pas encore activée » ; le reste du site fonctionne normalement |
| `REVIEWS_ADMIN_TOKEN` | oui, pour modérer | `/admin/avis` refuse toute connexion ; un jeton de moins de 24 caractères désactive volontairement l'administration |
| `REVIEWS_SALT` | recommandé | le jeton sert sinon de sel pour les empreintes anti-spam |

Aucune de ces valeurs ne va dans le dépôt.

**Base de données** : un Postgres (Neon, Supabase ou autre). Pour Neon : créer un projet, copier la chaîne de connexion (`postgresql://…?sslmode=require`), la coller dans `DATABASE_URL`. La migration `0001_reviews.sql` s'applique toute seule au build (`npm run build` lance `db:migrate`), elle crée la table `reviews` et rien d'autre.

**Jeton d'administration** : `openssl rand -hex 16` donne 32 caractères. À saisir dans Vercel uniquement.

## 3. Deux projets Vercel sont liés au dépôt

Deux projets déploient à chaque poussée : `ambulancetamuda` (celui dont dépend le domaine `ambulancetamuda.vercel.app`) et `ambulance`. Recommandation : confirmer lequel porte le domaine, et désactiver le déploiement automatique sur l'autre pour éviter deux builds et deux URL de préversion à la même adresse.

## 4. Promouvoir (au choix)

**Option A — dépôt Vercel**, la plus rapide et la plus réversible :
tableau de bord Vercel → projet → Deployments → déploiement du commit `f2d2b5b` (branche `seo-international-404-301`) → *Promote to Production*.

**Option B — fusion dans `main`** :
```bash
git checkout main
git merge --ff-only seo-international-404-301
git push origin main
```
Jamais de force push sur `main`. La fusion déclenche un nouveau build de production.

Dans les deux cas : définir les variables de l'étape 2 **avant**, et ne modifier ni DNS ni domaine sans accord.

## 5. Contrôles déjà faits

- `npm run build` passe ; les 47 URL du sitemap répondent 200 ; titres uniques ; un h1 par page ; JSON-LD analysable sur toutes les pages ; redirections et 404 vérifiées ; suite de tests inchangée (8 échecs préexistants, hors périmètre) ; lint propre.
- Mesures locales du build de production : LCP mobile 2,2 s, transfert 3,29 Mo.

Ce qui ne peut pas être vérifié d'ici : la Preview elle-même (protégée par SSO), et les en-têtes `vercel.json` (CSP, X-Content-Type-Options, Referrer-Policy) qui ne s'appliquent que sur Vercel — trois contrôles du script ci-dessous échouent donc sur un serveur local, c'est attendu.

## 6. Contrôles après promotion

```bash
node scripts/check-live.mjs https://tamudainjad.com
npm run check:redirects
```

Le premier script vérifie statuts, hreflang, canonicals, JSON-LD, sitemap, robots, redirections, 404 et en-têtes sur le domaine canonique ; code retour 1 au premier échec. Lancé sur `https://ambulancetamuda.vercel.app`, il détecte l'hôte hérité et rejoue la batterie de redirections. Le second contrôle les 301 de l'ancien host vers `https://tamudainjad.com` (62 URL, Location exacte, cible 200, query, URL héritées, www, 404, absence de boucle) — voir `docs/redirection-ancien-domaine.md`.

Puis, à la main :
1. Search Console : soumettre `sitemap.xml`, suivre « Pages » pendant quelques jours.
2. Rich Results Test sur `/` et sur une page service.
3. PageSpeed Insights mobile sur `/` et `/services/transport-sanitaire`.
4. Sur `/avis` : envoyer un avis, vérifier qu'il n'apparaît pas, le modérer dans `/admin/avis`, vérifier qu'il apparaît, puis le supprimer.

## 7. Retour arrière

- Vercel : Deployments → déploiement précédent → *Promote to Production* (immédiat, aucun redéploiement).
- Git : `git revert` du commit de fusion ; la migration est purement additive (création de table), aucune donnée n'est perdue.

## 8. Décisions qui restent à prendre avant de promouvoir

- **Martil, M'diq, Fnideq** : leurs pages existent et restent prudentes (« la demande est étudiée »), mais la couverture réelle n'a jamais été confirmée. À valider ou à retirer avant la mise en production.
- **Libellés « transport médicalisé » et « accompagnement médical »** : à confirmer tels quels.
- Les articles 7, 11 et 12 du calendrier ne sont pas écrits : ce n'est pas bloquant pour la mise en production.
