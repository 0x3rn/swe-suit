/* ============================================================================
   TYPESCRIPT LESSON 3: FUNCTIONS, SIGNATURES, AND OVERLOADS

   This lesson covers typing functions cleanly: parameter defaults, callbacks
   that return `void`, overloads for varying return types, typing `this`, and
   `async` functions returning `Promise<T>`.
   ============================================================================ */

// ============================================================================
// 1. Function types and contextual typing
// ============================================================================
// Write a function type as `(params) => returnType`. When you pass an inline
// callback where a type is expected, TypeScript fills in the parameter types
// automatically (contextual typing)—you rarely need to annotate them twice.

export type Formatter = (value: number) => string;

export function formatList(numbers: readonly number[], formatter: Formatter): string[] {
  return numbers.map((n) => formatter(n));
}

export const asDollars: Formatter = (amount) => `$${amount.toFixed(2)}`;

// ============================================================================
// 2. Call signatures and construct signatures
// ============================================================================
// A call signature describes a function that also has properties attached to
// it. A construct signature (`new (...) => T`) describes a class or constructor.

export type DescribableCalculator = {
  description: string;
  (a: number, b: number): number;
};

export function createAdder(): DescribableCalculator {
  const add = ((a: number, b: number) => a + b) as DescribableCalculator;
  add.description = "Adds two numbers";
  return add;
}

export type ConstructorOf<T> = new (...args: never[]) => T;

export function instantiate<T>(Ctor: new () => T): T {
  return new Ctor();
}

// ============================================================================
// 3. Optional, default, and rest parameters
// ============================================================================
// Optional parameters (`suffix?`) can be `undefined`. Default parameters
// (`times = 1`) are optional for callers and infer their type from the default.
// Rest parameters (`...nums`) gather extra arguments into an array at the end.

export function repeatMessage(message: string, times = 1, suffix?: string): string {
  const repeated = Array.from({ length: Math.max(0, times) }, () => message).join(" ");
  return suffix ? `${repeated}${suffix}` : repeated;
}

export function sumAll(...nums: number[]): number {
  return nums.reduce((total, n) => total + n, 0);
}

// ============================================================================
// 4. The void callback rule
// ============================================================================
// When a callback type returns `void`, it means "the caller ignores whatever
// you return." That is why `() => bucket.push(42)` (which returns a number) is
// allowed for `() => void`, while a standalone `void` function still cannot
// return a value.

export function runCallback(cb: () => void): void {
  cb();
}

const bucket: number[] = [];
runCallback(() => bucket.push(42)); // allowed: the return value is ignored

// ============================================================================
// 5. Function overloads
// ============================================================================
// Overloads let one function accept different input shapes with matching
// signatures. Callers can only use the overload lines above—the final
// implementation line is hidden from them. If a simple union parameter works,
// prefer that over overloads.

export function parseDate(timestamp: number): Date;
export function parseDate(year: number, month: number, day: number): Date;
export function parseDate(yearOrTimestamp: number, month?: number, day?: number): Date {
  if (month !== undefined && day !== undefined) {
    return new Date(Date.UTC(yearOrTimestamp, month - 1, day));
  }
  return new Date(yearOrTimestamp);
}

export function getLength(input: string | readonly unknown[]): number {
  return input.length;
}

// ============================================================================
// 6. Declaring this in a function
// ============================================================================
// A fake first parameter named `this` tells TypeScript what object `this` must
// be when the function is called. TypeScript removes it before the code runs.

export interface CounterBox {
  count: number;
  increment(this: CounterBox, step?: number): number;
}

export const counterBox: CounterBox = {
  count: 0,
  increment(this: CounterBox, step = 1) {
    this.count += step;
    return this.count;
  },
};

// ============================================================================
// 7. Async functions and Promise<T>
// ============================================================================
// Every `async` function wraps its return value in a `Promise`. Annotate it as
// `Promise<T>`, where `T` is the value you get after `await`.

export async function fetchSimulatedUser(id: number): Promise<{ id: number; name: string }> {
  return Promise.resolve({ id, name: `User #${id}` });
}

// ============================================================================
// 8. REFERENCES
// ============================================================================
// TypeScript Handbook — More on Functions
// https://www.typescriptlang.org/docs/handbook/2/functions.html
//
// TypeScript Handbook — Function Overloads
// https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads
//
// TypeScript Handbook — The this parameter
// https://www.typescriptlang.org/docs/handbook/2/functions.html#declaring-this-in-a-function

// ============================================================================
// 9. Review questions
// ============================================================================
// 1. What does contextual typing infer, and why is the annotation unnecessary
//    on a map callback?
// 2. When is a call signature required instead of a plain function type?
// 3. What does a construct signature describe?
// 4. How does an optional parameter differ from a default parameter?
// 5. Why is () => number assignable to () => void?
// 6. When should overloads be used instead of a union parameter?
// 7. Why is the implementation signature of an overload not callable?
// 8. What does the this parameter affect, and why is it not a runtime argument?
// 9. What does an async function always return?
