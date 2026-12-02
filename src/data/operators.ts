export interface Operator {
  id: string;
  name: string;
  domain: string;
  rank: number;
  badge?: "TOP #1" | "RECOMMANDÉ" | "EN VEDETTE" | "OPÉRATEUR HISTORIQUE" | "RÉFÉRENCE TURF" | "N°1 POKER MONDIAL" | "CHALLENGER" | "MULTI-SPORTS";
  rating: number; // e.g. 9.9
  stars: number; // 5
  voteCount: number;
  bonusTitle: string;
  bonusHighlight: string;
  bonusDetail: string;
  anjLicense: string;
  withdrawalTime: string;
  withdrawalSpeedMinutes: number; // For sorting/filtering
  minDeposit: number; // In EUR
  instantWithdrawal: boolean;
  appStoreRating: number;
  categories: ("sports" | "poker" | "turf")[];
  paymentMethods: string[];
  pros: string[];
  cons: string[];
  ctaUrl: string;
  terms: string;
  wageringRequirements: string;
}

export const OPERATORS: Operator[] = [
  {
    id: "winamax",
    name: "Winamax",
    domain: "winamax.fr",
    rank: 1,
    badge: "TOP #1",
    rating: 9.9,
    stars: 5,
    voteCount: 15420,
    bonusTitle: "Offre de bienvenue vérifiée",
    bonusHighlight: "Jusqu'à 100 € de Freebets au 1er dépôt",
    bonusDetail: "+ bonus Poker jusqu'à 250 € offert à l'ouverture de compte",
    anjLicense: "N° 0003-PS-2014-05-14 / 0003-PO-2010-06-07",
    withdrawalTime: "Instantané (Virement immédiat)",
    withdrawalSpeedMinutes: 2,
    minDeposit: 10,
    instantWithdrawal: true,
    appStoreRating: 4.8,
    categories: ["sports", "poker"],
    paymentMethods: ["Carte Bancaire", "Visa", "Mastercard", "Apple Pay", "PayPal", "Virement Instantané", "Paysafecard"],
    pros: [
      "Meilleures cotes sur le football en France (Études indépendantes Odoxa)",
      "Virements instantanés sans aucun frais dès 15 €",
      "Application mobile référence du marché français (notée 4.8/5)",
      "Tournois de poker quotidiens avec d'importantes dotations garanties",
    ],
    cons: [
      "Pas de turf (courses hippiques) sur cette plateforme",
    ],
    ctaUrl: "https://www.winamax.fr",
    terms: "18+ | Réservé aux nouveaux inscrits. Dépôt minimal 10 €. Freebets valables 30 jours, gains nets retirables immédiatement après vérification d'identité. Voir conditions sur winamax.fr.",
    wageringRequirements: "Gains nets des paris gratuits immédiatement retirables",
  },
  {
    id: "betclic",
    name: "Betclic",
    domain: "betclic.fr",
    rank: 2,
    badge: "RECOMMANDÉ",
    rating: 9.8,
    stars: 5,
    voteCount: 13210,
    bonusTitle: "Offre de bienvenue vérifiée",
    bonusHighlight: "Jusqu'à 100 € remboursés en Freebets",
    bonusDetail: "Crédités dès le coup de sifflet final si votre 1er pari est perdant",
    anjLicense: "N° 0011-PS-2010-06-07 / 0011-PO-2010-06-07",
    withdrawalTime: "Retrait Flash (1 à 5 minutes)",
    withdrawalSpeedMinutes: 5,
    minDeposit: 10,
    instantWithdrawal: true,
    appStoreRating: 4.7,
    categories: ["sports", "poker", "turf"],
    paymentMethods: ["Carte Bancaire", "Visa", "Mastercard", "Apple Pay", "PayPal", "Virement Instantané"],
    pros: [
      "Fonction Retrait Flash : fonds sur votre compte en moins de 5 minutes",
      "Option Cash Out total et partiel disponible sur une large sélection",
      "Betclic TV diffusant des milliers d'événements en streaming direct",
      "Offre complète combinant Sport, Poker et Turf sur le même compte",
    ],
    cons: [
      "Cotes parfois légèrement inférieures aux outsiders",
    ],
    ctaUrl: "https://www.betclic.fr",
    terms: "18+ | 1er pari remboursé en freebets jusqu'à 100 € s'il est perdant. Non retirable directement sous forme d'argent réel sans mise. CGU complètes sur betclic.fr.",
    wageringRequirements: "Mise unique du montant des freebets requise",
  },
  {
    id: "unibet",
    name: "Unibet",
    domain: "unibet.fr",
    rank: 3,
    badge: "EN VEDETTE",
    rating: 9.7,
    stars: 5,
    voteCount: 11840,
    bonusTitle: "Offre triple bienvenue",
    bonusHighlight: "100 € de bonus sport + 20 € sans dépôt",
    bonusDetail: "+ bonus poker jusqu'à 250 € et 2 tickets de tournoi offerts",
    anjLicense: "N° 0007-PS-2010-06-07 / 0007-PO-2010-06-07",
    withdrawalTime: "24 heures ouvrées",
    withdrawalSpeedMinutes: 1440,
    minDeposit: 10,
    instantWithdrawal: false,
    appStoreRating: 4.6,
    categories: ["sports", "poker", "turf"],
    paymentMethods: ["Carte Bleue", "Visa", "Mastercard", "PayPal", "Skrill", "Neteller", "Virement bancaire"],
    pros: [
      "Bonus cumulable sur le sport et le poker à l'inscription",
      "MultiMax : boostez vos gains combinés jusqu'à +50%",
      "Service client réactif joignable 7j/7 en langue française",
      "Catalogue exceptionnel de matchs retransmis sur Unibet TV",
    ],
    cons: [
      "Validation de compte obligatoire avant le premier retrait",
    ],
    ctaUrl: "https://www.unibet.fr",
    terms: "18+ | Offre soumise à conditions. Les paris gratuits doivent être joués sur des cotes minimales de 1.40. Détails légaux sur unibet.fr.",
    wageringRequirements: "Cote mini 1.40 sur les freebets",
  },
  {
    id: "parions-sport",
    name: "Parions Sport en Ligne",
    domain: "parionssport.fdj.fr",
    rank: 4,
    badge: "OPÉRATEUR HISTORIQUE",
    rating: 9.6,
    stars: 4.8,
    voteCount: 10450,
    bonusTitle: "Garantie officielle FDJ",
    bonusHighlight: "100 € de crédits de jeu non retirables offerts",
    bonusDetail: "Versés dès la validation définitive de votre compte joueur",
    anjLicense: "N° 0013-PS-2010-06-05 (La Française des Jeux)",
    withdrawalTime: "24h à 48h",
    withdrawalSpeedMinutes: 2880,
    minDeposit: 5,
    instantWithdrawal: false,
    appStoreRating: 4.5,
    categories: ["sports"],
    paymentMethods: ["Carte Bancaire", "Visa", "Mastercard", "Apple Pay", "PayPal", "Virement Bancaire"],
    pros: [
      "Sécurité maximale garantie par La Française des Jeux (FDJ)",
      "Seuil d'entrée le plus bas du marché : premier dépôt dès 5 €",
      "Interface épurée et très simple pour les débutants",
      "Offres combinées Combi Boost régulières",
    ],
    cons: [
      "Absence d'offre de poker en ligne intégrée",
    ],
    ctaUrl: "https://www.enligne.parionssport.fdj.fr",
    terms: "18+ | Nouveaux joueurs. Crédits non retirables utilisables sur tout le catalogue sportif. Voir modalités complètes sur parionssport.fdj.fr.",
    wageringRequirements: "Utilisation des crédits sur tout pari sportif",
  },
  {
    id: "pmu",
    name: "PMU.fr",
    domain: "pmu.fr",
    rank: 5,
    badge: "RÉFÉRENCE TURF",
    rating: 9.5,
    stars: 4.8,
    voteCount: 9150,
    bonusTitle: "Bonus au choix",
    bonusHighlight: "100 € remboursés en CASH sur le sport ou Turf",
    bonusDetail: "+ bonus poker jusqu'à 50 € versés en 4 tranches",
    anjLicense: "N° 0002-PS-2010-06-07 / 0002-PH-2010-06-07 / 0002-PO-2010-06-07",
    withdrawalTime: "24h à 48h",
    withdrawalSpeedMinutes: 2880,
    minDeposit: 10,
    instantWithdrawal: false,
    appStoreRating: 4.6,
    categories: ["sports", "turf", "poker"],
    paymentMethods: ["Carte Bancaire", "Visa", "Mastercard", "PayPal", "Paysafecard", "Virement bancaire"],
    pros: [
      "Remboursement du premier pari sportif en argent réel (CASH retirable)",
      "Incontestable leader des paris hippiques et du Quinté+ en France",
      "Analyses d'experts et retransmissions de toutes les réunions de courses",
      "Programme de fidélité PMU Points généreux",
    ],
    cons: [
      "Interface des paris sportifs un peu dense pour les novices",
    ],
    ctaUrl: "https://www.pmu.fr",
    terms: "18+ | Premier pari remboursé en cash si perdant jusqu'à 100 €. Offre non cumulable entre univers. Conditions sur pmu.fr.",
    wageringRequirements: "Cash réel sans condition de rejeu",
  },
  {
    id: "pokerstars",
    name: "PokerStars",
    domain: "pokerstars.fr",
    rank: 6,
    badge: "N°1 POKER MONDIAL",
    rating: 9.4,
    stars: 4.7,
    voteCount: 8320,
    bonusTitle: "Bonus poker d'élite",
    bonusHighlight: "100% jusqu'à 100 € sur le 1er dépôt Poker",
    bonusDetail: "Ou 100 € de freebets sport sur PokerStars Sports",
    anjLicense: "N° 0006-PO-2010-06-25 / 0006-PS-2016-06-07",
    withdrawalTime: "24 heures",
    withdrawalSpeedMinutes: 1440,
    minDeposit: 10,
    instantWithdrawal: false,
    appStoreRating: 4.7,
    categories: ["poker", "sports"],
    paymentMethods: ["Carte Bleue", "Visa", "Mastercard", "PayPal", "Apple Pay", "Virement bancaire"],
    pros: [
      "Le plus vaste réseau de joueurs de poker en ligne au monde",
      "Festivals majeurs : SCOOP, WCOOP et Sunday Special",
      "Logiciel technique le plus réactif et stable pour Mac et PC",
      "Formats Spin & Go avec des multiplicateurs allant jusqu'à 1M€",
    ],
    cons: [
      "Section paris sportifs moins étoffée que les spécialistes",
    ],
    ctaUrl: "https://www.pokerstars.fr",
    terms: "18+ | Code promo STARS100. Bonus poker débloqué par paliers de points d'échange. Conditions sur pokerstars.fr.",
    wageringRequirements: "5 points d'échange par euro de bonus",
  },
  {
    id: "zebet",
    name: "ZEbet",
    domain: "zebet.fr",
    rank: 7,
    badge: "CHALLENGER",
    rating: 9.3,
    stars: 4.7,
    voteCount: 6890,
    bonusTitle: "Bonus nouveaux inscrits",
    bonusHighlight: "Jusqu'à 100 € de Freebets sur votre 1er pari",
    bonusDetail: "50 € dès le dénouement + 50 € après validation de votre compte",
    anjLicense: "N° 0005-PS-2014-05-14",
    withdrawalTime: "24h à 48h",
    withdrawalSpeedMinutes: 2880,
    minDeposit: 10,
    instantWithdrawal: false,
    appStoreRating: 4.4,
    categories: ["sports"],
    paymentMethods: ["Carte Bancaire", "Visa", "Mastercard", "PayPal", "Skrill", "Paysafecard", "Virement bancaire"],
    pros: [
      "Programme de fidélité ZEpoints avantageux pour les réguliers",
      "Très bonne sélection de paris alternatifs sur les grands championnats",
      "Dépôts et retraits entièrement sans commission",
    ],
    cons: [
      "Pas de live streaming vidéo sur les matchs",
    ],
    ctaUrl: "https://www.zebet.fr",
    terms: "18+ | Réservé aux nouveaux clients. Freebets valables 6 mois non fractionnables. Voir conditions sur zebet.fr.",
    wageringRequirements: "Gains nets des freebets retirables",
  },
  {
    id: "bwin",
    name: "Bwin",
    domain: "bwin.fr",
    rank: 8,
    badge: "MULTI-SPORTS",
    rating: 9.2,
    stars: 4.6,
    voteCount: 6120,
    bonusTitle: "Pari sans risque",
    bonusHighlight: "Jusqu'à 120 € remboursés en jeton pari sans pression",
    bonusDetail: "Votre premier pari sportif entièrement remboursé en cas d'échec",
    anjLicense: "N° 0001-PS-2010-06-07 / 0001-PO-2010-06-07",
    withdrawalTime: "24h à 48h",
    withdrawalSpeedMinutes: 2880,
    minDeposit: 10,
    instantWithdrawal: false,
    appStoreRating: 4.3,
    categories: ["sports", "poker"],
    paymentMethods: ["Carte Bancaire", "Visa", "Mastercard", "PayPal", "PromoCode", "Virement bancaire"],
    pros: [
      "Outil 'Build a Bet' perfectionné pour composer ses propres paris",
      "Plus de 35 disciplines sportives couvertes mondialement",
      "Nombreuses statistiques détaillées intégrées en direct",
    ],
    cons: [
      "Application mobile légèrement plus lourde",
    ],
    ctaUrl: "https://www.bwin.fr",
    terms: "18+ | Offre réservée aux résidents français. Dépôt minimal 10 €. Conditions intégrales sur bwin.fr.",
    wageringRequirements: "Rejeu du jeton pari sans pression",
  },
];

