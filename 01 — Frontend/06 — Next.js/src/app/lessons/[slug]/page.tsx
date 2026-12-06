import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allLessons, getLessonBySlug } from "@/content/lessons";

export function generateStaticParams() {
  return allLessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) {
    return { title: "Lesson Not Found" };
  }
  return {
    title: `Lesson ${lesson.number}: ${lesson.title}`,
    description: lesson.subtitle,
  };
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  const prev = allLessons.find((item) => item.number === lesson.number - 1);
  const next = allLessons.find((item) => item.number === lesson.number + 1);

  return (
    <article className="mx-auto max-w-4xl space-y-8">
      <div className="space-y-3 border-b border-zinc-800 pb-6">
        <Link href="/lessons" className="text-sm text-blue-400 hover:underline">
          ← All 12 Lessons
        </Link>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
          Lesson {lesson.number} of {allLessons.length}
        </p>
        <h1 className="text-3xl font-extrabold text-white">{lesson.title}</h1>
        <p className="text-zinc-300">{lesson.subtitle}</p>
        <div className="rounded-xl border border-blue-900/60 bg-blue-950/30 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
            Plain-English Mental Model
          </p>
          <p className="mt-1 text-sm leading-relaxed text-zinc-200">{lesson.mentalModel}</p>
        </div>
      </div>

      <div className="space-y-6">
        {lesson.sections.map((section) => (
          <section
            key={section.heading}
            className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6"
          >
            <h2 className="text-xl font-bold text-white">{section.heading}</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
              {section.plainEnglish}
            </p>
            {section.code && (
              <pre className="mt-4 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-blue-200">
                <code>{section.code}</code>
              </pre>
            )}
            {section.gotcha && (
              <div className="mt-4 rounded-lg border border-amber-900/60 bg-amber-950/30 p-3.5 text-sm text-amber-200">
                <strong className="font-semibold text-amber-300">Watch out: </strong>
                {section.gotcha}
              </div>
            )}
          </section>
        ))}
      </div>

      <section className="rounded-xl border border-emerald-900/50 bg-emerald-950/20 p-6">
        <h2 className="text-lg font-bold text-emerald-300">Key Takeaways</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-200">
          {lesson.takeaways.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-6">
        {prev ? (
          <Link
            href={`/lessons/${prev.slug}`}
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-blue-500"
          >
            ← Lesson {prev.number}: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/lessons/${next.slug}`}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Lesson {next.number}: {next.title} →
          </Link>
        ) : (
          <Link
            href="/labs"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            Try the Live Labs →
          </Link>
        )}
      </nav>
    </article>
  );
}
