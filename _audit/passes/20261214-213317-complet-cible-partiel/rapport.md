# Rapport d’audit

Projet : `concept-plan-3d-maquette` · 14/12/2026 21:36:09 · 3 min · 3 page(s) · audit complet ciblé sur /,/contact,/realisations (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261214-213317-complet-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **3**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (117), balayage (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-210517-standard | standard | toutes | toutes | 40 | 47 | 1 | échecs |
| 20261214-212453-complet-partiel | complet | toutes | fichiers, mesures, ecran | 4 | 7 | 0 | échecs |
| **20261214-213317-complet-cible-partiel** (celle-ci) | complet | /,/contact,/realisations | fichiers, mesures | 1 | 3 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — svg.carte > g.carte-chantier:nth-of-type(11) > g.carte-point > text — avec svg.carte > g.carte-chantier:nth-of-type(14) > g.carte-point > text _(2560×1440 sansWebgl)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (2)

- **section sans visuel** — `/` — section#avis « AVIS CLIENTS « Notre permis du premier coup » Onze » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/realisations` — section#appel « Votre projet sera le prochain. Une extension, un é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 36 min de travail pour 35 min de budget, 31 min d’attente de l’utilisateur.
- Journal : « construction : le moment de l'accueil » 19 min pour 15 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
