import { env } from "cloudflare:workers";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createDb, type AppDb } from "@/db/client";
import { DEV_SESSION_COOKIE, PROD_SESSION_COOKIE } from "./cookies";
import { buildSignInRedirectLocation } from "./paths";
import { getSessionFromToken, type PublicUser } from "./service";

interface WorkerBindings {
  DB?: D1Database;
  APP_ENV?: string;
}

export function getWorkerRuntime(): { db: AppDb | null; isProd: boolean } {
  const bindings = env as unknown as WorkerBindings;
  const isProd = (bindings.APP_ENV?.trim() || "dev") === "prod";
  const db = bindings.DB ? createDb(bindings.DB) : null;
  return { db, isProd };
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const { db, isProd } = getWorkerRuntime();
  if (!db) return null;
  const cookieStore = await cookies();
  const rawToken = isProd
    ? cookieStore.get(PROD_SESSION_COOKIE)?.value
    : (cookieStore.get(DEV_SESSION_COOKIE)?.value ?? cookieStore.get(PROD_SESSION_COOKIE)?.value);
  if (!rawToken) return null;
  try {
    const session = await getSessionFromToken(db, rawToken);
    return session?.user ?? null;
  } catch {
    return null;
  }
}

export async function requireAuthenticatedUser(returnToPath = "/dashboard"): Promise<PublicUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(buildSignInRedirectLocation(returnToPath));
  }
  return user;
}
