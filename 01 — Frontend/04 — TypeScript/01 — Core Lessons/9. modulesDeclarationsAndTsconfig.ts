/* ============================================================================
   TYPESCRIPT LESSON 9: MODULES, DECLARATION FILES, AND TSCONFIG

   This lesson explains how TypeScript handles modules, `.d.ts` type files
   for JavaScript libraries, global type extensions, and the `tsconfig.json`
   flags that matter most in real projects.
   ============================================================================ */

// ============================================================================
// 1. Type-only imports and exports
// ============================================================================
// With `verbatimModuleSyntax` on, type-only imports must say `import type`
// (and re-exports `export type`). That way Vite, esbuild, SWC, Babel, and
// Node's type stripping know for sure the import vanishes at runtime.

import type { Role } from "./4. objectsInterfacesAndTypes.ts";

export interface SessionInfo {
  sessionId: string;
  role: Role;
  expiresAtIso: string;
}

export type SessionSummary = Pick<SessionInfo, "sessionId" | "role">;

// Turn on both `isolatedModules` (each file compiles on its own) and
// `verbatimModuleSyntax` (explicit `import type`) for modern bundler setups.

// ============================================================================
// 2. Declaration files and @types packages
// ============================================================================
// A `.d.ts` file describes the types of JavaScript code with zero runtime
// output. Packages without built-in types usually have a `@types/<name>`
// package on npm, or you can write a quick local declaration like this:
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
// TypeScript trusts `.d.ts` files without checking the real JavaScript behind
// them—if a declaration lies, your app will fail at runtime instead.

// ============================================================================
// 3. Module augmentation and global declarations
// ============================================================================
// Inside a module file, `declare global` adds properties to built-in globals
// like `Window`. Include `export {}` so TypeScript treats the file as a module.
//
// export {};
// declare global {
//   interface Window {
//     __APP_VERSION__?: string;
//   }
// }

// Module augmentation extends an existing library's types without editing its
// source—handy when plugins add fields to a framework object.

// ============================================================================
// 4. Deferred module evaluation
// ============================================================================
// Normal namespace imports run a module's top-level code immediately. Deferred
// imports (`import defer`) are a newer TC39 proposal that wait until you use
// an export—check runtime and bundler support before using them.
//
// import defer * as heavy from "./heavy.ts";

// ============================================================================
// 5. tsconfig options
// ============================================================================
// `tsconfig.json` tells TypeScript how strict to be, how to resolve imports,
// and whether to output JavaScript files. Start with these defaults and tweak
// them to fit your app:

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
