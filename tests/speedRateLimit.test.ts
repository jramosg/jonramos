import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  createSpeedRateLimiter,
  DEFAULT_MAX_ENTRIES,
  DEFAULT_PER_IP,
  DEFAULT_WINDOW_MS,
  isTrustedPeer,
  normalizeIp,
  parseTrustedProxyHops,
  resolveClientIp,
} from '../src/utils/speedRateLimit.ts';

describe('parseTrustedProxyHops', () => {
  it('returns 0 for unset, empty, negative, or non-integer values', () => {
    assert.equal(parseTrustedProxyHops(undefined), 0);
    assert.equal(parseTrustedProxyHops(''), 0);
    assert.equal(parseTrustedProxyHops('0'), 0);
    assert.equal(parseTrustedProxyHops('-1'), 0);
    assert.equal(parseTrustedProxyHops('1.5'), 0);
    assert.equal(parseTrustedProxyHops('abc'), 0);
  });

  it('parses valid positive integer hop counts', () => {
    assert.equal(parseTrustedProxyHops('1'), 1);
    assert.equal(parseTrustedProxyHops(' 2 '), 2);
  });
});

describe('normalizeIp and isTrustedPeer', () => {
  it('normalizes IPv4, IPv6, and IPv4-mapped IPv6 addresses', () => {
    assert.equal(normalizeIp(' 127.0.0.1 '), '127.0.0.1');
    assert.equal(normalizeIp('::ffff:127.0.0.1'), '127.0.0.1');
    assert.equal(normalizeIp('::FFFF:10.0.0.4'), '10.0.0.4');
    assert.equal(normalizeIp('2001:DB8::1'), '2001:db8::1');
    assert.equal(normalizeIp('not-an-ip'), null);
    assert.equal(normalizeIp('127.0.0.1:4321'), null);
    assert.equal(normalizeIp(''), null);
  });

  it('identifies loopback and private peers only', () => {
    assert.equal(isTrustedPeer('127.0.0.1'), true);
    assert.equal(isTrustedPeer('10.1.2.3'), true);
    assert.equal(isTrustedPeer('172.16.0.1'), true);
    assert.equal(isTrustedPeer('172.31.255.254'), true);
    assert.equal(isTrustedPeer('192.168.1.10'), true);
    assert.equal(isTrustedPeer('::1'), true);
    assert.equal(isTrustedPeer('fd00::1'), true);
    assert.equal(isTrustedPeer('fe80::1'), true);

    assert.equal(isTrustedPeer('172.15.255.255'), false);
    assert.equal(isTrustedPeer('172.32.0.1'), false);
    assert.equal(isTrustedPeer('203.0.113.1'), false);
    assert.equal(isTrustedPeer('198.51.100.42'), false);
    assert.equal(isTrustedPeer('2001:db8::1'), false);
  });
});

describe('resolveClientIp', () => {
  it('ignores X-Forwarded-For when trustedProxyHops is 0', () => {
    assert.equal(
      resolveClientIp('127.0.0.1', '203.0.113.1, 127.0.0.1', 0),
      '127.0.0.1',
    );
    assert.equal(
      resolveClientIp('::ffff:127.0.0.1', '203.0.113.2', 0),
      '127.0.0.1',
    );
  });

  it('parses X-Forwarded-For from the right when peer is trusted', () => {
    assert.equal(
      resolveClientIp('127.0.0.1', '203.0.113.1, 198.51.100.7', 1),
      '198.51.100.7',
    );
    assert.equal(
      resolveClientIp('172.18.0.1', '203.0.113.1, 198.51.100.7, 10.0.0.2', 2),
      '198.51.100.7',
    );
  });

  it('ignores X-Forwarded-For when direct peer is not a trusted proxy', () => {
    assert.equal(
      resolveClientIp('198.51.100.9', '203.0.113.1', 1),
      '198.51.100.9',
    );
  });

  it('falls back to peer address on malformed or insufficient X-Forwarded-For', () => {
    assert.equal(resolveClientIp('127.0.0.1', 'not-an-ip', 1), '127.0.0.1');
    assert.equal(resolveClientIp('127.0.0.1', '203.0.113.1, ', 1), '127.0.0.1');
    assert.equal(resolveClientIp('127.0.0.1', '198.51.100.7', 2), '127.0.0.1');
  });

  it('falls back to throttled unknown bucket when peer address is missing', () => {
    assert.equal(resolveClientIp(undefined, '203.0.113.1', 1), 'unknown');
    assert.equal(resolveClientIp('', '203.0.113.1', 1), 'unknown');
    assert.equal(resolveClientIp('invalid', '203.0.113.1', 1), 'unknown');
  });
});

