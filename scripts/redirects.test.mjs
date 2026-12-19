import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const redirects = config.redirects ?? [];

function directRedirect(source) {
  return redirects.find((rule) => rule.source === source && rule.statusCode === 301);
}

test("les anciennes URLs majuscules redirigent en un seul saut vers la page cible", () => {
  assert.equal(directRedirect("/Temoignages")?.destination, "/avis");
  assert.equal(directRedirect("/Temoignages/")?.destination, "/avis");
  assert.equal(directRedirect("/Tarifs-Devis")?.destination, "/contact");
  assert.equal(directRedirect("/Tarifs-Devis/")?.destination, "/contact");
});

test("les règles historiques en minuscules restent en place", () => {
  assert.equal(directRedirect("/temoignages")?.destination, "/avis");
  assert.equal(directRedirect("/tarifs-devis")?.destination, "/contact");
});
