/* ============================================================================
   TYPESCRIPT LESSON 1: BASIC TYPES AND EVERYDAY ANNOTATIONS

   Scope: primitives, inference versus annotation, arrays and tuples, the
   special types any/unknown/void/never, unions and literal types, const
   assertions, satisfies, and type assertions. Types are erased at runtime;
   runtime validation is covered in lesson 10.
   ============================================================================ */

// ============================================================================
// 1. Type checking and inference
// ============================================================================
// TypeScript checks the program before execution using static types. When the
// type of a value is evident from its initializer, inference is preferred over
// an explicit annotation: the annotation adds no information.

const username = "Ada"; // inferred as the literal type "Ada" (const binding)
let score = 100; // inferred as number (let binding, reassignable)
let isLoggedIn: boolean = true; // explicit annotation, optional here
const hugeNumber: bigint = 9_007_199_254_740_993n;
const uniqueKey: symbol = Symbol("id");

// With strictNullChecks enabled, null and undefined are distinct types and are
// not assignable to string, number, or other types.
let nickname: string | null = null;
nickname = "The Enchantress of Numbers";

// ============================================================================
// 2. Arrays and tuples
// ============================================================================
// T[] and Array<T> are equivalent. A readonly array type rejects mutating
// methods at compile time.

const scores: number[] = [95, 88, 72];
const tags: Array<string> = ["ts", "frontend"];
const frozenTags: readonly string[] = ["immutable", "safe"];
// frozenTags.push("nope"); // compile error: readonly array

// With noUncheckedIndexedAccess, indexed reads include undefined because the
// index may be out of range.
export function firstScoreOrZero(list: readonly number[]): number {
  const first = list[0]; // number | undefined
  return first ?? 0;
}

// A tuple fixes the length and the type of each position. Labels document the
// meaning of each position; optional and rest elements are supported.

export type Coordinate = [x: number, y: number];
export type HttpResult = [status: number, body: string, cached?: boolean];
export type CsvRow = [id: number, ...columns: string[]];

const originPoint: Coordinate = [0, 0];
const okResponse: HttpResult = [200, "OK"];
const sampleRow: CsvRow = [1, "Ada", "Engineer", "London"];

// ============================================================================
// 3. Special types: any, unknown, void, never
// ============================================================================
// any disables type checking for the value and spreads that loss through every
// use. unknown accepts any value but requires narrowing before use. void marks
// a function that returns no useful value. never describes a value that cannot
// exist: a function that always throws or a branch that is unreachable.

export function describeUnknown(value: unknown): string {
  if (typeof value === "string") {
    return `Text (${value.length} chars): ${value.toUpperCase()}`;
  }
  if (typeof value === "number") {
    return `Number: ${value.toFixed(2)}`;
  }
  if (typeof value === "boolean") {
    return `Boolean: ${value ? "yes" : "no"}`;
  }
  return "Other value";
}

export function logBanner(message: string): void {
  if (!message) return;
  // side-effect only
}

export function fail(reason: string): never {
  throw new Error(reason);
}

// ============================================================================
// 4. Union and literal types
// ============================================================================
// A union accepts one of several types. A literal type restricts a value to the
// exact listed literals. A union permits only the members shared by every
// constituent until the value is narrowed.

export type Theme = "light" | "dark" | "system";
export type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
export type UserId = string | number;

export function formatUserId(id: UserId): string {
  if (typeof id === "string") {
    return id.trim().toUpperCase();
  }
  return `USER-${id}`;
}

export function getThemeBackground(theme: Theme): string {
  switch (theme) {
    case "light":
      return "#ffffff";
    case "dark":
      return "#0f172a";
    case "system":
      return "auto";
  }
}

// ============================================================================
// 5. Const assertions (`as const`)
// ============================================================================
// Without a const assertion, object and array properties widen to string or
// number. `as const` preserves literal types and makes the value deeply
// readonly.

export const HTTP_METHODS = ["GET", "POST", "PUT", "DELETE"] as const;
// Type: readonly ["GET", "POST", "PUT", "DELETE"]

export type HttpMethod = (typeof HTTP_METHODS)[number];
// Type: "GET" | "POST" | "PUT" | "DELETE"

export const APP_CONFIG = {
  name: "TypeScript Hub",
  retries: 3,
  defaultTheme: "dark",
} as const;

// ============================================================================
// 6. The satisfies operator
// ============================================================================
// An annotated binding widens to the annotation and loses the specific types of
// its properties. `satisfies` checks the value against a type while preserving
// the inferred literal types.

type ColorValue = string | [r: number, g: number, b: number];

export const PALETTE = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Record<string, ColorValue>;

// Each property keeps its precise type after the check:
export const greenUpper: string = PALETTE.green.toUpperCase();
export const redChannel: number = PALETTE.red[0];

// ============================================================================
// 7. Type assertions and non-null assertions
// ============================================================================
// `value as T` is a compile-time assertion. It performs no conversion or
// validation, so an incorrect assertion fails at runtime. Prefer narrowing or
// runtime validation.
//
// The postfix `!` non-null assertion removes null and undefined from a type
// without a check. Prefer an explicit null check or a fallback.

export function parseSafeNumberFromAssertionDemo(raw: unknown): number {
  // Avoid `return raw as number`: it is a compile-time claim, not a check.
  if (typeof raw === "number" && !Number.isNaN(raw)) {
    return raw;
  }
  return 0;
}

export const basicsSummary = {
  username,
  score,
  isLoggedIn,
  hugeNumber,
  uniqueKeyDescription: uniqueKey.description,
  nickname,
  originPoint,
  okResponse,
  sampleRow,
  tags,
  frozenTags,
  firstScore: firstScoreOrZero(scores),
  appName: APP_CONFIG.name,
  greenUpper,
  redChannel,
};
// ============================================================================
// 8. References
// ============================================================================
// TypeScript Handbook — The Basics
// https://www.typescriptlang.org/docs/handbook/2/basic-types.html
//
// TypeScript Handbook — Everyday Types
// https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
//
// TypeScript 4.9 Release Notes — satisfies
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html
//
// TypeScript Handbook — Type Assertions
// https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions

// ============================================================================
// 9. Review questions
// ============================================================================
// 1. When should a type annotation be used instead of inference?
// 2. What changes when strictNullChecks is enabled?
// 3. Why can an indexed read be number | undefined under
//    noUncheckedIndexedAccess?
// 4. State the difference between any and unknown.
// 5. When is never an appropriate return type?
// 6. What does a const assertion preserve, and what does it make readonly?
// 7. How does satisfies differ from an annotated variable?
// 8. Why is a type assertion not a runtime check?

