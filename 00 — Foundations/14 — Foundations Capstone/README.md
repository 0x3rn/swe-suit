# Foundations Capstone — EdgePulse

This module is the final project of the `00 — Foundations` track. It assembles the concepts from modules 01–13
into one system specification: **EdgePulse**, a URL health-check and signed-webhook delivery service.

The module contains ten lessons, ten browser laboratories, a runnable reference test suite, a 20-question
practice arcade, a 200-question interview bank, and this documentation. The service that a learner builds is
specified in [PROJECT.md](PROJECT.md); it is not shipped in this folder.

## Prerequisites

Modules 01–13 of the Foundations track. Each lesson names the module and concept it relies on before using it, and
links to that module's overview. The capstone assumes that the learner can read JavaScript, use a terminal, and
run `node` and `git`.

## Folder map

```text
14 — Foundations Capstone/
├── index.html                                  Module overview and lesson index
├── README.md                                   This file
├── PROJECT.md                                  Project brief, acceptance criteria, evidence, rubric
├── AUDIT.md                                    Coverage matrix, verification record, known gaps
├── 01 — Core Lessons/
│   ├── capstone-styles.css                     Shared stylesheet
│   ├── 1. capstoneBriefRequirementsConstraintsAndSystemMap.html
│   ├── 2. reproducibleWorkspaceGitWorkflowAndCiPipeline.html
│   ├── 3. dataContractsStateMachinesUtcTimeAndSerialization.html
│   ├── 4. coreAlgorithmsLruCacheRateLimiterAndSchedulerHeap.html
│   ├── 5. networkingHttpClientsTimeoutsRetriesAndGracefulShutdown.html
│   ├── 6. threatModelStrideSsrfDefenseAndSignedWebhooks.html
│   ├── 7. capacityPlanningLatencyBudgetsAndSloDesign.html
│   ├── 8. testingStrategyUnitContractPropertyAndFaultInjection.html
│   ├── 9. operationalRunbookMonitoringAndSimulatedOutageDrill.html
│   └── 10. capstoneRfcPortfolioPresentationAndNextTrackBridge.html
├── 02 — Practice & Challenges/
│   └── interactive-capstone-challenges.html    Quiz, incident hunt, and RFC generator
├── 03 — Interview Prep/
│   ├── 1. FoundationsCapstoneBasic.js          Questions 1–100
│   └── 2. FoundationsCapstoneAdvanced.js       Questions 101–200
└── 04 — Runnable Capstone Lab/
    └── capstone.test.mjs                       Ten reference tests, no npm dependencies
```

## Study sequence

1. Read lessons 1–10 in order. Lesson 1 defines the project scope, the requirements, the milestones, and the
   definition of done; later lessons assume those definitions.
2. Open the browser laboratory at the end of each lesson. The laboratories model the mechanism under discussion.
   They are study aids, not acceptance tests.
3. Run the reference test suite from this folder:
   ```powershell
   node --test "04 — Runnable Capstone Lab/capstone.test.mjs"
   ```
   The suite is expected to report 10 passing tests on a supported Node.js version. It verifies the reference
   implementations, not a learner's service.
4. Build the service described in PROJECT.md in a separate repository, and record the evidence for each milestone.
5. Use the arcade for recall practice and the two interview banks for spoken explanations.
6. Finish with the RFC, the ADRs, the runbook, the postmortem drill, the retrospective, and the self-assessment
   rubric.

## What the module verifies

The following statements have been checked in this folder:

- The ten HTML lessons, the module index, README, and AUDIT follow the module's content standard: numbered sections,
  a scope statement, references, and review questions. The structure and voice check is described in AUDIT.md.
- `node --test "04 — Runnable Capstone Lab/capstone.test.mjs"` reports 10 passing tests. The command and result are
  recorded in AUDIT.md.
- The archive counts used in the index: 20 quiz questions, 10 incident cases, 100 basic questions, and 100 advanced
  questions.

## What the module does not verify

- It does not contain a complete EdgePulse service, a database schema, a deployment, or a starter repository. The
  acceptance criteria in PROJECT.md describe what the learner must build and prove.
- The reference suite tests ten isolated engines. It does not exercise the control plane, the persistence layer,
  the signal handling, or a real webhook receiver.
- The browser laboratories are simplified. In particular, the SSRF laboratory checks IPv4 only, and the
  property-test laboratory uses unseeded randomness.
- External links in the lessons were not crawled or checked automatically.

## Accessibility and offline use

The module has no build step, no server requirement, and no network dependency for the lessons. Open
`index.html` in a current browser. Form controls have labels, the laboratory buttons are native `<button>`
elements, and the colour palette is designed for readable contrast in the shared stylesheet.

## Related documents

- [PROJECT.md](PROJECT.md) — the build scope, acceptance criteria, evidence bundle, and rubric.
- [AUDIT.md](AUDIT.md) — the module-to-lesson-to-test coverage matrix and the verification record.
- [Foundations curriculum map](../00%20%E2%80%94%20Foundations%20Curriculum%20Map/index.html).
