import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
];

type Dict = Record<string, string>;

const fr: Dict = {
  // Header
  "nav.collection": "Collection",
  "nav.savoirFaire": "Savoir-faire",
  "nav.ateliers": "Ateliers",
  "nav.engagements": "Engagements",
  "nav.journal": "Journal",
  "nav.contact": "Contact",
  "nav.home": "Accueil",
  "header.brand.line2": "HORLOGERIE · SUISSE",
  "cta.appointment": "Prendre rendez-vous",
  "cta.discoverCollection": "Découvrir la collection",
  "cta.ourCraft": "Notre savoir-faire",
  "cta.readArticle": "Lire l'article",
  "cta.allArticles": "Tous les articles",
  "cta.discover": "Découvrir",
  "cta.backHome": "Retour à l'accueil",
  "cta.backJournal": "Retour au journal",
  "cta.backCollection": "La collection",
  "cta.sendMessage": "Envoyer le message",
  "cta.subscribe": "S'inscrire à la newsletter",
  "cta.readMore": "Découvrir",

  // Hero
  "hero.eyebrow": "Manufacture indépendante · Depuis 1887",
  "hero.title.line1": "Le temps façonné",
  "hero.title.line2": "avec précision.",
  "hero.text": "Chaque garde-temps est le fruit d'un savoir-faire suisse où tradition et innovation se rencontrent — assemblé à la main, dans le Jura, en série strictement limitée.",
  "hero.location": "La Chaux-de-Fonds · Suisse",

  // Manufacture
  "manufacture.eyebrow": "La manufacture",
  "manufacture.title.line1": "138 années",
  "manufacture.title.line2": "d'obsession mécanique.",
  "manufacture.p1": "Fondée en 1887 par Auguste Vermont dans une ferme du Jura, la manufacture Éclipse n'a jamais cédé aux sirènes de l'industrialisation. Trois générations plus tard, elle demeure une maison indépendante — 72 artisans, un seul atelier, une même exigence.",
  "manufacture.p2": "Nous produisons moins de 500 garde-temps par an. Chaque calibre est conçu, usiné, décoré et réglé sous notre toit. Chaque pièce est signée du nom du maître horloger qui l'a assemblée. Le temps, ici, ne se compte pas — il s'éprouve.",
  "manufacture.stat.foundation": "Année de fondation",
  "manufacture.stat.artisans": "Artisans horlogers",
  "manufacture.stat.pieces": "Pièces produites par an",
  "manufacture.stat.control": "Points de contrôle par pièce",

  // Collection
  "collection.eyebrow": "La collection",
  "collection.title.line1": "Trois lignes,",
  "collection.title.line2": "une même exigence.",
  "collection.intro": "Chaque ligne incarne une facette de notre horlogerie — l'héritage classique, l'audace mécanique, la précision sportive. Trois manières d'habiter le temps.",
  "collection.label.mouvement": "Mouvement",
  "collection.label.reserve": "Réserve",
  "collection.label.diametre": "Diamètre",
  "collection.label.materiaux": "Matériaux",
  "collection.label.reserveFull": "Réserve de marche",
  "collection.label.case": "Boîtier",
  "collection.label.frequence": "Fréquence",
  "collection.label.etancheite": "Étanchéité",
  "collection.label.verre": "Verre",
  "collection.label.bracelet": "Bracelet",
  "collection.tag": "Collection",
  "collection.notFound": "Collection introuvable",
  "collection.otherTitle": "Poursuivre la découverte",
  "collection.techEyebrow": "Caractéristiques techniques",
  "collection.techTitle": "Fiche technique",
  "collection.galleryEyebrow": "Galerie",
  "collection.timepieceEyebrow": "Le garde-temps",
  "collection.rdvEyebrow": "Rendez-vous privé",
  "collection.rdvTitle": "Découvrir la",
  "collection.rdvTitle2": "au salon.",
  "collection.rdvText": "Nos conseillers vous reçoivent sur rendez-vous, du mardi au samedi, dans notre salon privé de La Chaux-de-Fonds.",

  // Savoir-faire
  "craft.eyebrow": "Le savoir-faire",
  "craft.title.line1": "Six gestes,",
  "craft.title.line2": "une seule discipline.",

  // Ateliers
  "ateliers.eyebrow": "Les ateliers",
  "ateliers.title.line1": "Lumière naturelle,",
  "ateliers.title.line2": "gestes silencieux.",
  "ateliers.text": "Nos ateliers occupent une ancienne fabrique de 1902, restaurée pierre à pierre. Les fenêtres, orientées nord, offrent aux horlogers une lumière stable, indispensable au travail à la loupe.",

  // Engagements
  "eng.eyebrow": "Nos engagements",
  "eng.title.line1": "Une horlogerie",
  "eng.title.line2": "de conviction.",
  "eng.swiss.title": "Swiss Made intégral",
  "eng.swiss.text": "Cent pour cent de nos composants sont pensés et façonnés dans le Jura suisse.",
  "eng.dur.title": "Durabilité",
  "eng.dur.text": "Or recyclé certifié, cuirs à tannage végétal, énergie hydraulique.",
  "eng.exc.title": "Excellence",
  "eng.exc.text": "Chaque garde-temps est signé par le maître horloger qui l'a assemblé.",
  "eng.resp.title": "Production responsable",
  "eng.resp.text": "Une série limitée à 480 pièces par an, jamais plus.",
  "eng.tra.title": "Transmission",
  "eng.tra.text": "Notre école interne forme chaque année 6 jeunes horlogers.",

  // Journal
  "journal.eyebrow": "Le journal",
  "journal.title.line1": "Chroniques",
  "journal.title.line2": "de la manufacture.",
  "journal.intro": "Reportages, portraits d'horlogers, éditions limitées : le journal de la manufacture, publié quatre fois par année.",
  "journal.by": "Par",
  "journal.previous": "Article précédent",
  "journal.next": "Article suivant",
  "journal.related": "Poursuivre la lecture",
  "journal.notFound": "Article introuvable",
  "journal.notFoundText": "Cet article n'existe pas ou a été retiré.",

  // Contact
  "contact.eyebrow": "Contact",
  "contact.title.line1": "Rencontrons-nous",
  "contact.title.line2": "à la manufacture.",
  "contact.text": "Nos conseillers vous reçoivent sur rendez-vous, du mardi au samedi, dans notre salon privé. Chaque visite est unique et dure environ 2 heures.",
  "form.prenom": "Prénom",
  "form.nom": "Nom",
  "form.email": "Adresse e-mail",
  "form.phone": "Téléphone (optionnel)",
  "form.subject": "Objet",
  "form.message": "Message",
  "form.subject.appointment": "Prendre rendez-vous",
  "form.subject.info": "Renseignement collection",
  "form.subject.sav": "Service après-vente",
  "form.subject.press": "Presse",
  "form.sending": "Envoi en cours…",
  "form.err.prenom": "Prénom requis",
  "form.err.nom": "Nom requis",
  "form.err.email": "Adresse e-mail invalide",
  "form.err.message": "Merci d'écrire au moins dix caractères",
  "form.success.title": "Message reçu,",
  "form.success.text": "Notre équipe vous répondra sous quarante-huit heures ouvrées, à l'adresse",
  "form.success.text2": "En cas d'urgence, n'hésitez pas à joindre le salon au +41 32 000 18 87.",
  "form.success.again": "Envoyer un autre message",

  // Footer
  "footer.contactTitle": "Nous joindre",
  "footer.newsletterTitle": "Recevoir nos éditions",
  "footer.newsletterText": "2 à 3 envois par an. Aucune sollicitation commerciale.",
  "footer.newsletterPlaceholder": "Votre adresse e-mail",
  "footer.newsletterErr": "Merci d'indiquer une adresse e-mail valide.",
  "footer.newsletterOk": "Merci — votre inscription à {email} est confirmée.",
  "footer.newsletterSending": "Envoi en cours…",
  "footer.socialTitle": "Nous suivre",
  "footer.navTitle": "Explorer",
  "footer.legalTitle": "Informations",
  "footer.brandText": "Manufacture horlogère suisse indépendante — fondée en 1887, installée à La Chaux-de-Fonds, dans le Jura.",
  "footer.copyright": "Atelier Éclipse Horlogerie — Tous droits réservés",
  "footer.mentions": "Mentions légales",
  "footer.privacy": "Confidentialité",
  "footer.cookies": "Cookies",

  // 404
  "e404.title": "404",
  "e404.text": "La page que vous recherchez semble s'être perdue dans les rouages du temps.",

  // Language switcher
  "lang.switch": "Langue",

  // Reading time
  "readingTime.min": "min de lecture",
};

