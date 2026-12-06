/* ============================================================================
   LESSON 1: THE BASICS & EVERYDAY TYPES
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   Think of TypeScript as "JavaScript with a spell-checker for data shapes."

   - Before your code ever runs, TypeScript reads your files and checks:
     "Hey, you said `price` is a number, why are you passing it to `.toUpperCase()`?"
   - When you build/run your code, TypeScript ERASES all type annotations.
     At runtime, the browser or Node.js ONLY sees plain JavaScript!

   KEY RULE TO REMEMBER FOREVER:
   Types exist ONLY at compile time (while you write & build code).
   They DO NOT exist at runtime! (Lesson 10 shows how to validate real runtime data.)

   TOPICS COVERED (Official Handbook: The Basics + Everyday Types):
   1. Primitives (string, number, boolean, bigint, symbol, null, undefined)
   2. Type Inference vs Explicit Annotations
   3. Arrays & Tuples (including labeled & optional tuples)
   4. The Special Types: any vs unknown vs void vs never
   5. Union Types (|) & Literal Types
   6. `as const` (const assertions)
   7. The `satisfies` Operator (check shape WITHOUT losing exact types!)
   8. Type Assertions (`as`) & Non-Null Assertion (`!`) — and why to minimize them
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. PRIMITIVES & TYPE INFERENCE
// ----------------------------------------------------------------------------
// You CAN write explicit type annotations with `: TypeName`,
// but when TypeScript can already figure out the type from the value,
// LET IT INFER! Less clutter, same safety.

const username = "Ada"; // inferred as literal "Ada" (because it's const!)
let score = 100; // inferred as `number` (because `let` can be reassigned)
let isLoggedIn: boolean = true; // explicit annotation (optional here)
const hugeNumber: bigint = 9_007_199_254_740_993n;
const uniqueKey: symbol = Symbol("id");

// Under `"strict": true` (strictNullChecks), `null` and `undefined` are their own
// separate types — you CANNOT accidentally assign null to a string!
let nickname: string | null = null;
nickname = "The Enchantress of Numbers";

// ----------------------------------------------------------------------------
// 2. ARRAYS & TUPLES
// ----------------------------------------------------------------------------
// Two identical ways to type an array: `T[]` (most common) or `Array<T>`.
const scores: number[] = [95, 88, 72];
const tags: Array<string> = ["ts", "frontend"];
const frozenTags: readonly string[] = ["immutable", "safe"];
// frozenTags.push("nope"); // Error! `readonly` blocks mutating methods.

// Notice `noUncheckedIndexedAccess: true` in our tsconfig.json:
// Reading scores[0] has type `number | undefined`, because the array MIGHT be empty!
export function firstScoreOrZero(list: readonly number[]): number {
  const first = list[0]; // number | undefined
  return first ?? 0;
}

// TUPLES: fixed-length arrays where EACH position has its own specific type.
// Great for coordinates, [value, setter] pairs (like React's useState), or HTTP responses.
export type Coordinate = [x: number, y: number]; // labeled tuple for readability!
export type HttpResult = [status: number, body: string, cached?: boolean]; // optional 3rd item
export type CsvRow = [id: number, ...columns: string[]]; // rest element in tuple

const originPoint: Coordinate = [0, 0];
const okResponse: HttpResult = [200, "OK"];
const sampleRow: CsvRow = [1, "Ada", "Engineer", "London"];

// ----------------------------------------------------------------------------
// 3. THE FOUR SPECIAL TYPES: any, unknown, void, never
// ----------------------------------------------------------------------------
// Plain-English Cheat Sheet:
// - `any`     = "Turn off TypeScript completely for this value." (DANGEROUS — avoid!)
// - `unknown` = "I don't know what this is yet; FORCE me to check before using it." (SAFE!)
// - `void`    = "This function doesn't return a useful value."
// - `never`   = "This value can NEVER happen" (always throws, infinite loop, or impossible branch).

// SAFE alternative to `any`: accept `unknown` and narrow it first!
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

// `void`: function performs a side effect and returns nothing meaningful.
export function logBanner(message: string): void {
  if (!message) return;
  // side-effect only
}

// `never`: function NEVER finishes normally (always throws an error).
export function fail(reason: string): never {
  throw new Error(reason);
}

// ----------------------------------------------------------------------------
// 4. UNION TYPES (|) & LITERAL TYPES
// ----------------------------------------------------------------------------
// A Union (`A | B`) means "either A OR B".
// A Literal Type means "not just ANY string — ONLY these exact string values!"
export type Theme = "light" | "dark" | "system";
export type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
export type UserId = string | number;

export function formatUserId(id: UserId): string {
  // You can only use methods common to ALL union members until you narrow!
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

// ----------------------------------------------------------------------------
// 5. `as const` (CONST ASSERTIONS)
// ----------------------------------------------------------------------------
// Normally, TypeScript widens object properties:
//   const cfg = { method: "GET" } -> { method: string }
// Adding `as const` freezes the type to the EXACT literal values + makes it deeply readonly!
export const HTTP_METHODS = ["GET", "POST", "PUT", "DELETE"] as const;
// Type is: readonly ["GET", "POST", "PUT", "DELETE"]

export type HttpMethod = (typeof HTTP_METHODS)[number];
// Type is: "GET" | "POST" | "PUT" | "DELETE"

export const APP_CONFIG = {
  name: "TypeScript Hub",
  retries: 3,
  defaultTheme: "dark",
} as const;

// ----------------------------------------------------------------------------
// 6. THE `satisfies` OPERATOR (Modern TypeScript 4.9+)
// ----------------------------------------------------------------------------
// PROBLEM:
//   If you write `const palette: Record<string, string | [number, number, number]> = { ... }`,
//   TypeScript FORGETS whether `palette.red` was a string or a tuple!
//
// SOLUTION: `satisfies` validates that the value matches a type WITHOUT widening it!
type ColorValue = string | [r: number, g: number, b: number];

export const PALETTE = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255],
} satisfies Record<string, ColorValue>;

// Because we used `satisfies`:
// - TypeScript verified every value is a valid `ColorValue` (catches typos/bad values!)
// - TypeScript STILL KNOWS `PALETTE.green` is a `string` and `PALETTE.red` is a tuple!
export const greenUpper: string = PALETTE.green.toUpperCase();
export const redChannel: number = PALETTE.red[0];

// ----------------------------------------------------------------------------
// 7. TYPE ASSERTIONS (`as`) & NON-NULL ASSERTION (`!`)
// ----------------------------------------------------------------------------
// `value as SomeType` tells TypeScript: "Trust me, I know better than you."
// WARNING: It performs ZERO runtime conversion or validation! If you're wrong, your app crashes.
// Prefer type narrowing (Lesson 2) or runtime validation (Lesson 10).
// Valid use case: narrowing a specific DOM element you know exists, or typing test fixtures.
export function parseSafeNumberFromAssertionDemo(raw: unknown): number {
  // BAD: `return raw as number;` -> lies if `raw` is "abc"!
  // GOOD: narrow at runtime instead:
  if (typeof raw === "number" && !Number.isNaN(raw)) {
    return raw;
  }
  return 0;
}

// Similarly, `value!` ("non-null assertion") tells TS "I promise this isn't null/undefined."
// Avoid `!` in production code — use an explicit `if (value == null)` check or `??` fallback.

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
