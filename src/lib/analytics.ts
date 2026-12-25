/**
 * Consentement et Google Analytics 4.
 *
 * Règle : rien n'est chargé depuis Google tant que le visiteur n'a pas cliqué
 * « Accepter ». Aucun script gtag, aucun cookie, aucune requête réseau avant ce
 * clic. Le choix est gardé dans le stockage local du navigateur (pas de cookie
 * de consentement lui-même) et peut être changé à tout moment par le lien
 * « Gérer les cookies » du pied de page.
 *
 * Sans `VITE_GA_MEASUREMENT_ID` défini au déploiement, aucune bannière ne
 * s'affiche et rien n'est chargé.
 */

export const CONSENT_STORAGE_KEY = "tamuda-cookie-consent-v1";

export type AnalyticsConsent = "granted" | "denied";

/** Un identifiant de mesure GA4 ressemble à `G-XXXXXXXXXX`. */
export function normalizeMeasurementId(value: string | null | undefined): string | null {
  const trimmed = (value ?? "").trim().toUpperCase();
  return /^G-[A-Z0-9]{6,16}$/.test(trimmed) ? trimmed : null;
}

export function measurementIdFromEnv(env: Record<string, string | undefined> | undefined): string | null {
  return normalizeMeasurementId(env?.VITE_GA_MEASUREMENT_ID);
}

/** L'identifiant configuré pour ce build, ou null. */
export function getMeasurementId(): string | null {
  return measurementIdFromEnv((import.meta as unknown as { env?: Record<string, string | undefined> }).env);
}

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function readConsent(storage: StorageLike | null | undefined): AnalyticsConsent | null {
  if (!storage) return null;
  try {
    const value = storage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(choice: AnalyticsConsent, storage: StorageLike | null | undefined): void {
  if (!storage) return;
  try {
    storage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Stockage indisponible (navigation privée stricte) : le choix vaudra
    // pour cette page seulement, sans bloquer la navigation.
  }
}

let scriptInjected = false;

/**
 * Injecte gtag.js et configure GA4. Appelée uniquement après consentement.
 * Idempotente : un second appel ne réinjecte pas le script.
 */
export function loadAnalytics(id: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const w = window as unknown as Record<string, unknown>;
  // Réactive la mesure à chaque consentement, y compris quand gtag.js est déjà
  // injecté (cas Accepter → Refuser → Accepter).
  w[`ga-disable-${id}`] = false;
  if (scriptInjected) return;
  scriptInjected = true;

  w.dataLayer = (w.dataLayer as unknown[] | undefined) ?? [];
  // gtag.js n'interprète comme commandes que les objets `arguments` ; un tableau
  // poussé ici serait ignoré et aucune requête /g/collect ne serait envoyée.
  const gtag = function (..._args: unknown[]): void {
    // eslint-disable-next-line prefer-rest-params -- gtag.js exige un objet `arguments`.
    (w.dataLayer as unknown[]).push(arguments);
  };
  w.gtag = gtag;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  gtag("js", new Date());
  gtag("config", id, { anonymize_ip: true });
}

/** Coupe la mesure si le visiteur retire son consentement en cours de session. */
export function disableAnalytics(id: string): void {
  if (typeof window === "undefined") return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true;
}

/** Événement écouté par la bannière pour se réafficher. */
export const OPEN_CONSENT_EVENT = "tamuda-open-consent";

export function openConsentBanner(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

/**
 * Événements de conversion envoyés à GA4, uniquement après consentement et
 * si un identifiant est configuré. Aucun paramètre personnel n'est joint :
 * seulement le chemin de la page (`page_path`), ajouté par `trackEvent`.
 *
 * - `clic_telephone` : clic sur un lien `tel:` (numéros officiels, 15, 141).
 * - `clic_whatsapp` : clic sur le lien WhatsApp, présent seulement si un
 *   numéro officiel est configuré dans site.config.json.
 * - `clic_email` : clic sur un lien `mailto:` de la page (pied de page, CTA).
 * - `ouverture_mailto` : formulaire de contact validé, client e-mail ouvert.
 *   Le formulaire n'envoie rien à un serveur : un événement de « véritable
 *   soumission » (`demande_envoyee`) n'existera que si un endpoint est ajouté.
 */
export const CONVERSION_EVENTS = {
  phoneClick: "clic_telephone",
  whatsappClick: "clic_whatsapp",
  emailClick: "clic_email",
  mailtoOpen: "ouverture_mailto",
} as const;

export type ConversionEventName = (typeof CONVERSION_EVENTS)[keyof typeof CONVERSION_EVENTS];

/** Classe un lien cliqué : téléphone, WhatsApp ou e-mail ; sinon null. */
export function conversionEventForHref(href: string): ConversionEventName | null {
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return CONVERSION_EVENTS.phoneClick;
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(value)) return CONVERSION_EVENTS.whatsappClick;
  if (value.startsWith("mailto:")) return CONVERSION_EVENTS.emailClick;
  return null;
}

/**
 * Envoie un événement GA4. Ne fait rien sans identifiant configuré, sans
 * consentement « Accepter », ou tant que gtag n'est pas chargé.
 */
export function trackEvent(name: string, params?: Record<string, string | number | boolean>): void {
  if (typeof window === "undefined") return;
  const id = getMeasurementId();
  if (!id) return;
  const storage = typeof window.localStorage === "undefined" ? null : window.localStorage;
  if (readConsent(storage) !== "granted") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  w.gtag("event", name, { page_path: window.location.pathname, ...params });
}

let conversionTrackingInstalled = false;

/**
 * Écoute les clics sur les liens `tel:`, `mailto:` et WhatsApp de la page.
 * Installé une seule fois ; chaque envoi reste soumis au consentement.
 */
export function installConversionTracking(): void {
  if (typeof document === "undefined" || conversionTrackingInstalled) return;
  conversionTrackingInstalled = true;
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const name = conversionEventForHref(anchor.getAttribute("href") ?? "");
      if (name) trackEvent(name);
    },
    true,
  );
}
