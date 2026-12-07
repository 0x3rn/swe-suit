# PROJECT.md — acceptance criteria for 00 — Foundations Curriculum Map

This file states the criteria that this module is checked against. It exists because the module is a navigation and vocabulary module: its deliverable is fourteen written files (the overview, ten lessons, and three records) whose quality is structural and editorial rather than a running application. The criteria below are written so that each one can be checked without reading the prose twice.

## 1. Why this module has no runnable capstone

The module structure used by other tracks ends with `04 — Runnable Capstone`. This module has no such directory, and the omission is deliberate:

- The module is a meta-module. It maps Modules 01–14 and teaches none of their mechanics, so there is no mechanism for a project to exercise.
- The capstone of the Foundations track is Module 14 — Foundations Capstone, which contains its own ten lessons and a runnable lab with acceptance tests at `../14 — Foundations Capstone/04 — Runnable Capstone Lab/capstone.test.mjs`.
- Adding a second capstone here would duplicate Module 14's purpose with none of its prerequisites.

The acceptance criteria below therefore cover the module's own deliverable: the correctness, structure, and interactive integrity of the written and interactive material.

## 2. Acceptance criteria

### A. Structure

- **A1.** `index.html`, `README.md`, `AUDIT.md`, and `PROJECT.md` exist at the module root.
- **A2.** `01 — Core Lessons/` contains exactly ten numbered lesson files plus `foundations-map-styles.css`, and no lesson file is missing or duplicated in numbering.
- **A3.** Each lesson contains, in order: a hero block stating scope, a numbered terms section, numbered body sections, the interactive lab, a failure-mode section, a references section, and a review-questions section, followed by a footer with previous/next links.
- **A4.** Section numbers within each lesson are consecutive, with no gaps or repeats, and subsections are numbered relative to their parent section.
- **A5.** Every lesson's footer links to the correct predecessor and successor, and Lesson 1 and Lesson 10 link to the module overview or practice page where a neighbour does not exist.
- **A6.** `index.html` links to all ten lessons, the practice page, both interview banks, `README.md`, `AUDIT.md`, and `PROJECT.md`.

### B. Content and terminology

- **B1.** Every term and abbreviation used in a lesson is defined at or before first use in that lesson, except inside preserved lab scripts.
- **B2.** The rule that distinguishes a Foundations module from a curriculum track is stated in Lesson 1 and restated wherever both numbers appear in one passage.
- **B3.** The prerequisite table in Lesson 2 is identical to the edge data used by that lesson's lab, and the edge list can be checked against the table line by line.
- **B4.** Every track referenced by number in Lesson 7 carries its directory name, and every track in the track table corresponds to a directory that exists in the workspace.
- **B5.** The cluster composition is identical in Lessons 1, 2, 3, 4, 5, 6, 9, and 10 (Cluster 1 = 01–03, Cluster 2 = 04–06, Cluster 3 = 07–09, Cluster 4 = 10–13, Module 14 ungrouped).
- **B6.** Each lesson ends with six to eight review questions that can be answered from that lesson alone.
- **B7.** Each lesson lists at least six reference entries, at least two of which are primary sources (a standard, an RFC, an official reference, or a local curriculum document that names its own sources).

### C. Voice and claims

- **C1.** No exclamation marks in lesson prose outside preserved lab scripts.
- **C2.** No second-person address outside review questions and imperative instructions.
- **C3.** No marketing adjectives from the banned list (`superpower`, `seamless`, `world-class`, `game-changing`, `revolutionary`, `effortless`, `magic`, `zero-config` as praise, `powerful`, `cutting-edge`, `blazing`, `amazing`, `awesome`).
- **C4.** No unsupported quantitative claim. Estimates are labelled as estimates, heuristics as heuristics, and study-science claims are limited to what the cited review reports.
- **C5.** Every mechanism attributed to a module in Lessons 3–6 also appears in that module's stated subject in the table in Lesson 1.

### D. Interactive integrity

- **D1.** Every lesson's inline `<script>` block is identical to the version in the previous committed revision, apart from line-ending normalisation.
- **D2.** Every element identifier and data attribute read by a script exists in the same lesson's markup: `data-scenario`, `tracer-output`, `mod-select`, `track-select`, `dag-output`, `data-cmd`, `linker-output`, `fail-lockfile`, `fail-git`, `fail-cors`, `run-sim-btn`, `reset-sim-btn`, `sim-output`, `bug-select`, `data-guess`, `matcher-output`, `prod-checks`, `prod-output`, `triage-output`, `hours-input`, `depth-select`, `exp-select`, `build-sched-btn`, `sched-output`, `audit-checks`, `check-all-btn`, `clear-all-btn`, `audit-output`.
- **D3.** `foundations-map-styles.css` is unmodified, and every class used by the rewritten markup is defined in it or in `index.html`'s inline style block.
- **D4.** Every inline script parses without error under `node --check`.

### E. Scope boundaries

- **E1.** The module does not claim complete coverage of any technology.
- **E2.** `index.html` and `README.md` state what the module does not cover and where each deferred subject is taught.
- **E3.** `AUDIT.md` lists every check that was not performed, in a section that is not hidden among the checks that were.
- **E4.** No file outside this module was modified by the content revision, and `_PLATFORM` was not run.

## 3. How to check the criteria

The checks below can be run from the module directory with PowerShell 7. They cover the criteria that can be automated; A3, B1–B5, and C1–C5 require reading.

```powershell
# A1/A2: required top-level files and ten numbered lessons
'index.html','README.md','AUDIT.md','PROJECT.md' | ForEach-Object { "$($_) : $(Test-Path $_)" }
(Get-ChildItem '01 — Core Lessons' -Filter '*.html' | Where-Object Name -match '^\d+\.').Count   # expect 10

# D4: parse every inline script
$n = 0
Get-ChildItem '01 — Core Lessons' -Filter '*.html' | Where-Object Name -match '^\d+\.' | ForEach-Object {
  $script = [regex]::Match([System.IO.File]::ReadAllText($_.FullName), '(?s)<script>.*?</script>').Value
  $body = $script -replace '^<script>', '' -replace '</script>$', ''
  [System.IO.File]::WriteAllText("$env:TEMP\check.js", $body, (New-Object System.Text.UTF8Encoding($false)))
  node --check "$env:TEMP\check.js"
  if ($LASTEXITCODE -eq 0) { $n++ }
}
$n   # expect 10

# B6: review question count per lesson
Get-ChildItem '01 — Core Lessons' -Filter '*.html' | Where-Object Name -match '^\d+\.' | ForEach-Object {
  $raw = [System.IO.File]::ReadAllText($_.FullName)
  $m = [regex]::Match($raw, '(?s)<h2>\d+\.\s*Review questions</h2>\s*<ol>(.*?)</ol>')
  "{0}: {1}" -f $_.Name, ([regex]::Matches($m.Groups[1].Value, '<li>').Count)
}
```

Expected results: 10 lesson files; `node --check` succeeds ten times; every lesson reports 8 review questions.

## 4. Definition of done for a future revision

A later revision of this module is complete when:

1. Every automated check in section 3 still passes.
2. Every lesson lab has been opened in a browser and each control exercised once.
3. Every reference entry has been fetched and returns the document it names.
4. `AUDIT.md` has been updated with the checks that were newly performed, and with any that remain outstanding.
5. The voice and claim criteria in section C have been re-read after any change to the prose.
