# CSS Module — Content Audit

Scope: foundational through intermediate CSS as used in application interfaces:
selectors, the cascade, box model and units, typography and colour, layout,
responsive and container queries, animation, and style-sheet architecture. This
audit records what the module teaches, which documentation areas it covers, what
it deliberately omits, and what was checked. It is a coverage map, not a claim of
complete coverage.

Reference documents:

- MDN CSS reference: https://developer.mozilla.org/en-US/docs/Web/CSS
  (checked 7 December 2026).
- CSS Working Group specifications: https://www.w3.org/Style/CSS/current-work
- Selectors Level 4: https://www.w3.org/TR/selectors-4/
- CSS Cascade 5: https://www.w3.org/TR/css-cascade-5/
- CSS Values and Units 4: https://www.w3.org/TR/css-values-4/
- CSS Logical Properties 1: https://www.w3.org/TR/css-logical-1/
- CSS Color 4: https://www.w3.org/TR/css-color-4/
- CSS Flexbox 1: https://www.w3.org/TR/css-flexbox-1/
- CSS Grid 2: https://www.w3.org/TR/css-grid-2/
- CSS Containment 3: https://www.w3.org/TR/css-contain-3/
- CSS Anchor Positioning 1: https://www.w3.org/TR/css-anchor-position-1/
- CSS View Transitions 1: https://www.w3.org/TR/css-view-transitions-1/
- WCAG 2.2: https://www.w3.org/TR/WCAG22/

Status values:

- **Covered** — taught with examples, failure modes, and references.
- **Partial** — the main mechanism is taught, but a named subtopic is missing.
- **Described** — named and explained, but not exercised or dependent on limited
  browser support.
- **Out of scope** — deliberately excluded and covered elsewhere or by reference.

## Coverage matrix

| Area (official documentation) | Status | Lessons | Notes |
| --- | --- | --- | --- |
| Selectors and specificity | Covered | 1, 2 | Simple and compound selectors, combinators, functional pseudo-classes, pseudo-elements; `:is()`/`:where()` specificity. |
| Cascade, inheritance, layers, and scope | Covered | 2 | Origin and importance order, layer order, specificity comparison, inheritance keywords, `@scope` proximity. |
| Box model and overflow | Covered | 3 | Content/padding/border/margin, `box-sizing`, margin collapse, overflow and clipping. |
| Values, units, and math functions | Covered | 3 | Absolute, font-relative, viewport, and container units; `calc()`, `min()`, `max()`, `clamp()`. |
| Logical properties | Covered | 3 | Inline and block axes, logical margins, padding, insets, and sizing. |
| Typography and text layout | Covered | 4 | Font selection, `font-display`, unitless line height, `text-wrap`, line clamping, `max-inline-size`. |
| Colour | Covered | 4 | sRGB syntaxes, modern spaces including OKLCH, `color-mix()`, relative colour, `light-dark()`, gamut caveats, contrast. |
| Backgrounds and gradients | Covered | 4 | Layered backgrounds, linear/radial/conic gradients, interpolation space, image-backed text legibility. |
| Borders, outlines, and shadows | Partial | 3, 4 | Border width and colour appear in the box model; shadow and backdrop effects are covered, but border styles, radius patterns, and outline design are not a standalone topic. |
| Display and formatting contexts | Covered | 5 | Block, inline, inline-block, flex, grid, none, contents; flow-root. |
| Positioning and stacking | Covered | 5 | Five `position` values, containing blocks, stacking contexts, `isolation`, top layer. |
| Anchor positioning | Described | 5 | Syntax and fallback described; support caveats named. |
| Flexbox | Covered | 6 | Axes, alignment, `flex` shorthand, auto minimum size, wrapping, gaps, ordering and its accessibility warning. |
| Grid and subgrid | Covered | 7 | Tracks, `fr`, `minmax()`, `auto-fit`, placement, alignment, subgrid. |
| Responsive design and media queries | Covered | 8 | Viewport, range syntax, mobile-first breakpoints, fluid sizing, user preferences, `forced-colors`. |
| Container queries | Covered | 8 | `container-type`, `@container`, container units, resizable demonstration. |
| Transforms, transitions, and keyframes | Covered | 9 | Transform functions, transition timing, keyframes, compositor vs layout cost. |
| Scroll-driven animations | Described | 9 | Timeline syntax and fallback described; support varies by engine. |
| View transitions | Described | 9 | Same-document and cross-document transitions described; support varies. |
| Custom properties and `@property` | Covered | 10 | Inheritance, fallbacks, typed properties, animation of registered properties. |
| Native nesting | Covered | 10 | `&` nesting, specificity semantics, nesting at-rules. |
| Architecture, containment, and performance | Covered | 10 | Layer architecture, tokens, `content-visibility`, containment, debugging. |
| Table layout and styling | Out of scope | — | Not taught; the HTML module covers table semantics. |
| Multi-column layout, scroll snap, and scrollbar styling | Out of scope | — | Useful but outside the module's progression. |
| Paged media and print style sheets | Out of scope | — | `@page` and page breaks are not covered. |
| Houdini APIs | Out of scope | — | Paint and layout worklets are not covered. |
| Preprocessor languages and CSS-in-JS | Out of scope | — | The module covers the CSS language, not a toolchain or library. |
| CSSOM and the Web Animations API | Out of scope | — | Scripting CSS is covered in the DOM and Web APIs modules. |
| Form-control theming (`accent-color`, `field-sizing`) | Out of scope | — | Only mentioned incidentally, not taught. |

