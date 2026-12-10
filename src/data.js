// Tous les contenus du site sont ici, pour être remplacés facilement.
// Les éléments marqués `ph: true` (ou entourés de <Ph> dans App.jsx) sont PROVISOIRES :
// à remplacer par les contenus réels fournis par Logispointe.

export const company = {
  name: 'LOGISPOINTE',
  activity: 'Transit – Commissionnaire en douane',
  group: 'ATS',
  phones: ['07 57 02 02 35', '07 59 34 89 93'], // fiche Logispointe
  whatsapp: '2250757020235', // à confirmer : numéro WhatsApp (1er numéro de la fiche par défaut)
  email: 'contact@logispointe.ci', // provisoire
  address: "Boulevard du Gabon, Koumassi, Abidjan, Côte d'Ivoire", // siège social (fiche)
  rccm: 'CI ABJ - 2020-B-14480',
  ncc: '2043708 Q',
  // Le n° de compte Orabank figure sur la fiche mais n'est volontairement PAS publié sur le site (à donner sur facture ou sur demande).
  hours: 'Lun. à ven. 8 h à 18 h, sam. 8 h à 13 h', // provisoire
  licence: 'Agrément de commissionnaire en douane n° à fournir', // provisoire
  designer: 'FADIGA ISSOUF',
}
// Numéro au format international pour les liens tel: (Côte d'Ivoire : +225 suivi des 10 chiffres).
export const tel = (n) => `+225${n.replace(/\s/g, '')}`

// Photos libres de droits (licence Pexels : usage commercial gratuit, attribution non obligatoire mais faite ici).
// Le script scripts/fetch-images.mjs les télécharge dans public/images/<key>.jpg au moment du build.
// Si un fichier local manque, le site charge la photo directement depuis Pexels.
export const photos = {
  hero: { id: 22730367, author: 'Jean Marc Bonnel', alt: "Portiques et conteneurs au terminal à conteneurs du port d'Abidjan", page: 'https://www.pexels.com/photo/cranes-and-containers-in-harbor-22730367/' },
  maritime: { id: 11825324, author: 'Pankaj Mishra', alt: 'Porte-conteneurs chargé au coucher du soleil', page: 'https://www.pexels.com/photo/shipping-containers-in-port-on-sunset-11825324/' },
  aerien: { id: 27490332, author: 'Teresa Jang', alt: 'Chargement de fret dans un avion sur le tarmac', page: 'https://www.pexels.com/photo/a-large-airplane-with-luggage-being-loaded-onto-it-27490332/' },
  routier: { id: 36482482, author: 'Prince Enos', alt: "Camion chargé sur une route d'Afrique de l'Ouest", page: 'https://www.pexels.com/photo/traffic-in-lapaz-greater-accra-region-ghana-36482482/' },
  entrepot: { id: 4487383, author: 'Tiger Lily', alt: "Allée d'un entrepôt logistique", page: 'https://www.pexels.com/photo/workers-walking-along-aisle-in-warehouse-4487383/' },
  douane: { id: 6667676, author: 'Kampus Production', alt: "Signature d'un document de déclaration", page: 'https://www.pexels.com/photo/person-filling-a-form-6667676/' },
  conseil: { id: 18435332, author: 'Jean Marc Bonnel', alt: "Immeubles d'Abidjan au bord de la lagune", page: 'https://www.pexels.com/photo/residential-buildings-by-water-in-city-18435332/' },
  reseau: { id: 7381781, author: 'Silvere Meya', alt: "Vue aérienne des échangeurs routiers d'Abidjan", page: 'https://www.pexels.com/photo/aerial-view-of-flyover-roads-and-highways-on-a-metropolitan-area-7381781/' },
  parcours: { id: 32458792, author: 'Kweku Pozybhle Directs', alt: "Conteneurs et portiques dans un port d'Afrique de l'Ouest", page: 'https://www.pexels.com/photo/tema-port-with-shipping-containers-and-cranes-in-ghana-32458792/' },
  agro: { id: 5208265, author: 'Bamidele Sodiq', alt: 'Fèves de cacao en train de sécher', page: 'https://www.pexels.com/photo/full-shot-of-cocoa-beans-lying-on-grou-5208265/' },
}

