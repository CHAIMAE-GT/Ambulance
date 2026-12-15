import { redirect } from "@tanstack/react-router";

export function bounce(to: "/faq" | "/contact" | "/a-propos" | "/avis" | "/services") {
  throw redirect({ to, replace: true, statusCode: 301 });
}

export function bounceService(slug: string) {
  throw redirect({ to: "/services/$slug", params: { slug }, replace: true, statusCode: 301 });
}

/**
 * Normalise une URL entrante avant tout rendu : casse et barre finale.
 * Sans ça, /AR et /Ar répondaient 200 avec le contenu arabe (duplication) et
 * /services/ passait par une 307 temporaire. On renvoie une 301 unique, sans
 * chaîne : une seule règle, appliquée au plus une fois par requête.
 */
export function normalizePath(pathname: string): { pathname: string; statusCode: 301 } | null {
  let next = pathname;
  if (next.length > 1 && next.endsWith("/")) next = next.replace(/\/+$/, "");
  // Les segments de route du site sont tous en minuscules ; on ne touche pas
  // aux éventuels paramètres, il n'y en a aucun ici.
  const lowered = next.toLowerCase();
  if (lowered !== next) next = lowered;
  if (next === pathname || next === "") return null;
  return { pathname: next, statusCode: 301 };
}
