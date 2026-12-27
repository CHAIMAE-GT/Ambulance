import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const redirects = config.redirects ?? [];

const OLD_HOST = "ambulancetamuda.vercel.app";
const NEW_ORIGIN = "https://tamudainjad.com";
const NEW_HOST = "tamudainjad.com";

/** Règle générique (sans condition de host), appliquée sur le domaine canonique. */
function directRedirect(source) {
  return redirects.find((rule) => rule.source === source && rule.statusCode === 301 && !rule.has);
}

/**
 * Sous-ensemble de path-to-regexp suffisant pour les motifs utilisés dans vercel.json :
 * segments exacts, `:param`, `:param*` et `(.*)` avec $1…$n.
 */
function compileSource(source) {
  const names = [];
  let pattern = "";
  let i = 0;
  while (i < source.length) {
    if (source.startsWith("(.*)", i)) {
      pattern += "(.*)";
      i += 4;
    } else if (source[i] === ":") {
      const match = /^:([A-Za-z0-9_]+)(\*?)/.exec(source.slice(i));
      assert.ok(match, `motif non géré : ${source}`);
      names.push(match[1]);
      pattern += match[2] ? "(.*)" : "([^/]+)";
      i += match[0].length;
    } else {
      pattern += source[i].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      i += 1;
    }
  }
  return { regex: new RegExp(`^${pattern}$`), names };
}

const compiled = redirects.map((rule) => ({ rule, ...compileSource(rule.source) }));

function fillDestination(destination, match, names) {
  let out = destination;
  names.forEach((name, index) => {
    out = out.replaceAll(`:${name}`, match[index + 1] ?? "");
  });
  return out.replace(/\$(\d+)/g, (_, n) => match[Number(n)] ?? "");
}

function conditionsMatch(rule, { host }) {
  return (rule.has ?? []).every((condition) => {
    if (condition.type === "host") return host.toLowerCase() === condition.value.toLowerCase();
    return false;
  });
}

/** Reproduit l'évaluation Vercel : première règle dont le chemin et les conditions `has` matchent. */
function resolveRedirect(host, pathAndQuery = "/") {
  const url = new URL(pathAndQuery, `https://${host}`);
  for (const { rule, regex, names } of compiled) {
    const match = regex.exec(url.pathname);
    if (!match || !conditionsMatch(rule, { host })) continue;
    let location = fillDestination(rule.destination, match, names);
    if (url.search) {
      location += location.includes("?") ? `&${url.search.slice(1)}` : url.search;
    }
    return { rule, location, statusCode: rule.statusCode ?? (rule.permanent ? 308 : 307) };
  }
  return null;
}

/** Une URL du nouveau domaine ne doit plus être redirigée (elle répond 200 directement). */
function assertServedDirectly(pathname) {
  const resolved = resolveRedirect(NEW_HOST, pathname);
  assert.equal(
    resolved,
    null,
    `${pathname} est encore redirigé sur ${NEW_HOST} : ${resolved?.location}`,
  );
}

const sitemapPaths = [
  ...readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8").matchAll(
    /<loc>([^<]+)<\/loc>/g,
  ),
].map((match) => new URL(match[1]).pathname);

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

test("le sitemap fournit les 62 URL canoniques attendues", () => {
  assert.ok(sitemapPaths.length >= 62, `${sitemapPaths.length} URL`);
  assert.ok(sitemapPaths.includes("/"));
  assert.ok(sitemapPaths.includes("/faq"));
  assert.ok(sitemapPaths.includes("/ar/blog/numeros-urgence-maroc"));
});

test("les règles par host sont placées avant toute règle générique", () => {
  let seenGeneric = false;
  for (const rule of redirects) {
    const isHostRule = (rule.has ?? []).some((condition) => condition.type === "host");
    if (isHostRule)
      assert.equal(seenGeneric, false, `règle ${rule.source} placée après une règle générique`);
    else seenGeneric = true;
  }
});

