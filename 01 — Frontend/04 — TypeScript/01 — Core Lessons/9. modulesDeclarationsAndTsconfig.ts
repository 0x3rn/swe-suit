/* ============================================================================
   LESSON 9: MODULES, `.d.ts` DECLARATION FILES & `tsconfig.json`
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   - Modules decide how files share values AND types across your project.
   - `.d.ts` files are "type-only menus" that describe the shape of JavaScript
     libraries (like lodash, Express, or Node built-ins) without containing runtime code.
   - `tsconfig.json` is the control panel that tells TypeScript how strict to be
     and how modules should be resolved.

   TOPICS COVERED (Official Handbook: Modules + Declaration Files + TSConfig):
   1. `import type` / `export type` and `verbatimModuleSyntax`
   2. Ambient Declarations (`declare`, `.d.ts`, DefinitelyTyped `@types/*`)
   3. Module Augmentation & `declare global`
   4. TypeScript 5.9 `import defer` overview
   5. Complete Plain-English `tsconfig.json` Cheat Sheet (every flag that matters!)
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. `import type` AND `export type` (`verbatimModuleSyntax: true`)
// ----------------------------------------------------------------------------
// When `verbatimModuleSyntax: true` is enabled in `tsconfig.json`, TypeScript enforces
// a crystal-clear rule:
//   - Importing ONLY a type? Write `import type { User } from "./types.ts"`
//   - Importing a real runtime value? Write `import { parseUser } from "./parser.ts"`
//
// WHY THIS MATTERS:
// Bundlers (Vite, esbuild, SWC) and Node's type-stripper compile ONE file at a time.
// `import type` guarantees the import is 100% erased at runtime and NEVER causes
// accidental side effects or broken circular imports!

import type { Role } from "./4. objectsInterfacesAndTypes.ts";

export interface SessionInfo {
  sessionId: string;
  role: Role;
  expiresAtIso: string;
}

export type SessionSummary = Pick<SessionInfo, "sessionId" | "role">;

// ----------------------------------------------------------------------------
// 2. DECLARATION FILES (`.d.ts`) & DEFINITELYTYPED (`@types/*`)
// ----------------------------------------------------------------------------
// When you install a JS library on npm:
//   Case A: It ships its own types (e.g. `vitest`, `zod`, `axios`) -> works out of the box!
//   Case B: It's pure JS without types -> install `npm i -D @types/<package>`
//           (community-maintained types from DefinitelyTyped, e.g. `@types/node`).
//   Case C: It's an internal/legacy JS file with no types -> write your own `types.d.ts`:
//
//     declare module "legacy-analytics" {
//       export function track(event: string, payload?: Record<string, unknown>): void;
//     }
//
//   Or for static assets in Vite/Webpack (`vite-env.d.ts`):
//     declare module "*.svg" {
//       const src: string;
//       export default src;
//     }
//
//   Or extending global `Window` (`global.d.ts` inside a module file):
//     export {};
//     declare global {
//       interface Window {
//         __APP_VERSION__?: string;
//       }
//     }

// ----------------------------------------------------------------------------
// 3. `import defer` (TypeScript 5.9+ / TC39 Deferred Module Evaluation)
// ----------------------------------------------------------------------------
// Normally, `import * as heavy from "./heavy.ts"` executes `heavy.ts` top-level code
// immediately at startup.
// `import defer * as heavy from "./heavy.ts"` loads the module WITHOUT running its
// top-level code until you actually access a property like `heavy.compute()`!
// Great for speeding up startup time in large apps and CLIs.

// ----------------------------------------------------------------------------
// 4. COMPLETE `tsconfig.json` CHEAT SHEET (PLAIN ENGLISH!)
// ----------------------------------------------------------------------------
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
      "Makes `arr[i]` and `dict[key]` return `T | undefined` instead of lying that the item always exists. Catches tons of real runtime crashes!",
  },
  {
    flag: "verbatimModuleSyntax",
    recommended: "true",
    plainEnglishWhy:
      "Requires explicit `import type` for type-only imports so bundlers and Node type-stripping never emit broken runtime imports.",
  },
  {
    flag: "noImplicitOverride",
    recommended: "true",
    plainEnglishWhy:
      "Requires the `override` keyword when subclass methods override a parent method, catching silent breaks when base classes change.",
  },
  {
    flag: "isolatedModules",
    recommended: "true",
    plainEnglishWhy:
      "Ensures every file can be compiled independently by fast transpilers like Vite, esbuild, SWC, and Babel.",
  },
  {
    flag: "isolatedDeclarations",
    recommended: "true (for libraries)",
    plainEnglishWhy:
      "TS 5.5+ flag requiring explicit types on exported functions/constants so tools can generate `.d.ts` files in parallel without running the full type-checker.",
  },
  {
    flag: "erasableSyntaxOnly",
    recommended: "true (for Node native TS)",
    plainEnglishWhy:
      "TS 5.8+ flag disallowing runtime-generating TS syntax (`enum`, `namespace`, parameter properties) so files run directly in Node without a build step.",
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
      "TypeScript ONLY checks types and outputs zero JS files, letting Vite/esbuild/Node handle execution.",
  },
  {
    flag: "exactOptionalPropertyTypes",
    recommended: "true (extra strict projects)",
    plainEnglishWhy:
      "Distinguishes between a missing property `{}` and an explicitly undefined property `{ bio: undefined }`.",
  },
] as const;

export function explainTsConfigFlag(flagName: string): string {
  const entry = TSCONFIG_ESSENTIAL_FLAGS.find((item) => item.flag === flagName);
  return entry ? `${entry.flag} (${entry.recommended}): ${entry.plainEnglishWhy}` : "Unknown flag";
}
