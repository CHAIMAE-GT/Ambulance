# Changement d'adresse Search Console — `ambulancetamuda.vercel.app` → `tamudainjad.com`

Contexte de l'échec de validation du 27 décembre 2026 et procédure de nouvelle tentative.
Les redirections 301 elles-mêmes sont conformes : aucun changement de `vercel.json` n'est nécessaire
(voir § 3 et `npm run check:redirects`, 27/27 le 27/12/2026).

## 1. État des deux propriétés (lecture seule, compte `shaimaeelmamouni@gmail.com`)

| Propriété | Type | Rôle du compte | Méthode de vérification | Statut |
| --- | --- | --- | --- | --- |
| `https://ambulancetamuda.vercel.app/` | Préfixe d'URL (hôte seul, sans chemin) | Propriétaire (`Owner`) | Balise HTML `google-site-verification` (`VITE_GOOGLE_SITE_VERIFICATION`, value présente dans le `<head>` SSR) | Successfully verified |
| `sc-domain:tamudainjad.com` | Domaine | Propriétaire (`Owner`) | Fournisseur DNS : TXT `google-site-verification=…` sur `tamudainjad.com` (zone cPanel Namecheap) | Successfully verified |

Un seul utilisateur sur les deux propriétés (le même compte Google). La balise HTML de l'ancien
jeton (`uhOMTN_F-…`) est toujours rendue sur le domaine canonique : Search Console la suit à travers
la redirection. Le TXT DNS (`sUoWQPIH…`) est présent dans la zone.

## 2. Ce que l'outil Changement d'adresse vérifie avant d'envoyer la demande

Pré-vérifications affichées par l'outil (noms des contrôles dans l'interface) :

- **301-redirect from homepage** *(obligatoire)* — le validateur de l'outil teste la page d'accueil de
  l'ancien site et attend un `301` vers la page d'accueil du nouveau site. Dans les messages d'erreur
  publics de Google, l'URL citée est `http://<ancien-domaine>/` (l'outil déplace « tous les
  protocoles » de la propriété source).
- **Verification for both sites** *(obligatoire)* — le compte doit être propriétaire vérifié des deux
  propriétés.
