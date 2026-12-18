/**
 * Balises meta de vérification des moteurs de recherche (Google Search Console,
 * Bing Webmaster Tools).
 *
 * Aucune valeur n'est fournie par défaut : sans variable d'environnement
 * renseignée, aucune balise n'est rendue. Les identifiants de vérification sont
 * publics (ils figurent dans le HTML) ; ils ne sont jamais inventés ici.
 *
 * Variables attendues au build (Vercel → Settings → Environment Variables) :
 * - `VITE_GOOGLE_SITE_VERIFICATION` : contenu de la balise
 *   `google-site-verification` fournie par Search Console ;
 * - `VITE_BING_SITE_VERIFICATION` : contenu de `msvalidate.01` fourni par Bing.
 */

export const GOOGLE_VERIFICATION_ENV = "VITE_GOOGLE_SITE_VERIFICATION";
export const BING_VERIFICATION_ENV = "VITE_BING_SITE_VERIFICATION";

export type VerificationMeta = { name: string; content: string };

/**
 * Un jeton de vérification est une chaîne courte, sans espace ni chevron.
 * Tout le reste est ignoré plutôt que recopié dans le HTML.
 */
export function normalizeVerificationToken(value: string | null | undefined): string | null {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return null;
  return /^[A-Za-z0-9._-]{10,100}$/.test(trimmed) ? trimmed : null;
}

/** Balises meta à rendre, dans l'ordre Google puis Bing. Vide si rien n'est configuré. */
export function verificationMeta(env: Record<string, string | undefined> | undefined): VerificationMeta[] {
  const meta: VerificationMeta[] = [];
  const google = normalizeVerificationToken(env?.[GOOGLE_VERIFICATION_ENV]);
  if (google) meta.push({ name: "google-site-verification", content: google });
  const bing = normalizeVerificationToken(env?.[BING_VERIFICATION_ENV]);
  if (bing) meta.push({ name: "msvalidate.01", content: bing });
  return meta;
}

/** Balises du build courant (variables `VITE_*` intégrées au moment du build). */
export function searchVerificationMeta(): VerificationMeta[] {
  return verificationMeta((import.meta as unknown as { env?: Record<string, string | undefined> }).env);
}
