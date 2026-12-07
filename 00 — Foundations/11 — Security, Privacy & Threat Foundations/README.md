# Module 11 — Security, Privacy & Threat Foundations

This module teaches defensive security for web applications. It covers the properties that security protects, threat modeling, applied cryptography, authentication and authorization, injection and browser attacks, secrets and supply-chain risk, privacy, and operational hardening. Each core lesson includes a browser-based exercise.

The material is educational. It is not legal advice, a compliance certification, or a substitute for a professional security review.

## Scope and prerequisites

The lessons assume familiarity with HTTP, HTML, JavaScript, cookies, and basic relational databases. Lessons 1 and 2 establish the vocabulary and the analysis method; later lessons apply them to specific mechanisms.

The module does not cover network security, operating-system hardening, mobile platform security, formal cryptographic proofs, digital forensics, or the full requirements of any regulatory regime. Those topics are named where they affect a lesson and are otherwise out of scope.

## Files

```
index.html                     Module overview and links
01 — Core Lessons/             10 lessons and the shared stylesheet
02 — Practice & Challenges/     Three-tab practice arcade (existing)
03 — Interview Prep/           Two 100-question banks in CommonJS format (existing)
README.md                      This guide
AUDIT.md                       Coverage matrix, corrections, and known gaps
PROJECT.md                     Capstone brief for a threat model and hardening review
```

## Study path

1. Read Lesson 1 (security properties and principles) and Lesson 2 (threat modeling). The later lessons use their vocabulary.
2. Read Lessons 3 through 10 in order. Each lesson defines its terms on first use and ends with references and review questions.
3. Use the lab in each lesson to compare a vulnerable configuration with a hardened one. The labs are simulations; they do not test a real server.
4. Complete the three tabs in `02 — Practice & Challenges/interactive-sec-challenges.html`.
5. Use the interview banks for recall practice. Each file exports an array of objects with `id`, `topic`, `question`, and `answer`.
6. Complete the project in `PROJECT.md` if a written capstone is required.

## Opening the lessons

Open `index.html` directly in a current browser. The pages have no build step and load no external scripts or stylesheets. The links in the References sections point to external sites and require internet access.

The interview banks can be loaded in Node.js:

```bash
node -e "const bank = require('./03 — Interview Prep/1. SecurityFoundationsBasic.js'); console.log(bank.length, bank[0].id);"
```

The command prints `100 1`. The advanced file follows the same shape with ids 101 through 200.

## Verification performed

The following checks were run from the terminal after the rewrite:

- Structure and voice check across the 10 lessons and `index.html`: doctype, closing `</html>`, balanced `<section>` elements, numbered `<h2>` headings, a References section, and exactly 8 review questions per lesson. The check also searched the visible prose for exclamation marks, "let's", marketing adjectives, and mojibake byte sequences. All 11 files passed.
- JavaScript syntax check: each lesson's inline `<script>` block was extracted to a temporary file and checked with `node --check`. All 10 passed.

No browser automation, visual inspection, or external link sweep was performed. The interactive labs were not executed in a browser during this revision; their syntax and structure were checked, but their rendered behavior was not verified.

## Known limitations

- The practice arcade and interview banks are existing content and were not rewritten or re-audited in this revision. Their question numbering and coverage claims belong to those files.
- The lessons cite OWASP, NIST, RFCs, MDN, and vendor documentation. The links were selected for authority but were not fetched or checked for availability.
- Statistics and legal statements are deliberately conservative. A regulated deployment needs counsel and a jurisdiction-specific review.
- Code snippets are illustrative. Snippets marked as fragments depend on application code that is not included.
- The labs model simplified versions of the described systems. A lab result is not evidence that a production system is secure.

## Conventions

- Every technical term is defined on first use in the lesson that introduces it.
- Section headings are numbered; subsections use the `1.1` form.
- Review questions are ungraded and have no answers in the lesson. The practice arcade holds the graded questions.
- References open in a new tab with `rel="noopener noreferrer"`.
- The stylesheet, demo IDs, navigation links, and lab behavior are preserved from the previous version except where a correction required a change.
