/**
 * 09 — Programming Models, Data Representation & Problem Solving
 * Interview Prep (Basic, Q1–Q100)
 * Topics:
 *   1–20:  Programming Paradigms (Imperative, Declarative, Procedural, OOP & Functional)
 *   21–40: Type Systems, Generics & Algebraic Data Types (ADTs)
 *   41–60: Values, References, Mutability, Pass-by-Sharing & Side Effects
 *   61–80: Serialization Formats (JSON, YAML, TOML, XML, CSV, Protobuf, MsgPack, Parquet, Avro)
 *   81–100: Time, Dates, Timezones, DST, UTC, ISO 8601 & Monotonic Clocks
 */

const programmingModelsBasic = [
  // === PROGRAMMING PARADIGMS (1–20) ===
  {
    id: 1,
    topic: "Programming Paradigms",
    question: "What is the core difference between imperative and declarative programming?",
    answer: "Imperative programming spells out step-by-step instructions describing HOW to mutate state to reach an answer (loops, counters, conditionals). Declarative programming describes WHAT result or invariant you want (SQL queries, HTML markup, React UI trees) and lets an engine choose the execution plan."
  },
  {
    id: 2,
    topic: "Declarative Programming",
    question: "Why is SQL considered a prime example of declarative programming?",
    answer: "In SQL you write what rows and aggregations you want (SELECT SUM(cents) FROM orders WHERE status='PAID'), without specifying whether to use a B-tree index scan, hash aggregate, or sequential table scan—the query planner decides automatically."
  },
  {
    id: 3,
    topic: "Declarative Programming",
    question: "What is a 'leaky abstraction' in declarative systems like SQL or React?",
    answer: "When declarative code becomes slow or behaves unexpectedly, you still must understand the underlying execution engine—such as inspecting SQL EXPLAIN ANALYZE plans for missing indexes or profiling React reconciliation re-renders."
  },
  {
    id: 4,
    topic: "Procedural Programming",
    question: "When is plain procedural programming better than Object-Oriented Programming?",
    answer: "For straightforward scripts, CLI tools, data transformation pipelines, and small utilities where bundling data and behavior into class hierarchies adds indirection without protecting complex invariants."
  },
  {
    id: 5,
    topic: "Object-Oriented Programming",
    question: "What is encapsulation in OOP, and what problem does it actually solve?",
    answer: "Encapsulation hides internal data behind a controlled public API so callers cannot put an object into an invalid state (for example, forcing balance changes through deposit()/withdraw() rather than letting callers assign account.balance = -500)."
  },
  {
    id: 6,
    topic: "Object-Oriented Programming",
    question: "How does polymorphism eliminate brittle if/else chains across a codebase?",
    answer: "Polymorphism lets different concrete types implement a shared interface (such as PaymentGateway.charge()). Callers talk to the interface instead of switching on provider strings everywhere, making it trivial to add new providers or test doubles."
  },
  {
    id: 7,
    topic: "Composition over Inheritance",
    question: "Why do experienced engineers strongly prefer composition over deep class inheritance?",
    answer: "Deep inheritance trees suffer from the Fragile Base Class problem—modifying a superclass silently breaks subclasses—and cannot cleanly combine orthogonal traits. Composition ('has-a') lets you snap small, independent collaborators together cleanly."
  },
  {
    id: 8,
    topic: "Composition over Inheritance",
    question: "What is the 'Fragile Base Class' problem?",
    answer: "It occurs when seemingly safe internal changes to a parent class break derived subclasses that implicitly relied on the parent's internal call order or protected state."
  },
  {
    id: 9,
    topic: "Functional Programming",
    question: "What two properties define a pure function?",
    answer: "1) Determinism: given identical inputs, it always returns the identical output. 2) No observable side effects: it does not mutate external state, perform I/O, or depend on mutable globals like Date.now() or Math.random()."
  },
  {
    id: 10,
    topic: "Functional Programming",
    question: "Why is a function that calls Date.now() or Math.random() internally considered impure?",
    answer: "Because calling it twice with the exact same arguments can return different results! Passing `nowMs` or an RNG seed as explicit parameters restores purity and makes unit tests 100% deterministic."
  },
  {
    id: 11,
    topic: "Functional Programming",
    question: "What is a Higher-Order Function (HOF)? Give three everyday examples.",
    answer: "A Higher-Order Function is a function that takes another function as an argument, returns a function, or both. Everyday examples include `Array.prototype.map`, `filter`, `reduce`, and middleware wrappers."
  },
  {
    id: 12,
    topic: "Closures",
    question: "What is a closure in plain English?",
    answer: "A closure is a function bundled together with references to variables from its surrounding lexical scope, allowing it to remember and access those variables even after the outer function has finished executing."
  },
  {
    id: 13,
    topic: "Closures",
    question: "How can closures provide private state without classes?",
    answer: "Variables declared inside an outer factory function are accessible only to the inner functions returned by it—callers cannot read or mutate those captured variables directly."
  },
  {
    id: 14,
    topic: "Closures",
    question: "What is a classic memory leak trap caused by closures?",
    answer: "If a long-lived closure (like an event listener or cache callback) captures a large object or DOM tree from an outer scope and is never unregistered, the garbage collector cannot reclaim that captured memory."
  },
  {
    id: 15,
    topic: "Functional Programming",
    question: "What is currying / partial application, and when is it practically useful?",
    answer: "Partial application pre-fills some arguments of a function to produce a specialized function (e.g., `const applyVat = makeTax(0.20)`), reducing repetitive configuration parameters in functional pipelines."
  },
  {
    id: 16,
    topic: "Functional Programming",
    question: "What is the main performance trade-off of chained `filter().map().reduce()` pipelines on very large arrays?",
    answer: "Each step in an eager array chain allocates a new intermediate array and iterates again. In tight hot loops over millions of items, a single imperative loop or lazy iterator/generator avoids extra memory allocations."
  },
  {
    id: 17,
    topic: "Multi-Paradigm Architecture",
    question: "Explain the 'Functional Core, Imperative Shell' architecture pattern.",
    answer: "Put all complex business rules, pricing math, validation, and state transitions in pure, side-effect-free functions (the Functional Core), and isolate database queries, HTTP calls, and logging in a thin Imperative/OOP Shell at the edges."
  },
  {
    id: 18,
    topic: "Functional Programming",
    question: "Why are pure functions naturally safe for concurrent or parallel execution?",
    answer: "Because pure functions never mutate shared state, multiple threads or workers can execute them simultaneously with zero risk of race conditions or locks."
  },
  {
    id: 19,
    topic: "Declarative UI",
    question: "Why is React considered declarative compared to manual jQuery DOM manipulation?",
    answer: "With jQuery you imperatively locate nodes and mutate classes/text step-by-step for every event. With React you write a pure function `UI = f(state)` describing what the screen should look like for a given state, and React computes the minimal DOM updates."
  },
  {
    id: 20,
    topic: "Programming Paradigms",
    question: "How do you decide which paradigm to use in a real multi-paradigm language like TypeScript, Python, or Rust?",
    answer: "Use Functional/Declarative style for data transformations and domain rules, OOP composition/interfaces for swappable I/O adapters and encapsulated state machines, and Imperative loops when profiling proves a hot-path allocation bottleneck."
  },

  // === TYPE SYSTEMS & ALGEBRAIC DATA TYPES (21–40) ===
  {
    id: 21,
    topic: "Type Systems",
    question: "What is the difference between static typing and dynamic typing?",
    answer: "Static typing checks type compatibility at compile/build time before code runs (Rust, Go, Java, TypeScript). Dynamic typing checks types on runtime values as expressions execute (Python, JavaScript, Ruby)."
  },
  {
    id: 22,
    topic: "Type Systems",
    question: "What is the difference between strong typing and weak typing?",
    answer: "Strong typing refuses implicit nonsensical coercions (Python raises TypeError for `'5' + 1`). Weak typing silently coerces values across types (JavaScript evaluates `'5' + 1` to `'51'` and `'5' - 1` to `4`)."
  },
  {
    id: 23,
    topic: "Type Systems",
    question: "Give examples of all four combinations: static/dynamic x strong/weak.",
    answer: "Static+Strong: Rust, Haskell, Java. Dynamic+Strong: Python, Ruby. Dynamic+Weak: JavaScript, PHP (non-strict). Static+Weak: C (implicit pointer/int conversions and unions)."
  },
  {
    id: 24,
    topic: "Nominal vs Structural Typing",
    question: "How does nominal typing differ from structural ('duck') typing?",
    answer: "Nominal typing checks whether two types share the same declared name or explicit inheritance hierarchy (Java, Rust). Structural typing checks whether a value has the required fields and method shapes regardless of its declared name (TypeScript, Go interfaces)."
  },
  {
    id: 25,
    topic: "Nominal vs Structural Typing",
    question: "What is a dangerous bug that structural typing allows if you aren't careful?",
    answer: "If both `UserId` and `OrderId` are aliases for `string` in TypeScript, passing a `UserId` into `deleteOrder(id: OrderId)` compiles without error because both share the structure `string`."
  },
  {
    id: 26,
    topic: "Branded / Newtype Pattern",
    question: "How do you prevent mixing up `UserId` and `OrderId` in TypeScript or Rust?",
    answer: "Use the Newtype pattern in Rust (`struct UserId(String); struct OrderId(String);`) or branded/opaque types in TypeScript (`type UserId = string & { readonly __brand: 'UserId' }`) so the compiler treats them as incompatible."
  },
  {
    id: 27,
    topic: "Generics",
    question: "What problem do generics (parametric polymorphism) solve?",
    answer: "Generics let you write reusable containers and algorithms once—like `List<T>`, `Map<K, V>`, or `Result<T, E>`—while preserving full compile-time type safety for every concrete type `T`, without duplicating code or falling back to unsafe `any`."
  },
  {
    id: 28,
    topic: "Type Erasure & Runtime Boundaries",
    question: "Does TypeScript validate incoming HTTP JSON payloads at runtime?",
    answer: "No! TypeScript types are completely erased when compiled to JavaScript. You MUST still parse untrusted network/disk inputs at runtime using a schema parser (like Zod, Valibot, or manual validators)."
  },
  {
    id: 29,
    topic: "Algebraic Data Types",
    question: "Why are Product Types and Sum Types called 'Algebraic' Data Types (ADTs)?",
    answer: "Because the number of possible values a compound type can hold follows basic algebra: Product types (structs/tuples, AND) multiply the state counts of their fields, while Sum types (discriminated unions, OR) add the state counts of their variants."
  },
  {
    id: 30,
    topic: "Product Types",
    question: "How many total representable states exist in a struct containing 4 independent booleans?",
    answer: "2 * 2 * 2 * 2 = 2^4 = 16 representable states. If your domain only has 4 meaningful states, 12 of those 16 states (75%) are illegal bug traps!"
  },
  {
    id: 31,
    topic: "Sum Types",
    question: "What is a Discriminated Union (Tagged Union / Sum Type)?",
    answer: "A type that holds exactly ONE of several named variants at a time, each carrying its own variant-specific payload (e.g., `{ status: 'loading' } | { status: 'ready', data: User } | { status: 'error', msg: string }`)."
  },
  {
    id: 32,
    topic: "Making Illegal States Unrepresentable",
    question: "What does Yaron Minsky's principle 'Make Illegal States Unrepresentable' mean?",
    answer: "Design your data types so invalid combinations—like a network fetch that is simultaneously loading AND has an error AND has stale data—cannot even be constructed in code, eliminating whole classes of defensive checks and runtime bugs."
  },
  {
    id: 33,
    topic: "Exhaustiveness Checking",
    question: "What is exhaustiveness checking on a Sum Type, and why does it help refactoring?",
    answer: "The compiler verifies that your `switch` / `match` covers every possible variant of a union. If you later add a new variant (like `'refunded'`), the compiler immediately flags every single place in the codebase that needs updating."
  },
  {
    id: 34,
    topic: "TypeScript `unknown` vs `any`",
    question: "Why should you use `unknown` instead of `any` for untrusted data in TypeScript?",
    answer: "`any` completely disables type checking and spreads silently through your app. `unknown` forces you to narrow or parse the value (e.g., `typeof x === 'string'`) before you are allowed to use it."
  },
  {
    id: 35,
    topic: "Type Inference",
    question: "Does static typing always mean verbose type annotations on every variable?",
    answer: "No. Modern statically typed languages (Rust, TypeScript, Go, Swift, Kotlin) feature strong local type inference, letting you write clean concise code while still keeping explicit contracts on function boundaries."
  },
  {
    id: 36,
    topic: "Variance (Intuition)",
    question: "In plain English, why is a mutable `Array<Dog>` NOT safely assignable to `Array<Animal>`?",
    answer: "If you treated a `Dog[]` as an `Animal[]`, someone could push a `Cat` into it—corrupting the original `Dog[]`! Mutable containers must be invariant, whereas read-only outputs can safely be covariant."
  },
  {
    id: 37,
    topic: "Gradual Typing",
    question: "What is gradual typing (TypeScript, Python mypy/pyright)?",
    answer: "Gradual typing lets a dynamically typed ecosystem add static type checks incrementally, file by file, offering a smooth migration path from prototypes to large maintainable codebases."
  },
  {
    id: 38,
    topic: "Stringly-Typed Anti-Pattern",
    question: "What is 'stringly-typed' code, and why is it risky?",
    answer: "Representing structured concepts—like order statuses, dates, currencies, or permissions—as unconstrained free-form strings (`'paid'` vs `'PAID'` vs `'paidd'`). Typos compile silently and fail only in production."
  },
  {
    id: 39,
    topic: "Type Narrowing",
    question: "How does control-flow type narrowing work on a discriminated union?",
    answer: "When you check `if (res.kind === 'error')`, the compiler narrows `res` inside that branch so `res.message` is guaranteed to exist and `res.data` is forbidden—no unsafe casts required."
  },
  {
    id: 40,
    topic: "Domain Modeling",
    question: "How should you model a contact form requiring EITHER an email OR a phone number (or both), never neither?",
    answer: "Model it as a 3-variant Sum Type: `{ kind: 'email', email } | { kind: 'phone', phone } | { kind: 'both', email, phone }` instead of `{ email?: string; phone?: string }`, which illegally allows both fields to be missing."
  },

  // === VALUES, REFERENCES, MUTABILITY & SIDE EFFECTS (41–60) ===
  {
    id: 41,
    topic: "Stack vs Heap",
    question: "In languages like JavaScript, Python, and Java, how do primitive values differ from objects in memory?",
    answer: "Primitive values (numbers, booleans) are copied directly by value in stack frames. Objects and arrays live on the heap, and variables hold a memory reference (pointer) to that heap allocation."
  },
  {
    id: 42,
    topic: "Aliasing",
    question: "What is reference aliasing, and why does it cause 'spooky action at a distance' bugs?",
    answer: "Aliasing occurs when two variables hold pointers to the exact same heap object (`const b = a`). Mutating `b.role = 'admin'` unexpectedly alters `a.role` in another part of the program."
  },
  {
    id: 43,
    topic: "Pass-by-Sharing",
    question: "Are JavaScript, Python, and Java 'pass-by-value' or 'pass-by-reference'?",
    answer: "All three use 'pass-by-value of the reference' (officially called call-by-sharing). The function receives a copy of the pointer: mutating fields on the object affects the caller, but reassigning the parameter variable itself does NOT affect the caller."
  },
  {
    id: 44,
    topic: "Pass-by-Sharing",
    question: "In `function f(obj) { obj.x = 1; obj = { x: 2 }; }`, what is `orig.x` after calling `f(orig)` where `orig = { x: 0 }`?",
    answer: "`1`. `obj.x = 1` mutates the shared heap object pointed to by `orig`, while `obj = { x: 2 }` only rebinds the local parameter pointer."
  },
  {
    id: 45,
    topic: "True Pass-by-Reference",
    question: "How does true pass-by-reference (like C++ `int& x` or C# `ref`) differ from pass-by-sharing?",
    answer: "With true pass-by-reference, reassigning the parameter variable inside the function (`x = 99`) directly overwrites the caller's variable itself."
  },
  {
    id: 46,
    topic: "Shallow Copy",
    question: "Why can `const copy = { ...original }` still corrupt `original`?",
    answer: "Object spread (`...`), `Object.assign()`, and `Array.prototype.slice()` only perform a 1-level shallow copy. Any nested objects or arrays inside `copy` still share references with `original`."
  },
  {
    id: 47,
    topic: "Deep Copy",
    question: "Why is `JSON.parse(JSON.stringify(obj))` a flawed deep-copy trick in JavaScript?",
    answer: "It silently drops `undefined` fields, functions, and Symbols; converts `Date` objects into ISO strings; turns `Map`/`Set` into `{}`; converts `NaN`/`Infinity` into `null`; and throws on circular references."
  },
  {
    id: 48,
    topic: "Deep Copy",
    question: "What is the modern built-in way to deep-clone data in browsers and Node.js?",
    answer: "`structuredClone(obj)`—it cleanly clones nested objects, arrays, `Date`, `RegExp`, `Map`, `Set`, `TypedArray`, and even circular references (though it cannot clone functions or DOM nodes)."
  },
  {
    id: 49,
    topic: "Python Mutability Trap",
    question: "Why is `def append_item(x, items=[]):` a notorious bug in Python?",
    answer: "Python evaluates default argument expressions ONCE when `def` executes, not on each function call. Every call omitting `items` mutates the exact same shared list! Always default to `items=None` and create a fresh list inside the function."
  },
  {
    id: 50,
    topic: "Object.freeze Trap",
    question: "Does `Object.freeze(config)` in JavaScript make a nested configuration object completely immutable?",
    answer: "No! `Object.freeze()` is shallow—it only prevents adding/modifying top-level properties. Nested objects like `config.db.host` remain mutable unless recursively frozen."
  },
  {
    id: 51,
    topic: "Mutating vs Non-Mutating Methods",
    question: "Name three common JavaScript array methods that silently mutate the original array in place, and their modern immutable alternatives.",
    answer: "`sort()` -> `toSorted()`, `reverse()` -> `toReversed()`, `splice()` -> `toSpliced()`, and `arr[i] = v` -> `arr.with(i, v)` (ES2023)."
  },
  {
    id: 52,
    topic: "Immutability & React",
    question: "Why do React and Redux require immutable state updates instead of mutating `state.items.push(x)`?",
    answer: "React checks whether state changed via O(1) reference equality (`prevState !== nextState`). Mutating an object in place keeps the same pointer reference, so React assumes nothing changed and skips re-rendering!"
  },
  {
    id: 53,
    topic: "Structural Sharing",
    question: "If you update 1 item in an immutable state tree with 10,000 items, does it have to copy all 10,000 items?",
    answer: "No! Through structural sharing (copy-on-write along the modified path), only the changed branch gets new object references while all untouched subtrees are safely reused by pointer."
  },
  {
    id: 54,
    topic: "Referential Transparency",
    question: "What does 'referential transparency' mean?",
    answer: "An expression is referentially transparent if you can replace it with its evaluated value anywhere in the program without changing behavior—enabling safe memoization, refactoring, and parallel evaluation."
  },
  {
    id: 55,
    topic: "Hidden Side Effects",
    question: "Why is mutating a function's input parameter considered a bad side effect unless explicitly documented?",
    answer: "Callers reasonably expect a helper like `calculateStats(readings)` to read `readings`, not reorder or strip items from their array behind their back."
  },
  {
    id: 56,
    topic: "Defensive Copying",
    question: "What is defensive copying at a class or cache boundary?",
    answer: "Returning a copy (or frozen snapshot) from an in-memory cache or encapsulated class so callers who mutate the returned object cannot poison the cached data seen by other users."
  },
  {
    id: 57,
    topic: "Value Semantics vs Reference Semantics",
    question: "What are 'value semantics' (as in Go structs, Swift structs, or Rust Copy/Clone)?",
    answer: "Assigning or passing a struct logically copies its value so each owner has an independent copy—eliminating accidental shared-mutation bugs by default."
  },
  {
    id: 58,
    topic: "Rust Ownership",
    question: "How does Rust's borrow checker eliminate data races at compile time?",
    answer: "By enforcing a single rule: at any point, a value may have EITHER any number of immutable shared references (`&T`) OR exactly one mutable exclusive reference (`&mut T`), never both simultaneously."
  },
  {
    id: 59,
    topic: "String Immutability",
    question: "Why are strings immutable in Java, Python, C#, and JavaScript?",
    answer: "Immutable strings can be safely shared across threads, cached as hash map keys without their hash changing mid-lookup, interned to save memory, and passed safely as security tokens/paths."
  },
  {
    id: 60,
    topic: "Hash Key Mutability",
    question: "Why does Python forbid using a `list` or `dict` as a dictionary key, while allowing a `tuple` of immutable items?",
    answer: "If a key mutated after insertion, its hash value would change and the hash table would lose track of which bucket holds the entry—corrupting lookups permanently."
  },

  // === SERIALIZATION FORMATS & SCHEMA EVOLUTION (61–80) ===
  {
    id: 61,
    topic: "Serialization",
    question: "What are serialization and deserialization?",
    answer: "Serialization converts an in-memory data structure into a portable sequence of bytes or text (for network transfer or disk storage); deserialization reconstructs the in-memory structure from those bytes."
  },
  {
    id: 62,
    topic: "JSON Limits",
    question: "List four real-world limitations of strict JSON (RFC 8259).",
    answer: "1) No comments or trailing commas. 2) No native Date/Timestamp or raw binary byte types. 3) No distinction between integers and floats—64-bit ints above 2^53-1 lose precision in JS. 4) Repeats field names on every object."
  },
  {
    id: 63,
    topic: "JSON 64-bit Integer Trap",
    question: "Why do APIs like Twitter/X and Discord serialize 64-bit Snowflake IDs as JSON strings (`\"9007199254740993\"`)?",
    answer: "Because JavaScript's `Number` is IEEE 754 float64 with `MAX_SAFE_INTEGER = 9007199254740991`. Parsing a larger 64-bit integer directly as a JSON number silently rounds its least significant digits!"
  },
  {
    id: 64,
    topic: "JSONL / NDJSON",
    question: "What is JSONL (Newline-Delimited JSON), and why is it superior to a giant JSON array for logs and data exports?",
    answer: "JSONL puts one complete JSON object per line. You can stream, append, `grep`, and process a 50 GB file line-by-line with O(1) memory without loading the whole file or fixing a closing `]` bracket."
  },
  {
    id: 65,
    topic: "YAML Traps",
    question: "Explain the infamous YAML 1.1 'Norway Problem' and how to avoid it.",
    answer: "YAML 1.1 treats unquoted `yes/no/on/off` as booleans, turning ISO country code `NO` (Norway) into boolean `false`! Avoid it by quoting strings, using strict YAML 1.2 loaders, or choosing TOML/JSON."
  },
  {
    id: 66,
    topic: "YAML Security",
    question: "Why is `yaml.load()` in Python dangerous on untrusted input compared to `yaml.safe_load()`?",
    answer: "Legacy `yaml.load()` supports arbitrary language-object tags (like `!!python/object/apply:os.system`) that execute attacker-controlled OS commands during parsing! Always use `yaml.safe_load()`."
  },
  {
    id: 67,
    topic: "TOML",
    question: "Why have modern ecosystems like Rust (`Cargo.toml`) and Python (`pyproject.toml`) adopted TOML over YAML?",
    answer: "TOML supports comments and readable tables with an unambiguous, minimal specification—avoiding YAML's indentation fragility and implicit type-coercion bugs."
  },
  {
    id: 68,
    topic: "XML & XXE",
    question: "What is an XXE (XML External Entity) vulnerability when parsing XML?",
    answer: "If an XML parser allows external DTD entity resolution, an attacker can craft XML referencing `file:///etc/passwd` or internal metadata URLs, causing the server to leak secrets or perform SSRF. Always disable DTD/external entities."
  },
  {
    id: 69,
    topic: "CSV Parsing",
    question: "Why does `line.split(',')` fail on real-world RFC 4180 CSV files?",
    answer: "CSV fields wrapped in quotes can legitimately contain commas (`\"Doe, Jane\"`), escaped quotes (`\"\"`), and embedded newlines spanning multiple lines! Always use a compliant CSV parser."
  },
  {
    id: 70,
    topic: "CSV Formula Injection",
    question: "What is CSV Formula Injection (CSV Injection), and how do you mitigate it?",
    answer: "When user-supplied data starting with `=`, `+`, `-`, `@`, tab, or CR is exported to CSV and opened in Excel/Sheets, the spreadsheet executes it as an active formula (potentially exfiltrating data). Mitigate by sanitizing or prefixing risky leading characters on export."
  },
  {
    id: 71,
    topic: "MessagePack & CBOR",
    question: "How do MessagePack and CBOR differ from Protocol Buffers?",
    answer: "MessagePack and CBOR are schemaless 'binary JSON' formats—they are self-describing (still transmitting field names) and drop-in compatible with dynamic objects. Protobuf is schema-driven, omitting field names on the wire for much higher compactness and type safety."
  },
  {
    id: 72,
    topic: "Protocol Buffers",
    question: "How does Protocol Buffers encode data so compactly without sending field names?",
    answer: "Each field in a `.proto` file gets a numeric field tag (`1`, `2`, `3`). On the wire, Protobuf writes `(tag, wire_type)` pairs plus compact variable-length integers (varints), omitting field name strings entirely."
  },
  {
    id: 73,
    topic: "Schema Evolution",
    question: "Define backward compatibility vs. forward compatibility in data schemas.",
    answer: "Backward compatibility means NEW code can read data written by OLD code. Forward compatibility means OLD code can safely read data written by NEW code (ignoring unknown new fields)."
  },
  {
    id: 74,
    topic: "Protobuf Schema Evolution",
    question: "Why must you NEVER reuse a deleted field tag number in Protocol Buffers?",
    answer: "Old messages still stored on disk, in queues, or sent by un-upgraded clients carry that tag number with the old meaning/type. Reusing it causes silent misinterpretation or deserialization corruption—always mark deleted tags `reserved`."
  },
  {
    id: 75,
    topic: "Protobuf Field Renaming",
    question: "In Protocol Buffers, is renaming a field in the `.proto` file (keeping the same tag number) a breaking wire change?",
    answer: "No for binary wire compatibility (because only the numeric tag travels on the wire), though it IS a source-code change for generated clients and breaks JSON-mapping compatibility if you serialize Protobuf as JSON."
  },
  {
    id: 76,
    topic: "Apache Parquet",
    question: "Why is Apache Parquet dramatically faster than JSON or CSV for analytical queries like `SELECT SUM(revenue) FROM events`?",
    answer: "Parquet is a columnar binary format: all values of `revenue` sit contiguously on disk, so the engine reads ONLY that single column (skipping 40 other columns) and achieves huge compression ratios via run-length and dictionary encoding."
  },
  {
    id: 77,
    topic: "Apache Avro",
    question: "How does Apache Avro differ from Protobuf in Kafka streaming pipelines?",
    answer: "Avro omits field tag numbers from each binary record completely, relying on an out-of-band Schema Registry (ID embedded in a small header) to reconcile writer schema and reader schema dynamically."
  },
  {
    id: 78,
    topic: "Compression vs Binary Format",
    question: "If HTTP already uses gzip/Brotli compression on JSON, why do microservices still use Protobuf?",
    answer: "Even after gzip shrinks JSON wire size, parsing text JSON burns far more CPU and allocates far more garbage-collected strings than decoding binary Protobuf—plus `.proto` files enforce a strict cross-language contract."
  },
  {
    id: 79,
    topic: "Canonical Serialization",
    question: "Why do cryptographic signatures over JSON payloads require special care (or signing raw bytes)?",
    answer: "Because whitespace, key order, and unicode escaping can differ between serializers (`{\"a\":1,\"b\":2}` vs `{\"b\": 2, \"a\": 1}`). Always verify webhook HMAC signatures against the exact raw request bytes before JSON parsing!"
  },
  {
    id: 80,
    topic: "JSON5",
    question: "Where is JSON5 appropriate, and where should you avoid it?",
    answer: "JSON5 (comments, trailing commas, unquoted keys) is great for human-edited developer config files like `tsconfig.json`. Avoid it on public HTTP APIs where standard RFC 8259 JSON parsers expect strict syntax."
  },

  // === TIME, DATES, TIMEZONES, DST, UTC & MONOTONIC CLOCKS (81–100) ===
  {
    id: 81,
    topic: "Unix Epoch",
    question: "What is the Unix Epoch, and what does a Unix timestamp count?",
    answer: "The Unix Epoch is `1970-01-01T00:00:00Z` (UTC). A Unix timestamp counts elapsed seconds (or milliseconds/nanoseconds) since that instant, ignoring leap seconds."
  },
  {
    id: 82,
    topic: "Y2038 Bug",
    question: "What is the Year 2038 (Y2038) bug, and why is it already affecting systems today?",
    answer: "A signed 32-bit integer Unix timestamp overflows at `2,147,483,647` seconds—January 19, 2038 at 03:14:07 UTC—wrapping to December 1901. It already breaks 30-year mortgages, long-lived certificates, and future schedules today; always use 64-bit timestamps."
  },
  {
    id: 83,
    topic: "ISO 8601 / RFC 3339",
    question: "Give two major advantages of ISO 8601 UTC strings (`2026-10-15T14:30:00Z`) over regional formats like `04/05/2026`.",
    answer: "1) Zero regional ambiguity (US MM/DD vs European DD/MM). 2) Fixed-width UTC ISO 8601 strings sort chronologically using plain lexicographical (alphabetical) string sorting!"
  },
  {
    id: 84,
    topic: "UTC Storage Rule",
    question: "When IS storing a pure UTC timestamp the right choice?",
    answer: "For every past or machine-generated instant—audit logs, order creation times, payment settlements, cache expirations, and distributed event timestamps. Convert to the user's timezone strictly at display time."
  },
  {
    id: 85,
    topic: "Future Local Events",
    question: "Why is storing ONLY a pre-converted UTC timestamp WRONG for a future meeting like '2027-06-10 09:00 AM in New York'?",
    answer: "Because governments periodically change Daylight Saving Time rules! If DST rules change before June 2027, a pre-converted UTC instant will silently shift the meeting to 8:00 AM or 10:00 AM. Store local wall time (`2027-06-10T09:00:00`) PLUS the IANA zone ID (`America/New_York`)."
  },
  {
    id: 86,
    topic: "IANA Timezone IDs",
    question: "Why should you NEVER store timezone offsets like `-05:00` or abbreviations like `CST` in a user's profile?",
    answer: "`-05:00` is a static offset that doesn't know when DST starts/ends, and abbreviations like `CST` are ambiguous (Central US, China, or Cuba). Always store canonical IANA tzdb IDs like `America/Chicago` or `Asia/Shanghai`."
  },
  {
    id: 87,
    topic: "Calendar Dates vs Instants",
    question: "Why does storing a user's birthday as `1995-08-21T00:00:00Z` cause a famous off-by-one-day bug?",
    answer: "When displayed in any negative UTC offset (like Americas UTC-5), midnight UTC becomes August 20th at 7:00 PM—showing the wrong birthday! Store floating calendar dates (birthdays, due dates) as pure SQL `DATE` (`1995-08-21`) with no time or timezone."
  },
  {
    id: 88,
    topic: "DST Spring-Forward Gap",
    question: "What happens during a Daylight Saving Time 'spring-forward' transition?",
    answer: "Local clocks jump forward 1 hour (e.g., `01:59:59` -> `03:00:00`), making the day 23 hours long and causing times like `02:30` to literally NOT exist that day. Naive local cron jobs at `02:30` get skipped!"
  },
  {
    id: 89,
    topic: "DST Fall-Back Overlap",
    question: "What happens during a Daylight Saving Time 'fall-back' transition?",
    answer: "Local clocks roll back 1 hour (e.g., `01:59:59` -> `01:00:00`), making the day 25 hours long and causing times like `01:30` to occur TWICE (two different UTC instants). Naive local cron jobs can execute twice!"
  },
  {
    id: 90,
    topic: "Falsehoods About Time",
    question: "Why is `tomorrow = now + 86400 seconds` a bug for local calendar arithmetic?",
    answer: "Because DST transition days have 23 hours (82,800s) or 25 hours (90,000s), not 86,400 seconds! Always use calendar-aware date libraries (`addDays(1)` in the target IANA zone) rather than adding raw seconds."
  },
  {
    id: 91,
    topic: "Wall Clock vs Monotonic Clock",
    question: "What is the critical difference between a Wall Clock (`CLOCK_REALTIME`) and a Monotonic Clock (`CLOCK_MONOTONIC`)?",
    answer: "A Wall Clock tracks human calendar time and can jump forward or backward when NTP syncs or an admin edits the clock. A Monotonic Clock counts steadily upward from boot and NEVER moves backward."
  },
  {
    id: 92,
    topic: "Measuring Duration",
    question: "Why must you NEVER use `Date.now()` or `time.time()` to measure request latency, timeouts, or rate-limiter windows?",
    answer: "If NTP steps the system wall clock backward by 300ms mid-request, `Date.now() - start` becomes negative or vastly skewed, breaking SLA histograms, retry backoffs, and cache TTLs. Always use `performance.now()` / `time.monotonic()`."
  },
  {
    id: 93,
    topic: "Monotonic Clock Limits",
    question: "Can you serialize a Monotonic Clock value and send it to another server or store it in a database?",
    answer: "No! A monotonic clock's zero point is arbitrary per machine boot (e.g., seconds since that server started). Use it ONLY to measure elapsed intervals within the same running process."
  },
  {
    id: 94,
    topic: "NTP Clock Skew",
    question: "In a distributed system with multiple servers, can you trust Server A's `Date.now()` to be strictly synchronized with Server B's?",
    answer: "No. Even with NTP, server clocks drift by tens of milliseconds. Never rely on wall-clock timestamps alone to establish strict causal ordering across distributed nodes—use sequence numbers, vector/Lamport clocks, or database transactions."
  },
  {
    id: 95,
    topic: "Leap Seconds & Smearing",
    question: "What is a leap second, and how do major cloud providers handle them?",
    answer: "Earth's rotation occasionally slows slightly, so UTC adds an extra `23:59:60` second. Because sudden clock repeats crash software, cloud providers (Google, AWS, Cloudflare) use 'leap smearing'—spreading the 1-second adjustment imperceptibly over 24 hours."
  },
  {
    id: 96,
    topic: "Non-Whole-Hour Offsets",
    question: "Are all timezone offsets whole hours from UTC?",
    answer: "No! India (`Asia/Kolkata`) is `UTC+05:30`, Newfoundland is `UTC-03:30`, Nepal (`Asia/Kathmandu`) is `UTC+05:45`, and Chatham Islands is `UTC+12:45`. Never store timezone offsets as integer hours."
  },
  {
    id: 97,
    topic: "Cron Scheduling",
    question: "What timezone should backend cron jobs and batch schedulers run in by default?",
    answer: "UTC—because UTC never observes Daylight Saving Time, so every day has exactly 24 hours with zero skipped or double-fired runs."
  },
  {
    id: 98,
    topic: "Database Timestamp Types",
    question: "In PostgreSQL, what is the difference between `TIMESTAMP` and `TIMESTAMPTZ`?",
    answer: "`TIMESTAMPTZ` (timestamp with time zone) converts incoming timestamps to UTC and stores an unambiguous UTC instant (recommended for machine instants). `TIMESTAMP` strips timezone info completely (use only when paired with a separate IANA timezone column for future local wall times)."
  },
  {
    id: 99,
    topic: "Time Formatting",
    question: "Why should backend APIs return ISO 8601 UTC strings instead of pre-formatted strings like `'2 hours ago'` or `'Oct 15, 2:30 PM'`?",
    answer: "Because only the client knows the user's locale, language, 12h/24h preference, and current timezone—and ISO 8601 UTC responses are cleanly cacheable across all global users."
  },
  {
    id: 100,
    topic: "Testing Time-Dependent Code",
    question: "How do you write fast, reliable unit tests for expiration logic, DST transitions, and leap years?",
    answer: "Inject a clock dependency (or pass `nowUtc` / `nowMonoMs` explicitly as a parameter) instead of hardcoding `Date.now()` inside domain logic, then pass deterministic boundary timestamps (`Feb 29`, DST transition minutes, `expiry - 1ms`, `expiry`)."
  }
];

module.exports = programmingModelsBasic;
