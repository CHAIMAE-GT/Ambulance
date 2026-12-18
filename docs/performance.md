# Performance et Core Web Vitals

Mesures du 15 décembre 2026, page d'accueil, profil mobile (390 × 844, DPR 3), réseau limité à 1,6 Mbit/s en réception et 150 ms de latence, processeur ralenti ×4 — soit un profil proche du « 4G lente » utilisé par les Core Web Vitals.

Outil : `scripts/measure-cwv.mjs` (Playwright + Chromium, `PerformanceObserver` pour LCP / CLS / FCP, comptage des octets par réponse). Deux passes, médiane retenue.

## Avant / après

| Indicateur | Avant (site en ligne, commit `54d752c`) | Après (build de la branche) | Écart |
| --- | --- | --- | --- |
| LCP | **4 816 ms** | **2 196 ms** | −54 % |
| FCP | 1 696 ms | 632 ms | −63 % |
| CLS | 0,017 | 0,017 | inchangé |
| Poids transféré | **141,16 Mo** | **3,29 Mo** | −97,7 % |
| Requêtes | 17 | 23 | +6 |

Page service (`/services/transport-sanitaire`), même profil :

| Indicateur | Avant | Après |
| --- | --- | --- |
| LCP | 3 020 ms | 2 504 ms |
| FCP | 1 576 ms | 636 ms |
| CLS | 0,002 | 0,002 |

Réserve de lecture : la mesure « avant » traverse Internet jusqu'à Vercel, la mesure « après » tourne sur un serveur local sans latence réseau. L'écart de poids (141 Mo → 3,3 Mo) et le FCP ne dépendent pas de cette différence ; l'écart de LCP est donc un minimum.

## Ce qui a changé

1. **Vidéo d'accueil** — source 1080p60 à 21,5 Mbit/s (141 Mo) remplacée par deux fichiers générés depuis la même source, même montage : `tamuda-injad-720.mp4` pour les écrans ≥ 768 px et `tamuda-injad-480.mp4` en dessous. **Mise à jour du 18 décembre 2026 (accord de l'entreprise)** : boucle de 12 s (passage 0–12 s, sans recadrage) — 1,4 Mo en 720p et 678 Ko en 480p au lieu de 6,8 Mo et 3,3 Mo ; mesure locale mobile : transfert 3,29 → 0,71 Mo, LCP inchangé (2 240 → 2 252 ms). Audio retiré (la vidéo est `muted`). `preload="none"` et affiche (`poster`) servie immédiatement : la vidéo ne bloque plus le premier rendu.
2. **Le fichier source n'est plus déployé** : déplacé dans `media-source/` (hors `public/`), avec la commande ffmpeg documentée.
3. **Polices** — `@import` Google Fonts retiré de `src/styles.css`, chargement par `<link>` avec `preconnect` conservé : un aller-retour bloquant en moins.
4. **Cache et en-têtes** — `vercel.json` : `immutable` un an sur `/assets`, 30 jours sur `/photos` et `/videos`, `Permissions-Policy` et `media-src` ajoutés à la CSP.

## Ce qui reste à faire, avec l'accord de l'entreprise

- **Captures plus légères** : les photos du dossier `public/photos` pèsent 5,4 Mo au total ; les convertir toutes en WebP ≤ 100 Ko et fixer `width`/`height` partout supprimerait les derniers décalages de mise en page.
- **Préchargement de l'image LCP** : sur les pages service, l'image d'en-tête peut recevoir `fetchpriority="high"` de façon systématique (déjà le cas sur les pages villes et services via `ServiceBody`).

## Comment re-mesurer

```bash
npm run build
npm run preview            # http://127.0.0.1:8081
node scripts/measure-cwv.mjs http://127.0.0.1:8081/ 3
```

Une fois le site déployé en Preview, la même commande sur l'URL Vercel donne la mesure de référence à comparer avec PageSpeed Insights.

## Photos ajoutées le 17 décembre 2026

Dix photos fournies par l'entreprise (vues aériennes de la ville et du siège, ambulances, équipe, brancard, conducteur) ont été ajoutées au site :

- format 1600 × 900, WebP (qualité 72) servi en priorité via `SmartImg`, JPEG (qualité 78) en repli ; 10 fichiers WebP = 1,2 Mo au total (52 à 180 Ko, moyenne 123 Ko), JPEG = 2,2 Mo en repli ;
- plaques minéralogiques lisibles floutées avant publication ; légendes et textes alternatifs FR/AR dans `src/lib/gallery.ts` (test : `src/lib/gallery.test.ts`) ;
- carrousels en chargement paresseux (`loading="lazy"`, `decoding="async"`), conteneur `aspect-video` et dimensions 1600 × 900 fixées : aucun décalage de mise en page ;
- mesure locale de l'accueil après ajout : LCP 2 252 ms, CLS 0,017, transfert 3,29 Mo, 25 requêtes (inchangé par rapport à la mesure précédente, les photos du carrousel restant hors du premier écran et chargées à la demande).

## Deuxième série de photos — 17 décembre 2026

Neuf photos supplémentaires (habitacle, matériel, file d'ambulances, vues aériennes du siège ; la dixième pièce jointe était identique à `ambulance-marquage-arabe.jpg` déjà en ligne) ont été converties dans les mêmes conditions : 1600 × 900, WebP qualité 72 (64 pour les deux vues aériennes), JPEG qualité 78 en repli. Poids : 9 fichiers WebP = 0.84 Mo (32 à 234 Ko, moyenne 95 Ko), JPEG = 1.54 Mo. Elles enrichissent les carrousels d'accueil (8 images), d'À propos (8 + 6 pour le matériel) et de Zone d'intervention (6), remplacent les illustrations non contractuelles des pages services FR/AR par des photos réelles de l'entreprise, et illustrent l'article « Accompagner un proche ». Plaque lisible d'une ambulance floutée sur la photo de file en rue.
