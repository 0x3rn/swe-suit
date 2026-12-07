# Module 06 Project — A repository with a defensible history

## Context

The exercises in this module teach individual commands. This project asks for one small repository whose history and configuration demonstrate the workflow as a whole: atomic commits, a reviewable feature branch, a resolved conflict, a recovery from a destructive mistake, an annotated release tag, and a least-privilege CI workflow.

The project is local. A GitHub remote is optional; the parts that require GitHub are marked.

## Functional requirements

1. Create a repository named `git-workflow-lab` with an initial commit on `main`.
2. The repository contains:
   - `README.md`, with a short purpose statement and the commands used to run the code;
   - `app/cart.js`, exporting a function that computes the total of a list of `{ price, quantity }` items;
   - `app/cart.test.js`, with tests that pass;
   - `.gitignore`, ignoring at least `dist/`, `*.log`, and `.env`;
   - `.gitattributes`, containing `* text=auto eol=lf`.
3. Make at least five commits. Every non-merge commit uses a Conventional Commit subject (`type(scope): description` or `type: description`), and at least two commits include a body that explains why the change was made. No commit mixes unrelated files.
4. Create a branch `feat/checkout` with two commits that add a checkout function and its test. Merge it into `main` with a merge commit (`git merge --no-ff feat/checkout`) so that the integration point is visible.
5. Create a branch `fix/conflict` that edits the same line of `app/cart.js` as `main`. Merge it into `main`, resolve the conflict by hand, and commit the resolution. The final file must contain no conflict markers.
6. Create an annotated tag `v1.0.0` on `main` with a message.
7. Perform a recovery exercise: make two commits on a temporary branch, run `git reset --hard HEAD~1`, then recover the discarded commit through `git reflog` and create a branch named `recovery/proof` at the recovered commit. Keep the recovery branch.
8. Add `.github/workflows/ci.yml` with:
   - a `pull_request` and a `push` trigger for `main`;
   - an explicit top-level `permissions` block granting only `contents: read`;
   - one `test` job that runs `npm ci` and `npm test`;
   - every `uses:` entry pinned to a full 40-character commit SHA.
9. Do not commit any secret. `.env` must be ignored and untracked, and no tracked file may contain a live-looking key.

## Constraints

- Do not use `git push --force` or `git push --force-with-lease` against `main`, and do not rewrite the history of `main` after step 6.
- Do not use `git reset --hard` on a branch that contains work you have not committed.
- Do not disable branch protection or hooks to make a check pass.
- Do not commit `.env`, credentials, private keys, or generated build output.
- The project must remain readable: no commit subject longer than 72 characters, and every commit must leave the tests passing.

## Starter steps

```bash
mkdir git-workflow-lab && cd git-workflow-lab
git init -b main
npm init -y
mkdir app
# add app/cart.js and app/cart.test.js, set "test" in package.json
git add README.md app/cart.js app/cart.test.js package.json
git commit -m "chore: initialise cart module"
# continue with the requirements
```

The acceptance checks below are written for a POSIX shell and Git 2.28 or later. Run them from the repository root. Each command prints a value or exits with a status; the expected result is stated with the command.

## Acceptance criteria

| ID | Criterion | Check | Expected |
|---|---|---|---|
| AC1 | Repository is a working tree with history | `git rev-parse --is-inside-work-tree && git rev-list --count HEAD` | `true` and a count of at least 5 |
| AC2 | Commit subjects follow the convention | `git log --no-merges --format=%s \| grep -Ev '^(feat\|fix\|docs\|refactor\|test\|chore)(\([^)]+\))?!?: .+'` | no output |
| AC3 | No subject exceeds 72 characters | `git log --format=%s \| awk 'length > 72'` | no output |
| AC4 | A visible merge commit records the feature | `git log --merges --format=%s \| grep -F "Merge branch 'feat/checkout'"` | at least one matching line |
| AC5 | The recovery branch exists and contains the recovered commit | `git rev-parse --verify recovery/proof` | a commit hash and exit status 0 |
| AC6 | The tag is annotated | `git cat-file -t v1.0.0` | `tag` |
| AC7 | Ignore rules are effective | `git check-ignore -v dist/app.log` and `git ls-files .env` | a matching rule for the first; no output for the second |
| AC8 | No conflict markers remain in source files | `git grep -nE '^(<<<<<<<\|=======\|>>>>>>>)' -- '*.js' '*.md'` | no output |
| AC9 | The workflow grants least privilege and pins actions | `grep -q 'permissions:' .github/workflows/ci.yml && ! grep -E 'uses: [^#]+@(v[0-9]+\|main\|master)$' .github/workflows/ci.yml` | exit status 0 |
| AC10 | No live-looking secret is tracked | `git grep -nE '(sk_live_[A-Za-z0-9]+\|AKIA[0-9A-Z]{16}\|-----BEGIN [A-Z ]*PRIVATE KEY-----)' -- . ':!*.md'` | no output |
| AC11 | The object database is intact | `git fsck --no-dangling` | exit status 0 |

Notes on the checks:

- AC3 uses `awk`; on Windows, run it under Git Bash, WSL, or replace it with a PowerShell equivalent.
- AC9 is a structural check, not a YAML parser. A CI job should additionally parse the workflow file with a YAML parser before relying on it.
- AC10 is a narrow pattern check. It does not replace a real secret scanner.
- AC11 reports dangling objects as `--no-dangling` only checks reachable integrity; unreachable objects from the recovery exercise are acceptable.

## Rubric

| Criterion | Requirement | Lessons |
|---|---|---|
| Object model | Can explain the blob, tree, and commit behind `HEAD`, and name the three trees | 1 |
| Commit quality | Subjects follow the convention; each commit is atomic and leaves tests passing | 2 |
| Branching | Feature and fix branches exist; `HEAD` is never left detached at the end | 3 |
| Integration | Merge commit is present; conflict is resolved without markers; no shared history rewritten | 4 |
| Recovery | `recovery/proof` contains the commit discarded by `reset --hard` | 5 |
| Remotes | If a remote is used, the branch is pushed with `-u`; no force-push to `main` | 6 |
| Debugging | Can locate the conflicting line with `git log -L` or `git blame` | 7 |
| Reviewability | History is small enough to review; PR description states why and how it was tested (if GitHub is used) | 8 |
| Automation | Workflow uses `pull_request`, least-privilege permissions, and SHA-pinned actions | 9 |
| Security | No tracked secret; recovery and rewrite commands were used on local branches only | 10 |

## Definition of done

- All acceptance criteria pass locally.
- `git log --graph --oneline --all` shows the feature merge and the recovery branch.
- `git status` is clean.
- The learner can explain, for each command used, which of the three trees changed and whether history was rewritten.
