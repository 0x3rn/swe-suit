import { z } from "zod";
import {
  buildSessionCookieHeader,
  isAllowedOrigin,
  jsonNoStore,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/auth/cookies";
import { getWorkerRuntime } from "@/lib/auth/server";
import { registerUser } from "@/lib/auth/service";

const signUpSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(10, "Password must be at least 10 characters.").max(128),
  confirmPassword: z.string().optional(),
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

  const parsed = signUpSchema.safeParse(body);
  if (!parsed.success) {
    return jsonNoStore({ error: parsed.error.issues[0]?.message || "Invalid input." }, 422);
  }
  if (parsed.data.confirmPassword !== undefined && parsed.data.confirmPassword !== parsed.data.password) {
    return jsonNoStore({ error: "Passwords do not match. Enter the same password in both fields." }, 422);
  }

  const result = await registerUser(db, {
    ...parsed.data,
    userAgent: request.headers.get("user-agent"),
    ipAddress: request.headers.get("cf-connecting-ip"),
  });

  if (!result.ok) {
    return jsonNoStore({ error: result.error }, result.status);
  }

  return jsonNoStore(
    { user: result.user },
    201,
    { "Set-Cookie": buildSessionCookieHeader(result.sessionToken, SESSION_MAX_AGE_SECONDS, isProd) }
  );
}
