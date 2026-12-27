# Guide de migration vers le domaine personnalisé `tamudainjad.com`

Date de préparation : 19 décembre 2026 (UTC). **Aucune exécution effectuée** : aucun achat, aucun changement DNS, aucun changement Vercel, aucun déploiement. Ce guide est la phase 10 de la mission globale : il s'exécute en dernier, après validation des phases précédentes et achat du domaine par le directeur.

Référence : site actuel `https://ambulancetamuda.vercel.app` (Vercel Hobby, projet `ambulancetamuda`), `main` = `157416f` (contenu applicatif `8429068` ; 61 URL, 16 articles FR/AR). Audit de clôture pré-domaine du 19/12/2026 : production 61/61 en 200, `check-live` 41/41, hreflang réciproques sans anomalie — voir `docs/plan-finalisation-lancement.md` §8. Documents liés : `docs/lancement-domaine-google.md` (contexte achat/DNS), `docs/plan-finalisation-lancement.md`, `docs/tableau-suivi-seo.md`.

---

## 1. Achat du domaine par le directeur

- Domaine cible : **`tamudainjad.com`** (aussi `www.tamudainjad.com` à faire pointer vers la racine).
- Achat et paiement : **le directeur uniquement** (hors périmètre de l'agent). Registrar au choix (Cloudflare Registrar, Namecheap, OVH…), avec un compte au nom de l'entreprise.
- Conserver les identifiants / accès au panneau DNS pour le directeur ou une personne autorisée.
- Optionnel défensif : réserver aussi `.ma` s'il est disponible plus tard (déjà évoqué dans `docs/lancement-domaine-google.md`) ; la cible retenue par la mission est `.com`.
- Ne pas annuler ni supprimer le domaine Vercel `ambulancetamuda.vercel.app` après migration : il reste une porte d'entrée secondaire (redirigée).

## 2. Accès DNS

- Accès au registrar (tableau de bord DNS) utilisable par le directeur.
- Si les serveurs de noms de Vercel sont choisis (recommandé) : remplacer les NS par `ns1.vercel-dns.com` et `ns2.vercel-dns.com`.
- Sinon, garder les DNS du registrar : créer les enregistrements affichés par Vercel (A racine et CNAME www ; valeur exacte lue dans Vercel → Settings → Domains). Supprimer les anciens A/AAAA/CNAME de parking.

## 3. Ajout du domaine dans Vercel

1. Vercel → projet `ambulancetamuda` → **Settings → Domains** → Add : `tamudainjad.com` puis `www.tamudainjad.com`.
2. Vercel affiche les valeurs DNS exactes : les recopier telles quelles (ne pas se fier à une IP recopiée d'un tutoriel).
3. Après propagation, marquer `tamudainjad.com` comme domaine principal (« Set as primary ») ; `www` redirige vers la racine.
4. Vérifier qu'un seul projet Vercel déploie ce domaine (débrancher l'autre projet lié au dépôt, voir `docs/lancement-domaine-google.md`).

## 4. Configuration DNS

- Option A (recommandée) : NS Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) — Vercel gère tout.
- Option B (DNS gérés chez le registrar) : A racine → valeur affichée par Vercel (ex. `76.76.21.21`, mais toujours lire Vercel) ; CNAME `www` → `cname.vercel-dns.com` ; TXT `_vercel` si Vercel le demande.
- Propagation attendue : minutes à quelques heures.

## 5. Vérification HTTPS

- Vercel émet automatiquement le certificat Let's Encrypt ; attendre que le domaine passe en « Valid Configuration ».
- Vérifier `https://tamudainjad.com/` et `https://www.tamudainjad.com/` (redirection vers la racine), cert valide, HSTS/headers hérités de `vercel.json`.

## 6. Choix du domaine canonique

- Domaine principal : **`https://tamudainjad.com`** (sans www), HTTPS, sans trailing slash (sauf racine).
- `www.tamudainjad.com` → redirection 301 vers `https://tamudainjad.com`.
- L'ancien `ambulancetamuda.vercel.app` : ne pas supprimer ; toutes ses URLs redirigent en **301** vers l'URL correspondante sur `tamudainjad.com` (voir § 7).

