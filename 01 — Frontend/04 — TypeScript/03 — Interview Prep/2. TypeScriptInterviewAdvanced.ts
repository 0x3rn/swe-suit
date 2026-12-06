/* ============================================================================
   TYPESCRIPT INTERVIEW QUESTIONS & ANSWERS — PART 2: ADVANCED & PRODUCTION (Q101–Q200)
   ============================================================================
   Plain-English, senior-level answers covering:
   - Type Manipulation: keyof, typeof, Indexed Access, Mapped, Conditional, infer,
     Template Literals & Recursive Types (Q101–Q132)
   - Variance, Inference & Type System Internals (Q133–Q148)
   - Modules, `.d.ts` Declarations & `tsconfig.json` Mastery (Q149–Q166)
   - Modern TypeScript 5.x–7.x Features (Q167–Q178)
   - Runtime Validation, React, Node.js, Testing & Migration Architecture (Q179–Q200)
   ============================================================================ */

import type { InterviewQuestion } from "./1. TypeScriptInterviewBasic.ts";

export const advancedInterviewQuestions: readonly InterviewQuestion[] = [
  // --- Type Manipulation (101–132) ---
  {
    id: 101,
    category: "Type Manipulation",
    question: "What does `keyof T` produce?",
    answer:
      "A union of all public property keys of `T` (e.g., `keyof { a: number; b: string }` is `'a' | 'b'`). For `{ [k: string]: number }`, `keyof` is `string | number` because JS coerces numeric keys to strings.",
  },
  {
    id: 102,
    category: "Type Manipulation",
    question: "How is type-position `typeof` different from JavaScript's runtime `typeof`?",
    answer:
      "Runtime `typeof x` returns a string like `'object'`. Type-position `type Config = typeof defaultConfig` extracts the full static TypeScript type of a value at compile time.",
  },
  {
    id: 103,
    category: "Type Manipulation",
    question: "What is an Indexed Access Type?",
    answer:
      "Looking up a property's type using bracket syntax: `User['email']` or `User['id' | 'role']`, or `(typeof ITEMS)[number]` to get the union of array element types.",
  },
  {
    id: 104,
    category: "Type Manipulation",
    question: "How do Conditional Types work?",
    answer:
      "`T extends U ? X : Y` acts like a ternary operator at the type level: if `T` is assignable to `U`, the type evaluates to `X`, otherwise `Y`.",
  },
  {
    id: 105,
    category: "Type Manipulation",
    question: "What is a Distributive Conditional Type?",
    answer:
      "When a naked type parameter `T` is checked in `T extends U ? X : Y` and `T` is a union (`A | B`), TypeScript evaluates the conditional for EACH member separately and unions the results.",
  },
  {
    id: 106,
    category: "Type Manipulation",
    question: "How do you opt OUT of distribution in a conditional type?",
    answer:
      "Wrap both sides of `extends` in single-element tuples: `[T] extends [U] ? X : Y`. Now TypeScript tests the union as a single whole type.",
  },
  {
    id: 107,
    category: "Type Manipulation",
    question: "What happens when `never` is passed to a distributive conditional type?",
    answer:
      "Because `never` is the empty union (0 members), distributing over 0 members immediately produces `never`! That's why `[T] extends [never]` is needed when writing `IsNever<T>`.",
  },
  {
    id: 108,
    category: "Type Manipulation",
    question: "How does `infer` work inside conditional types?",
    answer:
      "`infer R` declares a captured type variable inside the `extends` clause — e.g., `T extends (...args: never[]) => infer R ? R : never` extracts any function's return type.",
  },
  {
    id: 109,
    category: "Type Manipulation",
    question: "What happens if `infer` matches multiple positions in a union or tuple?",
    answer:
      "In covariant positions (like object properties or return types), multiple `infer` candidates combine into a UNION (`A | B`). In contravariant positions (function parameters), they combine into an INTERSECTION (`A & B`).",
  },
  {
    id: 110,
    category: "Type Manipulation",
    question: "What is `infer ... extends ...` (TS 4.7+)?",
    answer:
      "It constrains an inferred type right inside the `infer` clause — e.g., `T extends [infer First extends string, ...unknown[]] ? First : never` captures `First` only if it is a `string`.",
  },
  {
    id: 111,
    category: "Type Manipulation",
    question: "What is a Mapped Type?",
    answer:
      "A type that iterates over a union of keys to produce a new object type: `{ [K in keyof T]: T[K] | null }`.",
  },
  {
    id: 112,
    category: "Type Manipulation",
    question: "What are Mapping Modifiers (`+readonly`, `-readonly`, `+?`, `-?`)?",
    answer:
      "Prefixes in mapped types that add (`+`, default) or strip (`-`) `readonly` and optional (`?`) modifiers — e.g., `{ -readonly [K in keyof T]-?: T[K] }` makes every field mutable and required.",
  },
  {
    id: 113,
    category: "Type Manipulation",
    question: "What is Key Remapping (`as`) in Mapped Types?",
    answer:
      "`{ [K in keyof T as NewKey]: T[K] }` lets you rename keys (e.g. `` `get${Capitalize<string & K>}` ``) or filter out keys by remapping unwanted ones to `never`.",
  },
  {
    id: 114,
    category: "Type Manipulation",
    question: "How do you write `PickByValueType<T, V>` using key remapping?",
    answer:
      "`type PickByValueType<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };` — keys whose value doesn't extend `V` become `never` and are dropped.",
  },
  {
    id: 115,
    category: "Type Manipulation",
    question: "What is a Homomorphic Mapped Type?",
    answer:
      "A mapped type over `keyof T` (`{ [K in keyof T]: ... }`). TypeScript automatically preserves `readonly` and `?` modifiers from `T` and maps tuples/arrays back into tuples/arrays!",
  },
  {
    id: 116,
    category: "Type Manipulation",
    question: "What are Template Literal Types?",
    answer:
      "String types built with backticks and interpolated union types — e.g. `` type EventName = `on${Capitalize<'click' | 'focus'>}` `` expands to `'onClick' | 'onFocus'`.",
  },
  {
    id: 117,
    category: "Type Manipulation",
    question: "What danger exists with large Template Literal Type combinations?",
    answer:
      "Cartesian explosion! Combining four 20-member unions generates 160,000 union members, slowing down the compiler or hitting TypeScript's union size limit.",
  },
  {
    id: 118,
    category: "Type Manipulation",
    question: "How can Template Literal Types parse structured strings like URL routes?",
    answer:
      "By combining recursive conditional types with `infer` inside backticks: `` Path extends `${string}:${infer Param}/${infer Rest}` `` extracts every `:param` name at compile time.",
  },
  {
    id: 119,
    category: "Type Manipulation",
    question: "How does `DeepReadonly<T>` work and what edge case must it handle?",
    answer:
      "It recursively maps object properties to `readonly DeepReadonly<T[K]>`, while stopping recursion on primitives and functions (`T extends (...args: never[]) => unknown ? T : ...`) so functions remain callable!",
  },
  {
    id: 120,
    category: "Type Manipulation",
    question: "What is Tail-Recursion Elimination on Conditional Types (TS 4.5+)?",
    answer:
      "When a recursive conditional type calls itself directly in its result branch (with an accumulator), TypeScript optimizes the recursion depth limit from ~50 up to 1,000 iterations.",
  },
  {
    id: 121,
    category: "Type Manipulation",
    question: "How is `Omit<T, K>` implemented internally in TypeScript?",
    answer:
      "`type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;` — notice `K` extends `keyof any` (not `keyof T`), so `Omit` does not error on misspelled keys unless you create a `StrictOmit<T, K extends keyof T>`!",
  },
  {
    id: 122,
    category: "Type Manipulation",
    question: "Why does `Omit<UnionType, 'id'>` often surprise developers?",
    answer:
      "Because `Omit` is NOT distributive! Running `Omit` directly on a discriminated union collapses it into only the shared properties. Write a distributive version `T extends unknown ? Omit<T, K> : never`.",
  },
  {
    id: 123,
    category: "Type Manipulation",
    question: "What is the `Prettify<T>` helper type trick?",
    answer:
      "`type Prettify<T> = { [K in keyof T]: T[K] } & {};` — forces IDE hover tooltips to expand messy intersections (`A & B & Omit<C, 'x'>`) into one clean flat object preview.",
  },
  {
    id: 124,
    category: "Type Manipulation",
    question: "How do you turn a Union `A | B` into an Intersection `A & B`?",
    answer:
      "Using contravariant function parameter inference: `type UnionToIntersection<U> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;`.",
  },
  {
    id: 125,
    category: "Type Manipulation",
    question: "How do you test types at compile time without external libraries?",
    answer:
      "Use `type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;` with `type Expect<T extends true> = T;` (or Vitest's `expectTypeOf`).",
  },
  {
    id: 126,
    category: "Type Manipulation",
    question: "How do you represent a non-empty array type `[T, ...T[]]`?",
    answer:
      "`type NonEmptyArray<T> = [T, ...T[]];` guarantees at least one item exists so `arr[0]` is strictly `T` (never `undefined`, even with `noUncheckedIndexedAccess: true`!).",
  },
  {
    id: 127,
    category: "Type Manipulation",
    question: "How can you make at least ONE property of an object required (`RequireAtLeastOne<T>`)?",
    answer:
      "Create a union where each key `K` is required via `Required<Pick<T, K>> & Partial<Omit<T, K>>`, indexed by `[keyof T]`.",
  },
  {
    id: 128,
    category: "Type Manipulation",
    question: "What does `ThisType<T>` do?",
    answer:
      "It is a special marker interface that doesn't return a transformed type itself; instead it tells the compiler what `this` should be typed as inside methods of an object literal (used by Vue/state libraries).",
  },
  {
    id: 129,
    category: "Type Manipulation",
    question: "What is `string & {}` used for in union autocomplete tricks?",
    answer:
      "`type Color = 'red' | 'blue' | (string & {});` allows ANY arbitrary string while STILL keeping `'red'` and `'blue'` in IDE autocomplete instead of collapsing the whole union to `string`!",
  },
  {
    id: 130,
    category: "Type Manipulation",
    question: "Why does `keyof (A | B)` return only the SHARED keys of `A` and `B`?",
    answer:
      "Because if a value could be either `A` OR `B`, the only keys guaranteed to exist on BOTH are the intersection of their keys (`keyof A & keyof B`).",
  },
  {
    id: 131,
    category: "Type Manipulation",
    question: "How do you get ALL keys across every member of a union `A | B`?",
    answer:
      "Use a distributive helper: `type KeysOfUnion<T> = T extends unknown ? keyof T : never;`.",
  },
  {
    id: 132,
    category: "Type Manipulation",
    question: "What are Variadic Tuple Types?",
    answer:
      "Generic spreads inside tuple types, like `type Concat<A extends unknown[], B extends unknown[]> = [...A, ...B]`, allowing type-safe tuple concatenation, prepending, and currying.",
  },

  // --- Variance, Inference & Type System Internals (133–148) ---
  {
    id: 133,
    category: "Type System",
    question: "What is Covariance (`out T`) in plain English?",
    answer:
      "Preserves subtype direction: if `Dog` is a subtype of `Animal`, then a read-only producer `Producer<Dog>` is a subtype of `Producer<Animal>` (it only outputs `T`).",
  },
  {
    id: 134,
    category: "Type System",
    question: "What is Contravariance (`in T`) in plain English?",
    answer:
      "Reverses subtype direction: a handler `Consumer<Animal>` can safely be used where `Consumer<Dog>` is expected, because anything that handles ALL animals can certainly handle a Dog!",
  },
  {
    id: 135,
    category: "Type System",
    question: "What is Invariance (`in out T`)?",
    answer:
      "When a type both consumes AND produces `T` (like a mutable `Box<T>` with `get(): T` and `set(v: T)`), `Box<Dog>` and `Box<Animal>` are NOT safely interchangeable in either direction.",
  },
  {
    id: 136,
    category: "Type System",
    question: "Why are TypeScript arrays (`Dog[]`) assignable to `Animal[]` even though arrays are mutable?",
    answer:
      "TypeScript intentionally makes arrays covariant for practical ergonomics, even though pushing a `Cat` into an `Animal[]` reference that is actually `Dog[]` is technically unsound. Prefer `readonly T[]` for inputs!",
  },
  {
    id: 137,
    category: "Type System",
    question: "How does `strictFunctionTypes` affect method syntax vs arrow property syntax in interfaces?",
    answer:
      "Property syntax `handle: (x: Animal) => void` is checked strictly (contravariantly). Method shorthand `handle(x: Animal): void` remains bivariant intentionally (so `Array<T>` methods work).",
  },
  {
    id: 138,
    category: "Type System",
    question: "What are explicit Variance Annotations (`interface Box<out T>`) for?",
    answer:
      "Added in TS 4.7, `in` and `out` document intent and speed up type-checking on complex recursive generic types by letting the compiler skip deep structural comparisons.",
  },
  {
    id: 139,
    category: "Type System",
    question: "What is Type Widening?",
    answer:
      "When TS generalizes a literal value into a broader type so it can be mutated later — e.g., `let status = 'ok'` widens `'ok'` to `string`, and `{ status: 'ok' }` widens its property to `string`.",
  },
  {
    id: 140,
    category: "Type System",
    question: "What is a Top Type vs a Bottom Type in TypeScript?",
    answer:
      "`unknown` (and unsafe `any`) is the Top Type — every type is assignable TO it. `never` is the Bottom Type — it is assignable TO every type, and nothing (except `never`) is assignable to it.",
  },
  {
    id: 141,
    category: "Type System",
    question: "Why is `never | string` equal to `string`, and `unknown | string` equal to `unknown`?",
    answer:
      "Union with the empty set (`never`) adds nothing -> `string`. Union with everything (`unknown`) swallows everything -> `unknown`.",
  },
  {
    id: 142,
    category: "Type System",
    question: "Why is `never & string` equal to `never`, and `unknown & string` equal to `string`?",
    answer:
      "Intersecting with empty (`never`) leaves nothing (`never`). Intersecting with everything (`unknown`) keeps only `string`.",
  },
  {
    id: 143,
    category: "Type System",
    question: "Why can you double-cast `val as unknown as Target` when `val as Target` fails?",
    answer:
      "Single `as` only permits casting between overlapping types. Casting to `unknown` first bypasses that check — which is almost always a red flag unless writing low-level adapters or tests.",
  },
  {
    id: 144,
    category: "Type System",
    question: "What is a Soundness hole in TypeScript?",
    answer:
      "Places where TS chooses ergonomics over 100% mathematical proof — e.g. mutable array covariance, `Object.keys`, `any`, type assertions, and unchecked index access (fixed by `noUncheckedIndexedAccess`).",
  },
  {
    id: 145,
    category: "Type System",
    question: "What is Instantiation Expressions (TS 4.7+)?",
    answer:
      "Specializing a generic function without calling it immediately: `const makeStringBox = makeBox<string>;`.",
  },
  {
    id: 146,
    category: "Type System",
    question: "What is Control Flow Analysis for Aliased Conditions?",
    answer:
      "If you store a type check in a `const` boolean (`const isStr = typeof x === 'string'; if (isStr) { ... }`), TypeScript tracks that constant and still narrows `x`!",
  },
  {
    id: 147,
    category: "Type System",
    question: "What is Control Flow Analysis for Destructured Discriminated Unions?",
    answer:
      "When you write `const { kind, value } = event; if (kind === 'text') { ... }`, TypeScript keeps the link between `kind` and `value` and narrows `value` too!",
  },
  {
    id: 148,
    category: "Type System",
    question: "Why does `interface` often type-check faster than deeply nested `&` intersections?",
    answer:
      "TypeScript caches flat interface inheritance hierarchies directly, whereas intersections must be recursively re-flattened and checked for property conflicts on every comparison.",
  },

  // --- Modules, `.d.ts` Declarations & `tsconfig.json` Mastery (149–166) ---
  {
    id: 149,
    category: "Modules & TSConfig",
    question: "What is a `.d.ts` declaration file?",
    answer:
      "A type-only file that describes the exported API shapes of JavaScript code without containing executable runtime logic.",
  },
  {
    id: 150,
    category: "Modules & TSConfig",
    question: "What is DefinitelyTyped (`@types/*`)?",
    answer:
      "A giant community repository publishing `.d.ts` type packages on npm under the `@types/` scope (such as `@types/node` or `@types/react`) for JS packages that don't bundle their own types.",
  },
  {
    id: 151,
    category: "Modules & TSConfig",
    question: "What makes a `.ts` file a Module vs a Global Script?",
    answer:
      "Any file with at least one top-level `import` or `export` (even `export {};`) is a Module with its own scope. A file without any is treated as a global script!",
  },
  {
    id: 152,
    category: "Modules & TSConfig",
    question: "How do you safely add a property to `window` in a module project?",
    answer:
      "In a `.d.ts` file containing `export {};`, write `declare global { interface Window { __MY_APP__?: string; } }`.",
  },
  {
    id: 153,
    category: "Modules & TSConfig",
    question: "What is Module Augmentation?",
    answer:
      "Using `declare module 'some-library' { interface Request { userId?: string; } }` to merge your project's custom fields onto a third-party library's exported interfaces.",
  },
  {
    id: 154,
    category: "Modules & TSConfig",
    question: "What does `verbatimModuleSyntax: true` enforce?",
    answer:
      "Any import/export that is ONLY used as a type MUST use `import type` / `export type`, and regular value imports are preserved verbatim without hidden compiler elision.",
  },
  {
    id: 155,
    category: "Modules & TSConfig",
    question: "When should you use `moduleResolution: 'bundler'` vs `'NodeNext'`?",
    answer:
      "Use `'bundler'` when Vite, Webpack, Next.js, or Rollup bundles your app (supports extensionless imports & `exports` maps). Use `'NodeNext'` for native Node.js ESM/CJS execution.",
  },
  {
    id: 156,
    category: "Modules & TSConfig",
    question: "What does `isolatedModules: true` guarantee?",
    answer:
      "It warns against patterns (like `const enum` or re-exporting a type without `export type`) that break single-file transpilers like Vite, esbuild, SWC, and Babel.",
  },
  {
    id: 157,
    category: "Modules & TSConfig",
    question: "What does `noUncheckedIndexedAccess: true` do and why isn't it inside `strict: true`?",
    answer:
      "It adds `| undefined` to array and index-signature lookups (`arr[i]`, `dict[k]`). It wasn't added to `strict` for backwards compatibility, but is strongly recommended for all new projects.",
  },
  {
    id: 158,
    category: "Modules & TSConfig",
    question: "What is `skipLibCheck: true` and should you enable it?",
    answer:
      "It skips type-checking `.d.ts` files inside `node_modules`. Yes — enable it in almost all apps for faster builds and to avoid unrelated conflicts between third-party `@types` packages.",
  },
  {
    id: 159,
    category: "Modules & TSConfig",
    question: "What are TypeScript Project References (`composite: true`, `references`)?",
    answer:
      "A monorepo feature that splits a large codebase into smaller sub-projects with cached `.tsbuildinfo` outputs, allowing fast incremental `tsc -b` builds.",
  },
  {
    id: 160,
    category: "Modules & TSConfig",
    question: "What does `allowImportingTsExtensions: true` do?",
    answer:
      "Allows writing `.ts` in relative import paths (`import { x } from './utils.ts'`) when `noEmit: true` or `rewriteRelativeImportExtensions: true` is enabled — great for Vite, Deno, Bun, and Node native TS.",
  },
  {
    id: 161,
    category: "Modules & TSConfig",
    question: "Why do `paths` aliases in `tsconfig.json` (like `@/*`) sometimes break at runtime?",
    answer:
      "Because `tsc` does NOT rewrite `@/` paths in emitted JS! Your bundler (Vite/Next) or test runner (Vitest) must ALSO be configured with the matching alias.",
  },
  {
    id: 162,
    category: "Modules & TSConfig",
    question: "What is `moduleDetection: 'force'`?",
    answer:
      "Treats every `.ts` file as an isolated module even if it has no `import`/`export`, preventing accidental global variable collisions.",
  },
  {
    id: 163,
    category: "Modules & TSConfig",
    question: "What is the difference between `types` and `typeRoots` in `tsconfig.json`?",
    answer:
      "`typeRoots` controls which folders TS scans for `@types` packages. `types: ['node']` explicitly restricts which global `@types` packages are automatically loaded into global scope.",
  },
  {
    id: 164,
    category: "Modules & TSConfig",
    question: "How do you publish a TypeScript npm package cleanly?",
    answer:
      "Emit `.js` + `.d.ts` (and `.d.ts.map` for go-to-definition), configure `exports` in `package.json` with `'types'` FIRST in each condition, and verify with `attw` (Are The Types Wrong).",
  },
  {
    id: 165,
    category: "Modules & TSConfig",
    question: "What does `noFallthroughCasesInSwitch: true` catch?",
    answer:
      "Accidental missing `break` or `return` statements inside `switch` cases that would silently fall through into the next case.",
  },
  {
    id: 166,
    category: "Modules & TSConfig",
    question: "What does `forceConsistentCasingInFileNames: true` prevent?",
    answer:
      "Bugs where importing `./User.ts` as `./user.ts` works on case-insensitive Windows/macOS machines but crashes in case-sensitive Linux CI/production servers.",
  },

  // --- Modern TypeScript 5.x–7.x Features (167–178) ---
  {
    id: 167,
    category: "Modern TypeScript",
    question: "What are `const` Type Parameters (`function fn<const T>(x: T)`) introduced in TS 5.0?",
    answer:
      "They infer deep readonly literal types from arguments automatically without forcing every caller to append `as const`.",
  },
  {
    id: 168,
    category: "Modern TypeScript",
    question: "What do `using` and `await using` do (Explicit Resource Management, TS 5.2+)?",
    answer:
      "They automatically invoke `[Symbol.dispose]()` or `[Symbol.asyncDispose]()` when leaving a block scope — even if an error is thrown — cleanly closing files, locks, or connections.",
  },
  {
    id: 169,
    category: "Modern TypeScript",
    question: "What problem does `NoInfer<T>` (TS 5.4) solve?",
    answer:
      "Prevents secondary arguments (like a `defaultValue` or `fallback`) from widening a generic parameter `T`, forcing TypeScript to validate them against the primary inferred type.",
  },
  {
    id: 170,
    category: "Modern TypeScript",
    question: "What is `isolatedDeclarations` (TS 5.5)?",
    answer:
      "A compiler mode requiring explicit type annotations on exported APIs so tools (like oxc/swc/parallel build workers) can generate `.d.ts` files blazingly fast without running full type inference.",
  },
  {
    id: 171,
    category: "Modern TypeScript",
    question: "What does `--erasableSyntaxOnly` (TS 5.8) enforce?",
    answer:
      "It forbids TS-only syntax that generates runtime code (`enum`, runtime `namespace`, constructor parameter properties), ensuring your `.ts` files run directly in Node.js with zero transpilation!",
  },
  {
    id: 172,
    category: "Modern TypeScript",
    question: "What is `import defer` (TS 5.9)?",
    answer:
      "`import defer * as mod from './heavy.ts'` defers executing the module's top-level code until a property on `mod` is first accessed, cutting startup time.",
  },
  {
    id: 173,
    category: "Modern TypeScript",
    question: "What changed with TypedArrays like `Uint8Array<ArrayBufferLike>` in TS 5.7?",
    answer:
      "TypedArrays became generic over their backing buffer (`ArrayBuffer` vs `SharedArrayBuffer`), making binary/Buffer/WebCrypto APIs more accurate and safer.",
  },
  {
    id: 174,
    category: "Modern TypeScript",
    question: "What is the big architectural shift in TypeScript 7 (Project Corsa / native compiler)?",
    answer:
      "Microsoft ported the TypeScript compiler and language service to native Go code, delivering ~10x faster type-checking, startup, and editor responsiveness while preserving language semantics.",
  },
  {
    id: 175,
    category: "Modern TypeScript",
    question: "How do standard TC39 Decorators (TS 5.0+) differ from `experimentalDecorators`?",
    answer:
      "Standard decorators match the official ECMAScript stage-3 specification, work without `experimentalDecorators: true`, use `(value, context)` parameters, and do not support `emitDecoratorMetadata`.",
  },
  {
    id: 176,
    category: "Modern TypeScript",
    question: "What is `Object.groupBy` / `Map.groupBy` typing in modern TS?",
    answer:
      "They return `Partial<Record<K, T[]>>` (not `Record<K, T[]>`) because a key might have no matching items — aligning accurately with `noUncheckedIndexedAccess`!",
  },
  {
    id: 177,
    category: "Modern TypeScript",
    question: "What does `noUncheckedSideEffectImports: true` (TS 5.6) catch?",
    answer:
      "Catches misspelled or missing bare side-effect imports like `import './stlyes.css'` that TypeScript previously ignored silently.",
  },
  {
    id: 178,
    category: "Modern TypeScript",
    question: "What does `rewriteRelativeImportExtensions: true` (TS 5.7) do?",
    answer:
      "Allows writing `.ts` extensions in imports while automatically rewriting them to `.js` when `tsc` emits compiled JavaScript files.",
  },

  // --- Runtime Validation, React, Node.js, Testing & Migration (179–200) ---
  {
    id: 179,
    category: "Runtime Boundaries",
    question: "Where should runtime validation live in a TypeScript application?",
    answer:
      "At system boundaries — HTTP responses, webhook payloads, form inputs, URL params, `localStorage`, JSON files, and `process.env`. Once validated, trust TypeScript internally!",
  },
  {
    id: 180,
    category: "Runtime Boundaries",
    question: "Why is `Result<T, E>` often preferred over `throw` for expected domain/validation errors?",
    answer:
      "TypeScript doesn't track thrown exception types in function signatures. Returning `{ ok: true; value: T } | { ok: false; error: E }` forces callers to handle errors explicitly at compile time.",
  },
  {
    id: 181,
    category: "Runtime Boundaries",
    question: "How do Zod / Valibot eliminate duplicate type definitions?",
    answer:
      "You define ONE runtime schema (e.g. `UserSchema`) and derive the static TypeScript type via `z.infer<typeof UserSchema>`, keeping runtime validation and compile-time types 100% in sync.",
  },
  {
    id: 182,
    category: "Runtime Boundaries",
    question: "Why should a custom parser check `Object.prototype.hasOwnProperty.call(obj, key)`?",
    answer:
      "Plain property reads (`obj[key]`) walk the prototype chain (matching `toString` or `constructor`). Checking own properties and rejecting `__proto__` prevents prototype pollution bugs.",
  },
  {
    id: 183,
    category: "React + TypeScript",
    question: "Why is `React.FC` generally avoided in modern React + TypeScript?",
    answer:
      "Plain function components (`function Card({ title }: CardProps)`) are simpler, don't hide subtle defaultProps/return quirks, and cleanly support generic components (`function List<T>(...)`).",
  },
  {
    id: 184,
    category: "React + TypeScript",
    question: "What is the right type for React `children`?",
    answer:
      "`React.ReactNode` — it accepts JSX elements, strings, numbers, fragments, arrays, booleans, `null`, and `undefined`.",
  },
  {
    id: 185,
    category: "React + TypeScript",
    question: "How do you wrap a native `<button>` in React so it inherits all HTML button attributes?",
    answer:
      "Use `type ButtonProps = React.ComponentPropsWithoutRef<'button'> & { variant?: 'primary' | 'ghost' };` (or `ComponentProps<'button'>` in React 19 where `ref` is a regular prop).",
  },
  {
    id: 186,
    category: "React + TypeScript",
    question: "How do you type a React `useState` hook whose initial value is `null`?",
    answer:
      "Provide an explicit union generic: `const [user, setUser] = useState<User | null>(null);` — otherwise TS infers the state can ONLY ever be `null`!",
  },
  {
    id: 187,
    category: "React + TypeScript",
    question: "How do you type `useRef` for a DOM element in React?",
    answer:
      "`const inputRef = useRef<HTMLInputElement>(null);` and access safely with `inputRef.current?.focus()`.",
  },
  {
    id: 188,
    category: "React + TypeScript",
    question: "How do you avoid `null` checks everywhere when using React Context?",
    answer:
      "Create `createContext<Auth | null>(null)` and export a custom `useAuth()` hook that throws if `!ctx` and returns non-null `Auth`.",
  },
  {
    id: 189,
    category: "React + TypeScript",
    question: "How do you type `useReducer` cleanly in TypeScript?",
    answer:
      "Model `Action` as a Discriminated Union (e.g., `{ type: 'add'; text: string } | { type: 'reset' }`) and switch on `action.type` with exhaustive `never` checking!",
  },
  {
    id: 190,
    category: "React + TypeScript",
    question: "In TSX files, why does `<T>(x: T) => x` cause a syntax error?",
    answer:
      "The TSX parser thinks `<T>` is an opening JSX tag! Fix it with a trailing comma `<T,>(x: T) => x` or a constraint `<T extends unknown>(x: T) => x`.",
  },
  {
    id: 191,
    category: "DOM + TypeScript",
    question: "What is the difference between `event.target` and `event.currentTarget` in DOM/React events?",
    answer:
      "`event.currentTarget` is the element the handler is attached to (strongly typed, e.g. `HTMLButtonElement`). `event.target` is the deepest clicked child (`EventTarget | null`) and needs narrowing.",
  },
  {
    id: 192,
    category: "Node.js + TypeScript",
    question: "How should you handle `process.env` in TypeScript?",
    answer:
      "Validate and parse all required environment variables ONCE at application startup into a typed readonly `env` object so missing secrets fail fast before serving traffic.",
  },
  {
    id: 193,
    category: "Node.js + TypeScript",
    question: "Can Node.js run `.ts` files natively without `ts-node` or `tsx`?",
    answer:
      "Yes! Modern Node.js (v22.6+ / v24+ / v26+) supports built-in type-stripping for erasable TypeScript syntax (`--erasableSyntaxOnly`).",
  },
  {
    id: 194,
    category: "Testing & CI",
    question: "Why isn't `tsc --noEmit` passing enough to prove your code works?",
    answer:
      "TypeScript proves structural type consistency at compile time, NOT business logic correctness, edge cases, or runtime external data behavior. Always pair `tsc --noEmit` with automated tests!",
  },
  {
    id: 195,
    category: "Testing & CI",
    question: "How do you test TypeScript types in Vitest?",
    answer:
      "Use `expectTypeOf(value).toEqualTypeOf<Expected>()` (Vitest's built-in type testing) or `Expect<Equal<A, B>>` type assertions verified by `tsc --noEmit`.",
  },
  {
    id: 196,
    category: "Migration",
    question: "What is the best strategy for migrating a large JavaScript repo to TypeScript?",
    answer:
      "Incremental adoption: enable `allowJs: true`, convert leaf utility modules first (`.js` -> `.ts`), avoid `any` at boundaries, gradually enable `strict: true`, and gate PRs with `tsc --noEmit` in CI.",
  },
  {
    id: 197,
    category: "Architecture",
    question: "How do you keep Backend and Frontend types in sync in a full-stack TypeScript app?",
    answer:
      "Share schemas/contracts from a shared workspace package (e.g., Zod schemas), generate types from OpenAPI/GraphQL/SQL schemas, or use end-to-end typed RPC (tRPC/Hono RPC).",
  },
  {
    id: 198,
    category: "Architecture",
    question: "How do you diagnose slow TypeScript compilation or laggy IDE autocomplete?",
    answer:
      "Run `tsc --extendedDiagnostics` and `tsc --generateTrace traceDir` to spot expensive recursive conditional types, huge union explosions, or missing return types on exported functions.",
  },
  {
    id: 199,
    category: "Architecture",
    question: "Why should exported library functions have explicit return types?",
    answer:
      "Explicit return types act as a contract (preventing accidental breaking API changes), speed up type-checking (less cross-file inference), and are required for `isolatedDeclarations`.",
  },
  {
    id: 200,
    category: "Architecture",
    question: "What is the #1 mindset rule for writing great production TypeScript?",
    answer:
      "Make impossible states unrepresentable with Discriminated Unions, validate `unknown` at runtime boundaries, keep types boring and readable, and let TypeScript's inference do the heavy lifting.",
  },
];
