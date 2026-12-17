# Lancement officiel — domaine, hébergement et Google

Plan d'action pour TAMUDA INJAD (ambulance et transport sanitaire, Tétouan). Rédigé le 17 décembre 2026, pour le site actuellement en ligne sur https://ambulancetamuda.vercel.app.

---

## 1. Architecture recommandée : rester sur Vercel + un domaine .ma

**La recommandation : garder Vercel comme hébergeur et acheter un nom de domaine `.ma` chez un registrar accrédité ANRT, avec le `.com` en complément défensif.**

Pourquoi Vercel pour ce site précisément :

- Le site est déjà construit pour Vercel (rendu serveur TanStack Start, preset Nitro, `vercel.json` avec redirections et en-têtes déjà réglés). Changer d'hébergeur demanderait de réécrire la configuration pour aucun gain.
- Le CDN de Vercel sert le site depuis un point proche du Maroc (Europe, puis Casablanca/Paris), ce qui compte pour un service d'urgence local : la page d'accueil est à 3,6 Mo et 2,2 s en 4G lente, avec le certificat HTTPS et le renouvellement automatiques.
- Les déploiements sont atomiques et réversibles en un clic ; chaque poussée produit une Preview protégée par SSO, utile pour valider un changement sans toucher la production.
- Les variables d'environnement, les redirections 301 et les en-têtes de sécurité sont déjà dans la configuration du projet.

Comparaison rapide :

| Option | Pertinence pour TAMUDA INJAD | Verdict |
| --- | --- | --- |
| **Vercel (actuel)** | Site déjà compatible, HTTPS automatique, previews, redéploiement immédiat | **Recommandé** |
| Firebase Hosting / Google Cloud | Ne sert pas un rendu serveur TanStack sans réécriture ; complexité opérationnelle inutile ici | Non |
| Hébergement mutualisé marocain (OVH, Hostoweb…) | Nécessite un serveur Node (pas seulement des fichiers statiques) ; SSL et mises à jour à gérer ; pas de previews | Non |
| Cloudflare Pages | Compatible avec un adaptateur Nuxt/Nitro, mais impose une migration de configuration | Non, aucun bénéfice ici |

**Point de coût à connaître** : le plan Hobby de Vercel est prévu pour les projets personnels non commerciaux. Pour un usage professionnel (ce site est celui d'une entreprise), le plan Pro à 20 $/mois est la version conforme. Le domaine coûte, lui, environ 120 à 150 DH/an en `.ma` et 10 à 15 €/an en `.com`.

---

## 2. Nom de domaine : quoi choisir, où l'acheter, comment le configurer

### 2.1 Quels noms viser

L'idéal réunit trois conditions : il se retient au téléphone, il correspond au nom affiché sur la fiche Google (TAMUDA INJAD), et il reste lisible en français comme en arabe.

| Priorité | Nom | Pourquoi |
| --- | --- | --- |
| **1er choix** | `tamudainjad.ma` | Le nom exact de l'entreprise, sans tiret, court, cohérent avec l'adresse e-mail existante `tamuda.injad@gmail.com` |
| 2e choix | `ambulancetamuda.ma` | Reprend le mot-clé « ambulance » et le nom du site actuel |
| 3e choix | `ambulance-tetouan.ma` | Mot-clé + ville ; moins « marque », mais très parlant |
| Défensif | `tamudainjad.com`, `ambulancetamuda.com` | À prendre aussi : les gens tapent `.com` par habitude ; ils redirigent vers le `.ma` |
| Défensif | `tamuda-injad.ma`, `transport-sanitaire-tetouan.ma` | Si le budget suit, à rediriger vers le principal pour éviter qu'un concurrent les prenne |

À éviter : les noms avec beaucoup de tirets, les abréviations personnelles, ou un mot-clé générique seul (`ambulance.ma` est déjà pris).

**Recommandation finale** : `tamudainjad.ma` comme domaine principal, `tamudainjad.com` en défensif qui redirige (301) vers le `.ma`, et si disponibles `ambulancetamuda.ma`/`ambulancetamuda.com` en redirection également.

### 2.2 Où l'acheter

**Pour le `.ma`** : chez un **registrar accrédité par l'ANRT** (Agence nationale de régulation des télécommunications, qui gère le registre `.ma`). Exemples : Clouder.ma (à partir de 119 DH/an HT), Genious.net, Hostino.ma, Vala.ma. Le prix tourne autour de 120 à 150 DH/an HT.

Ce qu'il faut fournir (contrôlé par l'ANRT) :

