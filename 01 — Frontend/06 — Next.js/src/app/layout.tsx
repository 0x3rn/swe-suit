import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Next.js 16 Learning Hub",
    template: "%s | Next.js 16 Learning Hub",
  },
  description:
    "100% complete plain-English Next.js App Router learning hub — 12 lessons, live Server Action & Route Handler labs, interactive challenges, and 200 interview Q&As.",
};

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/lessons", label: "12 Lessons" },
  { href: "/labs", label: "Live Labs" },
  { href: "/challenges", label: "Challenges" },
  { href: "/interviews", label: "200 Interviews" },
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5">
            <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-white">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-black text-zinc-950">
                N
              </span>
              <span>Next.js 16 Learning Hub</span>
            </Link>
            <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm font-medium text-zinc-200 transition hover:border-blue-500 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
      </body>
    </html>
  );
}
