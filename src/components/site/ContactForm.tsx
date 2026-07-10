import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { z } from "zod";
import { useLang } from "@/lib/i18n";

type FormState = {
  prenom: string;
  nom: string;
  email: string;
  tel: string;
  objet: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

export function ContactForm({ defaultObjet }: { defaultObjet?: string }) {
  const { t } = useLang();

  const subjects = useMemo(
    () => [
      t("form.subject.appointment"),
      t("form.subject.info"),
      t("form.subject.sav"),
      t("form.subject.press"),
    ],
    [t],
  );

  const initial: FormState = {
    prenom: "",
    nom: "",
    email: "",
    tel: "",
    objet: defaultObjet ?? subjects[0],
    message: "",
  };

  const schema = z.object({
    prenom: z.string().trim().min(1, t("form.err.prenom")).max(60),
    nom: z.string().trim().min(1, t("form.err.nom")).max(60),
    email: z.string().trim().email(t("form.err.email")).max(255),
    tel: z.string().trim().max(30).optional().or(z.literal("")),
    objet: z.string(),
    message: z.string().trim().min(10, t("form.err.message")).max(2000),
  });

  const [state, setState] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setState((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const result = schema.safeParse(state);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    window.setTimeout(() => setStatus("success"), 900);
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-6 border border-gold/30 bg-card p-8 sm:p-12 lg:p-14" role="status" aria-live="polite">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/60 text-gold">
          <Check size={22} strokeWidth={1.5} />
        </span>
        <h3 className="font-serif text-3xl text-bone sm:text-4xl">
          {t("form.success.title")} {state.prenom}.
        </h3>
        <p className="max-w-md text-sm leading-relaxed text-bone/70">
          {t("form.success.text")} <span className="text-bone">{state.email}</span>. {t("form.success.text2")}
        </p>
        <button
          type="button"
          onClick={() => {
            setState(initial);
            setStatus("idle");
          }}
          className="border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold hover:border-gold"
        >
          {t("form.success.again")}
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-6 border border-white/10 bg-card p-6 sm:p-8 lg:p-12"
      aria-label={t("contact.eyebrow")}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="prenom" label={t("form.prenom")} value={state.prenom} error={errors.prenom} onChange={(v) => update("prenom", v)} autoComplete="given-name" disabled={sending} />
        <Field id="nom" label={t("form.nom")} value={state.nom} error={errors.nom} onChange={(v) => update("nom", v)} autoComplete="family-name" disabled={sending} />
      </div>
      <Field id="email" label={t("form.email")} type="email" value={state.email} error={errors.email} onChange={(v) => update("email", v)} autoComplete="email" disabled={sending} />
      <Field id="tel" label={t("form.phone")} type="tel" value={state.tel} error={errors.tel} onChange={(v) => update("tel", v)} autoComplete="tel" required={false} disabled={sending} />
      <div className="flex flex-col gap-2">
        <label htmlFor="objet" className="text-[10px] uppercase tracking-[0.28em] text-bone/50">{t("form.subject")}</label>
        <select
          id="objet"
          value={state.objet}
          onChange={(e) => update("objet", e.target.value)}
          disabled={sending}
          className="border-b border-white/15 bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold"
        >
          {subjects.map((s) => (
            <option key={s} className="bg-ink" value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[10px] uppercase tracking-[0.28em] text-bone/50">{t("form.message")}</label>
        <textarea
          id="message"
          rows={5}
          value={state.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          disabled={sending}
          className={`border-b bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold ${errors.message ? "border-destructive" : "border-white/15"}`}
        />
        {errors.message && <span className="text-xs text-destructive">{errors.message}</span>}
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-4 inline-flex w-full items-center justify-center gap-3 self-start bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink transition-all duration-500 hover:bg-gold-soft disabled:opacity-70 sm:w-auto sm:px-10"
      >
        {sending ? (
          <>
            {t("form.sending")}
            <Loader2 size={14} className="animate-spin" />
          </>
        ) : (
          <>
            {t("cta.sendMessage")}
            <ArrowUpRight size={14} />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = true,
  error,
  autoComplete,
  disabled,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[10px] uppercase tracking-[0.28em] text-bone/50">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        autoComplete={autoComplete}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={`border-b bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold ${error ? "border-destructive" : "border-white/15"}`}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}