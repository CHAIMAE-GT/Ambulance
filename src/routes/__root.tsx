import { createRootRoute, HeadContent, Outlet, Scripts, useLocation, redirect } from "@tanstack/react-router";
import { normalizePath } from "@/lib/redirects";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { searchVerificationMeta } from "@/lib/site-verification";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  // /AR, /Services/… : une seule redirection 301 vers l'URL canonique, avant
  // que la route corresponde et rende une page dupliquée.
  beforeLoad: ({ location }) => {
    const normalized = normalizePath(location.pathname);
    if (normalized) {
      throw redirect({
        href: `${normalized.pathname}${location.searchStr ?? ""}`,
        statusCode: normalized.statusCode,
        replace: true,
      });
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "description",
        content:
          "TAMUDA INJAD, transport sanitaire à Tétouan : intervention 24h/24, accompagnement médical, transfert hospitalier, urgences et secours. Avenue Hassan II, Riad Ouchak.",
      },
      { name: "theme-color", content: "#203566" },
      { name: "geo.placename", content: "Tétouan" },
      { name: "geo.region", content: "MA-01" },
      // Vérification Google Search Console / Bing : rendue seulement si la
      // variable d'environnement correspondante est renseignée au build.
      ...searchVerificationMeta(),
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Chargées ici plutôt qu'en @import dans la feuille de style : l'@import
      // ajoutait un aller-retour bloquant après le téléchargement du CSS.
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap",
      },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const { pathname } = useLocation();
  const isAr = pathname === "/ar" || pathname.startsWith("/ar/");

  return (
    <html lang={isAr ? "ar" : "fr"} dir={isAr ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
