# CSS — 100% Official MDN & W3C Specifications Coverage Audit (Baseline 2025/2026)

| Official MDN / W3C CSS Area | Covered In | Live Demo | Status |
|---|---|---|---|
| Syntax, Combinators, Attribute Selectors, Pseudo-Classes (`:is`, `:where`, `:not`, `:has`, `:focus-visible`, `:user-invalid`), Pseudo-Elements | `01 — Core Lessons/1. syntaxSelectorsAndPseudo.html` | Live `:has(input:checked)` + `:focus-visible` | 100% |
| Cascade, Specificity, Inheritance, Global Keywords, Cascade Layers (`@layer`) & `@scope` | `01 — Core Lessons/2. cascadeSpecificityInheritanceAndLayers.html` | Live `@layer` beats `#id.super.specific` | 100% |
| Box Model, `border-box`, Margin Collapse, `overflow: clip`, `aspect-ratio`, Units (`rem`, `ch`, `svh`/`lvh`/`dvh`, `cqi`), `clamp()`, Logical Properties | `01 — Core Lessons/3. boxModelUnitsAndLogicalProperties.html` | Live `content-box` vs `border-box` | 100% |
| Typography (`text-wrap: balance`, unitless `line-height`, `font-display`), Modern Colors (`oklch()`, `color-mix()`, `light-dark()`, relative color), Gradients, `backdrop-filter`, Shadows | `01 — Core Lessons/4. typographyColorsAndBackgrounds.html` | Live `oklch()`/`color-mix()` + frosted glass | 100% |
| Display, `position` (`relative`/`absolute`/`fixed`/`sticky`), Stacking Contexts (`isolation: isolate`), CSS Anchor Positioning | `01 — Core Lessons/5. displayPositioningAndStacking.html` | Live `sticky` scroll box + `absolute` badge | 100% |
| Flexbox (Main/Cross Axes, `flex`, `gap`, `min-width: 0` fix, `order` a11y warning) | `01 — Core Lessons/6. flexboxMastery.html` | Live interactive Flexbox axis playground | 100% |
| CSS Grid (`fr`, `auto-fit`/`minmax()`, named areas, `place-items`) & Subgrid (`grid-template-rows: subgrid`) | `01 — Core Lessons/7. cssGridAndSubgrid.html` | Live auto-fit grid + live `subgrid` cards | 100% |
| Responsive Design, Range Media Queries, User Preferences (`prefers-reduced-motion`, `forced-colors`), Container Queries (`@container`, `cqi`) | `01 — Core Lessons/8. responsiveDesignAndContainerQueries.html` | Live resizable `@container` query card | 100% |
| Transforms (`translate`/`scale`/`rotate`), Transitions, `@starting-style`, `allow-discrete`, `@keyframes`, Scroll-Driven Animations, View Transitions | `01 — Core Lessons/9. transformsTransitionsAnimationsAndViewTransitions.html` | Live compositor hover + reduced-motion pulse | 100% |
| Custom Properties (`--var`), Typed `@property`, Native Nesting (`&`), `@layer` Architecture, `content-visibility`, Containment & DevTools Debugging | `01 — Core Lessons/10. customPropertiesNestingArchitectureAndPerf.html` | Live animated `@property --grad-angle` + `&` nesting | 100% |
| Interactive Offline CSS Arcade (20-Q Quiz + 10-Level Bug-Hunt + 5-Level Live Computed-Style Builder) | `02 — Practice & Challenges/interactive-css-challenges.html` | Live computed-style checker | 100% |
| 200 CSS Interview Questions & Answers (Q1–100 Basic + Q101–200 Advanced) | `03 — Interview Prep/1. CSSInterviewBasic.js` & `2. CSSInterviewAdvanced.js` | Verified in Node | 100% |
