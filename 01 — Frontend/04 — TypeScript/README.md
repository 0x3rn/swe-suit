# TypeScript

This module teaches TypeScript as a typed layer over JavaScript: the type system,
the compiler, and the integration points with the DOM, React, and Node.js. It
assumes the JavaScript module (Frontend 03) or equivalent experience.

## Prerequisites

- JavaScript: values, functions, objects, classes, modules, promises.
- A Node.js or browser environment for the examples.

## Learning outcomes

After this module, a learner can:

1. Annotate values and rely on inference where it is sufficient.
2. Narrow unions with control-flow analysis and exhaustive checks.
3. Type functions, overloads, objects, interfaces, and classes.
4. Write generic functions, constraints, and type-level transformations.
5. Use the built-in utility types correctly.
6. Configure a project with `tsconfig.json` and module settings.
7. Validate untrusted runtime data at system boundaries.
8. Type DOM, React, and Node.js code without type assertions.

## Lessons

Lessons use the structure defined in
[CONTENT_STANDARD.md](../../CONTENT_STANDARD.md): scope, numbered sections,
failure modes, references, and review questions.

| # | Lesson | Main topics |
| --- | --- | --- |
| 1 | Basic types and annotations | primitives, inference, arrays, tuples, `any`/`unknown`/`void`/`never`, unions, `as const`, `satisfies`, assertions |
| 2 | Narrowing and control flow | `typeof`, truthiness, `in`, `instanceof`, discriminated unions, predicates, assertion functions |
| 3 | Functions and overloads | function types, signatures, parameters, `void` callbacks, overloads, `this`, async |
| 4 | Objects and interfaces | interfaces vs aliases, optional/readonly, extension, intersections, index signatures, branded types |
| 5 | Generics | inference, defaults, constraints, `keyof`, `const` parameters, `NoInfer`, variance |
| 6 | Type manipulation | `keyof`, `typeof`, indexed access, conditional types, `infer`, mapped types, template literals, recursion |
| 7 | Utility types | object, union, function, promise, inference, and string transformations |
| 8 | Classes and enums | visibility, runtime privacy, inheritance, `override`, abstract classes, static blocks, enum vs `as const` |
| 9 | Modules and tsconfig | type-only imports, declaration files, augmentation, tsconfig options |
| 10 | Runtime validation | `unknown` at boundaries, `Result`, safe JSON and environment parsing, schema libraries |
| 11 | DOM, React, Node typing | element narrowing, React patterns, typed fetch, `unknown` catch variables |
| 12 | Modern TypeScript and migration | `using`, JSDoc checking, migration playbook, anti-patterns |

## Practice

- `02 — Practice & Challenges/interactive-ts-challenges.html` is the module quiz
  and practice environment (20-question quiz, type bug-hunt levels, cheat sheet).
- `02 — Practice & Challenges/tsChallenges.ts` contains strict type-level and
  runtime challenges; the module test suite runs them.
- `03 — Interview Prep/` contains the 200-question interview bank.

## Coverage against the official documentation

The module covers the TypeScript Handbook chapters listed in
[AUDIT.md](./AUDIT.md), the TSConfig reference, and the relevant release-note
features. Coverage is scoped to TypeScript itself; React and Node.js are covered
only as typing integration patterns.

Known gaps, recorded deliberately:

- React patterns are documented as reference code, not runnable components.
- The React ecosystem (router, data fetching, server components) is covered in
  the React and Next.js modules.
- Node.js runtime APIs are covered in the Backend track; this module covers
  typing only.
- Feature availability for the explicit resource management proposal and other
  recent additions depends on the compiler and runtime.

## Verification

Run from this folder:

```bash
npm run typecheck   # tsc --noEmit over lessons, challenges, and tests
npm test            # module test suite
npm run verify      # typecheck + tests
```

The platform build (`_PLATFORM/app`) regenerates the lesson pages from these
sources and runs its own verification.
