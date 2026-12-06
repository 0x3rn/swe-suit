/* ============================================================================
   TYPESCRIPT PRACTICE & CHALLENGES (12 STRICT TYPE + RUNTIME EXERCISES)
   ============================================================================
   HOW TO USE THIS FILE:
   - Each challenge has:
     1) A plain-English problem statement
     2) Strict TypeScript types + clean reference solution
     3) COMPILE-TIME TYPE TESTS using `Expect<Equal<A, B>>` (if a type regresses,
        `npm run typecheck` fails immediately!)
     4) RUNTIME TESTS verified in `src/__tests__/typescript.test.ts` (`npm test`)

   Tip: To practice on your own, delete a function body or type definition and
   re-implement it until BOTH `npm run typecheck` and `npm test` pass!
   ============================================================================ */

import type { Result } from "../01 — Core Lessons/10. runtimeValidationAndBoundaries.ts";
import { err, isPlainRecord, ok } from "../01 — Core Lessons/10. runtimeValidationAndBoundaries.ts";

// ----------------------------------------------------------------------------
// COMPILE-TIME TYPE TEST HELPERS (Same pattern used by Type Challenges!)
// ----------------------------------------------------------------------------
export type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;
export type Expect<T extends true> = T;

// ============================================================================
// CHALLENGE 1: Safe First Element (Handles `noUncheckedIndexedAccess`)
// ============================================================================
// Return the first element of any readonly array, or the fallback if empty.
export function safeFirst<T>(items: readonly T[], fallback: T): T {
  const first = items[0];
  return first !== undefined ? first : fallback;
}

// ============================================================================
// CHALLENGE 2: Discriminated Union Payment Formatter + Exhaustive `never`
// ============================================================================
export type PaymentMethod =
  | { kind: "card"; last4: string; brand: "visa" | "mastercard" }
  | { kind: "bank"; ibanLast4: string }
  | { kind: "wallet"; provider: "apple_pay" | "google_pay" };

function unreachable(x: never): never {
  throw new Error(`Unhandled payment method: ${JSON.stringify(x)}`);
}

export function formatPaymentMethod(method: PaymentMethod): string {
  switch (method.kind) {
    case "card":
      return `${method.brand.toUpperCase()} ending in ${method.last4}`;
    case "bank":
      return `Bank account ending in ${method.ibanLast4}`;
    case "wallet":
      return method.provider === "apple_pay" ? "Apple Pay" : "Google Pay";
    default:
      return unreachable(method);
  }
}

// ============================================================================
// CHALLENGE 3: Generic `pickKeys<T, K extends keyof T>`
// ============================================================================
// Build a type-safe runtime `pickKeys(obj, ["id", "name"])` that returns `Pick<T, K>`.
export function pickKeys<T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Pick<T, K> {
  const picked = {} as Pick<T, K>;
  for (const key of keys) {
    picked[key] = obj[key];
  }
  return picked;
}

// ============================================================================
// CHALLENGE 4: Generic `groupBy<T, K extends PropertyKey>`
// ============================================================================
// Group an array of items by a derived key without losing element types!
export function groupBy<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): Partial<Record<K, T[]>> {
  const groups: Partial<Record<K, T[]>> = {};
  for (const item of items) {
    const key = getKey(item);
    const bucket = groups[key];
    if (bucket) {
      bucket.push(item);
    } else {
      groups[key] = [item];
    }
  }
  return groups;
}

// ============================================================================
// CHALLENGE 5: Branded Money Type (Prevent Mixing USD & EUR!)
// ============================================================================
declare const currencyBrand: unique symbol;
export type Cents<Currency extends string> = number & { readonly [currencyBrand]: Currency };

export function cents<const C extends string>(amount: number, _currency: C): Cents<C> {
  if (!Number.isInteger(amount)) {
    throw new Error("Money amounts must be integer cents");
  }
  return amount as Cents<C>;
}

export function addMoney<C extends string>(a: Cents<C>, b: Cents<C>): Cents<C> {
  return (a + b) as Cents<C>;
}

// ============================================================================
// CHALLENGE 6: Strongly Typed Event Emitter
// ============================================================================
// Only registered event names & exact payload shapes are allowed at compile time!
export type EventMap = Record<string, unknown>;

export class TypedEventEmitter<Events extends EventMap> {
  #listeners = new Map<keyof Events, Set<(payload: never) => void>>();

  on<K extends keyof Events>(event: K, listener: (payload: Events[K]) => void): () => void {
    let set = this.#listeners.get(event);
    if (!set) {
      set = new Set();
      this.#listeners.set(event, set);
    }
    set.add(listener as (payload: never) => void);
    return () => {
      set?.delete(listener as (payload: never) => void);
    };
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    const set = this.#listeners.get(event);
    if (!set) return;
    for (const listener of set) {
      (listener as (p: Events[K]) => void)(payload);
    }
  }
}

