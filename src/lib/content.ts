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
const s = (v: LocStr, lang: Lang) => (lang === "en" ? v.en : v.fr);
const sa = (v: LocArr, lang: Lang) => (lang === "en" ? v.en : v.fr);

/* ================= COLLECTIONS ================= */

type LocGallery = { src: string; alt: LocStr };
type LocSpecs = {
  mouvement: LocStr;
  reserve: LocStr;
  diametre: LocStr;
  materiaux: LocStr;
  frequence: LocStr;
  etancheite: LocStr;
  verre: LocStr;
  bracelet: LocStr;
};

type CollectionRaw = {
  slug: string;
  name: string;
  tagline: LocStr;
  image: string;
  gallery: LocGallery[];
  description: LocStr;
  longDescription: LocArr;
  specs: LocSpecs;
  serie: LocStr;
};

const collectionsRaw: CollectionRaw[] = [
  {
    slug: "heritage-1887",
    name: "Héritage 1887",
    tagline: L(
      "L'expression pure du garde-temps classique",
      "The pure expression of the classical timepiece",
    ),
    image: watchHeritage,
    gallery: [
      { src: watchHeritage, alt: L("Héritage 1887 — cadran laqué noir et boîtier or jaune", "Héritage 1887 — black lacquer dial and yellow gold case") },
      { src: galleryMacro, alt: L("Détail macro du balancier du calibre AE-321", "Macro detail of the AE-321 calibre balance wheel") },
      { src: craftAssembly, alt: L("Assemblage à la main du calibre Héritage", "Hand assembly of the Héritage calibre") },
    ],
    description: L(
      "L'expression pure du garde-temps classique. Cadran laqué noir profond, aiguilles feuille en or jaune, boîtier trois pièces façonné dans la tradition.",
      "The pure expression of the classical timepiece. Deep black lacquered dial, yellow gold leaf hands, three-piece case shaped in the tradition.",
    ),
    longDescription: LA(
      [
        "Née en 1887 avec la manufacture elle-même, la ligne Héritage incarne notre vocabulaire classique. Le boîtier trois pièces, entièrement usiné dans l'or jaune 18 carats, épouse la ligne minimale d'un garde-temps de dévotion.",
        "Le calibre AE-321, développé et assemblé sous notre toit, offre une réserve de marche de 72 heures. Ses ponts sont anglés, adoucis puis polis à la main — un travail qui demande 3 jours pour un seul mouvement.",
        "Chaque exemplaire est numéroté et livré dans un écrin de noyer massif du Jura, accompagné du certificat d'origine signé par le maître horloger.",
      ],
      [
        "Born in 1887 alongside the manufacture itself, the Héritage line embodies our classical vocabulary. The three-piece case, entirely machined from 18-carat yellow gold, follows the minimal line of a devotional timepiece.",
        "The AE-321 calibre, developed and assembled under our roof, delivers a 72-hour power reserve. Its bridges are chamfered, softened and then hand-polished — a work of 3 days for a single movement.",
        "Each piece is numbered and delivered in a solid Jura walnut case, together with the certificate of origin signed by the master watchmaker.",
      ],
    ),
    specs: {
      mouvement: L("Calibre AE-321, automatique manufacture", "AE-321 in-house automatic calibre"),
      reserve: L("72 heures", "72 hours"),
      diametre: L("39 mm — épaisseur 8,4 mm", "39 mm — thickness 8.4 mm"),
      materiaux: L("Or jaune 18 ct · Bracelet alligator brun cousu main", "18 ct yellow gold · Hand-stitched brown alligator strap"),
      frequence: L("28 800 alternances/heure (4 Hz)", "28,800 vph (4 Hz)"),
      etancheite: L("30 mètres", "30 metres"),
      verre: L("Saphir bombé, traitement antireflet", "Domed sapphire, anti-reflective coating"),
      bracelet: L("Alligator brun, boucle ardillon or jaune", "Brown alligator, yellow gold pin buckle"),
    },
    serie: L("Édition confidentielle — 120 pièces par an", "Confidential edition — 120 pieces per year"),
  },
  {
    slug: "celeste-tourbillon",
    name: "Céleste Tourbillon",
    tagline: L("Un manifeste mécanique", "A mechanical manifesto"),
    image: watchCeleste,
    gallery: [
      { src: watchCeleste, alt: L("Céleste Tourbillon — mouvement squelette en or rose", "Céleste Tourbillon — skeleton movement in rose gold") },
      { src: craftAnglage, alt: L("Anglage des ponts du calibre Céleste", "Chamfering of the Céleste calibre bridges") },
      { src: galleryMacro, alt: L("Détail du tourbillon volant à six heures", "Detail of the flying tourbillon at six o'clock") },
    ],
    description: L(
      "Un manifeste mécanique. Mouvement squeletté, tourbillon volant apparent, architecture ouverte sur la lumière.",
      "A mechanical manifesto. Skeleton movement, exposed flying tourbillon, architecture open to the light.",
    ),
    longDescription: LA(
      [
        "La Céleste est notre pièce de manifeste. Chaque pont a été retravaillé pour n'offrir au regard que la matière strictement nécessaire — un exercice d'orfèvrerie mécanique qui dévoile le tourbillon volant à six heures.",
        "Le calibre AE-908, développé sur 4 années, atteint une réserve de 96 heures grâce à un double barillet en série. La cage du tourbillon, taillée dans un seul bloc de titane, pèse moins de 0,3 gramme.",
        "Les finitions — anglage miroir, perlage, colimaçonnage — sont exclusivement manuelles. Un maître horloger consacre plus de 200 heures à un seul mouvement.",
      ],
      [
        "The Céleste is our manifesto piece. Every bridge has been reworked to offer the eye only the strictly necessary matter — an exercise in mechanical goldsmithing that unveils the flying tourbillon at six o'clock.",
        "The AE-908 calibre, developed over 4 years, reaches a 96-hour power reserve through a series-coupled double barrel. The tourbillon cage, cut from a single titanium block, weighs less than 0.3 gram.",
        "The finishing — mirror chamfering, circular graining, snailing — is exclusively manual. A master watchmaker devotes more than 200 hours to a single movement.",
      ],
    ),
    specs: {
      mouvement: L("Calibre AE-908, tourbillon volant manuel", "AE-908 flying tourbillon, manual winding"),
      reserve: L("96 heures", "96 hours"),
      diametre: L("41 mm — épaisseur 10,2 mm", "41 mm — thickness 10.2 mm"),
      materiaux: L("Or rose 18 ct · Bracelet alligator noir cousu main", "18 ct rose gold · Hand-stitched black alligator strap"),
      frequence: L("21 600 alternances/heure (3 Hz)", "21,600 vph (3 Hz)"),
      etancheite: L("30 mètres", "30 metres"),
      verre: L("Saphir bombé double face, traitement antireflet", "Double domed sapphire, anti-reflective coating"),
      bracelet: L("Alligator noir, boucle déployante or rose", "Black alligator, rose gold folding clasp"),
    },
    serie: L("Édition strictement limitée — 40 pièces par an", "Strictly limited edition — 40 pieces per year"),
  },
  {
    slug: "meridien-chronographe",
    name: "Méridien Chronographe",
    tagline: L("L'élégance sportive du chronographe suisse", "The sporting elegance of the Swiss chronograph"),
    image: watchMeridien,
    gallery: [
      { src: watchMeridien, alt: L("Méridien Chronographe — cadran argenté guilloché", "Méridien Chronographe — silver guilloché dial") },
      { src: craftMachining, alt: L("Usinage du boîtier acier du Méridien", "Machining of the Méridien steel case") },
      { src: craftRegulation, alt: L("Réglage du chronographe sur banc de test", "Chronograph regulation on the test bench") },
    ],
    description: L(
      "L'élégance sportive du chronographe suisse. Compteurs guillochés or, échelle tachymétrique gravée, poussoirs rectangulaires.",
      "The sporting elegance of the Swiss chronograph. Gold guilloché sub-dials, engraved tachymeter scale, rectangular pushers.",
    ),
    longDescription: LA(
      [
        "Le Méridien réinterprète le chronographe des années 1950, l'époque où la précision se lisait au dixième. Son cadran argenté, guilloché à la main sur nos anciennes machines à graver, présente deux compteurs et une échelle tachymétrique gravée à même le rehaut.",
        "Le calibre AE-450 est un chronographe à roue à colonnes et embrayage vertical — la construction la plus noble du genre. Sa réserve atteint 65 heures ; sa précision, 5 secondes par jour.",
        "Le boîtier en acier poli-brossé mesure 40 millimètres, une proportion pensée pour habiter le poignet sans jamais le charger.",
      ],
      [
        "The Méridien reinterprets the chronograph of the 1950s, an era when precision was read to the tenth. Its silver dial, guilloché by hand on our historic engraving machines, presents two sub-dials and a tachymeter scale engraved directly on the rehaut.",
        "The AE-450 calibre is a column-wheel, vertical-clutch chronograph — the noblest construction of the genre. Its power reserve reaches 65 hours; its precision, 5 seconds per day.",
        "The polished-brushed steel case measures 40 millimetres, a proportion designed to inhabit the wrist without ever burdening it.",
      ],
    ),
    specs: {
      mouvement: L("Calibre AE-450, chronographe automatique roue à colonnes", "AE-450 automatic column-wheel chronograph"),
      reserve: L("65 heures", "65 hours"),
      diametre: L("40 mm — épaisseur 12,1 mm", "40 mm — thickness 12.1 mm"),
      materiaux: L("Acier poli-brossé · Bracelet alligator noir cousu main", "Polished-brushed steel · Hand-stitched black alligator strap"),
      frequence: L("28 800 alternances/heure (4 Hz)", "28,800 vph (4 Hz)"),
      etancheite: L("50 mètres", "50 metres"),
      verre: L("Saphir bombé, traitement antireflet", "Domed sapphire, anti-reflective coating"),
      bracelet: L("Alligator noir, boucle déployante acier", "Black alligator, steel folding clasp"),
    },
    serie: L("Édition annuelle — 240 pièces par an", "Annual edition — 240 pieces per year"),
  },
];

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  gallery: { src: string; alt: string }[];
  description: string;
  longDescription: string[];
  specs: Record<keyof LocSpecs, string>;
  serie: string;
};

