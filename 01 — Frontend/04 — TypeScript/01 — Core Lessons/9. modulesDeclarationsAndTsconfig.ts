/* ============================================================================
   TYPESCRIPT LESSON 9: MODULES, DECLARATION FILES, AND TSCONFIG

   Scope: type-only imports and exports, declaration files and @types packages,
   module augmentation and global declarations, deferred module evaluation, and
   the compiler options that control module behavior and strictness.
   ============================================================================ */

// ============================================================================
// 1. Type-only imports and exports
// ============================================================================
// With verbatimModuleSyntax, a type-only import must be written with import
// type, and a type-only re-export with export type. This makes the erasure of
// type imports explicit, which matters for single-file transpilers (Vite,
// esbuild, SWC, Babel) and for Node's type stripping.

import type { Role } from "./4. objectsInterfacesAndTypes.ts";

export interface SessionInfo {
  sessionId: string;
  role: Role;
  expiresAtIso: string;
}

export type SessionSummary = Pick<SessionInfo, "sessionId" | "role">;

// isolatedModules enforces that each file can be transpiled independently, and
// verbatimModuleSyntax enforces explicit type imports. Both are recommended for
// bundler-based projects.

// ============================================================================
// 2. Declaration files and @types packages
// ============================================================================
// A .d.ts file contains type declarations without runtime code. A package that
// ships its own declarations needs no extra dependency. A JavaScript package
// without declarations uses a community package from DefinitelyTyped
// (@types/<package>). Internal or legacy modules can be described locally.
//
// declare module "legacy-analytics" {
//   export function track(event: string, payload?: Record<string, unknown>): void;
// }
//
// Asset imports are declared the same way:
// declare module "*.svg" {
//   const src: string;
//   export default src;
// }
//
// Declaration files are not type-checked for implementation correctness; they
// assert the runtime shape. An incorrect declaration produces a runtime failure
// that the compiler cannot detect.

// ============================================================================
// 3. Module augmentation and global declarations
// ============================================================================
// Inside a module, declare global adds declarations to the global scope. The
// export {} marker makes the file a module so the augmentation is scoped.
//
// export {};
// declare global {
//   interface Window {
//     __APP_VERSION__?: string;
//   }
// }

// Module augmentation targets an existing module path and merges new members
// into its declarations. It is used by libraries to let consumers extend types.

// ============================================================================
// 4. Deferred module evaluation
// ============================================================================
// A regular namespace import evaluates the module's top-level code at load time.
// Deferred module evaluation is a TC39 proposal that loads the module without
// running its top-level code until a binding is accessed. The syntax and runtime
// support are not universal; do not rely on it without checking the target
// toolchain.
//
// import defer * as heavy from "./heavy.ts";

// ============================================================================
// 5. tsconfig options
// ============================================================================
// tsconfig.json controls the module system, the strictness checks, and emit.
// The options below are the ones that most affect correctness in application
// code. The value in `recommended` is a starting point, not a universal rule.

export interface TsConfigFlagGuide {
  flag: string;
  recommended: string;
  plainEnglishWhy: string;
}

export const TSCONFIG_ESSENTIAL_FLAGS: readonly TsConfigFlagGuide[] = [
  {
    flag: "strict",
    recommended: "true",
    plainEnglishWhy:
      "Master switch turning on strictNullChecks, noImplicitAny, strictFunctionTypes, strictBindCallApply, strictPropertyInitialization, and useUnknownInCatchVariables.",
  },
  {
    flag: "noUncheckedIndexedAccess",
    recommended: "true",
    plainEnglishWhy:
      "Treats `arr[i]` and `dict[key]` as `T | undefined`, because the index may be out of range or the key absent.",
  },
  {
    flag: "verbatimModuleSyntax",
    recommended: "true",
    plainEnglishWhy:
      "Requires explicit `import type` for type-only imports so transpilers never emit runtime imports for erased types.",
  },
  {
    flag: "noImplicitOverride",
    recommended: "true",
    plainEnglishWhy:
      "Requires the `override` keyword when a subclass replaces a parent method, so a renamed base method becomes an error.",
  },
  {
    flag: "isolatedModules",
    recommended: "true",
    plainEnglishWhy:
      "Ensures each file can be transpiled independently by Vite, esbuild, SWC, or Babel.",
  },
  {
    flag: "isolatedDeclarations",
    recommended: "true (for libraries)",
    plainEnglishWhy:
      "TS 5.5+: requires explicit types on exported declarations so declaration files can be generated without a full type check.",
  },
  {
    flag: "erasableSyntaxOnly",
    recommended: "true (for Node native TS)",
    plainEnglishWhy:
      "TS 5.8+: rejects syntax that emits runtime code (`enum`, `namespace`, parameter properties) so files can run without a build step.",
  },
  {
    flag: "moduleResolution",
    recommended: '"bundler" (Vite/Next) or "NodeNext" (Node ESM)',
    plainEnglishWhy:
      'Controls how TypeScript finds imported files. Use "bundler" when Vite/Webpack bundles your app; use "NodeNext" for native Node.js ESM.',
  },
  {
    flag: "noEmit",
    recommended: "true (when bundler or Node runs your code)",
    plainEnglishWhy:
      "TypeScript performs type checking only and emits no files.",
  },
  {
    flag: "exactOptionalPropertyTypes",
    recommended: "true (extra strict projects)",
    plainEnglishWhy:
      "Distinguishes a missing property from a property explicitly set to undefined.",
  },
] as const;

export function explainTsConfigFlag(flagName: string): string {
  const entry = TSCONFIG_ESSENTIAL_FLAGS.find((item) => item.flag === flagName);
  return entry ? `${entry.flag} (${entry.recommended}): ${entry.plainEnglishWhy}` : "Unknown flag";
}

// ============================================================================
// 6. References
// ============================================================================
// TypeScript Handbook — Modules
// https://www.typescriptlang.org/docs/handbook/2/modules.html
//
// TypeScript Handbook — Declaration Files
// https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html
//
// TypeScript Handbook — tsconfig Reference
// https://www.typescriptlang.org/tsconfig
//
// TypeScript 5.8 Release Notes — erasableSyntaxOnly
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html

// ============================================================================
// 7. Review questions
// ============================================================================
// 1. Why does verbatimModuleSyntax require import type for type-only imports?
// 2. What does isolatedModules require of each file?
// 3. When is a @types package needed, and when is it not?
// 4. What is the difference between an ambient module declaration and a module
//    augmentation?
// 5. Why must declare global appear in a module file with export {}?
// 6. What does deferred module evaluation postpone?
// 7. What does noUncheckedIndexedAccess change about indexed reads?
// 8. What is the difference between moduleResolution bundler and NodeNext?
// 9. What does erasableSyntaxOnly forbid, and why?
