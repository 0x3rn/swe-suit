import { jsonNoStore } from "@/lib/auth/cookies";
import { getCurrentUser } from "@/lib/auth/server";

export async function GET() {
  const user = await getCurrentUser();
  return jsonNoStore({ user });
}
