/* CALENDRIER DE DÉCROISSANCE OUTAOUAIS (mise à jour : 21 décembre 2026)
   C'est le seul fichier à modifier pour changer les activités.
   Les activités passées se rangent toutes seules sous « Activités passées ».

   date   : AAAA-MM-JJ  (ou AAAA-MM si le jour n'est pas encore choisi)
   jusquau : dernier jour, pour une activité qui dure plusieurs jours
   type   : "cercle", "upop" ou "partenaire" (toute autre activité)
   cours  : pour l'UPop, le nom du cours dans cours.js, pour créer le lien vers sa page
   Les autres champs sont facultatifs, même debut, fin et lieu si l'information manque. */
const TROQUET = "Le Troquet, 41 rue Laval, Gatineau (secteur Hull)";
const DERIVE = "À la Dérive, 1015 rue Jacques-Cartier, Gatineau (secteur Gatineau)";
const MONTCLAIR = "17 boulevard Montclair, Gatineau (secteur Hull)";

window.EVENEMENTS = [
  { date: "2026-10-19", type: "upop", cours: "se-nourrir",
    titre: "Se nourrir en Outaouais, séance 1 : portrait partiel du système alimentaire industriel", lieu: TROQUET,
    facebook: "https://www.facebook.com/events/1747973949839874" },
  { date: "2026-10-26", type: "upop", cours: "se-nourrir",
    titre: "Se nourrir en Outaouais, séance 2 : le gaspillage, la faim et le droit à l’alimentation", lieu: TROQUET,
    facebook: "https://www.facebook.com/events/4652282441672737" },
  { date: "2026-11-02", debut: "19:00", fin: "21:00", type: "upop", cours: "se-nourrir",
    titre: "Se nourrir en Outaouais, séance 3 : solutions de production locale et écologique",
    note: "Un système alimentaire local, pour tous et en harmonie avec l’environnement.",
    avec: "Léa Birochau, Maxime Lelièvre et Noémie Lebrun", lieu: TROQUET,
    agenda: "https://calendar.app.google/7g4MKfjFwxKpjtVk7",
    facebook: "https://www.facebook.com/share/1D2xo31hTS/" },
  { date: "2026-11-21", debut: "16:00", fin: "20:00", type: "partenaire",
    titre: "Ciné-causerie 2026 : La richesse des ordures",
    note: "Mères au front Outaouais. Formule 5 à 7 avec nourriture, breuvage et coin pour enfants.",
    lieu: "150 boulevard des Trembles, Gatineau (secteur Hull)",
    billets: "https://www.zeffy.com/fr-CA/ticketing/cine-causerie-2026-la-richesse-des-ordures",
    facebook: "https://www.facebook.com/events/1633081715157851" },
  { date: "2026-11-25", debut: "19:00", fin: "21:00", type: "upop", cours: "bien-etre",
    titre: "Économie du bien-être, séance 1 : introduction et fondements",
    avec: "Andrew Gibson, Julie Martineau et Mathieu Charron", lieu: TROQUET,
    agenda: "https://calendar.app.google/sF8ENBcezeRKdiZo7",
    facebook: "https://www.facebook.com/events/1770689224422660/" },
  { date: "2026-11-26", debut: "18:30", fin: "20:30", type: "cercle",
    titre: "Cercle de lecture", lieu: MONTCLAIR,
    agenda: "https://calendar.app.google/YeeKGsqWBxxgXDhX6",
    facebook: "https://www.facebook.com/events/2620945511688019" },
  { date: "2026-12-02", debut: "19:00", fin: "21:00", type: "upop", cours: "bien-etre",
    titre: "Économie du bien-être, séance 2 : applications régionales et économie sociale",
    avec: "Jean-Sébastien Caron de Montigny et Lynda Gagnon", lieu: TROQUET,
    agenda: "https://calendar.app.google/MSqgdoVzRdZZsb1n9",
    facebook: "https://www.facebook.com/events/2583763705464496/" },
  { date: "2026-12-07", debut: "19:00", fin: "21:00", type: "upop", cours: "bien-etre",
    titre: "Économie du bien-être, séance 3 : travail non rémunéré et mobilisation",
    avec: "Marianne Pertuiset-Ferland et Yannick Beaudoin", lieu: TROQUET,
    agenda: "https://calendar.app.google/VPB3Nh6iMnVPeJfP8",
    facebook: "https://www.facebook.com/events/1126555209785808" },
  { date: "2026-12-16", debut: "18:30", fin: "20:30", type: "cercle",
    titre: "Cercle de lecture", lieu: MONTCLAIR,
    agenda: "https://calendar.app.google/Lq5XQaCS9R5UQhgZA",
    facebook: "https://www.facebook.com/events/1156818553725125" },
  { date: "2026-12-17", debut: "19:00", fin: "21:00", type: "partenaire",
    titre: "Vers de nouveaux modèles de logements hors marché",
    note: "Conférence de l’Association des résidents du parc-de-la-Montagne et du Collectif des associations de résidents de Gatineau.",
    avec: "Jean-Pierre Girard (UQAM), Armelle Grey Tohouegnon (Habitation Outaouais), Caroline Murray et Rachel Deslauriers (Ville de Gatineau)",
    lieu: "Maison du Citoyen (salle Gatineau), 25 rue Laurier, Gatineau (secteur Hull)",
    facebook: "https://www.facebook.com/photo?fbid=122193272324825846" },
  { date: "2027-01-28", debut: "18:30", fin: "20:30", type: "cercle",
    titre: "Cercle de lecture", lieu: MONTCLAIR },
  { date: "2027-02", debut: "18:30", fin: "20:30", type: "cercle",
    titre: "Cercle de lecture", lieu: MONTCLAIR },
  { date: "2027-02-22", jusquau: "2027-02-28", type: "partenaire",
    titre: "Semaine pour se réapproprier l’économie", note: "Détails à confirmer." },
  { date: "2027-03-07", debut: "19:00", fin: "21:00", type: "upop", cours: "urbanisme",
    titre: "L’urbanisme pour aménager des quartiers conviviaux, séance 1 : territoires, aménagement et urbanisme",
    avec: "Catherine Craig-St-Louis et Alexandre Bégin", lieu: DERIVE },
  { date: "2027-03-11", type: "partenaire",
    titre: "Le parcours du militant", note: "Soirée de partage sur les espoirs et les défis de la transition socioécologique. Détails à confirmer." },
  { date: "2027-03-14", debut: "19:00", fin: "21:00", type: "upop", cours: "urbanisme",
    titre: "L’urbanisme pour aménager des quartiers conviviaux, séance 2 : mobilité",
    avec: "Catherine Craig-St-Louis, Patrick Robert-Meunier et Émilie Rachiele-Tremblay", lieu: DERIVE },
  { date: "2027-03-21", debut: "19:00", fin: "21:00", type: "upop", cours: "urbanisme",
    titre: "L’urbanisme pour aménager des quartiers conviviaux, séance 3 : logement",
    avec: "Catherine Craig-St-Louis et Raphaël Déry", lieu: DERIVE },
  { date: "2027-03-24", debut: "18:30", fin: "20:30", type: "cercle",
    titre: "Cercle de lecture", lieu: MONTCLAIR }
];
