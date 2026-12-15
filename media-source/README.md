# Médias sources (non servis)

Ce dossier n'est **pas** dans `public/` : son contenu n'est donc jamais déployé
ni servi par le site. Il n'est pas versionné non plus.

## Vidéo d'accueil

Le fichier fourni par l'entreprise — 1920×1080, 60 i/s, 21,5 Mbit/s,
**141 Mo** pour 55 secondes — dépasse la limite de 100 Mo par fichier de
GitHub. Il n'est donc pas stocké dans le dépôt : il reste dans les archives de
l'entreprise (et une copie de travail hors dépôt).

Les versions servies, générées avec ffmpeg depuis ce fichier source :

| Fichier servi | Taille | Usage |
| --- | --- | --- |
| `public/videos/tamuda-injad-720.mp4` | 6,8 Mo | écran ≥ 768 px |
| `public/videos/tamuda-injad-480.mp4` | 3,3 Mo | écran < 768 px |

(ces deux fichiers passent par Git LFS, voir `.gitattributes`)

Commandes utilisées (aucun recadrage, même montage, même durée) :

```bash
ffmpeg -y -i tamuda-injad-original-1080p60.mp4 -an \
  -vf "fps=30,scale=1280:-2,hqdn3d=3:3:6:4" \
  -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p \
  -movflags +faststart -profile:v high -level 4.0 public/videos/tamuda-injad-720.mp4

ffmpeg -y -i tamuda-injad-original-1080p60.mp4 -an \
  -vf "fps=30,scale=854:-2,hqdn3d=3:3:6:4" \
  -c:v libx264 -preset slow -crf 32 -pix_fmt yuv420p \
  -movflags +faststart -profile:v main -level 3.1 public/videos/tamuda-injad-480.mp4
```

La piste audio est retirée : la vidéo est lue en `muted`. À 30 i/s et 55 s, le
fichier desktop pèse 6,8 Mo au lieu de 141 Mo. Une version courte (10–15 s en
boucle) demanderait l'accord de l'entreprise sur le montage : ce n'est pas fait
ici.
