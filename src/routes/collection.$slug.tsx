import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Reveal";
import { getCollectionBySlug, getCollectionSlugs, getCollections } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/collection/$slug")({
  loader: ({ params }) => {
    if (!getCollectionSlugs().includes(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData, params }) => {
    const slug = loaderData?.slug ?? params.slug;
    const c = getCollectionBySlug(slug, "fr");
    if (!c) {
      return {
        meta: [
          { title: "Collection introuvable — Atelier Éclipse" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const url = `https://atelier-eclipse.lovable.app/collection/${slug}`;
    return {
      meta: [
        { title: `${c.name} — ${c.tagline} | Atelier Éclipse` },
        { name: "description", content: c.description },
        { property: "og:title", content: `${c.name} — Atelier Éclipse` },
        { property: "og:description", content: c.description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: c.name,
            description: c.description,
            brand: { "@type": "Brand", name: "Atelier Éclipse Horlogerie" },
          }),
        },
      ],
    };
  },
  notFoundComponent: CollectionNotFound,
  component: CollectionDetail,
});

function CollectionNotFound() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-40 text-center lg:pt-48">
        <h1 className="font-serif text-4xl text-bone">{t("collection.notFound")}</h1>
        <Link to="/" className="mt-10 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold">
          {t("cta.backHome")}
        </Link>
      </main>
      <Footer />
    </div>
  );
}

function CollectionDetail() {
  const { slug } = Route.useLoaderData();
  const { t, lang } = useLang();
  const c = getCollectionBySlug(slug, lang)!;
  const others = getCollections(lang).filter((x) => x.slug !== c.slug);

  const labels: Record<string, string> = {
    mouvement: t("collection.label.mouvement"),
    reserve: t("collection.label.reserveFull"),
    diametre: t("collection.label.case"),
    materiaux: t("collection.label.materiaux"),
    frequence: t("collection.label.frequence"),
    etancheite: t("collection.label.etancheite"),
    verre: t("collection.label.verre"),
    bracelet: t("collection.label.bracelet"),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-32 lg:px-10 lg:pb-24 lg:pt-40">
          <Link to="/" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-bone/60 transition-colors hover:text-gold">
            <ArrowLeft size={14} /> {t("cta.backCollection")}
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <figure className="relative aspect-[4/5] overflow-hidden bg-[color-mix(in_oklab,var(--ink)_92%,black)]">
                <img
                  src={c.image}
                  alt={c.gallery[0]?.alt ?? c.name}
                  width={1200}
                  height={1500}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </figure>
            </Reveal>

            <div className="lg:col-span-5 lg:pt-6">
              <Reveal>
                <div className="flex items-center gap-4">
                  <span className="gold-rule" />
                  <span className="eyebrow">{t("collection.eyebrow")}</span>
                </div>
                <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[56px]">
                  {c.name}
                </h1>
                <p className="mt-4 font-serif text-xl italic text-gold-soft">{c.tagline}.</p>
                <p className="mt-8 text-base leading-relaxed text-bone/75">{c.description}</p>
              </Reveal>

              <Reveal delay={100}>
                <div className="mt-10 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.24em] text-bone/50">
                  {c.serie}
                </div>
                <a
                  href="#rendez-vous"
                  className="mt-8 inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink transition-all duration-500 hover:bg-gold-soft"
                >
                  {t("cta.appointment")}
                  <ArrowUpRight size={14} />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Long description */}
        <section className="border-t border-white/5 py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-6 lg:px-10">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">{t("collection.timepieceEyebrow")}</span>
              </div>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-bone/80">
                {c.longDescription.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Specs */}
        <section className="border-t border-white/5 bg-[color-mix(in_oklab,var(--ink)_92%,black)] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">{t("collection.techEyebrow")}</span>
              </div>
              <h2 className="mt-6 font-serif text-3xl text-bone sm:text-4xl">{t("collection.techTitle")}</h2>
            </Reveal>
            <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {(Object.entries(c.specs) as [string, string][]).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] uppercase tracking-[0.24em] text-gold">{labels[k] ?? k}</dt>
                  <dd className="mt-3 text-sm leading-relaxed text-bone/85">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Gallery */}
        <section className="border-t border-white/5 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">{t("collection.galleryEyebrow")}</span>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {c.gallery.map((g, i) => (
                <Reveal key={g.src + i} delay={i * 80}>
                  <figure className="relative aspect-[4/5] overflow-hidden">
                    <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover" />
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Rendez-vous */}
        <section id="rendez-vous" className="border-t border-white/5 bg-[color-mix(in_oklab,var(--ink)_92%,black)] py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-6 lg:px-10">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="gold-rule" />
                <span className="eyebrow">{t("collection.rdvEyebrow")}</span>
              </div>
              <h2 className="mt-6 font-serif text-3xl leading-[1.05] text-bone sm:text-4xl lg:text-5xl">
                {t("collection.rdvTitle")} {c.name}
                <br />
                <span className="italic text-gold-soft">{t("collection.rdvTitle2")}</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/70">{t("collection.rdvText")}</p>
            </Reveal>
            <div className="mt-10">
              <ContactForm defaultObjet={t("form.subject.appointment")} />
            </div>
          </div>
        </section>

        {/* Autres collections */}
        <section className="border-t border-white/5 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2 className="font-serif text-3xl text-bone sm:text-4xl">{t("collection.otherTitle")}</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {others.map((o) => (
                <article key={o.slug} className="group flex flex-col">
                  <Link to="/collection/$slug" params={{ slug: o.slug }}>
                    <figure className="relative aspect-[4/3] overflow-hidden bg-[color-mix(in_oklab,var(--ink)_92%,black)]">
                      <img src={o.image} alt={o.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                    </figure>
                  </Link>
                  <h3 className="mt-6 font-serif text-2xl text-bone group-hover:text-gold-soft">
                    <Link to="/collection/$slug" params={{ slug: o.slug }}>{o.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-bone/60">{o.tagline}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}