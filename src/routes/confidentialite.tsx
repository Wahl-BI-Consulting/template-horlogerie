import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/confidentialite")({
  component: Confidentialite,
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — Atelier Éclipse Horlogerie" },
      { name: "description", content: "Politique de confidentialité de la manufacture Atelier Éclipse : données collectées, finalités, droits des utilisateurs." },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "Politique de confidentialité — Atelier Éclipse Horlogerie" },
      { property: "og:description", content: "Comment nous protégeons vos données personnelles." },
      { property: "og:url", content: "https://atelier-eclipse.lovable.app/confidentialite" },
    ],
    links: [{ rel: "canonical", href: "https://atelier-eclipse.lovable.app/confidentialite" }],
  }),
});

function Confidentialite() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-40 lg:px-10 lg:pt-48">
        <span className="eyebrow">Vos données</span>
        <h1 className="mt-6 font-serif text-4xl leading-[1.05] text-bone sm:text-5xl lg:text-6xl">
          Politique de confidentialité
        </h1>
        <p className="mt-6 text-xs uppercase tracking-[0.28em] text-bone/50">Version en vigueur — janvier 2026</p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-bone/75">
          <section>
            <h2 className="font-serif text-2xl text-bone">Responsable du traitement</h2>
            <p className="mt-4">
              Le responsable du traitement des données personnelles collectées
              via ce site est Atelier Éclipse Horlogerie SA, 12 Rue de la
              Manufacture, 2300 La Chaux-de-Fonds, Suisse.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Données collectées</h2>
            <p className="mt-4">
              Nous collectons uniquement les données que vous nous
              communiquez volontairement : prénom, nom, adresse électronique,
              numéro de téléphone, contenu du message. Aucune donnée sensible
              n'est traitée.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Finalités du traitement</h2>
            <p className="mt-4">
              Ces données sont utilisées exclusivement pour répondre à vos
              demandes, organiser un rendez-vous au salon, ou vous adresser
              nos éditions éditoriales si vous en avez fait la demande. Elles
              ne sont jamais transmises à des tiers à des fins commerciales.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Durée de conservation</h2>
            <p className="mt-4">
              Vos données sont conservées durant trois années à compter du
              dernier contact, puis supprimées automatiquement, sauf
              obligation légale contraire.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Vos droits</h2>
            <p className="mt-4">
              Conformément à la Loi fédérale suisse sur la protection des
              données (LPD) et au Règlement européen (RGPD), vous disposez
              d'un droit d'accès, de rectification, d'effacement, de
              limitation, de portabilité et d'opposition. Pour l'exercer,
              écrivez à confidentialite@atelier-eclipse.ch.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-2xl text-bone">Sécurité</h2>
            <p className="mt-4">
              Les échanges avec ce site sont chiffrés en TLS. Nos formulaires
              sont validés côté client et côté serveur. L'accès aux données
              est strictement réservé au personnel habilité du salon.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}