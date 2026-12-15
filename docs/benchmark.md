# Benchmark concurrentiel — ambulance et transport sanitaire à Tétouan

Relevé du 15 décembre 2026. Concurrents **réels**, trouvés par recherche web sur « ambulance Tétouan transport sanitaire », puis inspectés page par page (HTML servi, en-têtes, données structurées). Aucun concurrent n'est inventé, aucune donnée de trafic n'est estimée : seules les informations publiquement vérifiables sont consignées.

## Le tableau

| Concurrent | URL inspectée | Positionnement affiché | Title | Meta description | H1 dans le HTML servi | JSON-LD | hreflang | Canonical |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Express Ambulance | `expressambulance.ma/ambulance-tétouan` | ambulance 24/7 + transport médicalisé national | « Express Ambulance - Service d'Ambulance Professionnel au Maroc » | absente | absent | 0 bloc | 0 | absent |
| SOS Ambulances | `sosambulances.ma/ambulance-privee-tetouan/` | ambulance privée, mise en avant du numéro dans le title | « Ambulance privée Tétouan \| TÉL: 06 64 54 40 10 » | présente, orientée Tétouan | absent | 1 bloc | 0 | présent |
| SOS Tétouan | `sostetouan.ma` | assistance médicale à domicile 24/7 (consultations), Tétouan, M'diq, Martil | « SOS Tétouan - Assistance médicale 24h/7j à domicile » | présente | présent, promesse de délai « moins de 15 min » | 1 bloc | 2 | présent |
| Service Ambulance Tanger | `serviceambulancetanger.ma/ambulance-tetouan/` | page ville depuis une base à Tanger | « Ambulance Tetouan – Service d'Ambulance Privée 24h/24 et 7j/7 » | présente | absent | 1 bloc | 0 | présent |
| Omnidoc | `omnidoc.ma/ambulance-maroc/` | annuaire/réseau national | « Ambulance au Maroc : Transport Médicalisé 24/7 dans Votre Ville » | présente | présent | 5 blocs | 0 | présent |

Ce que ces pages disent d'elles-mêmes, tel quel : Express Ambulance annonce du transport médicalisé vers Casablanca et Rabat et un numéro d'urgence ; SOS Ambulances met son téléphone dans le title et parle d'une « flotte moderne » et d'« équipements médicaux de pointe » ; SOS Tétouan annonce une consultation à domicile « en moins de 15 min » ; Service Ambulance Tanger se présente comme basé à Tanger et couvre Tétouan ; Omnidoc se présente comme un réseau national.

## Où TAMUDA INJAD se situe

| Critère | TAMUDA INJAD (après ce travail) | Les cinq pages relevées |
| --- | --- | --- |
| Title unique et descriptif | 29 pages, un title par page | 1 page sur 5 a un title réellement localisé (SOS Ambulances) |
| Meta description | sur toutes les pages | absente chez Express Ambulance |
| H1 | un seul H1 par page, sur toutes les pages | absent sur 3 pages sur 5 |
| Canonical | sur toutes les pages | absent chez Express Ambulance |
| hreflang FR/AR | `fr-MA` / `ar-MA` / `x-default` sur 10 paires de pages | 2 balises chez SOS Tétouan, 0 ailleurs |
| Données structurées | LocalBusiness + EmergencyService, WebSite, WebPage, Service, BreadcrumbList, FAQPage, Article | 0 à 5 blocs, sans modèle local complet |
| Version arabe | site complet /ar (9 pages) | aucune page arabe relevée chez les concurrents inspectés |
| Avis clients | section avec modération, aucun avis inventé | non relevé sur les pages inspectées |
| Poids de la page d'accueil | 3,3 Mo (mobile, 4G lente) | non mesuré ici ; Omnidoc sert une page de 559 Ko de HTML |

Les concurrents qui apparaissent le mieux placés sur la requête locale ne sont pas les plus solides techniquement : deux des cinq pages n'ont ni H1 ni canonical. La marge de progression de TAMUDA INJAD est donc réelle, à condition de produire du contenu local et de publier de vrais avis.

## Ce que ces concurrents font et que TAMUDA INJAD ne fait pas (encore)

1. **Ils mettent le téléphone dans le title** (« TÉL: 06 64 54 40 10 »). Efficace pour le clic, au prix d'un title moins propre. Piste à tester : un title du type « Ambulance Tétouan 24h/24 — 0667 082 907 » sur la page d'accueil, à comparer sur quatre semaines.
2. **Ils promettent des délais** (« moins de 15 min »). TAMUDA INJAD ne peut pas copier cela sans un engagement écrit de l'entreprise ; c'est précisément ce que l'audit interdit d'inventer.
3. **Ils couvrent plusieurs villes par des pages dédiées.** TAMUDA INJAD en a trois (Martil, M'diq, Fnideq) — à confirmer avant d'aller plus loin.
4. **Ils se présentent comme « première société » ou « équipements de pointe ».** Ces affirmations ne sont pas vérifiables ; le site de TAMUDA INJAD ne les reprend pas.

## Ce que TAMUDA INJAD fait mieux

- Une **version arabe complète**, avec RTL, hreflang croisés et JSON-LD arabes : aucun concurrent inspecté n'en a.
- Un **discours de sécurité** explicite : distinction avec les secours publics (15 / 141), aucun délai ni tarif promis, aucune certification affichée. C'est un avantage de confiance, et un avantage pour les moteurs génératifs qui citent les sources prudentes.
- Des **données structurées complètes** et cohérentes : un seul `@id` d'entreprise réutilisé par les `Service` et les `WebPage`.

## Limites de ce benchmark

- Cinq pages inspectées, pas cinq entreprises exhaustives : `telecontact.ma` recense deux professionnels à Tétouan, d'autres acteurs existent uniquement sur Facebook (par exemple « Rogoz Assistance Tétouan », vu dans les résultats) et ne sont pas auditables de la même façon.
- Aucune donnée de position réelle : sans Search Console, on ne sait pas qui est premier sur « ambulance Tétouan ».
- Les mesures de poids et de vitesse n'ont été faites que pour TAMUDA INJAD ; comparer les concurrents demanderait la même campagne de mesure.
