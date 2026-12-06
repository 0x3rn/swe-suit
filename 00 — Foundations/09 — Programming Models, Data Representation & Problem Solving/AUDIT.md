# AUDIT.md — Milestone 09 Syllabus Coverage & Verification Matrix

**Module:** `09 — Programming Models, Data Representation & Problem Solving`  
**Slug:** `prog` (`prog-styles.css`, `interactive-prog-challenges.html`)  
**Palette:** Rich Plum / Magenta Indigo (`#581c87`, `#9333ea`, `#7e22ce`)  
**Zero External Dependencies:** 100% Offline HTML/CSS/Vanilla JS + Node-compatible CommonJS Q&A modules

---

## 1. Core Lessons Coverage Matrix (10 / 10 Complete)

| # | File | Core Concepts Covered | Interactive Lab | Status |
|---|---|---|---|---|
| 01 | `1. programmingParadigmsImperativeDeclarativeOopAndFunctional.html` | Imperative vs Declarative (SQL/HTML/React), Procedural, OOP (encapsulation, polymorphism, composition over inheritance), Functional (pure functions, immutability, HOFs, closures) | Interactive Paradigm Comparator & Refactorer | Verified |
| 02 | `2. typeSystemsStaticDynamicNominalStructuralAndAlgebraicTypes.html` | Static vs dynamic, strong vs weak, nominal vs structural (duck) typing, generics, Algebraic Data Types (sum/discriminated unions & product types), making illegal states unrepresentable | Interactive ADT & Type-Safety Lab | Verified |
| 03 | `3. valuesReferencesMutabilityPassByValueAndSideEffects.html` | Stack values vs heap object references, shallow vs deep copying, pass-by-sharing in JS/Python/Java, immutability benefits, referential transparency & hidden side effects | Interactive Value vs Reference Mutation Simulator | Verified |
| 04 | `4. serializationFormatsJsonYamlTomlXmlCsvProtobufAndMsgpack.html` | JSON, JSON5/JSONL, YAML 1.1 traps (`NO -> false`, sexagesimal numbers), TOML, XML, CSV quoting/formula injection, Protobuf, MessagePack, Parquet, Avro, forward/backward schema evolution | Interactive Serialization Format Picker & Byte-Size Estimator | Verified |
| 05 | `5. timeDatesTimezonesDstUtcIso8601AndMonotonicClocks.html` | Unix epoch & Y2038 (32-bit signed int overflow), ISO 8601 / RFC 3339, UTC storage + IANA timezone IDs (`America/New_York` vs fixed offsets), DST spring-forward gaps & fall-back duplicates, wall clock vs monotonic clock | Interactive Timezone, DST & Clock Trap Simulator | Verified |
| 06 | `6. moneyIdentifiersUuidsUlidsBase64AndEndianness.html` | Integer minor units (`cents`) + ISO 4217 currency code, `Decimal` & half-even banker's rounding, Auto-increment vs UUIDv4 vs RFC 9562 UUIDv7 / ULID B-tree locality, Base64 / Base64URL / Hex (encoding ≠ encryption), Big-Endian vs Little-Endian | Interactive Money, UUIDv7 & Base64 Inspector | Verified |
| 07 | `7. errorHandlingModelsExceptionsResultTypesNullabilityAndInvariants.html` | Checked/unchecked exceptions vs explicit `Result<T, E>` & Go `(val, err)` tuples, `Option`/`Maybe` vs `null` (Billion-Dollar Mistake), fail-fast boundary validation, Parse Don't Validate, invariants | Interactive Error-Model Comparator | Verified |
| 08 | `8. stateMachinesEventDrivenModelsAndConcurrencyAbstractions.html` | Explicit Finite State Machines (eliminating boolean flag explosion), Event-Driven / Pub-Sub, Actor model, CSP channels, async/await futures & cooperative concurrency | Interactive Order State Machine Simulator | Verified |
| 09 | `9. structuredProblemSolvingDecompositionAndSpecification.html` | Polya's 4-step engineering loop, inputs/outputs/invariants/edge cases, vertical slices, tracer bullets, simplifying assumptions & contract-first specs before coding | Interactive Problem Decomposition Workbench | Verified |
| 10 | `10. cleanCodeDesignPrinciplesCohesionCouplingAndMaintainability.html` | High cohesion & low coupling, SOLID in plain English without over-engineering, DRY vs WET vs Rule of Three (wrong abstractions), YAGNI, KISS, Separation of Concerns, safe test-backed refactoring | Interactive Code Smell & Refactoring Evaluator | Verified |

---

## 2. Practice & Challenges Arcade (`interactive-prog-challenges.html`)

| Tab | Feature | Details |
|---|---|---|
| Tab 1 | **20-Question Mastery Quiz** | Covers all 10 lessons with instant scoring, live score banner, and plain-English explanations on every question. |
| Tab 2 | **10-Level Data & Design Bug Hunt** | Real production traps: YAML Norway bug, IEEE 754 float money bug, wall-clock duration bug, boolean-flag state explosion, shallow-copy mutation, UUIDv4 B-tree fragmentation, fixed-offset DST bug, CSV formula injection, wrong DRY abstraction, and silent `null` exception swallowing. |
| Tab 3 | **Live Data Contract / State Machine / Format Advisor** | Interactive engineering recommendation engine outputting wire format, ID strategy, money/time contract, error model, and state-machine blueprint based on system constraints. |

---

## 3. Interview Prep Banks (200 / 200 Complete)

| File | Question Range | Count | Topics Covered |
|---|---|---|---|
| `03 — Interview Prep/1. ProgrammingModelsBasic.js` | IDs `1`–`100` | 100 | Paradigms, OOP/FP, Type Systems, ADTs, Values/References, Serialization (JSON/YAML/TOML/XML/CSV/Protobuf/MsgPack), Time/UTC/IANA/DST/Monotonic Clocks |
| `03 — Interview Prep/2. ProgrammingModelsAdvanced.js` | IDs `101`–`200` | 100 | Money/Banker's Rounding, UUIDv7/ULID/B-Tree Locality, Base64/Endianness, Result vs Exceptions, Parse Don't Validate, State Machines, Actor/CSP/Async, Polya/Specs/Vertical Slices, SOLID/Cohesion/Coupling/Rule of Three |

---

## 4. Automated Verification Gate

Verified via automated Node.js audit script confirming:
- `htmlChecked: 12` (valid `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8"`, `<title>`, balanced `<style>` braces)
- `cssChecked: 1` (`prog-styles.css` balanced `{}`)
- `scriptChecked: 11` (all 10 lessons + Arcade inline scripts parse cleanly via `new Function(...)`)
- `brokenLinks: 0` (all relative `<a href>` and `<link href>` targets resolve to existing files)
- `qaTotal: 200` (`1..100` and `101..200`, valid `topic`, `question`, `answer`)
- `errorCount: 0`
