# 04 — TypeScript (100% Complete Learning Hub)

A plain-English, zero-jargon, 100% complete TypeScript learning hub aligned with the official [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), TSConfig Reference, and modern TypeScript 5.4–7.x features.

Every single `.ts` lesson, challenge, and interview file is **strictly type-checked** (`strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`, `verbatimModuleSyntax: true`) and **verified by automated tests**.

---

## Quick Commands

Run from this folder (`01 — Frontend/04 — TypeScript`):

```bash
npm run typecheck   # Strict tsc --noEmit across all lessons, challenges, interviews & tests
npm test            # Run the full Vitest test suite
npm run verify      # Run typecheck + tests together
```

Want the interactive browser game? Double-click:
- `02 — Practice & Challenges/interactive-ts-challenges.html` (works 100% offline — 20-question Quiz, 10-level Type Bug-Hunt Arena, and searchable Cheat Sheet!)

---

## Study Order

### 1. Core Lessons (`01 — Core Lessons/`)
Read and run these in order — every file explains concepts in plain English with runnable examples:

1. `1. basicsAndEverydayTypes.ts` — Mental model (erasure), primitives, inference, arrays/tuples, `any` vs `unknown` vs `void` vs `never`, unions, literals, `as const`, `satisfies`, assertions.
2. `2. narrowingAndControlFlow.ts` — `typeof`, truthiness/equality, `in`, `instanceof`, Discriminated Unions, custom type predicates, **TS 5.5 Inferred Type Predicates**, assertion functions, exhaustive `never`.
3. `3. functionsAndOverloads.ts` — Function types, call & construct signatures, optional/default/rest params, contextual typing, the `void` callback quirk, overloads vs unions, `this`, `Promise<T>`.
4. `4. objectsInterfacesAndTypes.ts` — `interface` vs `type`, `extends` vs `&`, excess property checks, `readonly`, index signatures, `Record`, declaration merging, structural vs **Branded Types**.
5. `5. genericsMastery.ts` — Generic functions/interfaces, `extends` & `keyof` constraints, default type parameters, **`const` type parameters**, **`NoInfer<T>` (TS 5.4)**, variance (`in`/`out`), when NOT to use generics.
6. `6. typeManipulation.ts` — `keyof`, type `typeof`, Indexed Access Types, Conditional Types, distribution & `[T] extends [U]`, `infer`, Mapped Types (`-?`, `-readonly`, `as` remapping), Template Literal Types, recursive types.
7. `7. builtInUtilityTypes.ts` — All 19 official built-in utility types (`Awaited`, `Partial`, `Required`, `Readonly`, `Record`, `Pick`, `Omit`, `Exclude`, `Extract`, `NonNullable`, `Parameters`, `ConstructorParameters`, `ReturnType`, `InstanceType`, `NoInfer`, `ThisParameterType`, `OmitThisParameter`, `ThisType`, and intrinsic string types).
8. `8. classesAndEnums.ts` — `public`/`protected`/`private` vs real JS `#private`, `implements`, `extends`, `override`, `abstract`, static blocks, generic classes, `enum` vs **`as const` objects** (`--erasableSyntaxOnly`).
9. `9. modulesDeclarationsAndTsconfig.ts` — `import type`/`export type` (`verbatimModuleSyntax`), `.d.ts`, `@types/*`, module augmentation, `declare global`, `import defer`, and complete `tsconfig.json` flag guide.
10. `10. runtimeValidationAndBoundaries.ts` — Why types disappear at runtime, `Result<T, E>`, strict `parseUser(input: unknown)` boundary (rejecting malformed inputs & prototype pollution), safe JSON & env parsing, Zod/Valibot pattern.
11. `11. typescriptWithReactDomAndNode.ts` — DOM narrowing (`instanceof`), React 19 + TS patterns (props, `ReactNode`, `ComponentPropsWithoutRef`, `useState`, `useRef`, events, Context, generics), typed `fetchValidated`, `catch (err: unknown)`.
12. `12. modernTSAndMigration.ts` — `using`/`Symbol.dispose`, JSDoc `@ts-check`, TS 5.4–7.x overview, step-by-step JS-to-TS migration playbook, and Top 6 TypeScript anti-patterns.

### 2. Interactive Practice & Challenges (`02 — Practice & Challenges/`)
- `interactive-ts-challenges.html` — Offline interactive browser arcade (20-question Mastery Quiz, 10-level Type Bug-Hunt Arena, searchable Cheat Sheet).
- `tsChallenges.ts` — 12 hands-on strict TypeScript coding & type-level challenges with compile-time `Expect<Equal<A, B>>` assertions and Vitest runtime tests.

### 3. Interview Prep (`03 — Interview Prep/`)
- `1. TypeScriptInterviewBasic.ts` — Questions 1–100 (Fundamentals through Classes & Enums).
- `2. TypeScriptInterviewAdvanced.ts` — Questions 101–200 (Type Manipulation, Variance, TSConfig, Modern TS 5.x–7.x, Runtime Boundaries, React/Node & Architecture).

### 4. Coverage Audit
- `AUDIT.md` — 100% topic-by-topic mapping against the official TypeScript documentation.