test("chaque URL du sitemap sur l'ancien host part en 301 vers le même chemin du nouveau domaine", () => {
  for (const pathname of sitemapPaths) {
    const resolved = resolveRedirect(OLD_HOST, pathname);
    assert.ok(resolved, `${pathname} : aucune règle sur ${OLD_HOST}`);
    assert.equal(resolved.statusCode, 301);
    assert.deepEqual(resolved.rule.has, [{ type: "host", value: OLD_HOST }]);
    assert.equal(
      resolved.location,
      pathname === "/" ? `${NEW_ORIGIN}/` : `${NEW_ORIGIN}${pathname}`,
    );
    assertServedDirectly(pathname);
  }
});

test("le slash final sur l'ancien host mène directement à l'URL finale sans slash", () => {
  for (const pathname of sitemapPaths) {
    if (pathname === "/") continue;
    const resolved = resolveRedirect(OLD_HOST, `${pathname}/`);
    assert.ok(resolved, `${pathname}/ : aucune règle sur ${OLD_HOST}`);
    assert.equal(resolved.statusCode, 301);
    assert.equal(resolved.location, `${NEW_ORIGIN}${pathname}`);
    assertServedDirectly(pathname);
  }
});

test("les anciennes URL héritées sur l'ancien host vont directement à leur cible finale", () => {
  const legacy = [
    ["/temoignages", "/avis"],
    ["/temoignages/", "/avis"],
    ["/Temoignages", "/avis"],
    ["/Temoignages/", "/avis"],
    ["/tarifs-devis", "/contact"],
    ["/tarifs-devis/", "/contact"],
    ["/Tarifs-Devis", "/contact"],
    ["/Tarifs-Devis/", "/contact"],
    ["/AR", "/ar"],
    ["/AR/", "/ar"],
    ["/Ar", "/ar"],
    ["/Ar/", "/ar"],
    ["/aR", "/ar"],
    ["/aR/", "/ar"],
    ["/favicon.ico", "/favicon.svg"],
  ];
  for (const [source, target] of legacy) {
    const resolved = resolveRedirect(OLD_HOST, source);
    assert.ok(resolved, `${source} : aucune règle sur ${OLD_HOST}`);
    assert.equal(resolved.statusCode, 301);
    assert.equal(resolved.location, `${NEW_ORIGIN}${target}`);
    assertServedDirectly(target);
  }
  assert.ok(existsSync(new URL("../public/favicon.svg", import.meta.url)));
});

test("la query string est conservée sur les 301 de l'ancien host", () => {
  for (const rule of redirects) {
    if (!(rule.has ?? []).some((condition) => condition.type === "host")) continue;
    assert.equal(
      rule.destination.includes("?"),
      false,
      `destination avec query : ${rule.destination}`,
    );
  }
  const faq = resolveRedirect(OLD_HOST, "/faq?utm_source=newsletter&utm_medium=email");
  assert.equal(faq?.location, `${NEW_ORIGIN}/faq?utm_source=newsletter&utm_medium=email`);
  const legacy = resolveRedirect(OLD_HOST, "/Temoignages?utm_source=google");
  assert.equal(legacy?.location, `${NEW_ORIGIN}/avis?utm_source=google`);
  const slash = resolveRedirect(OLD_HOST, "/ar/blog/?utm_source=google");
  assert.equal(slash?.location, `${NEW_ORIGIN}/ar/blog?utm_source=google`);
});

test("un chemin inconnu de l'ancien host redirige vers le même chemin (404 inchangé)", () => {
  const resolved = resolveRedirect(OLD_HOST, "/page-qui-nexiste-pas");
  assert.equal(resolved?.statusCode, 301);
  assert.equal(resolved?.location, `${NEW_ORIGIN}/page-qui-nexiste-pas`);
  assertServedDirectly("/page-qui-nexiste-pas");
});

test("le domaine canonique et www ne sont pas touchés par les règles de l'ancien host", () => {
  for (const pathname of [
    "/",
    "/faq",
    "/ar/blog/numeros-urgence-maroc",
    "/services/transport-sanitaire",
  ]) {
    assert.equal(resolveRedirect(NEW_HOST, pathname), null, `${pathname} sur ${NEW_HOST}`);
    assert.equal(resolveRedirect(`www.${NEW_HOST}`, pathname), null);
  }
});

