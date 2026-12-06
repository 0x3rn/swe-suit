import type { Metadata } from "next";
import Link from "next/link";
import { allLessons } from "@/content/lessons";

export const metadata: Metadata = {
  title: "12 Complete Lessons",
  description: "Plain-English lessons covering 100% of the official Next.js App Router documentation.",
};

export default function LessonsIndexPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">12 Plain-English Next.js Lessons</h1>
        <p className="mt-2 text-zinc-400">
          Read in order from Lesson 1 to Lesson 12. Each lesson page is statically pre-built using{" "}
          <code>generateStaticParams()</code> and dynamic <code>generateMetadata()</code>.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {allLessons.map((lesson) => (
          <Link
            key={lesson.slug}
            href={`/lessons/${lesson.slug}`}
            className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 transition hover:border-blue-500"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-blue-950 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-300">
                Lesson {lesson.number}
              </span>
              <span className="text-xs text-zinc-500">{lesson.sections.length} topics</span>
            </div>
            <h2 className="mt-2.5 text-lg font-bold text-white">{lesson.title}</h2>
            <p className="mt-1 text-sm text-zinc-400">{lesson.subtitle}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
