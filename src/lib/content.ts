import watchHeritage from "@/assets/watch-heritage.jpg";
import watchCeleste from "@/assets/watch-celeste.jpg";
import watchMeridien from "@/assets/watch-meridien.jpg";
import craftAnglage from "@/assets/craft-anglage.jpg";
import craftAssembly from "@/assets/craft-assembly.jpg";
import craftMachining from "@/assets/craft-machining.jpg";
import craftRegulation from "@/assets/craft-regulation.jpg";
import craftQuality from "@/assets/craft-quality.jpg";
import craftDesign from "@/assets/craft-design.jpg";
import galleryMacro from "@/assets/gallery-macro.jpg";
import galleryAtelier from "@/assets/gallery-atelier.jpg";
import galleryMachine from "@/assets/gallery-machine.jpg";
import atelierWatchmaker from "@/assets/atelier-watchmaker.jpg";

import type { Lang } from "./i18n";

type LocStr = { fr: string; en: string };
type LocArr = { fr: string[]; en: string[] };
const L = (fr: string, en: string): LocStr => ({ fr, en });
const LA = (fr: string[], en: string[]): LocArr => ({ fr, en });
const p = (v: LocStr, lang: Lang) => (lang === "en" ? v.en : v.fr);
const pa = (v: LocArr, lang: Lang) => (lang === "en" ? v.en : v.fr);

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  gallery: { src: string; alt: string }[];
  description: string;
  longDescription: string[];
  specs: {
    mouvement: string;
    reserve: string;
    diametre: string;
    materiaux: string;
    frequence: string;
    etancheite: string;
    verre: string;
    bracelet: string;
  };
  serie: string;
};

export const collections: Collection[] = [
  {
    slug: "heritage-1887",
    name: "Héritage 1887",
    tagline: "L'expression pure du garde-temps classique",
    image: watchHeritage,
    gallery: [
      { src: watchHeritage, alt: "Héritage 1887 — cadran laqué noir et boîtier or jaune, vue de face" },
      { src: galleryMacro, alt: "Détail macro du balancier du calibre AE-321" },
      { src: craftAssembly, alt: "Assemblage à la main du calibre Héritage" },
    ],
    description:
      "L'expression pure du garde-temps classique. Cadran laqué noir profond, aiguilles feuille en or jaune, boîtier trois pièces façonné dans la tradition.",
    longDescription: [
      "Née en 1887 avec la manufacture elle-même, la ligne Héritage incarne notre vocabulaire classique. Le boîtier trois pièces, entièrement usiné dans l'or jaune 18 carats, épouse la ligne minimale d'un garde-temps de dévotion.",
      "Le calibre AE-321, développé et assemblé sous notre toit, offre une réserve de marche de 72 heures. Ses ponts sont anglés, adoucis puis polis à la main — un travail qui demande 3 jours pour un seul mouvement.",
      "Chaque exemplaire est numéroté et livré dans un écrin de noyer massif du Jura, accompagné du certificat d'origine signé par le maître horloger.",
    ],
    specs: {
      mouvement: "Calibre AE-321, automatique manufacture",
      reserve: "72 heures",
      diametre: "39 mm — épaisseur 8,4 mm",
      materiaux: "Or jaune 18 ct · Bracelet alligator brun cousu main",
      frequence: "28 800 alternances/heure (4 Hz)",
      etancheite: "30 mètres",
      verre: "Saphir bombé, traitement antireflet",
      bracelet: "Alligator brun, boucle ardillon or jaune",
    },
    serie: "Édition confidentielle — 120 pièces par an",
  },
  {
    slug: "celeste-tourbillon",
    name: "Céleste Tourbillon",
    tagline: "Un manifeste mécanique",
    image: watchCeleste,
    gallery: [
      { src: watchCeleste, alt: "Céleste Tourbillon — mouvement squelette en or rose, vue de face" },
      { src: craftAnglage, alt: "Anglage des ponts du calibre Céleste" },
      { src: galleryMacro, alt: "Détail du tourbillon volant à six heures" },
    ],
    description:
      "Un manifeste mécanique. Mouvement squeletté, tourbillon volant apparent, architecture ouverte sur la lumière.",
    longDescription: [
      "La Céleste est notre pièce de manifeste. Chaque pont a été retravaillé pour n'offrir au regard que la matière strictement nécessaire — un exercice d'orfèvrerie mécanique qui dévoile le tourbillon volant à six heures.",
      "Le calibre AE-908, développé sur 4 années, atteint une réserve de 96 heures grâce à un double barillet en série. La cage du tourbillon, taillée dans un seul bloc de titane, pèse moins de 0,3 gramme.",
      "Les finitions — anglage miroir, perlage, colimaçonnage — sont exclusivement manuelles. Un maître horloger consacre plus de 200 heures à un seul mouvement.",
    ],
    specs: {
      mouvement: "Calibre AE-908, tourbillon volant manuel",
      reserve: "96 heures",
      diametre: "41 mm — épaisseur 10,2 mm",
      materiaux: "Or rose 18 ct · Bracelet alligator noir cousu main",
      frequence: "21 600 alternances/heure (3 Hz)",
      etancheite: "30 mètres",
      verre: "Saphir bombé double face, traitement antireflet",
      bracelet: "Alligator noir, boucle déployante or rose",
    },
    serie: "Édition strictement limitée — 40 pièces par an",
  },
  {
    slug: "meridien-chronographe",
    name: "Méridien Chronographe",
    tagline: "L'élégance sportive du chronographe suisse",
    image: watchMeridien,
    gallery: [
      { src: watchMeridien, alt: "Méridien Chronographe — cadran argenté guilloché, vue de face" },
      { src: craftMachining, alt: "Usinage du boîtier acier du Méridien" },
      { src: craftRegulation, alt: "Réglage du chronographe sur banc de test" },
    ],
    description:
      "L'élégance sportive du chronographe suisse. Compteurs guillochés or, échelle tachymétrique gravée, poussoirs rectangulaires.",
    longDescription: [
      "Le Méridien réinterprète le chronographe des années 1950, l'époque où la précision se lisait au dixième. Son cadran argenté, guilloché à la main sur nos anciennes machines à graver, présente deux compteurs et une échelle tachymétrique gravée à même le rehaut.",
      "Le calibre AE-450 est un chronographe à roue à colonnes et embrayage vertical — la construction la plus noble du genre. Sa réserve atteint 65 heures ; sa précision, 5 secondes par jour.",
      "Le boîtier en acier poli-brossé mesure 40 millimètres, une proportion pensée pour habiter le poignet sans jamais le charger.",
    ],
    specs: {
      mouvement: "Calibre AE-450, chronographe automatique roue à colonnes",
      reserve: "65 heures",
      diametre: "40 mm — épaisseur 12,1 mm",
      materiaux: "Acier poli-brossé · Bracelet alligator noir cousu main",
      frequence: "28 800 alternances/heure (4 Hz)",
      etancheite: "50 mètres",
      verre: "Saphir bombé, traitement antireflet",
      bracelet: "Alligator noir, boucle déployante acier",
    },
    serie: "Édition annuelle — 240 pièces par an",
  },
];

