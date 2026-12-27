#!/usr/bin/env node
/**
 * Batterie de vérifications post-déploiement des redirections 301 de l'ancien
 * host `ambulancetamuda.vercel.app` vers le domaine canonique
 * `https://tamudainjad.com`.
 *
 *   node scripts/check-redirects-domaine.mjs
 *   node scripts/check-redirects-domaine.mjs --old https://ambulancetamuda.vercel.app --new https://tamudainjad.com
 *
 * À lancer APRÈS le déploiement en production de la branche `seo-301-ancien-domaine`
 * (jamais sur une Preview : la condition `has` de type `host` ne se déclenche pas
 * sur les URL de Preview). Sans dépendance, code retour 1 au premier échec.
 */
import { pathToFileURL } from "node:url";

const DEFAULTS = {
  oldBase: "https://ambulancetamuda.vercel.app",
  newBase: "https://tamudainjad.com",
};

function parseArgs(argv) {
  const args = { ...DEFAULTS };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--old") args.oldBase = argv[++i];
    else if (argv[i] === "--new") args.newBase = argv[++i];
  }
  return { oldBase: args.oldBase.replace(/\/$/, ""), newBase: args.newBase.replace(/\/$/, "") };
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await fn(items[index], index);
    }
  });
  await Promise.all(workers);
  return results;
}

const REDIRECTS = new Set([301, 302, 307, 308]);

