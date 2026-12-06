/* ============================================================================
   LESSON 5: GENERICS MASTERY
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   A normal function takes VALUE parameters: `add(a, b)`.
   A generic function ALSO takes TYPE parameters: `identity<T>(value: T): T`.
   Think of `<T>` as a "blank label on a shipping box":
   - Put a `string` in -> the label becomes `string` -> you get a `string` back!
   - Put a `User` in   -> the label becomes `User`   -> you get a `User` back!
   No `any`, no lost types, no copy-pasting the same function 5 times.

   TOPICS COVERED (Official Handbook: Generics + TS 5.0 `const` + TS 5.4 `NoInfer`):
   1. Generic functions & automatic type argument inference
   2. Generic interfaces, types, and classes
   3. Constraints with `extends` (requiring a minimum shape)
   4. Using `keyof` in generic constraints (`getProperty<T, K extends keyof T>`)
   5. Default type parameters (`<T = string>`)
   6. `const` Type Parameters (TS 5.0+ — preserve literal types without `as const`!)
   7. `NoInfer<T>` (TS 5.4+ — stop one argument from polluting inference!)
   8. Variance Annotations (`in` / `out`) — plain-English explanation
   9. The Golden Rule: when NOT to use a generic
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. BASIC GENERIC FUNCTION
// ----------------------------------------------------------------------------
// You rarely need to write `identity<number>(42)` — TypeScript infers `T = number`!
export function identity<T>(value: T): T {
  return value;
}

export function wrapInArray<T>(item: T): [T] {
  return [item];
}

// Multiple type parameters: map an array of `TInput` to `TOutput`
export function mapItems<TInput, TOutput>(
  items: readonly TInput[],
  transform: (item: TInput, index: number) => TOutput,
): TOutput[] {
  return items.map(transform);
}

// ----------------------------------------------------------------------------
// 2. GENERIC INTERFACES & DEFAULT TYPE PARAMETERS
// ----------------------------------------------------------------------------
export interface ApiResponse<TData = unknown, TMeta = Record<string, never>> {
  ok: true;
  data: TData;
  meta?: TMeta;
}

export const defaultResponse: ApiResponse = {
  ok: true,
  data: { status: "healthy" },
};

// ----------------------------------------------------------------------------
// 3. GENERIC CONSTRAINTS (`extends`)
// ----------------------------------------------------------------------------
// Without a constraint, `T` could be anything (even `number` or `null`), so `item.length` fails.
// Adding `T extends { length: number }` says: "T can be ANY type that has a numeric `.length`."
export function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

// ----------------------------------------------------------------------------
// 4. `keyof` IN GENERIC CONSTRAINTS (100% SAFE PROPERTY ACCESS!)
// ----------------------------------------------------------------------------
// `K extends keyof T` means: "`key` MUST be a real key that actually exists on `obj`!"
export function getProperty<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// ----------------------------------------------------------------------------
// 5. `const` TYPE PARAMETERS (TypeScript 5.0+)
// ----------------------------------------------------------------------------
// Without `const`, passing `["admin", "editor"]` infers `T = string[]`.
// With `<const T>`, TypeScript preserves the EXACT readonly tuple `readonly ["admin", "editor"]`
// without forcing the caller to write `as const`!
export function defineRoutes<const T extends readonly string[]>(routes: T): T {
  return routes;
}

export const appRoutes = defineRoutes(["/", "/dashboard", "/settings"]);
// Type of `appRoutes` is: readonly ["/", "/dashboard", "/settings"]!

// ----------------------------------------------------------------------------
// 6. `NoInfer<T>` (TypeScript 5.4+)
// ----------------------------------------------------------------------------
// PROBLEM:
//   function pickColor<C extends string>(colors: C[], defaultColor: C)
//   If someone calls `pickColor(["red", "blue"], "green")`, TS widens `C` to
//   `"red" | "blue" | "green"` instead of catching the typo `"green"`!
//
// SOLUTION: Wrap `defaultColor: NoInfer<C>` so TS ONLY infers `C` from `colors`,
// and then CHECKS `defaultColor` against that inferred union!
export function createPalette<C extends string>(
  colors: readonly C[],
  defaultColor: NoInfer<C>,
): { colors: readonly C[]; defaultColor: C } {
  return { colors, defaultColor };
}

export const validPalette = createPalette(["red", "green", "blue"], "blue");
// createPalette(["red", "green", "blue"], "purple"); // Compile error! "purple" is not in C!

// ----------------------------------------------------------------------------
// 7. VARIANCE ANNOTATIONS (`out` = Covariant, `in` = Contravariant)
// ----------------------------------------------------------------------------
// Plain-English intuition:
// - Producer (`out T`): ONLY outputs `T` (e.g. a Getter `() => T`).
//   If Dog extends Animal, then `Producer<Dog>` can safely be used where `Producer<Animal>` is expected.
// - Consumer (`in T`): ONLY accepts `T` (e.g. a Handler `(val: T) => void`).
//   A handler that can handle ANY `Animal` can safely handle a `Dog`!
export interface Producer<out T> {
  get(): T;
}

export interface Consumer<in T> {
  accept(value: T): void;
}

// ----------------------------------------------------------------------------
// 8. GOLDEN RULE: WHEN NOT TO USE A GENERIC
// ----------------------------------------------------------------------------
// If a type parameter `<T>` only appears ONCE in the function signature,
// you probably don't need a generic!
//   BAD:  function greet<Str extends string>(s: Str): void
//   GOOD: function greet(s: string): void
// Generics exist to RELATE two or more types (like input -> output, or array -> callback).
