# Rapport d’audit

Projet : `concept-plan-3d-maquette` · 14/12/2026 21:41:25 · 2 min · 1 page(s) · audit standard ciblé sur /realisations (étapes : mouvement, parcours, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261214-213934-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : films d’ouverture (2), films de transition (2), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (2), liens vers la page en cours (1), changements de hauteur (1), mouvement (2), effets du plan (14)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-210517-standard | standard | toutes | toutes | 40 | 47 | 1 | échecs |
| 20261214-212453-complet-partiel | complet | toutes | fichiers, mesures, ecran | 4 | 7 | 0 | échecs |
| 20261214-213317-complet-cible-partiel | complet | /,/contact,/realisations | fichiers, mesures | 1 | 3 | 0 | échecs |
| 20261214-213828-complet-cible-partiel | complet | / | fichiers, mesures | 0 | 2 | 0 | complet |
| **20261214-213934-standard-cible-partiel** (celle-ci) | standard | /realisations | mouvement, parcours, films | 0 | 1 | 0 | complet |

## Échecs

Aucun.

## À regarder

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/realisations` — ul.rangee — rangee-qui-glisse : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /realisations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture /realisations (1366×768) : 2514 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2512 ms depuis le premier octet
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- mouvement /realisations 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /realisations 390×844 : 5 section(s) sur 5 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
