const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const MIN_SECONDS_BETWEEN_SUBMISSIONS = 15 * 1000;
const MIN_FORM_COMPLETION_MS = 2 * 1000;

type RateLimitStore = Map<string, number[]>;

declare global {
  // eslint-disable-next-line no-var
  var __shieldifyContactRateLimitStore: RateLimitStore | undefined;
}

function getRateLimitStore() {
  if (!global.__shieldifyContactRateLimitStore) {
    global.__shieldifyContactRateLimitStore = new Map();
  }

  return global.__shieldifyContactRateLimitStore;
}

function pruneAttempts(attempts: number[], now: number) {
  return attempts.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
}

export function getClientAddress(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');

  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown';
  }

  return realIp?.trim() || 'unknown';
}

export function isHoneypotTriggered(value: string | undefined) {
  return Boolean(value?.trim());
}

export function isSubmissionTooFast(startedAt: number | undefined) {
  if (!startedAt || !Number.isFinite(startedAt)) {
    return true;
  }

  return Date.now() - startedAt < MIN_FORM_COMPLETION_MS;
}

export function checkContactRateLimit(clientKey: string) {
  const store = getRateLimitStore();
  const now = Date.now();
  const existingAttempts = pruneAttempts(store.get(clientKey) ?? [], now);
  const latestAttempt = existingAttempts.at(-1);

  if (
    latestAttempt &&
    now - latestAttempt < MIN_SECONDS_BETWEEN_SUBMISSIONS
  ) {
    store.set(clientKey, existingAttempts);

    return {
      limited: true,
      message: 'Please wait a few seconds before submitting again.',
    };
  }

  if (existingAttempts.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    store.set(clientKey, existingAttempts);

    return {
      limited: true,
      message:
        'Too many submission attempts from this connection. Please wait 15 minutes and try again.',
    };
  }

  const nextAttempts = [...existingAttempts, now];
  store.set(clientKey, nextAttempts);

  return {
    limited: false,
  };
}
