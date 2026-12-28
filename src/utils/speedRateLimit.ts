import { isIP } from 'node:net';

export const DEFAULT_WINDOW_MS = 10 * 60 * 1000;
export const DEFAULT_PER_IP = 5;
export const DEFAULT_MAX_ENTRIES = 2000;
export const DEFAULT_GLOBAL_MAX_PER_WINDOW = 60;
export const DEFAULT_MAX_IN_FLIGHT = 4;

const MAX_FORWARDED_HEADER_LENGTH = 4096;
const UNKNOWN_CLIENT = 'unknown';

export interface SpeedRateLimiterOptions {
  windowMs?: number;
  perIp?: number;
  maxEntries?: number;
  globalMaxPerWindow?: number;
  maxInFlight?: number;
}

export interface SpeedRateLimiter {
  acquire(ip: string, now?: number): (() => void) | null;
  size(): number;
  inFlightCount(): number;
}

/**
 * Parses TRUSTED_PROXY_HOPS into a non-negative integer.
 * Any unset, empty, negative, or non-integer value disables proxy header trust (0).
 */
export function parseTrustedProxyHops(raw: string | undefined): number {
  if (!raw) return 0;
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return 0;
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 0;
}

/**
 * Validates and normalizes an IPv4/IPv6 address string.
 * Unwraps IPv4-mapped IPv6 addresses (e.g. ::ffff:127.0.0.1 -> 127.0.0.1)
 * and rejects malformed inputs.
 */
export function normalizeIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('::ffff:')) {
    const mappedV4 = lower.slice('::ffff:'.length);
    if (isIP(mappedV4) === 4) return mappedV4;
  }

  const version = isIP(lower);
  if (version === 0) return null;
  return lower;
}

/**
 * Returns true if the normalized IP belongs to a loopback or private range
 * expected for a local or container-network reverse proxy.
 */
export function isTrustedPeer(ip: string): boolean {
  const version = isIP(ip);
  if (version === 4) {
    const octets = ip.split('.').map((part) => Number.parseInt(part, 10));
    const [a, b] = octets;
    if (a === 127) return true; // 127.0.0.0/8 loopback
    if (a === 10) return true; // 10.0.0.0/8 private
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 private
    if (a === 192 && b === 168) return true; // 192.168.0.0/16 private
    return false;
  }

  if (version === 6) {
    if (ip === '::1') return true; // IPv6 loopback
    if (/^f[cd][0-9a-f]{2}:/.test(ip)) return true; // fc00::/7 ULA
    if (/^fe[89ab][0-9a-f]:/.test(ip)) return true; // fe80::/10 link-local
    return false;
  }

  return false;
}

/**
 * Resolves the client IP for rate limiting.
 *
 * - Without TRUSTED_PROXY_HOPS > 0, X-Forwarded-For is ignored completely.
 * - With TRUSTED_PROXY_HOPS > 0, X-Forwarded-For is only consulted when the
 *   direct peer is a trusted loopback/private address, and parsed from the
 *   right by skipping the configured number of trusted proxy hops.
 * - Malformed header values fall back to the direct peer IP.
 * - Missing or invalid direct peer addresses fall back to a shared throttled
 *   'unknown' bucket and never trust X-Forwarded-For.
 */
export function resolveClientIp(
  peerAddress: string | null | undefined,
  forwardedFor: string | null | undefined,
  trustedProxyHops: number,
): string {
  const peerIp = normalizeIp(peerAddress);
  if (!peerIp) return UNKNOWN_CLIENT;

  if (
    trustedProxyHops <= 0 ||
    !isTrustedPeer(peerIp) ||
    !forwardedFor ||
    forwardedFor.length > MAX_FORWARDED_HEADER_LENGTH
  ) {
    return peerIp;
  }

  const entries = forwardedFor.split(',').map((part) => part.trim());
  const targetIndex = entries.length - trustedProxyHops;
  if (targetIndex < 0) return peerIp;

  const candidate = normalizeIp(entries[targetIndex]);
  return candidate ?? peerIp;
}

/**
 * Creates a bounded per-IP + global sliding-window rate limiter with an
 * in-flight concurrency cap.
 *
 * When the per-IP map reaches maxEntries, expired timestamps are pruned and
 * empty buckets are removed. If the map is still full of active entries, new
 * keys fail closed (returning null) so active client throttles are never reset.
 */
export function createSpeedRateLimiter(
  options: SpeedRateLimiterOptions = {},
): SpeedRateLimiter {
  const windowMs = options.windowMs ?? DEFAULT_WINDOW_MS;
  const perIp = options.perIp ?? DEFAULT_PER_IP;
  const maxEntries = options.maxEntries ?? DEFAULT_MAX_ENTRIES;
  const globalMaxPerWindow =
    options.globalMaxPerWindow ?? DEFAULT_GLOBAL_MAX_PER_WINDOW;
  const maxInFlight = options.maxInFlight ?? DEFAULT_MAX_IN_FLIGHT;

  const hits = new Map<string, number[]>();
  let globalHits: number[] = [];
  let inFlight = 0;

  function pruneExpired(now: number): void {
    for (const [key, timestamps] of hits) {
      const active = timestamps.filter((t) => now - t < windowMs);
      if (active.length === 0) {
        hits.delete(key);
      } else if (active.length !== timestamps.length) {
        hits.set(key, active);
      }
    }
  }

  function acquire(ip: string, now = Date.now()): (() => void) | null {
    const existing = hits.get(ip);
    const recent = existing ? existing.filter((t) => now - t < windowMs) : [];

    if (recent.length >= perIp) {
      hits.set(ip, recent);
      return null;
    }

    globalHits = globalHits.filter((t) => now - t < windowMs);
    if (globalHits.length >= globalMaxPerWindow) {
      if (existing) {
        if (recent.length === 0) hits.delete(ip);
        else hits.set(ip, recent);
      }
      return null;
    }

    if (inFlight >= maxInFlight) {
      if (existing) {
        if (recent.length === 0) hits.delete(ip);
        else hits.set(ip, recent);
      }
      return null;
    }

    if (!existing && hits.size >= maxEntries) {
      pruneExpired(now);
      if (hits.size >= maxEntries) {
        return null;
      }
    }

    hits.set(ip, [...recent, now]);
    globalHits.push(now);
    inFlight += 1;

    let released = false;
    return () => {
      if (released) return;
      released = true;
      inFlight = Math.max(0, inFlight - 1);
    };
  }

  return {
    acquire,
    size: () => hits.size,
    inFlightCount: () => inFlight,
  };
}
