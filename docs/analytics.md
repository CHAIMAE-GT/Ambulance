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
| `src/lib/analytics.test.ts` | Tests unitaires (validation d'identifiant, stockage, stockage cassé, format `arguments` des commandes gtag, réactivation après refus) |
| `src/components/analytics-consent.tsx` | Bannière et lien « Gérer les cookies » |
| `src/components/chrome.tsx` | Montage dans `Shell` et le pied de page |
| `src/routes/_site/politique-confidentialite.tsx` | Section « Mesure d'audience » |

## Configuration GA4 en place (25 décembre 2026)

1. Propriété GA4 **TAMUDA INJAD** (Property ID `571527190`), fuseau Maroc (GMT+00:00) proposé par GA4, devise **MAD**, secteur Health, taille 1–10, objectifs Générer des prospects + Comprendre le trafic web.
2. Flux Web **Site TAMUDA INJAD** (Stream ID `16621386436`), URL `https://tamudainjad.com`, identifiant de mesure **`G-M86Q1CV158`**.
3. `VITE_GA_MEASUREMENT_ID` (Vercel, Production et Preview) à passer à **`G-M86Q1CV158`** lors du déploiement du correctif (§ « État au 25 décembre 2026 »).
4. Événements clés à déclarer dans GA4 : `clic_telephone` et `ouverture_mailto` (puis `clic_email`, `clic_whatsapp` quand le canal existera).
5. Vérifier dans GA4 → Rapports → Temps réel que les visites arrivent uniquement après acceptation ; le test réseau `POST https://www.google-analytics.com/g/collect?...tid=G-…` (réponse 204) est la preuve d'envoi.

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
- Vérification : dans GA4 → Temps réel et DebugView, événements visibles après acceptation et absents sans consentement. Contrôle réseau obligatoire : après « Accepter », une requête `POST https://www.google-analytics.com/g/collect?...tid=G-…` doit partir et répondre 204 ; la seule présence de `gtag` et d'entrées `dataLayer` ne prouve rien (un mauvais format de commande est ignoré par gtag.js).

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


## État au 25 décembre 2026 — correctif gtag GA4 (préparé, en attente de déploiement)

**Cause de l'absence de données (diagnostic du 24 décembre 2026)**
- Le stub `gtag` de `src/lib/analytics.ts` poussait un **tableau** dans `dataLayer` (`dataLayer.push(args)`) au lieu d'un objet `arguments`. gtag.js ignore les commandes qui ne sont pas des `arguments` : `config` n'était pas exécutée et **aucune requête `/g/collect`** n'était émise (le script `gtag.js` se chargeait pourtant, et `dataLayer` contenait bien `["js"]` / `["config"]` — d'où l'apparence trompeuse de fonctionnement).
- L'identifiant utilisé jusqu'ici, `G-CK0M7ZKTQ4`, était celui d'une autre propriété (`groupcia.com`, flux `Groupcia - Site Web`, URL `https://groupcia.com`), sans rapport avec TAMUDA INJAD ; elle a été laissée intacte.

**Correctif (branche locale, non déployé au 25/12/2026)**
- `src/lib/analytics.ts` : `gtag` est une fonction classique qui pousse `arguments` dans `dataLayer` ; `loadAnalytics()` remet `ga-disable-<id>` à `false` avant le retour anticipé `if (scriptInjected) return;`, ce qui réactive la mesure après **Accepter → Refuser → Accepter**.
- `src/lib/analytics.test.ts` : test de régression vérifiant que les entrées `dataLayer` sont des objets `arguments` (pas des tableaux), que le script n'est injecté qu'une fois et que la mesure est réactivée après un refus.
- Nouvelle propriété dédiée : **TAMUDA INJAD** (Property ID `571527190`), flux **Site TAMUDA INJAD** (Stream ID `16621386436`), URL `https://tamudainjad.com`, **Measurement ID `G-M86Q1CV158`**. Aucune donnée historique à préserver dans l'ancienne propriété (0 donnée).

**Changements Vercel prévus (non appliqués)**
- Projet `ambulancetamuda` uniquement (le projet `ambulance` n'est pas touché) : `VITE_GA_MEASUREMENT_ID` = **`G-M86Q1CV158`** en **Production** et **Preview**, puis redéploiement. Aucun autre réglage Vercel (build, domaines, variables) n'est modifié.

**Comportement attendu après déploiement (vérifié en test navigateur local sur le build corrigé)**
- Avant « Accepter » : 0 requête vers `googletagmanager.com` / `google-analytics.com`, `gtag` absent, `dataLayer` absent.
- Après « Accepter » : `gtag/js?id=G-M86Q1CV158` chargé, puis `POST https://www.google-analytics.com/g/collect?...tid=G-M86Q1CV158` (204) avec `en=page_view` ; `dataLayer` reçoit `js`, `config`.
- Navigation SPA : un `page_view` par page (`/services`, `/contact`…), sans doublon (Enhanced Measurement du flux).
- Événements : `clic_telephone`, `clic_email`, `ouverture_mailto` (formulaire valide uniquement), `clic_whatsapp` **inactif** tant qu'aucun numéro WhatsApp officiel n'est configuré (`whatsappPhone` vide).
- Refus : 0 requête, `ga-disable-G-M86Q1CV158` = `true`, choix `denied` enregistré. Après Accepter → Refuser → Accepter, la mesure repart (`ga-disable` remis à `false`).
- Aucun double comptage (1 script, 1 `page_view` par page, 1 événement par clic) ; aucune erreur console/CSP.

**Limite à garder en tête** : ces tests valident le déclenchement technique et l'envoi réseau côté navigateur. La **réception réelle** doit être confirmée dans GA4 → Rapports → Temps réel de la propriété `TAMUDA INJAD` après déploiement, puis dans les rapports standards après quelques jours de trafic.

**À faire côté GA4 (étape hamza)** : déclarer comme événements clés `clic_telephone` et `ouverture_mailto` (puis `clic_email`, `clic_whatsapp` si un numéro officiel est ajouté) ; lier `sc-domain:tamudainjad.com` dans Admin → Liens produit → Liens Search Console ; passer éventuellement la conservation des événements à 14 mois.
