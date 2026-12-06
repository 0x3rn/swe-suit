export const PROD_SESSION_COOKIE = "__Host-sesuite_session";
export const DEV_SESSION_COOKIE = "sesuite_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export function getSessionCookieName(isProd: boolean): string {
  return isProd ? PROD_SESSION_COOKIE : DEV_SESSION_COOKIE;
}

export function buildSessionCookieHeader(
  token: string,
  maxAgeSeconds: number,
  isProd: boolean
): string {
  const name = getSessionCookieName(isProd);
  const parts = [
    `${name}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.max(0, Math.floor(maxAgeSeconds))}`,
  ];
  if (isProd) parts.push("Secure");
  return parts.join("; ");
}

export function buildClearSessionCookieHeader(isProd: boolean): string {
  return buildSessionCookieHeader("", 0, isProd);
}

export function parseCookieHeader(header: string | null): Map<string, string> {
  const map = new Map<string, string>();
  if (!header) return map;
  for (const pair of header.split(";")) {
    const eq = pair.indexOf("=");
    if (eq <= 0) continue;
    const key = pair.slice(0, eq).trim();
    const raw = pair.slice(eq + 1).trim();
    if (!key) continue;
    try {
      map.set(key, decodeURIComponent(raw));
    } catch {
      map.set(key, raw);
    }
  }
  return map;
}

export function readSessionTokenFromRequest(request: Request, isProd: boolean): string | undefined {
  const cookies = parseCookieHeader(request.headers.get("cookie"));
  if (isProd) return cookies.get(PROD_SESSION_COOKIE) || undefined;
  return cookies.get(DEV_SESSION_COOKIE) || cookies.get(PROD_SESSION_COOKIE) || undefined;
}

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin")?.trim();
  if (!origin) return true;
  try {
    return new URL(request.url).origin === origin;
  } catch {
    return false;
  }
}

export function sanitizeRedirectPath(input: string | null | undefined, fallback = "/dashboard"): string {
  if (!input) return fallback;
  const trimmed = input.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback;
  }
  return trimmed;
}

export function jsonNoStore(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      Pragma: "no-cache",
      ...extraHeaders,
    },
  });
}
