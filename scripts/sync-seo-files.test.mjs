import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  alternatesFor,
  normalizeSiteUrl,
  renderRobotsTxt,
  renderSitemap,
  sitemapPaths,
  updateLlmsSite,
} from "./sync-seo-files.mjs";

test("site URL accepts only an HTTPS origin", () => {
  assert.equal(normalizeSiteUrl("https://example.test"), "https://example.test");
  assert.throws(() => normalizeSiteUrl("http://example.test"), /HTTPS origin/);
  assert.throws(() => normalizeSiteUrl("https://example.test/path"), /without a path/);
});

test("robots.txt lists the AI crawlers and the sitemap", () => {
  const robots = renderRobotsTxt("https://example.test");
  for (const bot of ["GPTBot", "PerplexityBot", "Google-Extended", "ClaudeBot", "OAI-SearchBot"]) {
    assert.ok(robots.includes(`User-agent: ${bot}`));
  }
  assert.ok(robots.includes("Sitemap: https://example.test/sitemap.xml"));
});

test("robots.txt keeps the admin and API paths out of the index", () => {
  const robots = renderRobotsTxt("https://example.test");
  assert.ok(robots.includes("Disallow: /admin"));
  assert.ok(robots.includes("Disallow: /api/"));
});

test("sitemap lists every real page with a lastmod date", () => {
  const sitemap = renderSitemap("https://example.test");
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, sitemapPaths.length);
  assert.ok(sitemapPaths.every((path) => sitemap.includes(`<loc>https://example.test${path}</loc>`)));
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
});

test("sitemap uses the declared lastmod per page and a fallback for new pages", () => {
  const pages = JSON.parse(readFileSync(new URL("../seo-pages.json", import.meta.url), "utf8"));
  assert.ok(sitemapPaths.every((path) => /^\d{4}-\d{2}-\d{2}$/.test(pages.lastmod?.[path] ?? "")));
  const sitemap = renderSitemap("https://example.test");
  assert.ok(sitemap.includes(`<lastmod>${pages.lastmod["/"]}</lastmod>`));
  const fallback = renderSitemap("https://example.test", ["/page-nouvelle"]);
  assert.match(fallback, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
});

test("llms.txt gets one site URL and no domain placeholder", () => {
  const llms = updateLlmsSite(
    "# TAMUDA INJAD\nSite: https://old.example\n\n- [X](https://VOTRE-DOMAINE.ma/faq)\n",
    "https://example.test",
  );
  assert.ok(llms.includes("Site: https://example.test"));
  assert.equal((llms.match(/^Site:/gm) ?? []).length, 1);
  assert.ok(llms.includes("https://example.test/faq"));
  assert.doesNotMatch(llms, /VOTRE-DOMAINE/);
});

test("sitemap keeps the FR/AR alternates instead of dropping them at build time", () => {
  const sitemap = renderSitemap("https://example.test");
  assert.match(sitemap, /xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml"/);
  assert.ok(
    sitemap.includes(
      '<xhtml:link rel="alternate" hreflang="ar-MA" href="https://example.test/ar" />',
    ),
  );
  assert.ok(
    sitemap.includes(
      '<xhtml:link rel="alternate" hreflang="fr-MA" href="https://example.test/services" />',
    ),
  );
  // La paire FR/AR de la page À propos est déclarée et réciproque.
  const aPropos = sitemap.slice(sitemap.indexOf("<loc>https://example.test/a-propos</loc>"));
  assert.match(aPropos.slice(0, 400), /hreflang="ar-MA" href="https:\/\/example\.test\/ar\/a-propos"/);
  const aProposAr = sitemap.slice(sitemap.indexOf("<loc>https://example.test/ar/a-propos</loc>"));
  assert.match(aProposAr.slice(0, 400), /hreflang="fr-MA" href="https:\/\/example\.test\/a-propos"/);
  // Une page sans traduction ne porte aucun alternate.
  const zone = sitemap.slice(sitemap.indexOf("<loc>https://example.test/zone-intervention</loc>"));
  assert.doesNotMatch(zone.slice(0, 400), /xhtml:link/);
});

test("alternates are reciprocal for every declared pair", () => {
  for (const path of ["/", "/services", "/faq", "/avis"]) {
    const alternatesFr = alternatesFor(path);
    assert.ok(alternatesFr, `missing alternates for ${path}`);
    const ar = alternatesFr.find((entry) => entry.path.startsWith("/ar"));
    assert.ok(ar);
    const alternatesAr = alternatesFor(ar.path);
    assert.equal(alternatesAr.find((entry) => entry.hreflang === "fr-MA").path, path);
  }
});

test("llms.txt suit un changement de domaine même après une première synchronisation", () => {
  const llms = updateLlmsSite(
    "# TAMUDA INJAD\nSite: https://old.example\n\n- [X](https://ancetre.example/faq)\n",
    "https://nouveau.example",
  );
  assert.ok(llms.includes("Site: https://nouveau.example"));
  assert.ok(llms.includes("https://nouveau.example/faq"));
  assert.doesNotMatch(llms, /ancetre\.example/);
});
