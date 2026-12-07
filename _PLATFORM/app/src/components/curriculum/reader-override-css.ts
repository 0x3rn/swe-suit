export const READER_OVERRIDE_CSS = `
/* Shared Editorial Reader Override — Collate Warm Paper & Oxford Slate (Avenpath Reading Flow) */
:root {
  --bg: #faf9f7 !important;
  --surface: #ffffff !important;
  --surface-muted: #f3f1ec !important;
  --surface-alt: #faf9f7 !important;
  --border: #e6e2da !important;
  --border-strong: #d2ccc0 !important;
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
  color: #171614 !important;
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  font-size: 16px !important;
  line-height: 1.7 !important;
  margin: 0 !important;
  padding: 0 !important;
  overflow-x: hidden !important;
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
html.in-suite-reader .container {
  max-width: 820px !important;
  width: 100% !important;
  margin: 0 auto !important;
  padding: 28px 24px 44px !important;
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
  border-bottom: 1px solid #e6e2da !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  padding: 4px 0 24px 0 !important;
  margin: 0 0 28px 0 !important;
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
  font-size: 0.75rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  margin-bottom: 10px !important;
  display: inline-block !important;
}

html.in-suite-reader .hero h1,
html.in-suite-reader header.lesson-header h1,
html.in-suite-reader h1 {
  font-family: "Newsreader", Georgia, "Times New Roman", serif !important;
  color: #171614 !important;
  font-size: clamp(1.75rem, 3.2vw, 2.45rem) !important;
  font-weight: 600 !important;
  letter-spacing: -0.02em !important;
  line-height: 1.18 !important;
  margin: 0 0 12px 0 !important;
}

html.in-suite-reader .hero p,
html.in-suite-reader header.lesson-header p,
html.in-suite-reader .hub-header p,
html.in-suite-reader header.hub-header p {
  color: #575249 !important;
  font-size: 1.05rem !important;
  line-height: 1.6 !important;
  max-width: 68ch !important;
  margin: 0 0 12px 0 !important;
}

html.in-suite-reader .hero code,
html.in-suite-reader header.lesson-header code {
  background: #f3f1ec !important;
  color: #171614 !important;
  border: 1px solid #e6e2da !important;
}

html.in-suite-reader .hero-chip,
html.in-suite-reader .meta-chip,
html.in-suite-reader .meta-pill,
html.in-suite-reader .nav-pill {
  background: #f3f1ec !important;
  color: #3d3932 !important;
  border: 1px solid #e6e2da !important;
  border-radius: 6px !important;
  font-size: 0.78rem !important;
  font-weight: 600 !important;
  padding: 3px 9px !important;
  text-decoration: none !important;
}

html.in-suite-reader .nav-pill:hover {
  background: #e6e2da !important;
  color: #171614 !important;
}

/* Calm editorial sections */
html.in-suite-reader .card,
html.in-suite-reader .section-card {
  background: #ffffff !important;
  background-image: none !important;
  color: #26231f !important;
  border: 1px solid #e6e2da !important;
  border-radius: 10px !important;
  box-shadow: none !important;
  padding: 24px 26px !important;
  margin: 0 0 24px 0 !important;
}

html.in-suite-reader h2 {
  font-family: "Newsreader", Georgia, "Times New Roman", serif !important;
  color: #171614 !important;
  font-size: 1.45rem !important;
  font-weight: 600 !important;
  border-bottom: 1px solid #e6e2da !important;
  padding-bottom: 8px !important;
  margin: 0 0 14px 0 !important;
}

html.in-suite-reader h3,
html.in-suite-reader h4 {
  color: #171614 !important;
  font-weight: 600 !important;
}

html.in-suite-reader p,
html.in-suite-reader li {
  color: #26231f !important;
}

html.in-suite-reader a:not(.btn):not(.lab-btn):not(.tab-btn):not(.footer-btn):not(.nav-pill):not(.cta-link) {
  color: #1e3a5f !important;
}

html.in-suite-reader a.cta-link {
  background: #1e3a5f !important;
  color: #ffffff !important;
}

/* Uniform 1px bordered callout boxes in Collate palette */
html.in-suite-reader .analogy,
html.in-suite-reader .mental-model,
html.in-suite-reader .callout,
html.in-suite-reader .callout.analogy,
html.in-suite-reader .callout.tip,
html.in-suite-reader .tip,
html.in-suite-reader .info-box {
  background: #faf9f7 !important;
  background-image: none !important;
  border: 1px solid #d2ccc0 !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  padding: 16px 18px !important;
  color: #26231f !important;
}

html.in-suite-reader .warn,
html.in-suite-reader .warn-box,
html.in-suite-reader .warning-box,
html.in-suite-reader .callout.warning,
html.in-suite-reader .gotcha {
  background: #fffbeb !important;
  background-image: none !important;
  border: 1px solid #fde68a !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  padding: 16px 18px !important;
  color: #78350f !important;
}

html.in-suite-reader .warn p,
html.in-suite-reader .warn-box p,
html.in-suite-reader .warning-box p,
html.in-suite-reader .callout.warning p,
html.in-suite-reader .gotcha p {
  color: #78350f !important;
}

html.in-suite-reader .danger-box,
html.in-suite-reader .bad-box,
html.in-suite-reader .callout.danger {
  background: #fef2f2 !important;
  background-image: none !important;
  border: 1px solid #fecaca !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  padding: 16px 18px !important;
  color: #7f1d1d !important;
}

html.in-suite-reader .danger-box p,
html.in-suite-reader .bad-box p,
html.in-suite-reader .callout.danger p {
  color: #7f1d1d !important;
}

html.in-suite-reader .success-box {
  background: #ecfdf3 !important;
  background-image: none !important;
  border: 1px solid #bbf7d0 !important;
  border-radius: 8px !important;
  box-shadow: none !important;
  padding: 16px 18px !important;
  color: #14532d !important;
}

html.in-suite-reader .success-box p {
  color: #14532d !important;
}

html.in-suite-reader code {
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace !important;
  background: #f3f1ec !important;
  color: #171614 !important;
  border: 1px solid #e6e2da !important;
  border-radius: 5px !important;
  padding: 1px 5px !important;
  font-size: 0.88em !important;
}

html.in-suite-reader pre {
  background: #171614 !important;
  color: #f3f1ec !important;
  border: 1px solid #26231f !important;
  border-radius: 8px !important;
  padding: 16px 18px !important;
  max-width: 100% !important;
  overflow-x: auto !important;
  box-shadow: none !important;
}

html.in-suite-reader pre *,
html.in-suite-reader pre code {
  background: transparent !important;
  color: inherit !important;
  border: none !important;
  padding: 0 !important;
}

html.in-suite-reader .mini-card {
  background: #faf9f7 !important;
  background-image: none !important;
  border: 1px solid #e6e2da !important;
  border-radius: 8px !important;
  box-shadow: none !important;
}

html.in-suite-reader .mini-card h4 {
  color: #171614 !important;
}

html.in-suite-reader .mini-card p {
  color: #575249 !important;
}

/* Interactive Exercise / Lab Panels & Controls — Strict High-Contrast Collate */
html.in-suite-reader .lab-box,
html.in-suite-reader .lab-panel,
html.in-suite-reader .demo-box,
html.in-suite-reader .demo {
  background: #faf9f7 !important;
  background-image: none !important;
  color: #171614 !important;
  border: 1px solid #d2ccc0 !important;
  border-radius: 10px !important;
  box-shadow: none !important;
  padding: 20px 22px !important;
}

html.in-suite-reader .lab-header {
  border-bottom: 1px solid #e6e2da !important;
  padding-bottom: 10px !important;
  margin-bottom: 12px !important;
}

html.in-suite-reader .lab-header h2,
html.in-suite-reader .lab-header h3,
html.in-suite-reader .lab-title {
  color: #171614 !important;
  border-bottom: none !important;
  padding-bottom: 0 !important;
  margin: 0 !important;
  font-weight: 700 !important;
}

html.in-suite-reader .lab-panel p,
html.in-suite-reader .lab-box p,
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
  border: 1px solid #bfdbfe !important;
  border-radius: 6px !important;
  padding: 3px 9px !important;
  font-weight: 600 !important;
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
  font-weight: 600 !important;
  min-height: 36px !important;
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
  min-height: 36px !important;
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
  border: 1px solid #e6e2da !important;
  border-radius: 8px !important;
  padding: 16px !important;
}

html.in-suite-reader .lab-output h3,
html.in-suite-reader .lab-output h4,
html.in-suite-reader .lab-output strong {
  color: #171614 !important;
}

html.in-suite-reader .lab-step {
  background: #faf9f7 !important;
  color: #26231f !important;
  border: 1px solid #e6e2da !important;
  border-radius: 8px !important;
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
  max-width: 820px !important;
  padding: 20px 20px 44px !important;
}

html.in-suite-reader .wrap > header {
  border-bottom: 1px solid #e6e2da !important;
  color: #171614 !important;
}

html.in-suite-reader .badge {
  background: #eaf0f6 !important;
  color: #1e3a5f !important;
  border: 1px solid #bfdbfe !important;
}

html.in-suite-reader .pill {
  background: #f3f1ec !important;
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
  border-radius: 8px !important;
  transition: border-color 0.14s ease, background-color 0.14s ease !important;
}

html.in-suite-reader button.opt-btn:hover:not(:disabled),
html.in-suite-reader .opt-btn:hover:not(:disabled) {
  background: #f3f1ec !important;
  background-color: #f3f1ec !important;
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
  border: 1px solid #d2ccc0 !important;
  border-radius: 8px !important;
}

html.in-suite-reader .fb.good {
  background: #ecfdf3 !important;
  border-color: #bbf7d0 !important;
  color: #166534 !important;
}

html.in-suite-reader .fb.bad {
  background: #fef2f2 !important;
  border-color: #fecaca !important;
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
  background: #171614 !important;
  color: #f3f1ec !important;
  border-radius: 8px !important;
  border: 1px solid #26231f !important;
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
  color: #f3f1ec !important;
}

/* Semantic Tags & Pills in Collate Palette */
html.in-suite-reader .tag,
html.in-suite-reader .tag-slate {
  background: #f3f1ec !important;
  color: #3d3932 !important;
  border: 1px solid #e6e2da !important;
  border-radius: 6px !important;
}

html.in-suite-reader .tag-blue,
html.in-suite-reader .tag-violet {
  background: #eaf0f6 !important;
  color: #1e3a5f !important;
  border: 1px solid #bfdbfe !important;
  border-radius: 6px !important;
}

html.in-suite-reader .tag-green,
html.in-suite-reader .tag-good {
  background: #ecfdf3 !important;
  color: #166534 !important;
  border: 1px solid #bbf7d0 !important;
  border-radius: 6px !important;
}

html.in-suite-reader .tag-amber {
  background: #fffbeb !important;
  color: #92400e !important;
  border: 1px solid #fde68a !important;
  border-radius: 6px !important;
}

html.in-suite-reader .tag-rose,
html.in-suite-reader .tag-bad {
  background: #fef2f2 !important;
  color: #991b1b !important;
  border: 1px solid #fecaca !important;
  border-radius: 6px !important;
}

/* Tables */
html.in-suite-reader .table-wrap {
  max-width: 100% !important;
  overflow-x: auto !important;
}

html.in-suite-reader thead,
html.in-suite-reader thead th,
html.in-suite-reader th {
  background: #f3f1ec !important;
  color: #171614 !important;
  border-bottom: 1px solid #d2ccc0 !important;
}

html.in-suite-reader td {
  border-bottom: 1px solid #e6e2da !important;
  color: #26231f !important;
}

html.in-suite-reader tbody tr:nth-child(even) {
  background: #faf9f7 !important;
}

html.in-suite-reader tbody tr:hover {
  background: #f3f1ec !important;
}

/* Inline Runnable Lesson Snippet Bar & Output Panel */
html.in-suite-reader .se-snippet-wrap {
  border: 1px solid #26231f !important;
  border-radius: 8px !important;
  overflow: hidden !important;
  margin: 14px 0 18px 0 !important;
  background: #171614 !important;
}

html.in-suite-reader .se-snippet-bar {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  padding: 7px 12px !important;
  background: #26231f !important;
  border-bottom: 1px solid #3d3932 !important;
}

html.in-suite-reader .se-snippet-badge {
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  color: #d2ccc0 !important;
  text-transform: uppercase !important;
  letter-spacing: 0.04em !important;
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
  font-size: 12px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  line-height: 1.2 !important;
  border: 1px solid #4f4b43 !important;
  background: #171614 !important;
  color: #f3f1ec !important;
}

html.in-suite-reader .se-snippet-btn:hover {
  background: #3d3932 !important;
}

html.in-suite-reader .se-snippet-btn.se-snippet-run {
  background: #1e3a5f !important;
  border-color: #2c4f7c !important;
  color: #ffffff !important;
}

html.in-suite-reader .se-snippet-btn.se-snippet-run:hover {
  background: #162c49 !important;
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
  background: #faf9f7 !important;
  border-top: 1px solid #d2ccc0 !important;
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
  font-family: ui-monospace, "Cascadia Code", Consolas, monospace !important;
  font-size: 12.5px !important;
  line-height: 1.5 !important;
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

/* Ensure standalone Tailwind dark-slate arcade panels match readable Collate contrast */
html.in-suite-reader body.bg-slate-950 {
  background: #ffffff !important;
  color: #171614 !important;
}

html.in-suite-reader section.bg-slate-900,
html.in-suite-reader div.rounded-xl.bg-slate-900,
html.in-suite-reader div.rounded-2xl.bg-slate-900 {
  background: #faf9f7 !important;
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
  background: #f3f1ec !important;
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
  border-top: 1px solid #e6e2da !important;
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
html.in-suite-reader .border-slate-200 { border-color: #e6e2da !important; }
html.in-suite-reader .border-indigo-400 { border-color: #1e3a5f !important; }
html.in-suite-reader .text-white { color: #ffffff !important; }

@media (max-width: 680px) {
  html.in-suite-reader main.container,
  html.in-suite-reader .container {
    padding: 18px 14px 32px !important;
  }
  html.in-suite-reader .card,
  html.in-suite-reader .section-card {
    padding: 18px 16px !important;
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
