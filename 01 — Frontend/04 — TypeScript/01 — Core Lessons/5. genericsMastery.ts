/* ============================================================================
   TYPESCRIPT LESSON 5: GENERICS

   Scope: generic functions and inference, generic interfaces and default type
   parameters, constraints with extends and keyof, const type parameters,
   NoInfer, variance annotations, and the cases where a generic is not needed.
   ============================================================================ */

// ============================================================================
// 1. Generic functions and inference
// ============================================================================
// A type parameter lets a function relate the types of its parameters and
// return value. TypeScript infers the type argument at the call site, so an
// explicit argument is rarely required.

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
// A type parameter may declare a default, used when the caller omits the type
// argument. Defaults must come after required parameters.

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
// A constraint restricts the type arguments accepted. `T extends { length:
// number }` accepts any type with a numeric length property.

export function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// ============================================================================
// 4. keyof constraints
// ============================================================================
// `K extends keyof T` requires the key to be one of T's property names, and the
// return type T[K] is the type of that property.

export function getProperty<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// ============================================================================
// 5. const type parameters
// ============================================================================
// A const type parameter preserves literal types and readonly tuple structure
// that would otherwise widen during inference. The caller does not need to write
// as const.

export function defineRoutes<const T extends readonly string[]>(routes: T): T {
  return routes;
}

export const appRoutes = defineRoutes(["/", "/dashboard", "/settings"]);
// Type: readonly ["/", "/dashboard", "/settings"]

// ============================================================================
// 6. NoInfer
// ============================================================================
// NoInfer<T> removes a parameter from inference. In the example, C is inferred
// only from colors; defaultColor is then checked against that union, so a value
// outside the list is a compile error.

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
// Variance describes how assignability of T affects the generic type.
// A type that only produces T is covariant (out). A type that only consumes T
// is contravariant (in). TypeScript infers variance structurally; the in and out
// annotations document the intent and let the compiler verify it.

export interface Producer<out T> {
  get(): T;
}

export interface Consumer<in T> {
  accept(value: T): void;
}

// A unannotated generic with both reads and writes is invariant.

// ============================================================================
// 8. When not to use a generic
// ============================================================================
// A type parameter that appears only once in a signature does not relate
// anything; the concrete type is simpler. Generics are appropriate when two or
// more positions must share a type, such as an argument and a return value, or
// an array and a callback.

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
