/* ============================================================================
   LESSON 3: FUNCTIONS, SIGNATURES & OVERLOADS
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   A function is a machine with labeled input slots (parameters) and an output
   chute (return type). TypeScript checks that callers feed the right inputs
   and handle the real output — even for callbacks, async functions, and rest params!

   TOPICS COVERED (Official Handbook: More on Functions):
   1. Parameter & return type annotations (and when return inference is great)
   2. Function Type Expressions (`(a: string) => void`)
   3. Call Signatures (functions with attached properties) & Construct Signatures (`new`)
   4. Optional (`?`), Default (`=`), and Rest (`...args`) parameters
   5. Contextual Typing (why you don't need to type `.map((x) => ...)` parameters)
   6. The `void` Return Type Quirk (callback returning a value into `() => void`)
   7. Function Overloads vs Union Parameters (and why unions are usually simpler!)
   8. Typing `this` in functions
   9. Async functions & `Promise<T>`
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. FUNCTION TYPE EXPRESSIONS & CALLBACKS
// ----------------------------------------------------------------------------
export type Formatter = (value: number) => string;

export function formatList(numbers: readonly number[], formatter: Formatter): string[] {
  // Contextual typing: TS already knows `n` is `number` because `numbers` is `readonly number[]`.
  return numbers.map((n) => formatter(n));
}

export const asDollars: Formatter = (amount) => `$${amount.toFixed(2)}`;

// ----------------------------------------------------------------------------
// 2. CALL SIGNATURES & CONSTRUCT SIGNATURES
// ----------------------------------------------------------------------------
// In JS, functions are objects and can carry properties (e.g. `fn.description`).
// A Call Signature lets you describe a callable object with properties.
export type DescribableCalculator = {
  description: string;
  (a: number, b: number): number;
};

export function createAdder(): DescribableCalculator {
  const add = ((a: number, b: number) => a + b) as DescribableCalculator;
  add.description = "Adds two numbers";
  return add;
}

// Construct Signature: describes a class constructor callable with `new`.
export type ConstructorOf<T> = new (...args: never[]) => T;

export function instantiate<T>(Ctor: new () => T): T {
  return new Ctor();
}

// ----------------------------------------------------------------------------
// 3. OPTIONAL, DEFAULT & REST PARAMETERS
// ----------------------------------------------------------------------------
// - Optional param `suffix?: string` has type `string | undefined`.
// - Default param `times = 1` automatically infers `number` AND makes it optional for callers.
// - Rest param `...values: number[]` collects remaining arguments into a typed array.
export function repeatMessage(message: string, times = 1, suffix?: string): string {
  const repeated = Array.from({ length: Math.max(0, times) }, () => message).join(" ");
  return suffix ? `${repeated}${suffix}` : repeated;
}

export function sumAll(...nums: number[]): number {
  return nums.reduce((total, n) => total + n, 0);
}

// ----------------------------------------------------------------------------
// 4. THE `void` CALLBACK QUIRK (IMPORTANT INTERVIEW & REAL-WORLD FACT!)
// ----------------------------------------------------------------------------
// A function TYPE returning `void` (like `type Cb = () => void`) means:
//   "The caller will IGNORE whatever you return."
// That's why `arr.forEach((x) => dest.push(x))` works even though `Array.prototype.push` returns a number!
// HOWEVER, a literal function declaration `function f(): void { return 123; }` IS an error.
export function runCallback(cb: () => void): void {
  cb();
}

const bucket: number[] = [];
runCallback(() => bucket.push(42)); // Legal! Caller ignores the return value.

// ----------------------------------------------------------------------------
// 5. FUNCTION OVERLOADS (AND WHEN TO PREFER UNIONS)
// ----------------------------------------------------------------------------
// Use overloads ONLY when the RETURN TYPE depends on the INPUT TYPE(S).
// Rule: write 2+ overload signatures, followed by ONE implementation signature
// that is NOT directly callable from outside.

export function parseDate(timestamp: number): Date;
export function parseDate(year: number, month: number, day: number): Date;
export function parseDate(yearOrTimestamp: number, month?: number, day?: number): Date {
  if (month !== undefined && day !== undefined) {
    return new Date(Date.UTC(yearOrTimestamp, month - 1, day));
  }
  return new Date(yearOrTimestamp);
}

// RULE OF THUMB FROM THE OFFICIAL HANDBOOK:
// "Always prefer parameters with union types instead of overloads when possible."
// Example: `len(x: string | readonly unknown[]): number` is MUCH simpler than 2 overloads!
export function getLength(input: string | readonly unknown[]): number {
  return input.length;
}

// ----------------------------------------------------------------------------
// 6. DECLARING `this` IN A FUNCTION
// ----------------------------------------------------------------------------
// A fake first parameter named `this` tells TypeScript what `this` must be when called.
// It is erased at compile time and does NOT count as a real runtime argument!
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

// ----------------------------------------------------------------------------
// 7. ASYNC FUNCTIONS & `Promise<T>`
// ----------------------------------------------------------------------------
// Every `async` function automatically wraps its return value in `Promise<T>`.
export async function fetchSimulatedUser(id: number): Promise<{ id: number; name: string }> {
  return Promise.resolve({ id, name: `User #${id}` });
}
