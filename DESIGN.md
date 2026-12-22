---
name: Décroissance Outaouais
description: La saison du groupe, enroulée comme une coquille d'escargot
colors:
  fougere: "#1b6646"
  fougere-nuit: "#0e3a28"
  feuille: "#6fc096"
  escargot: "#d9a67c"
  escargot-pale: "#efcfb2"
  ocean: "#24618f"
  ocean-pale: "#a9d1ec"
  glace: "#e4f1ea"
  encre: "#0c1b14"
typography:
  display:
    fontFamily: "Sansita, Georgia, serif"
    fontSize: "clamp(2.7rem, 5.7vw, 5.4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Sansita, Georgia, serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1.04
  body:
    fontFamily: "Alegreya Sans, Trebuchet MS, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
components:
  button-primary:
    backgroundColor: "{colors.escargot}"
    textColor: "{colors.encre}"
    padding: "0.72em 1.35em 0.78em"
  button-primary-hover:
    backgroundColor: "{colors.escargot-pale}"
---

## Overview
Tout vient du logo : l'escargot, sa feuille de fougère et la Terre qu'il porte. L'accueil montre la saison en spirale. Les activités passées sont au centre, et les cases grandissent vers l'avenir.

## Colors
- Chaque section est un aplat d'une seule couleur, sur toute la largeur.
- Une couleur par type d'activité, partout : escargot pour le cercle de lecture, océan pâle pour l'UPop, feuille pour les partenaires. Le blanc marque la prochaine activité, et le fougère nuit les activités passées. Une légende l'explique sous la spirale.
- Texte blanc sur fougère, fougère nuit et océan. Texte encre sur tout le reste.

## Typography
Sansita 800 pour les titres et les dates. Alegreya Sans 400 et 700 pour le reste. Les lignes de texte font au plus 41 rem.

## Layout
Titre à gauche, texte à droite. Une seule colonne sous 900 px. L'espace vertical des sections est `clamp(3.75rem, 8vw, 7rem)`.

## Shapes
- Bord ondulé entre les sections, comme celui de la feuille du logo.
- Contours encre de 2,5 à 4 px, légèrement irréguliers. Les pastilles de date sont des galets, jamais des cercles parfaits.

## Components
- **Coquille** : 14 cases au plus, 11 sur téléphone, avec le mois écrit au long. Chaque case mène à l'activité dans le calendrier. Le survol et le clavier affichent le détail à gauche.
- **Activité** : pastille de date, titre, moment, lieu, personnes invitées, liens.
- **Niveaux** : trois galets de plus en plus grands.
- **Constellation** : un galet par comité dans un cercle pointillé, sur fougère nuit. La coordination est blanche et plus grande. Les chiffres 1, 2 et 3 renvoient aux niveaux.

## Do's and Don'ts
- Garder le logo tel quel, sur fond glace.
- Ne pas ajouter d'ombres portées, de dégradés ni de cartes en grille.
- Ne pas utiliser la couleur seule : le type d'activité est aussi écrit.
