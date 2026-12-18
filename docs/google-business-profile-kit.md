# Google Business Profile — kit prêt à publier (lot 2.4)

Date : 18 décembre 2026. Document de préparation : **aucune fiche n'a été créée, aucune action sur un compte Google n'a été effectuée.**

## 1. Constat du 18/12/2026

- Recherches publiques FR et AR (« TAMUDA INJAD ambulance Tétouan », « شركة تمودة إنجاد تطوان ») : aucune fiche Google Business Profile identifiable. Les résultats renvoient des publications Facebook de comptes personnels et des entreprises d'autres villes.
- C'est un **constat de recherche**, pas une preuve d'absence : la fiche peut exister sans être visible publiquement, ou être rattachée à un autre nom. La vérification définitive se fait dans Google Maps en étant connecté au compte Google de l'entreprise.
- À vérifier aussi : recherche par le nom exact, par les trois numéros de téléphone et par l'adresse, sur Google Maps et dans la recherche Google (« TAMUDA INJAD », « TAMUDA INJAD Tétouan »).

## 2. NAP exact (identique au site et au JSON-LD)

| Champ | Valeur |
| --- | --- |
| Nom | **TAMUDA INJAD** (sans mot-clé ajouté) |
| Adresse | Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030, Maroc |
| Téléphone principal (recommandé) | +212 667 082 907 |
| Autres téléphones | +212 539 962 323 ; +212 539 965 656 |
| Site web | https://ambulancetamuda.vercel.app/ |
| E-mail | tamuda.injad@gmail.com |
| Horaires | 24h/24, 7j/7 (tous les jours ; JSON-LD `00:00`–`23:59`) |
| Zone desservie | Tétouan seule |

Remarques :
- Le code postal 93030 et les coordonnées GPS 35.567056, -5.370667 viennent de la propriétaire (lot 2.1) ; leur provenance officielle et le point d'entrée exact restent à confirmer (voir `docs/validation-metier-phase2.md`). Dans la fiche, saisir **le même code postal** et placer le repère **sur la porte de l'immeuble** une fois confirmée.
- Si une fiche existante porte une adresse ou un téléphone différent (par exemple un des numéros vus sur Facebook), la corriger vers ces valeurs **uniquement après confirmation écrite** de l'entreprise.

## 3. Catégorie

- **Catégorie principale proposée** : « Service d'ambulance » (à choisir dans la liste proposée par Google ; équivalent arabe selon l'interface).
- Catégorie secondaire : ne rien ajouter tant qu'une catégorie exacte et vraie n'est pas proposée par Google. Ne pas utiliser de catégorie qui laisserait croire à un service public d'urgence (hôpital, SAMU, Protection civile).
- Nom : **ne jamais** mettre de mots-clés dans le nom (« Ambulance Tétouan » interdit par les règles Google et déjà acté sur le site).

## 4. Description FR (à coller, 750 caractères max)

Proposition (511 caractères) :

> Entreprise de transport sanitaire à Tétouan. Cinq prestations annoncées : transport sanitaire, intervention 24h/24 et 7j/7, accompagnement médical, transfert hospitalier, urgences et secours. Siège : Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan 93030. Trois numéros : +212 667 082 907, +212 539 962 323, +212 539 965 656. E-mail : tamuda.injad@gmail.com. TAMUDA INJAD est une entreprise privée, distincte des secours publics : en urgence vitale, appelez le 15 (Protection civile) ou le 141 (SAMU).

## 5. Description AR (à coller si une version arabe est ajoutée)

> شركة نقل صحي بتطوان. خمس خدمات معلَنة: النقل الصحي، التدخل 24 ساعة/24 و7 أيام في الأسبوع، المرافقة الطبية، النقل بين المؤسسات الاستشفائية، الحالات الطارئة والإنقاذ. العنوان: شارع الحسن الثاني، عمارة متلسي، رقم 2، حي رياض وشاك، تطوان 93030. ثلاثة أرقام: ‎+212 667 082 907، ‎+212 539 962 323، ‎+212 539 965 656. البريد الإلكتروني: tamuda.injad@gmail.com. TAMUDA INJAD شركة خاصة، تختلف عن خدمات الإنقاذ العمومية: في حالة طارئة تهدد الحياة اتصلوا بالرقم 15 (الوقاية المدنية) أو 141 (المساعدة الطبية المستعجلة).

## 6. Services à cocher (les cinq du site, rien de plus)

1. Transport sanitaire
2. Intervention 24h/24 – 7j/7
3. Accompagnement médical
4. Transfert hospitalier
5. Urgences et secours

Aucun service supplémentaire, aucun tarif, aucune fourchette de prix, aucun délai.

