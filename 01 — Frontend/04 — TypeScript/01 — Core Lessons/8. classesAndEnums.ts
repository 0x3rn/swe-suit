/* ============================================================================
   LESSON 8: CLASSES, ACCESS MODIFIERS & ENUMS VS `as const`
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   TypeScript classes are standard JavaScript classes PLUS compile-time contracts:
   - Who can read/write a field (`public`, `protected`, `private`, `readonly`)
   - Whether a class fulfills an interface (`implements`)
   - Catching broken method overrides (`override`)
   - Enforcing shared templates (`abstract`)

   TOPICS COVERED (Official Handbook: Classes + Enums + TS 5.8 `--erasableSyntaxOnly`):
   1. Fields, `readonly`, and visibility (`public`, `protected`, `private`)
   2. TypeScript `private` vs JavaScript `#private` (HUGE runtime difference!)
   3. `implements` (checking a class fulfills a contract)
   4. `extends`, `super`, and `override` (`noImplicitOverride`)
   5. `abstract` classes and abstract methods
   6. Static members & `static {}` initialization blocks
   7. Generic classes (`class Box<T>`)
   8. `enum` vs `const enum` vs `as const` objects (and WHY modern TS prefers `as const`!)
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. ACCESS MODIFIERS & REAL RUNTIME `#private` FIELDS
// ----------------------------------------------------------------------------
// CRITICAL DIFFERENCE:
// - TypeScript `private balance`: ONLY checked at compile time! Disappears in JS output.
// - JavaScript `#balance`: TRUE runtime privacy enforced by the JS engine itself!
//
// In modern TypeScript (ES2022+), prefer `#field` for real runtime encapsulation,
// and avoid "parameter properties" (`constructor(private x: number)`) if you want
// compatibility with Node's native type-stripping (`--erasableSyntaxOnly`).

export interface Printable {
  summary(): string;
}

export class BankAccount implements Printable {
  readonly accountNumber: string;
  protected owner: string;
  #balanceCents: number; // Real JS runtime private field!

  constructor(accountNumber: string, owner: string, openingBalanceCents = 0) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.#balanceCents = openingBalanceCents;
  }

  get balanceCents(): number {
    return this.#balanceCents;
  }

  deposit(cents: number): number {
    if (cents <= 0) {
      throw new Error("Deposit amount must be positive");
    }
    this.#balanceCents += cents;
    return this.#balanceCents;
  }

  withdraw(cents: number): number {
    if (cents <= 0) {
      throw new Error("Withdrawal amount must be positive");
    }
    if (cents > this.#balanceCents) {
      throw new Error("Insufficient funds");
    }
    this.#balanceCents -= cents;
    return this.#balanceCents;
  }

  summary(): string {
    return `${this.owner} (${this.accountNumber}): $${(this.#balanceCents / 100).toFixed(2)}`;
  }
}

// ----------------------------------------------------------------------------
// 2. INHERITANCE (`extends`) & `override` (`noImplicitOverride: true`)
// ----------------------------------------------------------------------------
// With `noImplicitOverride: true`, you MUST write `override` when replacing a parent method.
// If someone later renames or deletes the parent method, TypeScript IMMEDIATELY warns you!
export class SavingsAccount extends BankAccount {
  readonly interestRate: number;

  constructor(accountNumber: string, owner: string, openingBalanceCents: number, interestRate: number) {
    super(accountNumber, owner, openingBalanceCents);
    this.interestRate = interestRate;
  }

  applyInterest(): number {
    const earned = Math.round(this.balanceCents * this.interestRate);
    if (earned > 0) {
      this.deposit(earned);
    }
    return this.balanceCents;
  }

  override summary(): string {
    return `[Savings ${(this.interestRate * 100).toFixed(1)}%] ${super.summary()}`;
  }
}

// ----------------------------------------------------------------------------
// 3. ABSTRACT CLASSES & STATIC BLOCKS
// ----------------------------------------------------------------------------
// An `abstract` class CANNOT be instantiated directly with `new`.
// It provides shared code AND forces every subclass to implement abstract methods.
export abstract class NotificationChannel {
  static defaultRetries: number;

  // Static initialization block runs once when the class is first evaluated
  static {
    NotificationChannel.defaultRetries = 3;
  }

  abstract readonly channelName: string;
  abstract formatPayload(message: string): string;

  send(message: string): string {
    return `[${this.channelName}] ${this.formatPayload(message)}`;
  }
}

export class EmailChannel extends NotificationChannel {
  readonly channelName = "email";

  formatPayload(message: string): string {
    return `Subject: Alert | Body: ${message}`;
  }
}

// ----------------------------------------------------------------------------
// 4. GENERIC CLASSES
// ----------------------------------------------------------------------------
export class Stack<T> {
  #items: T[] = [];

  push(item: T): void {
    this.#items.push(item);
  }

  pop(): T | undefined {
    return this.#items.pop();
  }

  peek(): T | undefined {
    return this.#items[this.#items.length - 1];
  }

  get size(): number {
    return this.#items.length;
  }
}

// ----------------------------------------------------------------------------
// 5. `enum` VS `as const` OBJECTS (MODERN TS 5.8+ BEST PRACTICE!)
// ----------------------------------------------------------------------------
// TypeScript has `enum` and `const enum`, which emit extra JS code at runtime:
//
//   enum Direction { Up = "UP", Down = "DOWN" }
//
// WHY MODERN TYPESCRIPT (AND TS 5.8 `--erasableSyntaxOnly` + Node native TS)
// RECOMMENDS `as const` OBJECTS INSTEAD OF `enum`:
// 1. Numeric enums allow unsafe numbers (reverse mapping quirks).
// 2. `const enum` breaks with `isolatedModules` / bundlers / libraries.
// 3. `enum` is NOT pure JS syntax — Node's built-in type stripping rejects it!
// 4. An `as const` object is 100% standard JavaScript + gives identical autocomplete & safety!

export const HttpStatus = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
} as const;

export type HttpStatusCode = (typeof HttpStatus)[keyof typeof HttpStatus];
// Type is: 200 | 201 | 400 | 401 | 404

export function isSuccessStatus(code: HttpStatusCode): boolean {
  return code >= 200 && code < 300;
}
