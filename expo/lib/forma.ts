import type { AndroidSymbol, SFSymbol } from "expo-symbols";

import { quotePoles, type QuotePole } from "./quote-poles";

export const FORMA_EMAIL = "formaeventandsecurity@gmail.com";
export const FORMA_PHONE = "+243 977 528 234";
export const FORMA_PHONE_LINK = "tel:+243977528234";
export const FORMA_WHATSAPP = "https://wa.me/243977528234";
export const FORMA_ADDRESS = "144, av. Ngandu, Q/Mpasa I, C/Nsele, Kinshasa, RDC";

export const mailtoLink = (subject: string, body: string) =>
  `mailto:${FORMA_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const whatsappLink = (text: string) => `${FORMA_WHATSAPP}?text=${encodeURIComponent(text)}`;
export const FORMA_SITE = "https://forma-connect-solutions.lovable.app";
export const FORMA_RCCM = "CD/KNM/RCCM/25-A-10490";
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FORMA_ADDRESS)}`;

export { quotePoles, type QuotePole };

export type Pole = {
  id: string;
  name: string;
  short: string;
  sf: SFSymbol;
  md: AndroidSymbol;
  quote: QuotePole;
  description: string;
  services: string[];
  /** A real FORMA photograph; a pole without one shows its symbol instead of a stand-in picture. */
  photo?: number;
  /** What the photo shows, for VoiceOver. */
  alt?: string;
  /** Width over height of the photo, so it shows uncropped. */
  ratio?: number;
};

export const poles: Pole[] = [
  {
    id: "security",
    name: "FORMA Security",
    short: "Gardiennage, contrôle d’accès, rondes",
    sf: "shield",
    md: "shield",
    quote: "Sécurité",
    description:
      "Un dispositif de sécurité adapté aux personnes, aux sites et aux activités, avec un encadrement opérationnel de proximité.",
    services: [
      "Gardiennage et surveillance",
      "Contrôle d’accès",
      "Sécurisation des événements",
      "Rondes et surveillance des installations",
      "Audit et diagnostic sécuritaire",
      "Encadrement et supervision des agents",
    ],
    photo: require("../assets/photos/forma-vehicule-patrouille.jpg"),
    ratio: 1080 / 444,
    alt: "Véhicule de patrouille FORMA",
  },
  {
    id: "events",
    name: "FORMA Events",
    short: "Organisation, logistique, accueil",
    sf: "calendar",
    md: "calendar_today",
    quote: "Événement",
    description:
      "Une préparation structurée et une coordination attentive pour vos événements professionnels, institutionnels et privés.",
    services: [
      "Organisation événementielle",
      "Coordination logistique",
      "Gestion des accès et accueil",
      "Protocole et assistance événementielle",
    ],
    photo: require("../assets/photos/forma-event-mariage.jpeg"),
    ratio: 735 / 490,
    alt: "Échange d’alliances lors d’une cérémonie de mariage",
  },
  {
    id: "media",
    name: "FORMA Media & Coverage",
    short: "Photo, vidéo, reportages",
    sf: "camera",
    md: "photo_camera",
    quote: "Photo / Vidéo",
    description:
      "Des images et des contenus conçus pour documenter vos événements et valoriser la communication de votre organisation.",
    services: [
      "Couverture photographique",
      "Production audiovisuelle",
      "Reportages événementiels",
      "Création de contenus",
    ],
    photo: require("../assets/photos/forma-cameraman-conference.jpg"),
    ratio: 1671 / 941,
    alt: "Couverture vidéo d’un événement institutionnel",
  },
  {
    id: "advertising",
    name: "FORMA Advertising",
    short: "Publicité et visibilité des marques",
    sf: "megaphone",
    md: "campaign",
    quote: "Publicité",
    description:
      "Un accompagnement de votre communication commerciale pour présenter vos offres et développer la visibilité de votre marque.",
    services: [
      "Communication commerciale",
      "Publicité",
      "Promotion de marques",
      "Accompagnement de la visibilité des entreprises",
    ],
    photo: require("../assets/photos/forma-advertising-panneau.jpg"),
    ratio: 1200 / 1140,
    alt: "Panneau d’affichage grand format en ville",
  },
  {
    id: "training",
    name: "FORMA Training",
    short: "Formations pratiques pour vos équipes",
    sf: "graduationcap",
    md: "school",
    quote: "Formation",
    description:
      "Des formations orientées vers la pratique, pour renforcer les compétences et les réflexes professionnels de vos équipes.",
    services: [
      "Formation professionnelle",
      "Sensibilisation à la sécurité",
      "Formation aux bonnes pratiques opérationnelles",
    ],
    photo: require("../assets/photos/forma-training-equipe.jpeg"),
    ratio: 626 / 417,
    alt: "Jeunes professionnels en formation",
  },
  {
    id: "facility",
    name: "FORMA Facility",
    short: "Services généraux et multiservices",
    sf: "building.2",
    md: "apartment",
    quote: "Facility Management",
    description:
      "Un interlocuteur pour coordonner les expertises complémentaires et suivre les services nécessaires au fonctionnement de vos sites.",
    services: [
      "Facility Management",
      "Coordination des prestataires",
      "Gestion et suivi des services généraux",
      "Solutions multiservices pour les entreprises",
    ],
    photo: require("../assets/photos/forma-videosurveillance.jpg"),
    ratio: 1200 / 800,
    alt: "Équipement de surveillance installé dans un bâtiment",
  },
];
