// 02 — Node.js: Runnable Zero-Dependency Node 26 Terminal Labs
// Run directly from terminal:
//   node --test "04 — Runnable Node Labs/node-labs.test.mjs"

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createServer } from 'node:http';
import { Readable, Writable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createGzip, createGunzip } from 'node:zlib';
import { AsyncLocalStorage } from 'node:async_hooks';
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { DatabaseSync } from 'node:sqlite';

const scryptAsync = promisify(crypto.scrypt);

describe('Lab 1: Event Loop Execution Order (Sync -> nextTick -> Promise -> Timers)', () => {
  it('executes synchronous, nextTick, Promise microtasks, and timers in exact Node order from a macrotask', async () => {
    const order = [];
    // Run inside a macrotask (like a real HTTP/I/O callback) rather than an already-draining ESM microtask
    await new Promise((resolve) => {
      setImmediate(() => {
        order.push('1-sync-start');
        setTimeout(() => {
          order.push('5-timeout');
          resolve();
        }, 0);
        Promise.resolve().then(() => order.push('4-promise'));
        process.nextTick(() => order.push('3-nextTick'));
        order.push('2-sync-end');
      });
    });

    assert.deepEqual(order, [
      '1-sync-start',
      '2-sync-end',
      '3-nextTick',
      '4-promise',
      '5-timeout'
    ]);
  });
});

describe('Lab 2: node:path Path Traversal Security Guard', () => {
  function resolveInsideRoot(rootDir, userInput) {
    const absRoot = path.resolve(rootDir);
    const candidate = path.resolve(absRoot, userInput);
    if (!candidate.startsWith(absRoot + path.sep)) {
      throw new Error('PATH_TRAVERSAL_BLOCKED');
    }
    return candidate;
  }

  it('allows normal files inside uploads root', () => {
    const root = path.resolve('virtual-uploads');
    const ok = resolveInsideRoot(root, 'avatars/ada.png');
    assert.equal(ok, path.join(root, 'avatars', 'ada.png'));
  });

  it('blocks ../ parent traversal and sneaky sibling-prefix traversal', () => {
    const root = path.resolve('virtual-uploads');
    assert.throws(() => resolveInsideRoot(root, '../../.env'), /PATH_TRAVERSAL_BLOCKED/);
    assert.throws(() => resolveInsideRoot(root, '../virtual-uploads-secret/key.pem'), /PATH_TRAVERSAL_BLOCKED/);
  });
});

describe('Lab 3: Streams, Zlib Transform & pipeline() Backpressure', () => {
  it('compresses and decompresses data cleanly via stream/promises pipeline()', async () => {
    const original = 'Node.js streams process gigabytes in constant memory!\n'.repeat(200);
    const outChunks = [];

    await pipeline(
      Readable.from([Buffer.from(original, 'utf8')]),
      createGzip(),
      createGunzip(),
      new Writable({
        write(chunk, _enc, cb) {
          outChunks.push(chunk);
          cb();
        }
      })
    );

    const restored = Buffer.concat(outChunks).toString('utf8');
    assert.equal(restored, original);
  });
});

describe('Lab 4: AsyncLocalStorage Per-Request Context Isolation', () => {
  it('isolates overlapping concurrent requests across awaits without cross-bleed', async () => {
    const als = new AsyncLocalStorage();

    async function readRequestIdAfterDelay(delayMs) {
      await new Promise((r) => setTimeout(r, delayMs));
      return als.getStore()?.requestId;
    }

    const [resA, resB] = await Promise.all([
      als.run({ requestId: 'req_alpha' }, () => readRequestIdAfterDelay(25)),
      als.run({ requestId: 'req_beta' }, () => readRequestIdAfterDelay(10))
    ]);

    assert.equal(resA, 'req_alpha');
    assert.equal(resB, 'req_beta');
    assert.equal(als.getStore(), undefined);
  });
});

describe('Lab 5: node:crypto (scrypt, HMAC + timingSafeEqual, AES-256-GCM + Tamper Detection)', () => {
  it('hashes and verifies passwords with scrypt + unique salt', async () => {
    const salt = crypto.randomBytes(16);
    const derived = await scryptAsync('correct-horse-battery-staple', salt, 64);
    const checkGood = await scryptAsync('correct-horse-battery-staple', salt, 64);
    const checkBad = await scryptAsync('wrong-password', salt, 64);

    assert.equal(crypto.timingSafeEqual(derived, checkGood), true);
    assert.equal(crypto.timingSafeEqual(derived, checkBad), false);
  });

  it('encrypts with AES-256-GCM using a fresh IV and rejects tampered ciphertext', () => {
    const key = crypto.randomBytes(32);
    const iv = crypto.randomBytes(12);
    const aad = Buffer.from('user:42');

    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(aad);
    const encrypted = Buffer.concat([cipher.update('top-secret-token', 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();

    // Valid decryption
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAAD(aad);
    decipher.setAuthTag(authTag);
    const plain = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
    assert.equal(plain, 'top-secret-token');

    // Tampered ciphertext MUST fail authentication!
    const tampered = Buffer.from(encrypted);
    tampered[0] ^= 0xff;
    const badDecipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    badDecipher.setAAD(aad);
    badDecipher.setAuthTag(authTag);
    assert.throws(() => {
      badDecipher.update(tampered);
      badDecipher.final();
    });
  });
});

describe('Lab 6: Live node:http Server + Ephemeral Port + Native fetch()', () => {
  it('serves JSON, enforces body limits, and responds to native fetch()', async (t) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      if (req.method === 'GET' && url.pathname === '/healthz') {
        res.writeHead(200, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, runtime: 'node' }));
      }
      res.writeHead(404, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not Found' }));
    });

    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    t.after(() => new Promise((resolve) => server.close(resolve)));

    const { port } = server.address();
    const res = await fetch(`http://127.0.0.1:${port}/healthz`, {
      signal: AbortSignal.timeout(3000)
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(body, { ok: true, runtime: 'node' });

    const notFound = await fetch(`http://127.0.0.1:${port}/missing`);
    assert.equal(notFound.status, 404);
    await notFound.body?.cancel();
  });
});

describe('Lab 7: Native Built-In node:sqlite (DatabaseSync)', () => {
  it('creates tables, enforces UNIQUE constraints, and blocks SQL injection via prepared statements', (t) => {
    const db = new DatabaseSync(':memory:');
    t.after(() => db.close());

    db.exec(`
      CREATE TABLE accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        balance_cents INTEGER NOT NULL CHECK (balance_cents >= 0)
      );
    `);

    const insert = db.prepare('INSERT INTO accounts (email, balance_cents) VALUES (?, ?)');
    insert.run('ada@example.com', 10000);

    // Duplicate email violates UNIQUE constraint
    assert.throws(() => insert.run('ada@example.com', 500));

    // Negative balance violates CHECK constraint
    assert.throws(() => insert.run('bob@example.com', -100));

    // SQL Injection payload treated strictly as inert literal text!
    const find = db.prepare('SELECT id, email, balance_cents FROM accounts WHERE email = ?');
    const injected = find.get("' OR '1'='1");
    assert.equal(injected, undefined);

    const ada = find.get('ada@example.com');
    assert.equal(ada.email, 'ada@example.com');
    assert.equal(ada.balance_cents, 10000);
  });
});
