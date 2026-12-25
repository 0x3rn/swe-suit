/* ============================================================================
   TYPESCRIPT LESSON 12: MODERN TYPESCRIPT AND JAVASCRIPT MIGRATION

   This lesson wraps up with modern cleanup syntax (`using`), adding type
   checks to plain JS via JSDoc, a step-by-step JavaScript-to-TypeScript
   migration plan, and the most common TypeScript mistakes to avoid.
   ============================================================================ */

// ============================================================================
// 1. Explicit resource management
// ============================================================================
// `using` and `await using` clean up resources automatically when a block
// ends (even if an error is thrown), as long as the object defines
// `[Symbol.dispose]()`. Check your TypeScript version and runtime support first.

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
    // resource[Symbol.dispose]() runs when this block exits.
  }

  return { used: usedName, closedAutomatically: closedByDispose };
}

// ============================================================================
// 2. JSDoc type checking in JavaScript files
// ============================================================================
// Add `// @ts-check` to the top of a plain `.js` file to get TypeScript error
// checking from JSDoc comments—no build step needed. JSDoc supports `@param`,
// `@returns`, `@type`, `@satisfies`, and `@template`.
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

// ============================================================================
// 3. JavaScript-to-TypeScript migration
// ============================================================================
// Convert a codebase one piece at a time—start with small helper files that
// depend on nothing else, then run `tsc --noEmit` in CI to prevent backsliding.

export const JS_TO_TS_MIGRATION_STEPS = [
  "Add TypeScript and a tsconfig.json with allowJs: true, checkJs: false, and noEmit: true.",
  "Rename leaf and utility files first; they have the fewest dependencies.",
  "Fix implicit any and nullability issues while converting each module; use unknown at boundaries.",
  "Enable strict and noUncheckedIndexedAccess after the core modules are converted.",
  "Add runtime validation (for example Zod or Result parsers) at API, form, and environment boundaries.",
  "Run tsc --noEmit in CI so type regressions are rejected before merge.",
] as const;

// ============================================================================
// 4. Type-safety anti-patterns
// ============================================================================
// Common shortcuts that look convenient at first, why they backfire, and the
// safer habit to use instead:

export interface AntiPatternGuide {
  readonly bad: string;
  readonly whyBad: string;
  readonly good: string;
}

export const TOP_ANTI_PATTERNS: readonly AntiPatternGuide[] = [
  {
    bad: "Using any to silence a compiler error",
    whyBad: "Disables checking for the value and propagates any to every caller.",
    good: "Use unknown and narrow with typeof, in, instanceof, or a validator.",
  },
  {
    bad: "Casting await response.json() as User",
    whyBad: "A type assertion performs no runtime check; a malformed payload fails later.",
    good: "Validate unknown at the boundary and return a typed Result<User, string>.",
  },
  {
    bad: "Using non-null assertion (value!) to bypass null checks",
    whyBad: "Defers the failure to runtime, where it becomes a TypeError.",
    good: "Handle null and undefined explicitly with a guard or a fallback.",
  },
  {
    bad: "Using Function, Object, or {} as a type",
    whyBad: "{} accepts any non-nullish value, including numbers and strings, not just objects.",
    good: "Use (...args: never[]) => unknown, Record<string, unknown>, or Record<string, never>.",
  },
  {
    bad: "Over-engineering conditional types where a union suffices",
    whyBad: "Increases type-checking cost and makes errors difficult to read.",
    good: "Prefer readable types; use advanced type manipulation only when it is reused.",
  },
  {
    bad: "Using // @ts-ignore instead of fixing the error or using // @ts-expect-error",
    whyBad: "@ts-ignore suppresses future errors even after the original issue is fixed.",
    good: "Fix the type error; when testing an expected error, use // @ts-expect-error, which fails if the error disappears.",
  },
] as const;

// ============================================================================
// 5. References
// ============================================================================
// TypeScript Handbook — JSDoc Reference
// https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html
//
// TypeScript Handbook — Migrating from JavaScript
// https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html
//
// TypeScript 5.2 Release Notes — using declarations
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html
//
// TC39: Explicit resource management
// https://tc39.es/proposal-explicit-resource-management/
//
// TypeScript: Do's and Don'ts
// https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html

// ============================================================================
// 6. Review questions
// ============================================================================
// 1. When does a using declaration dispose a resource?
// 2. Which method must a synchronous disposable resource implement?
// 3. What does // @ts-check enable in a JavaScript file?
// 4. Why does a migration start with leaf modules?
// 5. Why should strict and noUncheckedIndexedAccess be enabled incrementally?
// 6. Why is any more dangerous than unknown?
// 7. Why is a type assertion on response.json() not validation?
// 8. What does {} accept that Record<string, unknown> does not?
// 9. How does @ts-expect-error differ from @ts-ignore?