export async function runRedirectChecks({
  oldBase = DEFAULTS.oldBase,
  newBase = DEFAULTS.newBase,
  log = console.log,
} = {}) {
  const old = oldBase.replace(/\/$/, "");
  const fresh = newBase.replace(/\/$/, "");
  const newOrigin = new URL(fresh).origin;
  const oldHost = new URL(old).host;
  const newHost = new URL(fresh).host;

  let checks = 0;
  let failures = 0;

  function check(label, ok, detail = "") {
    checks += 1;
    if (!ok) failures += 1;
    log(`${ok ? "OK  " : "FAIL"} ${label}${detail ? ` — ${detail}` : ""}`);
  }

  const GOOGLEBOT_UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

  async function request(url, { userAgent } = {}) {
    const response = await fetch(url, {
      redirect: "manual",
      headers: userAgent ? { "User-Agent": userAgent } : undefined,
    });
    const text = await response.text();
    return { status: response.status, headers: response.headers, text };
  }

  /** Suit les redirections à la main et renvoie la chaîne des sauts (status, location). */
  async function follow(url, maxHops = 4) {
    const hops = [];
    const visited = new Set();
    let current = url;
    for (let i = 0; i < maxHops; i += 1) {
      if (visited.has(current)) return { hops, loop: true, finalStatus: null, finalUrl: current };
      visited.add(current);
      const response = await request(current);
      if (!REDIRECTS.has(response.status))
        return { hops, loop: false, finalStatus: response.status, finalUrl: current };
      const location = response.headers.get("location") ?? "";
      hops.push({ status: response.status, location });
      if (!location) return { hops, loop: false, finalStatus: response.status, finalUrl: current };
      current = new URL(location, current).toString();
    }
    return { hops, loop: false, finalStatus: null, finalUrl: current };
  }

  const mismatchSummary = (items) => items.slice(0, 5).join(", ");

  log(`Vérifications des 301 ${old} → ${fresh}\n`);

  // 1. Sitemap du domaine canonique (source des 62 URL attendues)
  const sitemap = await request(`${fresh}/sitemap.xml`);
  check(`sitemap.xml de ${newHost} répond 200`, sitemap.status === 200, `status ${sitemap.status}`);
  const paths = [
    ...new Set(
      [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname),
    ),
  ];
  check("sitemap exploitable (62 URL attendues)", paths.length >= 60, `${paths.length} URL`);

  // 2. Ancien host : chaque URL du sitemap doit partir en 301 vers le même chemin, cible 200.
  const oldResults = await mapLimit(paths, 5, async (pathname) => {
    const response = await request(`${old}${pathname}`);
    const location = response.headers.get("location") ?? "";
    const expected = pathname === "/" ? `${newOrigin}/` : `${newOrigin}${pathname}`;
    return { pathname, status: response.status, location, expected };
  });
  const badStatus = oldResults.filter((row) => row.status !== 301);
  check(
    `ancien host : toutes les URL du sitemap répondent 301 (${paths.length - badStatus.length}/${paths.length})`,
    badStatus.length === 0,
    mismatchSummary(badStatus.map((row) => `${row.pathname} (${row.status})`)),
  );
  const badLocation = oldResults.filter((row) => row.location !== row.expected);
  check(
    `Location exacte : ${newOrigin}<même chemin> (${oldResults.length - badLocation.length}/${oldResults.length})`,
    badLocation.length === 0,
    mismatchSummary(badLocation.map((row) => `${row.pathname} → ${row.location || "(vide)"}`)),
  );

  const targets = await mapLimit(oldResults, 5, async (row) => {
    if (!row.location) return { pathname: row.pathname, status: null };
    const response = await request(row.location);
    return { pathname: row.pathname, status: response.status };
  });
  const badTargets = targets.filter((row) => row.status !== 200);
  check(
    `URL cible en 200 sur ${newHost} : un seul saut (${targets.length - badTargets.length}/${targets.length})`,
    badTargets.length === 0,
    mismatchSummary(badTargets.map((row) => `${row.pathname} (cible ${row.status})`)),
  );

  // 3. Query string préservée
  const queryCases = [
    ["/faq", "?utm_source=newsletter&utm_medium=email"],
    ["/", "?utm_source=google"],
    ["/ar/blog/numeros-urgence-maroc", "?utm_campaign=test"],
    ["/Temoignages", "?utm_source=check"],
  ];
  const queryResults = await mapLimit(queryCases, 2, async ([pathname, query]) => {
    const response = await request(`${old}${pathname}${query}`);
    const location = response.headers.get("location") ?? "";
    const target = pathname === "/Temoignages" ? "/avis" : pathname;
    const expected = target === "/" ? `${newOrigin}/` : `${newOrigin}${target}`;
    return {
      source: `${pathname}${query}`,
      ok: response.status === 301 && location === expected + query,
      location,
    };
  });
  const badQuery = queryResults.filter((row) => !row.ok);
  check(
    "query string conservée sur les 301 de l'ancien host",
    badQuery.length === 0,
    mismatchSummary(badQuery.map((row) => `${row.source} → ${row.location || "(vide)"}`)),
  );

  // 4. Slash final : un seul saut jusqu'à l'URL finale sans slash
  const trailing = [
    "/faq/",
    "/blog/",
    "/ar/",
    "/services/transport-sanitaire/",
    "/ar/blog/numeros-urgence-maroc/",
  ];
  const trailingResults = await mapLimit(trailing, 3, async (pathname) => {
    const response = await request(`${old}${pathname}`);
    const location = response.headers.get("location") ?? "";
    return {
      pathname,
      ok: response.status === 301 && location === `${newOrigin}${pathname.slice(0, -1)}`,
      location,
    };
  });
  const badTrailing = trailingResults.filter((row) => !row.ok);
  check(
    "slash final sur l'ancien host : 301 direct vers l'URL sans slash du nouveau domaine",
    badTrailing.length === 0,
    mismatchSummary(badTrailing.map((row) => `${row.pathname} → ${row.location || "(vide)"}`)),
  );

  // 5. Anciennes URL héritées (casse, minuscules, slash final, favicon)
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
  const legacyResults = await mapLimit(legacy, 4, async ([source, target]) => {
    const response = await request(`${old}${source}`);
    const location = response.headers.get("location") ?? "";
    return {
      source,
      ok: response.status === 301 && location === `${newOrigin}${target}`,
      location,
    };
  });
  const badLegacy = legacyResults.filter((row) => !row.ok);
  check(
    "anciennes URL héritées : un seul 301 vers la cible finale",
    badLegacy.length === 0,
    mismatchSummary(badLegacy.map((row) => `${row.source} → ${row.location || "(vide)"}`)),
  );

  // 5 bis. Page d'accueil de l'ancien host (exigence de l'outil Changement d'adresse
  // Search Console : un 301 direct vers la page d'accueil du nouveau domaine, un seul saut).
  const homeCases = [
    { label: "/ (avec slash)", url: `${old}/`, expected: `${newOrigin}/` },
    { label: "/ (sans slash)", url: old, expected: `${newOrigin}/` },
    {
      label: "/?utm_source=change-adresse&utm_medium=check",
      url: `${old}/?utm_source=change-adresse&utm_medium=check`,
      expected: `${newOrigin}/?utm_source=change-adresse&utm_medium=check`,
    },
  ];
  for (const row of homeCases) {
    const response = await request(row.url);
    const location = response.headers.get("location") ?? "";
    check(
      `page d'accueil de l'ancien host : ${row.label} → 301 direct vers ${newOrigin}/`,
      response.status === 301 && location === row.expected,
      `${response.status} → ${location || "(vide)"}`,
    );
  }
  const homeChain = await follow(`${old}/`);
  check(
    "page d'accueil de l'ancien host : un seul saut 301 puis 200 sur le nouveau domaine, aucune boucle",
    homeChain.hops.length === 1 &&
      homeChain.hops[0].status === 301 &&
      homeChain.hops[0].location === `${newOrigin}/` &&
      homeChain.loop === false &&
      homeChain.finalStatus === 200 &&
      homeChain.finalUrl === `${newOrigin}/`,
    homeChain.hops.map((hop) => `${hop.status} ${hop.location}`).join(" → ") || "aucun saut",
  );
  const homeGooglebot = await request(`${old}/`, { userAgent: GOOGLEBOT_UA });
  const homeGooglebotLocation = homeGooglebot.headers.get("location") ?? "";
  check(
    `page d'accueil, User-Agent Googlebot : même 301 direct vers ${newOrigin}/`,
    homeGooglebot.status === 301 && homeGooglebotLocation === `${newOrigin}/`,
    `${homeGooglebot.status} → ${homeGooglebotLocation || "(vide)"}`,
  );
  const googlebotFaq = await request(`${old}/faq`, { userAgent: GOOGLEBOT_UA });
  const googlebotFaqLocation = googlebotFaq.headers.get("location") ?? "";
  check(
    `page interne /faq, User-Agent Googlebot : même 301 vers ${newOrigin}/faq`,
    googlebotFaq.status === 301 && googlebotFaqLocation === `${newOrigin}/faq`,
    `${googlebotFaq.status} → ${googlebotFaqLocation || "(vide)"}`,
  );

  // 5 ter. Fichiers techniques de l'ancien host : même chemin sur le nouveau domaine.
  for (const pathname of ["/robots.txt", "/sitemap.xml"]) {
    const response = await request(`${old}${pathname}`);
    const location = response.headers.get("location") ?? "";
    check(
      `ancien host ${pathname} : 301 vers ${newOrigin}${pathname}`,
      response.status === 301 && location === `${newOrigin}${pathname}`,
      `${response.status} → ${location || "(vide)"}`,
    );
  }

  // 5 quater. Variante www de l'ancien host : hors périmètre technique documenté
  // (sous-domaine à deux niveaux sous *.vercel.app, non couvert par le certificat Vercel).
  // Contrôle informatif seulement : ne fait pas échouer la batterie.
  const wwwOld = `https://www.${oldHost}/`;
  try {
    const response = await fetch(wwwOld, { redirect: "manual" });
    log(`INFO www.${oldHost} : réponse HTTP ${response.status} (hors périmètre — certificat *.vercel.app)`);
  } catch (error) {
    log(
      `INFO www.${oldHost} : non joignable (${error.cause?.code ?? error.message}) — hors périmètre, certificat *.vercel.app`,
    );
  }

  // 6. 404 inchangés : chemin inconnu → même chemin sur le nouveau domaine → 404
  for (const pathname of ["/page-qui-nexiste-pas", "/blog/article-inexistant"]) {
    const response = await request(`${old}${pathname}`);
    const location = response.headers.get("location") ?? "";
    check(
      `chemin inconnu ${pathname} : 301 vers le même chemin (404 inchangé)`,
      response.status === 301 && location === `${newOrigin}${pathname}`,
      `${response.status} → ${location || "(vide)"}`,
    );
  }

  // 7. Normalisation http → https de Vercel : 308 vers l'ancien host en https, puis notre 301
  const httpOld = old.replace(/^https:/, "http:");
  const httpChain = await follow(`${httpOld}/faq`);
  check(
    "http://ancien-host : 308 vers https (Vercel) puis 301 vers le nouveau domaine, sans boucle",
    httpChain.hops.length === 2 &&
      httpChain.hops[0].status === 308 &&
      httpChain.hops[0].location === `https://${oldHost}/faq` &&
      httpChain.hops[1].status === 301 &&
      httpChain.hops[1].location === `${newOrigin}/faq` &&
      httpChain.finalStatus === 200,
    httpChain.hops.map((hop) => `${hop.status} ${hop.location}`).join(" → ") || "aucun saut",
  );
  const httpsChain = await follow(`${old}/Temoignages`);
  check(
    "https://ancien-host/Temoignages : 1 saut (301) puis 200, aucune boucle",
    httpsChain.hops.length === 1 &&
      httpsChain.hops[0].status === 301 &&
      httpsChain.hops[0].location === `${newOrigin}/avis` &&
      httpsChain.finalStatus === 200,
    httpsChain.hops.map((hop) => `${hop.status} ${hop.location}`).join(" → ") || "aucun saut",
  );

  // 8. Nouveau domaine : 62/62 en 200, redirections historiques et 404 inchangés
  const newResults = await mapLimit(paths, 5, async (pathname) => {
    const response = await request(`${fresh}${pathname}`);
    return { pathname, status: response.status };
  });
  const badNew = newResults.filter((row) => row.status !== 200);
  check(
    `nouveau domaine : ${paths.length - badNew.length}/${paths.length} URL du sitemap en 200`,
    badNew.length === 0,
    mismatchSummary(badNew.map((row) => `${row.pathname} (${row.status})`)),
  );
  for (const [source, target] of [
    ["/AR", "/ar"],
    ["/blog/", "/blog"],
    ["/Temoignages", "/avis"],
  ]) {
    const response = await request(`${fresh}${source}`);
    const location = response.headers.get("location") ?? "";
    check(
      `nouveau domaine : ${source} redirige toujours vers ${target}`,
      response.status === 301 && new URL(location, fresh).pathname === target,
      `${response.status} → ${location || "(vide)"}`,
    );
  }
  for (const pathname of ["/page-qui-nexiste-pas", "/blog/article-inexistant"]) {
    const response = await request(`${fresh}${pathname}`);
    check(
      `nouveau domaine : ${pathname} répond 404`,
      response.status === 404,
      `status ${response.status}`,
    );
  }

  // 9. www → apex (réglage de domaine Vercel, inchangé)
  const www = `${newOrigin.replace("https://", "https://www.")}/faq`;
  const wwwResponse = await request(www);
  const wwwLocation = wwwResponse.headers.get("location") ?? "";
  check(
    `www → apex : 301 vers ${newOrigin}/faq`,
    wwwResponse.status === 301 && wwwLocation === `${newOrigin}/faq`,
    `${wwwResponse.status} → ${wwwLocation || "(vide)"}`,
  );

  return { checks, failures };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const { oldBase, newBase } = parseArgs(process.argv.slice(2));
  runRedirectChecks({ oldBase, newBase })
    .then(({ checks, failures }) => {
      console.log(`\n${checks - failures}/${checks} vérifications réussies.`);
      process.exit(failures === 0 ? 0 : 1);
    })
    .catch((error) => {
      console.error("Vérification interrompue :", error.message);
      process.exit(2);
    });
}
