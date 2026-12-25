/* ============================================================================
   TYPESCRIPT LESSON 2: NARROWING AND CONTROL FLOW ANALYSIS

   When a variable could be more than one type (a union), TypeScript watches
   your `if` and `switch` checks to figure out which type it is inside each
   branch. This lesson covers every way to narrow types safely.
   ============================================================================ */

// ============================================================================
// 1. Narrowing with typeof
// ============================================================================
// TypeScript tracks your `if` checks and narrows a union automatically.
// Use `typeof` for primitives—remember `typeof null` is `"object"`, so check
// for `null` (or arrays with `Array.isArray()`) separately.

export function padLeft(padding: number | string, input: string): string {
  if (typeof padding === "number") {
    return " ".repeat(Math.max(0, padding)) + input;
  }
  return padding + input;
}

export function printAll(strs: string | string[] | null): string {
  if (Array.isArray(strs)) {
    return strs.join(", ");
  }
  if (typeof strs === "string") {
    return strs;
  }
  return "(empty)";
}

// ============================================================================
// 2. Truthiness and equality narrowing
// ============================================================================
// `if (value)` drops falsy values—be careful, because that also drops valid
// inputs like `0` or `""`. Checking `value == null` removes only `null` and
// `undefined` while keeping `0`, `false`, and `""`.

export function multiplyIfPresent(value: number | null | undefined, factor: number): number | null {
  if (value == null) {
    return null;
  }
  return value * factor;
}

// ============================================================================
// 3. Narrowing with in and instanceof
// ============================================================================
// Use `"prop" in obj` to check whether an object has a property, and
// `val instanceof Class` to check what class created it.

export type Fish = { name: string; swim: () => string };
export type Bird = { name: string; fly: () => string };

export function moveAnimal(animal: Fish | Bird): string {
  if ("swim" in animal) {
    return animal.swim();
  }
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

// ============================================================================
// 4. Discriminated unions and exhaustiveness
// ============================================================================
// Give every object in a union a shared literal tag (like `kind` or `status`).
// A `switch` on that tag tells TypeScript the exact object shape in each case,
// and passing `default` to `assertNever` makes missing cases a compile error.

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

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
      return assertNever(shape);
  }
}

// Modeling async states this way prevents impossible combos—a `"success"`
// state always has `data`, and `"loading"` never does:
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

// ============================================================================
// 5. Custom type predicates
// ============================================================================
// A helper returning `param is T` teaches TypeScript what an `if` check
// proves. TypeScript trusts your check here—if your logic is wrong, the type
// will lie, so keep predicates simple and accurate.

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
    return user.permissions;
  }
  return [];
}

// ============================================================================
// 6. Inferred type predicates
// ============================================================================
// Starting in TypeScript 5.5, simple `.filter()` callbacks automatically
// narrow out `null` and `undefined`—no manual `item is T` annotation needed.

export function removeNullish<T>(items: readonly (T | null | undefined)[]): T[] {
  return items.filter((item) => item != null);
}

// ============================================================================
// 7. Assertion functions
// ============================================================================
// An assertion function checks a value and throws if it is invalid. If it
// returns normally, TypeScript narrows that variable for every line after it.

export function assertNonEmptyString(value: unknown, fieldName: string): asserts value is string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${fieldName} must be a non-empty string`);
  }
}

export function greetValidated(rawName: unknown): string {
  assertNonEmptyString(rawName, "name");
  return `Hello, ${rawName.trim()}!`;
}

// ============================================================================
// 8. References
// ============================================================================
// TypeScript Handbook — Narrowing
// https://www.typescriptlang.org/docs/handbook/2/narrowing.html
//
// TypeScript 5.5 Release Notes — Inferred Type Predicates
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html
//
// TypeScript Handbook — Everyday Types (union types)
// https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types

// ============================================================================
// 9. Review questions
// ============================================================================
// 1. Why must null be handled separately after a typeof check for objects?
// 2. When does a truthiness check incorrectly remove a valid union member?
// 3. How does `value != null` differ from `value !== null`?
// 4. What does the in operator narrow, and what does instanceof narrow?
// 5. Why does a discriminated union make invalid states unrepresentable?
// 6. How does assertNever turn a missing case into a compile error?
// 7. What obligation does a custom type predicate place on the implementation?
// 8. What changed about filter callbacks in TypeScript 5.5?
// 9. Why must the type predicate in an assertion function be explicit?
