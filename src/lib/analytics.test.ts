import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONVERSION_EVENTS,
  CONSENT_STORAGE_KEY,
  conversionEventForHref,
  disableAnalytics,
  loadAnalytics,
  measurementIdFromEnv,
  normalizeMeasurementId,
  readConsent,
  writeConsent,
} from "./analytics.ts";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
    dump: () => Object.fromEntries(data),
  };
}

test("un identifiant GA4 est normalisé et validé", () => {
  assert.equal(normalizeMeasurementId(" g-abc1234567 "), "G-ABC1234567");
  assert.equal(normalizeMeasurementId("UA-12345-1"), null);
  assert.equal(normalizeMeasurementId("G-12"), null);
  assert.equal(normalizeMeasurementId(""), null);
  assert.equal(normalizeMeasurementId(undefined), null);
});

test("l'identifiant vient de VITE_GA_MEASUREMENT_ID, sinon rien", () => {
  assert.equal(measurementIdFromEnv({ VITE_GA_MEASUREMENT_ID: "G-ABC1234567" }), "G-ABC1234567");
  assert.equal(measurementIdFromEnv({}), null);
  assert.equal(measurementIdFromEnv(undefined), null);
});

test("le consentement se lit et s'écrit dans le stockage local", () => {
  const storage = memoryStorage();
  assert.equal(readConsent(storage), null);
  writeConsent("granted", storage);
  assert.equal(storage.dump()[CONSENT_STORAGE_KEY], "granted");
  assert.equal(readConsent(storage), "granted");
  writeConsent("denied", storage);
  assert.equal(readConsent(storage), "denied");
});

test("une valeur inconnue ou un stockage cassé donne « aucun choix »", () => {
  assert.equal(readConsent(memoryStorage({ [CONSENT_STORAGE_KEY]: "yes" })), null);
  assert.equal(readConsent(null), null);
  const broken = {
    getItem: () => {
      throw new Error("private mode");
    },
    setItem: () => {
      throw new Error("private mode");
    },
    removeItem: () => {},
  };
  assert.equal(readConsent(broken), null);
  assert.doesNotThrow(() => writeConsent("granted", broken));
});

test("les liens de conversion sont classés sans ambiguïté", () => {
  assert.equal(conversionEventForHref("tel:+212667082907"), CONVERSION_EVENTS.phoneClick);
  assert.equal(conversionEventForHref("TEL:+212539962323"), CONVERSION_EVENTS.phoneClick);
  assert.equal(conversionEventForHref("https://wa.me/212667082907?text=Bonjour"), CONVERSION_EVENTS.whatsappClick);
  assert.equal(conversionEventForHref("mailto:tamuda.injad@gmail.com"), CONVERSION_EVENTS.emailClick);
  assert.equal(conversionEventForHref("/contact"), null);
  assert.equal(conversionEventForHref("https://ambulancetamuda.vercel.app/"), null);
  assert.equal(conversionEventForHref(""), null);
});

test("les noms d'événements GA4 respectent le format attendu", () => {
  for (const name of Object.values(CONVERSION_EVENTS)) {
    assert.match(name, /^[a-z][a-z0-9_]{0,39}$/);
  }
});

test("loadAnalytics pousse des commandes gtag interprétables et réactive la mesure après un refus", () => {
  const appended: Array<Record<string, unknown>> = [];
  const fakeDocument = {
    createElement: () => ({ async: false, src: "" }),
    head: {
      appendChild: (node: unknown) => {
        appended.push(node as Record<string, unknown>);
        return node;
      },
    },
  };
  const fakeWindow: Record<string, unknown> = {};
  const globals = globalThis as unknown as { window?: unknown; document?: unknown };
  globals.window = fakeWindow;
  globals.document = fakeDocument;
  try {
    loadAnalytics("G-TEST123456");

    assert.equal(appended.length, 1);
    assert.equal(appended[0].async, true);
    assert.equal(appended[0].src, "https://www.googletagmanager.com/gtag/js?id=G-TEST123456");
    assert.equal(typeof fakeWindow.gtag, "function");
    assert.equal(fakeWindow["ga-disable-G-TEST123456"], false);

    const dataLayer = fakeWindow.dataLayer as unknown[];
    assert.equal(dataLayer.length, 2);
    const first = dataLayer[0] as Record<number, unknown>;
    const second = dataLayer[1] as Record<number, unknown>;
    // gtag.js n'interprète que les objets `arguments` : un tableau serait ignoré.
    assert.equal(Array.isArray(first), false);
    assert.equal(Object.prototype.toString.call(first), "[object Arguments]");
    assert.equal(first[0], "js");
    assert.ok(first[1] instanceof Date);
    assert.equal(Array.isArray(second), false);
    assert.equal(Object.prototype.toString.call(second), "[object Arguments]");
    assert.equal(second[0], "config");
    assert.equal(second[1], "G-TEST123456");
    assert.deepEqual(second[2], { anonymize_ip: true });

    disableAnalytics("G-TEST123456");
    assert.equal(fakeWindow["ga-disable-G-TEST123456"], true);

    // Accepter → Refuser → Accepter : loadAnalytics réactive la mesure sans
    // réinjecter le script ni re-pousser les commandes.
    loadAnalytics("G-TEST123456");
    assert.equal(fakeWindow["ga-disable-G-TEST123456"], false);
    assert.equal(appended.length, 1);
    assert.equal(dataLayer.length, 2);
  } finally {
    delete globals.window;
    delete globals.document;
  }
});
