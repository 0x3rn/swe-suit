/* ============================================================================
   LESSON 6: TYPE MANIPULATION (THE TYPE-LEVEL PROGRAMMING TOOLKIT)
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   TypeScript doesn't just check static types — it lets you COMPUTE new types
   from existing types, so you have ONE "Single Source of Truth"!
   Change a field in `User` once, and every derived DTO, event name, and
   form state updates automatically.

   TOPICS COVERED (Official Handbook: Type Manipulation — ALL 6 sections):
   1. `keyof` Type Operator
   2. `typeof` Type Operator (type-position `typeof`, NOT JS runtime `typeof`)
   3. Indexed Access Types (`User["role"]`, `Arr[number]`)
   4. Conditional Types (`T extends U ? X : Y`), Distribution, & `infer`
   5. Mapped Types (`{ [K in keyof T]: ... }`, modifiers `-?`/`+readonly`, key remapping `as`)
   6. Template Literal Types (`` `on${Capitalize<Event>}` ``)
   7. Recursive Types (e.g., `JsonValue`, `DeepReadonly<T>`)
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. `keyof` & TYPE-POSITION `typeof`
// ----------------------------------------------------------------------------
export const DEFAULT_SETTINGS = {
  theme: "dark",
  fontSize: 16,
  notifications: true,
} as const;

// `typeof` in a TYPE position extracts the TypeScript type of a real JS value!
export type Settings = typeof DEFAULT_SETTINGS;

// `keyof` extracts a union of all property keys: "theme" | "fontSize" | "notifications"
export type SettingKey = keyof Settings;

// ----------------------------------------------------------------------------
// 2. INDEXED ACCESS TYPES
// ----------------------------------------------------------------------------
// Look up the type of a specific property (just like object indexing, but at the type level!).
export type ThemeSetting = Settings["theme"]; // "dark"
export type AnySettingValue = Settings[SettingKey]; // "dark" | 16 | true

// Classic trick: extract the element union from a readonly array using `[number]`:
export const ROLES = ["admin", "member", "guest"] as const;
export type RoleName = (typeof ROLES)[number]; // "admin" | "member" | "guest"

// ----------------------------------------------------------------------------
// 3. CONDITIONAL TYPES (`T extends U ? TrueBranch : FalseBranch`)
// ----------------------------------------------------------------------------
// Think of it as a ternary `condition ? A : B` for types!
export type IsString<T> = T extends string ? true : false;
export type CheckA = IsString<"hello">; // true
export type CheckB = IsString<42>; // false

// DISTRIBUTIVE CONDITIONAL TYPES:
// When `T` is a naked type parameter given a union (`"a" | 1 | "b"`),
// TypeScript runs the condition on EACH member separately and unions the results!
export type OnlyStrings<T> = T extends string ? T : never;
export type FilteredStrings = OnlyStrings<"a" | 1 | "b" | boolean>; // "a" | "b"

// To PREVENT distribution, wrap BOTH sides in square brackets: `[T] extends [U]`!
export type IsExactUnionOfStrings<T> = [T] extends [string] ? true : false;
export type NotAllStrings = IsExactUnionOfStrings<"a" | 1>; // false

// THE `infer` KEYWORD:
// Lets you "capture" a piece of a type inside a conditional type — like regex capture groups!
export type UnwrapArray<T> = T extends readonly (infer Item)[] ? Item : T;
export type NumberItem = UnwrapArray<number[]>; // number
export type PlainBoolean = UnwrapArray<boolean>; // boolean

export type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never;

// ----------------------------------------------------------------------------
// 4. MAPPED TYPES (`[K in keyof T]`) + MODIFIERS + KEY REMAPPING (`as`)
// ----------------------------------------------------------------------------
// Loop over every key `K` of an object type `T` to build a brand-new object type!

// Make every property nullable:
export type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

// Remove `readonly` and `?` (optional) modifiers using `-readonly` and `-?`:
export type MutableRequired<T> = {
  -readonly [K in keyof T]-?: T[K];
};

// KEY REMAPPING with `as` (TS 4.1+): rename or filter keys while mapping!
export type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

export interface Product {
  id: string;
  price: number;
  inStock: boolean;
}

export type ProductGetters = Getters<Product>;
// Result: { getId: () => string; getPrice: () => number; getInStock: () => boolean }

// Filter keys by remapping unwanted keys to `never`:
export type PickByValueType<T, TargetType> = {
  [K in keyof T as T[K] extends TargetType ? K : never]: T[K];
};
export type NumericProductFields = PickByValueType<Product, number>; // { price: number }

// ----------------------------------------------------------------------------
// 5. TEMPLATE LITERAL TYPES
// ----------------------------------------------------------------------------
// Combine string literal unions with backticks to generate every valid combination!
export type HttpVerb = "GET" | "POST" | "DELETE";
export type ApiVersion = "v1" | "v2";
export type EndpointKey = `${HttpVerb} /api/${ApiVersion}/${string}`;

export const validEndpoint: EndpointKey = "GET /api/v2/users";

export type DomEventName = "click" | "focus" | "blur";
export type EventHandlerName = `on${Capitalize<DomEventName>}`;
// Result: "onClick" | "onFocus" | "onBlur"

// ----------------------------------------------------------------------------
// 6. RECURSIVE TYPES
// ----------------------------------------------------------------------------
// Types can reference themselves — ideal for JSON trees, menus, and DeepReadonly!
export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonArray;
export type JsonObject = { [key: string]: JsonValue };
export type JsonArray = JsonValue[];

export type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
    ? readonly DeepReadonly<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;

export function createProductGetters(product: Product): ProductGetters {
  return {
    getId: () => product.id,
    getPrice: () => product.price,
    getInStock: () => product.inStock,
  };
}
