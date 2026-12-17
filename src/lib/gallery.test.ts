import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  aboutGalleryFr,
  galleryPhotos,
  homeGalleryAr,
  homeGalleryFr,
  localizedPhotos,
  zoneGalleryFr,
} from "./gallery.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

describe("galerie photos", () => {
  it("chaque photo existe en JPEG et WebP, 1600×900, avec alt et légende FR/AR", () => {
    for (const [key, photo] of Object.entries(galleryPhotos)) {
      assert.match(photo.src, /^\/photos\/[a-z0-9-]+\.jpg$/, key);
      const jpg = join(root, "public", photo.src);
      const webp = jpg.replace(/\.jpg$/, ".webp");
      assert.ok(existsSync(jpg), `${key} : JPEG manquant`);
      assert.ok(existsSync(webp), `${key} : WebP manquant`);
      assert.ok(statSync(jpg).size > 20_000, `${key} : JPEG trop petit`);
      assert.ok(statSync(webp).size > 10_000, `${key} : WebP trop petit`);
      assert.equal(photo.width, 1600, key);
      assert.equal(photo.height, 900, key);
      assert.ok(photo.fr.alt.length >= 20, `${key} : alt FR trop court`);
      assert.ok(photo.fr.caption.length >= 20, `${key} : légende FR trop courte`);
      assert.ok(photo.ar.alt.length >= 12, `${key} : alt AR trop court`);
      assert.ok(photo.ar.caption.length >= 12, `${key} : légende AR trop courte`);
    }
  });

  it("les ensembles de carrousels ne sont pas vides et se traduisent dans la bonne langue", () => {
    for (const photos of [homeGalleryFr, homeGalleryAr, aboutGalleryFr, zoneGalleryFr]) {
      assert.ok(photos.length >= 4);
      assert.equal(new Set(photos.map((photo) => photo.src)).size, photos.length);
    }
    const fr = localizedPhotos(homeGalleryFr, "fr");
    const ar = localizedPhotos(homeGalleryAr, "ar");
    assert.equal(fr[0]?.alt, homeGalleryFr[0]?.fr.alt);
    assert.equal(ar[0]?.alt, homeGalleryAr[0]?.ar.alt);
  });
});
