export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  {
    label: 'Dératisation',
    href: '/deratisation',
    children: [
      { label: 'Traitement des rats', href: '/deratisation/traitement-des-rats' },
      { label: 'Traitement des souris', href: '/deratisation/traitement-des-souris' },
    ],
  },
  {
    label: 'Désinsectisation',
    href: '/desinsectisation',
    children: [
      { label: 'Cafards et blattes', href: '/desinsectisation/cafards-et-blattes' },
      { label: 'Punaises de lit', href: '/desinsectisation/punaises-de-lit' },
      { label: 'Chenilles processionnaires', href: '/desinsectisation/chenilles-processionnaires' },
      { label: 'Guêpes et frelons', href: '/desinsectisation/guepes-et-frelons' },
      { label: 'Nids de guêpes', href: '/desinsectisation/nids-de-guepes' },
      { label: 'Nids de frelons', href: '/desinsectisation/nids-de-frelons' },
    ],
  },
  {
    label: 'Désinfection',
    href: '/desinfection',
    children: [
      { label: 'Coronavirus', href: '/desinfection/coronavirus' },
      { label: 'Maisons et locaux', href: '/desinfection/maisons-et-locaux' },
      { label: 'Logements insalubres', href: '/desinfection/logements-insalubres' },
      { label: "Évacuation d'encombrants", href: '/desinfection/evacuation-encombrants' },
    ],
  },
  {
    label: 'Dépigeonnage',
    href: '/depigeonnage',
    children: [
      { label: 'Filets anti-pigeons', href: '/depigeonnage/filets-anti-pigeons' },
      { label: 'Nettoyage de fientes', href: '/depigeonnage/nettoyage-fientes' },
    ],
  },
  {
    label: 'Traitement bois insectes',
    href: '/traitement-bois-insectes',
    children: [
      { label: 'Traitement de la mérule', href: '/traitement-merule' },
    ],
  },
  { label: 'Location de nacelle avec chauffeur', href: '/location-nacelle' },
];

export const contact = {
  email: 'thom.bonny@orange.fr',
  phone: '06 80 58 14 46',
  phoneRaw: '+33680581446',
  phone2: '03 86 82 86 59',
  phone2Raw: '+33386828659',
  address: '28 Rue de la Gare 89310 Noyers',
  hours: 'Lun - Dim — Ouvert 24 heures sur 24',
  facebook: 'https://www.facebook.com/people/SAS-Thomas-BONNY/100053556278028/',
  company: 'SAS Bonny Thomas',
  tagline: 'Gestion des nuisibles',
  location: 'Noyers — Yonne (89)',
};

export const topNav: NavItem[] = [
  { label: "Zones d'intervention", href: '/zones-intervention' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
];

export const footerServices: NavItem[] = [
  { label: 'Dératisation', href: '/deratisation' },
  { label: 'Désinsectisation', href: '/desinsectisation' },
  { label: 'Désinfection', href: '/desinfection' },
  { label: 'Dépigeonnage', href: '/depigeonnage' },
  { label: 'Traitement bois insectes', href: '/traitement-bois-insectes' },
];
