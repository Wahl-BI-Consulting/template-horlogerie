import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { z } from "zod";

const emailSchema = z.string().trim().email();

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setStatus("error");
      setMessage("Merci d'indiquer une adresse e-mail valide.");
      return;
    }
    setStatus("success");
    setMessage(`Merci — votre inscription à ${result.data} est confirmée.`);
    setEmail("");
  };

  return (
    <footer className="border-t border-white/10 bg-[color-mix(in_oklab,var(--ink)_96%,black)] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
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
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">Nous joindre</h2>
            <ul className="mt-6 space-y-4 text-sm text-bone/70">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold/70" strokeWidth={1.4} />
                <span>12 Rue de la Manufacture, 2300 La Chaux-de-Fonds, Suisse</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-gold/70" strokeWidth={1.4} />
                <a href="tel:+41320001887" className="hover:text-gold">+41 32 000 18 87</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-gold/70" strokeWidth={1.4} />
                <a href="mailto:salon@atelier-eclipse.ch" className="hover:text-gold">salon@atelier-eclipse.ch</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">Recevoir nos éditions</h2>
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex items-start gap-3 border border-gold/30 bg-card p-5"
              >
                <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full border border-gold/60 text-gold">
                  <Check size={12} strokeWidth={2} />
                </span>
                <p className="text-sm leading-relaxed text-bone/80">{message}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div
                  className={`mt-6 flex items-center border-b transition-colors ${
                    status === "error" ? "border-destructive" : "border-white/15 focus-within:border-gold"
                  }`}
                >
                  <label htmlFor="newsletter" className="sr-only">Adresse e-mail</label>
                  <input
                    id="newsletter"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") {
                        setStatus("idle");
                        setMessage("");
                      }
                    }}
                    aria-invalid={status === "error"}
                    aria-describedby="newsletter-help"
                    placeholder="Votre adresse e-mail"
                    className="flex-1 bg-transparent py-3 text-sm text-bone placeholder:text-bone/40 outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="S'inscrire à la newsletter"
                    className="p-2 text-gold hover:text-gold-soft"
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </div>
                {status === "error" ? (
                  <p id="newsletter-help" role="alert" className="mt-3 text-[11px] text-destructive">
                    {message}
                  </p>
                ) : (
                  <p id="newsletter-help" className="mt-3 text-[11px] text-bone/40">
                    2 à 3 envois par an. Aucune sollicitation commerciale.
                  </p>
                )}
              </form>
            )}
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