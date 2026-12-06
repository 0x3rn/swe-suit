/* ============================================================================
   LESSON 7: ALL BUILT-IN UTILITY TYPES (100% OFFICIAL REFERENCE)
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   TypeScript ships with a Swiss Army knife of ready-made type transformers.
   Instead of rewriting similar interfaces over and over (`User`, `UserUpdate`,
   `PublicUser`, `ReadonlyUser`), you transform ONE base type using these helpers!

   EVERY OFFICIAL BUILT-IN UTILITY TYPE COVERED HERE:
   1. Awaited<T>               — Unwrap nested Promise<Promise<T>> -> T
   2. Partial<T>               — Make every property optional (?)
   3. Required<T>              — Make every property required (-?)
   4. Readonly<T>              — Make every property readonly
   5. Record<K, V>             — Build an object type with keys K and values V
   6. Pick<T, K>               — Keep ONLY the listed properties K
   7. Omit<T, K>               — Remove the listed properties K
   8. Exclude<Union, Excluded> — Remove members from a UNION
   9. Extract<Union, Extracted>— Keep matching members from a UNION
   10. NonNullable<T>          — Remove `null` and `undefined` from a type
   11. Parameters<Fn>          — Tuple of a function's parameter types
   12. ConstructorParameters<C>— Tuple of a class constructor's parameter types
   13. ReturnType<Fn>          — Return type of a function
   14. InstanceType<C>         — Instance type created by `new C(...)`
   15. NoInfer<T>              — Block type inference from a position (TS 5.4+)
   16. ThisParameterType<Fn>   — Extract the `this` parameter type of a function
   17. OmitThisParameter<Fn>   — Remove the `this` parameter from a function type
   18. ThisType<T>             — Marker for contextual `this` inside object literals
   19. Intrinsic String Types  — Uppercase<S>, Lowercase<S>, Capitalize<S>, Uncapitalize<S>
   ============================================================================ */

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  secretInternalNote: string;
}

// 1. Awaited<T> — unwraps Promises recursively (just like `await`!)
export type UnwrappedValue = Awaited<Promise<Promise<string>>>; // string

// 2. Partial<T> — great for PATCH / update payloads where any subset of fields is sent
export type TodoPatch = Partial<Todo>;

export function applyTodoPatch(todo: Todo, patch: Partial<Omit<Todo, "id">>): Todo {
  return { ...todo, ...patch };
}

// 3. Required<T> — forces optional fields (like `description?`) to be present
export type CompleteTodo = Required<Todo>;

// 4. Readonly<T> — prevents accidental mutations (shallow!)
export type FrozenTodo = Readonly<Todo>;

// 5. Record<Keys, Value> — dictionary/lookup table where all keys are checked
export type TodoPriority = "low" | "medium" | "high";
export const PRIORITY_LABELS: Record<TodoPriority, string> = {
  low: "Whenever",
  medium: "This Week",
  high: "Urgent",
};

// 6. Pick<T, Keys> — whitelist specific fields from an OBJECT type
export type TodoPreview = Pick<Todo, "id" | "title" | "completed">;

// 7. Omit<T, Keys> — blacklist sensitive/internal fields from an OBJECT type
export type PublicTodo = Omit<Todo, "secretInternalNote">;

export function toPublicTodo(todo: Todo): PublicTodo {
  const { secretInternalNote: _hidden, ...publicFields } = todo;
  return publicFields;
}

// 8. Exclude<Union, Members> & 9. Extract<Union, Members> — work on UNIONS (not object keys!)
// Easy way to remember:
//   Pick / Omit       -> for OBJECT properties
//   Extract / Exclude -> for UNION members
export type AllStatuses = "draft" | "published" | "archived" | "deleted";
export type VisibleStatuses = Exclude<AllStatuses, "deleted">; // "draft" | "published" | "archived"
export type EditableStatuses = Extract<AllStatuses, "draft" | "published">; // "draft" | "published"

// 10. NonNullable<T> — strips `null` and `undefined`
export type MaybeUsername = string | null | undefined;
export type DefiniteUsername = NonNullable<MaybeUsername>; // string

// 11. Parameters<Fn> & 13. ReturnType<Fn>
export function createInvoice(customerId: string, amountCents: number, currency = "USD") {
  return { customerId, amountCents, currency, issuedAt: new Date().toISOString() };
}

export type CreateInvoiceArgs = Parameters<typeof createInvoice>;
// [customerId: string, amountCents: number, currency?: string]
export type Invoice = ReturnType<typeof createInvoice>;

// 12. ConstructorParameters<C> & 14. InstanceType<C>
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

// 15. NoInfer<T> — prevents a secondary parameter from widening the inferred generic
export function chooseOption<T extends string>(options: readonly T[], fallback: NoInfer<T>): T {
  return options[0] ?? fallback;
}

// 16. ThisParameterType<Fn> & 17. OmitThisParameter<Fn>
function toHex(this: number): string {
  return this.toString(16);
}
export type HexThis = ThisParameterType<typeof toHex>; // number
export const fiveToHex: OmitThisParameter<typeof toHex> = toHex.bind(255);

// 18. ThisType<T> — tells TS what `this` refers to inside helper object descriptors
export type MethodBundle<Data, Methods> = {
  data: Data;
  methods: Methods & ThisType<Data & Methods>;
};

// 19. Intrinsic String Manipulation Types (built right into the TS compiler!)
export type Loud = Uppercase<"hello">; // "HELLO"
export type Quiet = Lowercase<"HELLO">; // "hello"
export type Title = Capitalize<"typescript">; // "Typescript"
export type Camel = Uncapitalize<"HelloWorld">; // "helloWorld"