## Accuracy corrections made during the rebuild

The rebuilt lessons replace the earlier tutorial narration. The corrections below
are visible in the lesson text and are consistent with the references above:

- The earlier claim that colours at equal `oklch()` lightness have the same
  brightness and contrast was replaced with the precise model: OKLab is designed
  for perceptual uniformity, equal `L` values look close in lightness, but
  contrast still depends on hue, chroma, surrounding colours, opacity, and
  overlays. Out-of-gamut mapping is engine-dependent.
- Inline styles were described as beating selectors and being overridden only by
  `!important`; the lesson now states that style-attribute declarations are
  applied after author style sheets and are never compared by specificity, while
  an important author declaration can override them.
- The cascade order was expanded to include origin and importance, transitions,
  user and user-agent important declarations, and the reversal of layer order
  for important declarations.
- Specificity comparison is stated lexicographically, not as a single decimal
  score; `:is()` takes its most specific argument and `:where()` contributes
  zero specificity.
- The unitless `line-height` rule is now explained through inheritance: a fixed
  pixel value inherits literally, while a number is inherited as a multiplier.
- `@scope` now includes the scoping-proximity cascade step, the `to` limit, and
  a support note.
- Scroll-driven animations and view transitions now include support caveats and
  require a readable static state when the feature is unavailable.
- The previous percentage-complete framing was removed from the module overview
  and this audit. Coverage is now scoped in the table above.

## Verification steps

1. Ran both interview banks with Node.js. Each printed 100 loaded entries:

   ```powershell
   node "03 — Interview Prep/1. CSSInterviewBasic.js"
   node "03 — Interview Prep/2. CSSInterviewAdvanced.js"
   ```

2. Counted the practice assets: 20 quiz items, 10 defect-hunt levels, and 5
   builder levels in `02 — Practice & Challenges/interactive-css-challenges.html`.
3. Checked that all ten lessons contain a scope statement, numbered sections, a
   failure-modes section, references, and review questions.
4. Reviewed the coverage matrix against the MDN CSS reference and the CSS
   Working Group specification list.
5. Not run during this documentation pass: browser rendering, computed-style
   checks for the builder, contrast measurement, automated link checking, the
   platform content index, and the platform build. No visual or browser-behavior
   claim is made here.

## Known gaps and remaining work

- Add coverage for borders/outlines, table styling, and form-control theming if
  the module scope expands.
- Tag quiz items to lesson objectives; the current 20 items are below the
  midpoint of the required range and untagged.
- Bring the practice file and the basic interview bank in line with the content
  standard's voice; only the advanced bank received a small wording correction
  during the rebuild.
- Add a runnable capstone with automated checks. [PROJECT.md](./PROJECT.md) is
  currently a specification.
- Recheck support notes for anchor positioning, `@scope`, scroll-driven
  animations, and view transitions at each content review.
