/* ============================================================================
   TYPESCRIPT LESSON 7: BUILT-IN UTILITY TYPES

   Scope: the standard utility types for object shapes, unions, functions,
   constructors, promises, inference control, and string manipulation.
   ============================================================================ */


// ============================================================================
// 1. Object shape utilities
// ============================================================================
export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  secretInternalNote: string;
}
// Partial, Required, and Readonly map over properties. Record builds an object
// type from a key union. Pick and Omit select a subset of property names. All of
// these are shallow.

// Partial<T> makes every property optional; it suits PATCH payloads.
export type TodoPatch = Partial<Todo>;

export function applyTodoPatch(todo: Todo, patch: Partial<Omit<Todo, "id">>): Todo {
  return { ...todo, ...patch };
}

// Required<T> removes optionality.
export type CompleteTodo = Required<Todo>;

// Readonly<T> prohibits assignment to the listed properties.
export type FrozenTodo = Readonly<Todo>;

// Record<Keys, Value> requires every key in the union.
export type TodoPriority = "low" | "medium" | "high";
export const PRIORITY_LABELS: Record<TodoPriority, string> = {
  low: "Whenever",
  medium: "This Week",
  high: "Urgent",
};

// Pick<T, Keys> keeps the selected properties.
export type TodoPreview = Pick<Todo, "id" | "title" | "completed">;

// Omit<T, Keys> removes the selected properties.
export type PublicTodo = Omit<Todo, "secretInternalNote">;

export function toPublicTodo(todo: Todo): PublicTodo {
  const { secretInternalNote: _hidden, ...publicFields } = todo;
  return publicFields;
}

// ============================================================================
// 2. Union utilities
// ============================================================================
// Exclude and Extract operate on union members, not on object keys. NonNullable
// removes null and undefined.

export type AllStatuses = "draft" | "published" | "archived" | "deleted";
export type VisibleStatuses = Exclude<AllStatuses, "deleted">;
export type EditableStatuses = Extract<AllStatuses, "draft" | "published">;

export type MaybeUsername = string | null | undefined;
export type DefiniteUsername = NonNullable<MaybeUsername>; // string

// ============================================================================
// 3. Function and constructor utilities
// ============================================================================
// Parameters and ConstructorParameters produce labeled tuples of argument
// types. ReturnType and InstanceType extract the result types.

export function createInvoice(customerId: string, amountCents: number, currency = "USD") {
  return { customerId, amountCents, currency, issuedAt: new Date().toISOString() };
}

export type CreateInvoiceArgs = Parameters<typeof createInvoice>;
export type Invoice = ReturnType<typeof createInvoice>;

export class ApiClient {
  readonly baseUrl: string;
  readonly timeoutMs: number;
  constructor(baseUrl: string, timeoutMs = 5000) {
    this.baseUrl = baseUrl;
    this.timeoutMs = timeoutMs;
  }
}

export type ApiClientArgs = ConstructorParameters<typeof ApiClient>;
export type ApiClientInstance = InstanceType<typeof ApiClient>;

// ThisParameterType extracts a declared this type; OmitThisParameter removes it.
function toHex(this: number): string {
  return this.toString(16);
}
export type HexThis = ThisParameterType<typeof toHex>; // number
export const fiveToHex: OmitThisParameter<typeof toHex> = toHex.bind(255);

// ThisType sets the contextual this for methods in an object literal.
export type MethodBundle<Data, Methods> = {
  data: Data;
  methods: Methods & ThisType<Data & Methods>;
};

// ============================================================================
// 4. Awaited and NoInfer
// ============================================================================
// Awaited unwraps a thenable recursively. NoInfer removes a parameter from
// inference so it is checked against an already inferred type.

export type UnwrappedValue = Awaited<Promise<Promise<string>>>; // string

export function chooseOption<T extends string>(options: readonly T[], fallback: NoInfer<T>): T {
  return options[0] ?? fallback;
}

// ============================================================================
// 5. String manipulation types
// ============================================================================
// Uppercase, Lowercase, Capitalize, and Uncapitalize are intrinsic to the
// compiler and operate on string literal types.

export type Loud = Uppercase<"hello">; // "HELLO"
export type Quiet = Lowercase<"HELLO">; // "hello"
export type Title = Capitalize<"typescript">; // "Typescript"
export type Camel = Uncapitalize<"HelloWorld">; // "helloWorld"

// ============================================================================
// 6. References
// ============================================================================
// TypeScript Handbook — Utility Types
// https://www.typescriptlang.org/docs/handbook/utility-types.html
//
// TypeScript 5.4 Release Notes — NoInfer
// https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html

// ============================================================================
// 7. Review questions
// ============================================================================
// 1. Which utility types are shallow, and what does that imply for nested
//    objects?
// 2. When is Record preferable to an index signature?
// 3. How do Pick and Omit differ from Exclude and Extract?
// 4. What does NonNullable remove?
// 5. What do Parameters and ConstructorParameters return?
// 6. What does ReturnType extract from an overloaded function?
// 7. What do ThisParameterType and OmitThisParameter operate on?
// 8. What does Awaited do with nested promises?
// 9. What does NoInfer remove from inference?
// 10. Which string literal transformations are built in?
