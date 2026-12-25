/* ============================================================================
   TYPESCRIPT LESSON 4: OBJECTS, INTERFACES, TYPE ALIASES, AND STRUCTURAL TYPING

   TypeScript checks objects by their shape ("does it have these properties?"),
   not by their name. This lesson shows how to define shapes with `interface`
   and `type`, catch typos, type dynamic keys, and add ID safety with brands.
   ============================================================================ */

// ============================================================================
// 1. Interfaces and type aliases
// ============================================================================
// Both `interface` and `type` can describe object shapes. Use `interface` for
// public object contracts (it supports `extends` and merging). Use `type` for
// unions, tuples, primitives, and computed types.

export interface UserProfile {
  readonly id: string;
  name: string;
  bio?: string;
}

export type Role = "owner" | "editor" | "viewer";

// ============================================================================
// 2. Optional and readonly properties
// ============================================================================
// `?` marks a property as optional (`T | undefined`). `readonly` stops code
// from reassigning it during type checking—it does NOT freeze the object at runtime.

export interface Article {
  readonly slug: string;
  title: string;
  subtitle?: string;
}

export const article: Article = { slug: "typescript", title: "TypeScript" };

// ============================================================================
// 3. Extending interfaces and intersection types
// ============================================================================
// Interfaces reuse other shapes with `extends`; `type` aliases combine shapes
// with `&` (intersection). If two combined types clash on a property, `extends`
// flags an error right away, while `&` quietly turns that property into `never`.

export interface Timestamped {
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface Account extends UserProfile, Timestamped {
  role: Role;
}

export type AuditableEntity = { id: string } & Timestamped;

// ============================================================================
// 4. Excess property checks
// ============================================================================
// When you pass a brand-new object literal `{ label: "Save", disbled: true }`,
// TypeScript rejects unknown keys to catch typos. Assigning via an existing
// variable skips that extra check as long as the required keys are there.

export interface ButtonConfig {
  label: string;
  disabled?: boolean;
}

export function describeButton(cfg: ButtonConfig): string {
  return cfg.disabled ? `[DISABLED] ${cfg.label}` : `[ACTIVE] ${cfg.label}`;
}

export const saveBtn = describeButton({ label: "Save", disabled: false });

// ============================================================================
// 5. Index signatures and Record
// ============================================================================
// Use an index signature (`[key: string]: string`) when key names are unknown
// ahead of time. Use `Record<Keys, Value>` when you know the exact union of
// keys. With `noUncheckedIndexedAccess`, dynamic reads include `undefined`.

export interface TranslationMap {
  [locale: string]: string;
}

export function translate(map: TranslationMap, locale: string, fallback = "Hello"): string {
  return map[locale] ?? fallback;
}

export const ROLE_LEVEL: Record<Role, number> = {
  viewer: 1,
  editor: 2,
  owner: 3,
};

// TypeScript checks that every key in `Role` is listed here.

// ============================================================================
// 6. Declaration merging
// ============================================================================
// Two `interface` blocks with the same name in the same scope merge into one
// shape (`type` cannot do this). Libraries rely on merging so apps can add
// custom fields to globals like `Window`.

export interface PluginRegistry {
  auth: boolean;
}
export interface PluginRegistry {
  analytics: boolean;
}

export const activePlugins: PluginRegistry = {
  auth: true,
  analytics: false,
};

// ============================================================================
// 7. Structural typing and branded types
// ============================================================================
// Because TypeScript checks shapes, two plain `string` types (like a user ID
// and an order ID) are freely interchangeable. Adding a fake compile-time tag
// (a brand) stops you from swapping them by mistake—with zero runtime overhead.

declare const brand: unique symbol;
export type Brand<T, Name extends string> = T & { readonly [brand]: Name };

export type BrandedUserId = Brand<string, "UserId">;
export type BrandedOrderId = Brand<string, "OrderId">;

export function makeUserId(raw: string): BrandedUserId {
  if (!raw.startsWith("usr_")) {
    throw new Error("User ID must start with usr_");
  }
  return raw as BrandedUserId;
}

export function makeOrderId(raw: string): BrandedOrderId {
  if (!raw.startsWith("ord_")) {
    throw new Error("Order ID must start with ord_");
  }
  return raw as BrandedOrderId;
}

export function fetchOrderForUser(userId: BrandedUserId, orderId: BrandedOrderId): string {
  return `Order ${orderId} belongs to ${userId}`;
}

// Swapping `orderId` and `userId` now fails immediately at compile time.

// ============================================================================
// 8. REFERENCES
// ============================================================================
// TypeScript Handbook — Object Types
// https://www.typescriptlang.org/docs/handbook/2/objects.html
//
// TypeScript Handbook — Everyday Types (readonly and optional properties)
// https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
//
// TypeScript Handbook — Creating Types from Types (Record)
// https://www.typescriptlang.org/docs/handbook/2/types-from-types.html
//
// TypeScript Handbook — Declaration Merging
// https://www.typescriptlang.org/docs/handbook/declaration-merging.html

// ============================================================================
// 9. Review questions
// ============================================================================
// 1. When is a type alias required instead of an interface?
// 2. What does a readonly property prevent, and what does it not prevent?
// 3. How does interface extends report a property conflict compared with an
//    intersection type?
// 4. What does an excess property check catch, and when does it not apply?
// 5. Why does an indexed read include undefined under
//    noUncheckedIndexedAccess?
// 6. What is declaration merging used for?
// 7. Why are two branded string types not interchangeable?
// 8. What runtime cost does a branded type add?
