/**
 * EdgePulse — Foundations Capstone Runnable Lab (Zero Dependencies)
 *
 * Run with:
 *   node --test "04 — Runnable Capstone Lab/capstone.test.mjs"
 *
 * Proves 10 real production foundation engines across Modules 01–13 using only
 * Node.js built-ins: node:test, node:assert/strict, and node:crypto.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

// ============================================================================
// 1. SSRF IPv4 CIDR Blocker (Modules 02, 08, 11)
// Blocks: 127.0.0.0/8, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.0.0/16,
//         0.0.0.0/8, 100.64.0.0/10 (CGNAT)
// ============================================================================
function ipv4ToUint32(ip) {
  if (typeof ip !== 'string') {
    throw new TypeError('IP address must be a string');
  }
  const parts = ip.trim().split('.');
  if (parts.length !== 4) {
    throw new Error(`Invalid IPv4 address: ${ip}`);
  }
  let value = 0;
  for (const part of parts) {
    if (!/^\d+$/.test(part)) {
      throw new Error(`Invalid IPv4 octet "${part}" in ${ip}`);
    }
    const n = Number(part);
    if (n < 0 || n > 255) {
      throw new Error(`IPv4 octet out of range "${part}" in ${ip}`);
    }
    value = ((value << 8) | n) >>> 0;
  }
  return value;
}

function ipInCidr(ip, cidr) {
  const [network, prefixStr] = cidr.split('/');
  const prefix = Number(prefixStr);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    throw new Error(`Invalid CIDR prefix: ${cidr}`);
  }
  const ipNum = ipv4ToUint32(ip);
  const netNum = ipv4ToUint32(network);
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  return (ipNum & mask) === (netNum & mask);
}

const BLOCKED_IPV4_CIDRS = [
  '127.0.0.0/8',     // Loopback
  '10.0.0.0/8',      // RFC 1918 Private Class A
  '172.16.0.0/12',   // RFC 1918 Private Class B
  '192.168.0.0/16',  // RFC 1918 Private Class C
  '169.254.0.0/16',  // Link-local & Cloud IMDS (169.254.169.254)
  '0.0.0.0/8',       // "This network" / unspecified
  '100.64.0.0/10',   // RFC 6598 Carrier-Grade NAT
];

function isBlockedSsrfIpv4(ip) {
  for (const cidr of BLOCKED_IPV4_CIDRS) {
    if (ipInCidr(ip, cidr)) {
      return { blocked: true, matchedCidr: cidr };
    }
  }
  return { blocked: false, matchedCidr: null };
}

// ============================================================================
// 2. HMAC-SHA256 Webhook Signing + Constant-Time Verification + Replay Guard
// (Modules 05, 09, 11)
// ============================================================================
function signWebhookPayload({ secret, timestampSec, rawBody }) {
  if (!secret || typeof secret !== 'string') {
    throw new Error('Webhook secret is required');
  }
  const signedContent = `${timestampSec}.${rawBody}`;
  const signatureHex = crypto
    .createHmac('sha256', secret)
    .update(signedContent, 'utf8')
    .digest('hex');
  return `t=${timestampSec},v1=${signatureHex}`;
}

function verifyWebhookSignature({
  header,
  secret,
  rawBody,
  nowSec,
  toleranceSec = 300,
}) {
  if (typeof header !== 'string') {
    return { valid: false, reason: 'MISSING_HEADER' };
  }
  const parts = Object.fromEntries(
    header.split(',').map((kv) => {
      const idx = kv.indexOf('=');
      return idx === -1 ? [kv.trim(), ''] : [kv.slice(0, idx).trim(), kv.slice(idx + 1).trim()];
    })
  );
  const ts = Number(parts.t);
  const sig = parts.v1;
  if (!Number.isFinite(ts) || !sig || !/^[0-9a-f]{64}$/i.test(sig)) {
    return { valid: false, reason: 'MALFORMED_HEADER' };
  }
  if (Math.abs(nowSec - ts) > toleranceSec) {
    return { valid: false, reason: 'REPLAY_WINDOW_EXCEEDED' };
  }
  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(`${ts}.${rawBody}`, 'utf8')
    .digest('hex');

  const actualBuf = Buffer.from(sig, 'hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) {
    return { valid: false, reason: 'SIGNATURE_MISMATCH' };
  }
  const match = crypto.timingSafeEqual(actualBuf, expectedBuf);
  return match ? { valid: true, reason: 'OK' } : { valid: false, reason: 'SIGNATURE_MISMATCH' };
}

// ============================================================================
// 3. O(1) LRU Cache (Modules 07, 12)
// Uses JavaScript Map insertion order (backed by doubly-linked hash table)
// ============================================================================
class LRUCache {
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      throw new RangeError('LRU capacity must be a positive integer');
    }
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, value); // Promote to most recently used
    return value;
  }

  set(key, value) {
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size >= this.capacity) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
    this.map.set(key, value);
  }

  keysInOrder() {
    return Array.from(this.map.keys());
  }
}

// ============================================================================
// 4. Webhook Delivery Finite State Machine (Module 09)
// Explicit transition table: PENDING -> DELIVERING -> SUCCEEDED | RETRYING -> DEAD_LETTER
// ============================================================================
const DELIVERY_TRANSITIONS = Object.freeze({
  PENDING: ['DELIVERING'],
  DELIVERING: ['SUCCEEDED', 'RETRYING', 'DEAD_LETTER'],
  RETRYING: ['DELIVERING', 'DEAD_LETTER'],
  SUCCEEDED: [],
  DEAD_LETTER: [],
});

class WebhookDeliveryFSM {
  constructor(id) {
    this.id = id;
    this.state = 'PENDING';
    this.history = ['PENDING'];
  }

  transition(nextState) {
    const allowed = DELIVERY_TRANSITIONS[this.state];
    if (!allowed || !allowed.includes(nextState)) {
      throw new Error(
        `Illegal delivery transition for ${this.id}: ${this.state} -> ${nextState}`
      );
    }
    this.state = nextState;
    this.history.push(nextState);
    return this.state;
  }
}

// ============================================================================
// 5. Exponential Backoff with Bounded Cap & Deterministic Jitter (Modules 08, 12, 13)
// Full jitter: random in [0, min(capMs, baseMs * 2^(attempt - 1))]
// ============================================================================
function computeBackoffMs({
  attempt,
  baseMs = 500,
  capMs = 30000,
  rng = Math.random,
}) {
  if (!Number.isInteger(attempt) || attempt < 1) {
    throw new RangeError('attempt must be an integer >= 1');
  }
  const exponential = Math.min(capMs, baseMs * Math.pow(2, attempt - 1));
  const r = rng();
  if (r < 0 || r >= 1) {
    throw new RangeError('rng() must return a float in [0, 1)');
  }
  return Math.floor(r * exponential);
}

// ============================================================================
// 6. Min-Heap Priority Scheduler (Modules 07, 12)
// Orders monitor jobs by soonest nextRunMs in O(log n) push/pop
// ============================================================================
class MinHeapScheduler {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0] ?? null;
  }

  push(job) {
    this.heap.push(job);
    this.#siftUp(this.heap.length - 1);
  }

  pop() {
    if (this.heap.length === 0) return null;
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.#siftDown(0);
    }
    return top;
  }

  #siftUp(idx) {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.heap[parent].nextRunMs <= this.heap[idx].nextRunMs) break;
      [this.heap[parent], this.heap[idx]] = [this.heap[idx], this.heap[parent]];
      idx = parent;
    }
  }

  #siftDown(idx) {
    const n = this.heap.length;
    while (true) {
      let smallest = idx;
      const left = idx * 2 + 1;
      const right = idx * 2 + 2;
      if (left < n && this.heap[left].nextRunMs < this.heap[smallest].nextRunMs) {
        smallest = left;
      }
      if (right < n && this.heap[right].nextRunMs < this.heap[smallest].nextRunMs) {
        smallest = right;
      }
      if (smallest === idx) break;
      [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
      idx = smallest;
    }
  }
}

// ============================================================================
// 7. Kahn's Topological Sort for Check Dependency DAGs (Modules 07, 13)
// Returns deterministic execution order or detects cycles
// ============================================================================
function topoSortChecks(nodes, edges) {
  const inDegree = new Map();
  const adj = new Map();
  for (const node of nodes) {
    inDegree.set(node, 0);
    adj.set(node, []);
  }
  for (const [prereq, dependent] of edges) {
    if (!adj.has(prereq) || !inDegree.has(dependent)) {
      throw new Error(`Unknown node in edge [${prereq} -> ${dependent}]`);
    }
    adj.get(prereq).push(dependent);
    inDegree.set(dependent, inDegree.get(dependent) + 1);
  }

  const queue = [];
  for (const [node, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(node);
  }
  queue.sort();

  const order = [];
  while (queue.length > 0) {
    const current = queue.shift();
    order.push(current);
    const nextReady = [];
    for (const neighbor of adj.get(current)) {
      const nextDeg = inDegree.get(neighbor) - 1;
      inDegree.set(neighbor, nextDeg);
      if (nextDeg === 0) nextReady.push(neighbor);
    }
    nextReady.sort();
    queue.push(...nextReady);
  }

  if (order.length !== nodes.length) {
    return { hasCycle: true, order: [] };
  }
  return { hasCycle: false, order };
}

// ============================================================================
// 8. Token-Bucket Rate Limiter with Injected Clock (Modules 07, 08, 13)
// ============================================================================
class TokenBucketLimiter {
  constructor({ capacity, refillPerSec, nowMs }) {
    this.capacity = capacity;
    this.refillPerSec = refillPerSec;
    this.nowMs = nowMs;
    this.tokens = capacity;
    this.lastRefillMs = nowMs();
  }

  allow(cost = 1) {
    const currentMs = this.nowMs();
    const elapsedSec = Math.max(0, (currentMs - this.lastRefillMs) / 1000);
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSec * this.refillPerSec);
    this.lastRefillMs = currentMs;

    if (this.tokens >= cost) {
      this.tokens -= cost;
      return true;
    }
    return false;
  }
}

// ============================================================================
// 9. Capacity Planning & 99.9% SLO Error Budget Calculator (Modules 12, 13)
// ============================================================================
function calculateEdgePulseCapacity({
  monitors,
  intervalSec,
  peakMultiplier = 3,
  avgProbeDurationSec = 0.25,
  bytesPerResult = 512,
  sloTarget = 0.999,
  windowDays = 30,
}) {
  const avgQps = monitors / intervalSec;
  const peakQps = avgQps * peakMultiplier;
  // Little's Law: L = lambda * W
  const avgConcurrency = avgQps * avgProbeDurationSec;
  const peakConcurrency = peakQps * avgProbeDurationSec;
  const checksPerYear = avgQps * 86400 * 365;
  const storageBytesPerYear = checksPerYear * bytesPerResult;
  const storageGbPerYear = storageBytesPerYear / 1e9;
  const windowMinutes = windowDays * 24 * 60;
  const errorBudgetMinutes = windowMinutes * (1 - sloTarget);
  return {
    avgQps,
    peakQps,
    avgConcurrency,
    peakConcurrency,
    storageGbPerYear,
    errorBudgetMinutes,
  };
}

// ============================================================================
// 10. Structured JSON Log Scrubber (Modules 09, 11)
// Deeply redacts sensitive keys without mutating the caller's object
// ============================================================================
const SENSITIVE_KEY_PATTERN = /^(authorization|password|webhook_secret|api_key|token|cookie)$/i;

function scrubLogObject(input) {
  if (input === null || typeof input !== 'object') {
    return input;
  }
  if (Array.isArray(input)) {
    return input.map((item) => scrubLogObject(item));
  }
  const clean = {};
  for (const [key, value] of Object.entries(input)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      clean[key] = '[REDACTED]';
    } else {
      clean[key] = scrubLogObject(value);
    }
  }
  return clean;
}

// ============================================================================
// AUTOMATED TEST SUITE (10 PROOFS)
// ============================================================================

test('1. SSRF IPv4 CIDR blocker rejects private, loopback, and cloud IMDS IPs while allowing public IPs', () => {
  assert.equal(isBlockedSsrfIpv4('127.0.0.1').blocked, true);
  assert.equal(isBlockedSsrfIpv4('10.24.0.9').blocked, true);
  assert.equal(isBlockedSsrfIpv4('172.16.0.1').blocked, true);
  assert.equal(isBlockedSsrfIpv4('172.31.255.254').blocked, true);
  assert.equal(isBlockedSsrfIpv4('192.168.1.42').blocked, true);
  assert.equal(isBlockedSsrfIpv4('169.254.169.254').matchedCidr, '169.254.0.0/16');

  // Boundaries just outside 172.16.0.0/12 must be allowed
  assert.equal(isBlockedSsrfIpv4('172.15.255.255').blocked, false);
  assert.equal(isBlockedSsrfIpv4('172.32.0.1').blocked, false);
  assert.equal(isBlockedSsrfIpv4('93.184.216.34').blocked, false);
  assert.throws(() => isBlockedSsrfIpv4('999.1.1.1'));
});

test('2. HMAC-SHA256 webhook signing verifies valid payloads and rejects tampering & expired replays', () => {
  const secret = 'whsec_edgepulse_test_99182';
  const rawBody = JSON.stringify({ event: 'monitor.down', monitorId: 'mon_01J9X' });
  const header = signWebhookPayload({ secret, timestampSec: 1700000000, rawBody });

  const ok = verifyWebhookSignature({
    header,
    secret,
    rawBody,
    nowSec: 1700000120,
    toleranceSec: 300,
  });
  assert.deepEqual(ok, { valid: true, reason: 'OK' });

  const tampered = verifyWebhookSignature({
    header,
    secret,
    rawBody: rawBody.replace('monitor.down', 'monitor.up'),
    nowSec: 1700000120,
  });
  assert.deepEqual(tampered, { valid: false, reason: 'SIGNATURE_MISMATCH' });

  const replayed = verifyWebhookSignature({
    header,
    secret,
    rawBody,
    nowSec: 1700000500, // 500s > 300s tolerance
    toleranceSec: 300,
  });
  assert.deepEqual(replayed, { valid: false, reason: 'REPLAY_WINDOW_EXCEEDED' });
});

test('3. O(1) LRU Cache promotes accessed keys and evicts the least recently used entry', () => {
  const cache = new LRUCache(3);
  cache.set('api.a.com', '1.1.1.1');
  cache.set('api.b.com', '2.2.2.2');
  cache.set('api.c.com', '3.3.3.3');

  // Touch api.a.com so api.b.com becomes the oldest
  assert.equal(cache.get('api.a.com'), '1.1.1.1');
  cache.set('api.d.com', '4.4.4.4');

  assert.equal(cache.get('api.b.com'), undefined);
  assert.deepEqual(cache.keysInOrder(), ['api.c.com', 'api.a.com', 'api.d.com']);
});

test('4. Webhook Delivery FSM permits valid lifecycles and throws on illegal transitions', () => {
  const delivery = new WebhookDeliveryFSM('del_01');
  assert.equal(delivery.transition('DELIVERING'), 'DELIVERING');
  assert.equal(delivery.transition('RETRYING'), 'RETRYING');
  assert.equal(delivery.transition('DELIVERING'), 'DELIVERING');
  assert.equal(delivery.transition('SUCCEEDED'), 'SUCCEEDED');
  assert.deepEqual(delivery.history, [
    'PENDING',
    'DELIVERING',
    'RETRYING',
    'DELIVERING',
    'SUCCEEDED',
  ]);

  // Terminal state SUCCEEDED cannot transition anywhere
  assert.throws(() => delivery.transition('RETRYING'), /Illegal delivery transition/);

  const skipped = new WebhookDeliveryFSM('del_02');
  assert.throws(() => skipped.transition('SUCCEEDED'), /Illegal delivery transition/);
});

test('5. Exponential backoff respects bounded cap and deterministic full jitter', () => {
  const halfRng = () => 0.5;
  assert.equal(computeBackoffMs({ attempt: 1, baseMs: 1000, capMs: 10000, rng: halfRng }), 500);
  assert.equal(computeBackoffMs({ attempt: 2, baseMs: 1000, capMs: 10000, rng: halfRng }), 1000);
  assert.equal(computeBackoffMs({ attempt: 3, baseMs: 1000, capMs: 10000, rng: halfRng }), 2000);
  // Attempt 10 raw = 512,000ms -> capped at 10,000ms -> 0.5 * 10,000 = 5,000ms
  assert.equal(computeBackoffMs({ attempt: 10, baseMs: 1000, capMs: 10000, rng: halfRng }), 5000);
  assert.throws(() => computeBackoffMs({ attempt: 0 }));
});

test('6. Min-Heap scheduler always pops the soonest nextRunMs job first', () => {
  const scheduler = new MinHeapScheduler();
  scheduler.push({ id: 'mon_c', nextRunMs: 3000 });
  scheduler.push({ id: 'mon_a', nextRunMs: 1000 });
  scheduler.push({ id: 'mon_d', nextRunMs: 4500 });
  scheduler.push({ id: 'mon_b', nextRunMs: 1500 });

  assert.equal(scheduler.peek().id, 'mon_a');
  const poppedOrder = [];
  while (scheduler.size() > 0) {
    poppedOrder.push(scheduler.pop().id);
  }
  assert.deepEqual(poppedOrder, ['mon_a', 'mon_b', 'mon_c', 'mon_d']);
});

test("7. Kahn's Topological Sort orders dependent health checks and detects cycles", () => {
  const validDag = topoSortChecks(
    ['dns', 'tls', 'auth-token', 'checkout-api'],
    [
      ['dns', 'tls'],
      ['tls', 'auth-token'],
      ['auth-token', 'checkout-api'],
    ]
  );
  assert.equal(validDag.hasCycle, false);
  assert.deepEqual(validDag.order, ['dns', 'tls', 'auth-token', 'checkout-api']);

  const cyclic = topoSortChecks(
    ['a', 'b', 'c'],
    [
      ['a', 'b'],
      ['b', 'c'],
      ['c', 'a'],
    ]
  );
  assert.equal(cyclic.hasCycle, true);
  assert.deepEqual(cyclic.order, []);
});

test('8. Token-Bucket rate limiter allows bursts, blocks excess, and refills via injected clock', () => {
  let fakeNow = 10000;
  const limiter = new TokenBucketLimiter({
    capacity: 3,
    refillPerSec: 1,
    nowMs: () => fakeNow,
  });

  // Burst of 3 succeeds immediately
  assert.equal(limiter.allow(), true);
  assert.equal(limiter.allow(), true);
  assert.equal(limiter.allow(), true);
  // 4th at the same millisecond is blocked
  assert.equal(limiter.allow(), false);

  // Advance clock by 2.0 seconds -> 2 tokens refilled
  fakeNow += 2000;
  assert.equal(limiter.allow(), true);
  assert.equal(limiter.allow(), true);
  assert.equal(limiter.allow(), false);
});

test('9. Capacity math computes EdgePulse 50,000-monitor QPS, Little\'s Law concurrency, storage, and 99.9% SLO error budget', () => {
  const stats = calculateEdgePulseCapacity({
    monitors: 50000,
    intervalSec: 60,
    peakMultiplier: 3,
    avgProbeDurationSec: 0.25,
    bytesPerResult: 512,
    sloTarget: 0.999,
    windowDays: 30,
  });

  // 50,000 / 60 = 833.333... QPS
  assert.ok(Math.abs(stats.avgQps - 833.3333) < 0.01);
  // Peak 3x = 2,500 QPS
  assert.equal(Math.round(stats.peakQps), 2500);
  // Peak concurrency via Little's Law = 2,500 * 0.25 = 625 active probes
  assert.equal(Math.round(stats.peakConcurrency), 625);
  // Yearly storage ~ 13,455 GB (13.45 TB) for raw 512B results
  assert.ok(stats.storageGbPerYear > 13000 && stats.storageGbPerYear < 14000);
  // 30-day 99.9% error budget = 43,200 * 0.001 = 43.2 minutes
  assert.ok(Math.abs(stats.errorBudgetMinutes - 43.2) < 0.001);
});

test('10. Structured JSON log scrubber redacts secrets deeply without mutating input', () => {
  const original = {
    level: 'info',
    correlationId: 'req_991a',
    headers: {
      Authorization: 'Bearer super-secret-jwt',
      'x-edgepulse-region': 'us-east-1',
    },
    webhook: {
      url: 'https://hooks.example.com/alerts',
      webhook_secret: 'whsec_live_12345',
      api_key: 'ep_live_98765',
    },
    user: {
      password: 'CorrectHorseBatteryStaple',
      email: 'ops@example.com',
    },
  };

  const scrubbed = scrubLogObject(original);

  assert.equal(scrubbed.headers.Authorization, '[REDACTED]');
  assert.equal(scrubbed.headers['x-edgepulse-region'], 'us-east-1');
  assert.equal(scrubbed.webhook.webhook_secret, '[REDACTED]');
  assert.equal(scrubbed.webhook.api_key, '[REDACTED]');
  assert.equal(scrubbed.user.password, '[REDACTED]');
  assert.equal(scrubbed.user.email, 'ops@example.com');
  // Original object must remain untouched
  assert.equal(original.webhook.webhook_secret, 'whsec_live_12345');
});
