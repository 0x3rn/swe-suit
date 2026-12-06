import { eq } from "drizzle-orm";
import type { AppDb } from "@/db/client";
import { sessions, users } from "@/db/schema";
import { SESSION_MAX_AGE_SECONDS } from "./cookies";
import {
  generateSessionToken,
  hashPassword,
  runDummyPasswordCheck,
  sha256Hex,
  validatePasswordStrength,
  verifyPassword,
} from "./crypto";

export interface PublicUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export type AuthServiceResult =
  | { ok: true; user: PublicUser; sessionToken: string }
  | { ok: false; status: number; error: string };

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

async function createSessionForUser(
  db: AppDb,
  userId: string,
  meta: { userAgent?: string | null; ipAddress?: string | null }
): Promise<string> {
  const rawToken = generateSessionToken();
  const tokenHash = await sha256Hex(rawToken);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_MAX_AGE_SECONDS * 1000).toISOString();

  await db.insert(sessions).values({
    id: crypto.randomUUID(),
    userId,
    tokenHash,
    userAgent: meta.userAgent?.slice(0, 250) ?? null,
    ipAddress: meta.ipAddress?.slice(0, 64) ?? null,
    expiresAt,
    createdAt: now.toISOString(),
  });

  return rawToken;
}

export async function registerUser(
  db: AppDb,
  input: { name: string; email: string; password: string; userAgent?: string | null; ipAddress?: string | null }
): Promise<AuthServiceResult> {
  const email = normalizeEmail(input.email);
  const name = input.name.trim();
  if (name.length < 2 || name.length > 80) {
    return { ok: false, status: 422, error: "Name must be between 2 and 80 characters." };
  }
  const strength = validatePasswordStrength(input.password, email);
  if (!strength.valid) {
    return { ok: false, status: 422, error: strength.reason || "Password is too weak." };
  }

  const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (existing.length > 0) {
    return { ok: false, status: 409, error: "An account with that email already exists. Try signing in." };
  }

  const nowIso = new Date().toISOString();
  const userId = crypto.randomUUID();
  const passwordHash = await hashPassword(input.password);

  await db.insert(users).values({
    id: userId,
    email,
    name,
    passwordHash,
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  const sessionToken = await createSessionForUser(db, userId, {
    userAgent: input.userAgent,
    ipAddress: input.ipAddress,
  });

  return {
    ok: true,
    user: { id: userId, email, name, createdAt: nowIso },
    sessionToken,
  };
}

export async function authenticateUser(
  db: AppDb,
  input: { email: string; password: string; userAgent?: string | null; ipAddress?: string | null }
): Promise<AuthServiceResult> {
  const email = normalizeEmail(input.email);
  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const user = rows[0];

  if (!user) {
    await runDummyPasswordCheck(input.password);
    return { ok: false, status: 401, error: "Invalid email or password." };
  }

  const valid = await verifyPassword(input.password, user.passwordHash);
  if (!valid) {
    return { ok: false, status: 401, error: "Invalid email or password." };
  }

  const sessionToken = await createSessionForUser(db, user.id, {
    userAgent: input.userAgent,
    ipAddress: input.ipAddress,
  });

  return {
    ok: true,
    user: { id: user.id, email: user.email, name: user.name, createdAt: user.createdAt },
    sessionToken,
  };
}

export async function getSessionFromToken(
  db: AppDb,
  rawToken: string
): Promise<{ sessionId: string; user: PublicUser } | null> {
  const tokenHash = await sha256Hex(rawToken);
  const rows = await db
    .select({
      sessionId: sessions.id,
      expiresAt: sessions.expiresAt,
      userId: users.id,
      email: users.email,
      name: users.name,
      createdAt: users.createdAt,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.tokenHash, tokenHash))
    .limit(1);

  const row = rows[0];
  if (!row) return null;

  if (Date.parse(row.expiresAt) <= Date.now()) {
    await db.delete(sessions).where(eq(sessions.id, row.sessionId));
    return null;
  }

  return {
    sessionId: row.sessionId,
    user: { id: row.userId, email: row.email, name: row.name, createdAt: row.createdAt },
  };
}

export async function revokeSessionByToken(db: AppDb, rawToken: string): Promise<void> {
  const tokenHash = await sha256Hex(rawToken);
  await db.delete(sessions).where(eq(sessions.tokenHash, tokenHash));
}
