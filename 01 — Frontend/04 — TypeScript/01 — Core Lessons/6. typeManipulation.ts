/* ============================================================================
   TYPESCRIPT LESSON 6: TYPE MANIPULATION

   Instead of copying and pasting similar interfaces, TypeScript lets you build
   new types from existing ones. This lesson covers `keyof`, `typeof`, indexed
   access, conditional types, mapped types, template literals, and recursion.
   ============================================================================ */

// ============================================================================
// 1. keyof and type-position typeof
// ============================================================================
// Used in a type position, `typeof` reads the TypeScript type of a variable.
// `keyof` turns an object type into a union of its property names.

export const DEFAULT_SETTINGS = {
  theme: "dark",
  fontSize: 16,
  notifications: true,
} as const;

export type Settings = typeof DEFAULT_SETTINGS;
export type SettingKey = keyof Settings;
// "theme" | "fontSize" | "notifications"

// ============================================================================
// 2. Indexed access types
// ============================================================================
// Square brackets read a property's type directly—`Settings["theme"]` gives
// `"dark"`, and `ArrayType[number]` pulls out an array's item type.

export type ThemeSetting = Settings["theme"]; // "dark"
export type AnySettingValue = Settings[SettingKey]; // "dark" | 16 | true

export const ROLES = ["admin", "member", "guest"] as const;
export type RoleName = (typeof ROLES)[number]; // "admin" | "member" | "guest"

// ============================================================================
// 3. Conditional types and infer
// ============================================================================
// A conditional type works like a ternary (`A extends B ? Yes : No`) for types.
// On a plain type parameter `T`, TypeScript checks each union member one by
// one. Wrap both sides in `[T]` to test the whole union at once.

export type IsString<T> = T extends string ? true : false;
export type CheckA = IsString<"hello">; // true
export type CheckB = IsString<42>; // false

export type OnlyStrings<T> = T extends string ? T : never;
export type FilteredStrings = OnlyStrings<"a" | 1 | "b" | boolean>; // "a" | "b"

export type IsExactUnionOfStrings<T> = [T] extends [string] ? true : false;
export type NotAllStrings = IsExactUnionOfStrings<"a" | 1>; // false

// `infer` creates a temporary type variable inside an `extends` check so you
// can pull out a nested type (like the item inside an array or a return value).
export type UnwrapArray<T> = T extends readonly (infer Item)[] ? Item : T;
export type NumberItem = UnwrapArray<number[]>; // number
export type PlainBoolean = UnwrapArray<boolean>; // boolean

export type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never;

// ============================================================================
// 4. Mapped types, modifiers, and key remapping
// ============================================================================
// A mapped type loops through every key of an object type to build a new one.
// Prefix with `-readonly` or `-?` to remove those modifiers, and add `as ...`
// to rename or drop keys.

export type Nullable<T> = {
  [K in keyof T]: T[K] | null;
};

export type MutableRequired<T> = {
  -readonly [K in keyof T]-?: T[K];
};

export type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

export interface Product {
  id: string;
  price: number;
  inStock: boolean;
}

export type ProductGetters = Getters<Product>;
// { getId: () => string; getPrice: () => number; getInStock: () => boolean }

export type PickByValueType<T, TargetType> = {
  [K in keyof T as T[K] extends TargetType ? K : never]: T[K];
};
export type NumericProductFields = PickByValueType<Product, number>; // { price: number }

// ============================================================================
// 5. Template literal types
// ============================================================================
// Template literal types plug string unions into backtick templates (and
// helpers like `Capitalize`) so TypeScript computes every valid string pattern.

export type HttpVerb = "GET" | "POST" | "DELETE";
export type ApiVersion = "v1" | "v2";
export type EndpointKey = `${HttpVerb} /api/${ApiVersion}/${string}`;

export const validEndpoint: EndpointKey = "GET /api/v2/users";

export type DomEventName = "click" | "focus" | "blur";
export type EventHandlerName = `on${Capitalize<DomEventName>}`;
// "onClick" | "onFocus" | "onBlur"

// ============================================================================
// 6. Recursive types
// ============================================================================
// A type can refer to itself—great for trees or JSON. Keep recursive types
// shrinking toward a base case because TypeScript caps how deep it will go.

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

// ============================================================================
// 7. References
// ============================================================================
// TypeScript Handbook — Type Manipulation
// https://www.typescriptlang.org/docs/handbook/2/types-from-types.html
//
// TypeScript Handbook — Conditional Types
// https://www.typescriptlang.org/docs/handbook/2/conditional-types.html
//
// TypeScript Handbook — Mapped Types
// https://www.typescriptlang.org/docs/handbook/2/mapped-types.html
//
// TypeScript Handbook — Template Literal Types
// https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html

// ============================================================================
// 8. Review questions
// ============================================================================
// 1. What does typeof extract in a type position, and how does it differ from
//    the runtime typeof operator?
// 2. What does keyof produce for an object type?
// 3. What is the type of Arr[number]?
// 4. When does a conditional type distribute over a union, and how is
//    distribution prevented?
// 5. What does infer capture?
// 6. What do -readonly and -? do in a mapped type?
// 7. What does the as clause in a mapped type change?
// 8. How do template literal types generate combinations?
// 9. What limit applies to recursive conditional types?
