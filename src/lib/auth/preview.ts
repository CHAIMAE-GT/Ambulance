/**
 * Public auth-broker settings for this app. OAuth client credentials must be
 * supplied per deployment through server-only environment variables.
 */

/** The auth broker issuer used when federated auth is explicitly configured. */
export const GROK_ISSUER_DEFAULT = "https://auth.grok.me";

/**
 * Host patterns permitted for dynamic preview origins. Better Auth derives
 * the live preview's real origin from the request host and validates it against
 * this list (wildcard-matched), so any configured OAuth `redirect_uri` becomes the concrete
 * `https://<preview-host>/api/auth/oauth2/callback/...` accepted by the configured broker client.
 */
export const PREVIEW_ALLOWED_HOSTS = ["*.grok-sandbox.com"] as const;
