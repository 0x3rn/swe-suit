import { NextResponse } from "next/server";
import { getSuiteStats } from "@/lib/content";

export function GET() {
  return NextResponse.json({
    status: "ok",
    runtime: "cloudflare-workers-vinext",
    stats: getSuiteStats(),
    timestamp: new Date().toISOString(),
  });
}
