#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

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
  "/faq",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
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

export function renderRobotsTxt(siteUrl) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  return `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ""}`;
}

export function renderSitemap(siteUrl, paths = sitemapPaths) {
  const origin = siteUrl ? normalizeSiteUrl(siteUrl) : null;
  if (
    new Set(paths).size !== paths.length ||
    paths.some((path) => typeof path !== "string" || !path.startsWith("/") || path.startsWith("//"))
  ) {
    throw new TypeError("Sitemap paths must be unique absolute paths.");
  }

  const urls = origin
    ? paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n")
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
  return `${lines.join("\n")}\n`;
}

export function syncSeoFiles(root = projectRoot) {
  const config = JSON.parse(readFileSync(join(root, "site.config.json"), "utf8"));
  const siteUrl = configuredSiteUrl(config.siteUrl);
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
  console.log(
    `[seo] Synchronized robots.txt, sitemap.xml and llms.txt${siteUrl ? ` for ${siteUrl}` : " (public domain pending confirmation)"}.`,
  );
}