- **Pour une société** : le **registre de commerce (RC)** — et les informations d'identification de l'entreprise. Tout dossier est examiné par l'ANRT avant activation (souvent 24 h à quelques jours).
- **Pour un particulier** : CIN ou passeport.
- Le fichier est envoyé depuis l'espace client du registrar (pas par e-mail).

**Pour le `.com`** : n'importe quel bureau international — Cloudflare Registrar (prix coûtant), Namecheap, OVH. Enregistrement immédiat, aucun justificatif.

### 2.3 Configuration DNS et HTTPS

Deux choix possibles chez le registrar :

**Option A (recommandée) — mettre les serveurs de noms de Vercel.** Chez le registrar, remplacer les DNS par :

- `ns1.vercel-dns.com`
- `ns2.vercel-dns.com`

Vercel gère alors tout (A, CNAME, TXT, renouvellement du certificat). Les modifications futures se font depuis Vercel.

**Option B — garder les DNS du registrar et saisir les enregistrements à la main :**

| Type | Nom | Valeur |
| --- | --- | --- |
| A | `@` (racine) | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |
| TXT | `_vercel` | la valeur affichée par Vercel au moment de l'ajout (uniquement si Vercel la demande) |

Important : Vercel affiche dans son tableau de bord l'IP **exacte** à utiliser pour le projet (elle est généralement `76.76.21.21`, parfois une IP dédiée `216.150.1.1` sur les nouveaux projets). **Recopiez toujours la valeur affichée dans Vercel → Settings → Domains**, ne vous fiez pas à ce tableau seul. Supprimez aussi tout ancien enregistrement A/AAAA ou CNAME qui pointerait vers le parking du registrar.

**Sens de redirection façon recommandée** : `https://tamudainjad.ma` comme domaine principal (sans `www`). Vercel redirige automatiquement `www.tamudainjad.ma` vers la racine dès que les deux sont ajoutés dans Domains ; vérifiez que le www n'est pas aussi déclaré comme domaine principal. Le HTTPS est émis automatiquement par Vercel (Let's Encrypt) une fois le DNS propagé — ça peut prendre de quelques minutes à quelques heures.

---

## 3. Connecter le domaine au site (Vercel), pas à pas

1. **Avant tout** : vérifiez à quel projet Vercel le site appartient. Deux projets sont liés au dépôt : `ambulancetamuda` (celui qui porte le domaine actuel `ambulancetamuda.vercel.app`) et `ambulance`, les deux déploient à chaque poussée. Travaillez sur `ambulancetamuda` et **débranchez Git du second** (Settings → Git → Disconnect) pour éviter deux builds et deux URL.
2. Dans Vercel → projet `ambulancetamuda` → **Settings → Domains** → *Add* : saisir `tamudainjad.ma`, puis ajouter `www.tamudainjad.ma`. Vercel indique alors la valeur DNS exacte à créer.
3. Chez le registrar : configurer les DNS (option A ou B de la section 2.3). Attendre la propagation (le tableau de bord Vercel passe le domaine en « Valid Configuration »).
4. Une fois le domaine validé : cliquer sur **« Set as primary »** pour `tamudainjad.ma` (le `www` en redirection vers ce domaine).
5. **Mettre à jour l'adresse du site dans le code, c'est une variable** : dans Vercel → Settings → Environment Variables (Production), ajouter `SITE_URL = https://tamudainjad.ma`, puis *Redeploy*.
   Le build régénère tout seul : sitemap, robots.txt, llms.txt, balises canonical, hreflang, JSON-LD et adresse des articles — c'est vérifié dans le code (un changement de `SITE_URL` suffit, sans éditer les fichiers).
