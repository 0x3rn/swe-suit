# Module 06 — Git & GitHub

A 100% plain-English, zero-setup, offline-ready learning hub for mastering **Git** from its internal object database up through **GitHub** team collaboration, hardened CI/CD automation, and production security.

## Quick Start (Zero Setup!)

1. Double-click **`index.html`** in this folder to open the interactive visual hub in any browser (Chrome, Edge, Firefox, Safari).
2. Work through **Lessons 1–10** in order—every lesson includes diagrams, comparison tables, production warnings, and an interactive in-browser simulator.
3. Reinforce your reflexes in **`02 — Practice & Challenges/interactive-git-challenges.html`** (20-Question Mastery Quiz, 10-Level Git Disaster Recovery Hunt, and Exact Git Command Generator).
4. Drill technical interviews using the **200 structured Q&As** in `03 — Interview Prep/`.

---

## Learning Path (10 Core Lessons)

| # | Lesson | Core Topics & Interactive Simulator |
|---|---|---|
| 01 | `1. gitInternalsDagSnapshotsBlobsTreesAndCommits.html` | Snapshots vs diffs, `.git/objects` (blobs, trees, commits, annotated tags), SHA-1/SHA-256, `HEAD`, Three Trees + **Three-Tree & Object Graph Visualizer** |
| 02 | `2. dailyWorkflowStatusAddCommitDiffLogAndIgnore.html` | `git status`, `git add -p`, `git diff` vs `--staged`, Conventional/atomic commits, `.gitignore` + `git rm --cached`, `.gitattributes` + **Staging & `.gitignore` Simulator** |
| 03 | `3. branchingSwitchingDetachedHeadAndWorktrees.html` | 41-byte branch pointers, `git switch`/`git restore`, Detached `HEAD` rescue, `git worktree` + **Branch Pointer & Detached HEAD Visualizer** |
| 04 | `4. mergingRebasingCherryPickAndConflictResolution.html` | Fast-forward vs 3-way vs squash, `git rebase` & `rebase -i`, Golden Rule of Rebasing, conflict markers (`zdiff3`), `rerere`, `cherry-pick` + **Merge vs Rebase History Visualizer** |
| 05 | `5. undoingSafelyRestoreResetRevertStashAndReflog.html` | `git restore`, `reset --soft/--mixed/--hard`, safe `git revert`, `stash push -u`, 30-day `git reflog` + **"How Do I Undo This?" Decision Tool** |
| 06 | `6. remotesFetchPullPushAndForceWithLease.html` | `origin`, `origin/main` tracking refs, `fetch` vs `pull --rebase`, `push -u`, `--force-with-lease`, fork/upstream sync + **Remote Sync & Force-Push Safety Simulator** |
| 07 | `7. debuggingWithGitBlameLogSearchAndBisect.html` | `log --oneline --graph`, pickaxe `log -S`/`-G`, function history `log -L`, `blame -w -C`, `git bisect` & `bisect run` + **`git bisect` Binary Search Simulator** |
| 08 | `8. githubCollaborationPrsCodeReviewsBranchProtectionAndIssues.html` | Small focused PRs, Draft PRs, `CODEOWNERS`, Repository Rulesets, Merge Queues, Merge vs Squash vs Rebase policies, Issues & Projects + **PR Strategy & Merge Policy Selector** |
| 09 | `9. githubActionsCiCdHooksAndReleaseAutomation.html` | Workflow YAML (`on`, `jobs`, `steps`, `uses`, `run`, `needs`, `matrix`), dep caching, OIDC, full-SHA Action pinning, Husky hooks, semantic Releases + **GitHub Actions YAML Builder** |
| 10 | `10. gitSecuritySignedCommitsSecretLeakRemediationAndLargeRepos.html` | SSH `ed25519` commit signing (`Verified`), Push Protection, Revoke-first + `git-filter-repo`, Git LFS, shallow/partial/sparse clones + **Secret Leak Incident Response Simulator** |

---

## Using the Interview Prep Banks Locally (Node.js)

Both JavaScript question banks export clean arrays of `{ id, topic, question, answer }` objects with zero external dependencies:

```powershell
node -e "const b = require('./03 — Interview Prep/1. GitGithubBasic.js'); console.log('Basic Q&As:', b.length, b[0]);"
node -e "const a = require('./03 — Interview Prep/2. GitGithubAdvanced.js'); console.log('Advanced Q&As:', a.length, a[0]);"
```

---

## Folder Structure

```text
06 — Git & GitHub/
├── index.html
├── README.md
├── AUDIT.md
├── 01 — Core Lessons/
│   ├── git-styles.css
│   └── 1. ...html  through  10. ...html
├── 02 — Practice & Challenges/
│   └── interactive-git-challenges.html
└── 03 — Interview Prep/
    ├── 1. GitGithubBasic.js        (IDs 1–100)
    └── 2. GitGithubAdvanced.js     (IDs 101–200)
```