export const getCollections = (lang: Lang): Collection[] =>
  collectionsRaw.map((c) => ({
    slug: c.slug,
    name: c.name,
    tagline: s(c.tagline, lang),
    image: c.image,
    gallery: c.gallery.map((g) => ({ src: g.src, alt: s(g.alt, lang) })),
    description: s(c.description, lang),
    longDescription: sa(c.longDescription, lang),
    specs: {
      mouvement: s(c.specs.mouvement, lang),
      reserve: s(c.specs.reserve, lang),
      diametre: s(c.specs.diametre, lang),
      materiaux: s(c.specs.materiaux, lang),
      frequence: s(c.specs.frequence, lang),
      etancheite: s(c.specs.etancheite, lang),
      verre: s(c.specs.verre, lang),
      bracelet: s(c.specs.bracelet, lang),
    },
    serie: s(c.serie, lang),
  }));

export const getCollectionSlugs = () => collectionsRaw.map((c) => c.slug);

export const getCollectionBySlug = (slug: string, lang: Lang): Collection | undefined => {
  const raw = collectionsRaw.find((c) => c.slug === slug);
  if (!raw) return undefined;
  return getCollections(lang).find((c) => c.slug === slug);
};

/* ================= ARTICLES ================= */

type ArticleRaw = {
  slug: string;
  tag: LocStr;
  date: LocStr;
  author: string;
  readingTime: LocStr;
  title: LocStr;
  excerpt: LocStr;
  image: string;
  imageAlt: LocStr;
  body: LocArr;
};

