import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavLink = { href: string; labelKey: string; route?: boolean };

const links: NavLink[] = [
  { href: "/#collection", labelKey: "nav.collection" },
  { href: "/#savoir-faire", labelKey: "nav.savoirFaire" },
  { href: "/#ateliers", labelKey: "nav.ateliers" },
  { href: "/#engagements", labelKey: "nav.engagements" },
  { href: "/journal", labelKey: "nav.journal", route: true },
  { href: "/#contact", labelKey: "nav.contact" },
];

export function Header() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[color-mix(in_oklab,var(--ink)_82%,transparent)] border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1480px] items-center justify-between gap-6 px-6 lg:gap-8 lg:px-10 xl:gap-12 xl:px-14">
        <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="Atelier Éclipse Horlogerie">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/60 text-gold transition-transform duration-500 group-hover:rotate-45">
            <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-serif text-[13px] tracking-[0.24em] text-bone sm:text-[15px] sm:tracking-[0.28em]">ATELIER ÉCLIPSE</span>
            <span className="mt-0.5 hidden whitespace-nowrap text-[9px] tracking-[0.42em] text-muted-foreground sm:block">{t("header.brand.line2")}</span>
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center lg:flex lg:gap-6 xl:gap-9 2xl:gap-11" aria-label="Navigation principale">
          {links.map((l) =>
            l.route ? (
              <Link
                key={l.href}
                to={l.href}
                className="group relative whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-bone/80 transition-colors hover:text-gold xl:text-[12px] xl:tracking-[0.22em]"
              >
                {t(l.labelKey)}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="group relative whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-bone/80 transition-colors hover:text-gold xl:text-[12px] xl:tracking-[0.22em]"
              >
                {t(l.labelKey)}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center lg:flex lg:gap-5 xl:gap-7">
          <div className="border-l border-white/10 pl-5 xl:pl-7">
            <LanguageSwitcher />
          </div>
          <a
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-gold/60 px-4 py-2.5 text-[10px] uppercase tracking-[0.24em] text-gold transition-all duration-500 hover:bg-gold hover:text-ink xl:px-5 xl:text-[11px] xl:tracking-[0.28em]"
          >
            {t("cta.appointment")}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="lg:hidden -mr-2 grid h-11 w-11 shrink-0 place-items-center text-bone"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-ink/98 backdrop-blur-xl transition-all duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-6 py-8" aria-label="Navigation mobile">
          {links.map((l, i) =>
            l.route ? (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-5 font-serif text-2xl text-bone transition-colors hover:text-gold"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {t(l.labelKey)}
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-5 font-serif text-2xl text-bone transition-colors hover:text-gold"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {t(l.labelKey)}
              </a>
            ),
          )}
          <a
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center justify-center border border-gold/60 px-6 py-4 text-[11px] uppercase tracking-[0.28em] text-gold"
          >
            {t("cta.appointment")}
          </a>
          <div className="mt-8 flex justify-center">
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </header>
  );
}