export const ports = ['Abidjan', 'San-Pédro', 'Ouagadougou', 'Bamako', 'Niamey', 'Le Havre', 'Anvers', 'Shanghai', 'Dubaï', 'Istanbul', 'Lomé', 'Tema']

// Chiffres provisoires : à remplacer par les chiffres réels de Logispointe.
export const stats = [
  { to: 15, label: "années d'expérience au port d'Abidjan" },
  { to: 4200, prefix: '+', label: 'dossiers dédouanés par an' },
  { to: 48, suffix: ' h', label: 'délai moyen en circuit vert' },
  { to: 6, label: 'pays desservis par la route' },
]

export const services = [
  { code: 'LGPU 104213 1', iso: '22G1', color: '#4f7f1c', icon: 'doc', photo: 'douane', title: 'Transit et dédouanement', text: "Déclaration en douane, liquidation et paiement des droits, suivi de visite et scanner jusqu'au bon à enlever.", tags: ['Mise à la consommation', 'Transit', 'Admission temporaire'] },
  { code: 'LGPU 104227 6', iso: '45G1', color: '#1f5fa0', icon: 'ship', photo: 'maritime', title: 'Fret maritime', text: "Conteneurs complets et groupage depuis l'Asie, l'Europe et le Moyen-Orient vers Abidjan et San-Pédro.", tags: ['FCL 20 et 40 pieds', 'LCL groupage', 'Conventionnel'] },
  { code: 'LGPU 104231 0', iso: '22G1', color: '#2b6cb5', icon: 'plane', photo: 'aerien', title: 'Fret aérien', text: "Envois urgents et marchandises sensibles via l'aéroport Félix-Houphouët-Boigny, dédouanement inclus.", tags: ['Express', 'Périssables', 'Pharmaceutique'] },
  { code: 'LGPU 104248 3', iso: '45G1', color: '#3f6914', icon: 'truck', photo: 'routier', title: 'Transport routier et hinterland', text: "Livraison à Abidjan et à l'intérieur, et acheminement en transit vers le Burkina Faso, le Mali et le Niger.", tags: ['Camions plateaux', 'Porte-conteneurs', 'Escorte'] },
  { code: 'LGPU 104252 9', iso: '22G1', color: '#3c5a7d', icon: 'store', photo: 'entrepot', title: 'Entreposage et distribution', text: 'Stockage sous douane ou dédouané, empotage, dépotage et préparation de commandes.', tags: ['Magasin sous douane', 'Inventaire', 'Livraison urbaine'] },
  { code: 'LGPU 104266 4', iso: '22G1', color: '#0f3a6b', icon: 'key', photo: 'conseil', title: 'Conseil et formalités', text: "FDI, BSC, certificats d'origine, exonérations : nous préparons le dossier avant l'arrivée du navire.", tags: ['Conformité', 'Régimes économiques', 'Audit des coûts'] },
]

// Distances routières approximatives depuis Abidjan.
export const corridors = [
  { to: 'Ouagadougou', country: 'Burkina Faso', km: 'environ 1 150 km' },
  { to: 'Bamako', country: 'Mali', km: 'environ 1 200 km' },
  { to: 'Niamey', country: 'Niger', km: 'environ 1 650 km' },
]

