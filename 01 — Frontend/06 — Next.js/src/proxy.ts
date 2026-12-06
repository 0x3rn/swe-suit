import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js 16 `proxy.ts` (replaces legacy `middleware.ts`).
 * Runs at the network boundary for lightweight header/redirect/rewrite logic.
 * Never rely on proxy.ts alone for authentication — enforce auth in your Data Access Layer.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("x-nextjs-hub-proxy", "active");
  response.headers.set("x-requested-path", request.nextUrl.pathname);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
