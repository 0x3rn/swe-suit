# Module 06 — Git & GitHub Syllabus Coverage Audit

**Status:** 100% Complete & Verified
**Color Theme:** Git Coral / Deep Charcoal (`#9f1239`, `#e11d48`, `#be123c`, `#18181b`)

---

## Deliverable Inventory

| Deliverable | File Path | Status |
|---|---|---|
| Visual Hub Dashboard | `index.html` | Verified |
| Module Guide | `README.md` | Verified |
| Syllabus Audit | `AUDIT.md` | Verified |
| Shared Responsive Stylesheet | `01 — Core Lessons/git-styles.css` | Verified |
| 10 Plain-English Interactive Lessons | `01 — Core Lessons/1. ...html` – `10. ...html` | Verified |
| 3-Mode Offline Practice Arcade | `02 — Practice & Challenges/interactive-git-challenges.html` | Verified |
| Basic Interview Prep (100 Q&As) | `03 — Interview Prep/1. GitGithubBasic.js` (IDs 1–100) | Verified |
| Advanced Interview Prep (100 Q&As) | `03 — Interview Prep/2. GitGithubAdvanced.js` (IDs 101–200) | Verified |

---

## Domain Coverage Matrix

| Domain Area | Core Lesson | Interactive Simulator | Arcade Coverage | Interview Prep Q&As |
|---|---|---|---|---|
| **1. Git Internals & Object Model** (Snapshots vs diffs, `.git/objects`, blobs/trees/commits/tags, SHA-1/SHA-256, DAG, Three Trees, `HEAD`, packfiles, reftable, commit-graph) | Lesson 1 | Three-Tree & Object Graph Visualizer | Quiz Q1–Q2 | Basic Q1–Q10; Advanced Q101–Q110 |
| **2. Daily Workflow & Ignore/Attributes** (`status`, `add -p`, `diff` vs `diff --staged`, Conventional & atomic commits, `.gitignore` rules, `git rm --cached`, `.gitattributes` LF/CRLF) | Lesson 2 | Staging & `.gitignore` Simulator + Hunk Drill | Quiz Q3–Q4; Disaster #1, #7; Generator | Basic Q11–Q25; Advanced Q111–Q118 |
| **3. Branching, Detached HEAD & Worktrees** (41-byte pointers, `git switch`/`git restore`, Detached `HEAD` state & rescue, `git worktree`) | Lesson 3 | Branch Pointer & Detached HEAD Visualizer | Quiz Q5–Q7; Disaster #6; Generator | Basic Q26–Q35; Advanced Q137 |
| **4. Merging, Rebasing, Cherry-Pick & Conflicts** (Fast-forward, 3-way, squash, `rebase`, `rebase -i` pick/squash/fixup/reword, Golden Rule, conflict markers & `zdiff3`, `rerere`, `cherry-pick`, `ort`, `range-diff`) | Lesson 4 | Merge vs Rebase History Visualizer | Quiz Q8–Q9; Disaster #2; Generator | Basic Q36–Q46; Advanced Q119–Q130 |
| **5. Safe Undo & Recovery** (`restore`, `reset --soft/--mixed/--hard`, `revert` & `-m 1`, `stash push -u`, 30-day `reflog`, `fsck --lost-found`) | Lesson 5 | "How Do I Undo This?" Decision Tool | Quiz Q10–Q12; Disaster #4; Generator | Basic Q47–Q57; Advanced Q131–Q138 |
| **6. Remotes, Sync & Force-Push Safety** (`origin`, `origin/main` tracking refs, `fetch` vs `pull --rebase`, `push -u`, `--force-with-lease` & `--force-if-includes`, fork/`upstream` sync, refspecs, bare/mirror/bundle) | Lesson 6 | Remote Sync & Force-Push Safety Simulator | Quiz Q13–Q14; Disaster #3; Generator | Basic Q58–Q67; Advanced Q139–Q145 |
| **7. Debugging History & Bisect** (`log --oneline --graph`, pickaxe `-S`/`-G`, function history `-L`, `blame -w -C` & `.git-blame-ignore-revs`, `O(log N)` `git bisect` & `bisect run` exit 125) | Lesson 7 | `git bisect` Binary Search Simulator | Quiz Q15–Q16; Disaster #10; Generator | Basic Q68–Q73; Advanced Q146–Q154 |
| **8. GitHub Collaboration & Governance** (Small PR hygiene, Draft PRs, `CODEOWNERS`, Repository Rulesets, Merge Queue, Merge/Squash/Rebase policies, Issues & Projects, Trunk-Based vs Git Flow) | Lesson 8 | PR Strategy & Merge Policy Selector | Quiz Q17 | Basic Q74–Q82; Advanced Q155–Q162 |
| **9. GitHub Actions CI/CD, Hooks & Releases** (Workflow YAML `on`/`jobs`/`steps`/`uses`/`run`/`needs`/`matrix`, caching, keyless OIDC, full-SHA pinning, `pull_request_target` & injection defense, Husky/`pre-commit`, annotated tags & Releases) | Lesson 9 | GitHub Actions YAML Builder | Quiz Q18–Q19; Disaster #8, #9 | Basic Q83–Q90; Advanced Q163–Q174 |
| **10. Git Security, Secret Remediation & Large Repos** (SSH `ed25519` commit signing, `Verified` badge, Secret Scanning & Push Protection, Revoke-first + `git-filter-repo`, Git LFS, shallow/partial/sparse clones, monorepo maintenance) | Lesson 10 | Secret Leak Incident Response Simulator | Quiz Q20; Disaster #5; Generator | Basic Q91–Q100; Advanced Q175–Q200 |

---

## Automated Verification Standard

Verified via Node.js automated test suite checking:
- `htmlChecked === 12` (`index.html` + 10 lessons + Arcade) with valid `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8"`, `<title>`, and balanced inline `<style>` braces.
- `cssChecked === 1` (`git-styles.css`) with balanced `{}` braces.
- `scriptChecked === 11` (all 10 lessons + Arcade inline `<script>` blocks parse cleanly via `new Function(...)`).
- `0` broken relative `<a href>` or `<link href>` targets (including URL-encoded spaces, em-dashes `%E2%80%94`, and ampersands `%26`).
- `qaTotal === 200` (`1..100` in `1. GitGithubBasic.js` and `101..200` in `2. GitGithubAdvanced.js`), all loaded via `require(...)` with non-empty `topic`, `question`, and `answer`.
- `errorCount === 0` and exit code `0`.
