/**
 * Villes d'intervention — SEO local.
 * Chaque entrée alimente une page dédiée /zones-intervention/{slug}.
 * Le contenu (intro, atout, contexte) est volontairement unique par ville
 * pour éviter le contenu dupliqué et répondre à une intention de recherche locale.
 */
export interface Ville {
  slug: string;
  nom: string;
  cp: string;
  departement: string;
  intro: string;
  contexte: string;
}

export const villes: Ville[] = [
  {
    slug: 'auxerre',
    nom: 'Auxerre',
    cp: '89000',
    departement: 'Yonne (89)',
    intro: "Préfecture de l'Yonne, Auxerre concentre habitations, commerces, restaurants et bâtiments publics : autant de lieux exposés aux nuisibles. SAS BONNY y intervient régulièrement pour la dératisation, la désinsectisation et la désinfection.",
    contexte: "Des quais de l'Yonne au centre historique et aux zones d'activité, nous connaissons bien le terrain auxerrois. Particuliers, syndics, restaurateurs ou collectivités : nous adaptons chaque intervention à la configuration des lieux.",
  },
  {
    slug: 'sens',
    nom: 'Sens',
    cp: '89100',
    departement: 'Yonne (89)',
    intro: "Deuxième ville de l'Yonne, Sens et son tissu dense de logements et de commerces sont propices aux rongeurs et aux insectes. SAS BONNY y assure dératisation, désinsectisation, désinfection et dépigeonnage.",
    contexte: "Du centre-ville et de sa cathédrale aux quartiers résidentiels et aux zones commerciales, nous intervenons pour les particuliers comme pour les professionnels sénonais, avec des solutions durables et raisonnées.",
  },
  {
    slug: 'joigny',
    nom: 'Joigny',
    cp: '89300',
    departement: 'Yonne (89)',
    intro: "Ville d'art et d'histoire aux ruelles anciennes, Joigny présente un bâti ancien où rongeurs, insectes du bois et pigeons trouvent facilement refuge. SAS BONNY y intervient pour tous types de nuisibles.",
    contexte: "Le bâti ancien de Joigny demande une attention particulière : traitement des charpentes, dépigeonnage des façades, dératisation des caves et vides sanitaires. Nous intervenons avec méthode et respect du patrimoine.",
  },
  {
    slug: 'avallon',
    nom: 'Avallon',
    cp: '89200',
    departement: 'Yonne (89)',
    intro: "Aux portes du Morvan, Avallon et ses environs allient centre historique et cadre rural, propices à la présence de rongeurs, frelons et insectes du bois. SAS BONNY y intervient rapidement.",
    contexte: "Entre remparts, maisons anciennes et propriétés en périphérie, nous traitons aussi bien la dératisation que la destruction de nids de frelons ou le traitement des charpentes, à la nacelle 20 m si nécessaire.",
  },
  {
    slug: 'tonnerre',
    nom: 'Tonnerre',
    cp: '89700',
    departement: 'Yonne (89)',
    intro: "Toute proche de notre base de Noyers-sur-Serein, Tonnerre fait partie de nos secteurs d'intervention privilégiés pour la dératisation, la désinsectisation et le retrait des chenilles processionnaires.",
    contexte: "Nous connaissons parfaitement le Tonnerrois, où nous intervenons fréquemment. Réactivité maximale, du centre-ville aux hameaux environnants, pour les particuliers comme pour les professionnels.",
  },
  {
    slug: 'chablis',
    nom: 'Chablis',
    cp: '89800',
    departement: 'Yonne (89)',
    intro: "Au cœur du vignoble, Chablis compte habitations, domaines et bâtiments d'exploitation où la gestion des nuisibles est essentielle. SAS BONNY y intervient à quelques minutes de sa base de Noyers.",
    contexte: "Caves, chais, habitations et locaux professionnels : nous adaptons nos traitements à l'environnement viticole chablisien, avec une approche raisonnée et respectueuse des lieux.",
  },
  {
    slug: 'migennes',
    nom: 'Migennes',
    cp: '89400',
    departement: 'Yonne (89)',
    intro: "Ville-carrefour de l'Yonne, Migennes et son tissu résidentiel et industriel sont exposés aux rongeurs et aux insectes. SAS BONNY y assure dératisation, désinsectisation et désinfection.",
    contexte: "Des zones pavillonnaires aux locaux d'activité, nous intervenons pour les particuliers, les entreprises et les collectivités migennoises, avec des solutions adaptées et un suivi possible pour les professionnels.",
  },
  {
    slug: 'saint-florentin',
    nom: 'Saint-Florentin',
    cp: '89600',
    departement: 'Yonne (89)',
    intro: "À Saint-Florentin, où nous sommes déjà intervenus pour de la désinfection, SAS BONNY assure l'ensemble de ses prestations : dératisation, désinsectisation, désinfection et dépigeonnage.",
    contexte: "Nous connaissons le secteur florentinois, entre centre-ville, zones résidentielles et locaux professionnels. Chaque intervention est menée avec méthode, par un professionnel diplômé et assuré.",
  },
  {
    slug: 'montbard',
    nom: 'Montbard',
    cp: '21500',
    departement: "Côte-d'Or (21)",
    intro: "En Côte-d'Or voisine, Montbard fait partie des secteurs que SAS BONNY couvre régulièrement pour la dératisation, la désinsectisation et la désinfection.",
    contexte: "Habitations, commerces et sites industriels du Montbardois : nous intervenons au-delà de l'Yonne, dans un rayon qui englobe naturellement Montbard et ses environs.",
  },
  {
    slug: 'chatillon-sur-seine',
    nom: 'Châtillon-sur-Seine',
    cp: '21400',
    departement: "Côte-d'Or (21)",
    intro: "Dans le nord de la Côte-d'Or, Châtillon-sur-Seine et son bâti ancien sont propices aux rongeurs, aux insectes du bois et aux pigeons. SAS BONNY y intervient pour l'ensemble de ses prestations.",
    contexte: "Du centre historique aux propriétés environnantes, nous traitons dératisation, dépigeonnage, insectes xylophages et mérule, à la nacelle 20 m lorsque la hauteur l'exige.",
  },
  {
    slug: 'dijon',
    nom: 'Dijon',
    cp: '21000',
    departement: "Côte-d'Or (21)",
    intro: "Sur l'agglomération dijonnaise, SAS BONNY met son expertise au service des particuliers, copropriétés, commerces et collectivités pour la gestion des nuisibles.",
    contexte: "Grande ville, enjeux variés : dératisation d'immeubles et de restaurants, dépigeonnage de façades et de monuments, désinsectisation… Nous intervenons avec un matériel professionnel adapté au milieu urbain.",
  },
  {
    slug: 'troyes',
    nom: 'Troyes',
    cp: '10000',
    departement: 'Aube (10)',
    intro: "Dans l'Aube, Troyes et sa célèbre cité médiévale à pans de bois exigent une gestion attentive des nuisibles, notamment des insectes du bois et des pigeons. SAS BONNY y intervient pour l'ensemble de ses prestations.",
    contexte: "Le riche patrimoine bâti troyen — maisons à colombages, charpentes anciennes — demande un vrai savoir-faire : traitement du bois, mérule, dépigeonnage et dératisation, dans le respect du bâti.",
  },
  {
    slug: 'nevers',
    nom: 'Nevers',
    cp: '58000',
    departement: 'Nièvre (58)',
    intro: "Dans la Nièvre, Nevers fait partie des départements couverts par SAS BONNY pour la dératisation, la désinsectisation et la désinfection.",
    contexte: "Habitations, commerces et bâtiments publics nivernais : nous étendons notre expertise à la Nièvre, avec la même exigence de qualité et la même approche raisonnée qu'en Yonne.",
  },
];