## 7. Zone et attributs

- **Zone de service** : Tétouan uniquement (rayon ou zone autour de la ville à définir selon les options Google ; ne pas inclure Martil, M'diq ou Fnideq comme zones desservies — leur couverture est « au cas par cas, sans zone garantie »).
- **Attributs** : n'activer que ceux qui sont vrais et confirmés (par exemple « Rendez-vous en ligne » : non ; « Accessible en fauteuil roulant » : non vérifié). En cas de doute, ne rien cocher.
- **Langues** : français et arabe.

## 8. Photos réelles à utiliser (fichiers du site, dossier `/photos/`)

| Usage Google | Fichier |
| --- | --- |
| Photo principale / couverture | `ambulance-devant-agence.jpg` |
| Extérieur du local | `agence-tamuda.jpg`, `agence-vue-aerienne.jpg` |
| Véhicules | `cortege-ambulances-aerien.jpg`, `ambulances-file-rue.jpg`, `ambulance-marquage-arabe.jpg` |
| Équipe | `equipe-et-ambulances.jpg` |
| Intérieur / matériel (sans patient) | `cabine-ambulance-interieur.jpg`, `brancard-ambulance.jpg`, `sac-urgences-ouvert.jpg` |

Règles : uniquement des photos fournies par l'entreprise ; aucune image générique, aucun texte ajouté sur la photo, aucun visage ajouté. Les photos de personnes de l'équipe restent celles fournies par le client.

## 9. Procédure (dans l'ordre)

1. **Vérifier l'existence** dans Google Maps avec le compte Google de l'entreprise : recherche par nom, par téléphone, par adresse. Regarder aussi les suggestions « Cet établissement est-il le vôtre ? ».
2. **Si une fiche existe** : la revendiquer (« Revendiquer cet établissement ») ; ne pas en créer une seconde. Si elle est gérée par un tiers ou un ancien compte, suivre la procédure de transfert de propriété de Google.
3. **Si aucune fiche n'existe** : créer l'établissement avec le compte Google de l'entreprise, en saisissant le NAP du §2, la catégorie du §3, la description du §4 (ou §5), les services du §6 et la zone du §7.
4. **Vérification** : Google peut demander une vérification vidéo (extérieur du local, enseigne, véhicule, documents) ou une vérification par téléphone/carte postale. C'est **une étape de hamza** (compte Google, caméra/entreprise sur place) ; rien ne peut être vérifié depuis le sandbox.
5. **Après validation de la fiche** : ajouter l'URL de la fiche dans `sameAs` du JSON-LD FR et AR (`src/lib/site.ts`, `src/lib/content-ar.ts`) sur une branche dédiée, avec tests et Preview.
6. **Contrôle final** : comparer champ par champ fiche ↔ site ↔ JSON-LD (nom, adresse, code postal, téléphones, horaires, zone, site web).

## 10. Contrôle de cohérence (fiche = site = JSON-LD)

| Élément | Fiche Google | Site / JSON-LD |
| --- | --- | --- |
| Nom | TAMUDA INJAD | TAMUDA INJAD |
| Adresse | Avenue Hassan II, Imm. Mtalssi, N° 2, Riad Ouchak, Tétouan | idem |
| Code postal | 93030 | `postalCode` 93030 |
| GPS | repère sur l'entrée de l'immeuble (à confirmer) | 35.567056, -5.370667 |
| Téléphones | 3 numéros, mobile en premier | 3 numéros identiques |
| E-mail | tamuda.injad@gmail.com | idem |
| Horaires | 24h/24, 7j/7 | 7 jours 00:00–23:59 |
| Zone | Tétouan | `areaServed` Tétouan |
| Services | 5 services | `hasOfferCatalog` 5 offres |
| Site web | https://ambulancetamuda.vercel.app/ | canonicals du site |

## 11. Interdits

- Pas de faux avis, pas de demande d'avis rédigée à la place d'un client (Phase 4 pour une collecte honnête d'avis réels).
- Pas de mots-clés dans le nom, pas de description avec tarif, délai, certification, équipement ou zone non confirmés.
- Pas de doublon : une seule fiche pour l'entreprise.
- Pas de création de compte Google au nom de l'entreprise depuis le sandbox.
- Aucune modification de la fiche sans accord de hamza.

## 12. Ce qui reste à faire (côté hamza)

- Se connecter avec le compte Google de l'entreprise et confirmer l'existence ou l'absence de fiche.
- Créer ou revendiquer la fiche, faire la vérification demandée par Google.
- Valider les textes FR/AR, les photos et la zone.
- Communiquer l'URL de la fiche pour l'ajout dans `sameAs`.
