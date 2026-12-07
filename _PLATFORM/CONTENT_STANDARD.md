# Content Standard — Professional Curriculum Notes

This document defines the required structure and voice for every lesson, quiz, and project in
tracks 00–03. It exists because the current lessons drift between tutorial narration, marketing
language, and unverified claims. The target is documentation-grade teaching material: the structure
and precision of MDN, the Node.js docs, the PostgreSQL manual, or React's reference pages, adapted
for sequential study.

## 1. Voice and accuracy

- Write in a neutral, third-person instructional voice. Address the reader directly only in
  exercises and review questions.
- No analogies unless an analogy is the clearest available explanation. When used, label it as an
  illustration and keep it to one sentence. Never build a lesson around an extended metaphor.
- No exclamation marks, no "let's", no "you asked", no "welcome", no humor, no rhetorical questions.
- No marketing adjectives: never "powerful", "seamless", "superpower", "world-class",
  "game-changing", "revolutionary", "effortless", "magic", "zero-config" as praise.
- Define every term on first use. Use standard names from the specification (ECMA-262, HTML Living
  Standard, RFCs, vendor docs), not invented ones.
- Avoid claims that are technically wrong for the sake of simplicity. If a model is simplified,
  state the simplification and give the precise version.
- Do not claim behavior that the lesson has not verified. Outputs shown in code examples must match
  the runtime exactly.

## 2. Lesson page structure

Every lesson follows this skeleton:

1. **Title** — the concept, not a slogan. Sentence case.
2. **Scope** — one or two sentences stating what the lesson covers and what it assumes.
3. **Sections** — numbered headings (`1.`, `1.1`) that describe their content.
   - `1.` major topic; `1.1` a specific mechanism, rule, or operation.
   - Each section starts with a definition or specification statement, then details.
   - Use tables for comparisons and rule lists, not prose paragraphs of rules.
   - Code examples are complete enough to run; each has a stated output or effect.
4. **Failure modes / edge cases** — incorrect assumptions, silent coercion, boundary behavior.
5. **References** — links to the authoritative source for every major claim (MDN, WHATWG, ECMA-262,
   Node.js API, PostgreSQL manual, etc.). Links open in a new tab.
6. **Review questions** — 5–8 questions covering recall, code reading, and an edge case. The module
   quiz holds the graded version; the lesson lists the questions without answers.

## 3. Module structure

Each module directory contains:

```
index.html            Module overview: purpose, prerequisites, learning outcomes, lesson table,
                      project brief, and coverage notes vs. the official documentation.
01 — Core Lessons/    Numbered lesson files in the standard format above.
02 — Practice & Challenges/  Graded quiz (20–40 questions) with explanations.
03 — Interview Prep/  Two question banks (core 100, advanced 100) in the same JSON shape.
04 — Runnable Capstone/  Project brief, starter files, acceptance tests, rubric.
```

The module overview states which official documentation sections the module covers, and which
topics are deliberately out of scope.

## 4. Coverage requirement

Before a module is signed off, its lessons are checked against the table of contents of the
official documentation for that stack. The module README records:

- documentation version and URL checked;
- coverage matrix: doc section → lesson that covers it;
- known gaps, with a decision (cover now, defer, or out of scope).

No module may claim full coverage of a technology. Coverage is scoped to the module title.

## 5. Quiz requirements

- 20–40 questions per module, tied to named lesson objectives.
- Four options, one correct answer, plausible distractors taken from real mistakes.
- Every question has an explanation that names the rule or specification clause.
- No trick questions, no trivia that the lessons do not teach.
- Professional wording: no "What is X's superpower?" or first-person framing.

## 6. Project requirements

- One project per module, runnable in the browser or in a lab container.
- The project brief states: context, functional requirements, constraints, acceptance criteria.
- Acceptance criteria are executable tests, not prose.
- The starter code compiles and the tests fail for the right reasons before the learner starts.
- The rubric maps each criterion to the lesson that teaches it.

## 7. Delivery and verification

- Rebuild one module at a time; do not leave a module half-rewritten across sessions.
- After each module: regenerate `content-index.json`, run `npm run verify`, and run the content
  audit (structure, banned words, links, quiz count).
- Track numbers are not shown in the UI. Ordering is conveyed by position; slugs and routes keep
  their numeric prefixes for stability.
