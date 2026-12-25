"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Gamepad2,
  HelpCircle,
  LayoutList,
  Menu,
  Terminal,
  X,
} from "lucide-react";
import type { ModuleEntry, TrackEntry } from "@/lib/content";
import { ModuleIcon } from "@/components/curriculum/module-icon";
import { READER_OVERRIDE_CSS } from "@/components/curriculum/reader-override-css";
import { attachLessonSnippetRunners } from "@/lib/curriculum/snippet-runner";
import {
  EMPTY_PROGRESS,
  readProgress,
  recordLastVisited,
  subscribeProgress,
  toggleLessonBookmarked,
  toggleLessonCompleted,
} from "@/lib/progress";

type ViewTarget =
  | { kind: "syllabus" }
  | { kind: "lesson"; index: number }
  | { kind: "arcade" }
  | { kind: "hub" };

function getPlaygroundHref(modSlug: string): string {
  if (modSlug === "04-typescript") return "/playground?tab=terminal&project=frontend-typescript-suite";
  if (modSlug === "05-react") return "/playground?tab=terminal&project=frontend-react-suite";
  if (modSlug === "06-next-js") return "/playground?tab=terminal&project=frontend-nextjs-suite";
  if (modSlug === "07-tailwind-css") return "/playground?tab=terminal&project=frontend-tailwind-suite";
  if (modSlug.startsWith("17-polyglot")) return "/playground?tab=terminal&project=backend-polyglot-capstone";
  if (modSlug.startsWith("16-production-data")) return "/playground?tab=terminal&project=database-production-capstone";
  if (modSlug.includes("postgresql")) return "/playground?tab=postgres";
  if (modSlug.includes("sqlite")) return "/playground?tab=sqlite";
  if (modSlug.includes("mongodb")) return "/playground?tab=mongodb";
  return "/playground?tab=terminal";
}

function normalizePathForMatch(p: string): string {
  try {
    return decodeURIComponent(p).toLowerCase().replace(/\/+$/, "");
  } catch {
    return p.toLowerCase().replace(/\/+$/, "");
  }
}

const IFRAME_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";

function injectReaderFonts(doc: Document) {
  const head = doc.head || doc.documentElement;
  if (!doc.getElementById("suite-reader-fonts-preconnect-api")) {
    const preApi = doc.createElement("link");
    preApi.id = "suite-reader-fonts-preconnect-api";
    preApi.rel = "preconnect";
    preApi.href = "https://fonts.googleapis.com";
    head.appendChild(preApi);
  }
  if (!doc.getElementById("suite-reader-fonts-preconnect-static")) {
    const preStatic = doc.createElement("link");
    preStatic.id = "suite-reader-fonts-preconnect-static";
    preStatic.rel = "preconnect";
    preStatic.href = "https://fonts.gstatic.com";
    preStatic.crossOrigin = "anonymous";
    head.appendChild(preStatic);
  }
  if (!doc.getElementById("suite-reader-fonts")) {
    const link = doc.createElement("link");
    link.id = "suite-reader-fonts";
    link.rel = "stylesheet";
    link.href = IFRAME_FONTS_HREF;
    head.appendChild(link);
  }
}