## 7. Redirection 301 de toutes les anciennes URLs Vercel

Deux niveaux, à mettre en place sans supprimer l'ancien domaine :

1. **`SITE_URL` dans Vercel** (Production) : définir `SITE_URL=https://tamudainjad.com` puis redéployer. Le code (`src/lib/site.ts`) recalcule canonicals, hreflang, JSON-LD, sitemap, robots, llms — vérifié dans le code et les tests.
2. **Redirection de l'ancien hôte** : préparée dans `vercel.json` (branche `seo-301-ancien-domaine`, non déployée sans accord) — 18 règles `redirects` avec condition `has` de type `host` (`ambulancetamuda.vercel.app`) placées avant les règles génériques : `/` et catch-all vers `https://tamudainjad.com<même chemin>` en 301, slash final → URL sans slash en un saut, anciennes URL héritées (`/Temoignages`, `/tarifs-devis`, `/AR`, `/Ar`, `/aR`, `/favicon.ico`) → cible finale directe, query string conservée. Les hosts `tamudainjad.com`, `www`, Previews et autres `.vercel.app` ne matchent pas. Détail, tests et batterie post-déploiement : `docs/redirection-ancien-domaine.md`. Vérifier après déploiement que chaque ancienne URL redirige en un seul saut 301 vers la correspondance exacte du tableau § 16, et que `/blog/`, `/ar/`, slashes et casse conservent leurs règles existantes.
3. Mettre à jour (ou créer) les règles équivalentes sur le nouveau domaine pour les redirections historiques (`/Temoignages` → `/avis`, `/Tarifs-Devis` → `/contact`, etc. déjà dans `vercel.json`).
4. Ne jamais supprimer le domaine Vercel ni ses redirections.

## 8. Mise à jour des canonicals

- `SITE_URL=https://tamudainjad.com` → `pageMeta()` construit les canonicals à partir de `siteUrl` (`src/lib/site.ts`).
- Vérifier après déploiement : chaque page a `<link rel="canonical" href="https://tamudainjad.com/…">` auto-référente, sur les 61 URLs.

## 9. Mise à jour des hreflang

- Générés par `pageMeta()` depuis `seo-pages.json` et `siteUrl` : `fr-MA`, `ar-MA`, `x-default` pointent automatiquement vers `https://tamudainjad.com/...`.
- Après déploiement : contrôler la réciprocité sur les 27 paires.

## 10. Mise à jour du sitemap

- `npm run build` déclenche `scripts/sync-seo-files.mjs` (`prebuild`/postbuild) : `public/sitemap.xml`, `robots.txt` et `llms.txt` utilisent `SITE_URL` ; le sitemap contient les 61 URL et 162 alternates avec le nouveau domaine.
- Vérifier `https://tamudainjad.com/sitemap.xml`, `robots.txt` (`Sitemap: https://tamudainjad.com/sitemap.xml`), `llms.txt` (`Site: https://tamudainjad.com`).
- Soumettre le sitemap dans la nouvelle propriété Search Console (voir § 14).

## 11. Mise à jour des données structurées

- JSON-LD `LocalBusiness`/`EmergencyService`, `WebPage`, `Service`, `Article`, `FAQPage`, `BreadcrumbList` utilisent `siteUrl` (`@id`, `url`, `item`, `sameAs` éventuel) : tout passe automatiquement sur `https://tamudainjad.com`.
- Vérifier sur les pages clés et les 4 nouveaux articles après déploiement.

## 12. Mise à jour des liens internes

