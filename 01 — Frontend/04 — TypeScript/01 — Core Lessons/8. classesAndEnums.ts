/* ============================================================================
   TYPESCRIPT LESSON 8: CLASSES, ACCESS MODIFIERS, AND ENUMS

   This lesson covers typing classes, choosing between compile-time `private`
   and real JavaScript `#private` fields, marking overrides, abstract classes,
   and why plain `as const` objects are usually safer than TypeScript `enum`.
   ============================================================================ */

// ============================================================================
// 1. Fields, visibility, and runtime privacy
// ============================================================================
// `public`, `protected`, and `private` only exist during type checking—they
// vanish at runtime. For real runtime privacy, use JavaScript `#field` syntax.
// Also skip parameter properties (`constructor(private x: number)`): they emit
// extra code and fail under `erasableSyntaxOnly` and Node's type stripping.

export interface Printable {
  summary(): string;
}

export class BankAccount implements Printable {
  readonly accountNumber: string;
  protected owner: string;
  #balanceCents: number;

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

// ============================================================================
// 2. Inheritance and override
// ============================================================================
// With `noImplicitOverride` enabled, replacing a parent method requires the
// `override` keyword—so renaming the parent method catches broken subclasses.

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

// ============================================================================
// 3. Abstract classes and static blocks
// ============================================================================
// An `abstract` class acts as a blueprint you cannot `new` directly—subclasses
// must fill in its `abstract` members. A `static { ... }` block runs once when
// the class itself is first loaded.

export abstract class NotificationChannel {
  static defaultRetries: number;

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

// ============================================================================
// 4. Generic classes
// ============================================================================
// Classes can take generic type parameters just like functions and interfaces.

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

// ============================================================================
// 5. Enums and const objects
// ============================================================================
// Unlike most TypeScript syntax, `enum` generates extra JavaScript code at
// runtime (so Node's type stripping rejects it), and numeric enums allow random
// invalid numbers. Prefer a plain `as const` object plus a derived union type:
// same autocomplete, zero custom syntax, standard JavaScript at runtime.

export const HttpStatus = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
} as const;

export type HttpStatusCode = (typeof HttpStatus)[keyof typeof HttpStatus];
// 200 | 201 | 400 | 401 | 404

export function isSuccessStatus(code: HttpStatusCode): boolean {
  return code >= 200 && code < 300;
}

// ============================================================================
// 6. References
// ============================================================================
// TypeScript Handbook — Classes
// https://www.typescriptlang.org/docs/handbook/2/classes.html
//
// TypeScript Handbook — Enums
// https://www.typescriptlang.org/docs/handbook/enums.html
//
// TypeScript 5.8 Release Notes — erasableSyntaxOnly
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html
//
// TypeScript 5.0 Release Notes — const and override
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html

// ============================================================================
// 7. Review questions
// ============================================================================
// 1. Which access modifiers are erased at compile time?
// 2. What does a # field enforce that a private modifier does not?
// 3. What does the override modifier catch?
// 4. What can an abstract class require that a concrete base class cannot?
// 5. When does a static initialization block run?
// 6. Why can const enums break with isolatedModules?
// 7. What runtime and semantic advantages does an as const object have over an
//    enum?
// 8. How is the value union derived from a const object?
