#!/usr/bin/env node
/**
 * Test de bout en bout de la section avis, sur un serveur de dev lancé avec
 * REVIEWS_ADMIN_TOKEN défini :
 *
 *   REVIEWS_ADMIN_TOKEN=local-test-token-0123456789 npm run dev
 *   node scripts/e2e-avis.mjs
 *
 * Parcours vérifié : dépôt d'un avis -> invisible publiquement -> présent dans
 * la file de modération -> approbation -> visible publiquement.
 */
import { chromium } from "playwright";

const BASE = process.env.E2E_BASE_URL ?? "http://127.0.0.1:8080";
const ADMIN_TOKEN = process.env.REVIEWS_ADMIN_TOKEN ?? "local-test-token-0123456789";
const stamp = new Date().toISOString();
const comment = `Test technique du formulaire (${stamp}) : je vérifie que l'avis part bien en attente et n'apparaît pas avant validation par l'entreprise.`;

const browser = await chromium.launch();
// User-agent unique : le limiteur d'envoi compte par empreinte (IP + UA), donc
// deux exécutions du test ne se bloquent pas entre elles.
const context = await browser.newContext({ userAgent: `E2E-Avis/${stamp}` });
const page = await context.newPage();
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

let failures = 0;
function check(label, condition) {
  console.log(`${condition ? "OK  " : "FAIL"} ${label}`);
  if (!condition) failures += 1;
}

await page.goto(`${BASE}/avis`, { waitUntil: "networkidle" });
check("titre de la page", (await page.title()).includes("Avis de nos clients"));

const before = await page.locator("article.card").count();
await page.waitForTimeout(4500); // seuil anti-robot
await page.fill('input[name="displayName"]', "Test Hamza");
await page.locator('label:has(input[name="rating"][value="5"])').click();
await page.fill('textarea[name="comment"]', comment);
await page.check('input[name="consentPublish"]');
await page.check('input[name="showName"]');
await page.click('button[type="submit"]');
await page.waitForSelector("text=Merci, votre avis a été reçu.", { timeout: 20000 });
check("message de confirmation après envoi", true);

await page.goto(`${BASE}/avis`, { waitUntil: "networkidle" });
check(
  "l'avis non modéré n'est pas public",
  (await page.locator("article.card").count()) === before,
);

await page.goto(`${BASE}/admin/avis`, { waitUntil: "networkidle" });
await page.fill('input[name="password"]', ADMIN_TOKEN);
await page.click('button[type="submit"]');
await page.waitForSelector("text=En attente", { timeout: 20000 });
const pendingCard = page.locator("li.card", { hasText: stamp.slice(0, 10) }).first();
check("l'avis apparaît dans la file de modération", (await pendingCard.count()) > 0);
await page.locator("button:has-text('Approuver'):not([disabled])").first().click();
await page.waitForTimeout(2500);

await page.goto(`${BASE}/avis`, { waitUntil: "networkidle" });
const after = await page.locator("article.card").count();
check("l'avis approuvé devient public", after === before + 1);

console.log(errors.length ? `\nErreurs console : ${JSON.stringify(errors.slice(0, 3))}` : "\nAucune erreur console.");
await browser.close();
process.exit(failures === 0 ? 0 : 1);
