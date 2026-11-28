import assert from "node:assert/strict";
import test from "node:test";
import { normalizeSiteUrl, renderRobotsTxt, renderSitemap, sitemapPaths, updateLlmsSite } from "./sync-seo-files.mjs";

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

test("sitemap lists all 13 routes with a lastmod date", () => {
  const sitemap = renderSitemap("https://example.test");
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, sitemapPaths.length);
  assert.ok(sitemapPaths.every((path) => sitemap.includes(`<loc>https://example.test${path}</loc>`)));
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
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
