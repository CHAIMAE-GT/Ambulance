import { createRootRoute, HeadContent, Outlet, Scripts, useLocation } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TAMUDA INJAD | Ambulance et transport sanitaire à Tétouan" },
      {
        name: "description",
        content:
          "TAMUDA INJAD, transport sanitaire à Tétouan : intervention 24h/24, accompagnement médical, transfert hospitalier, urgences et secours. Avenue Hassan II, Riad Ouchak.",
      },
      { name: "theme-color", content: "#203566" },
      { name: "geo.placename", content: "Tétouan" },
      { name: "geo.region", content: "MA-01" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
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
