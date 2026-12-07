/* ============================================================================
   TYPESCRIPT LESSON 3: FUNCTIONS, SIGNATURES, AND OVERLOADS

   Scope: function type expressions and contextual typing, call and construct
   signatures, optional/default/rest parameters, the void callback rule,
   overloads, the this parameter, and async return types.
   ============================================================================ */

// ============================================================================
// 1. Function types and contextual typing
// ============================================================================
// A function type is written as (parameters) => returnType. When a function is
// passed where a function type is expected, its parameter types are inferred
// from that type (contextual typing).

export type Formatter = (value: number) => string;

export function formatList(numbers: readonly number[], formatter: Formatter): string[] {
  return numbers.map((n) => formatter(n));
}

export const asDollars: Formatter = (amount) => `$${amount.toFixed(2)}`;

// ============================================================================
// 2. Call signatures and construct signatures
// ============================================================================
// A call signature describes a callable object that also carries properties.
// A construct signature describes a value that can be called with new.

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
// An optional parameter has type T | undefined. A default parameter infers its
// type from the default and is optional at the call site. A rest parameter
// collects the remaining arguments into a typed array and must be last.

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
// A callback type that returns void means the caller ignores the return value.
// A function returning a value is therefore assignable to a void-returning
// callback type: `() => number` is assignable to `() => void`. A function
// declaration annotated to return void may not return a value.

export function runCallback(cb: () => void): void {
  cb();
}

const bucket: number[] = [];
runCallback(() => bucket.push(42)); // allowed: the return value is ignored

// ============================================================================
// 5. Function overloads
// ============================================================================
// Overloads describe one callable with several signatures whose return types
// depend on their inputs. The implementation signature follows the overload
// signatures and is not directly callable from outside the function. Prefer a
// union parameter when the return type does not vary.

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
// A parameter named this declares the expected receiver type. It is erased at
// compile time and is not a runtime argument.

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
// An async function always returns a Promise. The annotation describes the
// resolved value, so `Promise<T>` is written explicitly when the function has
// no return expression that would infer it.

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
