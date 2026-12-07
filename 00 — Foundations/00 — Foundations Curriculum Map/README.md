# 00 — Foundations Curriculum Map

Study guide for the entry module of the Foundations track. This module is a map: it fixes the vocabulary, states the prerequisite order of the fifteen Foundations modules, summarises what each one contains, and defines the criteria by which each is considered learned. It does not teach the technical material of those modules.

## Scope

In scope:

- The naming rule that separates a Foundations **module** (a directory inside `00 — Foundations`, numbered 00–14) from a curriculum **track** (a top-level directory, numbered 00–14).
- The definitions of every term and abbreviation used in the module's lessons.
- The dependency graph of Modules 01–14, with an explicit edge list and a worked valid study order.
- A summary of each module at the level needed to place it, including the four clusters.
- The mapping from Foundations modules to the tracks that rely on them.
- A debugging method, a study method, and a mastery criterion per module.

Out of scope, by design:

- The mechanics of each subject. Sockets are named here and taught in Module 08; UTF-8 is named here and taught in Module 09.
- Benchmarks and measurements. No performance number in this module is presented as a measurement of the reader's system.
- Exploit techniques and full security practice; those belong to Track 05 and Module 11.

## Prerequisites

None. Lessons define every term at first use and assume no prior technical knowledge. The module precedes Module 01 — Computer &amp; Operating System Fundamentals.

## Structure

| Path | Contents |
|---|---|
| `index.html` | Module overview: purpose, prerequisites, learning outcomes, lesson list, practice and interview links, coverage notes. |
| `README.md` | This file: scope, structure, study workflow, file map. |
| `AUDIT.md` | Review record: checks performed, coverage matrix, known gaps. |
| `PROJECT.md` | Acceptance criteria that this module is checked against. |
| `01 — Core Lessons/` | Ten lessons plus `foundations-map-styles.css`. Each lesson contains one browser lab. |
| `02 — Practice &amp; Challenges/` | `interactive-foundations-map-challenges.html`: a 20-question quiz, a 10-level mistake hunt, and a roadmap generator. |
| `03 — Interview Prep/` | `1. FoundationsMapBasic.js` (100 questions, ids 1–100) and `2. FoundationsMapAdvanced.js` (100 questions, ids 101–200). Both export a CommonJS array. |

### The ten lessons

| Lesson | File | Subject | Lab |
|---|---|---|---|
| 1 | `1. whyFoundationsMatterAndTheFullStackStackMap.html` | Vocabulary, durability of foundational knowledge, leaky abstractions, the six-layer map | Full-stack layer tracer |
| 2 | `2. dependencyGraphAndOptimalLearningOrder.html` | Dependency graph and prerequisite table | Study order advisor |
| 3 | `3. hardwareOsCsAndCommandLineCluster.html` | Cluster 1: Modules 01–03 | Stack linker |
| 4 | `4. webGitAndPackageEcosystemCluster.html` | Cluster 2: Modules 04–06 | Delivery failure simulator |
| 5 | `5. dsaNetworkingAndProgrammingModelsCluster.html` | Cluster 3: Modules 07–09 | Symptom-to-module matcher |
| 6 | `6. devEnvSecurityPerformanceAndMathCluster.html` | Cluster 4: Modules 10–13 | Readiness scorer |
| 7 | `7. howFoundationsMapToFrontendBackendAndCloud.html` | Foundations to tracks, T-shaped profile | Role mapper |
| 8 | `8. mentalModelsDebuggingAndFirstPrinciplesThinking.html` | Debugging method, primary sources | Bug triage tree |
| 9 | `9. studySchedulesActiveRecallAndRetentionSystems.html` | Retrieval practice, spacing, artifacts | Schedule builder |
| 10 | `10. readinessChecklistsAndCapstonePreview.html` | Mastery criteria, Module 14 preview | Readiness audit |

## Study workflow

1. Open `index.html` in a browser. No installation, build step, or network access is required; the files are static HTML, CSS, and JavaScript.
2. Read Lessons 1–10 in order. Each lesson states its prerequisites and begins with the definitions it uses.
3. Complete the lab in a lesson before continuing. The labs are interactive checks, not assessments.
4. Complete `02 — Practice &amp; Challenges/interactive-foundations-map-challenges.html`: the graded quiz (target 18 of 20 or better), the 10-level mistake hunt, and the roadmap generator.
5. Use the two question banks for recall practice at the intervals described in Lesson 9.
6. Start Module 01 — Computer &amp; Operating System Fundamentals, following the prerequisite order from Lesson 2.

## Optional command-line inspection

The question banks are CommonJS modules, so they can be loaded from a terminal. Run these commands from this module's directory:

```powershell
node -e "const q=require('./03 — Interview Prep/1. FoundationsMapBasic.js'); console.log('Basic questions:', q.length)"
node -e "const q=require('./03 — Interview Prep/2. FoundationsMapAdvanced.js'); console.log('Advanced questions:', q.length)"
```

Expected output: `Basic questions: 100` and `Advanced questions: 100`.

## Interpretation notes

Three conventions are used in the lessons and are stated here because they affect how the numbers in the module should be read.

- **Naming.** "Module 05" is the Foundations module *How the Web Works*. "Track 05" is the track *Authentication &amp; Security*. The two sequence numbers are independent.
- **Study-time estimates.** Lesson 2's advisor uses 6, 12, and 20 hours per module; Lesson 9's builder uses 7, 12, and 20 with a background multiplier. Both are planning estimates and do not agree exactly.
- **Convention versus evidence.** The 40 / 40 / 20 study split and the 1 / 3 / 7 / 21 review schedule are curriculum conventions. Lesson 9 distinguishes them from the claims that the cited research supports.

## Verification status

The lessons and labs were checked for structure and for preserved interactive behaviour; see `AUDIT.md` for the checks performed and for the items that remain unverified. No claim of complete coverage of any technology is made by this module.
