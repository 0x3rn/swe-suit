/* ============================================================================
   TYPESCRIPT LESSON 5: GENERICS

   Generics let you write one reusable function, class, or type that still
   keeps exact input and output types connected—no falling back to `any`.
   This lesson covers constraints, `keyof`, `const` type params, and `NoInfer`.
   ============================================================================ */

// ============================================================================
// 1. Generic functions and inference
// ============================================================================
// A type parameter (like `<T>`) acts as a placeholder that links input types
// to output types. TypeScript usually fills it in automatically from the
// arguments you pass, so you rarely have to write `<string>` by hand.

export function identity<T>(value: T): T {
  return value;
}

export function wrapInArray<T>(item: T): [T] {
  return [item];
}

export function mapItems<TInput, TOutput>(
  items: readonly TInput[],
  transform: (item: TInput, index: number) => TOutput,
): TOutput[] {
  return items.map(transform);
}

// Generic classes and type aliases use the same syntax:
export class Stack<T> {
  #items: T[] = [];

  push(item: T): void {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }
}

// ============================================================================
// 2. Generic interfaces and default type parameters
// ============================================================================
// You can give type parameters default values (just like function parameters),
// used whenever the caller leaves them out. Defaults must go last.

export interface ApiResponse<TData = unknown, TMeta = Record<string, never>> {
  ok: true;
  data: TData;
  meta?: TMeta;
}

export const defaultResponse: ApiResponse = {
  ok: true,
  data: { status: "healthy" },
};

// ============================================================================
// 3. Constraints with extends
// ============================================================================
// `extends` limits which types a caller can pass in. Here, `T` must at least
// have a numeric `length` property (like a string or an array).

export function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// ============================================================================
// 4. keyof constraints
// ============================================================================
// `K extends keyof T` guarantees `key` really exists on `obj`, and `T[K]`
// gives the exact type of that property back.

export function getProperty<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// ============================================================================
// 5. const type parameters
// ============================================================================
// Adding `const` to a type parameter keeps exact literal values and tuple
// shapes instead of widening them to `string[]`—so callers skip `as const`.

export function defineRoutes<const T extends readonly string[]>(routes: T): T {
  return routes;
}

export const appRoutes = defineRoutes(["/", "/dashboard", "/settings"]);
// Type: readonly ["/", "/dashboard", "/settings"]

// ============================================================================
// 6. NoInfer
// ============================================================================
// `NoInfer<C>` stops TypeScript from guessing `C` from `defaultColor`. Here,
// `C` comes strictly from `colors`, so an invalid default triggers an error.

export function createPalette<C extends string>(
  colors: readonly C[],
  defaultColor: NoInfer<C>,
): { colors: readonly C[]; defaultColor: C } {
  return { colors, defaultColor };
}

export const validPalette = createPalette(["red", "green", "blue"], "blue");
// createPalette(["red", "green", "blue"], "purple"); // compile error

// ============================================================================
// 7. Variance annotations
// ============================================================================
// Variance explains whether a generic type can widen or narrow with `T`.
// Use `out T` when a type only returns `T` (covariant), and `in T` when it only
// accepts `T` (contravariant). Leaving both off handles types that do both.

export interface Producer<out T> {
  get(): T;
}

export interface Consumer<in T> {
  accept(value: T): void;
}

// A generic that does both reading and writing (without `in`/`out`) is invariant.

// ============================================================================
// 8. When not to use a generic
// ============================================================================
// If a type parameter appears only once, it is not connecting anything—just
// use the real type directly. Save generics for when two or more places need
// to share a type (like input -> output, or array -> callback).

// Unnecessary: function greet<Str extends string>(value: Str): void
// Appropriate: function greet(value: string): void

// ============================================================================
// 9. References
// ============================================================================
// TypeScript Handbook — Generics
// https://www.typescriptlang.org/docs/handbook/2/generics.html
//
// TypeScript 5.0 Release Notes — const Type Parameters
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html
//
// TypeScript 5.4 Release Notes — NoInfer
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html
//
// TypeScript 4.7 Release Notes — Variance Annotations
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-7.html

// ============================================================================
// 10. Review questions
// ============================================================================
// 1. What does a type parameter relate within a signature?
// 2. When is the type argument inferred, and when must it be explicit?
// 3. What does a generic constraint restrict?
// 4. How does K extends keyof T make property access safe, and what is the
//    return type?
// 5. What problem do const type parameters solve?
// 6. What does NoInfer remove from inference, and why is that useful?
// 7. What is the difference between covariance and contravariance?
// 8. When is a generic unnecessary?
