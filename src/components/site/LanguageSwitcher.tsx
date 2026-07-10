import { LANGS, useLang, type Lang } from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      className={`flex items-center gap-1 text-[10px] uppercase tracking-[0.28em] ${className}`}
      role="group"
      aria-label={t("lang.switch")}
    >
      {LANGS.map((l, i) => (
        <span key={l.code} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLang(l.code as Lang)}
            aria-pressed={lang === l.code}
            aria-label={`${t("lang.switch")}: ${l.label}`}
            className={`transition-colors ${
              lang === l.code ? "text-gold" : "text-bone/50 hover:text-bone"
            }`}
          >
            {l.label}
          </button>
          {i < LANGS.length - 1 && <span className="text-bone/25">/</span>}
        </span>
      ))}
    </div>
  );
}