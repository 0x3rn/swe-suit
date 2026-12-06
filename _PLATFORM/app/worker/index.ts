import handler from "vinext/server/app-router-entry";
import { createDb } from "../src/db/client";
import { jsonNoStore, readSessionTokenFromRequest } from "../src/lib/auth/cookies";
import { buildSignInRedirectLocation, isProtectedAssetPath } from "../src/lib/auth/paths";
import { getSessionFromToken } from "../src/lib/auth/service";

export interface SuiteEnv {
  APP_NAME?: string;
  APP_ENV?: string;
  RUNNER_WS_URL?: string;
  RUNNER_TOKEN?: string;
  DB?: D1Database;
  ASSETS?: Fetcher;
}

function withSecurityHeaders(
  request: Request,
  response: Response,
  isProd: boolean,
  forceNoStore = false
): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  if (forceNoStore) {
    headers.set("Cache-Control", "private, no-store");
  }
  const pathname = new URL(request.url).pathname;
  if (pathname.startsWith("/labs/webcontainer-") || pathname === "/playground" || pathname.startsWith("/playground/")) {
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
    headers.set("Cross-Origin-Embedder-Policy", "credentialless");
  }
  if (isProd) {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function stripSpoofedMiddlewareHeaders(request: Request): Request {
  if (!request.headers.has("x-middleware-subrequest")) {
    return request;
  }
  const headers = new Headers(request.headers);
  headers.delete("x-middleware-subrequest");
  return new Request(request, { headers });
}

async function authorizeRequest(request: Request, env: SuiteEnv, isProd: boolean): Promise<boolean> {
  if (!env?.DB) return false;
  const rawToken = readSessionTokenFromRequest(request, isProd);
  if (!rawToken) return false;
  try {
    const session = await getSessionFromToken(createDb(env.DB), rawToken);
    return Boolean(session?.user);
  } catch {
    return false;
  }
}

export default {
  async fetch(incomingRequest: Request, env: SuiteEnv): Promise<Response> {
    const isProd = (env?.APP_ENV?.trim() || "dev") === "prod";
    const request = stripSpoofedMiddlewareHeaders(incomingRequest);
    const url = new URL(request.url);

    if (isProd && url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    if (isProtectedAssetPath(url.pathname)) {
      const authorized = await authorizeRequest(request, env, isProd);
      if (!authorized) {
        const fetchDest = request.headers.get("sec-fetch-dest");
        if (request.method === "GET" && fetchDest === "document") {
          const redirectUrl = new URL(buildSignInRedirectLocation(url.pathname + url.search), url.origin);
          return withSecurityHeaders(
            request,
            new Response(null, {
              status: 302,
              headers: { Location: redirectUrl.toString() },
            }),
            isProd,
            true
          );
        }
        return withSecurityHeaders(
          request,
          jsonNoStore({ error: "Authentication required to access learning materials." }, 401),
          isProd,
          true
        );
      }

      if (env?.ASSETS) {
        const assetResponse = await env.ASSETS.fetch(request);
        return withSecurityHeaders(request, assetResponse, isProd, true);
      }
    }

    const response = await handler.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    return withSecurityHeaders(request, response, isProd, contentType.includes("text/html"));
  },
};