export function ModuleReader({
  track,
  mod,
  initialLessonSlug,
}: {
  track: TrackEntry;
  mod: ModuleEntry;
  initialLessonSlug?: string;
}) {
  const initialIndex = initialLessonSlug
    ? Math.max(
        0,
        mod.lessons.findIndex((l) => l.slug === initialLessonSlug)
      )
    : 0;

  const [target, setTarget] = useState<ViewTarget>(() => {
    if (mod.lessons.length > 0) return { kind: "lesson", index: initialIndex };
    if (mod.hubUrl) return { kind: "hub" };
    if (mod.arcade) return { kind: "arcade" };
    return { kind: "syllabus" };
  });

  // Desktop lesson drawer starts open; mobile (< lg) uses a slide-over sheet closed by default
  const [desktopDrawerOpen, setDesktopDrawerOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [iframeHeight, setIframeHeight] = useState<number>(820);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const cleanupObserverRef = useRef<(() => void) | null>(null);
  const targetRef = useRef(target);
  targetRef.current = target;

  const progress = useSyncExternalStore(subscribeProgress, readProgress, () => EMPTY_PROGRESS);

  const activeLesson = target.kind === "lesson" ? mod.lessons[target.index] : undefined;
  const activeUrl =
    target.kind === "arcade"
      ? mod.arcade?.url
      : target.kind === "hub"
        ? mod.hubUrl
        : target.kind === "lesson"
          ? activeLesson?.url
          : undefined;
  const activeTitle =
    target.kind === "arcade"
      ? mod.arcade?.title || "Practice"
      : target.kind === "hub"
        ? `${mod.title} Overview`
        : target.kind === "syllabus"
          ? mod.title
          : activeLesson?.title || mod.title;

  const lessonKey = activeLesson ? `${track.slug}/${mod.slug}/${activeLesson.slug}` : null;
  const isCompleted = lessonKey ? progress.completedLessons.includes(lessonKey) : false;
  const isBookmarked = lessonKey ? progress.bookmarkedLessons.includes(lessonKey) : false;

  const completedInModuleCount = mod.lessons.filter((l) =>
    progress.completedLessons.includes(`${track.slug}/${mod.slug}/${l.slug}`)
  ).length;
  const moduleCompletionPct =
    mod.lessons.length > 0 ? Math.round((completedInModuleCount / mod.lessons.length) * 100) : 0;

  const navigateToTarget = useCallback(
    (next: ViewTarget, shouldScroll = true) => {
      setTarget(next);
      setMobileDrawerOpen(false);
      if (next.kind === "lesson" && mod.lessons[next.index]) {
        const lesson = mod.lessons[next.index];
        const nextUrl = `/curriculum/${track.slug}/${mod.slug}?lesson=${encodeURIComponent(lesson.slug)}`;
        window.history.replaceState(null, "", nextUrl);
      } else {
        const nextUrl = `/curriculum/${track.slug}/${mod.slug}`;
        window.history.replaceState(null, "", nextUrl);
      }
      if (shouldScroll) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [mod.lessons, mod.slug, track.slug]
  );

  useEffect(() => {
    if (activeLesson) {
      recordLastVisited(
        `${mod.title}: ${activeLesson.title}`,
        `/curriculum/${track.slug}/${mod.slug}?lesson=${encodeURIComponent(activeLesson.slug)}`
      );
    }
  }, [activeLesson, mod.slug, mod.title, track.slug]);

  useEffect(() => {
    function onScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadingProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setReadingProgress(pct);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeUrl, target]);

  useEffect(() => {
    return () => {
      cleanupObserverRef.current?.();
      cleanupObserverRef.current = null;
    };
  }, []);

  const handleFrameLoad = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    cleanupObserverRef.current?.();
    cleanupObserverRef.current = null;

    try {
      const win = iframe.contentWindow;
      const doc = iframe.contentDocument;
      if (!win || !doc) return;

      // 1. Inject Google Fonts + editorial reader styling into iframe <head> (deduped by ID)
      doc.documentElement.classList.add("in-suite-reader");
      injectReaderFonts(doc);
      if (!doc.getElementById("suite-reader-override")) {
        const styleEl = doc.createElement("style");
        styleEl.id = "suite-reader-override";
        styleEl.textContent = READER_OVERRIDE_CSS;
        (doc.head || doc.documentElement).appendChild(styleEl);
      }

      // 2. Sync inner iframe navigation back to React state + URL bar (fixes Lesson 2 desync)
      const currentNorm = normalizePathForMatch(win.location.pathname);
      const currentTarget = targetRef.current;
      const matchedLessonIdx = mod.lessons.findIndex((l) => normalizePathForMatch(l.url) === currentNorm);
      if (matchedLessonIdx !== -1 && (currentTarget.kind !== "lesson" || currentTarget.index !== matchedLessonIdx)) {
        navigateToTarget({ kind: "lesson", index: matchedLessonIdx }, true);
      } else if (mod.arcade && normalizePathForMatch(mod.arcade.url) === currentNorm && currentTarget.kind !== "arcade") {
        navigateToTarget({ kind: "arcade" }, true);
      } else if (mod.hubUrl && normalizePathForMatch(mod.hubUrl) === currentNorm && currentTarget.kind !== "hub") {
        navigateToTarget({ kind: "syllabus" }, true);
      }

      // 3. Measure content height continuously so there is no cramped internal scrollbar
      const measure = () => {
        if (!doc.body) return;
        const nextHeight = Math.max(620, doc.documentElement.scrollHeight, doc.body.scrollHeight);
        setIframeHeight(nextHeight);
      };

      measure();
      const t1 = window.setTimeout(measure, 150);
      const t2 = window.setTimeout(measure, 450);
      let alive = true;
      if (doc.fonts?.ready) {
        void doc.fonts.ready.then(() => {
          if (alive) measure();
        });
      }

      let ro: ResizeObserver | null = null;
      let rafId = 0;
      if (typeof ResizeObserver !== "undefined" && doc.body) {
        ro = new ResizeObserver(() => {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(measure);
        });
        ro.observe(doc.body);
      }

      // Intercept clicks inside interactive lessons (e.g. "Index" or "Hub" links) to sync smoothly
      const onInnerClick = (ev: MouseEvent) => {
        const anchor = (ev.target as HTMLElement | null)?.closest("a");
        if (!anchor) return;
        const hrefAttr = anchor.getAttribute("href") || "";
        if (!hrefAttr || hrefAttr.startsWith("#")) return;
        try {
          const resolved = new URL(anchor.href, win.location.href);
          if (resolved.origin !== window.location.origin) return;
          const destNorm = normalizePathForMatch(resolved.pathname);
          if (mod.hubUrl && destNorm === normalizePathForMatch(mod.hubUrl)) {
            ev.preventDefault();
            navigateToTarget({ kind: "syllabus" }, true);
          }
        } catch {
          // Ignore malformed relative href
        }
      };
      doc.addEventListener("click", onInnerClick);

      const detachSnippets =
        currentTarget.kind === "lesson" || currentTarget.kind === "hub"
          ? attachLessonSnippetRunners(doc, {
              modSlug: mod.slug,
              trackSlug: track.slug,
              onHeightChange: measure,
            })
          : () => {};

      cleanupObserverRef.current = () => {
        alive = false;
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.cancelAnimationFrame(rafId);
        ro?.disconnect();
        doc.removeEventListener("click", onInnerClick);
        detachSnippets();
      };
    } catch {
      setIframeHeight(920);
    }
  }, [mod.arcade, mod.hubUrl, mod.lessons, mod.slug, navigateToTarget, track.slug]);

  // Also attach native load + fallback timer after hydration/url swap so #suite-reader-override never misses
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    if (iframe.contentDocument?.readyState === "complete") {
      handleFrameLoad();
    }
    iframe.addEventListener("load", handleFrameLoad);
    const ensureTimer = window.setTimeout(() => {
      if (
        iframe.contentDocument?.readyState === "complete" &&
        (!iframe.contentDocument.getElementById("suite-reader-override") ||
          !iframe.contentDocument.getElementById("suite-reader-fonts"))
      ) {
        handleFrameLoad();
      }
    }, 150);
    return () => {
      iframe.removeEventListener("load", handleFrameLoad);
      window.clearTimeout(ensureTimer);
    };
  }, [activeUrl, handleFrameLoad]);

  if (mod.status === "planned") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 space-y-6">
        <Link
          href={`/curriculum/${track.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--neutral-600)] hover:text-[var(--neutral-900)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {track.title}</span>
        </Link>
        <div className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-7 sm:p-8 space-y-4">
          <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded bg-[var(--neutral-100)] text-[var(--neutral-700)] border border-[var(--neutral-200)]">
            Coming soon
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium">
            {mod.title}
          </h1>
          <p className="text-[var(--neutral-600)] leading-relaxed">
            This module is planned but not written yet. You can browse another track or try a code lab in the
            meantime.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/labs"
              className="inline-flex min-h-[40px] px-4 items-center text-sm font-semibold text-white bg-[var(--accent-600)] hover:bg-[var(--accent-700)] rounded-[var(--radius-sm)]"
            >
              Open a lab
            </Link>
            <Link
              href="/curriculum"
              className="inline-flex min-h-[40px] px-4 items-center text-sm font-medium text-[var(--neutral-800)] border border-[var(--neutral-300)] rounded-[var(--radius-sm)] hover:bg-[var(--neutral-100)]"
            >
              Browse all tracks
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const playgroundHref = getPlaygroundHref(mod.slug);

  const renderLessonDrawerContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 border-b border-[var(--neutral-150)] space-y-3">
        <div className="flex items-start gap-2.5">
          <ModuleIcon slug={mod.slug} title={mod.title} size="sm" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--neutral-500)]">
              {track.title}
            </p>
            <h2
              className="text-[15px] font-semibold text-[var(--neutral-900)] mt-0.5 leading-snug"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {mod.title}
            </h2>
          </div>
        </div>

        {/* Quiet inline progress meter */}
        {mod.lessons.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11.5px] font-medium text-[var(--neutral-500)] tabular-nums">
              <span>{moduleCompletionPct}% complete</span>
              <span>
                {completedInModuleCount} of {mod.lessons.length}
              </span>
            </div>
            <div className="w-full h-1 bg-[var(--neutral-150)] rounded-full overflow-hidden">
              <div
                className="h-full bg-[var(--accent-600)] rounded-full transition-all duration-200"
                style={{ width: `${moduleCompletionPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-3 px-2 space-y-4">
        <div>
          <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-[var(--neutral-400)] mb-1.5">
            Lessons
          </p>
          <ul className="space-y-0.5 list-none p-0 m-0">
            <li>
              <button
                type="button"
                onClick={() => navigateToTarget({ kind: "syllabus" })}
                className={`w-full text-left px-2.5 py-2 border-l-2 rounded-r-[var(--radius-sm)] flex items-center gap-2 text-[13px] transition-colors cursor-pointer ${
                  target.kind === "syllabus"
                    ? "border-[var(--accent-600)] bg-[var(--neutral-50)] text-[var(--neutral-900)] font-semibold"
                    : "border-transparent text-[var(--neutral-600)] hover:bg-[var(--neutral-50)] hover:text-[var(--neutral-900)]"
                }`}
              >
                <LayoutList className="w-3.5 h-3.5 shrink-0" />
                <span>Module overview</span>
              </button>
            </li>
            {mod.lessons.map((lesson, idx) => {
              const active = target.kind === "lesson" && target.index === idx;
              const done = progress.completedLessons.includes(`${track.slug}/${mod.slug}/${lesson.slug}`);
              return (
                <li key={lesson.slug}>
                  <button
                    type="button"
                    onClick={() => navigateToTarget({ kind: "lesson", index: idx })}
                    className={`w-full text-left px-2.5 py-1.5 border-l-2 rounded-r-[var(--radius-sm)] flex items-start gap-2.5 text-[13px] transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--accent-600)] bg-[var(--neutral-50)] text-[var(--neutral-900)] font-semibold"
                        : "border-transparent text-[var(--neutral-600)] hover:bg-[var(--neutral-50)] hover:text-[var(--neutral-900)]"
                    }`}
                  >
                    <span className="shrink-0 mt-0.5 tabular-nums w-4 text-center">
                      {done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)] mt-0.5" />
                      ) : (
                        <span
                          className={`font-mono text-[11px] ${
                            active ? "text-[var(--accent-600)] font-semibold" : "text-[var(--neutral-400)]"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      )}
                    </span>
                    <span className="flex-1 leading-snug">{lesson.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {(mod.arcade || mod.qaCount > 0) && (
          <div className="pt-3 border-t border-[var(--neutral-150)] space-y-0.5">
            <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-[var(--neutral-400)] mb-1.5">
              Practice
            </p>
            {mod.arcade && (
              <button
                type="button"
                onClick={() => navigateToTarget({ kind: "arcade" })}
                className={`w-full text-left px-2.5 py-1.5 border-l-2 rounded-r-[var(--radius-sm)] flex items-center gap-2 text-[13px] transition-colors cursor-pointer ${
                  target.kind === "arcade"
                    ? "border-[var(--accent-600)] bg-[var(--neutral-50)] text-[var(--neutral-900)] font-semibold"
                    : "border-transparent text-[var(--neutral-600)] hover:bg-[var(--neutral-50)] hover:text-[var(--neutral-900)]"
                }`}
              >
                <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                <span>Practice challenges</span>
              </button>
            )}
            {mod.qaCount > 0 && (
              <Link
                href={`/practice?track=${encodeURIComponent(track.slug)}&module=${encodeURIComponent(mod.slug)}`}
                className="w-full px-2.5 py-1.5 border-l-2 border-transparent rounded-r-[var(--radius-sm)] flex items-center justify-between text-[13px] text-[var(--neutral-600)] hover:bg-[var(--neutral-50)] hover:text-[var(--neutral-900)]"
              >
                <span className="inline-flex items-center gap-2">
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Interview questions</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--neutral-400)] tabular-nums">{mod.qaCount}</span>
              </Link>
            )}
            <a
              href={playgroundHref}
              className="w-full px-2.5 py-1.5 border-l-2 border-transparent rounded-r-[var(--radius-sm)] flex items-center gap-2 text-[13px] text-[var(--neutral-600)] hover:bg-[var(--neutral-50)] hover:text-[var(--neutral-900)]"
            >
              <Terminal className="w-3.5 h-3.5 shrink-0" />
              <span>Open playground</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative flex flex-col min-h-[calc(100vh-56px)] bg-white">
      {/* Single sleek 48px lesson reader bar with integrated 2px reading progress line */}
      <div className="sticky top-14 z-20 h-12 border-b border-[var(--neutral-150)] bg-white px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Mobile lesson drawer button */}
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open module lessons"
            className="lg:hidden min-h-[32px] px-2.5 inline-flex items-center gap-1.5 text-xs font-medium rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-white text-[var(--neutral-700)] hover:bg-[var(--neutral-50)] shrink-0 cursor-pointer"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>Lessons</span>
            {mod.lessons.length > 0 && target.kind === "lesson" && (
              <span className="font-mono text-[11px] text-[var(--neutral-500)] tabular-nums">
                {target.index + 1}/{mod.lessons.length}
              </span>
            )}
          </button>

          {/* Desktop drawer toggle */}
          <button
            type="button"
            onClick={() => setDesktopDrawerOpen((v) => !v)}
            aria-label={desktopDrawerOpen ? "Hide lesson list" : "Show lesson list"}
            title={desktopDrawerOpen ? "Hide lesson list" : "Show lesson list"}
            className="hidden lg:inline-flex min-h-[30px] px-2 items-center gap-1.5 text-xs font-medium rounded-[var(--radius-sm)] text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)] shrink-0 cursor-pointer transition-colors"
          >
            <Menu className="w-3.5 h-3.5" />
            <span>{desktopDrawerOpen ? "Contents" : "Show contents"}</span>
          </button>

          <span className="hidden lg:block h-4 w-px bg-[var(--neutral-150)] shrink-0" aria-hidden="true" />

          {/* Calm single-line breadcrumb */}
          <nav aria-label="Lesson breadcrumb" className="hidden sm:flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--neutral-500)] min-w-0">
            <Link href={`/curriculum/${track.slug}`} className="hover:text-[var(--neutral-900)] truncate max-w-[140px]">
              {track.title}
            </Link>
            <ChevronRight className="w-3 h-3 text-[var(--neutral-300)] shrink-0" />
            <button
              type="button"
              onClick={() => navigateToTarget({ kind: "syllabus" })}
              className="hover:text-[var(--neutral-900)] truncate max-w-[180px] cursor-pointer text-left"
            >
              {mod.title}
            </button>
            <ChevronRight className="w-3 h-3 text-[var(--neutral-300)] shrink-0" />
            <span className="text-[var(--neutral-900)] font-medium truncate">{activeTitle}</span>
          </nav>
        </div>

        {/* Crisp, subtle reading actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {lessonKey && (
            <>
              <button
                type="button"
                onClick={() => toggleLessonBookmarked(lessonKey)}
                aria-label={isBookmarked ? "Remove bookmark" : "Bookmark lesson"}
                className={`min-h-[30px] px-2.5 inline-flex items-center gap-1.5 text-xs font-medium rounded-[var(--radius-sm)] cursor-pointer transition-colors ${
                  isBookmarked
                    ? "bg-[var(--accent-100)] text-[var(--accent-600)]"
                    : "text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)]"
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
                <span className="hidden sm:inline">{isBookmarked ? "Saved" : "Save"}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleLessonCompleted(lessonKey)}
                className={`min-h-[30px] px-2.5 inline-flex items-center gap-1.5 text-xs font-medium rounded-[var(--radius-sm)] border cursor-pointer transition-colors ${
                  isCompleted
                    ? "bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]"
                    : "bg-[var(--accent-600)] text-white border-[var(--accent-600)] hover:bg-[var(--accent-700)]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isCompleted ? "Completed" : "Mark complete"}</span>
              </button>
            </>
          )}
          {activeUrl && (
            <a
              href={activeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open standalone page"
              aria-label="Open standalone page"
              className="hidden md:inline-flex min-h-[30px] min-w-[30px] items-center justify-center text-[var(--neutral-500)] rounded-[var(--radius-sm)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Flush 2px reading progress indicator along bottom edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-[var(--accent-600)] transition-[width] duration-150"
            style={{ width: `${target.kind === "lesson" ? readingProgress : 0}%` }}
          />
        </div>
      </div>

      {/* Main Content Area: Toggleable Lesson Drawer + Centered Reading Canvas */}
      <div className="flex flex-1 w-full">
        {desktopDrawerOpen && (
          <aside className="hidden lg:flex lg:flex-col w-[264px] shrink-0 border-r border-[var(--neutral-150)] bg-[var(--neutral-50)]/50 sticky top-[104px] h-[calc(100vh-104px)] overflow-hidden">
            {renderLessonDrawerContent()}
          </aside>
        )}

        {/* Mobile Slide-Over Lesson Sheet */}
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden flex bg-black/35"
            onClick={() => setMobileDrawerOpen(false)}
          >
            <aside
              className="w-80 max-w-[85vw] h-full bg-white border-r border-[var(--neutral-200)] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-3 border-b border-[var(--neutral-200)] flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--neutral-900)]">Lessons</span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close module contents"
                  className="p-1.5 rounded-[var(--radius-sm)] text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{renderLessonDrawerContent()}</div>
            </aside>
          </div>
        )}

        {/* Reading Canvas */}
        <div className="flex-1 min-w-0 bg-white">
          {target.kind === "syllabus" ? (
            /* Avenpath TopicView-style Vertical Lesson Path */
            <div className="mx-auto max-w-[780px] px-4 sm:px-8 py-10 sm:py-12 space-y-8">
              <header className="space-y-3 border-b border-[var(--neutral-200)] pb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                  {track.title}
                </p>
                <div className="flex items-center gap-3.5">
                  <ModuleIcon slug={mod.slug} title={mod.title} size="md" />
                  <h1 className="text-3xl sm:text-4xl font-medium">
                    {mod.title}
                  </h1>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--neutral-600)] tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {mod.lessons.length} lessons
                  </span>
                  {mod.qaCount > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{mod.qaCount} practice questions</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{moduleCompletionPct}% complete</span>
                </div>
              </header>

              <section className="space-y-4">
                <h2 className="text-xl font-medium">Lesson sequence</h2>
                <div className="divide-y divide-[var(--neutral-200)] border border-[var(--neutral-200)] rounded-[var(--radius-md)] bg-white overflow-hidden">
                  {mod.lessons.map((lesson, idx) => {
                    const done = progress.completedLessons.includes(`${track.slug}/${mod.slug}/${lesson.slug}`);
                    return (
                      <button
                        key={lesson.slug}
                        type="button"
                        onClick={() => navigateToTarget({ kind: "lesson", index: idx })}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[var(--neutral-50)] transition-colors cursor-pointer"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span className="font-mono text-xs font-semibold text-[var(--neutral-400)] pt-1 tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--neutral-500)]">
                              Lesson {idx + 1}
                            </p>
                            <p className="text-base font-medium text-[var(--neutral-900)] mt-0.5">{lesson.title}</p>
                          </div>
                        </div>
                        <span className="shrink-0">
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-[var(--success-text)]" />
                          ) : (
                            <ArrowRight className="w-4 h-4 text-[var(--neutral-400)]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mod.arcade && (
                  <button
                    type="button"
                    onClick={() => navigateToTarget({ kind: "arcade" })}
                    className="text-left p-5 rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:border-[var(--accent-600)] transition-colors space-y-2 cursor-pointer"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                      <Gamepad2 className="w-4 h-4" />
                      Practice challenges
                    </div>
              <p className="text-base font-medium text-[var(--neutral-900)]">Practice</p>
                    <p className="text-sm text-[var(--neutral-600)]">
                      Quizzes and debugging exercises for this module.
                    </p>
                  </button>
                )}

                {mod.qaCount > 0 && (
                  <Link
                    href={`/practice?track=${encodeURIComponent(track.slug)}&module=${encodeURIComponent(mod.slug)}`}
                    className="p-5 rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:border-[var(--accent-600)] transition-colors space-y-2"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-600)]">
                      <HelpCircle className="w-4 h-4" />
                      Flashcards
                    </div>
                    <p className="text-base font-medium text-[var(--neutral-900)]">{mod.qaCount} Interview Questions</p>
                    <p className="text-sm text-[var(--neutral-600)]">
                      Review questions for this topic. Reveal each answer when you are ready.
                    </p>
                  </Link>
                )}
              </section>
            </div>
          ) : activeUrl ? (
            <div className="w-full">
              <iframe
                ref={iframeRef}
                key={activeUrl}
                src={activeUrl}
                title={activeTitle}
                onLoad={handleFrameLoad}
                style={{ height: `${iframeHeight}px` }}
                className="w-full min-h-[620px] border-0 bg-white block"
              />
            </div>
          ) : (
            <div className="mx-auto max-w-[780px] p-8 text-sm text-[var(--neutral-600)]">
              This lesson is not available yet.
            </div>
          )}

          {/* Single clean bottom navigation bar */}
          {target.kind === "lesson" && mod.lessons.length > 0 && (
            <div className="border-t border-[var(--neutral-150)] bg-[var(--neutral-50)] px-4 sm:px-8 pt-6 pb-24 lg:pb-8">
              <div className="mx-auto max-w-[780px] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {target.index > 0 ? (
                  <button
                    type="button"
                    onClick={() => navigateToTarget({ kind: "lesson", index: target.index - 1 })}
                    className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 text-sm font-medium rounded-[var(--radius-sm)] border border-[var(--neutral-300)] bg-white text-[var(--neutral-800)] hover:bg-[var(--neutral-100)] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous lesson</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigateToTarget({ kind: "syllabus" })}
                    className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 text-sm font-medium rounded-[var(--radius-sm)] border border-[var(--neutral-300)] bg-white text-[var(--neutral-800)] hover:bg-[var(--neutral-100)] cursor-pointer"
                  >
                    <LayoutList className="w-4 h-4" />
                    <span>Module overview</span>
                  </button>
                )}

                <span className="text-center text-xs font-medium text-[var(--neutral-500)] tabular-nums">
                  Lesson {target.index + 1} of {mod.lessons.length}
                </span>

                {target.index < mod.lessons.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (lessonKey && !isCompleted) {
                        toggleLessonCompleted(lessonKey);
                      }
                      navigateToTarget({ kind: "lesson", index: target.index + 1 });
                    }}
                    className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-[var(--radius-sm)] bg-[var(--accent-600)] hover:bg-[var(--accent-700)] text-white cursor-pointer"
                  >
                    <span>Complete &amp; continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (lessonKey && !isCompleted) {
                        toggleLessonCompleted(lessonKey);
                      }
                      if (mod.arcade) {
                        navigateToTarget({ kind: "arcade" });
                      } else {
                        navigateToTarget({ kind: "syllabus" });
                      }
                    }}
                    className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-[var(--radius-sm)] bg-[var(--accent-600)] hover:bg-[var(--accent-700)] text-white cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{mod.arcade ? "Finish & try challenges" : "Complete module"}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