// ============================================================================
// CHALLENGE 7: Runtime Order Parser (`unknown` -> `Result<Order, string>`)
// ============================================================================
export interface ValidatedOrder {
  readonly orderId: string;
  readonly items: readonly { readonly sku: string; readonly qty: number }[];
  readonly totalCents: number;
}

export function parseOrder(input: unknown): Result<ValidatedOrder, string> {
  if (!isPlainRecord(input)) {
    return err("Order must be an object");
  }
  const orderId = input["orderId"];
  if (typeof orderId !== "string" || orderId.trim().length === 0) {
    return err("orderId must be a non-empty string");
  }
  const totalCents = input["totalCents"];
  if (typeof totalCents !== "number" || !Number.isInteger(totalCents) || totalCents < 0) {
    return err("totalCents must be a non-negative integer");
  }
  const rawItems = input["items"];
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return err("items must be a non-empty array");
  }

  const parsedItems: { readonly sku: string; readonly qty: number }[] = [];
  for (const item of rawItems) {
    if (!isPlainRecord(item)) {
      return err("Each order item must be an object");
    }
    const sku = item["sku"];
    const qty = item["qty"];
    if (typeof sku !== "string" || sku.trim().length === 0) {
      return err("Item sku must be a non-empty string");
    }
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty <= 0) {
      return err("Item qty must be a positive integer");
    }
    parsedItems.push({ sku: sku.trim(), qty });
  }

  return ok({ orderId: orderId.trim(), items: parsedItems, totalCents });
}

// ============================================================================
// CHALLENGE 8: Build Your Own `MyPick`, `MyOmit`, `MyPartial`, `MyAwaited`
// ============================================================================
export type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

export type MyOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};

export type MyPartial<T> = {
  [P in keyof T]?: T[P];
};

export type MyAwaited<T> = T extends PromiseLike<infer U> ? MyAwaited<U> : T;

// ============================================================================
// CHALLENGE 9: Template Literal Route Param Extractor (Advanced!)
// ============================================================================
// Given "/users/:userId/posts/:postId", extract `{ userId: string; postId: string }`!
export type ExtractRouteParams<Path extends string> =
  Path extends `${string}:${infer Param}/${infer Rest}`
    ? { [K in Param | keyof ExtractRouteParams<`/${Rest}`>]: string }
    : Path extends `${string}:${infer Param}`
      ? { [K in Param]: string }
      : Record<string, never>;

// ============================================================================
// CHALLENGE 10: DeepPartial<T> (Recursive Mapped Type)
// ============================================================================
export type DeepPartial<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
    ? DeepPartial<U>[]
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;

// ============================================================================
// CHALLENGE 11: `NoInfer` Default Selector
// ============================================================================
export function selectFromList<T extends string>(
  allowed: readonly T[],
  requested: NoInfer<T>,
): T {
  return allowed.includes(requested) ? requested : (allowed[0] ?? requested);
}

// ============================================================================
// CHALLENGE 12: Async `tryCatchResult` Helper
// ============================================================================
export async function tryCatchResult<T>(fn: () => Promise<T>): Promise<Result<T, string>> {
  try {
    return ok(await fn());
  } catch (error: unknown) {
    return err(error instanceof Error ? error.message : String(error));
  }
}

// ============================================================================
// COMPILE-TIME TYPE ASSERTIONS (Verified automatically by `npm run typecheck`!)
// ============================================================================
type SampleUser = { id: string; name: string; age: number };

export type _TestMyPick = Expect<Equal<MyPick<SampleUser, "id" | "name">, { id: string; name: string }>>;
export type _TestMyOmit = Expect<Equal<MyOmit<SampleUser, "age">, { id: string; name: string }>>;
export type _TestMyPartial = Expect<Equal<MyPartial<SampleUser>, { id?: string; name?: string; age?: number }>>;
export type _TestMyAwaited = Expect<Equal<MyAwaited<Promise<Promise<number>>>, number>>;
export type _TestRouteParams = Expect<
  Equal<ExtractRouteParams<"/users/:userId/posts/:postId">, { userId: string; postId: string }>
>;
export type _TestStaticRoute = Expect<Equal<ExtractRouteParams<"/health">, Record<string, never>>>;
export type _TestDeepPartial = Expect<
  Equal<DeepPartial<{ a: { b: number }; c: string }>, { a?: { b?: number }; c?: string }>
>;