export const getCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);

export type Article = {
  slug: string;
  tag: string;
  date: string;
  author: string;
  readingTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "art-oublie-du-perlage-manuel",
    tag: "Manufacture",
    date: "Octobre 2025",
    author: "Camille Rossier",
    readingTime: "6 min de lecture",
    title: "L'art oublié du perlage manuel",
    excerpt:
      "Reportage dans notre atelier de finition, où une pointe de buis et de la poudre de diamant dessinent encore les décors des ponts.",
    image: craftAnglage,
    imageAlt: "Détail d'un pont perlé à la main sous la loupe",
    body: [
      "Il faut monter au 3ᵉ étage de la manufacture, pousser une porte en chêne cintré, et attendre que le regard s'habitue à la pénombre. C'est là, dans une pièce longue de 15 mètres, que se joue l'un des gestes les plus discrets de la haute horlogerie : le perlage.",
      "Sous la loupe binoculaire, une pointe en bois de buis tourne à faible vitesse. Elle est enduite d'une pâte diamantée d'1 micron. À chaque contact, elle grave un cercle parfait dans le laiton doré du pont. Un seul mouvement complet demande environ 1 000 perles, alignées avec une régularité que la machine n'a jamais su reproduire.",
      "« On ne perle pas pour être vu, » explique Marc Perrenoud, chef de la finition. « On perle parce que le mouvement le mérite. Le client ne verra ce décor qu'une seule fois dans sa vie, le jour où il ouvrira le fond de son garde-temps. Ce jour-là, tout doit être juste. »",
      "Le perlage manuel exige environ 14 heures par calibre. Nous sommes désormais l'une des 3 dernières manufactures suisses à le pratiquer intégralement à la main, sans commande numérique.",
    ],
  },
  {
    slug: "elise-vermont-maitre-horloger",
    tag: "Portrait",
    date: "Août 2025",
    author: "Antoine Delacroix",
    readingTime: "5 min de lecture",
    title: "Élise Vermont, maître horloger",
    excerpt:
      "30 ans passés à assembler des tourbillons. Rencontre avec la doyenne de nos ateliers, à quelques mois de sa succession.",
    image: atelierWatchmaker,
    imageAlt: "Élise Vermont, maître horloger, à son établi",
    body: [
      "Élise Vermont travaille dans le silence. Un silence qu'elle a choisi il y a 30 ans, lorsqu'elle est entrée dans nos ateliers comme apprentie, à l'âge de 18 ans. Depuis, elle a assemblé plus de 400 tourbillons.",
      "« Le tourbillon est un exercice de patience et d'humilité, » dit-elle. « Chaque pièce du mécanisme pèse quelques milligrammes. Le moindre souffle mal placé peut ruiner une matinée de travail. On apprend à respirer autrement. »",
      "Élise est la doyenne de la manufacture — arrière-petite-fille du fondateur, elle n'a jamais quitté l'atelier familial. À 63 ans, elle prépare aujourd'hui sa succession. 2 jeunes horlogères, formées dans notre école interne, assemblent désormais à ses côtés.",
      "« Transmettre, ce n'est pas montrer comment on fait. C'est laisser voir pourquoi on le fait. Le reste vient tout seul, avec les années. »",
    ],
  },
  {
    slug: "celeste-vingt-pieces-anniversaire",
    tag: "Édition limitée",
    date: "Juin 2025",
    author: "Camille Rossier",
    readingTime: "4 min de lecture",
    title: "Céleste — vingt pièces pour l'anniversaire",
    excerpt:
      "Une série strictement numérotée de 20 tourbillons, célébrant les 138 ans de la manufacture. Livraison au printemps 2026.",
    image: watchCeleste,
    imageAlt: "Céleste Tourbillon édition anniversaire, mouvement en or rose",
    body: [
      "Pour marquer nos 138 années d'horlogerie indépendante, la manufacture présente une édition anniversaire de la Céleste Tourbillon, strictement limitée à 20 exemplaires.",
      "Chaque pièce porte, gravé à la main sur le pont de tourbillon, le numéro de série suivi de la mention « 1887–2025 ». La platine est traitée d'un anthracite mat obtenu par galvanoplastie, en rupture avec le rose habituel du calibre AE-908.",
      "La production s'échelonnera sur 18 mois. Les 20 exemplaires sont d'ores et déjà réservés à nos clients de longue date ; une liste d'attente est ouverte pour la prochaine édition.",
      "Prix sur demande. Livraison au printemps 2026, exclusivement dans notre salon de La Chaux-de-Fonds.",
    ],
  },
];

