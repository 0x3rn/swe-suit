# Software Engineering Suite — Design Direction

## Visual Direction
An editorial engineering textbook and workbench. Warm archival paper (`#FAF9F7`) paired with crisp white reading surfaces (`#FFFFFF`), `1px` structural borders (`#E6E2DA`), and a single primary accent in Oxford Slate Blue (`#1E3A5F`). Both the application shell and every embedded lesson stylesheet share this single quiet craft—no jarring visual jump between the platform chrome and the reading material.

## Design Tokens
- **Neutrals:** `#FAF9F7` (canvas), `#F3F1EC` (subtle table/rail fill), `#E6E2DA` (hairline border), `#D2CCC0` (input border), `#575249` (muted ink), `#171614` (primary ink).
- **Accent:** Oxford Slate Blue `#1E3A5F` (primary CTAs, active indicators), `#162C49` (hover), `#EAF0F6` (subtle active tint).
- **Semantic Status:** Muted green (`#166534` / `#ECFDF3`), amber (`#92400E` / `#FFFBEB`), crimson (`#991B1B` / `#FEF2F2`), slate blue (`#1E40AF` / `#EFF6FF`) — always using `1px solid` full-perimeter borders (`8px` radius), never thick `4px` colored left stripes on curved boxes.
- **Typography:**
  - Headings: `Newsreader` (500/600), tight negative letter-spacing, clear hierarchy (`h1` 32–44px, `h2` 22–26px, `h3` 18px).
  - Body / UI: `Plus Jakarta Sans` (400/500/600), `16px–17px` reading size, `1.65` line height, `tabular-nums` for lesson counts and progress.
  - Code: `JetBrains Mono` / system monospace inside `#171614` dark code blocks and subtle `#F3F1EC` inline code pills.
- **Spacing & Radii:** Strict `4px` scale (`4, 8, 12, 16, 24, 32, 48, 64px`), `6px` small radius, `10px` card radius.

## Reading & Navigation Structure (Avenpath Pattern)
- **Single outer header & collapsible rail:** One workspace sidebar on desktop (`lg+`) and mobile slide-over drawer.
- **Focused Lesson Reader (`/curriculum/[track]/[module]`):**
  - Top `2px` scroll progress line.
  - Single compact reader bar (`Lessons` drawer button + Module/Lesson breadcrumb + Bookmark + Mark Complete).
  - On mobile/tablet (`< lg`), lessons live inside a slide-over drawer triggered by the `Lessons` button—never a cramped vertical scroll box pinned above the lesson.
  - On desktop (`lg+`), a toggleable 272px lesson list with topic completion progress bar (`X% complete · Y/Z lessons`), smooth full-height iframe integration (auto-sized with `ResizeObserver`, duplicate inner topbar/footer hidden in embedded mode, and full bidirectional link/URL sync).
  - Centered reading column (`max-w-[780px]`) with calm single-surface typography and bottom `Previous lesson` / `Complete & Next` pagination.

## Explicitly Eliminated Anti-Slop Rules
- Zero hero or card `linear-gradient` / `radial-gradient` fills.
- Zero `border-left: 4px solid ...` curved callout boxes.
- Zero emoji icons in headers, headings, or navigation chrome.
- Zero heavy drop shadows or frosted-glass blur overlays.
- Zero triple-stacked headers or boxed mini-viewports inside lessons.
