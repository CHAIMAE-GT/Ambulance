import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONVERSION_EVENTS,
  CONSENT_STORAGE_KEY,
  conversionEventForHref,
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
