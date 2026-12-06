import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { sanitizeRedirectPath } from "@/lib/auth/cookies";
import { getCurrentUser } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Create Account",
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = sanitizeRedirectPath(next, "/dashboard");
  const user = await getCurrentUser();
  if (user) {
    redirect(nextPath);
  }
  return <AuthForm mode="sign-up" nextPath={nextPath} />;
}
