import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, User } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getArticleBySlug, getArticleNeighbors, getArticles, getArticleSlugs } from "@/lib/content";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    if (!getArticleSlugs().includes(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData, params }) => {
    const slug = loaderData?.slug ?? params.slug;
    const a = getArticleBySlug(slug, "fr");
    if (!a) {
      return {
        meta: [
          { title: "Article introuvable — Atelier Éclipse" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const url = `https://atelier-eclipse.lovable.app/journal/${slug}`;
    return {
      meta: [
        { title: `${a.title} — Journal | Atelier Éclipse` },
        { name: "description", content: a.excerpt },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.excerpt,
            author: { "@type": "Person", name: a.author },
          }),
        },
      ],
    };
  },
  notFoundComponent: ArticleNotFound,
  component: ArticleDetail,
});

function ArticleNotFound() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-40 text-center lg:pt-48">
        <h1 className="font-serif text-4xl text-bone">{t("journal.notFound")}</h1>
        <p className="mt-6 text-bone/70">{t("journal.notFoundText")}</p>
        <Link to="/journal" className="mt-10 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold">
          {t("cta.backJournal")}
        </Link>
      </main>
      <Footer />
    </div>
  );
}

function ArticleDetail() {
  const { slug } = Route.useLoaderData();
  const { t, lang } = useLang();
  const article = getArticleBySlug(slug, lang)!;
  const { previous, next } = getArticleNeighbors(slug, lang);
  const others = getArticles(lang).filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <article className="mx-auto max-w-3xl px-6 pb-24 pt-32 lg:px-10 lg:pt-40">
          <Link to="/journal" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-bone/60 transition-colors hover:text-gold">
            <ArrowLeft size={14} /> {t("cta.backJournal")}
          </Link>
          <div className="mt-10 flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-bone/50">
            <span className="text-gold">{article.tag}</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>
          <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-bone/70">{article.excerpt}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-white/10 py-5 text-[11px] uppercase tracking-[0.24em] text-bone/60">
            <span className="inline-flex items-center gap-2">
              <User size={13} className="text-gold" strokeWidth={1.4} />
              {t("journal.by")} {article.author}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={13} className="text-gold" strokeWidth={1.4} />
              {article.readingTime}
            </span>
          </div>

          <figure className="mt-12 aspect-[4/3] overflow-hidden">
            <img
              src={article.image}
              alt={article.imageAlt}
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
          </figure>

          <div className="mt-12 space-y-6 text-base leading-relaxed text-bone/80">
            {article.body.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          <div className="mt-16 border-t border-white/10 pt-10">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold transition-colors hover:border-gold"
            >
              <ArrowLeft size={14} /> {t("cta.backJournal")}
            </Link>
          </div>

          {(previous || next) && (
            <nav
              aria-label={t("journal.related")}
              className="mt-12 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  to="/journal/$slug"
                  params={{ slug: previous.slug }}
                  className="group flex flex-col gap-2 border border-white/10 p-6 transition-colors hover:border-gold/40 sm:col-start-1"
                >
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-bone/50">
                    <ArrowLeft size={12} /> {t("journal.previous")}
                  </span>
                  <span className="font-serif text-lg text-bone group-hover:text-gold-soft sm:text-xl">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" className="hidden sm:block" />
              )}
              {next ? (
                <Link
                  to="/journal/$slug"
                  params={{ slug: next.slug }}
                  className="group flex flex-col items-end gap-2 border border-white/10 p-6 text-right transition-colors hover:border-gold/40 sm:col-start-2"
                >
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-bone/50">
                    {t("journal.next")} <ArrowRight size={12} />
                  </span>
                  <span className="font-serif text-lg text-bone group-hover:text-gold-soft sm:text-xl">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" className="hidden sm:block" />
              )}
            </nav>
          )}
        </article>

        {others.length > 0 && (
          <section className="border-t border-white/5 bg-[color-mix(in_oklab,var(--ink)_92%,black)] py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
              <h2 className="font-serif text-3xl text-bone sm:text-4xl">{t("journal.related")}</h2>
              <div className="mt-12 grid gap-10 md:grid-cols-2">
                {others.map((a) => (
                  <article key={a.slug} className="group flex flex-col">
                    <Link to="/journal/$slug" params={{ slug: a.slug }}>
                      <figure className="relative aspect-[16/10] overflow-hidden">
                        <img src={a.image} alt={a.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                      </figure>
                    </Link>
                    <div className="mt-5 text-[10px] uppercase tracking-[0.28em] text-gold">{a.tag}</div>
                    <h3 className="mt-3 font-serif text-2xl text-bone group-hover:text-gold-soft">
                      <Link to="/journal/$slug" params={{ slug: a.slug }}>{a.title}</Link>
                    </h3>
                    <Link to="/journal/$slug" params={{ slug: a.slug }} className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gold">
                      {t("cta.readArticle")} <ArrowUpRight size={14} />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}