test("les règles par host ne matchent ni les Previews ni d'autres hosts", () => {
  const untouchedHosts = [
    "ambulancetamuda-git-seo-301-ancien-domaine-chama-f6af.vercel.app",
    "ambulancetamuda-gk5g7unyz-chama-f6af.vercel.app",
    "ambulance-one-amber.vercel.app",
    "autre-projet.vercel.app",
    "localhost",
    `www.${NEW_HOST}`,
  ];
  for (const host of untouchedHosts) {
    for (const pathname of ["/", "/faq", "/temoignages", "/blog/", "/AR", "/favicon.ico"]) {
      const resolved = resolveRedirect(host, pathname);
      if (!resolved) continue;
      const matchedOldHost = (resolved.rule.has ?? []).some(
        (condition) => condition.type === "host" && condition.value.toLowerCase() === OLD_HOST,
      );
      assert.equal(matchedOldHost, false, `${host}${pathname} a matché une règle de l'ancien host`);
    }
  }
});

test("les règles historiques restent actives sur le domaine canonique", () => {
  const temoignages = resolveRedirect(NEW_HOST, "/Temoignages");
  assert.equal(temoignages?.location, "/avis");
  const ar = resolveRedirect(NEW_HOST, "/AR");
  assert.equal(ar?.location, "/ar");
  const slash = resolveRedirect(NEW_HOST, "/blog/");
  assert.equal(slash?.location, "/blog");
});

test("http n'ajoute pas de boucle : la cible https de l'ancien host part bien vers le nouveau", () => {
  // Vercel normalise http → https (308) avant les redirections ; ensuite un seul 301 mène au nouveau domaine.
  const resolved = resolveRedirect(OLD_HOST, "/faq");
  assert.equal(resolved?.statusCode, 301);
  const target = new URL(resolved.location);
  assert.equal(target.protocol, "https:");
  assert.equal(target.hostname, NEW_HOST);
  assert.equal(resolveRedirect(target.hostname, target.pathname + target.search), null);
});

test("la page d'accueil de l'ancien host est la première règle host et part en 301 direct vers le nouveau domaine", () => {
  const firstHostRule = redirects.find((rule) =>
    (rule.has ?? []).some((condition) => condition.type === "host"),
  );
  assert.equal(firstHostRule?.source, "/");
  assert.equal(firstHostRule?.statusCode, 301);
  assert.equal(firstHostRule?.destination, `${NEW_ORIGIN}/`);
  const resolved = resolveRedirect(OLD_HOST, "/");
  assert.equal(resolved?.statusCode, 301);
  assert.equal(resolved?.location, `${NEW_ORIGIN}/`);
  assertServedDirectly("/");
});

test("la page d'accueil de l'ancien host conserve la query string", () => {
  const resolved = resolveRedirect(
    OLD_HOST,
    "/?utm_source=change-adresse&utm_medium=check",
  );
  assert.equal(resolved?.statusCode, 301);
  assert.equal(
    resolved?.location,
    `${NEW_ORIGIN}/?utm_source=change-adresse&utm_medium=check`,
  );
});

test("les fichiers techniques de l'ancien host (robots.txt, sitemap.xml) gardent le même chemin", () => {
  for (const pathname of ["/robots.txt", "/sitemap.xml"]) {
    const resolved = resolveRedirect(OLD_HOST, pathname);
    assert.ok(resolved, `${pathname} : aucune règle sur ${OLD_HOST}`);
    assert.equal(resolved.statusCode, 301);
    assert.equal(resolved.location, `${NEW_ORIGIN}${pathname}`);
    assertServedDirectly(pathname);
  }
});

test("la variante www de l'ancien host ne matche aucune règle host (hors périmètre, certificat *.vercel.app)", () => {
  // www.ambulancetamuda.vercel.app est un sous-domaine à deux niveaux sous *.vercel.app :
  // certificat absent côté Vercel, aucune règle du dépôt ne doit prétendre le couvrir.
  for (const pathname of ["/", "/faq", "/Temoignages", "/AR"]) {
    const resolved = resolveRedirect(`www.${OLD_HOST}`, pathname);
    if (!resolved) continue;
    const matchedOldHost = (resolved.rule.has ?? []).some(
      (condition) => condition.type === "host" && condition.value.toLowerCase() === OLD_HOST,
    );
    assert.equal(matchedOldHost, false, `${pathname} a matché une règle de l'ancien host`);
  }
});
