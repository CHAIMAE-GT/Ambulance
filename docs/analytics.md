# Mesure d'audience (Google Analytics 4) et consentement

## Comment ça marche

- Rien n'est chargé depuis Google avant que le visiteur ait cliqué **« Accepter »** : aucun script `gtag.js`, aucun cookie, aucune requête réseau. Vérifié par test navigateur : 0 requête vers `googletagmanager.com` avant le clic.
- À la première visite, une bannière bilingue (FR / AR) s'affiche en bas de page : « Mesure d'audience » — *Accepter* / *Refuser* / lien vers la politique de confidentialité.
- Le choix est enregistré dans le stockage local du navigateur (`tamuda-cookie-consent-v1`), pas dans un cookie.
- Le visiteur peut changer d'avis à tout moment : lien **« Gérer les cookies »** dans le pied de page (réaffiche la bannière).
- Un refus coupe la mesure (`ga-disable-G-…`), même si un consentement avait été donné plus tôt dans la session.
- Sans identifiant configuré, aucune bannière n'apparaît et rien n'est chargé.

## Activation

Variables d'environnement (Vercel → Settings → Environment Variables, Production et Preview) :

| Variable | Valeur |
| --- | --- |
| `VITE_GA_MEASUREMENT_ID` | l'identifiant de mesure GA4, de la forme `G-XXXXXXXXXX` |

Puis redéployer. La variable de préfixe `VITE_` est exposée au navigateur au moment du build : ce n'est pas un secret, c'est un identifiant public.

La CSP de `vercel.json` autorise déjà `https://www.googletagmanager.com` (script), `https://www.google-analytics.com` et `https://*.analytics.google.com` (requêtes, images) — sans quoi la console signalerait un blocage.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `src/lib/analytics.ts` | Lecture/écriture du consentement, validation de l'identifiant, chargement idempotent de `gtag.js` |
| `src/lib/analytics.test.ts` | Tests unitaires (validation d'identifiant, stockage, stockage cassé) |
| `src/components/analytics-consent.tsx` | Bannière et lien « Gérer les cookies » |
| `src/components/chrome.tsx` | Montage dans `Shell` et le pied de page |
| `src/routes/_site/politique-confidentialite.tsx` | Section « Mesure d'audience » |

## Étapes côté Google (rappel)

1. https://analytics.google.com → *Créer une propriété* : nom `TAMUDA INJAD`, fuseau **Casablanca (GMT+1)**, devise **MAD**.
2. Créer un **flux de données Web** avec l'URL du site (`https://ambulancetamuda.vercel.app` aujourd'hui, puis `https://tamudainjad.com` après migration).
3. Copier l'**identifiant de mesure** `G-…` dans la variable `VITE_GA_MEASUREMENT_ID`.
4. Définir les événements clés (conversions) : les clics sur les liens `tel:` et le bouton « Appeler ».
5. Après quelques jours de trafic, vérifier dans GA4 → Rapports → Temps réel que les visites arrivent, et l'absence de données avant acceptation dans un test privé.

## Point juridique

La loi marocaine 09-08 sur la protection des données personnelles encadre la collecte. Le choix retenu ici est le plus protecteur : consentement préalable explicite, refus possible, retrait facile, aucun transfert avant accord. À faire valider par un conseil juridique si l'entreprise veut modifier cette approche.

## Événements de conversion (préparés le 18/12/2026, PHASE 3)

Envoyés à GA4 uniquement si `VITE_GA_MEASUREMENT_ID` est défini, que le visiteur a cliqué « Accepter » et que `gtag` est chargé. Paramètre unique : `page_path`. Aucune donnée personnelle (ni numéro, ni message).

