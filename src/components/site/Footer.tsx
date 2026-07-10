import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[color-mix(in_oklab,var(--ink)_96%,black)] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/60">
                <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="font-serif text-[15px] tracking-[0.28em] text-bone">
                ATELIER ÉCLIPSE
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/55">
              Manufacture horlogère suisse indépendante — fondée en 1887,
              installée à La Chaux-de-Fonds, dans le Jura.
            </p>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">Recevoir nos éditions</h2>
            <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex items-center border-b border-white/15">
              <label htmlFor="newsletter" className="sr-only">Adresse e-mail</label>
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
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">Nous suivre</h2>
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

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/5 pt-8 text-[11px] uppercase tracking-[0.24em] text-bone/40 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Atelier Éclipse Horlogerie — Tous droits réservés</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/mentions-legales" className="hover:text-gold">Mentions légales</Link>
            <Link to="/confidentialite" className="hover:text-gold">Confidentialité</Link>
            <Link to="/cookies" className="hover:text-gold">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}