const en: Dict = {
  "nav.collection": "Collection",
  "nav.savoirFaire": "Craftsmanship",
  "nav.ateliers": "Ateliers",
  "nav.engagements": "Commitments",
  "nav.journal": "Journal",
  "nav.contact": "Contact",
  "nav.home": "Home",
  "header.brand.line2": "WATCHMAKING · SWITZERLAND",
  "cta.appointment": "Book an appointment",
  "cta.discoverCollection": "Discover the collection",
  "cta.ourCraft": "Our craftsmanship",
  "cta.readArticle": "Read article",
  "cta.allArticles": "All articles",
  "cta.discover": "Discover",
  "cta.backHome": "Back to home",
  "cta.backJournal": "Back to the journal",
  "cta.backCollection": "The collection",
  "cta.sendMessage": "Send message",
  "cta.subscribe": "Subscribe to the newsletter",
  "cta.readMore": "Discover",

  "hero.eyebrow": "Independent manufacture · Since 1887",
  "hero.title.line1": "Time shaped",
  "hero.title.line2": "with precision.",
  "hero.text": "Each timepiece is the fruit of a Swiss savoir-faire where tradition and innovation converge — assembled by hand, in the Jura, in strictly limited editions.",
  "hero.location": "La Chaux-de-Fonds · Switzerland",

  "manufacture.eyebrow": "The manufacture",
  "manufacture.title.line1": "138 years",
  "manufacture.title.line2": "of mechanical obsession.",
  "manufacture.p1": "Founded in 1887 by Auguste Vermont in a Jura farmhouse, the Éclipse manufacture never yielded to the calls of industrialisation. Three generations later, it remains an independent house — 72 artisans, a single workshop, one and the same standard.",
  "manufacture.p2": "We produce fewer than 500 timepieces each year. Every calibre is designed, machined, decorated and regulated under our roof. Every piece bears the name of the master watchmaker who assembled it. Time, here, is not counted — it is experienced.",
  "manufacture.stat.foundation": "Year of foundation",
  "manufacture.stat.artisans": "Master watchmakers",
  "manufacture.stat.pieces": "Pieces produced per year",
  "manufacture.stat.control": "Quality checkpoints per piece",

  "collection.eyebrow": "The collection",
  "collection.title.line1": "Three lines,",
  "collection.title.line2": "one same standard.",
  "collection.intro": "Each line embodies a facet of our watchmaking — classical heritage, mechanical daring, sporting precision. Three ways to inhabit time.",
  "collection.label.mouvement": "Movement",
  "collection.label.reserve": "Power reserve",
  "collection.label.diametre": "Diameter",
  "collection.label.materiaux": "Materials",
  "collection.label.reserveFull": "Power reserve",
  "collection.label.case": "Case",
  "collection.label.frequence": "Frequency",
  "collection.label.etancheite": "Water resistance",
  "collection.label.verre": "Crystal",
  "collection.label.bracelet": "Strap",
  "collection.tag": "Collection",
  "collection.notFound": "Collection not found",
  "collection.otherTitle": "Continue exploring",
  "collection.techEyebrow": "Technical specifications",
  "collection.techTitle": "Specifications",
  "collection.galleryEyebrow": "Gallery",
  "collection.timepieceEyebrow": "The timepiece",
  "collection.rdvEyebrow": "Private appointment",
  "collection.rdvTitle": "Discover the",
  "collection.rdvTitle2": "in the salon.",
  "collection.rdvText": "Our advisors welcome you by appointment, Tuesday through Saturday, in our private salon in La Chaux-de-Fonds.",

  "craft.eyebrow": "The craftsmanship",
  "craft.title.line1": "Six gestures,",
  "craft.title.line2": "a single discipline.",

  "ateliers.eyebrow": "The ateliers",
  "ateliers.title.line1": "Natural light,",
  "ateliers.title.line2": "silent gestures.",
  "ateliers.text": "Our ateliers occupy a former 1902 factory, restored stone by stone. The north-facing windows offer watchmakers the steady light indispensable to work through the loupe.",

  "eng.eyebrow": "Our commitments",
  "eng.title.line1": "A watchmaking",
  "eng.title.line2": "of conviction.",
  "eng.swiss.title": "Full Swiss Made",
  "eng.swiss.text": "One hundred percent of our components are designed and crafted in the Swiss Jura.",
  "eng.dur.title": "Sustainability",
  "eng.dur.text": "Certified recycled gold, vegetable-tanned leathers, hydro-electric energy.",
  "eng.exc.title": "Excellence",
  "eng.exc.text": "Each timepiece is signed by the master watchmaker who assembled it.",
  "eng.resp.title": "Responsible production",
  "eng.resp.text": "A limited series of 480 pieces per year, never more.",
  "eng.tra.title": "Transmission",
  "eng.tra.text": "Our in-house school trains six young watchmakers every year.",

  "journal.eyebrow": "The journal",
  "journal.title.line1": "Chronicles",
  "journal.title.line2": "from the manufacture.",
  "journal.intro": "Reportages, watchmaker portraits, limited editions: the journal of the manufacture, published four times a year.",
  "journal.by": "By",
  "journal.previous": "Previous article",
  "journal.next": "Next article",
  "journal.related": "Continue reading",
  "journal.notFound": "Article not found",
  "journal.notFoundText": "This article does not exist or has been withdrawn.",

  "contact.eyebrow": "Contact",
  "contact.title.line1": "Meet us",
  "contact.title.line2": "at the manufacture.",
  "contact.text": "Our advisors welcome you by appointment, Tuesday through Saturday, in our private salon. Each visit is unique and lasts around two hours.",
  "form.prenom": "First name",
  "form.nom": "Last name",
  "form.email": "Email address",
  "form.phone": "Phone (optional)",
  "form.subject": "Subject",
  "form.message": "Message",
  "form.subject.appointment": "Book an appointment",
  "form.subject.info": "Collection enquiry",
  "form.subject.sav": "After-sales service",
  "form.subject.press": "Press",
  "form.sending": "Sending…",
  "form.err.prenom": "First name required",
  "form.err.nom": "Last name required",
  "form.err.email": "Invalid email address",
  "form.err.message": "Please write at least ten characters",
  "form.success.title": "Message received,",
  "form.success.text": "Our team will reply within forty-eight working hours, at",
  "form.success.text2": "For urgent matters, please call the salon on +41 32 000 18 87.",
  "form.success.again": "Send another message",

  "footer.contactTitle": "Contact",
  "footer.newsletterTitle": "Receive our editions",
  "footer.newsletterText": "Two to three mailings per year. No commercial solicitation.",
  "footer.newsletterPlaceholder": "Your email address",
  "footer.newsletterErr": "Please enter a valid email address.",
  "footer.newsletterOk": "Thank you — your subscription for {email} is confirmed.",
  "footer.newsletterSending": "Sending…",
  "footer.socialTitle": "Follow us",
  "footer.navTitle": "Explore",
  "footer.legalTitle": "Information",
  "footer.brandText": "Independent Swiss watch manufacture — founded in 1887, based in La Chaux-de-Fonds, in the Jura.",
  "footer.copyright": "Atelier Éclipse Horlogerie — All rights reserved",
  "footer.mentions": "Legal notice",
  "footer.privacy": "Privacy",
  "footer.cookies": "Cookies",

  "e404.title": "404",
  "e404.text": "The page you are looking for seems to have lost itself in the gears of time.",

  "lang.switch": "Language",

  "readingTime.min": "min read",
};

const dicts: Record<Lang, Dict> = { fr, en };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string, vars?: Record<string, string>) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "atelier-eclipse:lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (stored === "fr" || stored === "en") setLangState(stored);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  };

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => {
        const raw = dicts[lang][key] ?? dicts.fr[key] ?? key;
        if (!vars) return raw;
        return raw.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");
      },
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Fallback so pure server pre-render never crashes if provider is missing
    return {
      lang: "fr",
      setLang: () => {},
      t: (key, vars) => {
        const raw = fr[key] ?? key;
        if (!vars) return raw;
        return raw.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");
      },
    };
  }
  return ctx;
}

// Helper for content records with per-language fields.
export function pick<T>(record: { fr: T; en?: T } | T, lang: Lang): T {
  if (record && typeof record === "object" && "fr" in (record as object)) {
    const r = record as { fr: T; en?: T };
    return (lang === "en" && r.en !== undefined ? r.en : r.fr) as T;
  }
  return record as T;
}