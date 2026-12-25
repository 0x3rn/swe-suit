/* ============================================================================
   TYPESCRIPT LESSON 1: BASIC TYPES AND EVERYDAY ANNOTATIONS

   This lesson teaches TypeScript's everyday building blocks: how it guesses
   (infers) types, checks arrays and tuples, and keeps unions safe. All types
   disappear when your code runs—Lesson 10 covers runtime checking.
   ============================================================================ */

// ============================================================================
// 1. Type checking and inference
// ============================================================================
// TypeScript checks your code before it runs. When the starting value makes
// the type obvious, skip the type annotation and let TypeScript infer it.

const username = "Ada"; // inferred as the literal type "Ada" (const binding)
let score = 100; // inferred as number (let binding, reassignable)
let isLoggedIn: boolean = true; // explicit annotation, optional here
const hugeNumber: bigint = 9_007_199_254_740_993n;
const uniqueKey: symbol = Symbol("id");

// With `strictNullChecks` turned on, `null` and `undefined` are separate types
// —you cannot assign them to a `string` or `number` unless you allow it.
let nickname: string | null = null;
nickname = "The Enchantress of Numbers";

// ============================================================================
// 2. Arrays and tuples
// ============================================================================
// `T[]` and `Array<T>` mean the same thing. Adding `readonly` stops you from
// accidentally calling mutating methods like `push()` or `pop()`.

const scores: number[] = [95, 88, 72];
const tags: Array<string> = ["ts", "frontend"];
const frozenTags: readonly string[] = ["immutable", "safe"];
// frozenTags.push("nope"); // compile error: readonly array

// With `noUncheckedIndexedAccess` enabled, reading `list[0]` is typed as
// `number | undefined` because the array might be empty.
export function firstScoreOrZero(list: readonly number[]): number {
  const first = list[0]; // number | undefined
  return first ?? 0;
}

// A tuple is a fixed-length array where each slot has its own type. Labels
// (like `x: number`) make each slot easier to read, and slots can be optional.

export type Coordinate = [x: number, y: number];
export type HttpResult = [status: number, body: string, cached?: boolean];
export type CsvRow = [id: number, ...columns: string[]];

const originPoint: Coordinate = [0, 0];
const okResponse: HttpResult = [200, "OK"];
const sampleRow: CsvRow = [1, "Ada", "Engineer", "London"];

// ============================================================================
// 3. Special types: any, unknown, void, never
// ============================================================================
// - `any`: turns off type checking entirely (avoid—it hides bugs everywhere it flows).
// - `unknown`: accepts any value, but forces you to check its type before using it.
// - `void`: marks a function that does not return a useful value.
// - `never`: marks code that can never finish normally (like always throwing an error).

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
// A union (`A | B`) lets a value be one of several types. Literal types narrow
// that down to exact values like `"light" | "dark"`. Until you check which
// type you have, you can only use properties shared by every option.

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
// Normally, TypeScript widens `{ retries: 3 }` to `{ retries: number }`.
// Adding `as const` locks in the exact literal values and makes them readonly.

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
// Writing `: Record<string, ColorValue>` widens every property and loses
// whether a color is a string or an RGB tuple. `satisfies` validates the shape
// while keeping each property's exact inferred type.

type ColorValue = string | [r: number, g: number, b: number];

export const PALETTE = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Record<string, ColorValue>;

// Notice `PALETTE.green` is still known to be a string and `PALETTE.red` a tuple:
export const greenUpper: string = PALETTE.green.toUpperCase();
export const redChannel: number = PALETTE.red[0];

// ============================================================================
// 7. Type assertions and non-null assertions
// ============================================================================
// `value as T` tells TypeScript "trust me, this is a T"—it does zero checking
// or conversion at runtime. If you guess wrong, your app crashes when it runs.
//
// Similarly, `value!` strips `null` and `undefined` without checking. Prefer
// an explicit `if` check or a fallback value instead.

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

