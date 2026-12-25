export const READER_OVERRIDE_CSS = `
/* Shared Editorial Reader Override — Warm Archival Paper & Oxford Slate Handbook */
:root {
  --bg: #faf9f7 !important;
  --surface: #ffffff !important;
  --surface-muted: #f4f2ed !important;
  --surface-alt: #faf9f6 !important;
  --border: #ece8e0 !important;
  --border-strong: #d6d0c4 !important;
  --ink: #171614 !important;
  --ink-body: #26231f !important;
  --ink-muted: #575249 !important;
  --text: #171614 !important;
  --muted: #575249 !important;
  --accent: #1e3a5f !important;
  --accent-hover: #162c49 !important;
  --accent-soft: #eaf0f6 !important;
  --primary: #1e3a5f !important;
  --brand: #1e3a5f !important;
}

html.in-suite-reader,
html.in-suite-reader body {
  background: #ffffff !important;
  color: #26231f !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  font-size: 16.5px !important;
  line-height: 1.72 !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow-x: hidden !important;
  text-rendering: optimizeLegibility !important;
  -webkit-font-smoothing: antialiased !important;
}

/* Remove duplicate navigation chrome inside reader */
html.in-suite-reader .topbar,
html.in-suite-reader header.lesson-header .breadcrumb,
html.in-suite-reader nav.breadcrumb,
html.in-suite-reader .skip-link,
html.in-suite-reader .lesson-footer,
html.in-suite-reader footer.lesson-nav {
  display: none !important;
}

html.in-suite-reader main.container,
html.in-suite-reader .container,
html.in-suite-reader main.page-shell,
html.in-suite-reader .page-shell {
  max-width: 780px !important;
  width: 100% !important;
  margin: 0 auto !important;
  padding: 36px 28px 64px !important;
  box-sizing: border-box !important;
}

/* Calm editorial article header */
html.in-suite-reader .hero,
html.in-suite-reader header.lesson-header,
html.in-suite-reader .hub-header,
html.in-suite-reader header.hub-header {
  background: transparent !important;
  background-image: none !important;
  color: #171614 !important;
  border: none !important;
  border-bottom: 1px solid #ece8e0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 0 0 28px 0 !important;
  margin: 0 0 8px 0 !important;
}

html.in-suite-reader .hero-eyebrow,
html.in-suite-reader .hero-kicker,
html.in-suite-reader .hero-pill,
html.in-suite-reader .hero-tag,
html.in-suite-reader .section-tag,
html.in-suite-reader .lesson-badge,
html.in-suite-reader .lesson-eyebrow,
html.in-suite-reader .eyebrow,
html.in-suite-reader .topbar-badge {
  background: transparent !important;
  color: #1e3a5f !important;
  border: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  font-size: 0.72rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  margin-bottom: 12px !important;
  display: inline-block !important;
}

html.in-suite-reader .hero h1,
html.in-suite-reader header.lesson-header h1,
html.in-suite-reader h1 {
  font-family: "Newsreader", Georgia, "Times New Roman", serif !important;
  color: #171614 !important;
  font-size: clamp(2rem, 3.6vw, 2.5rem) !important;
  font-weight: 600 !important;
  letter-spacing: -0.025em !important;
  line-height: 1.15 !important;
  margin: 0 0 14px 0 !important;
}

html.in-suite-reader .hero p,
html.in-suite-reader header.lesson-header p,
html.in-suite-reader .hub-header p,
html.in-suite-reader header.hub-header p {
  color: #575249 !important;
  font-size: 1.05rem !important;
  line-height: 1.65 !important;
  max-width: 64ch !important;
  margin: 0 0 14px 0 !important;
}

html.in-suite-reader .hero-meta {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 8px !important;
  margin-top: 14px !important;
}

html.in-suite-reader .hero-chip,
html.in-suite-reader .meta-chip,
html.in-suite-reader .meta-pill,
html.in-suite-reader .nav-pill {
  background: #f4f2ed !important;
  color: #3d3932 !important;
  border: none !important;
  border-radius: 5px !important;
  font-size: 0.78rem !important;
  font-weight: 500 !important;
  padding: 4px 10px !important;
  text-decoration: none !important;
}

html.in-suite-reader .nav-pill:hover {
  background: #e6e2da !important;
  color: #171614 !important;
}

/* Continuous handbook sections — zero nested card boxes */
html.in-suite-reader section.card,
html.in-suite-reader section.section-card,
html.in-suite-reader article.card,
html.in-suite-reader main > .card,
html.in-suite-reader main > .section-card,
html.in-suite-reader .container > .card,
html.in-suite-reader .container > .section-card,
html.in-suite-reader .page-shell > .card,
html.in-suite-reader .page-shell > .section-card,
html.in-suite-reader .wrap > .card,
html.in-suite-reader .wrap > .section-card {
  background: transparent !important;
  background-image: none !important;
  color: #26231f !important;
  border: none !important;
  border-top: 1px solid #ece8e0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 32px 0 4px 0 !important;
  margin: 28px 0 0 0 !important;
}

/* Avoid double hairline directly under the lesson hero header or as the very first child */
html.in-suite-reader .hero + section.card,
html.in-suite-reader .hero + section.section-card,
html.in-suite-reader .hero + .card,
html.in-suite-reader .hero + .section-card,
html.in-suite-reader header.lesson-header + section.card,
html.in-suite-reader header.lesson-header + section.section-card,
html.in-suite-reader .hub-header + section.card,
html.in-suite-reader .hub-header + section.section-card,
html.in-suite-reader header.hub-header + section.card,
html.in-suite-reader header.hub-header + section.section-card,
html.in-suite-reader main > section.card:first-child,
html.in-suite-reader main > section.section-card:first-child,
html.in-suite-reader .container > section.card:first-child,
html.in-suite-reader .container > section.section-card:first-child,
html.in-suite-reader .page-shell > section.card:first-child,
html.in-suite-reader .page-shell > section.section-card:first-child {
  border-top: none !important;
  margin-top: 0 !important;
  padding-top: 24px !important;
}

/* Preserve clean restrained borders for smaller nested grid cards (not full prose sections) */
html.in-suite-reader .grid > .card,
html.in-suite-reader .cards > .card,
html.in-suite-reader .cards-grid > .card,
html.in-suite-reader .mini-grid > .card,
html.in-suite-reader .two-col > .card,
html.in-suite-reader .compare > .card,
html.in-suite-reader .mini-card {
  background: #faf9f6 !important;
  background-image: none !important;
  border: 1px solid #ece8e0 !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  padding: 18px 20px !important;
  margin: 0 !important;
}

html.in-suite-reader .mini-card h4 {
  color: #171614 !important;
  margin: 0 0 6px 0 !important;
}

html.in-suite-reader .mini-card p {
  color: #575249 !important;
  font-size: 0.94rem !important;
  line-height: 1.55 !important;
}

/* Clear typographic hierarchy — serif section titles, crisp sans subheads */
html.in-suite-reader h2 {
  font-family: "Newsreader", Georgia, "Times New Roman", serif !important;
  color: #171614 !important;
  font-size: 1.55rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.018em !important;
  line-height: 1.24 !important;
  border-bottom: none !important;
  padding-bottom: 0 !important;
  margin: 0 0 14px 0 !important;
}

html.in-suite-reader h3 {
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  color: #171614 !important;
  font-size: 1.125rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.01em !important;
  line-height: 1.35 !important;
  margin: 26px 0 10px 0 !important;
}

html.in-suite-reader h4 {
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  color: #171614 !important;
  font-size: 0.98rem !important;
  font-weight: 600 !important;
  line-height: 1.4 !important;
  margin: 18px 0 8px 0 !important;
}

html.in-suite-reader p {
  color: #26231f !important;
  margin: 0 0 14px 0 !important;
}

html.in-suite-reader main > section > p,
html.in-suite-reader .container > section > p,
html.in-suite-reader section.card > p,
html.in-suite-reader section.section-card > p,
html.in-suite-reader section.card > ul,
html.in-suite-reader section.section-card > ul,
html.in-suite-reader section.card > ol,
html.in-suite-reader section.section-card > ol {
  max-width: 68ch !important;
}

html.in-suite-reader li {
  color: #26231f !important;
  margin-bottom: 6px !important;
}

html.in-suite-reader ul,
html.in-suite-reader ol {
  padding-left: 1.35rem !important;
  margin: 0 0 16px 0 !important;
}

html.in-suite-reader strong {
  font-weight: 600 !important;
}

html.in-suite-reader p > strong,
html.in-suite-reader li > strong,
html.in-suite-reader td > strong,
html.in-suite-reader dd > strong {
  color: #171614 !important;
}

html.in-suite-reader a:not(.btn):not(.lab-btn):not(.tab-btn):not(.footer-btn):not(.nav-pill):not(.cta-link) {
  color: #1e3a5f !important;
  text-decoration-color: rgba(30, 58, 95, 0.35) !important;
  text-underline-offset: 2px !important;
}

html.in-suite-reader a:not(.btn):not(.lab-btn):not(.tab-btn):not(.footer-btn):not(.nav-pill):not(.cta-link):hover {
  text-decoration-color: #1e3a5f !important;
}

html.in-suite-reader a.cta-link {
  background: #1e3a5f !important;
  color: #ffffff !important;
  border-radius: 6px !important;
  text-decoration: none !important;
}

html.in-suite-reader a.cta-link:hover {
  background: #162c49 !important;
}

/* Calm left-accented callout boxes (no heavy 4-sided borders) */
html.in-suite-reader .analogy,
html.in-suite-reader .mental-model,
html.in-suite-reader .callout,
html.in-suite-reader .callout.analogy,
html.in-suite-reader .callout.tip,
html.in-suite-reader .tip,
html.in-suite-reader .info-box {
  background: #faf9f6 !important;
  background-image: none !important;
  border: none !important;
  border-left: 3px solid #1e3a5f !important;
  border-radius: 0 6px 6px 0 !important;
  box-shadow: none !important;
  padding: 14px 18px !important;
  margin: 20px 0 !important;
  color: #26231f !important;
  max-width: 68ch !important;
}

html.in-suite-reader .analogy p:last-child,
html.in-suite-reader .mental-model p:last-child,
html.in-suite-reader .callout p:last-child,
html.in-suite-reader .tip p:last-child,
html.in-suite-reader .info-box p:last-child,
html.in-suite-reader .warn p:last-child,
html.in-suite-reader .warn-box p:last-child,
html.in-suite-reader .warning-box p:last-child,
html.in-suite-reader .gotcha p:last-child,
html.in-suite-reader .danger-box p:last-child,
html.in-suite-reader .bad-box p:last-child,
html.in-suite-reader .success-box p:last-child {
  margin-bottom: 0 !important;
}

html.in-suite-reader .warn,
html.in-suite-reader .warn-box,
html.in-suite-reader .warning-box,
html.in-suite-reader .callout.warning,
html.in-suite-reader .gotcha {
  background: #fffbeb !important;
  background-image: none !important;
  border: none !important;
  border-left: 3px solid #b45309 !important;
  border-radius: 0 6px 6px 0 !important;
  box-shadow: none !important;
  padding: 14px 18px !important;
  margin: 20px 0 !important;
  color: #78350f !important;
  max-width: 68ch !important;
}

html.in-suite-reader .warn p,
html.in-suite-reader .warn-box p,
html.in-suite-reader .warning-box p,
html.in-suite-reader .callout.warning p,
html.in-suite-reader .gotcha p,
html.in-suite-reader .warn strong,
html.in-suite-reader .warning-box strong,
html.in-suite-reader .gotcha strong {
  color: #78350f !important;
}

html.in-suite-reader .danger-box,
html.in-suite-reader .bad-box,
html.in-suite-reader .callout.danger {
  background: #fef2f2 !important;
  background-image: none !important;
  border: none !important;
  border-left: 3px solid #b91c1c !important;
  border-radius: 0 6px 6px 0 !important;
  box-shadow: none !important;
  padding: 14px 18px !important;
  margin: 20px 0 !important;
  color: #7f1d1d !important;
  max-width: 68ch !important;
}

html.in-suite-reader .danger-box p,
html.in-suite-reader .bad-box p,
html.in-suite-reader .callout.danger p,
html.in-suite-reader .danger-box strong,
html.in-suite-reader .bad-box strong {
  color: #7f1d1d !important;
}

html.in-suite-reader .success-box {
  background: #ecfdf3 !important;
  background-image: none !important;
  border: none !important;
  border-left: 3px solid #15803d !important;
  border-radius: 0 6px 6px 0 !important;
  box-shadow: none !important;
  padding: 14px 18px !important;
  margin: 20px 0 !important;
  color: #14532d !important;
  max-width: 68ch !important;
}

html.in-suite-reader .success-box p,
html.in-suite-reader .success-box strong {
  color: #14532d !important;
}

/* Refined inline code pills — clean flat warm-paper tint, no heavy border */
html.in-suite-reader code {
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace !important;
  background: #f4f2ed !important;
  color: #1e293b !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 1.5px 5.5px !important;
  font-size: 0.86em !important;
  font-weight: 500 !important;
}

html.in-suite-reader .hero code,
html.in-suite-reader header.lesson-header code {
  background: #f4f2ed !important;
  color: #1e293b !important;
  border: none !important;
}

/* Sleek dark code blocks */
html.in-suite-reader pre {
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace !important;
  background: #16171a !important;
  color: #f1f0ec !important;
  border: 1px solid #26282e !important;
  border-radius: 8px !important;
  padding: 18px 20px !important;
  font-size: 13.5px !important;
  line-height: 1.62 !important;
  max-width: 100% !important;
  overflow-x: auto !important;
  box-shadow: none !important;
  margin: 18px 0 22px 0 !important;
}

html.in-suite-reader pre *,
html.in-suite-reader pre code {
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace !important;
  background: transparent !important;
  color: inherit !important;
  border: none !important;
  padding: 0 !important;
  font-size: inherit !important;
  font-weight: 400 !important;
}

/* Open editorial tables — bottom hairline dividers only, zero spreadsheet grid boxes */
html.in-suite-reader .table-wrap {
  max-width: 100% !important;
  overflow-x: auto !important;
  margin: 18px 0 22px 0 !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
}

html.in-suite-reader table {
  width: 100% !important;
  border-collapse: collapse !important;
  border: none !important;
  margin: 0 !important;
  font-size: 0.92rem !important;
  line-height: 1.55 !important;
  background: transparent !important;
}

html.in-suite-reader thead,
html.in-suite-reader thead tr {
  background: #faf9f6 !important;
  border: none !important;
}

html.in-suite-reader thead th,
html.in-suite-reader th {
  background: #faf9f6 !important;
  color: #575249 !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  letter-spacing: 0.04em !important;
  text-transform: uppercase !important;
  text-align: left !important;
  padding: 10px 14px !important;
  border: none !important;
  border-bottom: 1px solid #d6d0c4 !important;
  vertical-align: bottom !important;
}

html.in-suite-reader td {
  padding: 10px 14px !important;
  border: none !important;
  border-bottom: 1px solid #ece8e0 !important;
  color: #26231f !important;
  vertical-align: top !important;
}

html.in-suite-reader tbody tr:nth-child(even) {
  background: transparent !important;
}

html.in-suite-reader tbody tr:hover {
  background: #faf9f6 !important;
}

html.in-suite-reader tbody tr:last-child td {
  border-bottom: 1px solid #ece8e0 !important;
}

/* Interactive Exercise / Lab Panels & Controls — High-Contrast Warm Paper */
html.in-suite-reader .lab-box,
html.in-suite-reader .lab-panel,
html.in-suite-reader .demo-box,
html.in-suite-reader .demo {
  background: #faf9f6 !important;
  background-image: none !important;
  color: #171614 !important;
  border: 1px solid #e2ddd3 !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  padding: 22px 24px !important;
  margin: 22px 0 !important;
}

html.in-suite-reader .lab-header {
  border-bottom: 1px solid #e6e2da !important;
  padding-bottom: 10px !important;
  margin-bottom: 14px !important;
}

html.in-suite-reader .lab-header h2,
html.in-suite-reader .lab-header h3,
html.in-suite-reader .lab-title {
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  color: #171614 !important;
  font-size: 1rem !important;
  border-bottom: none !important;
  padding-bottom: 0 !important;
  margin: 0 !important;
  font-weight: 700 !important;
}

html.in-suite-reader .lab-panel p,
html.in-suite-reader .lab-box p,
html.in-suite-reader .demo p,
html.in-suite-reader .lab-desc {
  color: #3d3932 !important;
}

html.in-suite-reader label,
html.in-suite-reader .check-item,
html.in-suite-reader .check-item span {
  color: #26231f !important;
}

html.in-suite-reader .lab-control-group label,
html.in-suite-reader .lab-panel label,
html.in-suite-reader .lab-box label {
  color: #26231f !important;
}

html.in-suite-reader .lab-badge,
html.in-suite-reader .lab-tag {
  background: #eaf0f6 !important;
  color: #1e3a5f !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 3px 8px !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  letter-spacing: 0.04em !important;
  text-transform: uppercase !important;
}

html.in-suite-reader button.lab-btn,
html.in-suite-reader button.tab-btn,
html.in-suite-reader button.step-btn,
html.in-suite-reader button.choice-chip,
html.in-suite-reader button.btn-secondary,
html.in-suite-reader button.secondary,
html.in-suite-reader button.sec,
html.in-suite-reader button.btn-sec,
html.in-suite-reader button.btn-ghost,
html.in-suite-reader .lab-btn,
html.in-suite-reader .tab-btn,
html.in-suite-reader .step-btn,
html.in-suite-reader .choice-chip,
html.in-suite-reader .btn.secondary,
html.in-suite-reader .btn.sec,
html.in-suite-reader .btn.btn-sec,
html.in-suite-reader .btn.btn-ghost,
html.in-suite-reader .btn-secondary,
html.in-suite-reader .btn-ghost,
html.in-suite-reader .btn-sec,
html.in-suite-reader button[type="reset"] {
  background: #ffffff !important;
  background-color: #ffffff !important;
  background-image: none !important;
  color: #171614 !important;
  border: 1px solid #d2ccc0 !important;
  border-radius: 6px !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  font-weight: 600 !important;
  font-size: 0.875rem !important;
  min-height: 36px !important;
  cursor: pointer !important;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease !important;
}

html.in-suite-reader button.lab-btn:hover,
html.in-suite-reader button.tab-btn:hover,
html.in-suite-reader button.step-btn:hover,
html.in-suite-reader button.choice-chip:hover,
html.in-suite-reader button.btn-secondary:hover,
html.in-suite-reader button.secondary:hover,
html.in-suite-reader button.sec:hover,
html.in-suite-reader .lab-btn:hover,
html.in-suite-reader .tab-btn:hover,
html.in-suite-reader .step-btn:hover,
html.in-suite-reader .choice-chip:hover,
html.in-suite-reader .btn.secondary:hover,
html.in-suite-reader .btn.sec:hover,
html.in-suite-reader .btn.btn-sec:hover,
html.in-suite-reader .btn.btn-ghost:hover,
html.in-suite-reader .btn-secondary:hover,
html.in-suite-reader .btn-ghost:hover,
html.in-suite-reader button[type="reset"]:hover {
  background: #f3f1ec !important;
  background-color: #f3f1ec !important;
  color: #171614 !important;
  border-color: #1e3a5f !important;
}

html.in-suite-reader button.lab-btn.active,
html.in-suite-reader button.lab-btn.primary,
html.in-suite-reader button.tab-btn.active,
html.in-suite-reader button.step-btn.active,
html.in-suite-reader button.choice-chip.active,
html.in-suite-reader button.btn-primary,
html.in-suite-reader .lab-btn.active,
html.in-suite-reader .lab-btn.primary,
html.in-suite-reader .tab-btn.active,
html.in-suite-reader .step-btn.active,
html.in-suite-reader .choice-chip.active,
html.in-suite-reader .btn-primary,
html.in-suite-reader .btn-active,
html.in-suite-reader .btn-dark,
html.in-suite-reader button:not([class*="bg-"]):not([style*="background"]):not(.lab-btn):not(.tab-btn):not(.step-btn):not(.choice-chip):not(.btn-secondary):not(.btn-outline):not(.btn-danger):not(.btn-success):not(.btn-amber):not(.btn-gold):not(.btn-ghost):not(.btn-sec):not(.secondary):not(.sec):not(.opt-btn):not(.quiz-opt):not(.se-snippet-btn):not([type="reset"]):not(.btn),
html.in-suite-reader .btn:not(.secondary):not(.sec):not(.btn-sec):not(.btn-ghost):not(.btn-secondary):not(.btn-outline):not(.btn-danger):not(.btn-success):not(.btn-amber):not(.btn-gold):not(.lab-btn):not(.tab-btn):not(.step-btn):not(.choice-chip):not(.opt-btn):not(.quiz-opt) {
  background: #1e3a5f !important;
  background-color: #1e3a5f !important;
  background-image: none !important;
  color: #ffffff !important;
  border: 1px solid #1e3a5f !important;
  border-radius: 6px !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  min-height: 36px !important;
  cursor: pointer !important;
}

html.in-suite-reader button.lab-btn.active:hover,
html.in-suite-reader button.tab-btn.active:hover,
html.in-suite-reader .lab-btn.active:hover,
html.in-suite-reader .lab-btn.primary:hover,
html.in-suite-reader .tab-btn.active:hover,
html.in-suite-reader .btn-primary:hover,
html.in-suite-reader .btn-active:hover {
  background: #162c49 !important;
  background-color: #162c49 !important;
  color: #ffffff !important;
  border-color: #162c49 !important;
}

html.in-suite-reader button.btn-danger,
html.in-suite-reader .btn.btn-danger,
html.in-suite-reader .btn-danger {
  background: #fef2f2 !important;
  background-color: #fef2f2 !important;
  background-image: none !important;
  color: #991b1b !important;
  border: 1px solid #fecaca !important;
  border-radius: 6px !important;
}

html.in-suite-reader button.btn-success,
html.in-suite-reader .btn.btn-success,
html.in-suite-reader .btn-success {
  background: #ecfdf3 !important;
  background-color: #ecfdf3 !important;
  background-image: none !important;
  color: #166534 !important;
  border: 1px solid #bbf7d0 !important;
  border-radius: 6px !important;
}

html.in-suite-reader button.btn-amber,
html.in-suite-reader button.btn-gold,
html.in-suite-reader .btn.btn-amber,
html.in-suite-reader .btn.btn-gold,
html.in-suite-reader .btn-amber,
html.in-suite-reader .btn-gold {
  background: #fffbeb !important;
  background-color: #fffbeb !important;
  background-image: none !important;
  color: #92400e !important;
  border: 1px solid #fde68a !important;
  border-radius: 6px !important;
}

html.in-suite-reader textarea,
html.in-suite-reader select,
html.in-suite-reader input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),
html.in-suite-reader .lab-select,
html.in-suite-reader .lab-input,
html.in-suite-reader .lab-textarea,
html.in-suite-reader .controls input,
html.in-suite-reader .controls select,
html.in-suite-reader .controls textarea {
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  background: #ffffff !important;
  color: #171614 !important;
  border: 1px solid #d2ccc0 !important;
  border-radius: 6px !important;
  min-height: 38px !important;
  max-width: 100% !important;
}

html.in-suite-reader .lab-output {
  background: #ffffff !important;
  color: #171614 !important;
  border: 1px solid #ece8e0 !important;
  border-radius: 6px !important;
  padding: 16px !important;
}

html.in-suite-reader .lab-output h3,
html.in-suite-reader .lab-output h4,
html.in-suite-reader .lab-output strong {
  color: #171614 !important;
}

html.in-suite-reader .lab-step {
  background: #ffffff !important;
  color: #26231f !important;
  border: 1px solid #ece8e0 !important;
  border-radius: 6px !important;
  padding: 12px 14px !important;
}

html.in-suite-reader .lab-step-head {
  color: #171614 !important;
  font-weight: 700 !important;
}

html.in-suite-reader .lab-step p {
  color: #3d3932 !important;
}

html.in-suite-reader .check-item,
html.in-suite-reader .score-bar,
html.in-suite-reader .score-box,
html.in-suite-reader .metric-box,
html.in-suite-reader .stat-card,
html.in-suite-reader .stat-box,
html.in-suite-reader .viz-cell {
  background: #ffffff !important;
  color: #171614 !important;
  border: 1px solid #e6e2da !important;
  border-radius: 6px !important;
}

html.in-suite-reader .metric-label,
html.in-suite-reader .metric-sub,
html.in-suite-reader .stat-label {
  color: #575249 !important;
}

html.in-suite-reader .score-num,
html.in-suite-reader .metric-val,
html.in-suite-reader .stat-num {
  color: #1e3a5f !important;
}

html.in-suite-reader .bit-cell.on,
html.in-suite-reader .viz-cell.active,
html.in-suite-reader .viz-cell.highlight {
  background: #1e3a5f !important;
  color: #ffffff !important;
  border-color: #1e3a5f !important;
}

html.in-suite-reader .wrap {
  max-width: 780px !important;
  margin: 0 auto !important;
  padding: 28px 28px 56px !important;
}

html.in-suite-reader .wrap > header {
  border-bottom: 1px solid #ece8e0 !important;
  color: #171614 !important;
}

html.in-suite-reader .badge {
  background: #eaf0f6 !important;
  color: #1e3a5f !important;
  border: none !important;
  border-radius: 4px !important;
}

html.in-suite-reader .pill {
  background: #f4f2ed !important;
  color: #3d3932 !important;
  border: 1px solid #e6e2da !important;
}

html.in-suite-reader .pill strong {
  color: #171614 !important;
}

html.in-suite-reader .pill.active,
html.in-suite-reader .pill.solved {
  background: #1e3a5f !important;
  color: #ffffff !important;
  border-color: #1e3a5f !important;
}

html.in-suite-reader button.opt-btn,
html.in-suite-reader .opt-btn {
  background: #ffffff !important;
  background-color: #ffffff !important;
  color: #171614 !important;
  border: 1px solid #d2ccc0 !important;
  border-radius: 6px !important;
  transition: border-color 0.14s ease, background-color 0.14s ease !important;
}

html.in-suite-reader button.opt-btn:hover:not(:disabled),
html.in-suite-reader .opt-btn:hover:not(:disabled) {
  background: #f4f2ed !important;
  background-color: #f4f2ed !important;
  color: #171614 !important;
  border-color: #1e3a5f !important;
}

html.in-suite-reader button.opt-btn.correct,
html.in-suite-reader .opt-btn.correct {
  background: #ecfdf3 !important;
  background-color: #ecfdf3 !important;
  border-color: #bbf7d0 !important;
  color: #166534 !important;
}

html.in-suite-reader button.opt-btn.wrong,
html.in-suite-reader .opt-btn.wrong {
  background: #fef2f2 !important;
  background-color: #fef2f2 !important;
  border-color: #fecaca !important;
  color: #991b1b !important;
}

html.in-suite-reader .fb {
  border: none !important;
  border-left: 3px solid #d2ccc0 !important;
  border-radius: 0 6px 6px 0 !important;
}

html.in-suite-reader .fb.good {
  background: #ecfdf3 !important;
  border-left-color: #15803d !important;
  color: #166534 !important;
}

html.in-suite-reader .fb.bad {
  background: #fef2f2 !important;
  border-left-color: #b91c1c !important;
  color: #991b1b !important;
}

html.in-suite-reader .pass,
html.in-suite-reader .lint-ok {
  color: #166534 !important;
}

html.in-suite-reader .fail,
html.in-suite-reader .lint-err {
  color: #991b1b !important;
}

/* Terminal / Raw log containers stay high-contrast dark with crisp light text */
html.in-suite-reader .output-box,
html.in-suite-reader .output-panel,
html.in-suite-reader .log-box,
html.in-suite-reader .code-box,
html.in-suite-reader .terminal-screen,
html.in-suite-reader .diagram-box,
html.in-suite-reader .term-info {
  background: #16171a !important;
  color: #f1f0ec !important;
  border-radius: 8px !important;
  border: 1px solid #26282e !important;
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace !important;
}

html.in-suite-reader .output-box p,
html.in-suite-reader .output-box li,
html.in-suite-reader .output-box span,
html.in-suite-reader .output-panel p,
html.in-suite-reader .output-panel li,
html.in-suite-reader .output-panel span,
html.in-suite-reader .log-box p,
html.in-suite-reader .log-box li,
html.in-suite-reader .log-box span,
html.in-suite-reader .code-box p,
html.in-suite-reader .code-box li,
html.in-suite-reader .code-box span,
html.in-suite-reader .terminal-screen p,
html.in-suite-reader .terminal-screen span,
html.in-suite-reader .diagram-box p,
html.in-suite-reader .diagram-box span,
html.in-suite-reader .term-info p,
html.in-suite-reader .term-info span {
  color: #f1f0ec !important;
}

/* Semantic Tags & Pills — restrained flat tints */
html.in-suite-reader .tag,
html.in-suite-reader .tag-slate {
  background: #f4f2ed !important;
  color: #3d3932 !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 2px 7px !important;
  font-size: 0.78rem !important;
  font-weight: 600 !important;
}

html.in-suite-reader .tag-blue,
html.in-suite-reader .tag-violet {
  background: #eaf0f6 !important;
  color: #1e3a5f !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 2px 7px !important;
  font-size: 0.78rem !important;
  font-weight: 600 !important;
}

html.in-suite-reader .tag-green,
html.in-suite-reader .tag-good {
  background: #ecfdf3 !important;
  color: #166534 !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 2px 7px !important;
  font-size: 0.78rem !important;
  font-weight: 600 !important;
}

html.in-suite-reader .tag-amber {
  background: #fffbeb !important;
  color: #92400e !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 2px 7px !important;
  font-size: 0.78rem !important;
  font-weight: 600 !important;
}

html.in-suite-reader .tag-rose,
html.in-suite-reader .tag-bad {
  background: #fef2f2 !important;
  color: #991b1b !important;
  border: none !important;
  border-radius: 4px !important;
  padding: 2px 7px !important;
  font-size: 0.78rem !important;
  font-weight: 600 !important;
}

/* Inline Runnable Lesson Snippet Bar & Output Panel */
html.in-suite-reader .se-snippet-wrap {
  border: 1px solid #26282e !important;
  border-radius: 8px !important;
  overflow: hidden !important;
  margin: 18px 0 22px 0 !important;
  background: #16171a !important;
}

html.in-suite-reader .se-snippet-bar {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  padding: 7px 14px !important;
  background: #1f2126 !important;
  border-bottom: 1px solid #2e3138 !important;
}

html.in-suite-reader .se-snippet-badge {
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  color: #c9c4ba !important;
  text-transform: uppercase !important;
  letter-spacing: 0.05em !important;
}

html.in-suite-reader .se-snippet-actions {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
}

html.in-suite-reader .se-snippet-btn {
  min-height: 28px !important;
  padding: 3px 10px !important;
  border-radius: 5px !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  line-height: 1.2 !important;
  border: 1px solid #454952 !important;
  background: #16171a !important;
  color: #f1f0ec !important;
}

html.in-suite-reader .se-snippet-btn:hover {
  background: #2e3138 !important;
}

html.in-suite-reader .se-snippet-btn.se-snippet-run {
  background: #1e3a5f !important;
  border-color: #2c4f7c !important;
  color: #ffffff !important;
}

html.in-suite-reader .se-snippet-btn.se-snippet-run:hover {
  background: #254875 !important;
}

html.in-suite-reader .se-snippet-btn:disabled {
  opacity: 0.65 !important;
  cursor: wait !important;
}

html.in-suite-reader .se-snippet-wrap > pre {
  margin: 0 !important;
  border: none !important;
  border-radius: 0 !important;
}

html.in-suite-reader .se-snippet-output {
  background: #faf9f6 !important;
  border-top: 1px solid #e2ddd3 !important;
  padding: 12px 14px !important;
  color: #171614 !important;
}

html.in-suite-reader .se-snippet-output pre.se-snippet-log {
  background: #ffffff !important;
  color: #171614 !important;
  border: 1px solid #e6e2da !important;
  border-radius: 6px !important;
  padding: 10px 12px !important;
  margin: 0 !important;
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace !important;
  font-size: 12.5px !important;
  line-height: 1.55 !important;
  white-space: pre-wrap !important;
  max-height: 260px !important;
  overflow-y: auto !important;
}

html.in-suite-reader .se-snippet-output .se-snippet-log-error {
  color: #991b1b !important;
}

html.in-suite-reader .se-snippet-output .se-snippet-log-warn {
  color: #92400e !important;
}

html.in-suite-reader .se-snippet-output .se-snippet-note {
  font-size: 13px !important;
  color: #3d3932 !important;
  background: #ffffff !important;
  border: 1px solid #e6e2da !important;
  border-radius: 6px !important;
  padding: 10px 12px !important;
}

html.in-suite-reader .se-snippet-output iframe.se-snippet-frame {
  width: 100% !important;
  min-height: 180px !important;
  border: 1px solid #d2ccc0 !important;
  border-radius: 6px !important;
  background: #ffffff !important;
  display: block !important;
}

/* Ensure standalone Tailwind dark-slate arcade panels match readable warm-paper contrast */
html.in-suite-reader body.bg-slate-950 {
  background: #ffffff !important;
  color: #171614 !important;
}

html.in-suite-reader section.bg-slate-900,
html.in-suite-reader div.rounded-xl.bg-slate-900,
html.in-suite-reader div.rounded-2xl.bg-slate-900 {
  background: #faf9f6 !important;
  border: 1px solid #d2ccc0 !important;
  color: #171614 !important;
}

html.in-suite-reader body.bg-slate-950 p,
html.in-suite-reader body.bg-slate-950 span:not([class*="bg-"]),
html.in-suite-reader body.bg-slate-950 h2,
html.in-suite-reader body.bg-slate-950 h3 {
  color: #171614 !important;
}

html.in-suite-reader body.bg-slate-950 input.bg-slate-950 {
  background: #ffffff !important;
  color: #171614 !important;
  border-color: #d2ccc0 !important;
}

html.in-suite-reader body.bg-slate-950 button.bg-slate-800 {
  background: #f4f2ed !important;
  color: #171614 !important;
  border: 1px solid #d2ccc0 !important;
}

/* CSS/React/Tailwind Demo Surfaces, Badges & Active Code Lines */
html.in-suite-reader .has-card,
html.in-suite-reader .rel-card,
html.in-suite-reader .g-tile,
html.in-suite-reader .sg-card,
html.in-suite-reader .sticky-box,
html.in-suite-reader .cq-shell,
html.in-suite-reader .cq-card {
  background: #ffffff !important;
  background-color: #ffffff !important;
  color: #171614 !important;
  border: 1px solid #d2ccc0 !important;
}

html.in-suite-reader .sg-foot {
  border-top: 1px solid #ece8e0 !important;
  color: #1e3a5f !important;
  font-weight: 600 !important;
}

html.in-suite-reader .code-line.active-line,
html.in-suite-reader .code-line.active-line * {
  background: #1e3a5f !important;
  background-color: #1e3a5f !important;
  color: #ffffff !important;
}

html.in-suite-reader [style*="background:#10b981"],
html.in-suite-reader [style*="background: #10b981"],
html.in-suite-reader [style*="background-color:#10b981"],
html.in-suite-reader [style*="background-color: #10b981"] {
  background: #047857 !important;
  background-color: #047857 !important;
  color: #ffffff !important;
}

html.in-suite-reader .bg-sky-50 { background-color: #f0f9ff !important; color: #171614 !important; }
html.in-suite-reader .bg-sky-100 { background-color: #e0f2fe !important; color: #171614 !important; }
html.in-suite-reader .bg-sky-200 { background-color: #bae6fd !important; color: #171614 !important; }
html.in-suite-reader .bg-sky-300 { background-color: #7dd3fc !important; color: #171614 !important; }
html.in-suite-reader .bg-sky-400 { background-color: #38bdf8 !important; color: #171614 !important; }
html.in-suite-reader .bg-sky-500 { background-color: #0284c7 !important; color: #ffffff !important; }
html.in-suite-reader .bg-sky-600 { background-color: #0369a1 !important; color: #ffffff !important; }
html.in-suite-reader .bg-sky-700 { background-color: #0369a1 !important; color: #ffffff !important; }
html.in-suite-reader .bg-sky-800 { background-color: #075985 !important; color: #ffffff !important; }
html.in-suite-reader .bg-sky-900 { background-color: #0c4a6e !important; color: #ffffff !important; }
html.in-suite-reader .bg-sky-950 { background-color: #082f49 !important; color: #ffffff !important; }
html.in-suite-reader .bg-linear-to-r { background-image: linear-gradient(to right, #4f46e5, #9333ea, #db2777) !important; }
html.in-suite-reader .bg-radial { background-image: radial-gradient(circle, #f59e0b, #ea580c, #be123c) !important; }
html.in-suite-reader .bg-conic { background-image: conic-gradient(from 0deg, #0ea5e9, #10b981, #0ea5e9) !important; }
html.in-suite-reader .bg-clip-text.text-transparent { -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; }
html.in-suite-reader .bg-indigo-600 { background-color: #4338ca !important; color: #ffffff !important; }
html.in-suite-reader .bg-emerald-600 { background-color: #047857 !important; color: #ffffff !important; }
html.in-suite-reader .bg-teal-600 { background-color: #0f766e !important; color: #ffffff !important; }
html.in-suite-reader .bg-violet-600 { background-color: #6d28d9 !important; color: #ffffff !important; }
html.in-suite-reader .bg-rose-500 { background-color: #be123c !important; color: #ffffff !important; }
html.in-suite-reader .bg-slate-900 { background-color: #171614 !important; color: #ffffff !important; }
html.in-suite-reader .bg-slate-200 { background-color: #e6e2da !important; color: #171614 !important; }
html.in-suite-reader .bg-indigo-100 { background-color: #eaf0f6 !important; color: #1e3a5f !important; }
html.in-suite-reader .text-indigo-800 { color: #1e3a5f !important; }
html.in-suite-reader .text-indigo-700 { color: #1e3a5f !important; }
html.in-suite-reader .text-slate-800,
html.in-suite-reader .text-slate-900 { color: #171614 !important; }
html.in-suite-reader .text-slate-600,
html.in-suite-reader .text-slate-700 { color: #3d3932 !important; }
html.in-suite-reader .border-slate-200 { border-color: #ece8e0 !important; }
html.in-suite-reader .border-indigo-400 { border-color: #1e3a5f !important; }
html.in-suite-reader .text-white { color: #ffffff !important; }

@media (max-width: 680px) {
  html.in-suite-reader main.container,
  html.in-suite-reader .container,
  html.in-suite-reader main.page-shell,
  html.in-suite-reader .page-shell,
  html.in-suite-reader .wrap {
    padding: 20px 16px 40px !important;
  }
  html.in-suite-reader section.card,
  html.in-suite-reader section.section-card,
  html.in-suite-reader article.card,
  html.in-suite-reader main > .card,
  html.in-suite-reader main > .section-card {
    padding: 24px 0 4px 0 !important;
    margin-top: 20px !important;
  }
  html.in-suite-reader .lab-box,
  html.in-suite-reader .lab-panel,
  html.in-suite-reader .demo-box,
  html.in-suite-reader .demo {
    padding: 16px !important;
  }
  html.in-suite-reader table {
    display: block !important;
    max-width: 100% !important;
    overflow-x: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }
  html.in-suite-reader .controls,
  html.in-suite-reader .lab-controls {
    flex-direction: column !important;
    align-items: stretch !important;
  }
  html.in-suite-reader .controls label {
    width: 100% !important;
  }
}
`;
