# Crédits photos

Toutes les photos viennent de [Pexels](https://www.pexels.com) et sont sous [licence Pexels](https://www.pexels.com/license/) :
usage gratuit, y compris commercial, sans attribution obligatoire (elle est faite ici et dans le pied de page du site, par courtoisie).
La liste est tenue à jour dans `src/data.js` (objet `photos`).

| Clé (fichier) | Où sur le site | Photographe | Lien |
|---|---|---|---|
| hero.webp | Héros (port d'Abidjan, terminal à conteneurs) | Jean Marc Bonnel | https://www.pexels.com/photo/cranes-and-containers-in-harbor-22730367/ |
| maritime.webp | Service fret maritime | Pankaj Mishra | https://www.pexels.com/photo/shipping-containers-in-port-on-sunset-11825324/ |
| aerien.webp | Service fret aérien | Teresa Jang | https://www.pexels.com/photo/a-large-airplane-with-luggage-being-loaded-onto-it-27490332/ |
| routier.webp | Service transport routier | Prince Enos | https://www.pexels.com/photo/traffic-in-lapaz-greater-accra-region-ghana-36482482/ |
| entrepot.webp | Service entreposage, bloc « frais » | Tiger Lily | https://www.pexels.com/photo/workers-walking-along-aisle-in-warehouse-4487383/ |
| douane.webp | Service transit et dédouanement | Kampus Production | https://www.pexels.com/photo/person-filling-a-form-6667676/ |
| conseil.webp | Service conseil (Abidjan, lagune) | Jean Marc Bonnel | https://www.pexels.com/photo/residential-buildings-by-water-in-city-18435332/ |
| reseau.webp | Bandeau « Abidjan, porte d'entrée » | Silvere Meya | https://www.pexels.com/photo/aerial-view-of-flyover-roads-and-highways-on-a-metropolitan-area-7381781/ |
| parcours.webp | Section dédouanement étape par étape | Kweku Pozybhle Directs | https://www.pexels.com/photo/tema-port-with-shipping-containers-and-cranes-in-ghana-32458792/ |
| agro.webp | Secteur agro-industrie (cacao) | Bamidele Sodiq | https://www.pexels.com/photo/full-shot-of-cocoa-beans-lying-on-grou-5208265/ |

Les photos sont incluses dans `public/images/` au format WebP (environ 1 280 à 1 600 px de large) : rien à télécharger.
Pour changer une photo, remplacez simplement le fichier `public/images/<clé>.webp` (par exemple par une photo des locaux
ou des camions de Logispointe) et mettez à jour l'auteur dans `src/data.js`. Si un fichier manque, le site charge la photo depuis Pexels.
