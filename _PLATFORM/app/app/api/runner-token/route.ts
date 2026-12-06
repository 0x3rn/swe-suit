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
    return jsonNoStore({ configured: false, detail: "Sign in to launch remote container sandboxes." }, 401);
  }

  const runnerWsUrl = bindings.RUNNER_WS_URL?.trim() || "";
  const configuredToken = bindings.RUNNER_TOKEN?.trim() || "";
  if (!configuredToken || !runnerWsUrl) {
    return jsonNoStore(
      {
        configured: false,
        detail:
          "Remote container terminals are not enabled on this server. In-browser code labs and playgrounds remain ready to use.",
      },
      503
    );
  }

  return jsonNoStore({ configured: true, runnerWsUrl, token: configuredToken }, 200);
}
