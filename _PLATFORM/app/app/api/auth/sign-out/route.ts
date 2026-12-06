import {
  buildClearSessionCookieHeader,
  isAllowedOrigin,
  jsonNoStore,
  readSessionTokenFromRequest,
} from "@/lib/auth/cookies";
import { getWorkerRuntime } from "@/lib/auth/server";
import { revokeSessionByToken } from "@/lib/auth/service";

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return jsonNoStore({ error: "Cross-origin request rejected." }, 403);
  }
  const { db, isProd } = getWorkerRuntime();
  const token = readSessionTokenFromRequest(request, isProd);
  if (db && token) {
    await revokeSessionByToken(db, token).catch(() => {});
  }
  return jsonNoStore(
    { ok: true },
    200,
    { "Set-Cookie": buildClearSessionCookieHeader(isProd) }
  );
}
