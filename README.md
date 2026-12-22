# Site de Décroissance Outaouais (ébauche)

Voir le site : https://etienne-lefebvre.github.io/decroissance-outaouais/

Cette ébauche sert à s'entendre sur le contenu et l'apparence. Le site final sera dans WordPress. Le lien « Voir les questions à régler », en haut de chaque page, affiche ce qu'il reste à décider, à l'endroit concerné. Les moteurs de recherche sont priés de ne pas indexer le site.

## Changer les activités

Tout est dans le fichier `evenements.js`. Copiez un bloc existant, changez les valeurs et enregistrez. L'accueil et le calendrier se mettent à jour, et les activités passées changent de section toutes seules.

Si l'heure ou le lieu manque, laissez simplement le champ de côté. Pour une activité de plusieurs jours, ajoutez `jusquau`. Les séances de l'UPop sont aussi dans le fichier `cours.js` du site de l'UPop : il faut les changer aux deux endroits.

Pour voir le site comme il sera à une autre date, ajoutez `?aujourdhui=2027-03-10` à la fin de l'adresse.

## Passer à WordPress

| Dans l'ébauche | Dans WordPress |
|---|---|
| `index.html`, `a-propos.html`, `calendrier.html`, `s-impliquer.html` | Quatre pages, une section de l'ébauche par bloc « Groupe » |
| En-tête et pied de page | Parties du modèle, modifiées une seule fois pour tout le site |
| `evenements.js` | Un agenda Google partagé et intégré, ou une extension de calendrier |
| Couleurs et polices de `DESIGN.md` | Réglages « Styles » du thème |
| La spirale de l'accueil (`site.js`) | Un petit bloc de code, ou une image si on veut rester simple |
| La constellation des comités (`s-impliquer.html`) | Un bloc « HTML personnalisé », ou une image avec un texte de remplacement |
| Bandeau et notes d'ébauche | À supprimer |

À prévoir avant le transfert :

1. Choisir un hébergement WordPress. Le nom de domaine decroissance-outaouais.org est déjà réservé, mais il faut aussi un hébergement pour le site.
2. Répondre aux questions affichées dans l'ébauche.
3. Obtenir des photos des activités, si on veut en montrer.
4. Retirer la consigne `noindex` pour que le site soit trouvable.

## Provenance

La définition, la mission, les objectifs, les activités, la constellation et l'explication du logo viennent du document global d'octobre 2026, un peu raccourcis. Le slogan, le paragraphe sur les « utopies réelles » et une partie des niveaux de participation viennent des pages publiques Yapla et Praxis du groupe. Le logo est une création de Maya Sylvestre, © 2025-2026. Les polices Sansita et Alegreya Sans sont sous licence libre SIL Open Font License.