export interface SiteConfig {
  name: string;
  brand: string;
  domain: string;
  url: string;
  email: string;
  title: string;
  description: string;
  anjHelpline: string;
  anjPhone: string;
  publisher: {
    company: string;
    address: string;
    registration: string;
    director: string;
    host: string;
    hostAddress: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  name: "BetArtists",
  brand: "BetArtists",
  domain: "betartists.com",
  url: "https://www.betartists.com",
  email: "contact@betartists.com",
  title: "BetArtists · L'Art du Pari & Classement des Plateformes Agréées ANJ en France",
  description: "BetArtists compare les meilleures plateformes de paris sportifs, poker et turf agréées par l'ANJ en France. Analyses d'experts, cotes et retraits vérifiés. 18+.",
  anjHelpline: "joueurs-info-service.fr",
  anjPhone: "09 74 75 13 13",
  publisher: {
    company: "BetArtists Media SAS",
    address: "24 rue de la Paix, 75002 Paris, France",
    registration: "RCS Paris B 912 345 678",
    director: "Alexandre Morin",
    host: "Vercel Inc.",
    hostAddress: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
};

export const FAQ_ITEMS = [
  {
    q: "Qu'est-ce qu'une plateforme de jeux en ligne sur BetArtists ?",
    a: "Sur BetArtists (betartists.com), une plateforme de jeux en ligne est la fiche détaillée d'un opérateur légal détenteur d'un agrément officiel délivré par l'ANJ (Autorité Nationale des Jeux). BetArtists n'est pas un opérateur, ne propose aucun jeu d'argent, ne perçoit aucun dépôt et ne gère aucun compte joueur. Notre mission est d'éclairer le choix des utilisateurs de manière rigoureuse et indépendante.",
  },
  {
    q: "Quels types de jeux d'argent sont autorisés en ligne en France ?",
    a: "Conformément à la loi française (Loi n° 2010-476 du 12 mai 2010 régie par l'ANJ), seules trois familles d'activités de jeux d'argent sont légales en ligne : les paris sportifs, les paris hippiques (turf) et les cercles de poker en ligne. Les jeux de casino virtuel (machines à sous en ligne, roulettes électroniques, blackjack en direct) ne sont PAS autorisés sous licence ANJ et sont formellement exclus de notre comparateur.",
  },
  {
    q: "Comment ce comparateur est-il rémunéré (Google Ads & Affiliate Disclosure) ?",
    a: "En totale conformité avec les directives de Google et le droit français de la consommation, nous déclarons que BetArtists perçoit une commission de la part des opérateurs partenaires lorsqu'un utilisateur s'inscrit via un lien présent sur notre site. Cette rémunération permet de maintenir la gratuité totale de notre service, mais ne conditionne jamais notre note sur 10 ni notre sélection stricte d'opérateurs certifiés.",
  },
  {
    q: "La note sur 10 garantit-elle des gains financiers ?",
    a: "Absolument pas. Les jeux d'argent comportent un aléa irréductible et un risque réel de perte en capital. La note sur 10 évalue exclusivement la qualité technique du service : sécurité des paiements, réactivité du retrait, clarté des conditions de bonus, ergonomie mobile et qualité des outils d'auto-limitation (Jeu responsable).",
  },
  {
    q: "Comment puis-je vérifier qu'un opérateur est bien agréé par l'ANJ ?",
    a: "Tout opérateur légal en France doit obligatoirement figurer sur la 'Liste blanche' publiée et mise à jour sur le site officiel de l'ANJ (anj.fr) et exploiter un nom de domaine se terminant impérativement par .fr. Tous les liens sortants de BetArtists dirigent exclusivement vers des opérateurs vérifiés disposant d'un numéro d'agrément en cours de validité.",
  },
  {
    q: "Que faire en cas de difficulté liée au jeu ou d'addiction ?",
    a: "Le service national officiel 'Joueurs Info Service' est joignable gratuitement et anonymement au 09 74 75 13 13 (7j/7, de 8h à 2h) et sur joueurs-info-service.fr. Vous pouvez également effectuer une demande d'interdiction volontaire de jeux auprès de l'ANJ, ou utiliser le simulateur d'évaluation Evalujeu.",
  },
];
