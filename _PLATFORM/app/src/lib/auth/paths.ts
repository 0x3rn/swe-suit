import { sanitizeRedirectPath } from "./cookies";

const PUBLIC_EXACT_PATHS = new Set<string>(["/", "/sign-in", "/sign-up", "/api/health", "/favicon.ico", "/robots.txt"]);

const PUBLIC_PREFIXES = ["/_next/", "/assets/", "/api/auth/"];

const PROTECTED_APP_PREFIXES = ["/dashboard", "/curriculum", "/labs", "/playground", "/practice"];

const PROTECTED_ASSET_PREFIXES = ["/content/", "/data/"];

export function matchesPrefix(pathname: string, prefix: string): boolean {
  if (prefix.endsWith("/")) {
    return pathname.startsWith(prefix) || pathname === prefix.slice(0, -1);
  }
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isPublicPath(pathname: string): boolean {
  if (PUBLIC_EXACT_PATHS.has(pathname)) return true;
  return PUBLIC_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function isProtectedAppPath(pathname: string): boolean {
  if (isPublicPath(pathname)) return false;
  return PROTECTED_APP_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function isProtectedAssetPath(pathname: string): boolean {
  return PROTECTED_ASSET_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function buildSignInRedirectLocation(returnToPath: string): string {
  const safeNext = sanitizeRedirectPath(returnToPath, "/dashboard");
  return `/sign-in?next=${encodeURIComponent(safeNext)}`;
}
