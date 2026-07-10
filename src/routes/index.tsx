import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Instagram,
  Facebook,
  Youtube,
  Mail,
  MapPin,
  Phone,
  Mountain,
  Leaf,
  Gem,
  Recycle,
  GraduationCap,
} from "lucide-react";

import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";

import heroMovement from "@/assets/hero-movement.jpg";
import atelierWatchmaker from "@/assets/atelier-watchmaker.jpg";
import heritageWorkshop from "@/assets/heritage-workshop.jpg";
import watchHeritage from "@/assets/watch-heritage.jpg";
import watchCeleste from "@/assets/watch-celeste.jpg";
import watchMeridien from "@/assets/watch-meridien.jpg";
import craftDesign from "@/assets/craft-design.jpg";
import craftMachining from "@/assets/craft-machining.jpg";
import craftAnglage from "@/assets/craft-anglage.jpg";
import craftAssembly from "@/assets/craft-assembly.jpg";
import craftRegulation from "@/assets/craft-regulation.jpg";
import craftQuality from "@/assets/craft-quality.jpg";
import galleryAtelier from "@/assets/gallery-atelier.jpg";
import galleryMachine from "@/assets/gallery-machine.jpg";
import galleryMacro from "@/assets/gallery-macro.jpg";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const collections = [
  {
    name: "Héritage 1887",
    image: watchHeritage,
    description:
      "L'expression pure du garde-temps classique. Cadran laqué noir profond, aiguilles feuille en or jaune.",
    mouvement: "Calibre AE-321 automatique",
    reserve: "72 heures",
    diametre: "39 mm",
    materiaux: "Or jaune 18 ct · Alligator",
  },
  {
    name: "Céleste Tourbillon",
    image: watchCeleste,
    description:
      "Un manifeste mécanique. Mouvement squeletté, tourbillon volant apparent, architecture ouverte sur la lumière.",
    mouvement: "Calibre AE-908 tourbillon",
    reserve: "96 heures",
    diametre: "41 mm",
    materiaux: "Or rose 18 ct · Alligator noir",
  },
  {
    name: "Méridien Chronographe",
    image: watchMeridien,
    description:
      "L'élégance sportive du chronographe suisse. Compteurs guillochés or, échelle tachymétrique gravée.",
    mouvement: "Calibre AE-450 chrono",
    reserve: "65 heures",
    diametre: "40 mm",
    materiaux: "Acier poli-brossé · Alligator",
  },
];

const savoirFaire = [
  { step: "01", title: "Conception", image: craftDesign, text: "Chaque calibre naît sur la planche à dessin, entre tradition graphique et calcul contemporain." },
  { step: "02", title: "Usinage", image: craftMachining, text: "Nos platines et ponts sont taillés au micron dans le laiton doré, puis rhodinés." },
  { step: "03", title: "Anglage", image: craftAnglage, text: "Chaque angle est chanfreiné et poli à la main. Une opération invisible qui définit l'excellence." },
  { step: "04", title: "Assemblage", image: craftAssembly, text: "Un maître horloger assemble un mouvement complet — parfois durant plusieurs semaines." },
  { step: "05", title: "Réglage", image: craftRegulation, text: "Le mouvement est ajusté dans cinq positions afin d'atteindre une précision chronométrique." },
  { step: "06", title: "Contrôle qualité", image: craftQuality, text: "Six cent points de contrôle avant qu'une pièce ne quitte la manufacture." },
];

const engagements = [
  { icon: Mountain, title: "Swiss Made intégral", text: "100 % de nos composants sont pensés et façonnés dans le Jura suisse." },
  { icon: Leaf, title: "Durabilité", text: "Or recyclé certifié, cuirs à tannage végétal, énergie hydraulique." },
  { icon: Gem, title: "Excellence", text: "Chaque garde-temps est signé par le maître horloger qui l'a assemblé." },
  { icon: Recycle, title: "Production responsable", text: "Une série limitée à 480 pièces par an, jamais plus." },
  { icon: GraduationCap, title: "Transmission", text: "Notre école interne forme chaque année six jeunes horlogers." },
];

