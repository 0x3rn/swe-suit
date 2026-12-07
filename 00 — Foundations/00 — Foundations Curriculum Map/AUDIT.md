# AUDIT.md — 00 — Foundations Curriculum Map

Review record for the content revision of this module. The previous version of this file claimed complete syllabus coverage and summarised a verification run. That claim was not reproducible from the files and is withdrawn. This record states what was checked, how, and what remains unchecked.

## 1. Scope of this revision

Rewritten in this revision:

- `index.html` — restructured as a module overview with purpose, prerequisites, learning outcomes, study order, practice links, and coverage notes.
- Ten lesson files in `01 — Core Lessons/` — rewritten prose, numbered sections, defined terminology, failure-mode sections, reference lists, and six to eight review questions per lesson.
- `README.md` — rewritten with an explicit scope statement and scope limits.
- `AUDIT.md` — this file.
- `PROJECT.md` — added; it did not exist before.

Deliberately unchanged:

- `01 — Core Lessons/foundations-map-styles.css` — no rule was added or changed.
- Every inline `<script>` block in the ten lessons — preserved byte for byte, because the labs depend on their identifiers and data and because this revision is a content revision, not a behaviour change.
- All interactive element identifiers and attributes used by those scripts: `data-scenario`, `tracer-output`, `mod-select`, `track-select`, `dag-output`, `data-cmd`, `linker-output`, `fail-lockfile`, `fail-git`, `fail-cors`, `run-sim-btn`, `reset-sim-btn`, `sim-output`, `bug-select`, `data-guess`, `matcher-output`, `prod-checks`, `prod-output`, `triage-output`, `hours-input`, `depth-select`, `exp-select`, `build-sched-btn`, `sched-output`, `audit-checks`, `check-all-btn`, `clear-all-btn`, `audit-output`.
- `02 — Practice & Challenges/` and `03 — Interview Prep/` — not edited. Their content is described accurately in `README.md` and `index.html`, and the counts quoted there were verified against the files.
- The platform directory `_PLATFORM`, and the platform build, content index, and test commands — not touched, per instruction.

## 2. Checks performed

| Check | Method | Result |
|---|---|---|
| Inline scripts preserved | Extracted each lesson's `<script>…</script>` block from the committed revision; re-extracted it from the rewritten file and compared by string equality, after normalising line endings to LF | 10 of 10 identical |
| Inline scripts parse | `node --check` on each extracted block | 10 of 10 parse without error |
| Script non-ASCII characters intact | Scanned every file for the UTF-8-decoded-as-CP1252 pattern (`â€`, `Ã¢`, `Ã©`) and reported each occurrence with its position | One defect found and corrected (see below); final count: one intentional `Ã©` pair inside the Lesson 1 lab, which is the defect the demonstration describes |
| Section numbering | Listing of every `<h2>`/`<h3>` in each rewritten lesson, read in order | Numbered sequence, no gaps or repeats in Lessons 1–10 |
| Required sections present | Each lesson ends with a failure-mode section, a references section, and a review-questions section | Present in 10 of 10 |
| Review question count | Counted `<li>` items in each review-questions list | Lesson 1: 8; Lesson 2: 8; Lesson 3: 8; Lesson 4: 8; Lesson 5: 8; Lesson 6: 8; Lesson 7: 8; Lesson 8: 8; Lesson 9: 8; Lesson 10: 8 |
| References resolve to listed domains | Read each `href` and check its host and path against the document it names | 80 entries (51 external, 29 local curriculum documents); none is a search result or a placeholder |
| Local link targets exist | Resolved every local `href` in the eleven rewritten files against the filesystem | 0 broken local links after correction; the four track-level links originally written in Lesson 7 pointed at directories with no `index.html` and were replaced with links to that track's first module |
| Links preserved | Compared the per-file set of unique `href` values before and after the rewrite | 0 removed; unique href slots rose from 55 to 136 |
| Voice scan | Regex scan of tag-stripped prose, excluding `<script>` blocks, for banned marketing words, exclamation marks, and first/second-person pronouns | 0 banned words; 0 exclamation marks outside the `<!DOCTYPE html>` declaration; 0 occurrences of "you" or "we" |
| Interview bank counts | Loaded both CommonJS modules with `node` and read `.length` | 100 and 100 |
| Practice page tabs | Read the tab controls in `interactive-foundations-map-challenges.html` | Three tabs: quiz, mistake hunt, roadmap generator |
| Tag balance | Counted opening and closing `<section>`, `<div>`, `<table>`, `<ul>` in each rewritten file | Balanced in 11 of 11 files |
| Character encoding | Read each rewritten file as UTF-8 and listed every non-ASCII character present | No replacement characters. Non-ASCII characters are: en dash, em dash, the `Ã©` pair described above, and the emoji used in a Lesson 5 review question. |

