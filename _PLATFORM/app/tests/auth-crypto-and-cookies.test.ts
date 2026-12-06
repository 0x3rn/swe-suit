import { describe, expect, it } from "vitest";
import {
  buildClearSessionCookieHeader,
  buildSessionCookieHeader,
  isAllowedOrigin,
  parseCookieHeader,
  sanitizeRedirectPath,
} from "@/lib/auth/cookies";
import {
  buildSignInRedirectLocation,
  isProtectedAppPath,
  isProtectedAssetPath,
  isPublicPath,
} from "@/lib/auth/paths";
import {
  generateSessionToken,
  hashPassword,
  sha256Hex,
  timingSafeEqualString,
  validatePasswordStrength,
  verifyPassword,
} from "@/lib/auth/crypto";

describe("Web Crypto PBKDF2 Auth & Security Primitives", () => {
  it("hashes and verifies passwords cleanly and rejects tampered hashes", async () => {
    const hash = await hashPassword("correct-horse-battery-staple");
    expect(hash.startsWith("pbkdf2_sha256$100000$")).toBe(true);
    expect(await verifyPassword("correct-horse-battery-staple", hash)).toBe(true);
    expect(await verifyPassword("wrong-password-1234", hash)).toBe(false);
    expect(await verifyPassword("correct-horse-battery-staple", `${hash.slice(0, -2)}ff`)).toBe(false);
  });

  it("enforces password strength rules and blocks email substrings", () => {
    expect(validatePasswordStrength("short").valid).toBe(false);
    expect(validatePasswordStrength("password1234").valid).toBe(false);
    expect(validatePasswordStrength("aaaaaaaaaaaa").valid).toBe(false);
    expect(validatePasswordStrength("myadaemail999", "adaemail@example.com").valid).toBe(false);
    expect(validatePasswordStrength("editorial-oxford-slate-99", "ada@example.com").valid).toBe(true);
  });

  it("generates unique 64-hex CSPRNG session tokens and deterministic SHA-256 digests", async () => {
    const t1 = generateSessionToken();
    const t2 = generateSessionToken();
    expect(t1).toMatch(/^[0-9a-f]{64}$/);
    expect(t1).not.toBe(t2);
    expect(await sha256Hex(t1)).toBe(await sha256Hex(t1));
    expect(timingSafeEqualString("abc123", "abc123")).toBe(true);
    expect(timingSafeEqualString("abc123", "abc124")).toBe(false);
  });

  it("builds secure HttpOnly cookies and guards against open redirects & cross-origin POSTs", () => {
    const prodCookie = buildSessionCookieHeader("tok123", 3600, true);
    expect(prodCookie).toContain("__Host-sesuite_session=tok123");
    expect(prodCookie).toContain("HttpOnly");
    expect(prodCookie).toContain("SameSite=Lax");
    expect(prodCookie).toContain("Secure");

    const cleared = buildClearSessionCookieHeader(false);
    expect(cleared).toContain("Max-Age=0");

    const parsed = parseCookieHeader("foo=bar; sesuite_session=abc%20123");
    expect(parsed.get("sesuite_session")).toBe("abc 123");

    expect(sanitizeRedirectPath("/labs/sql-ledger-queries")).toBe("/labs/sql-ledger-queries");
    expect(sanitizeRedirectPath("//evil.com/phish")).toBe("/dashboard");
    expect(sanitizeRedirectPath("https://evil.com")).toBe("/dashboard");

    const sameOriginReq = new Request("http://127.0.0.1:5179/api/auth/sign-in", {
      method: "POST",
      headers: { origin: "http://127.0.0.1:5179" },
    });
    const crossOriginReq = new Request("http://127.0.0.1:5179/api/auth/sign-in", {
      method: "POST",
      headers: { origin: "https://attacker.example" },
    });
    expect(isAllowedOrigin(sameOriginReq)).toBe(true);
    expect(isAllowedOrigin(crossOriginReq)).toBe(false);
  });

  it("classifies public vs protected app and static asset routes and builds safe sign-in redirects", () => {
    expect(isPublicPath("/")).toBe(true);
    expect(isPublicPath("/sign-in")).toBe(true);
    expect(isPublicPath("/sign-up")).toBe(true);
    expect(isPublicPath("/api/auth/sign-in")).toBe(true);
    expect(isPublicPath("/api/health")).toBe(true);
    expect(isPublicPath("/_next/static/chunk.js")).toBe(true);

    expect(isPublicPath("/curriculum")).toBe(false);
    expect(isProtectedAppPath("/dashboard")).toBe(true);
    expect(isProtectedAppPath("/curriculum")).toBe(true);
    expect(isProtectedAppPath("/curriculum/03-databases-and-data/03-postgresql")).toBe(true);
    expect(isProtectedAppPath("/labs/sql-ledger-queries")).toBe(true);
    expect(isProtectedAppPath("/playground")).toBe(true);
    expect(isProtectedAppPath("/practice")).toBe(true);
    expect(isProtectedAppPath("/")).toBe(false);

    expect(isProtectedAssetPath("/content/00-foundations/lesson1.html")).toBe(true);
    expect(isProtectedAssetPath("/data/interview-bank.json")).toBe(true);
    expect(isProtectedAssetPath("/_next/static/styles.css")).toBe(false);

    expect(buildSignInRedirectLocation("/curriculum/01-frontend/03-javascript?lesson=1")).toBe(
      "/sign-in?next=%2Fcurriculum%2F01-frontend%2F03-javascript%3Flesson%3D1"
    );
    expect(buildSignInRedirectLocation("//evil.example/hijack")).toBe("/sign-in?next=%2Fdashboard");
  });
});
