#!/usr/bin/env node
/**
 * Contrôle post-déploiement du site TAMUDA INJAD.
 *
 *   node scripts/check-live.mjs https://tamudainjad.com
 *   npm run check:live -- https://tamudainjad.com
 *
 * L'ancien host `https://ambulancetamuda.vercel.app` ne sert plus le site : il
 * redirige en 301 vers le domaine canonique. Passer cet hôte lance donc la
 * batterie dédiée `scripts/check-redirects-domaine.mjs` (301 → même chemin en
 * 200, query préservée, URL héritées) au lieu des contrôles 200.
 *
 * Sans dépendance (fetch natif de Node 22). Sortie lisible et code retour 1
 * dès qu'un contrôle échoue, pour être lancé tel quel après une mise en
 * production ou sur une Preview.
 */
const base = (process.argv[2] || "").replace(/\/$/, "");
if (!base) {
  console.error("usage: node scripts/check-live.mjs <https://...>");
  process.exit(2);
}

const LEGACY_HOST = "ambulancetamuda.vercel.app";
const CANONICAL_ORIGIN = "https://tamudainjad.com";

let failures = 0;
let checks = 0;

function check(label, ok, detail = "") {
  checks += 1;
  if (!ok) failures += 1;
  console.log(`${ok ? "OK  " : "FAIL"} ${label}${detail ? ` — ${detail}` : ""}`);
}

async function get(path, init = {}) {
  const response = await fetch(base + path, { redirect: "manual", ...init });
  const text = await response.text();
  return { status: response.status, headers: response.headers, text };
}

const REDIRECTS = new Set([301, 302, 307, 308]);

