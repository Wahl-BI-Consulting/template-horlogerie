import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, useLang } from "@/lib/i18n";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

function NotFoundComponent() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-start justify-center px-6 py-32 lg:px-10">
        <div className="mb-6 flex items-center gap-4">
          <span className="gold-rule" />
          <span className="eyebrow">Erreur · 404</span>
        </div>
        <div className="font-serif text-[96px] leading-none text-gold sm:text-[128px]">
          {t("e404.title")}
        </div>
        <p className="mt-8 max-w-xl font-serif text-2xl italic leading-snug text-bone/90 sm:text-3xl">
          {t("e404.text")}
        </p>
        <Link
          to="/"
          className="mt-12 inline-flex items-center justify-center gap-3 border border-gold/60 px-8 py-4 text-[11px] uppercase tracking-[0.28em] text-gold transition-all duration-500 hover:bg-gold hover:text-ink"
        >
          {t("cta.backHome")}
        </Link>
      </main>
      <Footer />
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl text-bone">
          Une erreur est survenue
        </h1>
        <p className="mt-3 text-sm text-bone/60">
          Un instant d'inattention dans nos rouages. Vous pouvez réessayer ou retourner à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-gold px-6 py-3 text-[11px] uppercase tracking-[0.28em] text-ink transition-colors hover:bg-gold-soft"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-bone/30 px-6 py-3 text-[11px] uppercase tracking-[0.28em] text-bone transition-colors hover:border-gold hover:text-gold"
          >
            Retour à l'accueil
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Atelier Éclipse Horlogerie — Haute Horlogerie Suisse" },
      {
        name: "description",
        content:
          "Manufacture horlogère suisse indépendante. Garde-temps mécaniques d'exception, façonnés à la main dans nos ateliers de Haute-Horlogerie.",
      },
      { name: "author", content: "Atelier Éclipse Horlogerie" },
      { name: "theme-color", content: "#0b0b0a" },
      { property: "og:site_name", content: "Atelier Éclipse Horlogerie" },
      { property: "og:title", content: "Atelier Éclipse Horlogerie — Haute Horlogerie Suisse" },
      {
        property: "og:description",
        content:
          "Manufacture horlogère suisse indépendante. Garde-temps mécaniques d'exception, façonnés à la main dans nos ateliers de Haute-Horlogerie.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Atelier Éclipse Horlogerie — Haute Horlogerie Suisse",
      },
      {
        name: "twitter:description",
        content:
          "Manufacture horlogère suisse indépendante. Garde-temps mécaniques d'exception, façonnés à la main dans nos ateliers de Haute-Horlogerie.",
      },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/199fb3f3-d0a6-4666-9626-be6889981d34/id-preview-c77e7958--ebd61fac-8948-484b-94ee-b19f08595836.lovable.app-1783673830182.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/199fb3f3-d0a6-4666-9626-be6889981d34/id-preview-c77e7958--ebd61fac-8948-484b-94ee-b19f08595836.lovable.app-1783673830182.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Inter+Tight:wght@300;400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Atelier Éclipse Horlogerie",
          description:
            "Manufacture horlogère suisse indépendante fondée en 1887. Garde-temps mécaniques d'exception, production strictement limitée.",
          foundingDate: "1887",
          foundingLocation: "La Chaux-de-Fonds, Suisse",
          address: {
            "@type": "PostalAddress",
            streetAddress: "12 Rue de la Manufacture",
            addressLocality: "La Chaux-de-Fonds",
            postalCode: "2300",
            addressCountry: "CH",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
