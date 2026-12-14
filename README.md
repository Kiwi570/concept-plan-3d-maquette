# Concept Plan 3D · maquette v1

Maquette du site de Concept Plan 3D, bureau d'études à Cestas (Gironde). Direction « Bleu de tirage » : fond bleu de tirage, papier calque, jaune crayon ; titres Archivo, texte Schibsted Grotesk.

Adresse prévue : https://concept-plan-3d-maquette.vercel.app

## Pages
- **Accueil** : la planche cotée (visuel 3D de Saint-Médard-en-Jalles), le moment « Quel dossier pour agrandir ? », les trois prestations, le chantier de Carbon-Blanc, la carte des réalisations, les avis, l'appel final.
- **Prestations** : rénover, étendre, surélever ; l'accompagnement en six étapes ; du plan au rendu (Montussan) ; budget et matériaux.
- **Plans et permis** : les seuils de la déclaration préalable et du permis, le dossier PCMI planche par planche, des surfaces dessinées, la FAQ.
- **Réalisations** : 13 projets filtrables, les chantiers de Carbon-Blanc et de Caudéran en photos.
- **Contact** : coordonnées, formulaire (simulé, prérempli par l'outil de l'accueil), zone d'intervention.
- **404**.

Pages du site actuel non reprises dans la v1 (disponibles en v2) : À propos, Témoignages (les avis sont sur l'accueil), Visuels 3D (repris dans Réalisations), les pages détaillées de chaque chantier.

## Le moment de l'accueil
L'outil « Quel dossier pour agrandir ? » applique les seuils de service-public.gouv.fr (fiche F36777, vérifiée le 11 décembre 2026) : déclaration préalable jusqu'à 20 m² (40 m² en zone urbaine d'un PLU si le total reste sous 150 m²), permis au-delà, architecte au-delà de 150 m² au total. La page le dit et renvoie à la mairie pour un cas précis. À relire par Concept Plan 3D avant la mise en ligne définitive.

## À fournir par le client (à compléter)
- Mentions légales : à compléter (raison sociale, forme juridique, adresse du siège, SIRET 814 547 204 00036 déjà connu, directeur de la publication).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse donnée par Vercel dans ses conditions, relue le 14 décembre 2026).
- Politique de confidentialité : à compléter.
- Assurances et qualifications : à compléter (aucune n'apparaît sur le site actuel ; rien n'a été affiché).
- Adresse postale du bureau : seule la ville (33610 Cestas) est connue.
- Horaires : aucun horaire n'est affiché faute d'information.
- Tarifs : aucun prix n'est affiché ; la phrase « chaque projet fait l'objet d'une estimation sur mesure » reprend la FAQ du site actuel.
- Présentation du dirigeant (nom, parcours, photo) : absente du site actuel, donc absente de la maquette.
- Photos : de meilleures photos des chantiers de Cestas, Villenave-d'Ornon, Camblanes-et-Meynac et Bergerac (celles du site sont petites et filigranées : affichées seulement en vignettes), et des photos finies des extensions.
- Avis clients : textes repris du site actuel en courts extraits ; vérifier le rattachement de chaque extrait à son auteur et à son projet.

## Crédits des images
- Photos, plans et visuels 3D : Concept Plan 3D (site actuel).
- Illustrations générées (Grok) : table à dessin (Plans et permis), échantillons de matériaux (Prestations), calque froissé (404). Elles portent la mention « Illustration générée », à garder sur le site final.

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher à un vrai envoi), les mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` ; pages : `source/pages/*.mjs`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## Images du site actuel
Les originaux récupérés sur le site actuel ne sont pas dans ce dossier (118 Mo) : ils sont sur le Mac, dans `~/Downloads/concept-plan-3d-recu`. Pour refaire les images, les recopier dans `recu/site/concept-plan-3d-recu/`, puis lancer `node <bibliothèque>/images/produire.mjs plan-images.json`. Les images Grok et les vignettes recadrées sont dans `recu/`.