- Liens relatifs (`/services/...`) inchangés ; toute URL absolue codée en dur dans le contenu ou les documents doit être vérifiée (`grep` de `ambulancetamuda.vercel.app` dans `src/` et `public/`) et remplacée si nécessaire (les liens relatifs n'ont pas besoin de modification).
- Les liens vers le formulaire de contact, les numéros `tel:` et `mailto:` ne changent pas.

## 13. Mise à jour des URLs dans les annuaires

- Mettre à jour le champ « Site web » sur Google Business Profile, Telecontact, Kerix, Kompass, Bing Places, Apple Business Connect (et tout autre profil officiel) vers `https://tamudainjad.com`.
- Ne pas créer de nouvelle fiche : modifier la fiche existante.
- Ajouter éventuellement les URL des fiches et du site dans `sameAs` du JSON-LD (branche dédiée, tests).

## 14. Configuration Search Console du nouveau domaine

- Créer la propriété `https://tamudainjad.com/` (préfixe d'URL, méthode balise HTML via `VITE_GOOGLE_SITE_VERIFICATION` — la balise existante peut être réutilisée ou une nouvelle valeur fournie par Google) **ou** propriété de domaine (`tamudainjad.com`, enregistrement TXT DNS). Recommandé : propriété de domaine + propriété préfixe si besoin.
- Soumettre `https://tamudainjad.com/sitemap.xml`.
- Vérifier l'ancienne propriété `https://ambulancetamuda.vercel.app/` : laisser les redirections 301 visibles ; ne pas supprimer la propriété avant plusieurs semaines. Utiliser l'outil « Changement d'adresse » de Search Console si le domaine change définitivement (ancienne → nouvelle propriété).
- Inspecter les pages prioritaires et les articles 13-16 FR/AR ; demander l'indexation une seule fois si éligible.
- Surveiller les 61 URL découvertes et les erreurs.

## 15. Vérification Analytics

- Dans GA4, mettre à jour l'URL du flux Web (ou ajouter `https://tamudainjad.com` comme domaine autorisé) ; vérifier que `VITE_GA_MEASUREMENT_ID` reste défini et que les événements `clic_telephone`, `clic_email`, `ouverture_mailto` continuent de remonter dans Temps réel après consentement.
- Si Bing Webmaster Tools est actif : vérifier/ajouter le nouveau domaine et son sitemap.

## 16. Audit après migration

- `node scripts/check-live.mjs https://tamudainjad.com` : vérifier les contrôles (statuts, canonicals, hreflang, JSON-LD, sitemap, robots, redirections, 404, en-têtes).
- 61/61 URL en 200 sur le nouveau domaine ; redirections 301 de toutes les anciennes URLs Vercel vers les nouvelles (une par une) ; `www` → racine ; HTTPS valide.
- Vérifier que `og:image` apparaît désormais (le domaine personnalisé n'est plus un hôte `*.vercel.app` rejeté par le plugin de plateforme).
- Comparer sitemap (61 URL / 162 alternates), robots, llms, JSON-LD, H1, mobile.
- Vérifier la cohérence des annuaires et de la fiche Google (site = `https://tamudainjad.com`).
- Consigner le résultat dans `docs/suivi-projet.md` et `docs/tableau-suivi-seo.md`.

---

## Correspondance exacte ancienne URL → nouvelle URL (61 URLs)

Règle générale : `https://ambulancetamuda.vercel.app<chemin>` → `https://tamudainjad.com<chemin>` (redirection 301 en un saut). La racine `https://ambulancetamuda.vercel.app/` redirige vers `https://tamudainjad.com/`.

| Chemin | Ancienne URL (Vercel) | Nouvelle URL (à créer) |
| --- | --- | --- |
| `/` | `https://ambulancetamuda.vercel.app/` | `https://tamudainjad.com/` |
| `/ar` | `https://ambulancetamuda.vercel.app/ar` | `https://tamudainjad.com/ar` |
| `/services` | `https://ambulancetamuda.vercel.app/services` | `https://tamudainjad.com/services` |
| `/ar/services` | `https://ambulancetamuda.vercel.app/ar/services` | `https://tamudainjad.com/ar/services` |
| `/services/transport-sanitaire` | `https://ambulancetamuda.vercel.app/services/transport-sanitaire` | `https://tamudainjad.com/services/transport-sanitaire` |
| `/ar/services/transport-sanitaire` | `https://ambulancetamuda.vercel.app/ar/services/transport-sanitaire` | `https://tamudainjad.com/ar/services/transport-sanitaire` |
| `/services/intervention-24h` | `https://ambulancetamuda.vercel.app/services/intervention-24h` | `https://tamudainjad.com/services/intervention-24h` |
| `/ar/services/intervention-24h` | `https://ambulancetamuda.vercel.app/ar/services/intervention-24h` | `https://tamudainjad.com/ar/services/intervention-24h` |
| `/services/accompagnement-medical` | `https://ambulancetamuda.vercel.app/services/accompagnement-medical` | `https://tamudainjad.com/services/accompagnement-medical` |
| `/ar/services/accompagnement-medical` | `https://ambulancetamuda.vercel.app/ar/services/accompagnement-medical` | `https://tamudainjad.com/ar/services/accompagnement-medical` |
| `/services/transfert-hospitalier` | `https://ambulancetamuda.vercel.app/services/transfert-hospitalier` | `https://tamudainjad.com/services/transfert-hospitalier` |
| `/ar/services/transfert-hospitalier` | `https://ambulancetamuda.vercel.app/ar/services/transfert-hospitalier` | `https://tamudainjad.com/ar/services/transfert-hospitalier` |
| `/services/urgences-secours` | `https://ambulancetamuda.vercel.app/services/urgences-secours` | `https://tamudainjad.com/services/urgences-secours` |
| `/ar/services/urgences-secours` | `https://ambulancetamuda.vercel.app/ar/services/urgences-secours` | `https://tamudainjad.com/ar/services/urgences-secours` |
| `/contact` | `https://ambulancetamuda.vercel.app/contact` | `https://tamudainjad.com/contact` |
| `/ar/contact` | `https://ambulancetamuda.vercel.app/ar/contact` | `https://tamudainjad.com/ar/contact` |
| `/faq` | `https://ambulancetamuda.vercel.app/faq` | `https://tamudainjad.com/faq` |
| `/ar/faq` | `https://ambulancetamuda.vercel.app/ar/faq` | `https://tamudainjad.com/ar/faq` |
| `/avis` | `https://ambulancetamuda.vercel.app/avis` | `https://tamudainjad.com/avis` |
| `/ar/avis` | `https://ambulancetamuda.vercel.app/ar/avis` | `https://tamudainjad.com/ar/avis` |
| `/blog` | `https://ambulancetamuda.vercel.app/blog` | `https://tamudainjad.com/blog` |
| `/ar/blog` | `https://ambulancetamuda.vercel.app/ar/blog` | `https://tamudainjad.com/ar/blog` |
| `/blog/ambulance-privee-ou-samu` | `https://ambulancetamuda.vercel.app/blog/ambulance-privee-ou-samu` | `https://tamudainjad.com/blog/ambulance-privee-ou-samu` |
| `/ar/blog/ambulance-privee-ou-samu` | `https://ambulancetamuda.vercel.app/ar/blog/ambulance-privee-ou-samu` | `https://tamudainjad.com/ar/blog/ambulance-privee-ou-samu` |
| `/blog/organiser-transport-sanitaire-tetouan` | `https://ambulancetamuda.vercel.app/blog/organiser-transport-sanitaire-tetouan` | `https://tamudainjad.com/blog/organiser-transport-sanitaire-tetouan` |
| `/ar/blog/organiser-transport-sanitaire-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/organiser-transport-sanitaire-tetouan` | `https://tamudainjad.com/ar/blog/organiser-transport-sanitaire-tetouan` |
| `/blog/sortie-hopital-tetouan` | `https://ambulancetamuda.vercel.app/blog/sortie-hopital-tetouan` | `https://tamudainjad.com/blog/sortie-hopital-tetouan` |
| `/ar/blog/sortie-hopital-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/sortie-hopital-tetouan` | `https://tamudainjad.com/ar/blog/sortie-hopital-tetouan` |
| `/blog/transport-dialyse-tetouan` | `https://ambulancetamuda.vercel.app/blog/transport-dialyse-tetouan` | `https://tamudainjad.com/blog/transport-dialyse-tetouan` |
| `/ar/blog/transport-dialyse-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/transport-dialyse-tetouan` | `https://tamudainjad.com/ar/blog/transport-dialyse-tetouan` |
| `/blog/personne-alitee-fauteuil-roulant` | `https://ambulancetamuda.vercel.app/blog/personne-alitee-fauteuil-roulant` | `https://tamudainjad.com/blog/personne-alitee-fauteuil-roulant` |
| `/ar/blog/personne-alitee-fauteuil-roulant` | `https://ambulancetamuda.vercel.app/ar/blog/personne-alitee-fauteuil-roulant` | `https://tamudainjad.com/ar/blog/personne-alitee-fauteuil-roulant` |
| `/blog/accompagner-proche-transport-sanitaire` | `https://ambulancetamuda.vercel.app/blog/accompagner-proche-transport-sanitaire` | `https://tamudainjad.com/blog/accompagner-proche-transport-sanitaire` |
| `/ar/blog/accompagner-proche-transport-sanitaire` | `https://ambulancetamuda.vercel.app/ar/blog/accompagner-proche-transport-sanitaire` | `https://tamudainjad.com/ar/blog/accompagner-proche-transport-sanitaire` |
| `/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca` | `https://ambulancetamuda.vercel.app/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca` | `https://tamudainjad.com/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca` |
| `/ar/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca` | `https://ambulancetamuda.vercel.app/ar/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca` | `https://tamudainjad.com/ar/blog/transport-sanitaire-tetouan-tanger-rabat-casablanca` |
| `/blog/facture-transport-sanitaire` | `https://ambulancetamuda.vercel.app/blog/facture-transport-sanitaire` | `https://tamudainjad.com/blog/facture-transport-sanitaire` |
| `/ar/blog/facture-transport-sanitaire` | `https://ambulancetamuda.vercel.app/ar/blog/facture-transport-sanitaire` | `https://tamudainjad.com/ar/blog/facture-transport-sanitaire` |
| `/blog/numeros-urgence-maroc` | `https://ambulancetamuda.vercel.app/blog/numeros-urgence-maroc` | `https://tamudainjad.com/blog/numeros-urgence-maroc` |
| `/ar/blog/numeros-urgence-maroc` | `https://ambulancetamuda.vercel.app/ar/blog/numeros-urgence-maroc` | `https://tamudainjad.com/ar/blog/numeros-urgence-maroc` |
| `/blog/transport-personne-agee-tetouan` | `https://ambulancetamuda.vercel.app/blog/transport-personne-agee-tetouan` | `https://tamudainjad.com/blog/transport-personne-agee-tetouan` |
| `/ar/blog/transport-personne-agee-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/transport-personne-agee-tetouan` | `https://tamudainjad.com/ar/blog/transport-personne-agee-tetouan` |
| `/blog/ambulance-nuit-tetouan` | `https://ambulancetamuda.vercel.app/blog/ambulance-nuit-tetouan` | `https://tamudainjad.com/blog/ambulance-nuit-tetouan` |
| `/ar/blog/ambulance-nuit-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/ambulance-nuit-tetouan` | `https://tamudainjad.com/ar/blog/ambulance-nuit-tetouan` |
| `/blog/ambulance-martil-mdiq-fnideq` | `https://ambulancetamuda.vercel.app/blog/ambulance-martil-mdiq-fnideq` | `https://tamudainjad.com/blog/ambulance-martil-mdiq-fnideq` |
| `/ar/blog/ambulance-martil-mdiq-fnideq` | `https://ambulancetamuda.vercel.app/ar/blog/ambulance-martil-mdiq-fnideq` | `https://tamudainjad.com/ar/blog/ambulance-martil-mdiq-fnideq` |
| `/blog/ambulance-privee-tetouan` | `https://ambulancetamuda.vercel.app/blog/ambulance-privee-tetouan` | `https://tamudainjad.com/blog/ambulance-privee-tetouan` |
| `/ar/blog/ambulance-privee-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/ambulance-privee-tetouan` | `https://tamudainjad.com/ar/blog/ambulance-privee-tetouan` |
| `/blog/transport-rendez-vous-medical-tetouan` | `https://ambulancetamuda.vercel.app/blog/transport-rendez-vous-medical-tetouan` | `https://tamudainjad.com/blog/transport-rendez-vous-medical-tetouan` |
| `/ar/blog/transport-rendez-vous-medical-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/transport-rendez-vous-medical-tetouan` | `https://tamudainjad.com/ar/blog/transport-rendez-vous-medical-tetouan` |
| `/blog/transfert-hospitalier-tetouan` | `https://ambulancetamuda.vercel.app/blog/transfert-hospitalier-tetouan` | `https://tamudainjad.com/blog/transfert-hospitalier-tetouan` |
| `/ar/blog/transfert-hospitalier-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/transfert-hospitalier-tetouan` | `https://tamudainjad.com/ar/blog/transfert-hospitalier-tetouan` |
| `/blog/transport-patients-tetouan` | `https://ambulancetamuda.vercel.app/blog/transport-patients-tetouan` | `https://tamudainjad.com/blog/transport-patients-tetouan` |
| `/ar/blog/transport-patients-tetouan` | `https://ambulancetamuda.vercel.app/ar/blog/transport-patients-tetouan` | `https://tamudainjad.com/ar/blog/transport-patients-tetouan` |
| `/a-propos` | `https://ambulancetamuda.vercel.app/a-propos` | `https://tamudainjad.com/a-propos` |
| `/ambulance-fnideq` | `https://ambulancetamuda.vercel.app/ambulance-fnideq` | `https://tamudainjad.com/ambulance-fnideq` |
| `/ambulance-martil` | `https://ambulancetamuda.vercel.app/ambulance-martil` | `https://tamudainjad.com/ambulance-martil` |
| `/ambulance-mdiq` | `https://ambulancetamuda.vercel.app/ambulance-mdiq` | `https://tamudainjad.com/ambulance-mdiq` |
| `/mentions-legales` | `https://ambulancetamuda.vercel.app/mentions-legales` | `https://tamudainjad.com/mentions-legales` |
| `/politique-confidentialite` | `https://ambulancetamuda.vercel.app/politique-confidentialite` | `https://tamudainjad.com/politique-confidentialite` |
| `/zone-intervention` | `https://ambulancetamuda.vercel.app/zone-intervention` | `https://tamudainjad.com/zone-intervention` |

**Note** : les 4 URL articles 15 et 16 (`/blog/transfert-hospitalier-tetouan`, `/ar/blog/transfert-hospitalier-tetouan`, `/blog/transport-patients-tetouan`, `/ar/blog/transport-patients-tetouan`) sont en production depuis la fusion du 19/12/2026 (`main` = `8429068`) ; la correspondance ci-dessus couvre les 61 URL du sitemap actuel.

## 17. Checklist pré-migration — état au 19 décembre 2026 (audit de clôture)

À faire côté directeur avant de lancer la migration (détail : `docs/plan-finalisation-lancement.md` §8.5) :

- [ ] Acheter `tamudainjad.com` (registrar au nom de l'entreprise) et donner accès DNS/Vercel au moment prévu.
- [ ] Search Console : resoumettre `https://ambulancetamuda.vercel.app/sitemap.xml` (61 URL) et inspecter les 8 URL articles 13 à 16 ; le faire aussi après migration pour le nouveau domaine (§14).
- [x] GA4 : `VITE_GA_MEASUREMENT_ID` configurée dans Vercel (Production et Preview) le 20/12/2026 ; le flux Web devra pointer vers `https://tamudainjad.com` après migration (§15).
- [x] Bing Webmaster Tools : site importé depuis Search Console le 20/12/2026 (61 URL, 0 erreur) ; ajouter le nouveau domaine et son sitemap après migration.
- [x] Vercel : `VITE_GROK_EXTENSIONS=0` ajouté le 20/12/2026 (script de plateforme absent, plus d'erreur console CSP).
- [ ] Google Business Profile : créer/revendiquer la fiche à Tétouan (`docs/google-business-profile-kit.md`) ; mettre le site à jour vers `https://tamudainjad.com` après migration.
- [ ] Annuaires : créer les fiches Telecontact, Kerix, Kompass, Bing Places, Apple Business Connect avec le NAP exact (`docs/annuaires-locaux-maroc.md` §7).
- [ ] Confirmer le code postal 93030 (source officielle) et le repère GPS de l'entrée.
- [ ] Mettre à jour `siteUrl` / `VITE_PUBLIC_HOSTNAME` et les balises de vérification vers le domaine (étape technique après DNS, §3 à §16).

**Aucune action technique de migration n'est possible tant que les accès DNS, Vercel et le domaine ne sont pas fournis** : rien n'a été modifié sur le compte Vercel ni sur les DNS.
