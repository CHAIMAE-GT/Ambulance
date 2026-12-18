import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BING_VERIFICATION_ENV,
  GOOGLE_VERIFICATION_ENV,
  normalizeVerificationToken,
  verificationMeta,
} from "./site-verification.ts";

test("aucune balise sans variable d'environnement", () => {
  assert.deepEqual(verificationMeta({}), []);
  assert.deepEqual(verificationMeta(undefined), []);
  assert.deepEqual(
    verificationMeta({ [GOOGLE_VERIFICATION_ENV]: "", [BING_VERIFICATION_ENV]: "   " }),
    [],
  );
});

test("les balises Google et Bing sont rendues quand les variables sont renseignées", () => {
  assert.deepEqual(
    verificationMeta({
      [GOOGLE_VERIFICATION_ENV]: "abcDEF1234567890_-xyz",
      [BING_VERIFICATION_ENV]: "0123456789ABCDEF0123456789ABCDEF",
    }),
    [
      { name: "google-site-verification", content: "abcDEF1234567890_-xyz" },
      { name: "msvalidate.01", content: "0123456789ABCDEF0123456789ABCDEF" },
    ],
  );
});

test("un jeton trop court ou suspect est ignoré", () => {
  assert.equal(normalizeVerificationToken("court"), null);
  assert.equal(normalizeVerificationToken('<script>alert(1)</script>'), null);
  assert.equal(normalizeVerificationToken("valeur avec espaces"), null);
  assert.equal(normalizeVerificationToken("a".repeat(101)), null);
  assert.equal(normalizeVerificationToken("0123456789abcdef"), "0123456789abcdef");
});
