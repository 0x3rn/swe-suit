/* ============================================================================
   TYPESCRIPT LESSON 8: CLASSES, ACCESS MODIFIERS, AND ENUMS

   Scope: fields and visibility, compile-time versus runtime privacy, interface
   implementation, inheritance and override, abstract classes, static blocks,
   generic classes, and the choice between enum and const objects.
   ============================================================================ */

// ============================================================================
// 1. Fields, visibility, and runtime privacy
// ============================================================================
// public, protected, and private are compile-time checks. JavaScript # fields
// are enforced by the runtime and are inaccessible outside the class body.
// Parameter properties (constructor(private x: number)) are TypeScript syntax
// that is not erasable; they are rejected by erasableSyntaxOnly and by Node's
// built-in type stripping.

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
// extends inherits fields and methods; super calls the parent constructor or
// method. With noImplicitOverride, a method that replaces a parent method must
// be marked override, so a renamed parent method becomes a compile error.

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
// An abstract class cannot be instantiated. It supplies shared implementation
// and requires subclasses to implement abstract members. A static
// initialization block runs once when the class is evaluated.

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
// A class may declare type parameters used by its fields and methods.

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
// A TypeScript enum emits runtime code. Numeric enums accept numbers outside
// their declared members, and const enums can break under isolatedModules or
// when consumed by libraries. Enums are not standard JavaScript syntax, so
// Node's type stripping cannot erase them. A const object plus a derived union
// type has the same checking and completion with standard runtime semantics.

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
