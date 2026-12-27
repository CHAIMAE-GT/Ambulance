# Redirection 301 de l'ancien host `ambulancetamuda.vercel.app` vers `https://tamudainjad.com`

Préparé le 27 décembre 2026 (UTC) sur la branche `seo-301-ancien-domaine`, depuis `main` = `37a5b28`. **Rien n'est fusionné ni déployé en production sans validation explicite de hamza.**

## 1. But

Le site vit sur `https://tamudainjad.com` (canonical, sitemap, hreflang, JSON-LD). L'ancien host `https://ambulancetamuda.vercel.app` répond encore 200 sur toutes les pages : deux adresses vivantes pour le même contenu. Cette préparation fait répondre **301 vers le même chemin sur `https://tamudainjad.com`** à toutes les URL de l'ancien host, pour rendre possible ensuite le changement d'adresse dans Search Console.

Hors périmètre, inchangés : DNS et Namecheap, Search Console, propriétés GA4 (`G-M86Q1CV158`), variables Vercel, projet Vercel `ambulance`, site en production, canonical, sitemap, hreflang, anciens enregistrements DNS.

## 2. Mécanisme retenu : `redirects` dans `vercel.json` avec condition `has` de type `host`

Vercel documente [`has`](https://vercel.com/docs/project-configuration/vercel-json#redirects) avec les types `header`, `cookie`, `query` et `host` (valeur = chaîne exacte ou motif). La condition retenue pour chaque règle de l'ancien host :

```json
"has": [{ "type": "host", "value": "ambulancetamuda.vercel.app" }]
```

Pourquoi ce choix :

- **Une seule règle par host, lisible et réversible** dans le dépôt (pas de réglage de domaine ni de Middleware) ; les deux hosts (`ambulancetamuda.vercel.app` et `tamudainjad.com`) appartiennent au même projet Vercel `ambulancetamuda`, donc le `vercel.json` du dépôt s'applique aux deux.
- **Le host est comparé exactement** : `tamudainjad.com`, `www.tamudainjad.com`, les Preview (`ambulancetamuda-git-…vercel.app`, `ambulancetamuda-<hash>-…vercel.app`), le projet `ambulance` (`ambulance-one-amber.vercel.app`), les autres `.vercel.app` et `localhost` ne matchent pas.
- **La query string passe** sur la destination tant que celle-ci n'en porte pas (Vercel la reporte : `?utm_source=…` est conservé).
- **Aucun bouclage possible** : la destination est le host canonique, où aucune règle `host` ne matche.

### Ordre des règles

Les `redirects` sont évalués dans l'ordre du tableau, la première règle qui matche l'emporte. Les **18 règles de l'ancien host sont placées en tête**, avant toutes les règles génériques existantes (22 règles, inchangées). Sans cela, une règle générique comme `/temoignages` → `/avis` (destination relative) intercepterait l'ancien host et renverrait vers `ambulancetamuda.vercel.app/avis`, produisant un saut de plus.

Ordre du bloc host (règle n° → source → destination) :

| # | Source (ancien host) | Destination |
| --- | --- | --- |
| 1 | `/` | `https://tamudainjad.com/` |
| 2–5 | `/temoignages`, `/temoignages/`, `/Temoignages`, `/Temoignages/` | `https://tamudainjad.com/avis` |
| 6–9 | `/tarifs-devis`, `/tarifs-devis/`, `/Tarifs-Devis`, `/Tarifs-Devis/` | `https://tamudainjad.com/contact` |
| 10–15 | `/AR`, `/AR/`, `/Ar`, `/Ar/`, `/aR`, `/aR/` | `https://tamudainjad.com/ar` |
| 16 | `/favicon.ico` | `https://tamudainjad.com/favicon.svg` |
| 17 | `/(.*)/` | `https://tamudainjad.com/$1` (slash final retiré en un saut) |
| 18 | `/(.*)` | `https://tamudainjad.com/$1` (tout le reste : 62 URL et chemins inconnus) |

Les règles 19–40 sont les 22 règles existantes, inchangées, qui continuent de servir `tamudainjad.com` (`/services/` → `/services`, `/ar/:path*/` → `/ar/:path*`, `/blog/` → `/blog`, casse de `/AR` et `/Temoignages`, `/favicon.ico`, `/(.*)/` → `/$1`).

### Comportements attendus après déploiement

| Cas | Réponse |
| --- | --- |
| `https://ambulancetamuda.vercel.app/<chemin>` (62 URL du sitemap) | `301` → `https://tamudainjad.com/<chemin>` puis `200` (un seul saut) |
| `…/faq?utm_source=newsletter&utm_medium=email` | `301` → `https://tamudainjad.com/faq?utm_source=newsletter&utm_medium=email` |
| `…/faq/`, `…/blog/`, `…/ar/`, `…/services/<slug>/` | `301` → URL finale sans slash sur `tamudainjad.com` (un saut) |
| `/Temoignages`, `/temoignages` (+ slash) | `301` → `https://tamudainjad.com/avis` |
| `/Tarifs-Devis`, `/tarifs-devis` (+ slash) | `301` → `https://tamudainjad.com/contact` |
| `/AR`, `/Ar`, `/aR` (+ slash) | `301` → `https://tamudainjad.com/ar` |
| `/favicon.ico` | `301` → `https://tamudainjad.com/favicon.svg` |
| Chemin inconnu (`/page-qui-nexiste-pas`) | `301` → même chemin sur `tamudainjad.com`, qui répond `404` (404 inchangé) |
| `http://ambulancetamuda.vercel.app/…` | Vercel normalise d'abord en `308` vers `https://ambulancetamuda.vercel.app/…`, puis notre `301` vers `tamudainjad.com` — 2 sauts dont un de normalisation plateforme, pas de boucle |
| `tamudainjad.com` | inchangé (200 sur les 62 URL, mêmes redirections historiques) |
| `www.tamudainjad.com` | inchangé : 301 → apex (réglage de domaine Vercel) |
| URL de Preview (`ambulancetamuda-git-…`, `ambulancetamuda-<hash>-…`), autre `.vercel.app`, `localhost` | inchangées : la condition `host` ne matche pas |
| `/api/*` sur l'ancien host | `301` vers le même chemin sur `tamudainjad.com` (l'ancien host ne sert plus le site ; les formulaires sont sur le domaine canonique) |

