/* ============================================================================
   LESSON 12: MODERN TYPESCRIPT (5.x–7.x), JS MIGRATION & ANTI-PATTERNS
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   TypeScript evolves fast. Knowing modern features keeps your code cleaner,
   safer, and ready for native Node.js execution and blazing-fast builds.

   TOPICS COVERED:
   1. Explicit Resource Management: `using` / `await using` & `Symbol.dispose` (TS 5.2+)
   2. Summary of Modern TS Releases (5.4 `NoInfer`, 5.5 Inferred Type Predicates &
      `isolatedDeclarations`, 5.6/5.7 checks, 5.8 `--erasableSyntaxOnly`, 5.9 `import defer`,
      and TypeScript 7 native compiler speed!)
   3. JSDoc Type-Checking in Plain `.js` Files (`// @ts-check` + `@param` / `@type`)
   4. Step-by-Step JavaScript -> TypeScript Migration Playbook
   5. Top 6 TypeScript Anti-Patterns (and what to write instead!)
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. EXPLICIT RESOURCE MANAGEMENT (`using` & `Symbol.dispose`, TS 5.2+)
// ----------------------------------------------------------------------------
// Think of `using` like Python's `with` or C#'s `using` (or automatic `try/finally`):
// When the block `{ ... }` exits (normally OR via a thrown error!), JavaScript
// AUTOMATICALLY calls `[Symbol.dispose]()` to clean up files, DB locks, or timers!

export interface DisposableHandle {
  readonly name: string;
  readonly isClosed: () => boolean;
  [Symbol.dispose](): void;
}

export function openManagedResource(name: string, onClose: (name: string) => void): DisposableHandle {
  let closed = false;
  return {
    name,
    isClosed: () => closed,
    [Symbol.dispose]() {
      if (!closed) {
        closed = true;
        onClose(name);
      }
    },
  };
}

export function runWithManagedResource(name: string): { used: string; closedAutomatically: boolean } {
  let closedByDispose = false;
  let usedName = "";

  {
    using resource = openManagedResource(name, () => {
      closedByDispose = true;
    });
    usedName = resource.name;
    // As soon as this block ends, `resource[Symbol.dispose]()` runs automatically!
  }

  return { used: usedName, closedAutomatically: closedByDispose };
}

// ----------------------------------------------------------------------------
// 2. JSDOC TYPE CHECKING IN PLAIN `.js` FILES
// ----------------------------------------------------------------------------
// Did you know you can get TypeScript checking in plain JavaScript files with ZERO build step?
// Just add `// @ts-check` at the top of a `.js` file and write JSDoc annotations:
//
//   // @ts-check
//   /**
//    * @param {number} price
//    * @param {number} taxRate
//    * @returns {number}
//    */
//   export function withTax(price, taxRate) {
//     return price * (1 + taxRate);
//   }
//
// Even `satisfies` works in JSDoc: `/** @satisfies {Record<string, number>} */`!

// ----------------------------------------------------------------------------
// 3. STEP-BY-STEP JAVASCRIPT -> TYPESCRIPT MIGRATION PLAYBOOK
// ----------------------------------------------------------------------------
export const JS_TO_TS_MIGRATION_STEPS = [
  "Step 1: Add `typescript` and `tsconfig.json` with `allowJs: true`, `checkJs: false`, `noEmit: true`.",
  "Step 2: Rename leaf/utility files first (`.js` -> `.ts`) — files with the fewest dependencies.",
  "Step 3: Fix implicit `any` and nullability bugs as you convert each module; use `unknown` at boundaries.",
  "Step 4: Turn on `strict: true` and `noUncheckedIndexedAccess: true` once core modules are converted.",
  "Step 5: Add runtime validation (e.g. Zod or Result parsers) at API, form, and env boundaries.",
  "Step 6: Run `tsc --noEmit` in CI so zero type regressions can ever be merged.",
] as const;

// ----------------------------------------------------------------------------
// 4. TOP 6 TYPESCRIPT ANTI-PATTERNS (AVOID THESE!)
// ----------------------------------------------------------------------------
export interface AntiPatternGuide {
  readonly bad: string;
  readonly whyBad: string;
  readonly good: string;
}

export const TOP_ANTI_PATTERNS: readonly AntiPatternGuide[] = [
  {
    bad: "Using `any` to silence compiler errors",
    whyBad: "Turns off ALL type safety and silently spreads `any` into every caller.",
    good: "Use `unknown` and narrow with `typeof`, `in`, `instanceof`, or a validator.",
  },
  {
    bad: "Blindly casting `await res.json() as User`",
    whyBad: "Assertions do ZERO runtime checks — bad API payloads will crash your UI.",
    good: "Validate `unknown` at the boundary and return a typed `Result<User, string>`.",
  },
  {
    bad: "Using non-null assertion `user!.name` everywhere",
    whyBad: "Hides real null/undefined bugs until a user hits a TypeError in production.",
    good: "Handle `null`/`undefined` explicitly with `if (!user)` or `??` fallback.",
  },
  {
    bad: "Using `Function`, `Object`, or `{}` as types",
    whyBad: "`{}` actually means 'any non-nullish value' (even `42` or `'hi'`!), NOT an empty object.",
    good: "Use `(...args: never[]) => unknown`, `Record<string, unknown>`, or `Record<string, never>`.",
  },
  {
    bad: "Over-engineering clever nested conditional types when a simple union works",
    whyBad: "Slows down IDE autocomplete and makes error messages unreadable for teammates.",
    good: "Write boring, readable types first; use advanced type manipulation only for real reuse.",
  },
  {
    bad: "Using `// @ts-ignore` instead of fixing or `// @ts-expect-error`",
    whyBad: "`@ts-ignore` silently hides future bugs forever, even after the original issue is fixed.",
    good: "Fix the root type bug; if testing an expected compile error, use `// @ts-expect-error` (which errors if the bug goes away!).",
  },
] as const;
