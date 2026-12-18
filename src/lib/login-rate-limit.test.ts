import assert from "node:assert/strict";
import { test } from "node:test";
import { createAttemptLimiter } from "./login-rate-limit.ts";

function fakeClock(start = 1_000) {
  let current = start;
  return { now: () => current, advance: (ms: number) => { current += ms; } };
}

test("ne verrouille pas avant le seuil d'échecs", () => {
  const limiter = createAttemptLimiter({ maxFailures: 5, lockMs: 30_000 });
  for (let i = 0; i < 4; i += 1) {
    assert.equal(limiter.recordFailure(), false);
    assert.equal(limiter.isLocked(), false);
  }
});

test("verrouille après 5 échecs pendant la durée prévue, puis se déverrouille", () => {
  const clock = fakeClock();
  const limiter = createAttemptLimiter({ maxFailures: 5, lockMs: 30_000, now: clock.now });
  for (let i = 0; i < 4; i += 1) limiter.recordFailure();
  assert.equal(limiter.recordFailure(), true);
  assert.equal(limiter.isLocked(), true);
  clock.advance(29_999);
  assert.equal(limiter.isLocked(), true);
  clock.advance(1);
  assert.equal(limiter.isLocked(), false);
});

test("un succès remet le compteur à zéro", () => {
  const limiter = createAttemptLimiter({ maxFailures: 5, lockMs: 30_000 });
  for (let i = 0; i < 4; i += 1) limiter.recordFailure();
  limiter.recordSuccess();
  for (let i = 0; i < 4; i += 1) limiter.recordFailure();
  assert.equal(limiter.isLocked(), false);
});
