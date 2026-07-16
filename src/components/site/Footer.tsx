import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Instagram, Linkedin, Loader2, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { z } from "zod";
import { useLang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const emailSchema = z.string().trim().email();

export function Footer() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setStatus("error");
      setMessage(t("footer.newsletterErr"));
      return;
    }
    setStatus("sending");
    // Simulated send — replace with real endpoint later.
    window.setTimeout(() => {
      setStatus("success");
      setMessage(t("footer.newsletterOk", { email: result.data }));
      setEmail("");
    }, 900);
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
              {t("footer.brandText")}
            </p>

            <div className="mt-8">
              <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">
                {t("footer.socialTitle")}
              </h2>
              <ul className="mt-4 flex items-center gap-3">
                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="grid h-9 w-9 place-items-center border border-white/15 text-bone/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Instagram size={15} strokeWidth={1.4} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-9 w-9 place-items-center border border-white/15 text-bone/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Linkedin size={15} strokeWidth={1.4} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="grid h-9 w-9 place-items-center border border-white/15 text-bone/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Youtube size={15} strokeWidth={1.4} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">
              {t("footer.navTitle")}
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-bone/70">
              <li><a href="/#collection" className="hover:text-gold">{t("nav.collection")}</a></li>
              <li><a href="/#savoir-faire" className="hover:text-gold">{t("nav.savoirFaire")}</a></li>
              <li><a href="/#ateliers" className="hover:text-gold">{t("nav.ateliers")}</a></li>
              <li><a href="/#engagements" className="hover:text-gold">{t("nav.engagements")}</a></li>
              <li><Link to="/journal" className="hover:text-gold">{t("nav.journal")}</Link></li>
              <li><a href="/#contact" className="hover:text-gold">{t("nav.contact")}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">
              {t("footer.contactTitle")}
            </h2>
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

          <div className="lg:col-span-3">
            <h2 className="text-[10px] uppercase tracking-[0.28em] text-gold">{t("footer.newsletterTitle")}</h2>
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
                  <label htmlFor="newsletter" className="sr-only">{t("form.email")}</label>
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
                    placeholder={t("footer.newsletterPlaceholder")}
                    className="flex-1 bg-transparent py-3 text-sm text-bone placeholder:text-bone/40 outline-none"
                    disabled={status === "sending"}
                  />
                  <button
                    type="submit"
                    aria-label={t("cta.subscribe")}
                    disabled={status === "sending"}
                    className="p-2 text-gold transition-colors hover:text-gold-soft disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <ArrowUpRight size={18} />
                    )}
                  </button>
                </div>
                {status === "error" ? (
                  <p id="newsletter-help" role="alert" className="mt-3 text-[11px] text-destructive">
                    {message}
                  </p>
                ) : (
                  <p id="newsletter-help" className="mt-3 text-[11px] text-bone/40">
                    {status === "sending" ? t("footer.newsletterSending") : t("footer.newsletterText")}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/5 pt-8 text-[11px] uppercase tracking-[0.24em] text-bone/40 md:flex-row md:items-center">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© {new Date().getFullYear()} {t("footer.copyright")}</span>
            <span className="text-bone/25">·</span>
            <a
              href="https://wahl-bi-consulting.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-bone/50 transition-colors hover:text-gold"
            >
              Démonstration réalisée par Wahl BI Consulting
              <ArrowUpRight size={11} strokeWidth={1.6} />
            </a>
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <LanguageSwitcher className="md:hidden" />
            <Link to="/mentions-legales" className="hover:text-gold">{t("footer.mentions")}</Link>
            <Link to="/confidentialite" className="hover:text-gold">{t("footer.privacy")}</Link>
            <Link to="/cookies" className="hover:text-gold">{t("footer.cookies")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}