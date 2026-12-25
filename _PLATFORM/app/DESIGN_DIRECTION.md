# Software Engineering Suite — Design Direction

## Visual Direction

A calm, publication-grade engineering handbook modeled after Stripe Docs, MDN, The Rust Book, and Linear's structural restraint. Pages sit on warm archival paper (`#FAF9F7`) with clean white reading sheets (`#FFFFFF`), deep ink (`#171614` / `#26231F`), single-pixel warm hairlines (`#ECE8E0` / `#E6E2DA`), and a single **Oxford Slate Blue** accent (`#1E3A5F`).

## Palette Tokens

- **Archival Paper Neutrals:**
  - `--neutral-50`: `#FAF9F7` (canvas & subtle tint)
  - `--neutral-100`: `#F3F1EC` (subtle fills & inline code)
  - `--neutral-150`: `#ECE8E0` (quiet section hairlines & table row dividers)
  - `--neutral-200`: `#E6E2DA` (primary structural borders)
  - `--neutral-300`: `#D2CCC0` (input borders & active edges)
  - `--neutral-400`: `#A69F92` (muted icons & micro-labels)
  - `--neutral-500`: `#696358` (secondary captions — WCAG AA on white)
  - `--neutral-600`: `#575249` (muted body text — WCAG AA)
  - `--ink-body`: `#26231F` (reading prose ink)
  - `--neutral-900`: `#171614` (headings & primary ink — WCAG AAA)
- **Single Primary Accent (Oxford Slate Blue):**
  - `--accent-100`: `#EAF0F6` (subtle active tint)
  - `--accent-600`: `#1E3A5F` (primary CTA, links, active rail indicator, focus ring)
  - `--accent-700`: `#162C49` (hover)
- **Semantic Status:** Success `#166534 / #ECFDF3`, Warning `#92400E / #FFFBEB`, Error `#991B1B / #FEF2F2`, Info `#1E40AF / #EFF6FF`.

## Typography (Parent App + Lesson Iframes)

- **Headings:** `Newsreader` (serif, weights 500 & 600, tight `-0.02em` tracking).
- **Body & UI:** `Plus Jakarta Sans` (sans, weights 400/500/600/700, `tabular-nums` for counts & scores).
- **Code & Terminal:** `JetBrains Mono` (weights 400/500/600).
- **Iframe Font Parity:** `ModuleReader` injects the Google Fonts stylesheet for all three families into each lesson iframe `<head>` on load (deduped by element ID) and re-measures height when `document.fonts.ready` resolves.

## Layout & Reader Rules

- **Continuous Handbook Reading Sheet:** Prose sections inside lesson iframes (`.card`, `.section-card`) render without outer card boxes — separated by single `1px solid #ECE8E0` top hairlines, generous `16.5px / 1.72` body copy, `68ch` max prose measure, open hairline tables, left-accented callouts, `#16171A` dark code blocks, and high-contrast `#FAF9F6` interactive labs.
- **Focused Lesson Reader Layout:** `/curriculum/[track]/[module]` passes `defaultCollapsed` to `WorkspaceShell` so the outer rail starts at `64px`, giving the `264px` lesson drawer and `780px` reading sheet ample horizontal space. Combined top chrome is `104px` (`56px` shell header + `48px` lesson bar with an integrated `2px` reading progress line).
- **Landing & Catalog Restraint:** Open hairline ledgers prioritize the 4 ready tracks with real module, lesson, and Q&A counts; the 11 planned tracks sit in a compact collapsible disclosure rather than crowding the main catalog.
- **Explicitly Avoided:** Generic 3-column icon grids, boxes inside boxes, orphaned decorative dots/badges, stacked card offsets, gradients, glassmorphism, glows, emoji icons, fake stats, and buzzword copy.
