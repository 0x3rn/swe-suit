# Software Engineering Suite — Design Brief

- **Business / product:** Software Engineering Suite is an interactive, full-stack software engineering learning platform that unifies 15 structured curriculum tracks (from Computer Science Foundations through Frontend, Backend, Databases, Security, DevOps, Mobile, AI, and Systems), 440+ interactive lessons, 8,200+ interview flashcards, and live in-browser & containerized code labs under one calm workspace.
- **Field:** Blended **Education / Learning Platform** (Avenpath's structured curriculum navigation, collapsible sidebar, bookmarks, streaks, and `Ctrl+K` global search) + **Editorial SaaS Workbench** (Collate's archival warm-paper reading craft, hairline ledgers, and calm status visibility).
- **Audience:** Self-directed developers, CS students, and working engineers mastering production software engineering across mobile (375px) and laptop/desktop (1280px+) screens.
- **Primary action:** Open the learning workspace (`/dashboard`) or launch an interactive code lab (`/labs`).
- **Secondary action:** Browse the full 15-track curriculum catalog (`/curriculum`) or practice with the 8,200-question Interview & Quiz Studio (`/practice`).
- **Brand assets:** Working title **Software Engineering Suite** (centralized in `src/config/site.ts` for instant rename) with a clean geometric SVG monogram (`SuiteMark`).
- **Tone:** Calm, precise, deeply technical yet plain-English.
- **Constraints:** Next.js App Router via `vinext` on Cloudflare Workers, Tailwind CSS v4, TypeScript strict mode, WCAG AA/AAA contrast, zero fake stats or testimonials (every single count is audited directly from `src/generated/content-index.json`), zero emoji icons (Lucide icons only).
