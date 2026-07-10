import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { z } from "zod";

const schema = z.object({
  prenom: z.string().trim().min(1, "Prénom requis").max(60),
  nom: z.string().trim().min(1, "Nom requis").max(60),
  email: z.string().trim().email("Adresse e-mail invalide").max(255),
  tel: z.string().trim().max(30).optional().or(z.literal("")),
  objet: z.string(),
  message: z.string().trim().min(10, "Merci d'écrire au moins dix caractères").max(2000),
});

type FormState = z.infer<typeof schema>;
type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  prenom: "",
  nom: "",
  email: "",
  tel: "",
  objet: "Prendre rendez-vous",
  message: "",
};

export function ContactForm({ defaultObjet }: { defaultObjet?: string }) {
  const [state, setState] = useState<FormState>({ ...initial, objet: defaultObjet ?? initial.objet });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setState((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-6 border border-gold/30 bg-card p-8 sm:p-12 lg:p-14" role="status" aria-live="polite">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/60 text-gold">
          <Check size={22} strokeWidth={1.5} />
        </span>
        <h3 className="font-serif text-3xl text-bone sm:text-4xl">Message reçu, {state.prenom}.</h3>
        <p className="max-w-md text-sm leading-relaxed text-bone/70">
          Notre équipe vous répondra sous quarante-huit heures ouvrées, à
          l'adresse <span className="text-bone">{state.email}</span>. En cas d'urgence,
          n'hésitez pas à joindre le salon au +41 32 000 18 87.
        </p>
        <button
          type="button"
          onClick={() => {
            setState({ ...initial, objet: defaultObjet ?? initial.objet });
            setSubmitted(false);
          }}
          className="border-b border-gold/40 pb-1 text-[11px] uppercase tracking-[0.28em] text-gold hover:border-gold"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-6 border border-white/10 bg-card p-6 sm:p-8 lg:p-12"
      aria-label="Formulaire de contact"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="prenom" label="Prénom" value={state.prenom} error={errors.prenom} onChange={(v) => update("prenom", v)} autoComplete="given-name" />
        <Field id="nom" label="Nom" value={state.nom} error={errors.nom} onChange={(v) => update("nom", v)} autoComplete="family-name" />
      </div>
      <Field id="email" label="Adresse e-mail" type="email" value={state.email} error={errors.email} onChange={(v) => update("email", v)} autoComplete="email" />
      <Field id="tel" label="Téléphone (optionnel)" type="tel" value={state.tel ?? ""} error={errors.tel} onChange={(v) => update("tel", v)} autoComplete="tel" required={false} />
      <div className="flex flex-col gap-2">
        <label htmlFor="objet" className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Objet</label>
        <select
          id="objet"
          value={state.objet}
          onChange={(e) => update("objet", e.target.value)}
          className="border-b border-white/15 bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold"
        >
          <option className="bg-ink">Prendre rendez-vous</option>
          <option className="bg-ink">Renseignement collection</option>
          <option className="bg-ink">Service après-vente</option>
          <option className="bg-ink">Presse</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[10px] uppercase tracking-[0.28em] text-bone/50">Message</label>
        <textarea
          id="message"
          rows={5}
          value={state.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          className={`border-b bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold ${errors.message ? "border-destructive" : "border-white/15"}`}
        />
        {errors.message && <span className="text-xs text-destructive">{errors.message}</span>}
      </div>
      <button
        type="submit"
        className="mt-4 inline-flex w-full items-center justify-center gap-3 self-start bg-gold px-8 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-ink transition-all duration-500 hover:bg-gold-soft sm:w-auto sm:px-10"
      >
        Envoyer le message
        <ArrowUpRight size={14} />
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
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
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
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={`border-b bg-transparent py-3 text-sm text-bone outline-none transition-colors focus:border-gold ${error ? "border-destructive" : "border-white/15"}`}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}