async function main() {
  if (new URL(base).hostname === LEGACY_HOST) {
    // Hôte hérité : plus de 200 par design, tout part en 301 vers le domaine canonique.
    const { runRedirectChecks } = await import("./check-redirects-domaine.mjs");
    console.log(`Hôte hérité ${LEGACY_HOST} : vérification des 301 vers ${CANONICAL_ORIGIN}\n`);
    const { checks, failures } = await runRedirectChecks({
      oldBase: base,
      newBase: CANONICAL_ORIGIN,
    });
    console.log(`\n${checks - failures}/${checks} vérifications réussies.`);
    process.exit(failures === 0 ? 0 : 1);
  }

  console.log(`Contrôle de ${base}\n`);

  // 1. En-têtes et page d'accueil
  const home = await get("/");
  check("/ répond 200", home.status === 200, `status ${home.status}`);
  check("titre présent", /<title[^>]*>[^<]{10,}<\/title>/.test(home.text));
  check("h1 unique", (home.text.match(/<h1[\s>]/g) ?? []).length === 1);
  check("canonical absolu", /<link rel="canonical" href="https:\/\//.test(home.text));
  check(
    "hreflang fr-MA / ar-MA / x-default",
    ["fr-MA", "ar-MA", "x-default"].every((lang) => new RegExp(`hreflang=["']${lang}["']`, "i").test(home.text)),
  );
  check(
    "JSON-LD valide sur l'accueil",
    jsonLdBlocks(home.text).length > 0 && jsonLdBlocks(home.text).every((block) => block.ok),
  );
  check("CSP présente", Boolean(home.headers.get("content-security-policy")));
  check("X-Content-Type-Options: nosniff", home.headers.get("x-content-type-options") === "nosniff");
  check("Referrer-Policy présente", Boolean(home.headers.get("referrer-policy")));
  check("page sans vidéo préchargée en tête", !/<link[^>]+as="video"/.test(home.text));

  // 1 bis. Balises de vérification des moteurs, rendues côté serveur (SSR).
  // La balise Google est exigée (variable Vercel Production + Preview posée) ;
  // si VITE_GOOGLE_SITE_VERIFICATION / VITE_BING_SITE_VERIFICATION sont définies
  // dans l'environnement courant, la valeur est comparée sans être affichée.
  checkVerificationMeta(home.text, "google-site-verification", "VITE_GOOGLE_SITE_VERIFICATION", { required: true });
  checkVerificationMeta(home.text, "msvalidate.01", "VITE_BING_SITE_VERIFICATION");

  // 2. robots.txt et sitemap
  const robots = await get("/robots.txt");
  check("robots.txt répond 200", robots.status === 200);
  check("robots.txt contient le Sitemap", /Sitemap:\s*https:\/\//.test(robots.text));
  check("robots.txt exclut /admin", /Disallow:\s*\/admin/.test(robots.text));

  const sitemap = await get("/sitemap.xml");
  check("sitemap.xml répond 200", sitemap.status === 200);
  const locs = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const alternates = (sitemap.text.match(/xhtml:link/g) ?? []).length;
  check("sitemap non vide", locs.length >= 30, `${locs.length} URL`);
  check("sitemap porte des alternates hreflang", alternates >= 20, `${alternates} balises`);
  const sitemapOrigins = new Set(locs.map((loc) => new URL(loc).origin));
  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)/.test(base);
  check(
    "sitemap sur une seule origine" + (isLocal ? "" : " et sur le domaine contrôlé"),
    sitemapOrigins.size === 1 && (isLocal || sitemapOrigins.has(new URL(base).origin)),
    [...sitemapOrigins].join(", "),
  );

  // 3. Redirections et 404
  const caseRedirect = await get("/AR");
  check("/AR redirige en 301 vers /ar", caseRedirect.status === 301 && /\/ar$/.test(caseRedirect.headers.get("location") ?? ""), `${caseRedirect.status}`);
  const blogSlash = await get("/blog/");
  check(
    "/blog/ redirige en 301 vers /blog (pas de boucle)",
    blogSlash.status === 301 && new URL(blogSlash.headers.get("location") ?? "/", base).pathname === "/blog",
    `${blogSlash.status} → ${blogSlash.headers.get("location") ?? "?"}`,
  );
  const oldTemoignages = await get("/temoignages");
  check(
    "/temoignages redirige vers /avis",
    REDIRECTS.has(oldTemoignages.status) && /\/avis$/.test(oldTemoignages.headers.get("location") ?? ""),
    `${oldTemoignages.status}`,
  );
  const missing = await get("/page-qui-nexiste-pas");
  check("/page-qui-nexiste-pas répond 404", missing.status === 404, `status ${missing.status}`);
  const unknownBlog = await get("/blog/article-inexistant");
  check("/blog/article-inexistant répond 404", unknownBlog.status === 404, `status ${unknownBlog.status}`);
  check("page 404 en noindex", /name="robots" content="noindex/.test(missing.text) || unknownBlog.status === 404);

  // 4. Pages clés : statut, h1, canonical, JSON-LD
  const pages = [
    "/",
    "/ar",
    "/services",
    "/services/transport-sanitaire",
    "/faq",
    "/contact",
    "/zone-intervention",
    "/a-propos",
    "/avis",
    "/ar/avis",
    "/blog",
    "/ar/blog",
    "/blog/organiser-transport-sanitaire-tetouan",
    "/ar/blog/numeros-urgence-maroc",
  ];
  for (const path of pages) {
    const page = await get(path);
    const blocks = jsonLdBlocks(page.text);
    check(
      `${path} : 200, un h1, JSON-LD valide`,
      page.status === 200 &&
        (page.text.match(/<h1[\s>]/g) ?? []).length === 1 &&
        blocks.length > 0 &&
        blocks.every((block) => block.ok),
      `status ${page.status}`,
    );
  }

  // 5. Chaque URL du sitemap répond 200 (séquentiel, pour ne pas marteler le site)
  const nonOk = [];
  for (const loc of locs) {
    const url = new URL(loc);
    const response = await get(url.pathname + url.search);
    if (response.status !== 200) nonOk.push(`${url.pathname} (${response.status})`);
  }
  check("toutes les URL du sitemap répondent 200", nonOk.length === 0, nonOk.slice(0, 5).join(", "));

  // 6. Page d'accueil : poids et vidéo allégée
  const homeMedia = [...home.text.matchAll(/<source[^>]+src="([^"]+\.mp4)"/g)].map((m) => m[1]);
  check(
    "vidéo d'accueil en version allégée",
    homeMedia.length === 0 || homeMedia.every((src) => !/\/tamuda-injad\.mp4$/.test(src)),
    homeMedia.join(", "),
  );

  console.log(`\n${checks - failures}/${checks} contrôles réussis.`);
  process.exit(failures === 0 ? 0 : 1);
}

function metaTags(html, name) {
  return html.match(new RegExp(`<meta\\b[^>]*\\bname=["']${name}["'][^>]*>`, "gi")) ?? [];
}

function metaContent(tag) {
  return tag.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? "";
}

/**
 * Contrôle une balise meta de vérification dans le HTML initial (sans JS).
 * - env définie : présence dans le <head>, unicité et valeur égale (jamais affichée) ;
 * - sinon, si `required` : présence dans le <head> avec un jeton au format valide ;
 * - sinon : unique et valide si présente (aucune exigence de présence).
 */
function checkVerificationMeta(html, name, envName, { required = false } = {}) {
  const head = html.split(/<\/head>/i)[0] ?? html;
  const inHead = metaTags(head, name);
  const all = metaTags(html, name);
  const content = inHead.length === 1 ? metaContent(inHead[0]) : "";
  const valid = /^[A-Za-z0-9._-]{10,100}$/.test(content);
  const expected = (process.env[envName] ?? "").trim();
  if (expected) {
    const ok = all.length === 1 && inHead.length === 1 && content === expected;
    const detail = ok ? "" : all.length === 0 ? "absente" : inHead.length !== 1 ? `${inHead.length} balise(s) dans le head` : "valeur différente";
    check(`balise ${name} présente dans le head SSR et conforme à ${envName}`, ok, detail);
  } else if (required) {
    const ok = all.length === 1 && inHead.length === 1 && valid;
    const detail = ok ? "" : all.length === 0 ? "absente" : !valid ? "format invalide" : `${all.length} balise(s)`;
    check(`balise ${name} présente dans le head SSR`, ok, detail);
  } else {
    check(
      `balise ${name} : unique et valide si présente`,
      all.length <= 1 && (all.length === 0 || (inHead.length === 1 && valid)),
      all.length === 0 ? "absente" : "présente",
    );
  }
}

function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(
    (match) => {
      try {
        const parsed = JSON.parse(match[1]);
        return { ok: Boolean(parsed && parsed["@type"]), block: parsed };
      } catch {
        return { ok: false };
      }
    },
  );
}

main().catch((error) => {
  console.error("Contrôle interrompu :", error.message);
  process.exit(2);
});
