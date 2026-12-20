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

**État Bing au 20 décembre 2026** : Bing Webmaster Tools a **importé le site depuis Google Search Console** (aucune balise `msvalidate.01` nécessaire, `VITE_BING_SITE_VERIFICATION` non fournie) ; le sitemap y est connu : **61 URL découvertes, 0 erreur, 0 avertissement**, statut Processing.


## État au 20 décembre 2026 — GA4 configuré et actif

**Configuration**
- `VITE_GA_MEASUREMENT_ID` configurée dans Vercel (**Production et Preview**), identifiant de mesure **`G-CK0M7ZKTQ4`** (identifiant public, ce n'est pas un secret).
- Déploiement Vercel de production `8KTZXsMVG` (Ready / Current), puis rebuild après fusion `main` = `f189aa5` ; `VITE_GROK_EXTENSIONS=0` actif (script `grok.com/.../extensions.js` absent, plus d'erreur console CSP).
- `VITE_GOOGLE_SITE_VERIFICATION` présente (balise `google-site-verification` dans le `<head>` SSR).

**Comportement vérifié en production (20 décembre 2026)**
- Bannière de consentement bilingue **opérationnelle** sur un visiteur neuf.
- **Aucun chargement Google avant acceptation** : 0 requête vers `googletagmanager.com` / `google-analytics.com` avant le clic « Accepter » ; `gtag` absent.
- Après « Accepter » : `gtag/js` chargé, `gtag` présent, `dataLayer` contient `config` avec `anonymize_ip: true`.
- **Refus respecté** : après « Refuser », 0 requête Google, `gtag` absent, choix `denied` enregistré ; le lien « Gérer les cookies » du pied de page reste disponible.
- **Événements opérationnels** (vérifiés dans `dataLayer` en production) :
  - `clic_telephone` — clic sur un lien `tel:` ;
  - `clic_email` — clic sur un lien `mailto:` ;
  - `ouverture_mailto` — validation du formulaire de contact (ouverture du client e-mail).
- `clic_whatsapp` : **conditionnel et actuellement inactif** — aucun numéro WhatsApp officiel n'est configuré (`whatsappPhone` vide dans `site.config.json`), donc aucun lien `wa.me` n'est affiché et l'événement ne peut pas se déclencher.
- Aucune erreur console sur les pages testées (10 pages clés, mobile 390 et desktop 1280).

**Limite à garder en tête** : ces tests valident le déclenchement technique côté navigateur. La **collecte réelle des statistiques** (sessions, sources, événements dans les rapports) doit encore être suivie dans GA4 → Rapports → Temps réel puis dans les rapports standards après quelques jours de trafic ; aucune conclusion sur les volumes n'est possible à ce jour.

**À faire côté GA4 (étape hamza)** : déclarer comme événements clés `clic_telephone` et `ouverture_mailto` (puis `clic_whatsapp` si un numéro officiel est ajouté un jour) ; vérifier dans GA4 → Temps réel que les données arrivent uniquement après acceptation. Après migration vers `tamudainjad.com`, mettre à jour l'URL du flux de données Web.

**Rappel de la procédure de création (déjà effectuée)** : propriété `TAMUDA INJAD`, fuseau **Casablanca**, devise **MAD**, flux Web `Site TAMUDA INJAD` sur `https://ambulancetamuda.vercel.app`.