export const getArticle = (slug: string) =>
  articles.find((a) => a.slug === slug);

export const getArticleNeighbors = (slug: string) => {
  const i = articles.findIndex((a) => a.slug === slug);
  if (i === -1) return { previous: undefined, next: undefined };
  return {
    previous: i > 0 ? articles[i - 1] : undefined,
    next: i < articles.length - 1 ? articles[i + 1] : undefined,
  };
};

export const savoirFaire = [
  { step: "01", title: "Conception", image: craftDesign, alt: "Planche à dessin d'un calibre", text: "Chaque calibre naît sur la planche à dessin, entre tradition graphique et calcul contemporain." },
  { step: "02", title: "Usinage", image: craftMachining, alt: "Usinage d'une platine au micron", text: "Nos platines et ponts sont taillés au micron dans le laiton doré, puis rhodinés." },
  { step: "03", title: "Anglage", image: craftAnglage, alt: "Anglage manuel d'un pont", text: "Chaque angle est chanfreiné et poli à la main. Une opération invisible qui définit l'excellence." },
  { step: "04", title: "Assemblage", image: craftAssembly, alt: "Assemblage d'un mouvement à l'établi", text: "Un maître horloger assemble un mouvement complet — parfois durant plusieurs semaines." },
  { step: "05", title: "Réglage", image: craftRegulation, alt: "Réglage sur banc chronographique", text: "Le mouvement est ajusté dans cinq positions afin d'atteindre une précision chronométrique." },
  { step: "06", title: "Contrôle qualité", image: craftQuality, alt: "Contrôle qualité final sous loupe", text: "Six cents points de contrôle avant qu'une pièce ne quitte la manufacture." },
];

export const galleryImages = {
  atelier: { src: galleryAtelier, alt: "Vue d'ensemble de l'atelier principal, éclairé par des fenêtres nord" },
  machine: { src: galleryMachine, alt: "Tour d'horloger vintage en laiton dans l'atelier de mécanique" },
  macro: { src: galleryMacro, alt: "Macro d'un balancier et de sa spirale bleue" },
  watchmaker: { src: atelierWatchmaker, alt: "Horloger travaillant à la loupe binoculaire" },
};