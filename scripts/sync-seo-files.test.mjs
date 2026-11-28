import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  configuredSiteUrl,
  normalizeSiteUrl,
  renderRobotsTxt,
  renderSitemap,
  sitemapPaths,
  updateLlmsSite,
} from "./sync-seo-files.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteConfig = JSON.parse(readFileSync(join(projectRoot, "site.config.json"), "utf8"));
const siteUrl = configuredSiteUrl(siteConfig.siteUrl);

test("site URL stays unset until a public domain is confirmed", () => {
  assert.equal(siteUrl, null);
  assert.throws(() => configuredSiteUrl("http://example.test"), /HTTPS origin/);
  assert.throws(() => configuredSiteUrl("https://example.test/path"), /without a path/);
});

test("confirmed site URL accepts only an HTTPS origin", () => {
  assert.equal(normalizeSiteUrl("https://example.test"), "https://example.test");
  assert.throws(() => normalizeSiteUrl("http://example.test"), /HTTPS origin/);
  assert.throws(() => normalizeSiteUrl("https://example.test/path"), /without a path/);
});

test("unconfirmed domain does not leak into public SEO files", () => {
  assert.equal(renderRobotsTxt(siteUrl), "User-agent: *\nAllow: /\n");
  const sitemap = renderSitemap(siteUrl);
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 0);
  assert.match(sitemap, /Public domain pending confirmation/);

  const llms = updateLlmsSite(
    "# TAMUDA INJAD\nSite: https://old.example\nSite: https://stale.example\n\nCompany facts.",
    siteUrl,
  );
  assert.doesNotMatch(llms, /https:\/\/(?:old|stale)\.example/);
  assert.match(llms, /Domaine public : à confirmer\./);
});

test("confirmed URL generates all 13 absolute sitemap routes", () => {
  const origin = "https://example.test";
  assert.ok(renderRobotsTxt(origin).includes(`Sitemap: ${origin}/sitemap.xml`));
  const sitemap = renderSitemap(origin);
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, sitemapPaths.length);
  assert.ok(sitemapPaths.every((path) => sitemap.includes(`<loc>${origin}${path}</loc>`)));
});

test("llms.txt gets one configured site URL", () => {
  const origin = "https://example.test";
  const llms = updateLlmsSite(
    "# TAMUDA INJAD\nSite: https://old.example\nSite: https://stale.example\n\nCompany facts.",
    origin,
  );
  assert.ok(llms.includes(`Site: ${origin}`));
  assert.equal((llms.match(/^Site:/gm) ?? []).length, 1);
});