Note : la normalisation `http` → `https` de Vercel s'applique avant les `redirects` et ne peut pas être supprimée ; elle n'est pas une chaîne gênante puisque tous les liens et Search Console utilisent `https`.

## 3. Vérification locale

- `node --test scripts/redirects.test.mjs` : le test simule l'évaluation Vercel (première règle qui matche, `has` host, substitution `$1`/`:param`, report de la query) et vérifie :
  - les 62 URL du sitemap sur l'ancien host → `301` vers `https://tamudainjad.com<chemin>` et cible non redirigée (200) ;
  - le slash final → un saut vers l'URL sans slash ;
  - les URL héritées (`/Temoignages`, `/tarifs-devis`, `/AR`, `/Ar`, `/aR`, `/favicon.ico`, avec et sans slash) → cible finale directe ;
  - la query string conservée ; aucun chemin inconnu perdu ;
  - l'ordre : aucune règle générique avant une règle `host` ;
  - l'isolement : `tamudainjad.com`, `www`, Previews, autre projet `.vercel.app`, `localhost` ne matchent pas les règles de l'ancien host ;
  - les redirections historiques restent actives sur le domaine canonique.
- `vercel dev` **ne convient pas** : la documentation Vercel indique que `has` ne s'applique pas en local avec `vercel dev` (uniquement déployé). Une Preview ne déclenche pas non plus la règle (host différent) : elle sert à vérifier que rien n'a cassé sur le reste du site.

## 4. Batterie de vérifications après déploiement en production

À lancer **après** fusion et déploiement en production validés par hamza, depuis le dépôt :

```bash
node scripts/check-redirects-domaine.mjs
# ou : npm run check:redirects
```

Le script (sans dépendance, code retour 1 au premier échec) contrôle :

