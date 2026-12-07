/* ============================================================================
   TYPESCRIPT LESSON 12: MODERN TYPESCRIPT AND JAVASCRIPT MIGRATION

   Scope: explicit resource management, JSDoc type checking, a migration
   playbook, and common type-safety anti-patterns. Feature availability depends
   on the TypeScript version, the configured lib, and the runtime.
   ============================================================================ */

// ============================================================================
// 1. Explicit resource management
// ============================================================================
// The explicit resource management proposal adds using and await using
// declarations. A resource with a Symbol.dispose method is disposed when its
// block exits, including when it exits by a throw. Support depends on the
// TypeScript version and the runtime lib; check both before relying on it.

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
// A JavaScript file with // @ts-check is type-checked by the TypeScript
// compiler using JSDoc annotations. No build step is required; the file runs as
// JavaScript, and tsc reports errors. JSDoc supports @param, @returns, @type,
// @satisfies, and @template.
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
// Migrate incrementally from leaf modules toward the application boundary. Keep
// the type checker in CI so regressions are caught before merge.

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
// Each entry states the problematic pattern, the reason it fails, and the safer
// alternative.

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