describe('createSpeedRateLimiter', () => {
  it('throttles on the 6th request and blocks spoofed leftmost X-Forwarded-For', () => {
    const limiter = createSpeedRateLimiter();
    const now = 1_700_000_000_000;

    for (let i = 1; i <= DEFAULT_PER_IP; i += 1) {
      const ip = resolveClientIp('127.0.0.1', null, 0);
      const release = limiter.acquire(ip, now + i);
      assert.ok(release, `request ${i} should be allowed`);
      release();
    }

    // 6th request from the same client must be denied
    assert.equal(
      limiter.acquire(resolveClientIp('127.0.0.1', null, 0), now + 6),
      null,
    );

    // Rotating leftmost X-Forwarded-For values must still be denied
    // both without proxy trust (hops = 0) and behind 1 appending proxy (hops = 1)
    for (const hops of [0, 1]) {
      for (let i = 1; i <= 3; i += 1) {
        const spoofed = `203.0.113.${i}, 127.0.0.1`;
        const ip = resolveClientIp('127.0.0.1', spoofed, hops);
        assert.equal(ip, '127.0.0.1');
        assert.equal(limiter.acquire(ip, now + 10 + i), null);
      }
    }
  });

  it('does not clear an already throttled IP when adding over 2,000 keys', () => {
    const limiter = createSpeedRateLimiter({
      maxEntries: DEFAULT_MAX_ENTRIES,
      globalMaxPerWindow: 10_000,
    });
    const now = 1_700_000_000_000;
    const throttledIp = '198.51.100.1';

    // Exhaust the throttle for throttledIp first (making it the oldest key)
    for (let i = 0; i < DEFAULT_PER_IP; i += 1) {
      const release = limiter.acquire(throttledIp, now);
      assert.ok(release);
      release();
    }
    assert.equal(limiter.acquire(throttledIp, now), null);

    // Add 2,050 distinct client IPs in the same window
    let allowedNewIps = 0;
    for (let i = 0; i < DEFAULT_MAX_ENTRIES + 50; i += 1) {
      const ip = `10.${Math.floor(i / 65536) % 256}.${Math.floor(i / 256) % 256}.${i % 256}`;
      const release = limiter.acquire(ip, now + 1);
      if (release) {
        allowedNewIps += 1;
        release();
      }
    }

    // Map stays strictly bounded at MAX_ENTRIES and fails closed for overflow
    assert.equal(limiter.size(), DEFAULT_MAX_ENTRIES);
    assert.equal(allowedNewIps, DEFAULT_MAX_ENTRIES - 1);

    // The already throttled IP must still be throttled
    assert.equal(limiter.acquire(throttledIp, now + 2), null);

    // After the window expires, expired entries are pruned and new requests succeed
    const afterWindow = now + DEFAULT_WINDOW_MS + 10;
    const releaseAfter = limiter.acquire('198.51.100.250', afterWindow);
    assert.ok(releaseAfter);
    releaseAfter();
    assert.equal(limiter.size(), 1);
  });

  it('enforces the global sliding-window cap across distributed IPs', () => {
    const limiter = createSpeedRateLimiter({
      globalMaxPerWindow: 3,
      maxInFlight: 10,
    });
    const now = 1_700_000_000_000;

    for (let i = 1; i <= 3; i += 1) {
      const release = limiter.acquire(`198.51.100.${i}`, now + i);
      assert.ok(release);
      release();
    }

    // 4th distinct IP within the same window is rejected by the global cap
    assert.equal(limiter.acquire('198.51.100.4', now + 4), null);

    // After the window passes, distributed traffic is allowed again
    const release = limiter.acquire(
      '198.51.100.4',
      now + DEFAULT_WINDOW_MS + 10,
    );
    assert.ok(release);
    release();
  });

  it('enforces the in-flight concurrency cap and releases idempotently', () => {
    const limiter = createSpeedRateLimiter({
      maxInFlight: 2,
      globalMaxPerWindow: 20,
    });
    const now = 1_700_000_000_000;

    const release1 = limiter.acquire('198.51.100.1', now);
    const release2 = limiter.acquire('198.51.100.2', now);
    assert.ok(release1);
    assert.ok(release2);
    assert.equal(limiter.inFlightCount(), 2);

    // 3rd concurrent request is rejected while 2 are in flight
    assert.equal(limiter.acquire('198.51.100.3', now), null);

    // Releasing once frees a slot; calling release again is a no-op
    release1();
    release1();
    assert.equal(limiter.inFlightCount(), 1);

    const release3 = limiter.acquire('198.51.100.3', now);
    assert.ok(release3);
    assert.equal(limiter.inFlightCount(), 2);

    release2();
    release3();
    assert.equal(limiter.inFlightCount(), 0);
  });
});