const articlesRaw: ArticleRaw[] = [
  {
    slug: "art-oublie-du-perlage-manuel",
    tag: L("Manufacture", "Manufacture"),
    date: L("Octobre 2025", "October 2025"),
    author: "Camille Rossier",
    readingTime: L("6 min de lecture", "6 min read"),
    title: L("L'art oublié du perlage manuel", "The forgotten art of hand perlage"),
    excerpt: L(
      "Reportage dans notre atelier de finition, où une pointe de buis et de la poudre de diamant dessinent encore les décors des ponts.",
      "A reportage from our finishing atelier, where a boxwood point and diamond powder still draw the decoration of the bridges.",
    ),
    image: craftAnglage,
    imageAlt: L("Détail d'un pont perlé à la main sous la loupe", "Detail of a hand-perlaged bridge under the loupe"),
    body: LA(
      [
        "Il faut monter au 3ᵉ étage de la manufacture, pousser une porte en chêne cintré, et attendre que le regard s'habitue à la pénombre. C'est là, dans une pièce longue de 15 mètres, que se joue l'un des gestes les plus discrets de la haute horlogerie : le perlage.",
        "Sous la loupe binoculaire, une pointe en bois de buis tourne à faible vitesse. Elle est enduite d'une pâte diamantée d'1 micron. À chaque contact, elle grave un cercle parfait dans le laiton doré du pont. Un seul mouvement complet demande environ 1 000 perles, alignées avec une régularité que la machine n'a jamais su reproduire.",
        "« On ne perle pas pour être vu, » explique Marc Perrenoud, chef de la finition. « On perle parce que le mouvement le mérite. Le client ne verra ce décor qu'une seule fois dans sa vie, le jour où il ouvrira le fond de son garde-temps. Ce jour-là, tout doit être juste. »",
        "Le perlage manuel exige environ 14 heures par calibre. Nous sommes désormais l'une des 3 dernières manufactures suisses à le pratiquer intégralement à la main, sans commande numérique.",
      ],
      [
        "You must climb to the third floor of the manufacture, push open an arched oak door, and wait for the eye to adjust to the half-light. There, in a room fifteen metres long, one of the quietest gestures of haute horlogerie takes place: perlage.",
        "Under the binocular loupe, a boxwood point turns at low speed. It is coated with a one-micron diamond paste. With each contact, it engraves a perfect circle in the gilded brass of the bridge. A single complete movement requires around 1,000 pearls, aligned with a regularity no machine has ever managed to reproduce.",
        "\"We do not perle to be seen,\" explains Marc Perrenoud, head of finishing. \"We perle because the movement deserves it. The client will see this decoration only once in a lifetime, the day they open the back of their timepiece. On that day, everything must be right.\"",
        "Hand perlage requires roughly 14 hours per calibre. We are now one of only 3 Swiss manufactures still practising it entirely by hand, without numerical control.",
      ],
    ),
  },
  {
    slug: "elise-vermont-maitre-horloger",
    tag: L("Portrait", "Portrait"),
    date: L("Août 2025", "August 2025"),
    author: "Antoine Delacroix",
    readingTime: L("5 min de lecture", "5 min read"),
    title: L("Élise Vermont, maître horloger", "Élise Vermont, master watchmaker"),
    excerpt: L(
      "30 ans passés à assembler des tourbillons. Rencontre avec la doyenne de nos ateliers, à quelques mois de sa succession.",
      "Thirty years spent assembling tourbillons. A meeting with the doyenne of our ateliers, a few months before her succession.",
    ),
    image: atelierWatchmaker,
    imageAlt: L("Élise Vermont, maître horloger, à son établi", "Élise Vermont, master watchmaker, at her workbench"),
    body: LA(
      [
        "Élise Vermont travaille dans le silence. Un silence qu'elle a choisi il y a 30 ans, lorsqu'elle est entrée dans nos ateliers comme apprentie, à l'âge de 18 ans. Depuis, elle a assemblé plus de 400 tourbillons.",
        "« Le tourbillon est un exercice de patience et d'humilité, » dit-elle. « Chaque pièce du mécanisme pèse quelques milligrammes. Le moindre souffle mal placé peut ruiner une matinée de travail. On apprend à respirer autrement. »",
        "Élise est la doyenne de la manufacture — arrière-petite-fille du fondateur, elle n'a jamais quitté l'atelier familial. À 63 ans, elle prépare aujourd'hui sa succession. 2 jeunes horlogères, formées dans notre école interne, assemblent désormais à ses côtés.",
        "« Transmettre, ce n'est pas montrer comment on fait. C'est laisser voir pourquoi on le fait. Le reste vient tout seul, avec les années. »",
      ],
      [
        "Élise Vermont works in silence. A silence she chose thirty years ago, when she entered our ateliers as an apprentice at the age of eighteen. Since then, she has assembled more than 400 tourbillons.",
        "\"The tourbillon is an exercise in patience and humility,\" she says. \"Each piece of the mechanism weighs a few milligrams. The slightest misplaced breath can ruin a morning's work. You learn to breathe differently.\"",
        "Élise is the doyenne of the manufacture — great-granddaughter of the founder, she has never left the family atelier. At 63, she is now preparing her succession. Two young watchmakers, trained in our in-house school, now assemble at her side.",
        "\"To transmit is not to show how one does it. It is to let people see why one does it. The rest comes of itself, with the years.\"",
      ],
    ),
  },
  {
    slug: "celeste-vingt-pieces-anniversaire",
    tag: L("Édition limitée", "Limited edition"),
    date: L("Juin 2025", "June 2025"),
    author: "Camille Rossier",
    readingTime: L("4 min de lecture", "4 min read"),
    title: L("Céleste — vingt pièces pour l'anniversaire", "Céleste — twenty pieces for the anniversary"),
    excerpt: L(
      "Une série strictement numérotée de 20 tourbillons, célébrant les 138 ans de la manufacture. Livraison au printemps 2026.",
      "A strictly numbered series of 20 tourbillons, celebrating the manufacture's 138th year. Delivery in spring 2026.",
    ),
    image: watchCeleste,
    imageAlt: L("Céleste Tourbillon édition anniversaire", "Céleste Tourbillon anniversary edition"),
    body: LA(
      [
        "Pour marquer nos 138 années d'horlogerie indépendante, la manufacture présente une édition anniversaire de la Céleste Tourbillon, strictement limitée à 20 exemplaires.",
        "Chaque pièce porte, gravé à la main sur le pont de tourbillon, le numéro de série suivi de la mention « 1887–2025 ». La platine est traitée d'un anthracite mat obtenu par galvanoplastie, en rupture avec le rose habituel du calibre AE-908.",
        "La production s'échelonnera sur 18 mois. Les 20 exemplaires sont d'ores et déjà réservés à nos clients de longue date ; une liste d'attente est ouverte pour la prochaine édition.",
        "Prix sur demande. Livraison au printemps 2026, exclusivement dans notre salon de La Chaux-de-Fonds.",
      ],
      [
        "To mark our 138 years of independent watchmaking, the manufacture unveils an anniversary edition of the Céleste Tourbillon, strictly limited to 20 pieces.",
        "Each piece carries, engraved by hand on the tourbillon bridge, the serial number followed by the mention \"1887–2025\". The plate is treated in a matte anthracite obtained through electroplating, breaking with the usual rose gold tone of the AE-908 calibre.",
        "Production will be spread over 18 months. The 20 pieces are already reserved for our long-standing clients; a waiting list is open for the next edition.",
        "Price on request. Delivery in spring 2026, exclusively at our salon in La Chaux-de-Fonds.",
      ],
    ),
  },
];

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