const articles = [
  {
    tag: "Manufacture",
    date: "Octobre 2025",
    title: "L'art oublié du perlage manuel",
    excerpt:
      "Reportage dans notre atelier de finition, où une aiguille de bois et de la poudre de diamant dessinent encore les décors des ponts.",
    image: craftAnglage,
  },
  {
    tag: "Portrait",
    date: "Août 2025",
    title: "Élise Vermont, maître horloger",
    excerpt:
      "Trente ans passés à assembler des tourbillons. Rencontre avec la doyenne de nos ateliers, à quelques mois de sa succession.",
    image: atelierWatchmaker,
  },
  {
    tag: "Édition limitée",
    date: "Juin 2025",
    title: "Céleste — vingt pièces pour l'anniversaire",
    excerpt:
      "Une série strictement numérotée de vingt tourbillons, célébrant les 138 ans de la manufacture. Livraison au printemps 2026.",
    image: watchCeleste,
  },
];

function Home() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground selection:bg-gold/30 selection:text-bone">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative flex min-h-[100dvh] w-full items-end overflow-hidden">
          <div
            className="absolute inset-0"
            style={{ transform: `translate3d(0, ${scrollY * 0.35}px, 0)` }}
          >
            <img
              src={heroMovement}
              alt="Mouvement mécanique suisse haute horlogerie"
              width={1920}
              height={1280}
              className="h-[115%] w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
          </div>

          <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
            <Reveal>
              <div className="mb-8 flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">Manufacture indépendante · Depuis 1887</span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <h1 className="max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-bone sm:text-6xl md:text-7xl lg:text-[92px]">
                Le temps façonné
                <br />
                <span className="italic text-gold-soft">avec précision.</span>
              </h1>
            </Reveal>

            <Reveal delay={260}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
                Chaque garde-temps est le fruit d'un savoir-faire suisse où
                tradition et innovation se rencontrent — assemblé à la main,
                dans le Jura, en série strictement limitée.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#collection"
                  className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink transition-all duration-500 hover:bg-gold-soft"
                >
                  Découvrir la collection
                  <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#savoir-faire"
                  className="group inline-flex items-center justify-center gap-3 border border-bone/30 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-bone transition-all duration-500 hover:border-gold hover:text-gold"
                >
                  Notre savoir-faire
                </a>
              </div>
            </Reveal>

            <div className="mt-24 flex items-end justify-between text-[10px] uppercase tracking-[0.3em] text-bone/50">
              <div className="hidden sm:block">La Chaux-de-Fonds · Suisse</div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline">Scroll</span>
                <span className="block h-10 w-px bg-gradient-to-b from-gold to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* PRESENTATION */}
        <section id="manufacture" className="relative border-t border-white/5 py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="mb-16 flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">La manufacture</span>
              </div>
            </Reveal>

            <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
              <Reveal className="lg:col-span-5">
                <h2 className="font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
                  Cent trente-huit années
                  <br />
                  <span className="italic text-gold-soft">d'obsession mécanique.</span>
                </h2>
              </Reveal>

              <div className="lg:col-span-7 lg:pt-4">
                <Reveal>
                  <p className="text-lg leading-relaxed text-bone/80">
                    Fondée en 1887 par Auguste Vermont dans une ferme du Jura,
                    la manufacture Éclipse n'a jamais cédé aux sirènes de
                    l'industrialisation. Trois générations plus tard, elle
                    demeure une maison indépendante — soixante-douze artisans,
                    un seul atelier, une même exigence.
                  </p>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-6 text-base leading-relaxed text-bone/60">
                    Nous produisons moins de cinq cent garde-temps par an. Chaque
                    calibre est conçu, usiné, décoré et réglé sous notre toit.
                    Chaque pièce est signée du nom du maître horloger qui l'a
                    assemblée. Le temps, ici, ne se compte pas — il s'éprouve.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="mt-24 grid gap-6 lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-7">
                <figure className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={heritageWorkshop}
                    alt="Vue intérieure de la manufacture Éclipse — atelier historique"
                    width={1600}
                    height={1104}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>

              <div className="flex flex-col justify-end gap-8 lg:col-span-5">
                <Reveal delay={100}>
                  <figure className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={atelierWatchmaker}
                      alt="Un horloger assemble un calibre à la loupe binoculaire"
                      width={1600}
                      height={1200}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </figure>
                </Reveal>
              </div>
            </div>

            {/* Chiffres */}
            <Reveal>
              <dl className="mt-24 grid grid-cols-2 gap-y-10 border-t border-white/10 pt-16 lg:grid-cols-4 lg:gap-8">
                {[
                  { k: "1887", v: "Année de fondation" },
                  { k: "72", v: "Artisans horlogers" },
                  { k: "<500", v: "Pièces produites par an" },
                  { k: "600", v: "Points de contrôle" },
                ].map((s) => (
                  <div key={s.k}>
                    <dt className="font-serif text-5xl text-gold sm:text-6xl">{s.k}</dt>
                    <dd className="mt-3 text-[11px] uppercase tracking-[0.24em] text-bone/60">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* COLLECTIONS */}
        <section id="collection" className="relative border-t border-white/5 bg-[color-mix(in_oklab,var(--ink)_92%,black)] py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <Reveal>
                <div>
                  <div className="mb-6 flex items-center gap-4">
                    <span className="gold-rule" />
                    <span className="eyebrow">La collection</span>
                  </div>
                  <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
                    Trois lignes,
                    <br />
                    <span className="italic text-gold-soft">une même exigence.</span>
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="max-w-md text-base leading-relaxed text-bone/60">
                  Chaque ligne incarne une facette de notre horlogerie —
                  l'héritage classique, l'audace mécanique, la précision
                  sportive. Trois manières de habiter le temps.
                </p>
              </Reveal>
            </div>

            <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {collections.map((c, i) => (
                <Reveal key={c.name} delay={i * 100}>
                  <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-card transition-all duration-700 hover:border-gold/40">
                    <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                      <img
                        src={c.image}
                        alt={`Montre ${c.name}`}
                        width={1200}
                        height={1500}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col p-8 lg:p-10">
                      <span className="text-[10px] uppercase tracking-[0.32em] text-gold">Collection</span>
                      <h3 className="mt-3 font-serif text-3xl text-bone">{c.name}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-bone/70">{c.description}</p>
                      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 text-xs">
                        {[
                          ["Mouvement", c.mouvement],
                          ["Réserve", c.reserve],
                          ["Diamètre", c.diametre],
                          ["Matériaux", c.materiaux],
                        ].map(([k, v]) => (
                          <div key={k}>
                            <dt className="text-[10px] uppercase tracking-[0.22em] text-bone/40">{k}</dt>
                            <dd className="mt-1.5 text-bone/85">{v}</dd>
                          </div>
                        ))}
                      </dl>
                      <a
                        href="#contact"
                        className="mt-10 inline-flex items-center gap-2 self-start border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold transition-all duration-500 hover:border-gold"
                      >
                        Prendre rendez-vous
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SAVOIR-FAIRE */}
        <section id="savoir-faire" className="relative border-t border-white/5 py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">Le savoir-faire</span>
              </div>
              <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
                Six gestes,
                <br />
                <span className="italic text-gold-soft">une seule discipline.</span>
              </h2>
            </Reveal>

            <ol className="mt-20 space-y-24 lg:space-y-32">
              {savoirFaire.map((s, i) => (
                <Reveal key={s.step} as="li">
                  <div className={`grid gap-10 lg:grid-cols-12 lg:gap-16 ${i % 2 === 1 ? "lg:[&>figure]:col-start-7" : ""}`}>
                    <figure className={`relative aspect-[4/3] overflow-hidden lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                      <img
                        src={s.image}
                        alt={`Étape ${s.step} — ${s.title}`}
                        width={1400}
                        height={1000}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </figure>
                    <div className={`flex flex-col justify-center lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                      <span className="font-serif text-6xl text-gold/40 lg:text-7xl">{s.step}</span>
                      <h3 className="mt-4 font-serif text-3xl text-bone sm:text-4xl">{s.title}</h3>
                      <p className="mt-6 max-w-md text-base leading-relaxed text-bone/70">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ATELIERS — Galerie */}
        <section id="ateliers" className="relative border-t border-white/5 bg-[color-mix(in_oklab,var(--ink)_92%,black)] py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <Reveal>
                <div>
                  <div className="mb-6 flex items-center gap-4">
                    <span className="gold-rule" />
                    <span className="eyebrow">Les ateliers</span>
                  </div>
                  <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
                    Lumière naturelle,
                    <br />
                    <span className="italic text-gold-soft">gestes silencieux.</span>
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="max-w-md text-sm leading-relaxed text-bone/60">
                  Nos ateliers occupent une ancienne fabrique de 1902,
                  restaurée pierre à pierre. Les fenêtres, orientées nord,
                  offrent aux horlogers une lumière stable, indispensable au
                  travail à la loupe.
                </p>
              </Reveal>
            </div>

            <div className="mt-20 grid gap-4 lg:grid-cols-12 lg:gap-6">
              <Reveal className="lg:col-span-8">
                <figure className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={galleryAtelier}
                    alt="Atelier principal — vue d'ensemble avec vue sur le lac"
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
              <Reveal className="lg:col-span-4" delay={120}>
                <figure className="relative aspect-[4/5] h-full overflow-hidden">
                  <img
                    src={galleryMachine}
                    alt="Tour d'horloger vintage en laiton"
                    width={1200}
                    height={1500}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
              <Reveal className="lg:col-span-5" delay={80}>
                <figure className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={galleryMacro}
                    alt="Macro d'un balancier et de sa spirale"
                    width={1400}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
              <Reveal className="lg:col-span-7" delay={160}>
                <figure className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={atelierWatchmaker}
                    alt="Horloger à la loupe binoculaire"
                    width={1600}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ENGAGEMENTS */}
        <section id="engagements" className="relative border-t border-white/5 py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">Nos engagements</span>
              </div>
              <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
                Une horlogerie
                <br />
                <span className="italic text-gold-soft">de conviction.</span>
              </h2>
            </Reveal>

            <div className="mt-20 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
              {engagements.map((e, i) => (
                <Reveal key={e.title} delay={i * 60}>
                  <div className="flex h-full flex-col gap-6 bg-background p-8 lg:p-10">
                    <e.icon className="h-7 w-7 text-gold" strokeWidth={1.2} />
                    <h3 className="font-serif text-xl text-bone">{e.title}</h3>
                    <p className="text-sm leading-relaxed text-bone/60">{e.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* JOURNAL */}
        <section id="journal" className="relative border-t border-white/5 bg-[color-mix(in_oklab,var(--ink)_92%,black)] py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <Reveal>
                <div>
                  <div className="mb-6 flex items-center gap-4">
                    <span className="gold-rule" />
                    <span className="eyebrow">Le journal</span>
                  </div>
                  <h2 className="font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
                    Chroniques
                    <br />
                    <span className="italic text-gold-soft">de la manufacture.</span>
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <a
                  href="#journal"
                  className="inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold hover:border-gold"
                >
                  Tous les articles <ArrowUpRight size={14} />
                </a>
              </Reveal>
            </div>

            <div className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {articles.map((a, i) => (
                <Reveal key={a.title} delay={i * 100}>
                  <article className="group flex h-full flex-col">
                    <figure className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={a.image}
                        alt={a.title}
                        width={1200}
                        height={1500}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                      />
                    </figure>
                    <div className="mt-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-bone/50">
                      <span className="text-gold">{a.tag}</span>
                      <span>·</span>
                      <span>{a.date}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-tight text-bone transition-colors group-hover:text-gold-soft">
                      {a.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-bone/60">{a.excerpt}</p>
                    <a href="#journal" className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gold">
                      Lire l'article <ArrowUpRight size={14} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative border-t border-white/5 py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-5">
                <Reveal>
                  <div className="mb-6 flex items-center gap-4">
                    <span className="gold-rule" />
                    <span className="eyebrow">Contact</span>
                  </div>
                  <h2 className="font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[56px]">
                    Rencontrons-nous
                    <br />
                    <span className="italic text-gold-soft">à la manufacture.</span>
                  </h2>
                  <p className="mt-8 max-w-md text-base leading-relaxed text-bone/70">
                    Nos conseillers vous reçoivent sur rendez-vous, du mardi au
                    samedi, dans notre salon privé. Chaque visite est unique et
                    dure environ deux heures.
                  </p>
                </Reveal>

                <Reveal delay={120}>
                  <ul className="mt-12 space-y-6 text-sm text-bone/80">
                    <li className="flex items-start gap-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.4} />
                      <span>
                        12 Rue de la Manufacture
                        <br />
                        2300 La Chaux-de-Fonds, Suisse
                      </span>
                    </li>
                    <li className="flex items-start gap-4">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.4} />
                      <span>+41 32 000 18 87</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.4} />
                      <span>salon@atelier-eclipse.ch</span>
                    </li>
                  </ul>
                </Reveal>

                <Reveal delay={200}>
                  <div className="mt-12 aspect-[16/10] overflow-hidden border border-white/10 grayscale">
                    <iframe
                      title="Carte — Manufacture Éclipse, La Chaux-de-Fonds"
                      src="https://www.google.com/maps?q=La+Chaux-de-Fonds,+Suisse&output=embed"
                      className="h-full w-full opacity-80"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </Reveal>
              </div>

              <Reveal className="lg:col-span-7" delay={80}>
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="grid gap-6 border border-white/10 bg-card p-8 lg:p-12"
                  aria-label="Formulaire de contact"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="prenom" label="Prénom" />
                    <Field id="nom" label="Nom" />
                  </div>
                  <Field id="email" label="Adresse e-mail" type="email" />
                  <Field id="tel" label="Téléphone (optionnel)" type="tel" required={false} />
                  <div className="flex flex-col gap-2">
                    <label htmlFor="objet" className="text-[10px] uppercase tracking-[0.28em] text-bone/50">
                      Objet
                    </label>
                    <select
                      id="objet"
                      className="border-b border-white/15 bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold"
                    >
                      <option className="bg-ink">Prendre rendez-vous</option>
                      <option className="bg-ink">Renseignement collection</option>
                      <option className="bg-ink">Service après-vente</option>
                      <option className="bg-ink">Presse</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-[10px] uppercase tracking-[0.28em] text-bone/50">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="border-b border-white/15 bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-4 inline-flex items-center justify-center gap-3 self-start bg-gold px-10 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink transition-all duration-500 hover:bg-gold-soft"
                  >
                    Envoyer le message
                    <ArrowUpRight size={14} />
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[color-mix(in_oklab,var(--ink)_96%,black)] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/60">
                  <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
                <span className="font-serif text-[15px] tracking-[0.28em] text-bone">
                  ATELIER ÉCLIPSE
                </span>
              </div>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/55">
                Manufacture horlogère suisse indépendante — fondée en 1887,
                installée à La Chaux-de-Fonds, dans le Jura.
              </p>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-gold">Recevoir nos éditions</h3>
              <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex items-center border-b border-white/15">
                <label htmlFor="newsletter" className="sr-only">
                  Adresse e-mail
                </label>
                <input
                  id="newsletter"
                  type="email"
                  placeholder="Votre adresse e-mail"
                  className="flex-1 bg-transparent py-3 text-sm text-bone placeholder:text-bone/40 outline-none"
                />
                <button type="submit" aria-label="S'inscrire à la newsletter" className="p-2 text-gold hover:text-gold-soft">
                  <ArrowUpRight size={18} />
                </button>
              </form>
              <p className="mt-3 text-[11px] text-bone/40">
                Deux à trois envois par an. Aucune sollicitation commerciale.
              </p>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-gold">Nous suivre</h3>
              <div className="mt-6 flex items-center gap-3">
                {[
                  { icon: Instagram, label: "Instagram" },
                  { icon: Facebook, label: "Facebook" },
                  { icon: Youtube, label: "YouTube" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center border border-white/10 text-bone/70 transition-all duration-500 hover:border-gold hover:text-gold"
                  >
                    <s.icon size={16} strokeWidth={1.4} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/5 pt-8 text-[11px] uppercase tracking-[0.24em] text-bone/40 md:flex-row md:items-center">
            <span>© {new Date().getFullYear()} Atelier Éclipse Horlogerie — Tous droits réservés</span>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#" className="hover:text-gold">Mentions légales</a>
              <a href="#" className="hover:text-gold">Politique de confidentialité</a>
              <a href="#" className="hover:text-gold">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Field({
  id,
  label,
  type = "text",
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[10px] uppercase tracking-[0.28em] text-bone/50">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        className="border-b border-white/15 bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}