# Médias sources (non servis)

Ce dossier n'est **pas** dans `public/` : son contenu n'est donc jamais déployé
ni servi par le site. Il n'est pas versionné non plus.

## Vidéo d'accueil

Le fichier fourni par l'entreprise — 1920×1080, 60 i/s, 21,5 Mbit/s,
**141 Mo** pour 55 secondes — dépasse la limite de 100 Mo par fichier de
GitHub. Il n'est donc pas stocké dans le dépôt : il reste dans les archives de
l'entreprise (et une copie de travail hors dépôt).

Les versions servies, générées avec ffmpeg depuis ce fichier source :

| Fichier servi | Taille | Durée | Usage |
| --- | --- | --- | --- |
| `public/videos/tamuda-injad-720.mp4` | 1,4 Mo | 12 s | écran ≥ 768 px |
| `public/videos/tamuda-injad-480.mp4` | 678 Ko | 12 s | écran < 768 px |

(ces deux fichiers passent par Git LFS, voir `.gitattributes`)

**Boucle courte du 18 décembre 2026** : avec l'accord de l'entreprise, la vidéo
servie est devenue une boucle de 12 secondes — le passage 0–12 s du même
montage, sans recadrage. Elle a été extraite des versions 720p et 480p
précédemment générées avec les mêmes réglages (la source 1080p d'origine n'était
pas présente dans l'environnement de travail). Les fichiers complets de 55 s
restent dans les archives de l'entreprise.

Commandes utilisées (aucun recadrage, même montage ; `-ss 0 -t 12` pour la
boucle) :

```bash
ffmpeg -y -ss 0 -t 12 -i tamuda-injad-original-1080p60.mp4 -an \
  -vf "fps=30,scale=1280:-2,hqdn3d=3:3:6:4" \
  -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p \
  -movflags +faststart -profile:v high -level 4.0 public/videos/tamuda-injad-720.mp4

ffmpeg -y -ss 0 -t 12 -i tamuda-injad-original-1080p60.mp4 -an \
  -vf "fps=30,scale=854:-2,hqdn3d=3:3:6:4" \
  -c:v libx264 -preset slow -crf 32 -pix_fmt yuv420p \
  -movflags +faststart -profile:v main -level 3.1 public/videos/tamuda-injad-480.mp4
```

La piste audio est retirée : la vidéo est lue en `muted`. En boucle de 12 s à
30 i/s, le fichier desktop pèse 1,4 Mo (678 Ko pour le 480p) au lieu de 141 Mo
pour la source d'origine.
