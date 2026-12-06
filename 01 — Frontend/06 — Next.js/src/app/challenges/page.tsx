import type { Metadata } from "next";
import { ChallengesClient } from "@/components/ChallengesClient";

export const metadata: Metadata = {
  title: "Interactive Challenges & Bug-Hunt",
  description: "20-question Next.js Mastery Quiz and 10-level Production Bug-Hunt Arena.",
};

export default function ChallengesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Next.js Challenges &amp; Bug-Hunt</h1>
        <p className="mt-2 text-zinc-400">
          Test your Next.js 16 App Router mastery interactively — or open{" "}
          <code>challenges/interactive-nextjs-challenges.html</code> directly in any browser without
          starting the dev server.
        </p>
      </div>
      <ChallengesClient />
    </div>
  );
}
