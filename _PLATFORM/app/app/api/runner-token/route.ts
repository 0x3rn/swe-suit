import { env } from "cloudflare:workers";
import { jsonNoStore } from "@/lib/auth/cookies";
import { getCurrentUser } from "@/lib/auth/server";

interface RunnerBindings {
  RUNNER_WS_URL?: string;
  RUNNER_TOKEN?: string;
}

export async function GET() {
  const bindings = env as unknown as RunnerBindings;
  const user = await getCurrentUser();
  if (!user) {
    return jsonNoStore({ configured: false, detail: "Sign in to start a terminal lab." }, 401);
  }

  const runnerWsUrl = bindings.RUNNER_WS_URL?.trim() || "";
  const configuredToken = bindings.RUNNER_TOKEN?.trim() || "";
  if (!configuredToken || !runnerWsUrl) {
    return jsonNoStore(
      {
        configured: false,
        detail:
          "Terminal Labs are not available on this server. Browser Labs and the playground still work.",
      },
      503
    );
  }

  return jsonNoStore({ configured: true, runnerWsUrl, token: configuredToken }, 200);
}
