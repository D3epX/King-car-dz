export const PHONE = "0557 20 88 62";
export const PHONE_RAW = "0557208862";
export const WHATSAPP_URL = "https://wa.me/213557208862";
export const INSTAGRAM_URL = "https://instagram.com/king_car_dz";
export const INSTAGRAM_HANDLE = "@king_car_dz";
export const LOCATION = "Bechloul, Wilaya de Bouira, Algérie";
export const LOCATION_COORDS = { lat: 36.3096, lng: 4.0735 };
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${LOCATION_COORDS.lat},${LOCATION_COORDS.lng}&hl=fr&z=14&output=embed`;
export const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`;

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export const HIGHLIGHT_BADGES = [
  { icon: "mobile", label: "Mobile 24/7" },
  { icon: "brands", label: "Toutes marques" },
  { icon: "fast", label: "Intervention rapide" },
];

export const CAR_BRANDS = [
  "Audi",
  "BMW",
  "Volkswagen",
  "Hyundai",
  "Peugeot",
  "SEAT",
  "Škoda",
  "Renault",
  "Toyota",
  "Mercedes-Benz",
  "Ford",
  "Opel",
  "Citroën",
  "Kia",
  "Nissan",
  "Dacia",
];

export const WHY_CHOOSE_US = [
  {
    title: "Technicien certifié",
    description:
      "Expertise reconnue en diagnostic électronique et reprogrammation moteur.",
    icon: "certificate",
  },
  {
    title: "Équipement professionnel",
    description:
      "Outils de diagnostic Launch et Autel — même technologie que les concessions.",
    icon: "tools",
  },
  {
    title: "On se déplace chez vous",
    description:
      "Intervention à domicile, sur votre lieu de travail ou sur le bord de la route.",
    icon: "home",
  },
  {
    title: "Disponible 24h/24 7j/7",
    description:
      "Urgence ou rendez-vous planifié — nous sommes toujours disponibles.",
    icon: "clock",
  },
  {
    title: "Prix compétitifs",
    description:
      "Tarifs transparents sans frais cachés. Devis gratuit avant intervention.",
    icon: "price",
  },
];

export const TESTIMONIALS = [
  {
    name: "Karim B.",
    location: "Bouira",
    rating: 5,
    text: "Intervention rapide à domicile. Mon Peugeot 308 avait un problème FAP — diagnostic précis et réparation le jour même. Service professionnel !",
  },
  {
    name: "Amine R.",
    location: "Lakhdaria",
    rating: 5,
    text: "Excellent service ! Scanner complet sur ma Golf 7, défauts effacés et tout fonctionne parfaitement. Je recommande vivement King Car DZ.",
  },
  {
    name: "Sofiane M.",
    location: "Bechloul",
    rating: 5,
    text: "Installation GPS sur ma flotte de véhicules. Suivi en temps réel, coupe moteur à distance — exactement ce dont j'avais besoin pour mon entreprise.",
  },
  {
    name: "Yasmine K.",
    location: "M'Chedallah",
    rating: 5,
    text: "Appelé à 22h pour une panne sur l'autoroute. Arrivé en 30 minutes avec tout l'équipement. Vraiment un service 24/7 comme promis !",
  },
];

export const STATS = [
  { value: 500, suffix: "+", label: "Clients satisfaits" },
  { value: 50, suffix: "+", label: "Marques supportées" },
  { value: 24, suffix: "/7", label: "Disponibilité" },
  { value: 4, suffix: "+", label: "Années d'expérience" },
];

export const SCANNER_SERVICES = [
  {
    title: "Diagnostic complet",
    description:
      "Analyse complète de tous les systèmes électroniques du véhicule via scanner OBD.",
    icon: "scan",
  },
  {
    title: "Lecture & effacement des défauts",
    description:
      "Identification précise des codes défaut et effacement sécurisé après réparation.",
    icon: "error",
  },
  {
    title: "Vérification & test des capteurs",
    description:
      "Contrôle de tous les capteurs moteur, ABS, airbag et systèmes auxiliaires.",
    icon: "sensor",
  },
  {
    title: "Test actionneur",
    description:
      "Activation et test des actionneurs pour valider le bon fonctionnement.",
    icon: "actuator",
  },
  {
    title: "Test injecteurs & pompe injection",
    description:
      "Mesure de débit, test d'étanchéité et équilibrage des injecteurs.",
    icon: "injector",
  },
  {
    title: "Adaptation",
    description:
      "Adaptation des composants après remplacement (papillon, embrayage, etc.).",
    icon: "adapt",
  },
  {
    title: "Programmation des injecteurs",
    description:
      "Codage et programmation des injecteurs neufs sur le calculateur moteur.",
    icon: "code",
  },
  {
    title: "Remise à zéro vidange",
    description:
      "Réinitialisation de l'intervalle de vidange huile sur le tableau de bord.",
    icon: "oil",
  },
];

export const SUPPRESSION_SERVICES = [
  {
    title: "Suppression ADBLUE",
    description:
      "Désactivation logicielle du système AdBlue/SCR avec reprogrammation moteur.",
    icon: "adblue",
  },
  {
    title: "Suppression FAP / Catalyseur",
    description:
      "Suppression FAP ou catalyseur avec adaptation calculateur pour performance optimale.",
    icon: "fap",
  },
  {
    title: "Suppression vanne EGR",
    description:
      "Désactivation EGR pour éliminer les problèmes de colmatage et améliorer la fiabilité.",
    icon: "egr",
  },
  {
    title: "Tuning Stage 01",
    description:
      "Reprogrammation moteur Stage 1 pour plus de puissance et de couple.",
    icon: "tuning",
  },
];

export const GPS_SERVICES = [
  {
    title: "Géolocalisation web & mobile",
    description:
      "Suivez votre véhicule depuis votre smartphone ou navigateur web en temps réel.",
    icon: "gps",
  },
  {
    title: "Suivi vitesse en temps réel",
    description:
      "Alertes de vitesse et historique des trajets pour une gestion de flotte optimale.",
    icon: "speed",
  },
  {
    title: "Géolocalisation en temps réel",
    description:
      "Position GPS actualisée en continu avec historique des déplacements.",
    icon: "track",
  },
  {
    title: "Coupe moteur à distance",
    description:
      "Immobilisation du véhicule à distance en cas de vol ou utilisation non autorisée.",
    icon: "cutoff",
  },
];

export const SERVICE_CATEGORIES = [
  {
    id: "scanner",
    title: "Scanner & Diagnostic",
    subtitle: "Diagnostic électronique complet — toutes marques",
    services: SCANNER_SERVICES,
    href: "/services#scanner",
  },
  {
    id: "suppression",
    title: "Suppression & Tuning",
    subtitle: "Optimisation moteur et suppression systèmes",
    services: SUPPRESSION_SERVICES,
    href: "/services#suppression",
  },
  {
    id: "gps",
    title: "Installation GPS",
    subtitle: "Géolocalisation et sécurité véhicule",
    services: GPS_SERVICES,
    href: "/services#gps",
  },
];
