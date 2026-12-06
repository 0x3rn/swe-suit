import Link from "next/link";
import { allLessons } from "@/content/lessons";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-blue-950/50 via-zinc-900 to-zinc-950 p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Next.js 16 App Router • React 19 • TypeScript • Tailwind CSS v4
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          100% Complete Plain-English Next.js Learning Hub
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-300">
          Every feature of modern Next.js explained in simple English — and actually running inside
          this app! Explore static &amp; dynamic routes, Server vs Client Components, live Server
          Actions, Route Handlers, <code>proxy.ts</code>, interactive bug-hunts, and 200 interview
          Q&amp;As.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/lessons"
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Start Lesson 1 →
          </Link>
          <Link
            href="/labs"
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:border-blue-500"
          >
            Open Live Server Action &amp; API Labs
          </Link>
          <Link
            href="/challenges"
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:border-blue-500"
          >
            Play Quiz &amp; Bug-Hunt
          </Link>
          <Link
            href="/interviews"
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:border-blue-500"
          >
            Browse 200 Interview Q&amp;As
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Core Lessons", value: "12", note: "100% official docs coverage" },
          { label: "Live Full-Stack Labs", value: "3", note: "Server Actions, Route Handlers & RSC" },
          { label: "Interactive Challenges", value: "30", note: "20 Quiz Qs + 10 Bug-Hunt levels" },
          { label: "Interview Q&As", value: "200", note: "100 Basic + 100 Advanced" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">{stat.label}</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{stat.value}</p>
            <p className="mt-1 text-xs text-zinc-400">{stat.note}</p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Curriculum Roadmap</h2>
          <Link href="/lessons" className="text-sm font-medium text-blue-400 hover:underline">
            View all 12 lessons →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-blue-500/80 hover:bg-zinc-900"
            >
              <span className="font-mono text-xs font-semibold text-blue-400">
                LESSON {String(lesson.number).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 font-semibold text-white group-hover:text-blue-300">
                {lesson.title}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">{lesson.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