| Événement | Déclenchement | Code |
| --- | --- | --- |
| `clic_telephone` | clic sur un lien `tel:` | écoute globale des clics (`installConversionTracking`) |
| `clic_whatsapp` | clic sur le lien `wa.me` (présent seulement si `whatsappPhone` est renseigné) | même écoute |
| `clic_email` | clic sur un lien `mailto:` | même écoute |
| `ouverture_mailto` | formulaire de contact validé, ouverture du client e-mail | `ContactForm.onSubmit` (`src/components/blocks.tsx`) |

Remarques :

- Le formulaire n'envoie rien à un serveur : `ouverture_mailto` marque l'ouverture d'un e-mail, pas une demande reçue. Un événement de véritable soumission (`demande_envoyee`) est réservé pour le jour où un endpoint serveur existera.
- À déclarer comme événements clés dans GA4 : `clic_telephone` et `ouverture_mailto` (puis `clic_whatsapp` quand le canal existera).
- Vérification : dans GA4 → Temps réel et DebugView, événements visibles après acceptation et absents sans consentement.

## Vérification Search Console / Bing (variables d'environnement)

| Variable (Vercel, Production et Preview) | Balise rendue |
| --- | --- |
| `VITE_GOOGLE_SITE_VERIFICATION` | `<meta name="google-site-verification" content="…">` |
| `VITE_BING_SITE_VERIFICATION` | `<meta name="msvalidate.01" content="…">` |

Sans variable, aucune balise n'est rendue (`src/lib/site-verification.ts`). Les valeurs sont publiques (elles figurent dans le HTML), jamais inventées.

### Contrôle automatique

`node scripts/check-live.mjs <https://...>` (ou `npm run check:live -- <url>`) vérifie désormais :

- la présence de `<meta name="google-site-verification" content="…">` dans le `<head>` du HTML initial (SSR), une seule balise, format valide ; si `VITE_GOOGLE_SITE_VERIFICATION` est définie dans l'environnement de la commande, la valeur est comparée sans être affichée ;
- `<meta name="msvalidate.01" content="…">` : unique et valide si présente, exigée et comparée si `VITE_BING_SITE_VERIFICATION` est définie.


## État au 19 décembre 2026 — GA4 préparé, inactif

- `VITE_GA_MEASUREMENT_ID` **non fournie** dans Vercel : aucun script `googletagmanager`/`gtag` n'est servi, aucune bannière n'apparaît, les événements ne partent pas. Ne pas inventer d'identifiant.
- Code prêt et testé (`.test.ts` couvre la validation de l'identifiant et le stockage du consentement) ; événements définis dans `src/lib/analytics.ts` (`clic_telephone`, `clic_email`, `ouverture_mailto`, `clic_whatsapp` conditionnel — `whatsappPhone` vide dans `site.config.json`, donc aucun lien WhatsApp n'est affiché).
- Procédure exacte (étape hamza) :
  1. https://analytics.google.com → Administrateur → **Créer une propriété** : `TAMUDA INJAD`, fuseau **Casablanca**, devise **MAD**.
  2. Créer un **flux de données Web** : URL `https://ambulancetamuda.vercel.app` (puis mettre à jour/mettre `https://tamudainjad.com` après migration) ; nom du flux `Site TAMUDA INJAD`.
  3. Copier l'**identifiant de mesure** `G-…` (format public, ce n'est pas un secret).
  4. Vercel → projet `ambulancetamuda` → Settings → Environment Variables → ajouter `VITE_GA_MEASUREMENT_ID` = `G-…` (Production et Preview) → redéployer.
  5. Dans GA4 → Administrateur → Événements : déclarer comme événements clés `clic_telephone` et `ouverture_mailto` (puis `clic_whatsapp` si un numéro officiel est ajouté un jour).
  6. Vérifier dans GA4 → Rapports → Temps réel : aucune donnée avant « Accepter » ; données présentes après acceptation uniquement (consentement préalable).
- Aucune donnée GA4 n'est disponible à ce jour ; ne pas prétendre que la mesure fonctionne avant ces étapes et une vérification en direct.
