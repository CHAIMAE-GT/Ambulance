# Avis clients — fonctionnement, modération, sécurité

## Ce qui est en place

| Élément | Fichier |
| --- | --- |
| Table et statuts | `migrations/0001_reviews.sql` |
| Règles et types partagés client/serveur | `src/lib/reviews.ts` |
| Accès base, limitation, session admin | `src/lib/reviews.server.ts` |
| Server functions (point d'entrée unique) | `src/lib/reviews-fns.ts` |
| Interface publique FR | `src/routes/_site/avis.tsx` |
| Interface publique AR | `src/routes/_site/ar/avis.tsx` |
| Modération | `src/routes/admin/avis.tsx` |
| Test de bout en bout | `scripts/e2e-avis.mjs` |

Pages : `/avis` (FR) et `/ar/avis` (AR), liées entre elles par hreflang `fr-MA` / `ar-MA`, présentes dans le sitemap, accessibles depuis le menu, le pied de page et une section de la page d'accueil.

## Parcours d'un avis

1. Le visiteur envoie le formulaire : nom, note de 1 à 5, commentaire, type de service facultatif, **deux consentements séparés** (publication du commentaire ; affichage du nom).
2. L'avis est enregistré au statut `pending`. Il n'est visible nulle part sur le site.
3. L'entreprise le relit dans `/admin/avis` et choisit : approuver, refuser, signaler, remettre en attente, ou supprimer.
4. Seuls les avis `approved` sont lus par les pages publiques — la requête SQL filtre sur ce statut, il n'y a pas de filtrage côté navigateur.
5. Si aucun avis n'est approuvé, la page affiche un message honnête (« Aucun avis publié pour l'instant ») et non une liste vide ou des avis fictifs.

Aucun avis n'a été créé pour remplir la page. Le premier vrai avis approuvé fera apparaître la grille.

## Statuts

| Statut | Visible publiquement | Usage |
| --- | --- | --- |
| `pending` | non | état par défaut à la réception |
| `approved` | oui | avis publié |
| `rejected` | non | refusé (hors sujet, données personnelles, propos problématiques) |
| `flagged` | non | à revoir par l'entreprise (ambiguïté, plainte, contenu limite) |

## Validation et anti-spam

- **Zod côté serveur** : nom 2–40 caractères, note entière 1–5, commentaire 40–1200 caractères, langue `fr` ou `ar`, consentement de publication obligatoire.
- **Nettoyage** : les balises HTML sont retirées, les espaces normalisés, rien n'est stocké en HTML. L'affichage se fait en texte pur (pas de `dangerouslySetInnerHTML`).
- **Contenus refusés** : liens, adresses e-mail, numéros de téléphone (au moins 9 chiffres dans un même groupe ; les dates et horaires ne déclenchent pas le refus), répétitions du type « aaaaaaaa ».
- **Robots** : champ pot de miel invisible + refus si le formulaire est envoyé en moins de 4 secondes.
- **Limitation** : 5 avis par heure et par empreinte (IP + user-agent), doublons exacts ignorés. L'adresse IP brute n'est jamais stockée : seule une empreinte SHA-256 salée est conservée.
- **Données de santé** : le formulaire le dit explicitement, la politique de confidentialité le répète, et rien n'est archivé hors de la table `reviews`.

## Confidentialité

- Le nom choisi n'est affiché que si le client a coché le consentement dédié ; sinon l'avis apparaît sous « Client TAMUDA INJAD ». L'avis n'est jamais anonymisé au point de devenir invérifiable : l'entreprise garde la trace de la soumission en interne.
- Aucun e-mail de contact n'est demandé dans le formulaire d'avis, pour ne collecter que le nécessaire.

## Variables d'environnement

| Variable | Obligatoire | Rôle |
| --- | --- | --- |
| `DATABASE_URL` | **oui en production** | Postgres (Neon ou autre). Sans elle, le repli PGlite vit en mémoire et les avis seraient perdus au redéploiement : dans ce cas, le formulaire affiche un message au lieu d'encaisser. |
| `REVIEWS_ADMIN_TOKEN` | oui pour modérer | Jeton d'administration, **24 caractères minimum**. Il sert de mot de passe sur `/admin/avis` et de clé de signature des sessions (JWT HS256, 12 h). |
| `REVIEWS_SALT` | recommandé | Sel des empreintes d'anti-spam. À défaut, le jeton admin est réutilisé. |

Aucune de ces valeurs n'est (ni ne doit être) dans le dépôt. Elles se définissent dans les variables d'environnement Vercel.

Un jeton plus court que 24 caractères désactive volontairement l'administration : mieux vaut une modération indisponible qu'une modération devinable.

## Sécurité de l'administration

- `/admin/avis` n'est pas indexable (`noindex`, `X-Robots-Tag`, `Disallow` dans `robots.txt`).
- La session n'est pas un cookie : les appels de server functions ne transportent pas le cookie de façon fiable (vérifié en développement, en-tête `Cookie` absent). Le jeton de session est donc renvoyé dans le corps de chaque appel et gardé en `sessionStorage`, effacé à la fermeture de l'onglet.
- Chaque action de modération revérifie la signature du jeton côté serveur : un appel sans session valide ne modifie rien.
- Comparaison du mot de passe en temps constant (`timingSafeEqual` sur des empreintes SHA-256).
- Aucun compte, aucun mot de passe par défaut, aucun utilisateur factice n'est créé.

## Procédure de modération

1. Ouvrir `/admin/avis` et saisir le jeton.
2. Filtrer sur « En attente ».
3. Lire l'avis : refuser s'il contient une donnée personnelle ou médicale, s'il est hors sujet, injurieux ou manifestement faux.
4. Approuver, ou signaler pour y revenir plus tard.
5. « Supprimer » est définitif et demande une confirmation.

Recommandation d'usage : relever les avis une fois par jour ouvrés ; un avis publié avec deux semaines de retard n'a plus d'effet.

## Test de bout en bout

```bash
REVIEWS_ADMIN_TOKEN=local-test-token-0123456789 npm run dev
node scripts/e2e-avis.mjs
```

Le script vérifie : envoi → message de confirmation → avis invisible publiquement → présent dans la file de modération → approbation → visible publiquement. Il utilise un user-agent unique pour ne pas heurter sa propre limitation d'envoi.
