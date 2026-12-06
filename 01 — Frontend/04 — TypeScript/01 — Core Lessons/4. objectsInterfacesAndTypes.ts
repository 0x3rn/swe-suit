/* ============================================================================
   LESSON 4: OBJECTS, INTERFACES, TYPES & STRUCTURAL TYPING
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   TypeScript uses STRUCTURAL TYPING ("duck typing"):
   "If it walks like a duck and quacks like a duck, it's a Duck!"
   Two types are compatible if they have the same SHAPE (properties & types),
   even if they have completely different names.

   TOPICS COVERED (Official Handbook: Object Types):
   1. `interface` vs `type` (exact differences & when to use which)
   2. Optional (`?`) and `readonly` properties
   3. Excess Property Checks on fresh object literals
   4. Index Signatures (`[key: string]: T`) & `Record<K, V>`
   5. Extending Interfaces (`extends`) vs Intersection Types (`&`)
   6. Declaration Merging (interfaces merge; types don't)
   7. Structural Typing vs Branded (Nominal) Types (prevent mixing UserId & OrderId!)
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. `interface` VS `type` — THE HONEST PRACTICAL GUIDE
// ----------------------------------------------------------------------------
// Both describe object shapes cleanly. Key differences:
// - `interface`:
//     * Only describes object/class/function shapes
//     * Supports `extends` (fast for TS compiler)
//     * Supports DECLARATION MERGING (two interfaces with the same name merge!)
// - `type` (Type Alias):
//     * Can name ANYTHING: primitives, unions (`"a" | "b"`), tuples, mapped/conditional types
//     * Cannot be reopened/merged (safer against accidental collisions)
//
// Recommendation: Use `interface` for public object contracts/APIs (or `type` everywhere
// consistently), and ALWAYS use `type` for unions, tuples, and computed types.

export interface UserProfile {
  readonly id: string; // cannot be reassigned after creation
  name: string;
  bio?: string; // optional: string | undefined
}

export type Role = "owner" | "editor" | "viewer"; // unions require `type`

// ----------------------------------------------------------------------------
// 2. EXTENDING INTERFACES VS INTERSECTION TYPES (`&`)
// ----------------------------------------------------------------------------
export interface Timestamped {
  readonly createdAt: string;
  readonly updatedAt: string;
}

// Interface inheritance with `extends`:
export interface Account extends UserProfile, Timestamped {
  role: Role;
}

// Intersection type (`A & B`) combines two types into one:
export type AuditableEntity = { id: string } & Timestamped;

// Watch out: if two intersected types have the SAME property with incompatible types
// (e.g., `{ x: string } & { x: number }`), that property becomes `never`!
// With `interface extends`, TypeScript errors immediately on conflicting properties.

// ----------------------------------------------------------------------------
// 3. EXCESS PROPERTY CHECKS
// ----------------------------------------------------------------------------
export interface ButtonConfig {
  label: string;
  disabled?: boolean;
}

export function describeButton(cfg: ButtonConfig): string {
  return cfg.disabled ? `[DISABLED] ${cfg.label}` : `[ACTIVE] ${cfg.label}`;
}

// Passing a fresh object literal with a typo (`disabeld: true`) triggers an
// EXCESS PROPERTY CHECK error in TypeScript — catching typos immediately!
export const saveBtn = describeButton({ label: "Save", disabled: false });

// ----------------------------------------------------------------------------
// 4. INDEX SIGNATURES & `Record<K, V>`
// ----------------------------------------------------------------------------
// When you don't know property names ahead of time, use an index signature or `Record`.
export interface TranslationMap {
  [locale: string]: string;
}

// Under `noUncheckedIndexedAccess: true`, `map[key]` has type `string | undefined`!
export function translate(map: TranslationMap, locale: string, fallback = "Hello"): string {
  return map[locale] ?? fallback;
}

// `Record<Role, number>` guarantees EVERY role has a numeric priority level!
export const ROLE_LEVEL: Record<Role, number> = {
  viewer: 1,
  editor: 2,
  owner: 3,
};

// ----------------------------------------------------------------------------
// 5. DECLARATION MERGING (INTERFACES ONLY)
// ----------------------------------------------------------------------------
// Two interfaces with the same name in the same scope merge automatically.
// Libraries use this so you can extend `Window` or Express `Request`.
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

// ----------------------------------------------------------------------------
// 6. STRUCTURAL TYPING VS BRANDED (NOMINAL) TYPES
// ----------------------------------------------------------------------------
// Because TS is structural, `type UserId = string` and `type OrderId = string`
// are 100% interchangeable — you could accidentally pass an OrderId where UserId is expected!
//
// SOLUTION: Branded Types attach a tiny phantom compile-time tag (zero runtime cost!).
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
// Calling fetchOrderForUser(orderId, userId) is now a COMPILE-TIME ERROR!
