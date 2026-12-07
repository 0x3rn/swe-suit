/* ============================================================================
   TYPESCRIPT LESSON 2: NARROWING AND CONTROL FLOW ANALYSIS

   Scope: typeof, truthiness, equality, in, and instanceof narrowing,
   discriminated unions with exhaustiveness checks, custom and inferred type
   predicates, and assertion functions. Runtime validation is covered in
   lesson 10.
   ============================================================================ */

// ============================================================================
// 1. Narrowing with typeof
// ============================================================================
// TypeScript follows the control flow of checks and narrows a union inside each
// branch. A typeof check narrows primitives; the `typeof null === "object"`
// result means null must be handled separately before treating a value as an
// object.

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
// A truthiness check removes the falsy members of a union, which can be incorrect
// when 0 or "" are valid values. A loose comparison with null (`value != null`)
// removes exactly null and undefined and preserves other falsy values.

export function multiplyIfPresent(value: number | null | undefined, factor: number): number | null {
  if (value == null) {
    return null;
  }
  return value * factor;
}

// ============================================================================
// 3. Narrowing with in and instanceof
// ============================================================================
// The in operator narrows by property presence. instanceof narrows by
// constructor and prototype chain.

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
// A discriminated union gives every member a shared literal property. Switching
// on that property narrows each branch to one member. An assertNever helper
// turns an unhandled member into a compile error.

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

// Modeling asynchronous state as a discriminated union makes invalid states
// unrepresentable: a success state always has data, and a loading state never does.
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
// A function declared to return `param is T` narrows the argument at every call
// site where its return value is used in a condition. The predicate must be
// sound: it asserts a fact at compile time that is not checked by the compiler.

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
// TypeScript 5.5 and later infer a type predicate for simple filter callbacks.
// The result of a callback that removes null or undefined is typed as T[] rather
// than (T | null | undefined)[].

export function removeNullish<T>(items: readonly (T | null | undefined)[]): T[] {
  return items.filter((item) => item != null);
}

// ============================================================================
// 7. Assertion functions
// ============================================================================
// An assertion function returns nothing and throws when the condition fails.
// After a normal return, TypeScript narrows the value for the rest of the scope.
// The assertion signature must name an explicit type.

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