- **301-redirects from sample pages** *(recommandé)* — quelques pages exemples (souvent des URL
  indexées de l'ancien domaine).

## 3. Comportement réel des redirections (vérifié le 27/12/2026 à 21:30–21:45 UTC)

| Requête | Chaîne | Destination finale |
| --- | --- | --- |
| `https://ambulancetamuda.vercel.app/` | `301` | `https://tamudainjad.com/` → `200` |
| `https://ambulancetamuda.vercel.app` (sans slash) | `301` | `https://tamudainjad.com/` → `200` |
| `https://ambulancetamuda.vercel.app/?utm_source=…&utm_medium=…` | `301` | `https://tamudainjad.com/?utm_source=…&utm_medium=…` → `200` |
| `http://ambulancetamuda.vercel.app/` | `308` (Vercel http→https) → `301` | `https://tamudainjad.com/` → `200` |
| `https://ambulancetamuda.vercel.app/faq` (et `/faq/`) | `301` | `https://tamudainjad.com/faq` → `200` |
| `/Temoignages`, `/temoignages/` | `301` | `https://tamudainjad.com/avis` → `200` |
| `/Tarifs-Devis` | `301` | `https://tamudainjad.com/contact` → `200` |
| `/AR/` | `301` | `https://tamudainjad.com/ar` → `200` |
| `/robots.txt`, `/sitemap.xml` | `301` | même chemin sur `tamudainjad.com` → `200` |
| `/page-qui-nexiste-pas` | `301` | même chemin sur `tamudainjad.com` → `404` |
| `https://www.ambulancetamuda.vercel.app/` | erreur TLS | certificat `*.vercel.app` : ne couvre pas un sous-domaine à deux niveaux |
| `ambulance-one-amber.vercel.app` (autre projet) | `200` | inchangé |

- Même résultat avec un User-Agent Googlebot (`Googlebot/2.1`) : `301` direct, un seul saut.
- Test en direct de l'inspection d'URL Search Console sur `https://ambulancetamuda.vercel.app/`
  (27/12/2026 21:33 UTC) : `Page fetch: Successful`, `Crawl allowed: Yes`, `User-declared canonical:
  https://tamudainjad.com/` — Googlebot suit donc bien le 301 et lit la page du domaine canonique.
- Aucune boucle, aucun saut intermédiaire, aucune règle générique ne capture l'ancien host
  (18 règles `has: host` placées avant les 22 règles historiques).
- **Limites de la plateforme Vercel, non modifiables dans le dépôt :**
  - `http://…` répond toujours `308` (normalisation http→https de Vercel) avant notre `301` ;
    `vercel.json` ne peut pas passer devant.
  - `www.ambulancetamuda.vercel.app` ne peut pas recevoir de certificat (sous-domaine à deux niveaux
    sous `*.vercel.app` ; Vercel refuse l'ajout de sous-domaines multi-niveaux `*.vercel.app`) et
    n'est donc pas joignable en HTTPS. `http://www.…` renvoie `308` vers cette URL HTTPS en échec TLS.

## 4. Échec du 27/12/2026 : ce que Google a signalé et interprétation

Erreurs obligatoires signalées par l'outil Changement d'adresse :

1. **301-redirect from homepage** — le validateur de l'outil n'a pas confirmé la redirection de la
   page d'accueil de l'ancien site, alors que tous les contrôles ci-dessus sont conformes, y compris
   le fetch Googlebot de l'inspection d'URL.
2. **Verification for both sites** — alors que les deux propriétés sont bien `Propriétaire vérifié`.
   L'ancienne propriété n'a qu'une méthode de vérification : la **balise HTML**, qui dépend du fetch
   de l'ancienne URL ; si le validateur n'aboutit pas à récupérer l'ancien site (même remontée que
   l'erreur 1), ce contrôle échoue lui aussi.

Comparaison avec les cas publics documentés (community Search Central, sept.–nov. 2026) : des sites
dont les `301` sont conformes (Shopify, Vercel, Cloudflare) reçoivent aussi
« 301-redirect from homepage — Couldn't fetch the page http://… » de façon intermittente ; les
Product Experts concluent à un dysfonctionnement du validateur Google lui-même et recommandent de
réessayer 24–48 h plus tard sans modifier les redirections. La chaîne `http://` en deux sauts
(`308` plateforme puis `301`) et la variante `www` sans certificat sont les points les plus
susceptibles de gêner le validateur ; ni l'un ni l'autre n'est corrigeable côté code/Vercel.

Les résultats des pré-vérifications ne sont pas conservés par l'outil : après l'échec, la page
Changement d'adresse réaffiche le formulaire initial (« Select new site » + « VALIDATE & UPDATE »
désactivé). Ne pas relancer la validation sans accord de hamza.

## 5. Procédure manuelle (à faire dans le compte Google, pas dans le sandbox)

1. **Ne rien changer** aux 301, à l'ancienne propriété ni au DNS. Ne pas utiliser « Cancel Move ».
2. Vérifier `npm run check:redirects` (attendu : 27/27) et, si besoin, réinspector
   `https://ambulancetamuda.vercel.app/` (Test live URL doit afficher `Page fetch: Successful` et
   canonical `https://tamudainjad.com/`).
3. Attendre au moins 24–48 h après le déploiement des 301 (27/12 16:16 UTC) et réessayer :
   ancienne propriété `https://ambulancetamuda.vercel.app/` → Paramètres → Changement d'adresse →
   choisir `tamudainjad.com` → « Valider et mettre à jour » (clic de hamza uniquement).
4. En cas d'échec identique, réessayer à nouveau plus tard (le validateur est intermittent) ;
   ne pas enchaîner les tentatives en boucle et ne pas modifier le site pour « aider » le validateur.
5. Optionnel, sans effet sur les redirections : ajouter la propriété Préfixe d'URL
   `https://tamudainjad.com/` (vérifiable par la même balise HTML déjà servie) pour disposer d'un
   couple préfixe d'URL → préfixe d'URL, et vérifier que le TXT DNS reste présent.
6. Garder l'ancienne propriété et les 301 au moins 180 jours après la migration.

## 6. Ce que change ce dépôt

- `scripts/check-redirects-domaine.mjs` : contrôles ajoutés pour l'outil Changement d'adresse —
  page d'accueil avec/sans slash, query conservée, un seul saut et absence de boucle, User-Agent
  Googlebot, `/robots.txt` et `/sitemap.xml`, détection de boucle dans le suivi de chaîne,
  information sur `www.ambulancetamuda.vercel.app` (hors périmètre, TLS).
- `scripts/redirects.test.mjs` : tests de non-régression sur la règle d'accueil (première règle
  host, `301` exact vers `https://tamudainjad.com/`), la query d'accueil, les fichiers techniques
  et l'absence de capture de la variante `www` de l'ancien host.
- `vercel.json` : **inchangé** (toutes les 301 existantes préservées).
