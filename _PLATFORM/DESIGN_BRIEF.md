# Software Engineering Suite — Design Brief

- **Business / product:** An interactive software engineering study workspace combining structured technical lessons, practice quizzes, interview flashcards, and live code/database sandboxes in the browser.
- **Field:** Education / Technical Learning Tool (blending Avenpath's calm, distraction-free study reader and progress tracking with Collate's warm editorial paper craft).
- **Audience:** Software engineering learners and practicing developers studying across desktop (`1280px+`), tablet (`768px`), and phone (`375px`) who want clear explanations, clean reading ergonomics, and hands-on coding without setup friction.
- **Primary action:** Read a lesson cleanly and advance through a module with saved progress, or run code/queries directly in a lab or playground.
- **Secondary action:** Practice interview questions by topic and search across tracks, modules, lessons, and labs.
- **Brand assets that exist:** Oxford Slate Blue (`#1E3A5F`), warm archival paper palette (`#FAF9F7`, `#F3F1EC`, `#E6E2DA`, `#171614`), Newsreader + Plus Jakarta Sans + JetBrains Mono fonts, `SuiteMark` geometric emblem, `63` populated modules across `15` curriculum tracks.
- **Tone:** Calm, authoritative, clear.
- **Reference feel:**
  1. **Avenpath (`LessonView` & `TopicView`):** Uncluttered single-column reading canvas (`max-w-[780px]`), subtle top reading progress line, collapsible lesson drawer instead of stacked cramped boxes, and focused Previous / Complete & Next controls.
  2. **Collate (`DESIGN_DIRECTION.md`):** Warm archival paper surfaces, crisp 1px hairlines instead of drop shadows, asymmetric editorial hierarchy, zero decorative gradients or left-striped boxes.
  3. **Stripe Docs / PostgreSQL Official Documentation:** Direct, concise section titles, honest callout boxes, clear code samples, zero colloquialisms.
- **Constraints:** Next.js App Router (`vinext` + Cloudflare Workers + D1), static HTML lesson files loaded cleanly with interactive offline widgets, WCAG AA contrast, zero horizontal overflow on `375px` viewports, no external CDNs inside lesson HTML files.
