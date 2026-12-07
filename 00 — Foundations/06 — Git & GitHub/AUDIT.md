# Module 06 — Git & GitHub: Coverage and Verification Audit

**Audit date:** 2026-12-07
**Scope of this pass:** rewrite the ten lessons, the module index, this audit, the README, and add a project brief. The platform build, content index, test suite, practice arcade, interview banks, and stylesheet were not modified.

## Deliverable status

| Deliverable | Path | Status in this pass |
|---|---|---|
| Module index | `index.html` | Rewritten |
| Lessons 1–10 | `01 — Core Lessons/1. ...html` – `10. ...html` | Rewritten |
| Shared stylesheet | `01 — Core Lessons/git-styles.css` | Untouched |
| Practice arcade | `02 — Practice & Challenges/interactive-git-challenges.html` | Untouched, not reviewed |
| Basic interview bank | `03 — Interview Prep/1. GitGithubBasic.js` | Untouched; 100 entries loaded and counted |
| Advanced interview bank | `03 — Interview Prep/2. GitGithubAdvanced.js` | Untouched; 100 entries loaded and counted |
| Module README | `README.md` | Rewritten |
| Coverage audit | `AUDIT.md` | Rewritten |
| Project brief | `PROJECT.md` | Added |

## Lesson inventory

| Lesson | File | Sections | Lab/script |
|---|---|---|---|
| 1 | `1. gitInternalsDagSnapshotsBlobsTreesAndCommits.html` | 10 | Object graph simulator, script preserved |
| 2 | `2. dailyWorkflowStatusAddCommitDiffLogAndIgnore.html` | 10 | Staging and ignore simulator, script preserved |
| 3 | `3. branchingSwitchingDetachedHeadAndWorktrees.html` | 8 | Branch and detached HEAD simulator, script preserved |
| 4 | `4. mergingRebasingCherryPickAndConflictResolution.html` | 10 | Merge/rebase visualizer, script preserved |
| 5 | `5. undoingSafelyRestoreResetRevertStashAndReflog.html` | 10 | Undo decision tool, script preserved |
| 6 | `6. remotesFetchPullPushAndForceWithLease.html` | 10 | Remote sync simulator, script preserved |
| 7 | `7. debuggingWithGitBlameLogSearchAndBisect.html` | 10 | Bisect simulator, script preserved |
| 8 | `8. githubCollaborationPrsCodeReviewsBranchProtectionAndIssues.html` | 10 | PR policy selector, script preserved |
| 9 | `9. githubActionsCiCdHooksAndReleaseAutomation.html` | 9 | Actions workflow builder, script preserved |
| 10 | `10. gitSecuritySignedCommitsSecretLeakRemediationAndLargeRepos.html` | 9 | Secret leak drill, script preserved |

"Sections" includes the demonstration, failure modes, references, and review questions sections.

## Claims corrected or qualified

| Lesson | Correction |
|---|---|
| 1 | Removed the claim that changing one object "breaks every parent hash up the chain". Parents store hashes of their tree and parents; those hashes are not recomputed retroactively. The lesson now explains content addressing, `git fsck`, and what tamper evidence does and does not guarantee. |
| 1 | Qualified the 41-byte ref description by repository format, and distinguished snapshot semantics from packfile delta compression. |
| 2 | Clarified that `.gitignore` affects untracked files only; that `git rm --cached` keeps the file but not history; and that untracking a leaked secret is not remediation. Documented the parent-directory limitation on negation rules. Replaced a Unix-only untracked-file diff example with `git add -N`. |
| 3 | Restricted the "41-byte branch" statement to loose SHA-1 ref files and named packed-refs, reftable, and SHA-256 as counterexamples. |
| 4 | Restated the rebase safety rule in terms of who depends on the commits, not merely whether they were pushed. Added the rebase-specific meaning of `--ours` and `--theirs`, the graph consequence of squash merges, and the merge-parent requirement for cherry-picking a merge commit. |
| 5 | Documented exactly which trees each reset mode changes, that uncommitted content is not recoverable from the reflog, the default reflog expiry periods and `gc --prune` caveat, the long-term effect of reverting a merge, and that stashes are local. |
| 6 | Distinguished fetch (objects and remote-tracking refs, no working-tree change) from pull (fetch plus integration). Documented the need to configure `pull.ff` or `pull.rebase`, the correct response to a rejected push, and the limits of `--force-with-lease` and `--force-if-includes`. |
| 7 | Corrected the `-S` versus `-G` distinction, the `git bisect run` exit-code contract, the skip ambiguity, and the requirement to reset a bisect session. Documented blame options and the ignore-revs convention. |
| 8 | Removed the unsourced claim about "research across thousands of teams" and replaced it with a reviewability rationale. Documented `CODEOWNERS` lookup order and write-access requirement, signature preservation by merge method, merge queue cost, and the default-branch condition for closing keywords. |
| 9 | Documented that client hooks are bypassable, that GitHub.com does not provide custom server-side hooks, the `pull_request` versus `pull_request_target` trust boundary, expression injection through `run`, SHA pinning, OIDC trust claims, and tag push behavior. |
| 10 | Stated that signing proves key possession and integrity but not review or safety; ordered the leak response with rotation first; documented `git filter-repo` prerequisites and force-push coordination; added plan-availability caveats for push protection and trade-offs for LFS and partial clones. |

