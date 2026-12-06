/* ============================================================================
   LESSON 2: NARROWING & CONTROL FLOW ANALYSIS
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   Suppose a box might hold a Cat OR a Dog (`Cat | Dog`).
   Before you call `.bark()`, you have to look inside the box to PROVE it's a Dog.
   "Narrowing" is TypeScript watching your `if`, `switch`, `typeof`, `in`, and
   `instanceof` checks and AUTOMATICALLY shrinking the type inside each branch!

   TOPICS COVERED (Official Handbook: Narrowing + TS 5.5 Inferred Predicates):
   1. `typeof` type guards (including the JS `typeof null === "object"` trap)
   2. Truthiness narrowing (`if (val)`) & the `0` / `""` pitfall
   3. Equality narrowing (`===`, `!==`, `== null`)
   4. The `in` operator narrowing
   5. `instanceof` narrowing
   6. Discriminated Unions (Tagged Unions) — the #1 TypeScript superpower!
   7. Custom Type Predicates (`x is Type`)
   8. TypeScript 5.5 Inferred Type Predicates (`.filter()` finally works cleanly!)
   9. Assertion Functions (`asserts x is Type`)
   10. Exhaustiveness Checking with `never`
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. `typeof` NARROWING
// ----------------------------------------------------------------------------
export function padLeft(padding: number | string, input: string): string {
  if (typeof padding === "number") {
    // Here TypeScript KNOWS `padding` is `number`
    return " ".repeat(Math.max(0, padding)) + input;
  }
  // Here TypeScript KNOWS `padding` is `string`
  return padding + input;
}

// Watch out for JavaScript's famous quirk: `typeof null === "object"`!
export function printAll(strs: string | string[] | null): string {
  // Always check `strs !== null` (or `Array.isArray(strs)`) before treating it as an object/array.
  if (Array.isArray(strs)) {
    return strs.join(", ");
  }
  if (typeof strs === "string") {
    return strs;
  }
  return "(empty)";
}

// ----------------------------------------------------------------------------
// 2. TRUTHINESS & EQUALITY NARROWING
// ----------------------------------------------------------------------------
// `value != null` (loose inequality with null) cleanly checks BOTH `null` AND `undefined`
// while keeping falsy valid values like `0` and `""`!
export function multiplyIfPresent(value: number | null | undefined, factor: number): number | null {
  if (value == null) {
    return null;
  }
  // `value` is strictly `number` here — even when value is 0!
  return value * factor;
}

// ----------------------------------------------------------------------------
// 3. `in` OPERATOR & `instanceof` NARROWING
// ----------------------------------------------------------------------------
export type Fish = { name: string; swim: () => string };
export type Bird = { name: string; fly: () => string };

export function moveAnimal(animal: Fish | Bird): string {
  if ("swim" in animal) {
    // TypeScript knows `animal` is `Fish`
    return animal.swim();
  }
  // TypeScript knows `animal` is `Bird`
  return animal.fly();
}

export function formatErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  if (typeof err === "string") {
    return err;
  }
  return "Unknown error";
}

// ----------------------------------------------------------------------------
// 4. DISCRIMINATED UNIONS (TAGGED UNIONS) + `never` EXHAUSTIVENESS
// ----------------------------------------------------------------------------
// Give every union member a shared literal tag property (like `kind`, `type`, or `status`).
// Switching on that tag lets TypeScript know the EXACT shape of every branch.

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

// Exhaustiveness helper: if you add `{ kind: "square"; side: number }` to `Shape`
// and forget to handle it in `getArea`, TypeScript will IMMEDIATELY flag a compile error!
export function assertNever(value: never): never {
  throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
}

export function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return 0.5 * shape.base * shape.height;
    default:
      // If all cases are handled, `shape` has type `never` here!
      return assertNever(shape);
  }
}

// Real-world API state modeled with a Discriminated Union (impossible states become impossible!):
export type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

export function renderAsyncSummary<T>(state: AsyncState<T>, format: (data: T) => string): string {
  switch (state.status) {
    case "idle":
      return "Ready";
    case "loading":
      return "Loading...";
    case "success":
      return format(state.data);
    case "error":
      return `Error: ${state.message}`;
  }
}

// ----------------------------------------------------------------------------
// 5. CUSTOM TYPE PREDICATES (`x is Type`)
// ----------------------------------------------------------------------------
// When a reusable helper checks a type, return `param is TargetType` so TypeScript
// narrows the variable wherever the helper is called!
export interface AdminUser {
  id: string;
  role: "admin";
  permissions: string[];
}

export interface GuestUser {
  id: string;
  role: "guest";
}

export type AppUser = AdminUser | GuestUser;

export function isAdmin(user: AppUser): user is AdminUser {
  return user.role === "admin";
}

export function listAdminPermissions(user: AppUser): string[] {
  if (isAdmin(user)) {
    return user.permissions; // Narrowed to AdminUser!
  }
  return [];
}

// ----------------------------------------------------------------------------
// 6. TYPESCRIPT 5.5+ INFERRED TYPE PREDICATES
// ----------------------------------------------------------------------------
// Before TS 5.5, `[1, undefined, 2].filter((x) => x !== undefined)` stayed `(number | undefined)[]`.
// Since TS 5.5, TypeScript AUTOMATICALLY infers a type predicate for simple filter callbacks!
export function removeNullish<T>(items: readonly (T | null | undefined)[]): T[] {
  // TypeScript 5.5+ infers `(item): item is T` automatically!
  return items.filter((item) => item != null);
}

// ----------------------------------------------------------------------------
// 7. ASSERTION FUNCTIONS (`asserts condition` / `asserts val is T`)
// ----------------------------------------------------------------------------
// Unlike type predicates (which return true/false), assertion functions THROW if the check fails.
// After the call returns normally, TypeScript narrows the variable for the rest of the function!
export function assertNonEmptyString(value: unknown, fieldName: string): asserts value is string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${fieldName} must be a non-empty string`);
  }
}

export function greetValidated(rawName: unknown): string {
  assertNonEmptyString(rawName, "name");
  // TypeScript KNOWS `rawName` is `string` from this line onward!
  return `Hello, ${rawName.trim()}!`;
}