export const getArticles = (lang: Lang): Article[] =>
  articlesRaw.map((a) => ({
    slug: a.slug,
    tag: s(a.tag, lang),
    date: s(a.date, lang),
    author: a.author,
    readingTime: s(a.readingTime, lang),
    title: s(a.title, lang),
    excerpt: s(a.excerpt, lang),
    image: a.image,
    imageAlt: s(a.imageAlt, lang),
    body: sa(a.body, lang),
  }));

export const getArticleSlugs = () => articlesRaw.map((a) => a.slug);

export const getArticleBySlug = (slug: string, lang: Lang): Article | undefined =>
  getArticles(lang).find((a) => a.slug === slug);

export const getArticleNeighbors = (slug: string, lang: Lang) => {
  const list = getArticles(lang);
  const i = list.findIndex((a) => a.slug === slug);
  if (i === -1) return { previous: undefined, next: undefined };
  return {
    previous: i > 0 ? list[i - 1] : undefined,
    next: i < list.length - 1 ? list[i + 1] : undefined,
  };
};

/* ================= SAVOIR-FAIRE ================= */

type SavoirFaireRaw = {
  step: string;
  title: LocStr;
  image: string;
  alt: LocStr;
  text: LocStr;
};

const savoirFaireRaw: SavoirFaireRaw[] = [
  { step: "01", image: craftDesign,
    title: L("Conception", "Design"),
    alt: L("Planche à dessin d'un calibre", "Calibre design board"),
    text: L("Chaque calibre naît sur la planche à dessin, entre tradition graphique et calcul contemporain.", "Every calibre begins on the drawing board, between graphic tradition and contemporary calculation.") },
  { step: "02", image: craftMachining,
    title: L("Usinage", "Machining"),
    alt: L("Usinage d'une platine au micron", "Micron machining of a mainplate"),
    text: L("Nos platines et ponts sont taillés au micron dans le laiton doré, puis rhodinés.", "Our mainplates and bridges are cut to the micron from gilded brass, then rhodium-plated.") },
  { step: "03", image: craftAnglage,
    title: L("Anglage", "Chamfering"),
    alt: L("Anglage manuel d'un pont", "Hand chamfering of a bridge"),
    text: L("Chaque angle est chanfreiné et poli à la main. Une opération invisible qui définit l'excellence.", "Every angle is chamfered and polished by hand. An invisible operation that defines excellence.") },
  { step: "04", image: craftAssembly,
    title: L("Assemblage", "Assembly"),
    alt: L("Assemblage d'un mouvement à l'établi", "Movement assembly at the workbench"),
    text: L("Un maître horloger assemble un mouvement complet — parfois durant plusieurs semaines.", "A master watchmaker assembles a complete movement — sometimes over several weeks.") },
  { step: "05", image: craftRegulation,
    title: L("Réglage", "Regulation"),
    alt: L("Réglage sur banc chronographique", "Regulation on the chronographic bench"),
    text: L("Le mouvement est ajusté dans cinq positions afin d'atteindre une précision chronométrique.", "The movement is adjusted in five positions to reach chronometric precision.") },
  { step: "06", image: craftQuality,
    title: L("Contrôle qualité", "Quality control"),
    alt: L("Contrôle qualité final sous loupe", "Final quality control under the loupe"),
    text: L("Six cents points de contrôle avant qu'une pièce ne quitte la manufacture.", "Six hundred quality checkpoints before a piece leaves the manufacture.") },
];

export type SavoirFaireItem = { step: string; title: string; image: string; alt: string; text: string };

export const getSavoirFaire = (lang: Lang): SavoirFaireItem[] =>
  savoirFaireRaw.map((f) => ({
    step: f.step,
    image: f.image,
    title: s(f.title, lang),
    alt: s(f.alt, lang),
    text: s(f.text, lang),
  }));

/* ================= GALLERY ================= */

export const getGalleryImages = (lang: Lang) => ({
  atelier: { src: galleryAtelier, alt: s(L("Vue d'ensemble de l'atelier principal, éclairé par des fenêtres nord", "Overview of the main atelier, lit by north-facing windows"), lang) },
  machine: { src: galleryMachine, alt: s(L("Tour d'horloger vintage en laiton dans l'atelier de mécanique", "Vintage brass watchmaker's lathe in the mechanics atelier"), lang) },
  macro: { src: galleryMacro, alt: s(L("Macro d'un balancier et de sa spirale bleue", "Macro of a balance wheel and its blue hairspring"), lang) },
  watchmaker: { src: atelierWatchmaker, alt: s(L("Horloger travaillant à la loupe binoculaire", "Watchmaker working through the binocular loupe"), lang) },
});