## Checks performed

1. **Assembly checks.** Each rewritten lesson was assembled from authored prose plus the preserved lab markup and `<script>` block. The assembler rejected a lesson unless it contained exactly one doctype, one `<html lang="en">`, one `</body>`, one `</html>`, one `<script>`/`</script>` pair, balanced `<section>` tags, the lesson's lab title id, and every `getElementById` target used by its script.
2. **Structure and voice scan.** Visible text was extracted after removing scripts and tags and scanned for the banned terms in `CONTENT_STANDARD.md` (`let's`, `powerful`, `seamless`, `superpower`, `world-class`, `game-changing`, `revolutionary`, `effortless`, `zero-config`, `welcome`, `you asked`) and for exclamation marks.
3. **Counts.** Every lesson has one `<h1>`, a contiguous numbered section sequence, a References section, and a Review questions section with 8 items (see the result table below).
4. **Runtime checks.** `git hash-object` was used to confirm the example hash `d670460b4b4aece5915caf5c68d12f560a9fe3e4` for `test content\n`, `git switch -` was confirmed, and a loose SHA-1 ref file was measured at 41 bytes with Git 2.56.0.windows.4.
5. **Interview banks.** Both JavaScript banks were loaded with Node.js and returned 100 entries each, with the first IDs at 1 and 101.

### Result summary

| Lesson | Exclamation marks in visible text | Banned terms | References | Review questions |
|---|---|---|---|---|
| 1 | 0 | none | 8 | 8 |
| 2 | 6 (all the literal `!` in Conventional Commits syntax) | none | 9 | 8 |
| 3 | 0 | none | 7 | 8 |
| 4 | 0 | none | 7 | 8 |
| 5 | 0 | none | 9 | 8 |
| 6 | 0 | none | 7 | 8 |
| 7 | 0 | none | 8 | 8 |
| 8 | 0 | none | 7 | 8 |
| 9 | 0 | none | 10 | 8 |
| 10 | 0 | none | 11 | 8 |

## Not verified

- **Browser rendering and interaction.** No browser automation was used. The simulators' scripts and DOM ids are unchanged, and the script-to-DOM reference check passes, but their rendered behavior, responsive layout, and accessibility were not re-tested.
- **External links.** No link crawl was run. The references point to stable Git and GitHub documentation paths, but pages can move.
- **Platform integration.** The platform build, `content-index.json`, and the module test suite were explicitly out of scope for this pass.
- **Practice arcade and interview banks.** They were not rewritten. Their explanations may still use the older phrasing or contain claims that this audit corrected in the lessons.
- **GitHub plan behavior.** Secret scanning, push protection, and advanced ruleset options depend on the repository's plan and visibility; the lesson points to current documentation instead of asserting universal availability.

## Known risks

1. Command output in examples is illustrative. Placeholder hashes and abbreviated output are marked as such, but exact output varies by Git version and configuration.
2. Git's `pull` defaults and warnings have changed across releases; the lesson recommends explicit configuration, which is stable advice but not a description of every version's default.
3. Signing behavior differs between SSH and OpenPGP and between local Git and GitHub's merge methods. The lesson states the boundary, but a team must verify its own toolchain.
4. The practice arcade and interview banks are now the least-aligned parts of the module. A future pass should reconcile them with the corrected lessons.
5. No global find/replace or regex rewrite was applied to lesson HTML. Prose was authored directly; preserved lab fragments were inserted at exact boundaries, and lab headings and a few control labels were edited intentionally.
