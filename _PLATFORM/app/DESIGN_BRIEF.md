# Software Engineering Suite — Design Brief

- **Business / product:** Software Engineering Suite is a study publication and coding workspace covering 15 curriculum tracks (4 populated: Foundations, Frontend, Backend, Databases & Data; 11 planned), 647 interactive lessons, 12,600 interview practice questions, 63 challenge arcades, and 13 runnable browser & container code labs.
- **Field:** Blended **Technical Reference / Publication** (Stripe Docs, MDN, The Rust Book — open reading sheets, hairline rules, generous prose measure) + **Focused Workspace** (Linear's restraint — quiet navigation chrome, collapsible rail, `Ctrl+K` search, tabular progress counts).
- **Audience:** Self-directed developers, CS students, and working engineers reading long technical lessons and writing code across mobile (375px) and desktop (1280px+) displays.
- **Primary action:** Open the learning workspace (`/dashboard`) or start reading a ready track (`/curriculum`).
- **Secondary action:** Run code in the browser playground (`/playground`), complete a code lab (`/labs`), or review flashcards (`/practice`).
- **Brand assets:** **Software Engineering Suite** (centralized in `src/config/site.ts`) with geometric SVG monogram (`SuiteMark`).
- **Tone:** Calm, exact, plain-English.
- **Constraints:** Next.js App Router via `vinext` on Cloudflare Workers, Tailwind CSS v4, TypeScript strict mode, WCAG AA contrast (`>= 4.5:1`) across parent app and lesson iframes, real audited counts from `src/generated/content-index.json`, zero emoji icons (Lucide icons only).
- **Unknowns:** Final public domain and product name before launch (`src/config/site.ts`).
