# Module 06 — Git & GitHub

This module teaches Git from its object model through GitHub collaboration, automation, and security. It is a static, offline-readable set of HTML lessons with in-browser simulators, plus a practice arcade and two interview question banks.

## How to study

1. Open `index.html` in a browser. The module requires no server and no build step.
2. Read Lessons 1–10 in order. Each lesson states its scope, defines the terms it introduces, and ends with references and review questions.
3. Run the simulator in each lesson after reading its relevant section. The simulators model state transitions; they do not execute Git.
4. Use `02 — Practice & Challenges/interactive-git-challenges.html` for graded practice.
5. Use the two files in `03 — Interview Prep/` for question drilling. Each exports an array of `{ id, topic, question, answer }` objects.

The interview banks can be loaded with Node.js:

```powershell
node -e "const b = require('./03 — Interview Prep/1. GitGithubBasic.js'); console.log(b.length, b[0].id);"
node -e "const a = require('./03 — Interview Prep/2. GitGithubAdvanced.js'); console.log(a.length, a[0].id);"
```

Both currently return 100 entries, with IDs starting at 1 and 101 respectively.

## Prerequisites

- A terminal and a text editor.
- Git 2.28 or later. The lessons use `git switch` and `git restore` (Git 2.23) and `git init -b` (Git 2.28); later lessons mention options added in later releases.
- A GitHub account for Lessons 8–10. Lessons 1–7 use local repositories only.

No prior Git knowledge is assumed.

## Lesson map

| # | File | Focus |
|---|---|---|
| 01 | `01 — Core Lessons/1. gitInternalsDagSnapshotsBlobsTreesAndCommits.html` | Objects, content addressing, the commit DAG, refs, `HEAD`, the three trees |
| 02 | `01 — Core Lessons/2. dailyWorkflowStatusAddCommitDiffLogAndIgnore.html` | `status`, `diff`, hunk staging, commit messages, ignore and attribute rules |
| 03 | `01 — Core Lessons/3. branchingSwitchingDetachedHeadAndWorktrees.html` | Branch refs, detached `HEAD`, `switch`/`restore`, linked worktrees |
| 04 | `01 — Core Lessons/4. mergingRebasingCherryPickAndConflictResolution.html` | Fast-forward, three-way, squash, rebase, rewrite safety, conflicts, cherry-pick |
| 05 | `01 — Core Lessons/5. undoingSafelyRestoreResetRevertStashAndReflog.html` | `restore`, `reset` modes, `revert`, `stash`, `reflog` |
| 06 | `01 — Core Lessons/6. remotesFetchPullPushAndForceWithLease.html` | Remotes, tracking refs, fetch/pull/push, force-with-lease, forks |
| 07 | `01 — Core Lessons/7. debuggingWithGitBlameLogSearchAndBisect.html` | Log queries, pickaxe, `-L`, blame, `git bisect` |
| 08 | `01 — Core Lessons/8. githubCollaborationPrsCodeReviewsBranchProtectionAndIssues.html` | Pull requests, reviews, `CODEOWNERS`, merge methods, rulesets, issues |
| 09 | `01 — Core Lessons/9. githubActionsCiCdHooksAndReleaseAutomation.html` | Hooks, Actions, permissions, OIDC, tag and release conventions |
| 10 | `01 — Core Lessons/10. gitSecuritySignedCommitsSecretLeakRemediationAndLargeRepos.html` | Signing, secret scanning and response, LFS, partial and sparse clones |

## What this rewrite changed

Rewritten in this pass:

- all ten lessons in `01 — Core Lessons/`;
- `index.html`;
- this README;
- `AUDIT.md`;
- added `PROJECT.md`.

Unchanged in this pass:

- `01 — Core Lessons/git-styles.css`;
- `02 — Practice & Challenges/interactive-git-challenges.html`;
- `03 — Interview Prep/1. GitGithubBasic.js` and `2. GitGithubAdvanced.js`.

## Verification status

The following checks were run after the rewrite:

- every lesson and `index.html` starts with `<!DOCTYPE html>`, declares `lang="en"`, and ends with `</body></html>`;
- section tags and closing tags balance, and each lesson has exactly one `<h1>` and one inline `<script>`;
- every `getElementById` target referenced by each lesson's script exists in that lesson's HTML;
- each lesson has a References section with 7–11 entries and a Review questions section with 8 items;
- visible lesson text was scanned for banned marketing and tutorial language; the only exclamation marks in the module's lesson text are the literal `!` character in Conventional Commits syntax.

Not run in this pass:

- browser rendering or interaction tests for the simulators;
- an exhaustive external link check;
- the platform build, content index, or test suite, which were explicitly out of scope;
- a review of the practice arcade or the interview banks.

The simulators were preserved at the script level: their DOM ids and control attributes are unchanged, and the script-to-DOM check above passes. Their visual behavior has not been re-tested in a browser.

## Scope and limitations

Coverage is scoped to using Git and GitHub as a developer, checked against the Git 2.56 reference manual and the GitHub Docs pages cited in each lesson. Deliberately out of scope: Git server administration and protocol internals, submodules and subtrees, `git am` and email-patch workflows, `git svn`, custom diff and merge drivers, and self-hosted Actions runner operations.

Defaults and plan availability change between releases. Each lesson cites the documentation it relies on. Verify current behavior before encoding it in automation.

## Folder structure

```text
06 — Git & GitHub/
├── index.html
├── README.md
├── AUDIT.md
├── PROJECT.md
├── 01 — Core Lessons/
│   ├── git-styles.css
│   └── 1. ...html through 10. ...html
├── 02 — Practice & Challenges/
│   └── interactive-git-challenges.html
└── 03 — Interview Prep/
    ├── 1. GitGithubBasic.js        (IDs 1–100)
    └── 2. GitGithubAdvanced.js     (IDs 101–200)
```
