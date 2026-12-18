/**
 * Frein simple contre les essais répétés sur la page d'administration.
 * État en mémoire, propre à chaque instance : c'est un ralentisseur, pas une
 * barrière partagée entre instances serverless.
 */
export type AttemptLimiter = {
  isLocked(): boolean;
  recordFailure(): boolean;
  recordSuccess(): void;
};

export function createAttemptLimiter(
  options: { maxFailures?: number; lockMs?: number; now?: () => number } = {},
): AttemptLimiter {
  const maxFailures = options.maxFailures ?? 5;
  const lockMs = options.lockMs ?? 30_000;
  const now = options.now ?? Date.now;
  let failures = 0;
  let lockedUntil = 0;

  return {
    isLocked() {
      return now() < lockedUntil;
    },
    recordFailure() {
      failures += 1;
      if (failures >= maxFailures) {
        failures = 0;
        lockedUntil = now() + lockMs;
        return true;
      }
      return false;
    },
    recordSuccess() {
      failures = 0;
      lockedUntil = 0;
    },
  };
}