1. `sitemap.xml` du domaine canonique exploitable (62 URL) ;
2. **62/62 URL de l'ancien host** répondent `301` avec `Location` exactement `https://tamudainjad.com<même chemin>` ;
3. la **cible répond 200** sur le domaine canonique (donc un seul saut, pas de boucle) ;
4. **query string préservée** (`?utm_source=…` sur `/faq`, `/`, un article, `/Temoignages`) ;
5. **slash final** (`/faq/`, `/blog/`, `/ar/`, `/services/transport-sanitaire/`, `/ar/blog/numeros-urgence-maroc/`) → un saut vers l'URL sans slash ;
6. **anciennes URL héritées** (15 variantes) → `301` vers leur cible finale (`/avis`, `/contact`, `/ar`, `/favicon.svg`) ;
7. **chemins inconnus** → `301` vers le même chemin, `404` inchangé ;
8. **`http` → `https`** : `308` Vercel puis `301` vers le domaine canonique, sans boucle ;
9. **62/62 URL du nouveau domaine en 200**, redirections historiques (`/AR`, `/blog/`, `/Temoignages`) et `404` (`/page-qui-nexiste-pas`, `/blog/article-inexistant`) inchangés ;
10. **www → apex** en `301` vers `https://tamudainjad.com/faq` ;
11. **page d'accueil de l'ancien host** (avec/sans slash, query conservée) : `301` direct vers `https://tamudainjad.com/`, un seul saut puis `200`, sans boucle ; même résultat avec un User-Agent Googlebot ;
12. **`/robots.txt` et `/sitemap.xml`** de l'ancien host → `301` vers le même chemin sur le domaine canonique ;
13. information sur `www.ambulancetamuda.vercel.app` : non joignable (certificat `*.vercel.app`), hors périmètre, ne fait pas échouer la batterie.

La batterie compte **27 contrôles** (27/27 le 27/12/2026 après le déploiement de `d541de2`).
L'échec de validation de l'outil Changement d'adresse Search Console du 27/12/2026 et la procédure
de nouvelle tentative sont documentés dans `docs/changement-adresse-gsc.md`.

Puis lancer le contrôle complet du site canonique :

```bash
node scripts/check-live.mjs https://tamudainjad.com
# attendu : 41/41 contrôles réussis (inchangé)
```

Et pour information, sur l'ancien host, `node scripts/check-live.mjs https://ambulancetamuda.vercel.app` détecte l'hôte hérité et rejoue la batterie ci-dessus au lieu des contrôles 200 (qui ne s'appliquent plus à cet hôte).

Contrôles manuels complémentaires :

- Preview de la branche : les pages canoniques répondent 200 (la règle `host` ne s'y applique pas), aucune règle ne fuit ; l'accès Preview reste protégé par SSO.
- Search Console, après le déploiement : inspection d'URL sur `https://ambulancetamuda.vercel.app/faq` (doit indiquer une redirection 301 vers `https://tamudainjad.com/faq`) ; onglet « Changement d'adresse » disponible une fois les 301 en place ; l'ancienne propriété reste en place plusieurs semaines.
- GA4 : vérifier que `https://tamudainjad.com` continue de recevoir (inchangé, `VITE_GA_MEASUREMENT_ID` non modifiée) ; l'ancien host ne charge plus la page, donc plus de session GA4 sur `ambulancetamuda.vercel.app`.

## 5. Impact attendu sur Search Console

- Les deux URL vivantes du même contenu sont ramenées à une seule (`tamudainjad.com`) : Google consolide les signaux sur le domaine canonique.
- Les 301 étant en place, l'outil **Changement d'adresse** de Search Console (ancienne propriété `https://ambulancetamuda.vercel.app/` → nouvelle propriété `tamudainjad.com`) devient possible ; il se déclenche après validation de hamza, avec l'ancienne propriété conservée plusieurs semaines.
- Les URL héritées (`/Temoignages`, `/tarifs-devis`, `/AR`, …) ne créent plus de chaîne : un seul 301 vers la page finale du nouveau domaine.
- Le sitemap, les canonicals et les hreflang ne changent pas (déjà sur `tamudainjad.com`).

## 6. Retour arrière

- Vercel : *Deployments* → déploiement précédent → *Promote to Production* (immédiat).
- Git : `git revert` du commit de fusion de `seo-301-ancien-domaine` ; le changement est limité à `vercel.json`, deux scripts et la documentation, sans migration ni donnée.
- L'ancien host redevient alors 200 comme avant (les règles `host` disparaissent avec le `vercel.json`).

## 7. Fichiers touchés

- `vercel.json` — 18 règles `redirects` avec `has` host en tête (22 règles existantes inchangées).
- `scripts/redirects.test.mjs` — tests du matcher et des 62 URL / URL héritées / isolation des hosts.
- `scripts/check-redirects-domaine.mjs` — batterie post-déploiement (`npm run check:redirects`).
- `scripts/check-live.mjs` — mode hôte hérité (délègue à la batterie), usage sur `https://tamudainjad.com`.
- `package.json` — script `check:redirects`.
- `docs/redirection-ancien-domaine.md` (ce document), `docs/guide-migration-domaine.md` § 7, `docs/mise-en-production.md` § 6, `README.md`.