The checks above are structural and syntactic. They establish that the files are well formed, that required sections exist, and that the labs' scripts are unchanged. They do not establish that the prose is correct, which is why section 4 lists the specific factual claims that were cross-checked against the cited sources.

### 2.1 Defect found and corrected during this revision

The script-preservation step initially read the committed files through a Windows PowerShell 5.1 `Get-Content` call, which decoded UTF-8 content as the system code page. This replaced every em dash and curly quote inside the ten script blocks with mojibake (`â€”` and similar), while leaving the rewritten prose correct. The defect was found by the non-ASCII scan in the table above, not by inspection of the rendered pages.

The correction re-extracted each script from the committed revision with explicit UTF-8 handling and replaced the corrupted block in place. The verification then re-ran the string comparison and `node --check`; both pass for all ten lessons. Two consequences are recorded here because they affect how the result should be trusted:

- The final script blocks are identical to the committed revision; the intermediate corrupted state does not affect the delivered files.
- The scan that found the problem checks for one specific corruption pattern. A different encoding error introduced by a different tool would not necessarily match it, which is why the check also lists the complete set of non-ASCII characters present instead of only reporting "no mojibake".

## 3. Lesson inventory

| # | File | Sections | Lab | Review questions |
|---|---|---|---|---|
| 1 | `1. whyFoundationsMatterAndTheFullStackStackMap.html` | 9 | Full-stack layer tracer (5 prepared events) | 8 |
| 2 | `2. dependencyGraphAndOptimalLearningOrder.html` | 9 | Study order advisor (14 targets, 3 paces) | 8 |
| 3 | `3. hardwareOsCsAndCommandLineCluster.html` | 9 | Stack linker (4 prepared commands) | 8 |
| 4 | `4. webGitAndPackageEcosystemCluster.html` | 9 | Delivery simulator (3 injectable failures) | 8 |
| 5 | `5. dsaNetworkingAndProgrammingModelsCluster.html` | 8 | Symptom matcher (6 symptoms, 3 candidate causes) | 8 |
| 6 | `6. devEnvSecurityPerformanceAndMathCluster.html` | 7 | Readiness scorer (8 practices) | 8 |
| 7 | `7. howFoundationsMapToFrontendBackendAndCloud.html` | 8 | Role mapper (6 roles) | 8 |
| 8 | `8. mentalModelsDebuggingAndFirstPrinciplesThinking.html` | 7 | Bug triage decision tree (11 nodes) | 8 |
| 9 | `9. studySchedulesActiveRecallAndRetentionSystems.html` | 9 | Schedule builder (3 depths, 3 backgrounds) | 8 |
| 10 | `10. readinessChecklistsAndCapstonePreview.html` | 7 | Readiness audit (13 criteria) | 8 |

## 4. Factual claims cross-checked

Each claim below was checked against the source named in the lesson's reference list, not against a secondary summary.

- **HTTP status code semantics** (400, 401, 403, 404, 500; the meaning of a response arriving at all) — RFC 9110.
- **TLS 1.3 version and role** — RFC 8446.
- **Cookie mechanism and the `Cache-Control` directives `private` and `public`** — RFC 6265 and RFC 9110.
- **UTF-8 as a variable-width encoding of one to four bytes per code point** — RFC 3629.
- **IEEE 754 binary64 as the representation behind the JavaScript `number` type, and the `0.1 + 0.2` result** — MDN `Number` reference and the Goldberg survey.
- **UTF-16 code units as the reason `"😀".length === 2`** — MDN `String.prototype.length` and `Intl.Segmenter` pages.
- **IANA time zone database as the source of zone rules, and UTC as the standard without daylight saving** — IANA registry and RFC 3339.
- **`SIGTERM` = 15 and `SIGKILL` = 9; exit status 137 as 128 + 9** — Linux `signal(7)` and `kill(2)`.
- **SemVer range meanings for `^` and `~`; lockfile integrity digests as SHA-512 in npm** — semver.org and npm documentation.
- **STRIDE categories and the CIA goals** — Microsoft Learn threat-modeling page and OWASP material.
- **Availability arithmetic: 99.9 percent of a 365-day year is about 8.76 hours** — computed, not quoted: `365 × 24 × 0.001`.
- **Little's Law statement `L = λW` and its steady-state condition; Amdahl's Law limit** — encyclopedia entries, as stated in the reference list; both are mathematical statements whose primary sources are textbooks.
- **Bisection step counts: `log₂(1024) = 10` and `log₂(64) = 6`** — computed.

## 5. Structural defects fixed

