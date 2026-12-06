# Software Engineering Suite — Design Direction

## Visual Direction (Blending Collate + Avenpath)

Warm editorial paper surfaces paired with crisp hairline ledgers, deep ink typography, a single **Oxford Slate Blue** primary accent (`#1E3A5F`), and subtle per-track indicator dots (inspired by Avenpath's subject accents) so learners can read long lessons and write code for hours without visual fatigue.

## Palette Tokens

- **Archival Warm-Paper Neutrals:**
  - `--neutral-50`: `#FAF9F7` (canvas background)
  - `--neutral-100`: `#F3F1EC` (subtle table header / code rail surface)
  - `--neutral-200`: `#E6E2DA` (primary 1px hairline border)
  - `--neutral-300`: `#D2CCC0` (input border / dividers)
  - `--neutral-500`: `#756F64` (secondary captions / uppercase micro-labels)
  - `--neutral-600`: `#575249` (muted body text — WCAG AA)
  - `--neutral-900`: `#171614` (primary ink — WCAG AAA)
- **Primary Accent (Oxford Slate Blue):**
  - `--accent-600`: `#1E3A5F` (primary CTA, active nav, focus rings)
  - `--accent-700`: `#162C49` (hover)
  - `--accent-100`: `#EAF0F6` (active sidebar tint / subtle pills)
- **Semantic Status Tokens:** Success `#166534/#ECFDF3`, Warning `#92400E/#FFFBEB`, Error `#991B1B/#FEF2F2`, Info `#1E40AF/#EFF6FF`.

## Typography

- **Headings:** `Newsreader` (editorial serif, weights 500 & 600, tight `-0.015em` tracking).
- **Body & UI:** `Plus Jakarta Sans` (humanist sans, weights 400/500/600/700, `tabular-nums` for counts & scores).
- **Code & Terminal:** `JetBrains Mono` / monospace for editors, console output, and test assertions.

## Layout & Craft Rules

- **Landing Page (`/`):** Asymmetric editorial hero (left value proposition + CTAs, right layered live interactive lab preview card), followed by a clean hairline ledger of all 15 tracks (showing exact real populated vs planned counts), 3-tier execution architecture overview, and real runnable labs showcase.
- **Workspace Shell (`WorkspaceShell`):** Collapsible desktop sidebar persisted in `localStorage` via `useSyncExternalStore` (Avenpath pattern), `Ctrl+K` Global Search across all tracks/modules/lessons/labs, slim inline status ribbon on `/dashboard` (Collate pattern — no bloated 4-KPI boxes), single-surface `divide-y` hairline ledgers, and clean auto-hiding scrollbars.
- **Explicitly Avoided:** Purple/neon gradients, glassmorphism, emoji bullets, fake testimonials, fake numbers, or unprompted dark mode.
