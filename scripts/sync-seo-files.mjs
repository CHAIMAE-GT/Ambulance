#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// URL provisoire tant que le domaine propre n'est pas acheté.
// Après achat : définir SITE_URL dans Vercel (ou site.config.json) puis redéployer.
const FALLBACK_SITE_URL = "https://ambulancetamuda.vercel.app";

export const sitemapPaths = [
  "/",
  "/a-propos",
  "/services",
  "/services/transport-sanitaire",
  "/services/intervention-24h",
  "/services/accompagnement-medical",
  "/services/transfert-hospitalier",
  "/services/urgences-secours",
  "/zone-intervention",
  "/ambulance-martil",
  "/ambulance-mdiq",
  "/ambulance-fnideq",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
  "/blog",
  "/blog/ambulance-privee-ou-samu",
  "/ar",
  "/ar/services",
  "/ar/services/transport-sanitaire",
  "/ar/services/intervention-24h",
  "/ar/services/accompagnement-medical",
  "/ar/services/transfert-hospitalier",
  "/ar/services/urgences-secours",
  "/ar/contact",
  "/ar/faq",
];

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
  "Bytespider",
];

export function renderRobotsTxt(siteUrl) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  const lines = ["User-agent: *", "Allow: /", "Disallow: /assets/", "", "# Crawlers d'IA générative : autorisés explicitement (GEO)"];
  for (const bot of IA_CRAWLERS) {
    lines.push("", `User-agent: ${bot}`, "Allow: /");
  }
  if (origin) {
    lines.push("", `Sitemap: ${origin}/sitemap.xml`);
  }
  return `${lines.join("\n")}\n`;
}

export function renderSitemap(siteUrl, paths = sitemapPaths) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  if (
    new Set(paths).size !== paths.length ||
    paths.some((path) => typeof path !== "string" || !path.startsWith("/") || path.startsWith("//"))
  ) {
    throw new TypeError("Sitemap paths must be unique absolute paths.");
  }

  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = origin
    ? paths.map((path) => `  <url><loc>${origin}${path}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")
    : "  <!-- Public domain pending confirmation; configure site.config.json to publish sitemap URLs. -->";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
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
