import { z } from "zod";
import {
  buildSessionCookieHeader,
  isAllowedOrigin,
  jsonNoStore,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/auth/cookies";
import { getWorkerRuntime } from "@/lib/auth/server";
import { authenticateUser } from "@/lib/auth/service";

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required.").max(128),
});

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return jsonNoStore({ error: "Cross-origin request rejected." }, 403);
  }
  const { db, isProd } = getWorkerRuntime();
  if (!db) {
    return jsonNoStore({ error: "Account service is temporarily unavailable." }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ error: "Malformed JSON request body." }, 400);
  }

  const parsed = signInSchema.safeParse(body);
  if (!parsed.success) {
    return jsonNoStore({ error: parsed.error.issues[0]?.message || "Invalid credentials." }, 422);
  }

  const result = await authenticateUser(db, {
    ...parsed.data,
    userAgent: request.headers.get("user-agent"),
    ipAddress: request.headers.get("cf-connecting-ip"),
  });

  if (!result.ok) {
    return jsonNoStore({ error: result.error }, result.status);
  }

  return jsonNoStore(
    { user: result.user },
    200,
    { "Set-Cookie": buildSessionCookieHeader(result.sessionToken, SESSION_MAX_AGE_SECONDS, isProd) }
  );
}
