import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/cookies")({
  component: CookiesPage,
  head: () => ({
    meta: [
      { title: "Gestion des cookies — Atelier Éclipse Horlogerie" },
      { name: "description", content: "Comment nous utilisons les cookies sur le site de la manufacture Atelier Éclipse Horlogerie." },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "Gestion des cookies — Atelier Éclipse Horlogerie" },
      { property: "og:description", content: "Notre politique de cookies et vos choix." },
      { property: "og:url", content: "https://atelier-eclipse.lovable.app/cookies" },
    ],
    links: [{ rel: "canonical", href: "https://atelier-eclipse.lovable.app/cookies" }],
  }),
});

function CookiesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-40 lg:px-10 lg:pt-48">
        <span className="eyebrow">Cookies</span>
        <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
          Gestion des cookies
        </h1>
        <div className="mt-12 space-y-10 text-sm leading-relaxed text-bone/75">
          <section>
            <h2 className="font-serif text-2xl text-bone">Ce qu'est un cookie</h2>
            <p className="mt-4">
              Un cookie est un petit fichier texte déposé sur votre appareil
              par le site que vous visitez. Il permet de conserver certaines
              informations d'usage entre deux visites.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Cookies techniques</h2>
            <p className="mt-4">
              Ce site utilise exclusivement des cookies techniques
              nécessaires à son bon fonctionnement (mémorisation de vos
              préférences d'affichage, sécurité de session). Ils ne
              nécessitent pas de consentement.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Cookies de mesure d'audience</h2>
            <p className="mt-4">
              Nous utilisons une mesure d'audience anonymisée, sans transfert
              de données personnelles hors de Suisse. Aucun profil publicitaire
              n'est constitué.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Cookies tiers</h2>
            <p className="mt-4">
              La carte affichée sur la page contact provient de Google Maps
              et peut déposer des cookies tiers. Vous pouvez consulter le site
              sans afficher cette carte si vous le souhaitez.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Vos choix</h2>
            <p className="mt-4">
              Vous pouvez à tout moment paramétrer votre navigateur pour
              refuser tout ou partie des cookies. Le bon fonctionnement du
              site peut alors être partiellement affecté.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}