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
  if (scriptInjected) return;
  scriptInjected = true;

  const w = window as unknown as Record<string, unknown>;
  // Désactivé tant que le consentement n'est pas donné : ceinture et bretelles.
  w[`ga-disable-${id}`] = false;
  w.dataLayer = (w.dataLayer as unknown[] | undefined) ?? [];
  const gtag = (...args: unknown[]) => {
    (w.dataLayer as unknown[]).push(args);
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
