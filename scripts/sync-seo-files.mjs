#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import seoPages from "../seo-pages.json" with { type: "json" };

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// URL provisoire tant que le domaine propre n'est pas acheté.
// Après achat : définir SITE_URL dans Vercel (ou site.config.json) puis redéployer.
const FALLBACK_SITE_URL = "https://ambulancetamuda.vercel.app";

// Paires de traduction FR/AR déclarées dans seo-pages.json : le sitemap et les
// hreflang du site lisent la même source, sinon les deux divergent au premier
// ajout de page.
export const pagePairs = seoPages.pairs;

// Toutes les pages indexables : paires FR/AR puis pages françaises seules.
// Chaque entrée doit répondre 200 ; les redirections, 404 et pages privées
// n'entrent jamais ici.
export const sitemapPaths = [
  ...new Set([
    ...pagePairs.flatMap((pair) => [pair.fr, pair.ar]),
    ...seoPages.frOnly,
    ...seoPages.arOnly,
  ]),
].sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

/** Langues déclarées : marocain français et marocain arabe, plus x-default. */
export const HREFLANG_FR = "fr-MA";
export const HREFLANG_AR = "ar-MA";

/** Alternates d'une URL, ou null quand la page n'a pas de traduction. */
export function alternatesFor(path) {
  const pair = pagePairs.find((entry) => entry.fr === path || entry.ar === path);
  if (!pair) return null;
  return [
    { hreflang: HREFLANG_FR, path: pair.fr },
    { hreflang: HREFLANG_AR, path: pair.ar },
    { hreflang: "x-default", path: pair.fr },
  ];
}

export function normalizeSiteUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new TypeError("siteUrl must be a valid HTTPS origin.");
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new TypeError("siteUrl must be an HTTPS origin without a path, query, or fragment.");
  }

  return url.origin;
}

export function configuredSiteUrl(value) {
  if (typeof value !== "string") {
    throw new TypeError("site.config.json must contain a string siteUrl.");
  }
  return value.trim() ? normalizeSiteUrl(value) : null;
}

// Priorité : variable d'environnement SITE_URL, puis site.config.json, puis défaut.
export function resolveSiteUrl(configValue) {
  const fromEnv = typeof process.env.SITE_URL === "string" ? process.env.SITE_URL.trim() : "";
  if (fromEnv) return normalizeSiteUrl(fromEnv);
  if (typeof configValue === "string" && configValue.trim()) return normalizeSiteUrl(configValue);
  return FALLBACK_SITE_URL;
}

const IA_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "ClaudeBot",
  "Applebot-Extended",
];

export function renderRobotsTxt(siteUrl) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  const lines = [
    "User-agent: *",
    "Allow: /",
    // L'administration des avis et les endpoints d'API ne sont pas du contenu.
    "Disallow: /admin",
    "Disallow: /api/",
    "",
    "# Crawlers d'IA générative : autorisés explicitement (GEO)",
  ];
  for (const bot of IA_CRAWLERS) {
    lines.push("", `User-agent: ${bot}`, "Allow: /", "Disallow: /admin", "Disallow: /api/");
  }
  if (origin) {
    lines.push("", `Sitemap: ${origin}/sitemap.xml`);
  }
  return `${lines.join("\n")}\n`;
}

/**
 * Sitemap avec alternates hreflang. Le générateur précédent produisait un
 * sitemap sans xhtml:link : chaque build écrasait les alternates ajoutés à la
 * main, et Google ne voyait plus la paire FR/AR. Les alternates viennent
 * maintenant de seo-pages.json, comme ceux du <head>.
 */
export function renderSitemap(siteUrl, paths = sitemapPaths) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  if (
    new Set(paths).size !== paths.length ||
    paths.some((path) => typeof path !== "string" || !path.startsWith("/") || path.startsWith("//"))
  ) {
    throw new TypeError("Sitemap paths must be unique absolute paths.");
  }

  const buildDate = new Date().toISOString().slice(0, 10);
  // Date de dernière modification réelle déclarée dans seo-pages.json (pas la
  // date du build) ; une page sans date retombe sur la date du jour.
  const lastmodFor = (path) => {
    const declared = seoPages.lastmod?.[path];
    return typeof declared === "string" && /^\d{4}-\d{2}-\d{2}$/.test(declared)
      ? declared
      : buildDate;
  };
  const changefreqFor = (path) => seoPages.changefreq[path] ?? "monthly";
  const priorityFor = (path) => seoPages.priority[path] ?? "0.5";

  const urls = origin
    ? paths
        .map((path) => {
          const alternates = alternatesFor(path);
          const lines = [
            "  <url>",
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${lastmodFor(path)}</lastmod>`,
            `    <changefreq>${changefreqFor(path)}</changefreq>`,
            `    <priority>${priorityFor(path)}</priority>`,
            ...(alternates
              ? alternates.map(
                  (alternate) =>
                    `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${origin}${alternate.path}" />`,
                )
              : []),
            "  </url>",
          ];
          return lines.join("\n");
        })
        .join("\n")
    : "  <!-- Public domain pending confirmation; configure site.config.json to publish sitemap URLs. -->";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

export function updateLlmsSite(content, siteUrl) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  const lines = content
    .trimEnd()
    .split(/\r?\n/)
    .filter((line) => !/^Site:/i.test(line) && !/^Domaine public\s*:/i.test(line));
  while (lines[1] === "") lines.splice(1, 1);
  lines.splice(1, 0, origin ? `Site: ${origin}` : "Domaine public : à confirmer.", "");
  let out = `${lines.join("\n")}\n`;
  if (origin) {
    // Le domaine peut changer (SITE_URL) : on réécrit l'hôte de tous les liens
    // Markdown, pas seulement le marqueur de départ, sinon un fichier déjà
    // synchronisé garderait l'ancien domaine après un changement.
    out = out.replace(/\]\(https:\/\/[^/)\s]+/g, `](${origin}`);
    out = out.split("https://VOTRE-DOMAINE.ma").join(origin);
  }
  return out;
}

export function syncSeoFiles(root = projectRoot) {
  const config = JSON.parse(readFileSync(join(root, "site.config.json"), "utf8"));
  const siteUrl = resolveSiteUrl(config.siteUrl);
  const publicDir = join(root, "public");
  const llmsPath = join(publicDir, "llms.txt");
  const llms = readFileSync(llmsPath, "utf8");

  writeFileSync(join(publicDir, "robots.txt"), renderRobotsTxt(siteUrl), "utf8");
  writeFileSync(join(publicDir, "sitemap.xml"), renderSitemap(siteUrl), "utf8");
  writeFileSync(llmsPath, updateLlmsSite(llms, siteUrl), "utf8");

  return siteUrl;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const siteUrl = syncSeoFiles();
  console.log(`[seo] Synchronized robots.txt, sitemap.xml and llms.txt for ${siteUrl}.`);
}