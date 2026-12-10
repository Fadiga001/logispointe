# Site vitrine Logispointe (React + Vite)

Site vitrine de Logispointe, transitaire et commissionnaire en douane à Abidjan (groupe ATS).
Conçu par FADIGA ISSOUF.

## Prérequis

- Node.js 18 ou plus récent (https://nodejs.org)

## Démarrer en local

```bash
npm install
npm run dev      # ouvre http://localhost:5173
```

## Construire pour la mise en ligne

```bash
npm run build
```

`npm run build` produit le dossier `dist/` (photos comprises) : c'est lui qu'on met en ligne.
`npm run preview` permet de vérifier le résultat de `dist/` en local.

## Mettre en ligne

Le site est 100 % statique (`base: './'` dans `vite.config.js`), il fonctionne à la racine d'un domaine comme dans un sous-dossier.

- **Netlify** : nouveau site depuis Git, commande de build `npm run build`, dossier de publication `dist`. Ou glisser-déposer le dossier `dist/` sur app.netlify.com/drop.
- **Vercel** : importer le projet, framework « Vite », build `npm run build`, sortie `dist`.
- **Hébergeur classique (cPanel, o2switch, LWS…)** : lancer `npm run build` en local, puis envoyer le contenu de `dist/` dans `public_html/` par FTP ou le gestionnaire de fichiers.

## Où modifier quoi

| Quoi | Où |
|---|---|
| Coordonnées, téléphone, WhatsApp, e-mail, adresse, agrément | `src/data.js`, objet `company` |
| Chiffres clés, services, étapes, secteurs, FAQ | `src/data.js` |
| Photos (Pexels, incluses en WebP) | `public/images/` ; crédits dans `src/data.js` et `IMAGES-CREDITS.md` |
| Mise en page et sections | `src/App.jsx` |
| Couleurs (charte bleu et vert de Logispointe), typographie, animations | `src/styles.css` (variables en haut du fichier) |

Les contenus provisoires sont entourés du composant `<Ph>` dans `src/App.jsx` (hachurés orange à l'écran).
Une fois les vrais contenus en place, retirez ces `<Ph>` et le bandeau « Aperçu provisoire » (`className="notice"` dans `App`).

## À brancher avant la mise en production

- **Formulaire de devis** : aujourd'hui il valide les champs, remercie le visiteur et propose l'envoi sur WhatsApp.
  Pour recevoir les demandes par e-mail, branchez-le dans `Quote()` (`src/App.jsx`) sur Netlify Forms, Formspree ou votre API.
- **Suivi de dossier** : il fonctionne avec deux dossiers de démonstration (`demoFiles` dans `src/data.js`).
  Pour un vrai suivi, remplacez la recherche par un appel à votre outil de gestion des dossiers.
- **Logo** : le logo est redessiné en vectoriel d'après la fiche (composant `Mark` dans `src/App.jsx`, fichiers
  `public/logo-logispointe.svg` et `public/logo-logispointe-icone.svg`, qui sert aussi d'icône d'onglet).
  Si Logispointe dispose du fichier original (AI, EPS, SVG ou PNG haute définition), il peut le remplacer.
- **Compte bancaire** : le n° Orabank de la fiche n'est volontairement pas publié sur le site.

## Effets inclus

Entrée en zoom de la photo du port d'Abidjan, titre qui monte mot par mot, carte « suivi en direct » animée,
barre de progression, en-tête qui se solidifie, parallaxe des photos, services en conteneurs qui défilent à l'horizontale
(section épinglée), carte des corridors Abidjan → Ouagadougou / Bamako / Niamey qui se trace au défilement,
parcours de dédouanement qui se remplit, photos dévoilées en rideau, compteurs animés, reflets sur les boutons.
Tous les effets se coupent si le visiteur a demandé « réduire les animations » dans son système.
