const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_ENTRIES = 2000;

const hits = new Map<string, number[]>();
let lastPruneAt = 0;

function pruneExpired(now: number): void {
  for (const [key, timestamps] of hits) {
    const recent = timestamps.filter((t) => now - t < WINDOW_MS);
    if (recent.length === 0) {
      hits.delete(key);
    } else if (recent.length !== timestamps.length) {
      hits.set(key, recent);
    }
  }
  lastPruneAt = now;

  // Enforce a hard upper bound if distinct IPs spike inside a single window.
  while (hits.size > MAX_ENTRIES) {
    const oldestKey = hits.keys().next().value;
    if (oldestKey === undefined) break;
    hits.delete(oldestKey);
  }
}

export function checkContactRateLimit(
  ip: string,
  now: number = Date.now(),
): boolean {
  if (now - lastPruneAt >= WINDOW_MS || hits.size >= MAX_ENTRIES) {
    pruneExpired(now);
  }

  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return false;
  }

  hits.set(ip, [...recent, now]);
  return true;
}

export function getContactRateLimitSize(): number {
  return hits.size;
}

export function resetContactRateLimit(): void {
  hits.clear();
  lastPruneAt = 0;
}
