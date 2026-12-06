/* ============================================================================
   TYPESCRIPT INTERVIEW QUESTIONS & ANSWERS — PART 1: BASIC TO INTERMEDIATE (Q1–Q100)
   ============================================================================
   Plain-English, interview-ready answers covering:
   - Fundamentals & Compilation (Q1–Q15)
   - Everyday Types, Unions, Literals & Special Types (Q16–Q35)
   - Narrowing & Control Flow Analysis (Q36–Q50)
   - Functions & Overloads (Q51–Q62)
   - Objects, Interfaces, Types & Structural Typing (Q63–Q78)
   - Generics & Built-in Utility Types (Q79–Q92)
   - Classes & Enums (Q93–Q100)
   ============================================================================ */

export interface InterviewQuestion {
  readonly id: number;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
}

export const basicInterviewQuestions: readonly InterviewQuestion[] = [
  // --- Fundamentals & Compilation (1–15) ---
  {
    id: 1,
    category: "Fundamentals",
    question: "What is TypeScript in plain English?",
    answer:
      "TypeScript is a statically typed superset of JavaScript. It checks your data shapes before code runs and compiles down to plain JavaScript by erasing all type annotations.",
  },
  {
    id: 2,
    category: "Fundamentals",
    question: "Do TypeScript types exist at runtime?",
    answer:
      "No. All types, interfaces, and type aliases are completely erased at compile time. Runtime code is pure JavaScript, so untrusted external data must be validated at runtime.",
  },
  {
    id: 3,
    category: "Fundamentals",
    question: "What is the main benefit of using TypeScript over plain JavaScript?",
    answer:
      "It catches typos, null/undefined crashes, and mismatched API contracts at edit/build time, powers accurate IDE autocomplete and safe refactors, and documents data shapes right in the code.",
  },
  {
    id: 4,
    category: "Fundamentals",
    question: "What is type inference?",
    answer:
      "TypeScript automatically figures out a variable's or return value's type from its initializer or usage (e.g., `let count = 0` is inferred as `number`) without manual annotations.",
  },
  {
    id: 5,
    category: "Fundamentals",
    question: "When should you write explicit type annotations instead of relying on inference?",
    answer:
      "Annotate function parameters, public/exported API return types, empty collections (`const ids: string[] = []`), and variables initialized to `null` or union states.",
  },
  {
    id: 6,
    category: "Fundamentals",
    question: "What does `tsc --noEmit` do?",
    answer:
      "It runs the full TypeScript type-checker across your project and reports any type errors without outputting any `.js` files — ideal when Vite, esbuild, SWC, or Node runs your code.",
  },
  {
    id: 7,
    category: "Fundamentals",
    question: "What is `strict: true` in `tsconfig.json`?",
    answer:
      "It is the master strictness flag that enables `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitThis`, and `useUnknownInCatchVariables`.",
  },
  {
    id: 8,
    category: "Fundamentals",
    question: "What does `strictNullChecks` prevent?",
    answer:
      "It stops `null` and `undefined` from being assignable to every type (like `string` or `User`), forcing you to handle missing values explicitly and eliminating most 'Cannot read properties of undefined' bugs.",
  },
  {
    id: 9,
    category: "Fundamentals",
    question: "What does `noImplicitAny` do?",
    answer:
      "It raises an error whenever TypeScript cannot infer a type and would otherwise silently fall back to `any` (most commonly on untyped function parameters).",
  },
  {
    id: 10,
    category: "Fundamentals",
    question: "What is contextual typing?",
    answer:
      "TypeScript infers parameter types from surrounding context — for example, in `[1, 2, 3].map((n) => n * 2)`, TS already knows `n` is a `number` without an annotation.",
  },
  {
    id: 11,
    category: "Fundamentals",
    question: "Does TypeScript slow down runtime JavaScript performance?",
    answer:
      "No. Because types are erased during compilation, TypeScript adds zero runtime overhead (as long as you avoid runtime-generating legacy features like complex enums/namespaces).",
  },
  {
    id: 12,
    category: "Fundamentals",
    question: "Why does `const x = 'hi'` infer `'hi'`, while `let x = 'hi'` infers `string`?",
    answer:
      "A `const` primitive can never be reassigned, so TS keeps its exact literal type `'hi'`. A `let` variable can be reassigned later, so TS widens it to `string`.",
  },
  {
    id: 13,
    category: "Fundamentals",
    question: "What is the difference between `// @ts-ignore` and `// @ts-expect-error`?",
    answer:
      "`@ts-ignore` silently suppresses errors forever even if the error disappears later. `@ts-expect-error` FAILS compilation if the next line no longer has an error, making it far safer (especially in tests).",
  },
  {
    id: 14,
    category: "Fundamentals",
    question: "Can TypeScript type-check plain `.js` files?",
    answer:
      "Yes! Add `// @ts-check` at the top of a `.js` file (or set `checkJs: true` in `tsconfig.json`) and use JSDoc comments like `@param`, `@returns`, and `@type`.",
  },
  {
    id: 15,
    category: "Fundamentals",
    question: "What does `target` vs `lib` do in `tsconfig.json`?",
    answer:
      "`target` sets the JavaScript syntax version emitted by `tsc` (e.g. ES2022). `lib` tells TypeScript which built-in runtime APIs exist in your environment (e.g. `ESNext`, `DOM`).",
  },

  // --- Everyday Types, Unions, Literals & Special Types (16–35) ---
  {
    id: 16,
    category: "Everyday Types",
    question: "What are the primitive types in TypeScript?",
    answer:
      "`string`, `number`, `boolean`, `bigint`, `symbol`, `null`, and `undefined` (all lowercase — never use wrapper objects `String`, `Number`, or `Boolean`).",
  },
  {
    id: 17,
    category: "Everyday Types",
    question: "Why should you use `string` instead of `String`?",
    answer:
      "`string` is the JavaScript primitive type, whereas `String` refers to the boxed `String` object wrapper. Primitives are what normal JS code uses.",
  },
  {
    id: 18,
    category: "Everyday Types",
    question: "What is the difference between `any` and `unknown`?",
    answer:
      "Both accept any value, but `any` turns off all type checking (you can call anything on it), while `unknown` is safe: you MUST narrow or validate it before accessing properties or calling methods.",
  },
  {
    id: 19,
    category: "Everyday Types",
    question: "What is the `void` type?",
    answer:
      "`void` represents the absence of a useful return value from a function (functions that perform side effects and don't return meaningful data).",
  },
  {
    id: 20,
    category: "Everyday Types",
    question: "What is the `never` type?",
    answer:
      "`never` represents values that can NEVER occur — such as a function that always throws or loops forever, or an impossible branch after narrowing away every union variant.",
  },
  {
    id: 21,
    category: "Everyday Types",
    question: "How is `void` different from `never`?",
    answer:
      "A `void` function finishes normally and returns control to the caller (with `undefined`). A `never` function NEVER finishes normally (it throws an exception or loops infinitely).",
  },
  {
    id: 22,
    category: "Everyday Types",
    question: "What is a Union Type (`|`)?",
    answer:
      "A union like `string | number` means a value can be ONE of several types. You can only call shared operations until you narrow the value to a specific member.",
  },
  {
    id: 23,
    category: "Everyday Types",
    question: "What is a Literal Type?",
    answer:
      "A type that represents an exact value rather than a broad primitive — e.g., `'light' | 'dark'` or `200 | 404` or `true`.",
  },
  {
    id: 24,
    category: "Everyday Types",
    question: "What is a Tuple in TypeScript?",
    answer:
      "A fixed-length array where each index has a specific known type, such as `[x: number, y: number]` or React's `[state, setState]` return pair.",
  },
  {
    id: 25,
    category: "Everyday Types",
    question: "Can tuples have optional elements and rest elements?",
    answer:
      "Yes! Example: `[id: number, label?: string]` and `[first: string, ...rest: number[]]`. Labeled tuple elements improve IDE hints without changing runtime behavior.",
  },
  {
    id: 26,
    category: "Everyday Types",
    question: "What is the difference between `number[]` and `readonly number[]`?",
    answer:
      "`readonly number[]` (or `ReadonlyArray<number>`) prevents calling mutating methods like `.push()`, `.pop()`, or index assignment (`arr[0] = 1`) at compile time.",
  },
  {
    id: 27,
    category: "Everyday Types",
    question: "What does `as const` do?",
    answer:
      "A const assertion narrows values to their exact literal types (e.g., `'GET'` instead of `string`), turns arrays into readonly tuples, and marks object properties deeply `readonly`.",
  },
  {
    id: 28,
    category: "Everyday Types",
    question: "What is a type assertion (`value as Type`) and why is it risky?",
    answer:
      "It tells the compiler 'trust me, treat this as `Type`'. It performs ZERO runtime checks or conversions — if you are wrong, your code crashes at runtime.",
  },
  {
    id: 29,
    category: "Everyday Types",
    question: "What is the non-null assertion operator (`!`) and when should you avoid it?",
    answer:
      "`value!` tells TypeScript to strip `null` and `undefined` from the type without checking. Avoid it in production code; prefer `if (value == null)` or `??` fallbacks.",
  },
  {
    id: 30,
    category: "Everyday Types",
    question: "What does the `satisfies` operator solve?",
    answer:
      "`value satisfies Type` verifies that `value` matches `Type` while preserving the value's exact narrow inferred type instead of widening it to `Type`.",
  },
  {
    id: 31,
    category: "Everyday Types",
    question: "What is the difference between `null` and `undefined` in TypeScript?",
    answer:
      "`undefined` usually means a value was never assigned or an optional property was omitted; `null` represents an intentional empty value. Under `strictNullChecks`, they are distinct types.",
  },
  {
    id: 32,
    category: "Everyday Types",
    question: "How do optional chaining (`?.`) and nullish coalescing (`??`) work with TypeScript?",
    answer:
      "`user?.address?.city` safely short-circuits to `undefined` (typed `string | undefined`), and `city ?? 'Unknown'` falls back ONLY on `null` or `undefined` (preserving `0` and `''`).",
  },
  {
    id: 33,
    category: "Everyday Types",
    question: "What is `object` vs `Object` vs `{}` in TypeScript?",
    answer:
      "`object` means any non-primitive (objects, arrays, functions). `{}` and `Object` match ANY non-nullish value (including numbers and strings!). For dictionaries, prefer `Record<string, unknown>`.",
  },
  {
    id: 34,
    category: "Everyday Types",
    question: "What is `PropertyKey` in TypeScript?",
    answer:
      "`PropertyKey` is a built-in type alias for `string | number | symbol` — all valid JavaScript object key types.",
  },
  {
    id: 35,
    category: "Everyday Types",
    question: "What is `unique symbol`?",
    answer:
      "A subtype of `symbol` produced only by `const s = Symbol()`. Every `unique symbol` has its own distinct identity, making it ideal for Branded Types and unique property keys.",
  },

  // --- Narrowing & Control Flow Analysis (36–50) ---
  {
    id: 36,
    category: "Narrowing",
    question: "What is Type Narrowing?",
    answer:
      "Narrowing is TypeScript analyzing runtime checks (`if`, `switch`, `typeof`, `in`, `instanceof`, equality) to refine a broad type (like `string | number`) into a more specific type inside a branch.",
  },
  {
    id: 37,
    category: "Narrowing",
    question: "What is the `typeof null` pitfall when narrowing?",
    answer:
      "In JavaScript, `typeof null === 'object'`. Always check `val !== null` (or `Array.isArray(val)`) before assuming an object is non-null.",
  },
  {
    id: 38,
    category: "Narrowing",
    question: "How does `value != null` narrow types?",
    answer:
      "Loose inequality `!= null` eliminates BOTH `null` and `undefined` in one check while safely keeping falsy valid values like `0`, `false`, and `''`.",
  },
  {
    id: 39,
    category: "Narrowing",
    question: "How does the `in` operator narrow union types?",
    answer:
      "Checking `if ('swim' in animal)` narrows a union of `Fish | Bird` to members that have a `swim` property (or optional `swim`).",
  },
  {
    id: 40,
    category: "Narrowing",
    question: "When should you use `instanceof` for narrowing?",
    answer:
      "For class instances and built-in objects with prototypes — like `err instanceof Error`, `date instanceof Date`, or `el instanceof HTMLInputElement`.",
  },
  {
    id: 41,
    category: "Narrowing",
    question: "What is a Discriminated Union (Tagged Union)?",
    answer:
      "A union of object types that all share a common literal property (the discriminant, like `kind` or `status`). Switching on that property narrows each branch cleanly.",
  },
  {
    id: 42,
    category: "Narrowing",
    question: "How do you enforce exhaustive checking on a Discriminated Union?",
    answer:
      "In the `default` branch of a `switch`, pass the value to `function assertNever(x: never): never`. If any union member wasn't handled, TypeScript errors at compile time.",
  },
  {
    id: 43,
    category: "Narrowing",
    question: "What is a Custom Type Predicate (`x is Type`)?",
    answer:
      "A function returning a boolean with return type `param is TargetType` (e.g. `function isAdmin(u: User): u is Admin`). When it returns `true`, TS narrows `u` in the caller.",
  },
  {
    id: 44,
    category: "Narrowing",
    question: "What happens if a custom type predicate's logic is wrong?",
    answer:
      "TypeScript trusts your type predicate! If `isAdmin` returns `true` for a non-admin, TS will allow unsafe property access. Keep type predicates simple and unit-tested.",
  },
  {
    id: 45,
    category: "Narrowing",
    question: "What are Inferred Type Predicates in TypeScript 5.5+?",
    answer:
      "TS 5.5 automatically infers type predicates for simple boolean functions, so `[1, null, 2].filter((x) => x !== null)` narrows directly to `number[]` without manual predicates!",
  },
  {
    id: 46,
    category: "Narrowing",
    question: "What is an Assertion Function (`asserts x is T`)?",
    answer:
      "A function that throws an error if a condition fails and returns normally otherwise. After calling it, TypeScript narrows `x` to `T` for the rest of the enclosing block.",
  },
  {
    id: 47,
    category: "Narrowing",
    question: "Why does TypeScript sometimes lose narrowing inside a callback?",
    answer:
      "Because a mutable `let` variable or object property might be reassigned before the callback actually runs later! Copy the narrowed value to a local `const` before the callback.",
  },
  {
    id: 48,
    category: "Narrowing",
    question: "How does truthiness narrowing work, and what is its main trap?",
    answer:
      "`if (val)` removes `null`, `undefined`, `0`, `''`, `NaN`, and `false`. The trap: if `0` or `''` is a valid value, `if (val)` accidentally skips it! Use `val != null` instead.",
  },
  {
    id: 49,
    category: "Narrowing",
    question: "How does `Array.isArray(x)` narrow types?",
    answer:
      "It narrows `unknown` to `any[]` (or narrows `string | string[]` to `string[]`) safely, even across realms/iframes where `instanceof Array` can fail.",
  },
  {
    id: 50,
    category: "Narrowing",
    question: "What is Control Flow Analysis (CFA)?",
    answer:
      "The compiler's ability to trace all possible code paths (`if/else`, early `return`, `throw`, assignments) to know the narrowest valid type of every variable at every line.",
  },

  // --- Functions & Overloads (51–62) ---
  {
    id: 51,
    category: "Functions",
    question: "How do you write a Function Type Expression?",
    answer:
      "Using arrow syntax: `type Formatter = (value: number) => string;`. Parameter names are required in function type expressions (e.g. `value: number`, not just `number`).",
  },
  {
    id: 52,
    category: "Functions",
    question: "What is the difference between an optional parameter (`x?: number`) and a default parameter (`x = 10`)?",
    answer:
      "An optional parameter has type `number | undefined` inside the function. A default parameter is optional for callers AND guaranteed to be `number` (never `undefined`) inside the body.",
  },
  {
    id: 53,
    category: "Functions",
    question: "How do you type rest parameters?",
    answer:
      "As an array or tuple type: `function sum(...nums: number[]): number` or `function log(prefix: string, ...args: [number, boolean])`.",
  },
  {
    id: 54,
    category: "Functions",
    question: "What is a Call Signature?",
    answer:
      "An object type member written `(arg: T): R` that describes a callable function that ALSO has properties attached to it (e.g. `{ description: string; (x: number): number }`).",
  },
  {
    id: 55,
    category: "Functions",
    question: "What is a Construct Signature?",
    answer:
      "A signature prefixed with `new`, such as `type Ctor<T> = new (...args: never[]) => T`, describing a class or constructor function callable with `new`.",
  },
  {
    id: 56,
    category: "Functions",
    question: "What are Function Overloads in TypeScript?",
    answer:
      "Multiple call signatures written above ONE implementation signature, allowing different input combinations to map to different return types. Only the overload signatures are visible to callers.",
  },
  {
    id: 57,
    category: "Functions",
    question: "When should you avoid Function Overloads?",
    answer:
      "Whenever a simple union parameter (`fn(x: string | number): number`) or a generic works! Overloads are mainly needed when the return type changes based on the input types.",
  },
  {
    id: 58,
    category: "Functions",
    question: "Why can a callback returning a number be assigned to `() => void`?",
    answer:
      "In TypeScript, a function TYPE returning `void` means 'the caller ignores the return value'. This lets concise callbacks like `arr.forEach((x) => out.push(x))` compile cleanly.",
  },
  {
    id: 59,
    category: "Functions",
    question: "How do you type `this` inside a regular function?",
    answer:
      "Add a fake first parameter named `this`: `function greet(this: User) { return this.name; }`. TypeScript checks `this` at call sites and erases the parameter in JS output.",
  },
  {
    id: 60,
    category: "Functions",
    question: "What is the return type of an `async` function?",
    answer:
      "Always `Promise<T>` (e.g. `async function getCount(): Promise<number>`). TypeScript automatically unwraps nested promises.",
  },
  {
    id: 61,
    category: "Functions",
    question: "Why is `Function` (capital F) discouraged as a type?",
    answer:
      "`Function` is an untyped call signature that accepts any arguments and returns `any`. Use a specific signature like `() => void` or `(...args: never[]) => unknown` instead.",
  },
  {
    id: 62,
    category: "Functions",
    question: "Can a callback function safely accept FEWER parameters than the caller passes?",
    answer:
      "Yes! Just like `['a', 'b'].map((item) => item.toUpperCase())` ignores the `index` and `array` parameters. Ignoring extra arguments is completely safe in JavaScript.",
  },

  // --- Objects, Interfaces, Types & Structural Typing (63–78) ---
  {
    id: 63,
    category: "Objects & Types",
    question: "What is Structural Typing ('duck typing')?",
    answer:
      "Type compatibility in TypeScript is determined by the SHAPE (properties and types) of values, not by their declared type name.",
  },
  {
    id: 64,
    category: "Objects & Types",
    question: "What are the real differences between `interface` and `type`?",
    answer:
      "`interface` only describes object/callable shapes, uses `extends`, and supports Declaration Merging. `type` can alias anything (unions, primitives, tuples, mapped/conditional types) and cannot merge.",
  },
  {
    id: 65,
    category: "Objects & Types",
    question: "What is Declaration Merging?",
    answer:
      "When two `interface` declarations with the same name appear in the same scope, TypeScript merges their properties into one interface. Libraries use this to let you augment `Window` or `Request`.",
  },
  {
    id: 66,
    category: "Objects & Types",
    question: "What are Excess Property Checks?",
    answer:
      "When passing a FRESH object literal directly to a typed parameter or variable, TypeScript rejects unknown extra properties to catch typos (like `colr` instead of `color`).",
  },
  {
    id: 67,
    category: "Objects & Types",
    question: "How does `readonly` on an object property work?",
    answer:
      "It prevents reassigning that property at compile time (`user.id = '2'` errors). Note: it is shallow — nested objects inside a `readonly` property remain mutable unless also `readonly`.",
  },
  {
    id: 68,
    category: "Objects & Types",
    question: "Does `readonly` freeze the object at runtime like `Object.freeze()`?",
    answer:
      "No! `readonly` is compile-time only and erased in JS. Use `Object.freeze()` if you need runtime immutability.",
  },
  {
    id: 69,
    category: "Objects & Types",
    question: "What is an Index Signature?",
    answer:
      "Syntax like `{ [key: string]: number }` that describes an object with dynamic property names whose values all share a type.",
  },
  {
    id: 70,
    category: "Objects & Types",
    question: "What is an Intersection Type (`A & B`)?",
    answer:
      "It combines multiple types into one type that has ALL properties of `A` AND ALL properties of `B`.",
  },
  {
    id: 71,
    category: "Objects & Types",
    question: "How does `interface extends` differ from `&` (intersection) when property types conflict?",
    answer:
      "`interface B extends A` immediately reports a clear compile error on conflicting property types. `A & B` intersects the conflicting properties (e.g. `string & number`), silently turning that property into `never`.",
  },
  {
    id: 72,
    category: "Objects & Types",
    question: "What is a Branded (Nominal) Type and when should you use it?",
    answer:
      "An intersection with a phantom `unique symbol` tag (e.g. `string & { readonly [brand]: 'UserId' }`). Use it to stop structurally identical primitives (UserId vs OrderId, USD vs EUR) from being mixed up.",
  },
  {
    id: 73,
    category: "Objects & Types",
    question: "What does `exactOptionalPropertyTypes` change?",
    answer:
      "By default, `bio?: string` allows both omitting `bio` AND setting `{ bio: undefined }`. With `exactOptionalPropertyTypes: true`, explicitly setting `undefined` is disallowed unless written `bio?: string | undefined`.",
  },
  {
    id: 74,
    category: "Objects & Types",
    question: "Why might `Object.keys(user)` return `string[]` instead of `(keyof User)[]`?",
    answer:
      "Because TypeScript is structurally typed — at runtime, `user` is allowed to contain extra properties not listed on the `User` interface! So TS honestly types `Object.keys` as `string[]`.",
  },
  {
    id: 75,
    category: "Objects & Types",
    question: "What is `Record<K, V>`?",
    answer:
      "A built-in utility type that constructs an object type with property keys `K` and property values `V` — e.g., `Record<'light' | 'dark', string>` ensures every theme key is provided.",
  },
  {
    id: 76,
    category: "Objects & Types",
    question: "When should you use `Map<K, V>` instead of a plain `Record<string, V>`?",
    answer:
      "Use `Map` for frequent dynamic additions/deletions, non-string keys, guaranteed insertion order, `.size`, and zero prototype-key collisions (like `__proto__` or `toString`).",
  },
  {
    id: 77,
    category: "Objects & Types",
    question: "What is a Weak Type Detection error in TypeScript?",
    answer:
      "If an interface has ONLY optional properties (e.g. `{ a?: number; b?: string }`), TypeScript errors if you pass an object that shares ZERO properties in common with it.",
  },
  {
    id: 78,
    category: "Objects & Types",
    question: "Can a `type` alias be recursive?",
    answer:
      "Yes! For example, `type TreeNode = { value: string; children: TreeNode[] }` or `type JsonValue = string | number | boolean | null | JsonValue[] | { [k: string]: JsonValue }`.",
  },

  // --- Generics & Built-in Utility Types (79–92) ---
  {
    id: 79,
    category: "Generics",
    question: "What are Generics in plain English?",
    answer:
      "Generics are type variables (`<T>`) that let functions, classes, and types work with any type while preserving the exact relationship between inputs and outputs.",
  },
  {
    id: 80,
    category: "Generics",
    question: "What is a Generic Constraint (`T extends ...`)?",
    answer:
      "It restricts what types can be passed for `T` so your code can safely rely on specific properties (e.g., `<T extends { id: string }>` guarantees `item.id` exists).",
  },
  {
    id: 81,
    category: "Generics",
    question: "How does `<T, K extends keyof T>(obj: T, key: K): T[K]` work?",
    answer:
      "`K extends keyof T` forces `key` to be a real property name on `obj`, and `T[K]` returns the exact type of that specific property!",
  },
  {
    id: 82,
    category: "Generics",
    question: "When should you NOT use a generic?",
    answer:
      "If a type parameter `<T>` only appears once in a function's signature and doesn't relate two types together, replace it with a concrete type or `unknown`.",
  },
  {
    id: 83,
    category: "Generics",
    question: "What are Default Type Parameters?",
    answer:
      "Fallback types for generics when the caller doesn't supply one, e.g., `interface ApiResponse<T = unknown> { data: T }`.",
  },
  {
    id: 84,
    category: "Utility Types",
    question: "What do `Partial<T>` and `Required<T>` do?",
    answer:
      "`Partial<T>` makes every property of `T` optional (`?`) — ideal for PATCH updates. `Required<T>` removes `?` so every property becomes mandatory.",
  },
  {
    id: 85,
    category: "Utility Types",
    question: "What is the difference between `Pick<T, K>` and `Omit<T, K>`?",
    answer:
      "`Pick<User, 'id' | 'name'>` creates an object type keeping ONLY those keys. `Omit<User, 'password'>` creates an object type keeping everything EXCEPT those keys.",
  },
  {
    id: 86,
    category: "Utility Types",
    question: "What is the difference between `Extract<T, U>` and `Exclude<T, U>`?",
    answer:
      "They filter UNION types: `Exclude<'a' | 'b' | 'c', 'c'>` removes `'c'` (`'a' | 'b'`); `Extract<string | number, string>` keeps only `string`.",
  },
  {
    id: 87,
    category: "Utility Types",
    question: "What does `NonNullable<T>` do?",
    answer:
      "It removes `null` and `undefined` from a type (`NonNullable<string | null | undefined>` becomes `string`).",
  },
  {
    id: 88,
    category: "Utility Types",
    question: "What do `ReturnType<Fn>` and `Parameters<Fn>` do?",
    answer:
      "`ReturnType<typeof fn>` extracts the return type of a function; `Parameters<typeof fn>` extracts its parameter list as a tuple type.",
  },
  {
    id: 89,
    category: "Utility Types",
    question: "What does `Awaited<T>` do?",
    answer:
      "It recursively unwraps `Promise` / thenable types, matching the runtime behavior of `await` (`Awaited<Promise<Promise<number>>>` -> `number`).",
  },
  {
    id: 90,
    category: "Utility Types",
    question: "What do `ConstructorParameters<C>` and `InstanceType<C>` do?",
    answer:
      "`ConstructorParameters<typeof MyClass>` gives the tuple of constructor arguments, and `InstanceType<typeof MyClass>` gives the created object instance type.",
  },
  {
    id: 91,
    category: "Utility Types",
    question: "What are the 4 built-in Intrinsic String Manipulation Types?",
    answer:
      "`Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, and `Uncapitalize<S>` — commonly paired with Template Literal Types (like `` `on${Capitalize<Event>}` ``).",
  },
  {
    id: 92,
    category: "Utility Types",
    question: "What does `Readonly<T>` do — is it deep or shallow?",
    answer:
      "`Readonly<T>` marks all top-level properties of `T` as `readonly`. It is SHALLOW; nested objects need a custom recursive `DeepReadonly<T>` type.",
  },

  // --- Classes & Enums (93–100) ---
  {
    id: 93,
    category: "Classes",
    question: "What are `public`, `protected`, and `private` in TypeScript classes?",
    answer:
      "`public` (default) is accessible everywhere; `protected` is accessible inside the class and its subclasses; `private` is accessible only inside the declaring class (at compile time).",
  },
  {
    id: 94,
    category: "Classes",
    question: "How does TypeScript `private` differ from JavaScript `#private` fields?",
    answer:
      "TS `private` is erased at compile time and NOT enforced at runtime. JS `#private` fields are enforced natively by the JavaScript engine (and work with `--erasableSyntaxOnly`).",
  },
  {
    id: 95,
    category: "Classes",
    question: "What does `implements` do on a class?",
    answer:
      "`class Dog implements Animal` checks that `Dog` satisfies the `Animal` interface contract. Note: `implements` only checks — it does NOT automatically copy method types or implementations.",
  },
  {
    id: 96,
    category: "Classes",
    question: "What is an `abstract` class?",
    answer:
      "A base class that cannot be instantiated directly with `new`. It can hold shared concrete code while requiring subclasses to implement every `abstract` member.",
  },
  {
    id: 97,
    category: "Classes",
    question: "Why should you enable `noImplicitOverride: true`?",
    answer:
      "It requires writing `override` when overriding a base class method. If the base method is later renamed or deleted, TypeScript immediately flags the broken subclass method.",
  },
  {
    id: 98,
    category: "Classes",
    question: "What are TypeScript `enum` drawbacks compared to `as const` objects?",
    answer:
      "Numeric enums have reverse-mapping/unsafe-number quirks, `const enum` breaks with `isolatedModules`/bundlers, and `enum` emits non-JS runtime code rejected by Node's native type-stripping.",
  },
  {
    id: 99,
    category: "Classes",
    question: "How do you replace an `enum` cleanly with an `as const` object?",
    answer:
      "`export const Role = { Admin: 'admin', User: 'user' } as const; export type Role = (typeof Role)[keyof typeof Role];` — 100% standard JS with full autocomplete and union safety.",
  },
  {
    id: 100,
    category: "Classes",
    question: "What are Parameter Properties (`constructor(private id: string)`) and why are they discouraged in Node native TS?",
    answer:
      "They are TS shorthand that declares and assigns a class field in one line, generating runtime JS code. Because they aren't erasable syntax, `--erasableSyntaxOnly` and Node type-stripping disallow them.",
  },
];
