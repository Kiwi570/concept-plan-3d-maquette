# Rapport d’audit

Projet : `concept-plan-3d-maquette` · 14/12/2026 21:30:32 · 6 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261214-212453-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **7**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261214-210517-standard | standard | toutes | toutes | 40 | 47 | 1 | échecs |
| **20261214-212453-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 4 | 7 | 0 | échecs |

## Échecs

### texte coupé (2)

- **texte coupé** — `/` — div.conteneur.carte-grille > div.carte-cadre:nth-of-type(1) > svg.carte > text.carte-nom.carte-nom--ocean:nth-of-type(1) — coupé par section#realisations > div.conteneur.carte-grille > div.carte-cadre:nth-of-type(1) > svg.carte _(844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +24)_
- **texte coupé** — `/contact` — aside > div.zone-carte > svg.carte > text.carte-nom.carte-nom--ocean:nth-of-type(1) — coupé par div.conteneur.contact-grille > aside > div.zone-carte > svg.carte _(844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +24)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/contact` — section#formulaire > div.conteneur.contact-grille > aside > p « Depuis Cestas : Pessac, Mérignac, Canéjan, Léognan » — avec aside > div.zone-carte > svg.carte > text.carte-nom.carte-nom--ocean:nth-of-type(1) _(844×390 normal, 768×1024 normal, 1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, +21)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/realisations` — section#debut > div.r-ouv-texte > p.p-actions:nth-of-type(3) > span.ouv-info « Chantiers datés de 2021 à 2025 » _(1000×560 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (6)

- **section sans visuel** — `/` — section#avis « AVIS CLIENTS « Notre permis du premier coup » Onze » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/plans-permis` — section#seuils « Ce que dit la règle Tout dépend de la surface créé » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/plans-permis` — section#faq « Vos questions Qu'est-ce qui distingue Concept Plan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/plans-permis` — section#appel « Un terrain, une idée ? Envoyez-nous l'adresse du p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/prestations` — section#etapes « L'ACCOMPAGNEMENT Six étapes, un seul interlocuteur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/realisations` — section#appel « Votre projet sera le prochain. Une extension, un é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 36 min de travail pour 35 min de budget, 31 min d’attente de l’utilisateur.
- Journal : « construction : le moment de l'accueil » 19 min pour 15 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /plans-permis : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/contact,/realisations --seulement=fichiers,mesures
```
