# 09 — Programming Models, Data Representation & Problem Solving

This module is part of `00 — Foundations`. It covers four connected subjects: how a program is organised, how values are represented in a type system and on the wire, how representations produce specific defect classes, and how to specify work before implementing it.

The material is written as reference documentation rather than as a tutorial. Every term is defined on first use, every claim about a language or a format names the specification or the vendor documentation that supports it, and every lesson states where a rule is a convention or a heuristic rather than a law.

## Prerequisites

- The ability to read and write JavaScript, including functions, objects, arrays, and promises.
- Familiarity with HTTP requests and responses at the level of method, status code, and JSON body.
- No prior study of type theory, finance, or distributed systems is assumed.

## What the module covers

| # | Lesson | Subject |
|---|---|---|
| 1 | Programming paradigms | Imperative, declarative, object-oriented, and functional styles; state, control flow, abstraction; encapsulation, polymorphism, inheritance and composition; pure functions, immutability, closures, memoization. |
| 2 | Type systems | Static and dynamic checking; the informality of "strong" and "weak" typing; nominal and structural compatibility; duck typing as a distinct runtime behaviour; generics; product and sum types, cardinality, and exhaustiveness. |
| 3 | Values, references, and side effects | Primitive values and object references; call by value, by reference, and by sharing; alias, shallow copy, deep copy, structural sharing; what `const` and `Object.freeze` enforce; referential transparency and hidden effects. |
| 4 | Data representation and serialization | Serialization, deserialization, and parsing; JSON, JSON Lines, JSON5, YAML 1.1 and 1.2, TOML, XML, CSV; MessagePack, CBOR, Protocol Buffers, Avro, Parquet; schema evolution and the two compatibility directions. |
| 5 | Time, dates, and clocks | Instants, civil date-times, calendar dates, and durations; the Unix epoch and leap seconds; the year 2038 limit; ISO 8601 and RFC 3339; IANA zones versus fixed offsets; DST gaps and overlaps; wall clock versus monotonic clock. |
| 6 | Money, identifiers, and encodings | Binary floating point and money; ISO 4217 minor units and decimal types; rounding modes; allocation remainders; auto-increment, UUIDv4, UUIDv7, and ULID; Base16, Base64, Base64URL; endianness and integer width. |
| 7 | Error models | Failure, error, and defect; a classification callers can act on; unchecked and checked exceptions; Go error values and result types; null and optional values; invariants, assertions, and parsing at the boundary. |
| 8 | State machines and concurrency | Finite state machines and transition tables; statecharts; commands, events, and requests; delivery guarantees, idempotency, and the transactional outbox; threads, the event loop, CSP, and actors. |
| 9 | Problem solving and specification | Decomposition; Pólya's four phases adapted to engineering; the four specification sections; edge-case enumeration; vertical slices and tracer bullets; assumptions, spikes, and non-goals. |
| 10 | Design principles | Cohesion and coupling scales; SOLID with its limits; DRY as a rule about knowledge; the Rule of Three and the wrong abstraction; separation of concerns; characterization tests and refactoring procedure. |

## File layout

```text
09 — Programming Models, Data Representation & Problem Solving/
├── index.html                       Module overview and lesson table
├── README.md                        This study guide
├── AUDIT.md                         Coverage matrix, verification record, known gaps
├── PROJECT.md                       Module project brief and acceptance criteria
├── 01 — Core Lessons/
│   ├── prog-styles.css              Local stylesheet; no external dependencies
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
│   └── interactive-prog-challenges.html   Quiz, bug hunt, and advisor
└── 03 — Interview Prep/
    ├── 1. ProgrammingModelsBasic.js       Question bank, identifiers 1–100
    └── 2. ProgrammingModelsAdvanced.js    Question bank, identifiers 101–200
```

## How to use the module

1. Open `index.html` in any current browser. The lessons and their demonstrations are local HTML and JavaScript, so no server, package installation, or network connection is required to read them or to run a demonstration.
2. Read the lessons in order. Each lesson has numbered sections, a demonstration, a failure-mode list, references, and eight review questions.
3. Run each demonstration and change its inputs. The demonstrations are small models of the behaviour described in the lesson; they do not measure the reader's machine and they do not make network requests.
4. Use `02 — Practice & Challenges/interactive-prog-challenges.html` for ungraded practice. Its three activities are independent and none of them submits a result anywhere.
5. Read `PROJECT.md` before starting the project. The brief names the acceptance criteria and the lesson that teaches each one.
6. Load a question bank in Node.js when needed:

```powershell
node -e "const bank = require('./03 — Interview Prep/1. ProgrammingModelsBasic.js'); console.log(bank.length, bank[0]);"
```

The banks are plain data modules. Reading the files directly is sufficient if Node.js is not installed.

## Content standard

The lessons follow `_PLATFORM/CONTENT_STANDARD.md`: a scope statement, numbered sections, a failure-mode section, a references section, and 5–8 review questions without answers. The voice is neutral and the third person; the reader is addressed only in exercises and review questions. Marketing adjectives, rhetorical questions, exclamation marks, and "let's" are excluded from the lesson prose.

## Verification and limitations

The record of what was checked, with the commands and the results, is in [AUDIT.md](./AUDIT.md). Two limits apply to every claim in this module:

- The reference lists point to the authoritative sources for each subject, but the URLs were not fetched during this rewrite. A URL that has moved since the documentation was written is a documentation defect, not a change in the underlying rule.
- The module covers the concepts named in its title. It does not claim complete coverage of JavaScript, Python, Java, Go, Rust, or any serialization library, and it deliberately leaves out language style guides and compiler internals.