6. **Vérifier en ligne** :

   ```bash
   node scripts/check-live.mjs https://tamudainjad.ma
   ```

   Le script contrôle 38 points (statuts, hreflang, canonicals, JSON-LD, sitemap, robots, redirections, 404, en-têtes). Il doit afficher 38/38.
7. **Redirection de l'ancienne adresse** : dans Vercel, l'ancien `ambulancetamuda.vercel.app` reste accessible. Ajoutez-le dans Domains et marquez-le en redirection vers `tamudainjad.ma` si l'interface le propose (sinon laissez : il ne sera pas indexé une fois le nouveau domaine vérifié dans Search Console).
8. Mettre à jour l'adresse du site partout où elle apparaît : fiche Google Business Profile, e-mail aux clients, signature, réseaux sociaux.

---

## 4. Lancer le site sur Google

### 4.1 Fiche Google Business Profile (le levier n° 1 pour Tétouan)

La fiche locale est ce qui fait apparaître l'entreprise dans Maps et le bloc « local » de Google. C'est le plus rentable de tout ce plan pour une ambulance locale.

1. Aller sur **https://business.google.com** avec le compte Google de l'entreprise (ou créer un compte Google dédié, que plusieurs personnes de l'entreprise peuvent gérer).
2. *Ajouter un établissement*. Saisir **le nom exact** : `TAMUDA INJAD` — ni mots-clés ajoutés, ni majuscules décoratives : le règlement Google interdit de surcharger le nom.
3. **Catégorie principale** : « Service d'ambulance » (Ambulance service). Catégories secondaires possibles si Google les propose : « Service de transport sanitaire », « Service de transport ». N'ajoutez que ce qui décrit réellement l'activité.
4. **Adresse** : Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan. Laisser Google placer le repère sur la carte, et corriger si le point est décalé.
5. **Zone desservie** : n'indiquez que les villes où l'entreprise intervient vraiment. Aujourd'hui seule Tétouan est confirmée — n'ajoutez M'diq, Martil ou Fnideq que si l'entreprise le confirme (c'est aussi la question restée en attente sur le site).
6. **Téléphone** : +212 667 082 907 (numéro principal), les deux autres en secondaires si la fiche les accepte.
7. **Site web** : `https://tamudainjad.ma`.
8. **Horaires** : 24 h/24, 7 j/7 (cocher « Ouvert 24 h »).
9. **Vérification** : Google propose au moment de la création un enregistrement vidéo (montrer l'enseigne ou le véhicule, l'adresse, l'intérieur) — c'est devenu le mode principal. Le dossier est examiné sous quelques jours. Ne créez pas une fiche sans la vérifier : une fiche non vérifiée n'apparaît pas.
10. **Après vérification** : ajouter le logo, une photo de couverture, des photos de l'extérieur, des véhicules, de l'équipe (Vercel n'a rien à voir ici : ce sont vos vraies photos) ; rédiger la description (750 caractères max) sans promesse chiffrée ; répondre aux questions dans « Questions et réponses » ; publier un post toutes les deux semaines (articles du blog, actualités).
11. **Avis** : demandez à de vrais clients, après un trajet, de laisser un avis via le lien que la fiche Google affiche. N'achetez jamais d'avis ; répondez à tous, en français et en arabe. Le site a une section « Avis clients » qui lui est distincte — les avis Google restent sur la fiche.

### 4.2 Google Search Console

1. Aller sur **https://search.google.com/search-console**, se connecter avec le même compte Google.
2. *Ajouter une propriété* → type **Domaine**, saisir `tamudainjad.ma` (sans https, sans www). Google demande alors un enregistrement **TXT** à créer chez le registrar : copier la valeur exacte `google-site-verification=…` et l'ajouter chez le registrar (Type TXT, Nom `@`, Valeur collée telle quelle). Valider.
   *(Alternative : propriété « Préfixe d'URL » avec `https://tamudainjad.ma`, et balise meta HTML dans l'en-tête du site — dites-le-moi si vous préférez cette voie, je l'ajoute au code.)*
3. Une fois la propriété validée : **Sitemaps** → soumettre `sitemap.xml` (l'URL complète s'affiche ensuite comme reconnue). Le sitemap contient 47 URL avec alternates FR/AR.
4. **Inspection de l'URL** : coller une URL importante et cliquer « Demander une indexation » :
   - `https://tamudainjad.ma/`
   - `https://tamudainjad.ma/ar`
   - `https://tamudainjad.ma/services`
   - `https://tamudainjad.ma/services/transport-sanitaire`
   - `https://tamudainjad.ma/contact`
   - `https://tamudainjad.ma/avis`
   - les 9 articles du blog (au moins les 3 premiers)
   L'indexation prend de quelques heures à quelques jours.
5. **Vérifier l'indexation** : taper `site:tamudainjad.ma` dans Google ; suivre **Pages** dans Search Console (indexées / non indexées). Les pages exclues par choix (admin, API) sont normales.
6. Ajouter aussi **Bing Webmaster Tools** (https://www.bing.com/webmasters) : même sitemap, importé depuis Search Console en deux clics.

### 4.3 Google Analytics 4

1. https://analytics.google.com → *Créer une propriété* : nom `TAMUDA INJAD`, fuseau **GMT+1 (Casablanca)**, devise MAD.
2. Créer un **flux de données Web** avec l'URL `https://tamudainjad.ma`. Google fournit un **identifiant de mesure** de la forme `G-XXXXXXXXXX`.
3. Transmission vers le site : le script Google (`gtag.js`) doit être chargé dans l'en-tête de toutes les pages. Je peux l'ajouter au code (variable `GA_MEASUREMENT_ID` côté Vercel, ou configuration) dès que vous m'avez l'identifiant — c'est une modification petite et isolée.
4. **Consentement** : la loi marocaine 09-08 protège les données personnelles et un outil d'analyse qui dépose des cookies demande un consentement préalable. Si GA4 est ajouté, prévoir une bannière de consentement (accepter / refuser) avant le chargement du script, ou activer le Mode Consentement de Google. À vérifier auprès d'un conseil juridique ; la CNPD est l'autorité compétente.
5. Objectif à définir dans GA4 : les clics sur les numéros de téléphone (liens `tel:`) et les appels à l'action « Appeler » comme **événements clés** (conversions).

### 4.4 Vérifier que le site apparaît correctement

- `site:tamudainjad.ma` : les pages principales doivent sortir.
- Search Console → **Expérience de page / Core Web Vitals** : sur mobile, LCP 2,2 s mesuré au lancement ; les champs seront disponibles après quelques semaines de trafic.
- Search Console → **Performances** : suivre les requêtes (« ambulance tétouan », « سيارة إسعاف تطوان », « transport sanitaire tétouan »).
- Tester une page dans **https://search.google.com/test/rich-results** (LocalBusiness, FAQPage, Article, BreadcrumbList doivent être reconnus).

---

## 5. Checklist de lancement, jour par jour

### Jour 0 — Préparer
- [ ] Choisir le domaine définitif (`tamudainjad.ma` recommandé)
- [ ] Préparer le registre de commerce (RC) en PDF pour le dossier `.ma`
- [ ] Créer le compte Google de l'entreprise (ou décider qui gère : au moins deux personnes avec accès)
- [ ] Vérifier que le projet Vercel `ambulancetamuda` est le bon ; débrancher Git de `ambulance`

### Jour 1 — Domaine
- [ ] Enregistrer `tamudainjad.ma` chez un registrar accrédité ANRT (dossier + RC), et `tamudainjad.com` chez Cloudflare ou Namecheap
- [ ] Noter le délai ANRT (souvent 24 h à 3 jours)

### Jour 2 — DNS et Vercel
- [ ] Ajouter `tamudainjad.ma` et `www.tamudainjad.ma` dans Vercel → Settings → Domains
- [ ] Créer chez le registrar les enregistrements affichés (A `@` → IP Vercel, CNAME `www` → `cname.vercel-dns.com`) **ou** basculer les nameservers vers `ns1/ns2.vercel-dns.com`
- [ ] Attendre « Valid Configuration », puis mettre `tamudainjad.ma` en domaine principal
- [ ] Définir `SITE_URL = https://tamudainjad.ma` dans Vercel (Production) et redéployer
- [ ] Faire pointer `tamudainjad.com` en redirection 301 vers `tamudainjad.ma` (chez son registrar/Vercel)
- [ ] Vérifier HTTPS (cadenas), redirection www → racine
- [ ] `node scripts/check-live.mjs https://tamudainjad.ma` → 38/38
- [ ] Contrôler que `sitemap.xml` et `robots.txt` affichent bien le nouveau domaine

### Jour 3 — Google Search Console
- [ ] Créer la propriété **Domaine** `tamudainjad.ma`, ajouter le TXT de vérification chez le registrar
- [ ] Soumettre `https://tamudainjad.ma/sitemap.xml`
- [ ] Demander l'indexation des 8 URL prioritaires (section 4.2)
- [ ] Ajouter le site dans Bing Webmaster Tools

### Jour 4 — Google Business Profile
- [ ] Créer la fiche `TAMUDA INJAD`, catégorie « Service d'ambulance », adresse et téléphone exacts, site `tamudainjad.ma`, ouverture 24 h/24
- [ ] Lancer la vérification par vidéo (enseigne/véhicule, adresse, intérieur)
- [ ] Ajouter logo, photos réelles (véhicule, local), description sans promesse chiffrée

### Jour 5 — Suivi et contenu
- [ ] Répondre au contrôle de la fiche ; corriger si Google demande une précision
- [ ] Mettre `tamudainjad.ma` dans le champ « Site web » de la fiche
- [ ] Ajouter GA4 (si décidé) : identifiant `G-…`, script + bannière de consentement
- [ ] Publier les articles 7, 11 et 12 du calendrier (dès confirmation des villes)
- [ ] Demander les premiers avis Google aux clients récents

### Jour 7 — Premier bilan
- [ ] `site:tamudainjad.ma` dans Google : au moins la page d'accueil
- [ ] Search Console : pages indexées / erreurs d'exploration
- [ ] `node scripts/check-live.mjs https://tamudainjad.ma` de nouveau
- [ ] Remplir la première ligne réelle du tableau de suivi mensuel (`docs/strategie-contenu.md`, section 5)

### Jour 30 — Suivi
- [ ] Search Console → Performances : impressions, clics, requêtes ; pages les plus vues
- [ ] Fiche Google : appels, itinéraires, vues (statistiques de la fiche)
- [ ] Publier un post sur la fiche ; répondre aux nouveaux avis
- [ ] Décider des articles suivants du calendrier

---

## 6. Particularités marocaines

### 6.1 Domaines `.ma`

- Le `.ma` est administré par l'**ANRT** ; l'enregistrement passe par un **registrar accrédité**, avec justificatifs (RC pour une société, CIN/passeport pour un particulier). Délai variable : l'ANRT examine le dossier.
- Le tarif tourne autour de 120 à 150 DH/an HT, renouvellement annuel ; le transfert nécessite un code EPP.
- La charte de nommage interdit certains noms réservés ; en cas de refus, le registrar le signale.
- Un `.ma` inspire confiance aux internautes marocains et se tape vite au téléphone. Le `.com` reste utile en défensif pour les habitudes de saisie.
- Attention : un nom de domaine ne se « réserve » que par l'enregistrement ; vérifiez la disponibilité avant de communiquer.

### 6.2 SEO local marocain

- **Français ET arabe** : le site est déjà bilingue avec hreflang `fr-MA` / `ar-MA` — c'est un différenciateur, la plupart des concurrents locaux n'ont pas de version arabe. Les avis et les questions-réponses Google doivent être répondus dans les deux langues quand c'est pertinent.
- **NAP identique partout** : nom (TAMUDA INJAD), adresse (Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan), trois numéros. La fiche Google, le site, les annuaires et réseaux sociaux doivent afficher exactement la même adresse. Une différence d'étage ou de « Imm. » suffit à éparpiller l'information.
- **Numéros au format international** : +212 667 082 907 sur la fiche (les visiteurs viennent parfois de l'étranger ou depuis un mobile) — le site affiche déjà les deux formats.
- **Annuaires locaux** : `telecontact.ma` recense deux professionnels de l'ambulance à Tétouan ; une fiche gratuite y est utile. Vérifiez aussi les annuaires des associations professionnelles, le cas échéant. Restez cohérent sur le NAP.
- **Avis en français et en arabe**, jamais achetés : répondez en privé ou publiquement aux avis négatifs.
- **Contenu local réel** : les articles sur les trajets depuis Tétouan (le blog en a 9) et les pages services sont les bons signaux. N'ajoutez pas de pages villes non confirmées.

### 6.3 Google Maps à Tétouan

- Le **repère sur la carte** doit être précis : vérifiez le point et ajustez-le à la main si Google place la punaise en centres de quartier.
- **Catégorie principale** « Service d'ambulance » ; ajouter la sous-catégorie correspondante si Google la propose.
- **Photos réelles** : extérieur de l'immeuble sur l'avenue Hassan II, véhicules, logo — c'est le premier facteur de clic après la position.
- **Mots-clés locaux dans la description et les posts** : « ambulance à Tétouan », « transport sanitaire », « سيارة إسعاف بتطوان ». Sans empiler les mots-clés dans le nom de la fiche.
- **Répondre vite** : le bouton « Appeler » et l'itinéraire sont les conversions à suivre dans les statistiques de la fiche.
- **Zone desservie** : la renseigner en fonction des villes réellement couvertes — et confirmer la question ouverte sur Martil, M'diq et Fnideq.

### 6.4 Point juridique à vérifier

La loi marocaine **09-08** sur la protection des données personnelles encadre la collecte (messages du formulaire, avis clients, mesure d'audience). Le site ne collecte aujourd'hui aucune donnée sans action du visiteur (le formulaire de contact prépare un e-mail, la section avis n'est active qu'avec base de données). Si vous ajoutez GA4 ou ouvrez les avis en ligne, prévoyez de mettre à jour la politique de confidentialité et de vous renseigner sur les formalités auprès de la CNPD — ce n'est pas un avis juridique.

---

## 7. Ce que je peux faire dans le code dès que le domaine est choisi

- Définir `SITE_URL` (ou `site.config.json`) et redéployer : tout le référencement suit automatiquement (sitemap, robots, llms, canonicals, hreflang, JSON-LD) — testé en simulation cette semaine.
- Ajouter la balise meta de vérification Search Console si vous préférez cette méthode au TXT.
- Ajouter GA4 avec le consentement quand vous m'envoyez l'identifiant `G-…`.
- Ajouter les profils sociaux (`sameAs` dans le JSON-LD) dès que des pages officielles existent.
- Finir les articles 7, 11 et 12 et activer les avis clients (base Postgres + jeton de modération).
