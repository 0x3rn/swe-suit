# 09 — Programming Models, Data Representation & Problem Solving

Welcome to **Milestone 09** of `00 — Foundations`!  
This self-contained, 100% offline learning hub teaches the mental models, data contracts, and engineering design habits that separate fragile scripts from production-grade software.

## What You Will Master

1. **Programming Paradigms** — Imperative vs Declarative (SQL/HTML/React), Procedural, Object-Oriented (encapsulation, polymorphism, composition over inheritance), and Functional programming (pure functions, immutability, higher-order functions, closures).
2. **Type Systems & Algebraic Data Types** — Static vs dynamic, strong vs weak, nominal vs structural (duck) typing, generics, product & sum types (discriminated unions), and making illegal states unrepresentable.
3. **Values, References & Mutability** — Stack values vs heap object references, shallow vs deep copy, pass-by-value vs pass-by-sharing in JavaScript/Python/Java, referential transparency, and avoiding hidden side effects.
4. **Serialization & Wire Formats** — JSON, JSON5/JSONL, YAML traps (the Norway `NO -> false` bug!), TOML, XML, CSV quoting & formula injection, plus binary schemas (Protocol Buffers, MessagePack, Parquet, Avro) and forward/backward schema evolution.
5. **Time, Dates, Timezones & Clocks** — Unix epoch & Y2038, ISO 8601 / RFC 3339, storing UTC + IANA timezone IDs (`America/New_York`, never fixed offsets like `-05:00`), DST gaps & duplicates, and monotonic clocks vs wall clocks.
6. **Money, Identifiers, Base64 & Endianness** — Integer minor units (`cents`) + ISO 4217 or `Decimal` with half-even banker's rounding, Auto-increment vs UUIDv4 vs **UUIDv7** / ULID (B-tree locality), Base64 / Base64URL / Hex (encoding ≠ encryption!), and Big-Endian vs Little-Endian.
7. **Error Handling Models** — Checked/unchecked exceptions vs `Result<T, E>` & Go `(val, err)`, `Option`/`Maybe` vs `null` (the Billion-Dollar Mistake), fail-fast boundaries, and **Parse, Don't Validate**.
8. **State Machines & Concurrency Abstractions** — Explicit Finite State Machines (eliminating boolean flag explosion), Event-Driven / Pub-Sub, Actor model, CSP channels, and async/await futures.
9. **Structured Problem Solving & Specification** — Polya's engineering loop, decomposing ambiguous requirements into inputs, outputs, invariants & edge cases, vertical slices, tracer bullets, and explicit assumptions.
10. **Clean Code & Maintainable Design** — High cohesion & low coupling, SOLID in plain English, DRY vs WET vs Rule of Three (avoiding wrong abstractions), YAGNI, KISS, Separation of Concerns, and refactoring safely under tests.

---

## Folder Structure

```text
09 — Programming Models, Data Representation & Problem Solving/
├── index.html                        # Visual Learning Hub Dashboard
├── README.md                         # This study guide
├── AUDIT.md                          # 100% syllabus coverage matrix
├── 01 — Core Lessons/
│   ├── prog-styles.css               # Rich Plum / Magenta Indigo offline stylesheet
│   ├── 1. programmingParadigmsImperativeDeclarativeOopAndFunctional.html
│   ├── 2. typeSystemsStaticDynamicNominalStructuralAndAlgebraicTypes.html
│   ├── 3. valuesReferencesMutabilityPassByValueAndSideEffects.html
│   ├── 4. serializationFormatsJsonYamlTomlXmlCsvProtobufAndMsgpack.html
│   ├── 5. timeDatesTimezonesDstUtcIso8601AndMonotonicClocks.html
│   ├── 6. moneyIdentifiersUuidsUlidsBase64AndEndianness.html
│   ├── 7. errorHandlingModelsExceptionsResultTypesNullabilityAndInvariants.html
│   ├── 8. stateMachinesEventDrivenModelsAndConcurrencyAbstractions.html
│   ├── 9. structuredProblemSolvingDecompositionAndSpecification.html
│   └── 10. cleanCodeDesignPrinciplesCohesionCouplingAndMaintainability.html
├── 02 — Practice & Challenges/
│   └── interactive-prog-challenges.html  # 20-Q Quiz + 10-Level Bug Hunt + Live Advisor
└── 03 — Interview Prep/
    ├── 1. ProgrammingModelsBasic.js      # 100 foundational Q&As (IDs 1–100)
    └── 2. ProgrammingModelsAdvanced.js   # 100 senior/production Q&As (IDs 101–200)
```

---

## Recommended Study Path (Zero Setup, 100% Offline)

1. Double-click **`index.html`** in any modern browser (Chrome, Edge, Firefox, Safari) — no server, npm install, or internet connection required.
2. Read **Lessons 1–10** in sequence and test every interactive browser lab (try breaking things on purpose—trigger a DST gap, float money drift, shallow-copy mutation, or illegal state transition!).
3. Open the **Practice Arcade** (`02 — Practice & Challenges/interactive-prog-challenges.html`):
   - Complete the **20-Question Mastery Quiz**
   - Diagnose all **10 Data & Design Bug Hunt** incidents before revealing the fix
   - Use the **Live Data Contract / State Machine / Format Advisor** to design real backend contracts
4. Study the **200 Interview Q&As** in `03 — Interview Prep/` directly or load them in Node.js:

```powershell
node -e "const b = require('./03 — Interview Prep/1. ProgrammingModelsBasic.js'); console.log(b.length, b[0]);"
```
