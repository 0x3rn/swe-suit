/* ============================================================================
   TYPESCRIPT LESSON 4: OBJECTS, INTERFACES, TYPE ALIASES, AND STRUCTURAL TYPING

   Scope: interface versus type alias, optional and readonly properties,
   extension and intersection, excess property checks, index signatures and
   Record, declaration merging, and branded types for nominal checking.
   ============================================================================ */

// ============================================================================
// 1. Interfaces and type aliases
// ============================================================================
// An interface describes an object shape and supports extends and declaration
// merging. A type alias can name any type, including primitives, unions,
// tuples, and computed types, but cannot be reopened. Use interfaces for public
// object contracts and type aliases for unions, tuples, and computed types.

export interface UserProfile {
  readonly id: string;
  name: string;
  bio?: string;
}

export type Role = "owner" | "editor" | "viewer";

// ============================================================================
// 2. Optional and readonly properties
// ============================================================================
// A property marked with ? may be absent and reads as T | undefined. A readonly
// property cannot be assigned after initialization; readonly is checked by the
// compiler only and does not freeze the runtime value.

export interface Article {
  readonly slug: string;
  title: string;
  subtitle?: string;
}

export const article: Article = { slug: "typescript", title: "TypeScript" };

// ============================================================================
// 3. Extending interfaces and intersection types
// ============================================================================
// An interface extends one or more interfaces. An intersection type combines
// types with &. If two intersected types declare the same property with
// incompatible types, that property becomes never; interface extends reports a
// conflict at the declaration instead.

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
// TypeScript checks object literals assigned to a typed target for unknown
// properties. This catches misspelled keys on fresh literals. A value that is
// assigned through a variable is not subject to the same check.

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
// An index signature describes properties whose names are not known in advance.
// Record<K, V> is a mapped type over a finite key union. With
// noUncheckedIndexedAccess, reading through an index signature includes
// undefined.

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

// ROLE_LEVEL requires every member of Role to be present.

// ============================================================================
// 6. Declaration merging
// ============================================================================
// Interfaces with the same name in the same scope merge. Type aliases do not.
// Library declarations use interface merging to let consumers extend built-in
// types such as Window.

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
// TypeScript compares object types structurally, so two aliases of string are
// interchangeable. A branded type attaches a phantom property to distinguish
// values that are identical at runtime. The brand exists only in the type
// system and costs nothing at runtime, but construction requires an explicit
// assertion after validation.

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

// Passing an order ID where a user ID is expected is now a compile-time error.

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
