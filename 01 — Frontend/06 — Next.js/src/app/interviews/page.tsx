import type { Metadata } from "next";
import { InterviewsClient } from "@/components/InterviewsClient";
import { advancedNextInterviewQuestions } from "@/content/interviewAdvanced";
import { basicNextInterviewQuestions } from "@/content/interviewBasic";

export const metadata: Metadata = {
  title: "200 Next.js Interview Q&As",
  description: "200 plain-English Next.js interview questions and answers (Basic 1–100 & Advanced 101–200).",
};

export default function InterviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">200 Next.js Interview Q&amp;As</h1>
        <p className="mt-2 text-zinc-400">
          Questions 1–100 cover App Router fundamentals, RSC, Data Fetching, Server Actions, Route
          Handlers, Metadata, and Config. Questions 101–200 cover Next.js 16 <code>use cache</code>,
          PPR, <code>proxy.ts</code>, DAL Security, Performance, Deployment, and Pages Router
          migration.
        </p>
      </div>
      <InterviewsClient
        basic={basicNextInterviewQuestions}
        advanced={advancedNextInterviewQuestions}
      />
    </div>
  );
}