| Defect (previous version) | Change |
|---|---|
| Two different prerequisite tables: the Lesson 2 table listed different unlocks from the data used by the lesson's own lab | The table in Lesson 2 now reproduces the lab's data exactly, and an edge list was added so both can be checked line by line |
| A hand-drawn graph in Lesson 2 that contradicted the table | Replaced by the edge list plus a worked topological order that can be verified against the table |
| "Module NN" used for both Foundations modules and top-level tracks (for example "Module 05" and "01 — Frontend" in the same sentence) | Naming rule defined in Lesson 1, restated in Lessons 7 and 10 and on `index.html`; track references now name the track number and title |
| Lesson 7 listed "Tracks 01 through 10" while its table used tracks 01, 02, 03, 05, 07, and 08 with no key | Added a fifteen-row track table and a detailed bridge table; every track number is paired with its directory name |
| Lesson 7's prose cited Module 08 in a row whose module tags omitted it | Prose now lists only modules that the row's tags contain |
| Lesson 10's rubric referred to "13 core modules" while the track has fourteen numbered modules before the capstone | Criteria are now stated for Modules 01–13 and the count is explicit |
| Lesson 9's schedule total counted fifteen modules while the prose spoke of "every Foundations module (01 through 13)" | The lesson states that the builder counts all fifteen Foundations modules, including 00 and 14 |
| Study-time constants differed between Lesson 2 (6/12/20) and Lesson 9 (7/12/20 with a background multiplier), with no note | Each lesson states its own constants and the inconsistency is documented as a planning estimate, in both lessons and in `README.md` |
| Duplicate "key takeaways" section in Lesson 1 restated section 2 | Removed; replaced by a short "how to use this module" section that adds the study sequence |
| Undefined abbreviations throughout | Every term and abbreviation is defined at first use in its own lesson, with a dedicated terms table as section 1 of each lesson |
| Fabricated or unsupported figures: "reduces debugging time by 80 percent", "at least 8 modules in under 300 milliseconds", durability ranges presented as measurements | Removed or relabelled as estimates and heuristics |
| Marketing register: "superpower", "compound interest for your brain", "bravo", "zero-setup command center", "blazing-fast" | Rewritten in neutral documentation voice. Exclamation marks remain only inside the preserved lab scripts |
| Four track-level links in the new Lesson 7 reference list pointed at track directories that contain no `index.html` | Replaced with links to the first module of those tracks, or removed where that module is empty; the local link check reports zero broken targets |
| A preserved script block was corrupted by the extraction step (encoding, not content) | Detected by the non-ASCII scan, corrected by re-extraction from the committed revision, re-verified by string comparison and `node --check` |

## 6. Known gaps and accepted limitations

1. **Lab output strings were not rewritten.** The instruction for this revision was to preserve scripts exactly. Several scripts contain display text with exclamation marks and informal phrasing (for example the final node of the Lesson 8 tree, and the "CORRECT DIAGNOSIS!" verdict in Lesson 5). They are visible in the labs but are not part of the lesson prose. Removing them would require editing the scripts and was therefore deferred.
2. **Lab labels use "Mod 04" style abbreviations.** The checkboxes in Lessons 4 and 6 and the output headers in Lesson 2 refer to modules as "Mod 04" or "Module 07". The surrounding prose defines both forms, but the labels themselves were preserved with the markup.
3. **References were not fetched.** Each reference was checked for a plausible host and path against the document it names. No HTTP request was made, so a moved page or a changed URL fragment would not have been detected. Five entries are encyclopedia articles: directed acyclic graphs and topological sorting in Lesson 2, Little's Law and Amdahl's Law in Lesson 6, and acceptance testing in Lesson 10. They are used where the primary source is a textbook without a canonical URL. Three entries are DOI links whose resolution was not tested.
4. **No browser run.** The labs were not opened in a browser during this revision, and no automated browser test was run. Confidence that they still work rests on scripts that are identical to the committed revision plus unchanged element identifiers, which is strong but is not the same as having executed them.
5. **No laboratory verification of the numeric examples.** Values such as `0.1 + 0.2`, `"😀".length`, exit status 137, and the latency ratios are stated from specification and documentation, not produced by running the commands in this session.
6. **Coverage is scoped.** This module maps fifteen modules and teaches none of their mechanics. It makes no claim of complete coverage of any technology, and `index.html` states the boundaries explicitly.
7. **The study-science claims are deliberately hedged.** The claim is limited to the ranking reported in the cited review (practice testing and distributed practice above rereading and massed practice). The specific review intervals are labelled as convention. The two DOI links were not resolved during this revision.

## 7. What would raise confidence

- Open each of the ten lessons from the local filesystem and exercise every lab control once (10 labs, 5 + 14 + 4 + 3 + 6 + 8 + 6 + 11 + 3 + 13 states).
- Run a link checker over the 80 reference entries and over the local curriculum links, including the deeper module pages of tracks 01 and 02.
- Re-read the ten lessons against the primary sources named in section 4, with the source open in a second window.
- If the scripts are ever revised, add the output strings to the voice pass and re-run the byte-comparison check described in section 2.
