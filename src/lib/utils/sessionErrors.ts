// Errors of a login that is over. The customer gets one popup for all of them
// (lib/sessionGuard.ts), so other error messages leave them out
const sessionErrors = new WeakSet<object>();

export function markSessionError(err: object) {
  sessionErrors.add(err);
}

export function isSessionError(err: unknown): boolean {
  return typeof err === "object" && err !== null && sessionErrors.has(err);
}
