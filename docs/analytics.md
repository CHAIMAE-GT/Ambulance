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

1. https://analytics.google.com → *Créer une propriété* : nom `TAMUDA INJAD`, fuseau **GMT+1 (Casablanca)**, devise **MAD**.
2. Créer un **flux de données Web** avec l'URL du site (`https://tamudainjad.ma` ou l'URL actuelle).
3. Copier l'**identifiant de mesure** `G-…` dans la variable `VITE_GA_MEASUREMENT_ID`.
4. Définir les événements clés (conversions) : les clics sur les liens `tel:` et le bouton « Appeler ».
5. Après quelques jours de trafic, vérifier dans GA4 → Rapports → Temps réel que les visites arrivent, et l'absence de données avant acceptation dans un test privé.

## Point juridique

La loi marocaine 09-08 sur la protection des données personnelles encadre la collecte. Le choix retenu ici est le plus protecteur : consentement préalable explicite, refus possible, retrait facile, aucun transfert avant accord. À faire valider par un conseil juridique si l'entreprise veut modifier cette approche.
