/**
 * 02 — Computer Science Fundamentals: Interview Prep (Advanced, Q101–Q200)
 * Topics: Stack, Heap, Pointers & GC (101–120), Abstraction & Recursion (121–140),
 *         State Machines, Grammars & Regex (141–160), Computability & P vs NP (161–180),
 *         Information Theory, Hashing, Compression & Error Correction (181–200)
 */

const csFundamentalsAdvanced = [
  // === STACK, HEAP, POINTERS, REFERENCES & GARBAGE COLLECTION (101–120) ===
  {
    id: 101,
    topic: "Stack & Heap Memory",
    question: "How does Call Stack memory allocation differ from Heap memory allocation under the hood?",
    answer: "Stack allocation is strictly LIFO: calling a function simply moves a single CPU stack pointer register (`RSP`) to carve out a stack frame, and returning moves it right back (1 instruction, zero fragmentation, hot in L1 cache). Heap allocation searches dynamic free lists or memory arenas for a fitting block, allows objects to outlive function calls, and requires explicit freeing or Garbage Collection."
  },
  {
    id: 102,
    topic: "Stack & Heap Memory",
    question: "What lives inside a single Call Stack Frame?",
    answer: "A stack frame typically holds the return address (where CPU execution resumes when the function exits), saved register state / previous frame pointer, function parameters, and fixed-size local variables (or pointers/references to heap-allocated objects)."
  },
  {
    id: 103,
    topic: "Pointers & References",
    question: "What is a Dangling Pointer and a Use-After-Free (UAF) vulnerability?",
    answer: "A dangling pointer still holds the RAM address of memory that has already been freed (or a stack frame that has returned). Reading or writing through it is a Use-After-Free bug—one of the most exploited CVEs in C/C++ browsers and kernels because an attacker can reallocate that memory with crafted data to hijack control flow."
  },
  {
    id: 104,
    topic: "Pointers & References",
    question: "Is JavaScript (or Python/Java) pass-by-value or pass-by-reference when passing an object to a function?",
    answer: "Technically 'pass-by-value of the object reference' (also called call-by-sharing). The function receives a COPY of the reference pointing to the same heap object: mutating `obj.count++` modifies the shared heap object visible to the caller, while reassigning `obj = {}` only rebinds the local parameter."
  },
  {
    id: 105,
    topic: "Memory Management",
    question: "How does Rust achieve memory safety WITHOUT a Garbage Collector?",
    answer: "Rust enforces Ownership and Borrowing rules at compile time: every heap value has exactly one owner, and when the owner leaves scope the compiler automatically inserts deterministic cleanup (`drop`). You can have either multiple immutable borrows (`&T`) OR one mutable borrow (`&mut T`), eliminating data races and use-after-free bugs with zero GC runtime pauses."
  },
  {
    id: 106,
    topic: "Memory Management",
    question: "What is RAII (Resource Acquisition Is Initialization) in C++ and Rust?",
    answer: "RAII ties the lifetime of a resource (heap memory, file descriptor, mutex lock, DB connection) to the lifetime of a stack-allocated owner object. When that stack object leaves scope—even via an early return or thrown exception—its destructor deterministically releases the resource."
  },
  {
    id: 107,
    topic: "Garbage Collection",
    question: "How does Reference Counting GC work, and what is its famous blind spot?",
    answer: "Every heap object stores a count of active references pointing to it. Increment on copy, decrement on drop, and free immediately when count hits 0. Its blind spot is cyclic references (`A -> B -> A`): even after no stack variable can reach A or B, both retain refCount = 1 and leak forever unless paired with a cycle collector (like CPython's) or weak references."
  },
  {
    id: 108,
    topic: "Garbage Collection",
    question: "How does Mark-and-Sweep Garbage Collection work, and why does it cleanly collect reference cycles?",
    answer: "Phase 1 (Mark): Starting from GC Roots (active call stack frames, globals, CPU registers), trace all reachable references and mark live objects. Phase 2 (Sweep): Free every unmarked object on the heap. Isolated cycles are unreachable from any GC root, so they remain unmarked and are cleanly swept."
  },
  {
    id: 109,
    topic: "Garbage Collection",
    question: "What is the Weak Generational Hypothesis, and how does Generational GC exploit it?",
    answer: "Empirical telemetry shows that 'most objects die young' (short-lived HTTP request DTOs, loop temporaries, strings). Generational GCs (V8, JVM, .NET) allocate new objects in a small Young Generation (Nursery) swept very frequently and cheaply via copying, while long-lived survivors are promoted to an Old Generation scanned much less often."
  },
  {
    id: 110,
    topic: "Garbage Collection",
    question: "What is a 'Stop-the-World' (STW) GC pause, and how do modern GCs minimize it?",
    answer: "An STW pause freezes application threads so the collector can trace/move heap objects safely without mutators changing pointers mid-scan. Modern collectors (V8 Orinoco, JVM ZGC/Shenandoah, Go's tri-color concurrent GC) use incremental marking, concurrent sweeping, and write barriers to shrink pauses from hundreds of milliseconds down to sub-millisecond ranges."
  },
  {
    id: 111,
    topic: "Garbage Collection",
    question: "How do memory leaks still occur in garbage-collected languages like JavaScript, Java, or Go?",
    answer: "GC only frees UNREACHABLE memory. Leaks happen whenever code accidentally retains reachable references to unneeded data—such as unbounded global caches/Maps, unremoved DOM event listeners, forgotten `setInterval` timers, unclosed goroutines, or closures capturing huge parent scopes."
  },
  {
    id: 112,
    topic: "Garbage Collection",
    question: "What is a `WeakMap` / `WeakRef` and when should you use one?",
    answer: "A weak reference points to an object WITHOUT preventing the Garbage Collector from reclaiming it once no strong references remain. `WeakMap` is ideal for attaching private metadata or caches to DOM nodes or request objects so metadata disappears automatically when the object is garbage-collected."
  },
  {
    id: 113,
    topic: "Heap Memory",
    question: "What is Heap Fragmentation and how do Mark-Compact collectors fix it?",
    answer: "Over time, allocating and freeing differently sized heap objects leaves Swiss-cheese gaps of free memory—so a large allocation can fail even if total free bytes are sufficient. Mark-Compact collectors slide all live objects together into a contiguous region and update pointers, restoring fast bump-pointer allocation."
  },
  {
    id: 114,
    topic: "Stack & Heap Memory",
    question: "What is Escape Analysis in compilers like Go and the JVM?",
    answer: "Escape analysis statically checks whether a newly allocated object's reference 'escapes' the function where it was created (e.g., returned to caller or stored in a global). If it never escapes, the compiler safely allocates it on the ultra-fast Call Stack instead of the Heap, dramatically cutting GC pressure."
  },
  {
    id: 115,
    topic: "Memory Performance",
    question: "Why does iterating over a contiguous array beat traversing a heap-scattered Linked List by 10x–50x in real hardware?",
    answer: "CPUs fetch memory in 64-byte cache lines and run hardware prefetchers. Contiguous arrays exploit spatial locality so nearly every read hits L1/L2 cache (~1–4 ns). Linked List nodes scattered across the heap trigger pointer-chasing cache misses that stall the CPU waiting on main DRAM (~80–100 ns)."
  },
  {
    id: 116,
    topic: "Memory Safety",
    question: "What is a Double-Free vulnerability in manual memory management?",
    answer: "Calling `free(ptr)` twice on the same heap address corrupts the allocator's internal free-list metadata, allowing attackers to cause the allocator to hand out overlapping memory chunks and overwrite sensitive objects or function pointers."
  },
  {
    id: 117,
    topic: "Memory Safety",
    question: "What is a Stack Buffer Overflow and how do modern OSes defend against it?",
    answer: "Writing more bytes into a fixed-size stack array than it holds overwrites adjacent stack variables and the function's saved Return Address, letting attackers hijack execution. Defenses include Stack Canaries (secret guard values checked before return), NX/DEP (non-executable stack), ASLR (randomized addresses), and memory-safe languages."
  },
  {
    id: 118,
    topic: "Garbage Collection",
    question: "What is the Tri-Color Marking abstraction used in concurrent Garbage Collectors (like Go's GC)?",
    answer: "Objects are logically colored White (unvisited/candidate garbage), Grey (reached, but children not yet scanned), and Black (reached and all children scanned). GC starts roots as Grey and processes Grey -> Black until no Grey objects remain; remaining White objects are swept. A write barrier prevents mutators from hiding a White object behind a Black object mid-scan."
  },
  {
    id: 119,
    topic: "Memory Management",
    question: "What is Arena (Region / Bump) Allocation and why do compilers, game engines, and web servers love it?",
    answer: "An arena reserves one large chunk of memory upfront and hands out sub-allocations by simply incrementing a pointer (instant O(1)). When a whole phase finishes (like an HTTP request or a game frame), the ENTIRE arena is reset in one single O(1) operation—zero per-object `free()` calls and zero fragmentation!"
  },
  {
    id: 120,
    topic: "Stack & Heap Memory",
    question: "What is Copy-on-Write (CoW) in OS memory and data structures?",
    answer: "Copy-on-Write lets two processes or variables share the exact same read-only physical memory pages initially (making `fork()` or cloning huge Swift/immutable arrays instant). Only if one side writes to a page does the system copy just that modified page."
  },

  // === ABSTRACTION, MODULARITY, RECURSION & CALL STACKS (121–140) ===
  {
    id: 121,
    topic: "Abstraction & Modularity",
    question: "Explain 'High Cohesion' and 'Low Coupling' in plain English.",
    answer: "High Cohesion means everything inside a module works closely together toward one focused purpose. Low Coupling means modules depend on each other only through small, clean interfaces so changing internals of Module A doesn't break Modules B, C, and D."
  },
  {
    id: 122,
    topic: "Abstraction & Modularity",
    question: "What is Joel Spolsky's 'Law of Leaky Abstractions' and can you give a real example?",
    answer: "All non-trivial abstractions leak to some degree: TCP abstracts unreliable IP packets into a clean stream, yet packet loss leaks through as sudden latency spikes; ORMs abstract SQL, yet N+1 queries or missing indexes leak through as database outages. Good engineers understand one layer below their tools."
  },
  {
    id: 123,
    topic: "Recursion",
    question: "What are the two mandatory components of every terminating recursive function?",
    answer: "1) Base case(s) that return directly without further recursive calls, and 2) A recursive step that invokes the function on a strictly smaller/simpler subproblem guaranteed to reach a base case."
  },
  {
    id: 124,
    topic: "Recursion",
    question: "What causes a Stack Overflow error during recursion?",
    answer: "Either a missing/unreachable base case (infinite recursion) or valid recursion on an unexpectedly deep input (e.g., a 50,000-node linked list or maliciously nested JSON) that pushes more frames than the thread's fixed Call Stack budget (~1–8 MB) allows."
  },
  {
    id: 125,
    topic: "Recursion",
    question: "Why does naive recursive Fibonacci (`fib(n-1) + fib(n-2)`) take exponential O(2^n) time while using only O(n) stack space?",
    answer: "Its recursion tree branches twice per call, recomputing identical subproblems exponentially many times (~1.618^n calls). However, the CPU only executes ONE branch at a time depth-first, so at any instant the Call Stack holds at most `n` active frames—O(n) space!"
  },
  {
    id: 126,
    topic: "Recursion & Memoization",
    question: "How do Memoization (top-down) and Tabulation (bottom-up) optimize overlapping recursion?",
    answer: "Memoization caches each recursive call's result in a map/array so duplicate subproblems return in O(1), collapsing `fib(n)` from O(2^n) to O(n). Tabulation rewrites the recurrence as an iterative bottom-up loop, avoiding recursion overhead and stack overflow risk altogether."
  },
  {
    id: 127,
    topic: "Tail-Call Optimization",
    question: "What is Tail-Call Optimization (TCO) and which runtimes actually guarantee it?",
    answer: "When a function's very last action is returning the direct result of a recursive call (no pending math afterward), TCO reuses the current stack frame in O(1) stack space instead of pushing a new frame. Functional languages (Scheme, Haskell, Erlang/Elixir, Safari JavaScriptCore) guarantee it, whereas Python, Java, Go, and V8 (Node/Chrome) deliberately do NOT perform TCO."
  },
  {
    id: 128,
    topic: "Recursion to Iteration",
    question: "How can you systematically convert ANY recursive function into an iterative function?",
    answer: "Simulate the CPU's Call Stack explicitly using a heap-allocated `stack = []` array (storing parameters and continuation state) inside a `while (stack.length > 0)` loop. Because the Heap can hold gigabytes, this eliminates Stack Overflow crashes on arbitrarily deep trees or graphs."
  },
  {
    id: 129,
    topic: "Recursion",
    question: "When is recursion genuinely cleaner than iteration?",
    answer: "When traversing naturally self-similar, bounded-depth hierarchical structures: Abstract Syntax Trees, file directory trees, JSON/XML documents, Divide-and-Conquer algorithms (Merge Sort, Quick Sort), and backtracking search (Sudoku, permutations)."
  },
  {
    id: 130,
    topic: "Abstraction",
    question: "What is the 'Wrong Abstraction' anti-pattern (Sandi Metz) and why is duplication sometimes cheaper?",
    answer: "Forcing two superficially similar behaviors into one shared helper full of boolean flags (`if (isAdmin && !isLegacy && mode === 2)`) creates tangled, fragile coupling. Duplicating code is far cheaper than maintaining the wrong abstraction—wait until true shared concepts stabilize before abstracting."
  },
  {
    id: 131,
    topic: "Recursion",
    question: "What is Mutual Recursion?",
    answer: "Mutual recursion occurs when two or more functions call each other cyclically—for example, `isEven(n)` calling `isOdd(n - 1)`, or recursive-descent parsers where `parseExpr()` calls `parseTerm()` which calls `parseFactor()` which can call `parseExpr()` inside parentheses."
  },
  {
    id: 132,
    topic: "Recursion",
    question: "What is a Trampoline pattern in languages without Tail-Call Optimization?",
    answer: "Instead of directly recursing and growing the call stack, a function returns a zero-argument thunk (`() => nextStep(...)`). A tiny `while (typeof res === 'function') res = res();` loop ('trampoline') repeatedly invokes the thunks in O(1) stack depth."
  },
  {
    id: 133,
    topic: "Modularity",
    question: "What is Dependency Injection (Inversion of Control) and how does it improve modularity and testability?",
    answer: "Instead of hardcoding a concrete dependency inside a class (like `new RealStripeClient()`), you pass the dependency (matching a clean interface) in as a parameter. This decouples business logic from infrastructure and makes unit testing with lightweight mocks effortless."
  },
  {
    id: 134,
    topic: "Modularity",
    question: "Why should business logic be separated from UI presentation layers?",
    answer: "Pure domain logic (pricing rules, state transitions, validation, permissions) kept outside UI components can be tested directly from the terminal in milliseconds, reused across web/CLI/workers, and reasoned about without DOM/rendering side effects."
  },
  {
    id: 135,
    topic: "Call Stacks",
    question: "What is a Stack Trace (Backtrace) and how do engineers read it to debug failures?",
    answer: "A stack trace is a snapshot of every active frame currently on the Call Stack at the moment an exception occurred—showing the exact function call chain from the entry point up to the failing line of code."
  },
  {
    id: 136,
    topic: "Recursion",
    question: "What is Divide-and-Conquer recursion and how does the Master Theorem help analyze it?",
    answer: "Divide-and-Conquer splits a problem of size `n` into `a` subproblems of size `n/b`, solves them recursively, and merges results in `f(n)` work (e.g., Merge Sort: `T(n) = 2T(n/2) + O(n) -> O(n log n)`). The Master Theorem gives a direct formula for the resulting Big-O complexity."
  },
  {
    id: 137,
    topic: "Recursion",
    question: "What is Backtracking recursion?",
    answer: "Backtracking builds a candidate solution incrementally and abandons ('prunes') a branch as soon as it violates a constraint, undoing its last choice ('backtracking') to explore alternatives—used in N-Queens, Sudoku solvers, regex engines, and SAT solvers."
  },
  {
    id: 138,
    topic: "Abstraction",
    question: "What is Information Hiding / Encapsulation?",
    answer: "Exposing only a minimal public contract (what a module guarantees) while hiding private internal representation (how it achieves it). This lets you swap an internal array for a B-tree or hash index later without breaking any caller."
  },
  {
    id: 139,
    topic: "Modularity",
    question: "What is Idempotency and why is it a core contract in modular APIs and background jobs?",
    answer: "An operation is idempotent if executing it once or multiple times with the same input produces the exact same system state (e.g., `PUT /users/123` or charging a card with an idempotency key). Because networks retry on timeouts, idempotent contracts prevent duplicate charges and corrupted state."
  },
  {
    id: 140,
    topic: "Call Stacks",
    question: "Why do async/await calls in JavaScript NOT overflow the Call Stack when scheduling recursive timers or promises across event-loop ticks?",
    answer: "When a function hits `await` or `setTimeout`, its synchronous call stack unwinds completely back to the event loop; the continuation runs later as a fresh top-level microtask/macrotask with an empty Call Stack (though unbounded unresolved Promise chains can still leak Heap memory!)."
  },

  // === STATE MACHINES, FORMAL GRAMMARS & REGULAR EXPRESSIONS (141–160) ===
  {
    id: 141,
    topic: "Finite State Machines",
    question: "What are the five mathematical components of a Deterministic Finite Automaton (DFA)?",
    answer: "A DFA is a 5-tuple `(Q, Σ, δ, q0, F)`: a finite set of States `Q`, a finite input Alphabet `Σ`, a deterministic Transition function `δ(state, symbol) -> nextState`, a single Start state `q0`, and a set of Accepting/Final states `F`."
  },
  {
    id: 142,
    topic: "Finite State Machines",
    question: "Why are explicit State Machines superior to juggling 4 boolean flags (`isLoading`, `isError`, `isSuccess`, `isCancelled`)?",
    answer: "Four booleans create `2^4 = 16` combinations, most of which are impossible contradictory bugs (like `isLoading && isError && isSuccess`). A single explicit `status` enum state machine makes impossible states unrepresentable and strictly guards which transitions are legal."
  },
  {
    id: 143,
    topic: "DFA vs NFA",
    question: "How does an NFA (Non-Deterministic Finite Automaton) differ from a DFA, and do they recognize different languages?",
    answer: "An NFA can transition to multiple states on one input symbol or jump via empty `ε` (epsilon) transitions without consuming input. Surprisingly, NFAs and DFAs recognize the EXACT same class of Regular Languages—every NFA can be converted into an equivalent DFA via Powerset Construction (though worst-case states can blow up to `2^N`)."
  },
  {
    id: 144,
    topic: "Regular Expressions & ReDoS",
    question: "What is Catastrophic Backtracking (ReDoS — Regular Expression Denial of Service)?",
    answer: "In backtracking NFA regex engines (JavaScript, Python `re`, Java, PCRE), ambiguous nested quantifiers like `(a+)+$` or `(\\w+\\s?)+$` force the engine to explore `O(2^n)` matching paths when an input string fails near the end—pinning CPUs at 100% and freezing servers with a 30-byte request."
  },
  {
    id: 145,
    topic: "Regular Expressions & ReDoS",
    question: "How do Go (`regexp`), Rust (`regex`), and Google RE2 completely prevent ReDoS?",
    answer: "They use Thompson's NFA simulation / lazy DFA construction—tracking the SET of all currently active NFA states in parallel step-by-step instead of backtracking. This guarantees strict `O(n)` linear matching time regardless of input (at the trade-off of omitting backreferences like `\\1`)."
  },
  {
    id: 146,
    topic: "Regular Expressions",
    question: "Why can a pure Regular Expression NEVER reliably parse arbitrary HTML, XML, or balanced parentheses?",
    answer: "Regular expressions correspond to Finite Automata, which only have a finite fixed number of states and NO stack memory. Matching arbitrarily deep nested tags (`<div><div>...</div></div>`) requires counting unbounded nesting depth, which belongs to Context-Free Languages (proven by the Pumping Lemma)."
  },
  {
    id: 147,
    topic: "Formal Grammars",
    question: "What is a Context-Free Grammar (CFG) and Backus-Naur Form (BNF)?",
    answer: "A Context-Free Grammar defines language syntax using recursive production rules where a single non-terminal expands independently of surrounding context (e.g. `<expr> ::= <term> | <expr> '+' <term>`). BNF (and EBNF) is the standard notation used in RFCs and compiler specs to write CFGs for JSON, SQL, and programming languages."
  },
  {
    id: 148,
    topic: "Formal Languages",
    question: "What are the four levels of the Chomsky Hierarchy (from weakest to most powerful)?",
    answer: "Type 3: Regular Languages (Finite Automata / pure Regex) < Type 2: Context-Free Languages (Pushdown Automata / JSON, HTML, most PL syntax) < Type 1: Context-Sensitive Languages (Linear-Bounded Automata) < Type 0: Recursively Enumerable Languages (Turing Machines)."
  },
  {
    id: 149,
    topic: "Regular Expressions",
    question: "What is the difference between Greedy (`.*`) and Lazy/Non-Greedy (`.*?`) quantifiers?",
    answer: "Greedy quantifiers consume as MANY characters as possible first and only backtrack if the rest of the pattern fails (`<b>a</b><b>b</b>` matched by `<b>.*</b>` grabs the entire string!). Lazy quantifiers (`.*?`) consume as FEW characters as possible first, stopping at the first `</b>`."
  },
  {
    id: 150,
    topic: "Regular Expressions",
    question: "Why do backreferences (`(\\w+)\\s+\\1`) make modern PCRE/JS 'regexes' technically MORE powerful than formal Regular Languages?",
    answer: "Matching an arbitrary repeated word requires remembering unbounded previous characters, which no finite automaton can do! Adding backreferences pushes matching complexity from `O(n)` into NP-Complete territory, which is why linear-time RE2/Rust engines disallow them."
  },
  {
    id: 151,
    topic: "Parsing & Grammars",
    question: "What is an Ambiguous Grammar in compiler design?",
    answer: "A grammar is ambiguous if a single valid input string can produce TWO different parse trees with different meanings (e.g., `2 + 3 * 4` without precedence rules, or the classic 'dangling else' in `if (a) if (b) x(); else y();`). Compilers resolve ambiguity via strict precedence/associativity rules."
  },
  {
    id: 152,
    topic: "Parsing & Grammars",
    question: "What is a Recursive-Descent Parser (LL) vs a Bottom-Up Shift-Reduce Parser (LR/LALR)?",
    answer: "Recursive-descent (top-down LL) writes one readable function per grammar rule and predicts which rule to expand using lookahead tokens—popular in hand-written compilers (GCC, Clang, Go, TypeScript) for superb error messages. Bottom-up LR parsers (Yacc/Bison) shift tokens onto a stack and reduce handles, handling a slightly wider set of grammars including left recursion."
  },
  {
    id: 153,
    topic: "Parsing & Grammars",
    question: "Why does Left Recursion (`E -> E + T`) cause infinite recursion in a naive top-down Recursive-Descent Parser?",
    answer: "Because calling `parseE()` immediately calls `parseE()` again before consuming any token, overflowing the call stack! Top-down parsers rewrite left recursion into iteration (`parseT()` followed by a `while (next === '+') parseT()` loop)."
  },
  {
    id: 154,
    topic: "State Machines",
    question: "What is the difference between a Mealy Machine and a Moore Machine?",
    answer: "In a Moore machine, outputs depend ONLY on the current state. In a Mealy machine, outputs depend on BOTH the current state and the incoming transition input—often needing fewer states and reacting immediately on the transition."
  },
  {
    id: 155,
    topic: "State Machines",
    question: "Name three real-world protocols or systems formally specified as Finite State Machines.",
    answer: "1) The TCP connection lifecycle (RFC 9293: `CLOSED -> LISTEN -> SYN_RCVD -> ESTABLISHED -> TIME_WAIT`), 2) Payment / Order fulfillment workflows (Stripe PaymentIntent states), and 3) Lexers & Hardware CPU cache coherence protocols (MESI)."
  },
  {
    id: 156,
    topic: "Regular Expressions",
    question: "How do you safely protect a Node.js or Python backend against ReDoS vulnerabilities?",
    answer: "Audit regexes for nested quantifiers or overlapping alternations, bound input string length before running regexes, avoid running user-supplied regexes directly, run static checkers (`recheck`/`eslint-plugin-security`), or swap in Google's `re2` native binding."
  },
  {
    id: 157,
    topic: "Regular Expressions",
    question: "What are Atomic Groups `(?>...)` and Possessive Quantifiers (`a++`) in regex engines?",
    answer: "They tell a backtracking NFA engine to discard saved backtracking points once matched—preventing catastrophic backtracking by refusing to give back matched characters if a later token fails."
  },
  {
    id: 158,
    topic: "State Machines",
    question: "What are Statecharts (e.g., XState) and how do they improve upon flat Finite State Machines?",
    answer: "Flat FSMs suffer from 'state explosion' when orthogonal features multiply states. Statecharts add hierarchical (nested) states, parallel (orthogonal) regions, guarded transitions, and extended context data—keeping complex UI and workflow orchestration manageable."
  },
  {
    id: 159,
    topic: "Formal Languages",
    question: "What is a Pushdown Automaton (PDA)?",
    answer: "A Pushdown Automaton is a Finite State Machine augmented with an unbounded LIFO Stack. That single stack gives it exactly the power needed to parse Context-Free Grammars like balanced parentheses, JSON, and programming language blocks."
  },
  {
    id: 160,
    topic: "Regular Expressions",
    question: "Why should you pre-compile regular expressions outside hot loops?",
    answer: "Compiling a regex string into an internal NFA/DFA bytecode representation costs significant CPU time. Compiling once at module startup (e.g., Python `re.compile()`, Go `regexp.MustCompile()`, JS module-level `/pattern/`) amortizes compilation to zero across millions of calls."
  },

  // === COMPUTABILITY, TURING MACHINES, HALTING & P VS NP (161–180) ===
  {
    id: 161,
    topic: "Computability",
    question: "What is a Turing Machine, and why does a 1936 paper-tape thought experiment still matter today?",
    answer: "A Turing Machine is an abstract computer with an infinite tape of cells, a read/write head, and a finite state transition table. It mathematically defines the exact boundary of what ANY physical digital computer can compute—independent of speed, RAM, or programming language."
  },
  {
    id: 162,
    topic: "Computability",
    question: "What does 'Turing Complete' mean, and what is the Church-Turing Thesis?",
    answer: "A system is Turing-complete if it can simulate any Turing Machine (requiring conditional branching and unbounded read/write state/loops). The Church-Turing Thesis states that every reasonable model of computation (Turing Machines, Lambda Calculus, real CPUs, JS, Python, Rust) computes the exact same class of computable functions."
  },
  {
    id: 163,
    topic: "Computability",
    question: "Why is it sometimes an intentional security advantage for a language NOT to be Turing-complete?",
    answer: "Non-Turing-complete languages (JSON, HTML, CSS selectors, pure Regex, restricted Linux eBPF filters, SQL without recursion) are guaranteed to terminate in bounded time—preventing untrusted configs or packet filters from hanging kernels or parsers in infinite loops."
  },
  {
    id: 164,
    topic: "The Halting Problem",
    question: "What is the Halting Problem and how is its impossibility proven?",
    answer: "The Halting Problem asks whether a single general algorithm `halts(P, I)` can decide for EVERY program `P` and input `I` if `P(I)` eventually finishes or loops forever. Proof by contradiction: construct `paradox(P)` that loops forever if `halts(P, P)` is true, and halts if false. Running `paradox(paradox)` forces `halts` to be wrong either way—proving no such universal program can exist."
  },
  {
    id: 165,
    topic: "Computability",
    question: "What is Rice's Theorem and what does it mean for static analyzers, linters, and antivirus tools?",
    answer: "Rice's Theorem generalizes the Halting Problem: EVERY non-trivial semantic question about a program's runtime behavior (e.g., 'Can this code ever throw NullPointerException?', 'Is this binary malware?', 'Does this API leak PII?') is undecidable in general. Therefore, static tools must always accept some false positives or false negatives."
  },
  {
    id: 166,
    topic: "Decidability",
    question: "What is the difference between a Decidable problem and a Semi-Decidable (Recursively Enumerable) problem?",
    answer: "A Decidable problem has an algorithm that ALWAYS halts with a YES or NO answer (e.g., 'Is this number prime?'). A Semi-Decidable problem has an algorithm that always halts with YES when true, but might run forever when false (like simulating a program to see if it halts)."
  },
  {
    id: 167,
    topic: "Complexity Theory",
    question: "Define complexity classes P and NP accurately (and debunk the common 'NP = Not Polynomial' myth!).",
    answer: "P is the set of decision problems SOLVABLE in polynomial time `O(n^k)` by a deterministic computer. NP stands for 'Nondeterministic Polynomial' (NOT 'Not Polynomial'!): the set of decision problems where a candidate solution can be VERIFIED in polynomial time. Every problem in P is automatically in NP."
  },
  {
    id: 168,
    topic: "Complexity Theory",
    question: "What is the difference between NP-Complete and NP-Hard?",
    answer: "A problem is NP-Hard if every problem in NP can be reduced to it in polynomial time (it is AT LEAST as hard as the hardest problems in NP—it doesn't even need to be in NP, e.g., Optimization TSP or the Halting Problem). A problem is NP-Complete if it is BOTH in NP AND NP-Hard."
  },
  {
    id: 169,
    topic: "P vs NP",
    question: "Why is `P vs NP` considered the biggest open question in computer science, and what would happen if `P = NP`?",
    answer: "If `P = NP`, finding a fast polynomial algorithm for ANY single NP-Complete problem (like SAT or Sudoku) would mean every problem whose answer is fast to check is also fast to solve—revolutionizing logistics, protein folding, and chip design, while instantly breaking public-key cryptography (RSA, ECC) that underpins HTTPS and banking."
  },
  {
    id: 170,
    topic: "NP-Complete Problems",
    question: "Name five famous NP-Complete problems that show up in real engineering work.",
    answer: "1) Boolean Satisfiability (SAT — package managers like npm/pip/uv dependency resolution!), 2) Traveling Salesperson Decision Problem (delivery routing), 3) 0/1 Knapsack / Bin Packing (cloud VM/container scheduling), 4) Graph Coloring (compiler CPU register allocation), and 5) Clique / Vertex Cover."
  },
  {
    id: 171,
    topic: "NP-Complete Problems",
    question: "What is a Polynomial-Time Reduction (`A <=_p B`), and how do computer scientists prove a new problem is NP-Complete?",
    answer: "A reduction transforms any instance of a known NP-Complete problem `A` into an instance of `B` in polynomial time so their YES/NO answers match. If `B` is also in NP (fast to verify) and known NP-Complete `A` reduces to `B`, then `B` must be at least as hard as all of NP—so `B` is NP-Complete!"
  },
  {
    id: 172,
    topic: "Practical Algorithms",
    question: "When you discover a feature requirement at work is NP-Complete (e.g., optimal shift scheduling), what should you do?",
    answer: "Do NOT ship an `O(n!)` brute-force loop! Instead: (1) Use fast polynomial heuristics or approximation algorithms (greedy, 2-opt, simulated annealing), (2) Delegate to an industrial SAT/MIP solver (Google OR-Tools, Z3), (3) Check if input bounds stay tiny (DP/branch-and-bound), or (4) Negotiate slightly relaxed business constraints."
  },
  {
    id: 173,
    topic: "Practical Algorithms",
    question: "What is an Approximation Algorithm, and what is an approximation ratio?",
    answer: "An approximation algorithm runs in fast polynomial time on an NP-Hard optimization problem and comes with a mathematical guarantee on how close it gets to the true optimum (e.g., Christofides' algorithm guarantees a Metric TSP route at most 1.5x the absolute optimal length)."
  },
  {
    id: 174,
    topic: "Complexity Theory",
    question: "What is Pseudo-Polynomial Time (e.g., 0/1 Knapsack in `O(n * W)`)?",
    answer: "An algorithm whose runtime is polynomial in the NUMERIC VALUE of an input (`W`), which is actually EXPONENTIAL in the number of bits (`log2 W`) required to write `W` down. Thus 0/1 Knapsack is fast when `W = 1000`, yet blows up when `W = 10^12`."
  },
  {
    id: 175,
    topic: "Computability",
    question: "Wait—can a real physical computer with 64 GB of RAM truly be a Turing Machine?",
    answer: "Strictly mathematically, a computer with finite RAM is a gigantic Finite State Machine with `2^(512 billion)` states! However, because that state space dwarfs the number of atoms in the universe, modeling computers as Turing Machines is the right abstraction for analyzing algorithms and computability."
  },
  {
    id: 176,
    topic: "Complexity Theory",
    question: "Where does Integer Factorization (the math behind RSA encryption) sit in the P vs NP landscape?",
    answer: "Factoring is in NP (multiplying candidate factors takes milliseconds to verify), is NOT known to be in P on classical computers, and is widely believed NOT to be NP-Complete ('NP-Intermediate'). Interestingly, Shor's algorithm solves factoring in polynomial time on a large fault-tolerant Quantum Computer (class BQP)."
  },
  {
    id: 177,
    topic: "Complexity Theory",
    question: "What was the Cook-Levin Theorem (1971)?",
    answer: "Stephen Cook and Leonid Levin proved that Boolean Satisfiability (SAT) is the very first NP-Complete problem—showing that any computation of a nondeterministic polynomial Turing machine can be encoded as a giant Boolean formula."
  },
  {
    id: 178,
    topic: "Practical Algorithms",
    question: "Why is package dependency resolution (`npm`, `cargo`, `uv`, `apt`) secretly an NP-Complete problem?",
    answer: "Version constraints ('Pkg A requires B >= 2.0 and conflicts with C < 1.5') map directly to 3-SAT Boolean clauses! Modern package managers use fast CDCL SAT solvers (like PubGrub) with conflict-driven learning to solve typical repos in milliseconds while preventing exponential hangs."
  },
  {
    id: 179,
    topic: "Complexity Theory",
    question: "What is Space Complexity class PSPACE compared to P and NP?",
    answer: "PSPACE is the set of problems solvable using a polynomial amount of MEMORY (even if taking exponential time). Because memory can be reused while time cannot, `P ⊆ NP ⊆ PSPACE`. Optimal strategy in generalized board games like Chess/Go often lives in PSPACE-Complete or EXPTIME."
  },
  {
    id: 180,
    topic: "Computability",
    question: "What is the Busy Beaver function, and why does it grow faster than any computable function?",
    answer: "The Busy Beaver function `BB(n)` asks for the maximum number of steps a halting `n`-state Turing machine can run before stopping. If `BB(n)` were computable, you could solve the Halting Problem simply by running any `n`-state machine for `BB(n)` steps and seeing if it stopped!"
  },

  // === INFORMATION THEORY, HASHING, COMPRESSION & ERROR CORRECTION (181–200) ===
  {
    id: 181,
    topic: "Information Theory",
    question: "What is Shannon Entropy in plain English, and how is it calculated?",
    answer: "Shannon Entropy `H = -Σ p(x) * log2(p(x))` measures the average minimum number of bits needed to encode one symbol from a source—equivalently, the average 'surprise' or unpredictability of the data. Predictable text has low entropy; uniform random bytes have maximum entropy (8 bits/byte)."
  },
  {
    id: 182,
    topic: "Information Theory",
    question: "Why is it mathematically impossible to write a lossless compressor that shrinks EVERY possible file?",
    answer: "By the Pigeonhole Principle: there are `2^N` possible N-bit files, and only `2^N - 1` strictly shorter bit strings of length `0..(N-1)`. You cannot map `2^N` unique files losslessly into fewer than `2^N` outputs without collisions—so shrinking structured files (text/JSON) mathematically forces random/already-compressed files to stay the same size or grow slightly."
  },
  {
    id: 183,
    topic: "Compression",
    question: "Explain how Huffman Coding works and why its codes must be 'prefix-free'.",
    answer: "Huffman Coding builds a bottom-up binary tree merging the two least-frequent symbols repeatedly, assigning short bit codes to common symbols and longer codes to rare symbols. Because every symbol sits exclusively on a tree leaf, no code is ever the prefix of another—allowing instant unambiguous decoding of a continuous bit stream."
  },
  {
    id: 184,
    topic: "Compression",
    question: "How do LZ77 / DEFLATE (`gzip`), Brotli, and Zstandard (`zstd`) compress data beyond simple Huffman coding?",
    answer: "Huffman only exploits single-character frequency. LZ77 scans a sliding window of recent bytes and replaces repeated substrings (like `\"status\":\"ok\"` in JSON) with compact `(distance_back, match_length)` back-references—and then compresses those symbols with Huffman or ANS entropy coding (used in `zstd`)."
  },
  {
    id: 185,
    topic: "Compression",
    question: "What is the difference between Lossless and Lossy compression, and why can't you use Lossy on JSON or code?",
    answer: "Lossless compression (gzip, zstd, Brotli, PNG, FLAC) reconstructs every single original bit identically. Lossy compression (JPEG, WebP, AVIF, Opus, AV1) permanently discards high-frequency visual/audio details humans barely perceive for 10x–50x smaller files—which would instantly corrupt executable code, numbers, or JSON syntax."
  },
  {
    id: 186,
    topic: "Compression & Web Performance",
    question: "Why should you NOT gzip JPEG images, MP4 videos, or encrypted blobs on your web server?",
    answer: "They are already compressed or high-entropy (~8 bits/byte). Running gzip wastes server CPU and battery while often making the payload slightly LARGER (due to gzip headers). Only enable HTTP gzip/Brotli/zstd for compressible MIME types like HTML, CSS, JS, JSON, SVG, and plain text."
  },
  {
    id: 187,
    topic: "Compression & Security",
    question: "Why is compressing secret data together with attacker-controlled input before HTTPS encryption dangerous (CRIME/BREACH attacks)?",
    answer: "If an attacker injects guesses into an HTTP response containing a secret CSRF token, LZ77 compresses matching guesses MORE tightly, shrinking the encrypted payload's byte length! Observing response sizes lets attackers extract secrets byte-by-byte without breaking AES."
  },
  {
    id: 188,
    topic: "Hashing",
    question: "What are the key differences between Non-Cryptographic Hashes (xxHash, MurmurHash, FNV-1a) and Cryptographic Hashes (SHA-256, BLAKE3)?",
    answer: "Non-cryptographic hashes optimize purely for blazing speed (tens of GB/s) and uniform bucket spread in hash maps and sharding—they are trivially reversible/forgeable. Cryptographic hashes guarantee preimage resistance (one-way), second-preimage resistance, and collision resistance even against active adversaries."
  },
  {
    id: 189,
    topic: "Hashing",
    question: "What is the 'Avalanche Effect' in cryptographic hash functions?",
    answer: "Flipping even a single input bit (e.g., changing `'a'` to `'b'`) must flip roughly 50% of the output digest bits unpredictably, ensuring similar inputs produce completely uncorrelated hashes."
  },
  {
    id: 190,
    topic: "Hashing & Security",
    question: "Why should you NEVER use raw SHA-256 (even salted) to store user passwords?",
    answer: "SHA-256 is intentionally fast—a modern GPU rig can test tens of billions of SHA-256 guesses per second! Passwords must use a slow, salted, memory-hard Key Derivation Function (KDF) like **Argon2id**, `scrypt`, or `bcrypt` to make offline brute-forcing economically infeasible."
  },
  {
    id: 191,
    topic: "Hashing & Security",
    question: "Why are MD5 and SHA-1 considered cryptographically broken today?",
    answer: "Practical chosen-prefix collision attacks exist for both MD5 (seconds on a laptop) and SHA-1 (SHAttered attack in 2017): attackers can craft two different files (e.g., a harmless invoice and a malicious binary) that produce the EXACT same digest. Use SHA-256, SHA-3, or BLAKE3 instead."
  },
  {
    id: 192,
    topic: "Hashing",
    question: "What is a Hash Collision and how does the Birthday Paradox make collisions appear much sooner than intuition suggests?",
    answer: "A collision occurs when two distinct inputs produce the same hash (`H(x) === H(y)`). By the Birthday Paradox, finding ANY collision in an `N`-bit hash takes roughly `2^(N/2)` attempts rather than `2^N`—so a 32-bit hash collides after only ~65,536 items, and a 64-bit hash after ~4 billion items!"
  },
  {
    id: 193,
    topic: "Hashing",
    question: "What is SipHash and why do Python, Rust, and Ruby use it as their default HashMap hash function?",
    answer: "If a web server uses a predictable non-cryptographic hash for HTTP query/JSON keys, an attacker can send thousands of carefully chosen colliding keys (HashDoS attack), degrading HashMap lookups from `O(1)` to `O(n^2)` and freezing the server. SipHash is a fast keyed pseudorandom hash randomized per process to defeat HashDoS."
  },
  {
    id: 194,
    topic: "Hashing",
    question: "How does Git use cryptographic hashing (Content-Addressable Storage)?",
    answer: "Every Git blob (file), tree (directory), and commit is addressed by the hash of its contents and parent hashes (forming a Merkle DAG). That guarantees tamper-evident history, automatic deduplication of identical files, and instant integrity verification across clones."
  },
  {
    id: 195,
    topic: "Error Detection",
    question: "What is a Parity Bit, and what errors can it detect vs miss?",
    answer: "An even-parity bit appends a 0 or 1 so the total count of 1-bits in a word is always even. It reliably detects any ODD number of bit flips (like a single-bit flip), completely misses any EVEN number of flips (2 bits flipping together cancel out!), and cannot identify which bit flipped."
  },
  {
    id: 196,
    topic: "Error Detection",
    question: "What is CRC32, where is it used, and why is it NOT a security check?",
    answer: "CRC32 (Cyclic Redundancy Check) computes a 32-bit polynomial remainder over bytes in hardware at gigabits/sec, catching random noise and burst bit errors in Ethernet frames, ZIP files, PNG images, and storage blocks. Because CRC32 is linear and non-cryptographic, an attacker can easily alter a file and forge a matching CRC32—use SHA-256 or HMAC for security."
  },
  {
    id: 197,
    topic: "Error Correction",
    question: "How do Error-Correcting Codes (Hamming Codes, ECC RAM) go beyond simple error detection?",
    answer: "Instead of 1 parity bit, Hamming/ECC codes arrange multiple overlapping parity bits covering intersecting subsets of data bits (e.g., 8 extra ECC bits per 64 data bits in server RAM). If 1 bit flips, the pattern of failed parity checks forms the exact binary index ('syndrome') of the broken bit—letting hardware flip it back automatically without crashing!"
  },
  {
    id: 198,
    topic: "Error Correction",
    question: "How do QR codes still scan cleanly when a logo covers the middle or 25% of the square is smudged?",
    answer: "QR codes embed **Reed-Solomon error-correcting codes** (using finite-field polynomial algebra), adding redundant recovery codewords that allow scanners to mathematically reconstruct up to 7% (Level L) to 30% (Level H) completely missing or damaged modules."
  },
  {
    id: 199,
    topic: "Information Theory",
    question: "What is the Shannon-Hartley Theorem (Channel Capacity) in plain English?",
    answer: "It defines the hard physical speed limit of any noisy communication channel (`C = B * log2(1 + S/N)`): maximum error-free bits per second depends solely on channel Bandwidth (`B`) and Signal-to-Noise Ratio (`S/N`). It explains why Wi-Fi slows down as you walk farther from a router."
  },
  {
    id: 200,
    topic: "Information Theory & Integrity",
    question: "What is a Merkle Tree (Hash Tree) and where is it used in modern distributed systems?",
    answer: "A Merkle Tree hashes individual data chunks at its leaves and hashes pairs of child hashes up to a single Root Hash. Comparing two multi-terabyte replicas only requires comparing their Root Hashes—and if they differ, walking down the mismatched branch pinpoints the exact corrupted chunk in `O(log N)` hashes (used in Git, BitTorrent, Cassandra/DynamoDB anti-entropy, ZFS, and Certificate Transparency)."
  }
];

module.exports = csFundamentalsAdvanced;
