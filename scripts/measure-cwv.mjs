#!/usr/bin/env node
/**
 * Mesure LCP / CLS / FCP et le poids réseau d'une page, sur un profil 4G lent.
 * Usage : node scripts/measure-cwv.mjs <url> [runs]
 * Nécessite Playwright + Chromium installés.
 */
import { chromium } from "playwright";

const url = process.argv[2];
const runs = Number(process.argv[3] ?? 2);
if (!url) {
  console.error("usage: node scripts/measure-cwv.mjs <url> [runs]");
  process.exit(1);
}

const browser = await chromium.launch();
const results = [];

for (let i = 0; i < runs; i += 1) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
  });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send("Network.enable");
  // Profil « 4G lente » du conseil Core Web Vitals.
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });
  await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });

  let bytes = 0;
  let requests = 0;
  const media = [];
  page.on("response", async (response) => {
    requests += 1;
    try {
      const length = Number(response.headers()["content-length"] ?? 0);
      const type = response.request().resourceType();
      if (length) {
        bytes += length;
        if (type === "media") media.push({ url: response.url().split("/").pop(), length });
      }
    } catch {
      // Réponse sans en-tête lisible : on ignore cette ligne.
    }
  });

  await page.addInitScript(() => {
    window.__cwv = { lcp: 0, cls: 0, fcp: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.__cwv.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__cwv.cls += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.__cwv.fcp ||= entry.startTime;
    }).observe({ type: "paint", buffered: true });
  });

  await page.goto(url, { waitUntil: "load", timeout: 90_000 });
  await page.waitForTimeout(6000);
  const cwv = await page.evaluate(() => window.__cwv);
  results.push({ ...cwv, bytes, requests, media });
  await context.close();
}

await browser.close();
const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
};
const summary = {
  url,
  runs,
  lcp_ms: Math.round(median(results.map((r) => r.lcp))),
  fcp_ms: Math.round(median(results.map((r) => r.fcp))),
  cls: Number(median(results.map((r) => r.cls)).toFixed(3)),
  transfer_mb: Number((median(results.map((r) => r.bytes)) / 1024 / 1024).toFixed(2)),
  requests: Math.round(median(results.map((r) => r.requests))),
  media: results[0].media,
};
console.log(JSON.stringify(summary, null, 2));
