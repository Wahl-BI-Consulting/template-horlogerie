import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { getArticles } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/journal")({
  component: JournalIndex,
  head: () => ({
    meta: [
      { title: "Journal — Chroniques de la manufacture | Atelier Éclipse" },
      { name: "description", content: "Reportages, portraits et éditions limitées : découvrez les chroniques de la manufacture Atelier Éclipse Horlogerie." },
      { property: "og:title", content: "Journal — Chroniques de la manufacture" },
      { property: "og:description", content: "Reportages, portraits et éditions limitées de la maison Atelier Éclipse." },
      { property: "og:url", content: "https://atelier-eclipse.lovable.app/journal" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://atelier-eclipse.lovable.app/journal" }],
  }),
});

function JournalIndex() {
  const { t, lang } = useLang();
  const articles = getArticles(lang);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-6 pb-24 pt-40 lg:px-10 lg:pt-48">
        <Reveal>
          <div className="mb-6 flex items-center gap-4">
            <span className="gold-rule" />
            <span className="eyebrow">{t("journal.eyebrow")}</span>
          </div>
          <h1 className="font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-[64px]">
            {t("journal.title.line1")}
            <br />
            <span className="italic text-gold-soft">{t("journal.title.line2")}</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/70">{t("journal.intro")}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 100}>
              <article className="group flex h-full flex-col">
                <Link to="/journal/$slug" params={{ slug: a.slug }} className="block">
                  <figure className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.imageAlt}
                      width={1200}
                      height={1500}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                  </figure>
                </Link>
                <div className="mt-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-bone/50">
                  <span className="text-gold">{a.tag}</span>
                  <span>·</span>
                  <span>{a.date}</span>
                </div>
                <h2 className="mt-4 font-serif text-2xl leading-tight text-bone transition-colors group-hover:text-gold-soft">
                  <Link to="/journal/$slug" params={{ slug: a.slug }}>{a.title}</Link>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-bone/60">{a.excerpt}</p>
                <Link
                  to="/journal/$slug"
                  params={{ slug: a.slug }}
                  className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gold"
                >
                  {t("cta.readArticle")} <ArrowUpRight size={14} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}