export const steps = [
  ['Documents reçus', 'Jour 0', "Connaissement, facture, liste de colisage, FDI et BSC : nous vérifions tout avant l'arrivée."],
  ['Navire arrivé', 'Jour 1', 'Le manifeste est enregistré, votre conteneur est déchargé au terminal.'],
  ['Déclaration déposée', 'Jour 1 à 2', 'Votre déclaration est saisie dans le système douanier par notre déclarant.'],
  ['Droits et taxes payés', 'Jour 2', 'Liquidation, paiement des droits et quittance transmise au client.'],
  ['Visite ou scanner', 'Jour 2 à 3', 'Selon le circuit attribué, nous assistons à la visite physique ou au scanner.'],
  ['Bon à enlever', 'Jour 3', 'La douane libère la marchandise, le conteneur peut sortir du port.'],
  ['Livré', 'Jour 3 à 4', "Livraison à votre entrepôt et restitution du conteneur vide à l'armateur."],
]

// Dossiers de démonstration pour le suivi (à brancher plus tard sur le vrai système).
export const demoFiles = {
  'LGP-26-0412': { ctn: 'MSKU 739214 5 · 40 pieds', from: 'Ningbo, Chine', goods: 'Carreaux céramiques', at: 4, dates: ['28 nov.', '2 déc.', '3 déc.', '4 déc.', '5 déc.'] },
  'LGP-26-0388': { ctn: 'CMAU 518806 2 · 20 pieds', from: 'Anvers, Belgique', goods: 'Pièces détachées', at: 7, dates: ['12 nov.', '16 nov.', '16 nov.', '17 nov.', '18 nov.', '18 nov.', '19 nov.'] },
}

export const sectors = [
  { icon: 'leaf', title: 'Agro-industrie', text: 'Cacao, anacarde, café : export, fumigation et certificats phytosanitaires.', photo: 'agro' },
  { icon: 'build', title: 'BTP et matériaux', text: 'Engins, fer à béton, ciment : hors gabarit et admission temporaire.' },
  { icon: 'bolt', title: 'Énergie et mines', text: 'Équipements de projets, pièces critiques et chantiers isolés.' },
  { icon: 'basket', title: 'Grande distribution', text: 'Flux réguliers de produits de consommation, groupage et livraison.' },
  { icon: 'cross', title: 'Santé', text: 'Médicaments et dispositifs médicaux, chaîne du froid, autorisations.' },
  { icon: 'car', title: 'Automobile', text: 'Véhicules et pièces détachées, contrôle et mise à la consommation.' },
]

export const why = [
  ['Un déclarant nommé par dossier', 'Vous savez qui appeler, et il connaît votre dossier.'],
  ['Des alertes WhatsApp à chaque étape', 'Arrivée du navire, paiement des droits, bon à enlever, livraison.'],
  ["Des documents vérifiés avant l'arrivée", 'Moins de surestaries et de frais de magasinage au port.'],
  ["Un réseau vers l'hinterland", 'Transit vers le Burkina Faso, le Mali et le Niger par la route.'],
]

export const faq = [
  ['Quels documents faut-il pour dédouaner une importation ?', "En général : connaissement (ou LTA en aérien), facture commerciale, liste de colisage, FDI (fiche de déclaration à l'importation) et BSC/ECTN pour le maritime. Selon la marchandise, un certificat d'origine, phytosanitaire ou une autorisation peut être exigé. Nous vérifions la liste avec vous avant l'expédition."],
  ['Combien de temps prend le dédouanement ?', "En circuit vert, souvent deux à trois jours après l'arrivée du navire si le dossier est complet. Une visite physique ou un scanner peut ajouter un à deux jours. Délais indicatifs, non contractuels."],
  ['Comment sont calculés vos frais ?', 'Nos honoraires sont fixes et annoncés en FCFA dans le devis. Les débours (droits et taxes, frais portuaires, manutention, magasinage) sont refacturés au réel avec justificatifs.'],
  ['Pouvez-vous gérer le transit vers le Burkina Faso ou le Mali ?', "Oui : déclaration de transit, transport routier et suivi jusqu'à la frontière ou à destination finale avec nos partenaires."],
  ['Comment suivre mon conteneur ?', 'Avec votre numéro de dossier sur ce site, et par les notifications WhatsApp envoyées à chaque étape clé.'],
]
