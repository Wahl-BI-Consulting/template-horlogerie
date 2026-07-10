import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/mentions-legales")({
  component: MentionsLegales,
  head: () => ({
    meta: [
      { title: "Mentions légales — Atelier Éclipse Horlogerie" },
      { name: "description", content: "Mentions légales de la manufacture Atelier Éclipse Horlogerie — informations éditeur, hébergement, propriété intellectuelle." },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "Mentions légales — Atelier Éclipse Horlogerie" },
      { property: "og:description", content: "Informations légales relatives au site de la manufacture Atelier Éclipse." },
      { property: "og:url", content: "https://atelier-eclipse.lovable.app/mentions-legales" },
    ],
    links: [{ rel: "canonical", href: "https://atelier-eclipse.lovable.app/mentions-legales" }],
  }),
});

function MentionsLegales() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-40 lg:px-10 lg:pt-48">
        <span className="eyebrow">Informations légales</span>
        <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
          Mentions légales
        </h1>
        <div className="mt-12 space-y-10 text-sm leading-relaxed text-bone/75">
          <section>
            <h2 className="font-serif text-2xl text-bone">Éditeur</h2>
            <p className="mt-4">
              Atelier Éclipse Horlogerie SA<br />
              12 Rue de la Manufacture — 2300 La Chaux-de-Fonds, Suisse<br />
              N° IDE : CHE-123.456.789<br />
              Téléphone : +41 32 000 18 87<br />
              Courriel : salon@atelier-eclipse.ch
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Directeur de la publication</h2>
            <p className="mt-4">Monsieur Auguste Vermont III, Président du Directoire.</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Hébergement</h2>
            <p className="mt-4">
              Ce site est hébergé sur une infrastructure edge distribuée. Les
              demandes techniques peuvent être adressées à l'éditeur.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Propriété intellectuelle</h2>
            <p className="mt-4">
              L'ensemble des contenus présents sur ce site — textes,
              photographies, illustrations, marques et logos — est la propriété
              exclusive de la maison Atelier Éclipse Horlogerie, à l'exception
              des visuels génériques utilisés à titre d'illustration. Toute
              reproduction, représentation ou diffusion, totale ou partielle,
              sans autorisation écrite préalable est strictement interdite et
              constitutive de contrefaçon.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Responsabilité</h2>
            <p className="mt-4">
              Les informations diffusées sur ce site sont données à titre
              indicatif. La maison Atelier Éclipse ne saurait être tenue
              responsable d'éventuelles erreurs, omissions, ou des conséquences
              d'une mauvaise utilisation des informations mises à disposition.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Droit applicable</h2>
            <p className="mt-4">
              Les présentes mentions sont soumises au droit suisse. Tout
              différend relatif à leur interprétation ou à leur exécution
              relève de la compétence exclusive des tribunaux de La
              Chaux-de-Fonds.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}