/**
 * Module 06 — Git & GitHub
 * Basic & Core Interview Prep Bank (Questions 1–100)
 * Zero dependencies — run `node -e "console.log(require('./1. GitGithubBasic.js').length)"` to inspect.
 */

const gitGithubBasicQA = [
  {
    id: 1,
    topic: "Git Internals",
    question: "What is the fundamental difference between Git and GitHub?",
    answer: "Git is a free, open-source distributed version control system that runs locally on your computer to track project snapshots. GitHub is a cloud hosting platform built around Git that adds Pull Requests, code reviews, Issues, branch protection rulesets, security scanning, and GitHub Actions CI/CD."
  },
  {
    id: 2,
    topic: "Git Internals",
    question: "Does Git conceptually store file diffs (deltas) or full project snapshots?",
    answer: "Git conceptually stores full snapshots of the entire project on every commit. For efficiency, if a file has not changed since the previous commit, Git does not copy it again—it simply points to the existing identical blob object in `.git/objects`."
  },
  {
    id: 3,
    topic: "Git Internals",
    question: "What are the 4 Git object types stored inside `.git/objects`?",
    answer: "The 4 object types are: (1) `blob` (raw file contents only), (2) `tree` (directory listings mapping filenames and modes to blobs and sub-trees), (3) `commit` (pointer to a root tree, parent commit(s), author/committer metadata, and message), and (4) `tag` (annotated tag object with tagger, date, message, and optional signature)."
  },
  {
    id: 4,
    topic: "Git Internals",
    question: "Does a Git `blob` object store the file's name?",
    answer: "No. A `blob` stores only the raw bytes of the file (plus a tiny `'blob <size>\\0'` header when hashing). Filenames and file permissions live in `tree` objects. That is why two files in different folders with identical content share a single deduplicated blob."
  },
  {
    id: 5,
    topic: "Git Internals",
    question: "What does it mean that Git is a 'content-addressable' filesystem?",
    answer: "Every object is addressed (keyed) by the cryptographic hash (SHA-1 or SHA-256) of its header and exact bytes. Identical content always produces the same key, and changing even a single bit changes the hash—giving automatic deduplication and tamper detection."
  },
  {
    id: 6,
    topic: "Git Internals",
    question: "Why is Git's commit history called a DAG (Directed Acyclic Graph)?",
    answer: "It is Directed because each commit points backward to its parent commit(s), Acyclic because a commit's hash depends on its parents so cycles are mathematically impossible, and a Graph because branches can diverge and rejoin through multi-parent merge commits."
  },
  {
    id: 7,
    topic: "Git Internals",
    question: "What are the 'Three Trees' (three areas) in Git?",
    answer: "(1) Working Tree (the actual files you edit on disk), (2) Staging Area / Index (`.git/index`, the snapshot you are assembling for the next commit), and (3) Repository / HEAD (the permanent committed history inside `.git/objects`)."
  },
  {
    id: 8,
    topic: "Git Internals",
    question: "What is `HEAD` in Git?",
    answer: "`HEAD` is a tiny file (`.git/HEAD`) pointing to your current checkout position. Normally it is a symbolic reference like `ref: refs/heads/main`. If you check out a commit hash directly, `HEAD` holds that raw hash—known as Detached HEAD state."
  },
  {
    id: 9,
    topic: "Git Internals",
    question: "What is the difference between `Author` and `Committer` in a Git commit?",
    answer: "`Author` is the person who originally wrote the code and when they wrote it. `Committer` is the person who last applied or rewrote that commit into history (for example, during a rebase, cherry-pick, or patch apply)."
  },
  {
    id: 10,
    topic: "Git Internals",
    question: "What does `git init` create in a directory?",
    answer: "It creates a hidden `.git/` directory containing `objects/` (the object database), `refs/` (branches and tags), `HEAD`, `config`, `hooks/`, and `info/exclude`. Removing `.git/` turns the folder back into a plain unversioned directory."
  },
  {
    id: 11,
    topic: "Daily Workflow",
    question: "What does `git status` tell you?",
    answer: "It reports your current branch, how far ahead/behind your upstream tracking branch you are, changes staged for the next commit (Index vs HEAD), unstaged modifications (Working Tree vs Index), and untracked files."
  },
  {
    id: 12,
    topic: "Daily Workflow",
    question: "What is the exact difference between `git diff` and `git diff --staged`?",
    answer: "`git diff` shows unstaged changes (Working Tree compared to Staging Area). `git diff --staged` (synonym: `git diff --cached`) shows staged changes ready to be committed (Staging Area compared to HEAD)."
  },
  {
    id: 13,
    topic: "Daily Workflow",
    question: "Why is `git add -p` (patch staging) often better than `git add .`?",
    answer: "`git add -p` lets you inspect and stage individual hunks (`y` stage, `n` skip, `s` split) rather than blindly adding everything. It prevents accidental commits of debug logs or secrets and lets you split mixed edits into clean atomic commits."
  },
  {
    id: 14,
    topic: "Daily Workflow",
    question: "What is an atomic commit and why do teams value it?",
    answer: "An atomic commit contains one single, self-contained logical change and leaves the codebase building and passing tests. Atomic commits make code review easier, make `git bisect` accurate, and let you run `git revert` on a single bug without rolling back unrelated features."
  },
  {
    id: 15,
    topic: "Daily Workflow",
    question: "What is the Conventional Commits specification?",
    answer: "A standardized commit message format: `<type>(<optional scope>): <description>` (e.g., `feat(auth): add passkey login`, `fix(cart): prevent negative qty`, `feat!: breaking change`). It keeps history readable and enables automated changelogs and Semantic Versioning."
  },
  {
    id: 16,
    topic: "Daily Workflow",
    question: "What is a `.gitignore` file used for?",
    answer: "`.gitignore` lists glob patterns for untracked files and folders (like `node_modules/`, `dist/`, `.env`, `*.log`) that Git should ignore so they do not clutter `git status` or get committed accidentally."
  },
  {
    id: 17,
    topic: "Daily Workflow",
    question: "Why does adding a file to `.gitignore` fail to ignore it if it was already committed?",
    answer: "`.gitignore` only applies to untracked files. Once a file is in `.git/index`, Git keeps tracking it until you explicitly remove it from the index with `git rm --cached <file>` and commit that change."
  },
  {
    id: 18,
    topic: "Daily Workflow",
    question: "What is the difference between `git rm file` and `git rm --cached file`?",
    answer: "`git rm file` deletes the file from BOTH the Staging Area and your disk (Working Tree). `git rm --cached file` removes it from Git tracking (Staging Area) ONLY while keeping the physical file safely on your disk."
  },
  {
    id: 19,
    topic: "Daily Workflow",
    question: "How does `!` negation work inside `.gitignore`?",
    answer: "A leading `!` re-includes a file that matched an earlier ignore rule (for example, `*.log` followed by `!audit.log`). Note that Git cannot re-include a file if its parent directory was already ignored."
  },
  {
    id: 20,
    topic: "Daily Workflow",
    question: "Where should you put personal ignore rules that should NOT be committed to the shared repo?",
    answer: "Put repo-specific personal ignores in `.git/info/exclude`, or machine-wide personal ignores (like `.DS_Store` or IDE files) in a global file configured via `git config --global core.excludesfile ~/.gitignore_global`."
  },
  {
    id: 21,
    topic: "Daily Workflow",
    question: "What problem does `.gitattributes` solve for cross-platform teams?",
    answer: "It enforces consistent line endings (LF vs CRLF) and binary file handling across Windows, macOS, and Linux inside the repository itself (e.g., `* text=auto eol=lf` and `*.png binary`), preventing noisy full-file newline diffs and broken Linux shell scripts."
  },
  {
    id: 22,
    topic: "Daily Workflow",
    question: "How do you view a compact commit log with one commit per line?",
    answer: "Run `git log --oneline` (often combined with `-n 10` to limit output, or `--graph --decorate --all` to visualize branch topology)."
  },
  {
    id: 23,
    topic: "Daily Workflow",
    question: "What does `git show <commit>` display?",
    answer: "It prints the commit's metadata (author, date, message) together with the full unified diff introduced by that specific commit."
  },
  {
    id: 24,
    topic: "Daily Workflow",
    question: "Does Git track empty directories?",
    answer: "No. Git tracks file content (blobs) inside trees, so an empty folder has no entries to record. The standard convention if you need an empty directory to exist in clones is placing a tiny placeholder file like `.gitkeep` inside it."
  },
  {
    id: 25,
    topic: "Daily Workflow",
    question: "What does `git commit -a -m '...'` (`-am`) do—and what does it miss?",
    answer: "`-a` automatically stages modifications and deletions of ALREADY-tracked files before committing, skipping `git add`. However, it NEVER stages brand-new untracked files—you still need `git add` for those."
  },
  {
    id: 26,
    topic: "Branching",
    question: "What is a Git branch under the hood?",
    answer: "A branch is simply a movable 41-byte plain-text file inside `.git/refs/heads/` storing a 40-character SHA-1 commit hash plus a newline. Creating a branch does not duplicate any project files."
  },
  {
    id: 27,
    topic: "Branching",
    question: "Why were `git switch` and `git restore` introduced in Git 2.23?",
    answer: "Legacy `git checkout` was dangerously overloaded—it both switched branches AND discarded uncommitted file edits. Splitting it into `git switch` (branches) and `git restore` (files) makes intent unambiguous and safer."
  },
  {
    id: 28,
    topic: "Branching",
    question: "How do you create and immediately switch to a new branch using modern Git?",
    answer: "Run `git switch -c <new-branch-name>` (the legacy equivalent is `git checkout -b <new-branch-name>`)."
  },
  {
    id: 29,
    topic: "Branching",
    question: "How do you quickly jump back to the previous branch you were just on?",
    answer: "Run `git switch -` (just like `cd -` in the shell!)."
  },
  {
    id: 30,
    topic: "Branching",
    question: "What is the difference between `git branch -d` and `git branch -D`?",
    answer: "`git branch -d <name>` is a safe delete: Git refuses if the branch has unmerged commits. `git branch -D <name>` force-deletes the branch pointer even if its commits have not been merged."
  },
  {
    id: 31,
    topic: "Branching",
    question: "How do you rename a local branch?",
    answer: "If you are currently on the branch, run `git branch -m <new-name>`. To rename another branch without switching to it, run `git branch -m <old-name> <new-name>`."
  },
  {
    id: 32,
    topic: "Branching",
    question: "What is 'Detached HEAD' state?",
    answer: "Detached HEAD means `.git/HEAD` points directly to a specific commit hash instead of a branch ref (for example after `git switch --detach <hash>` or checking out a tag). Any new commits you make while detached are not attached to a branch."
  },
  {
    id: 33,
    topic: "Branching",
    question: "How do you save commits you accidentally made while in Detached HEAD state?",
    answer: "Before switching away, run `git switch -c <new-branch-name>` to attach a new branch right at your current detached commit. If you already switched away, find the hash in `git reflog` and run `git switch -c <new-branch-name> <hash>`."
  },
  {
    id: 34,
    topic: "Branching",
    question: "What is `git worktree` and when is it useful?",
    answer: "`git worktree` lets you check out multiple branches simultaneously in separate sibling folders on your disk while sharing one `.git` repository database—ideal for fixing an urgent hotfix or reviewing a PR without stashing dirty work."
  },
  {
    id: 35,
    topic: "Branching",
    question: "Can you check out the exact same branch in two `git worktree` directories at the same time?",
    answer: "No. Git prevents checking out the same branch in two active worktrees to avoid conflicting updates to the same branch pointer."
  },
  {
    id: 36,
    topic: "Merging & Rebasing",
    question: "When does a Fast-Forward merge happen?",
    answer: "A fast-forward merge occurs when the target branch (e.g., `main`) has received zero new commits since the feature branch diverged. Git creates no merge commit and simply slides the `main` pointer forward to the feature branch's tip."
  },
  {
    id: 37,
    topic: "Merging & Rebasing",
    question: "What is a 3-way merge in Git?",
    answer: "When two branches have diverged (both have new commits), Git locates their common ancestor (the merge base), compares both branch tips against that base, integrates changes, and creates a new merge commit with two parent pointers."
  },
  {
    id: 38,
    topic: "Merging & Rebasing",
    question: "What does `git merge --no-ff <branch>` do?",
    answer: "It forces Git to create a true 2-parent merge commit even when a fast-forward was possible, preserving an explicit visual bubble showing that those commits belonged to a feature branch."
  },
  {
    id: 39,
    topic: "Merging & Rebasing",
    question: "What does `git merge --squash <branch>` do?",
    answer: "It stages the combined diff of all commits from `<branch>` into your working tree/index without creating a merge commit or recording `<branch>` as a second parent. When you run `git commit`, all feature work lands as 1 single commit."
  },
  {
    id: 40,
    topic: "Merging & Rebasing",
    question: "How does `git rebase` differ from `git merge`?",
    answer: "`git merge` preserves both diverged timelines and joins them with a merge commit. `git rebase` replays your branch's commits one by one onto a new base commit, producing a straight linear history with brand-new commit hashes."
  },
  {
    id: 41,
    topic: "Merging & Rebasing",
    question: "Why does rebasing change commit SHA hashes?",
    answer: "A commit's SHA hash is calculated from its tree, message, timestamps, AND its parent commit hash. Changing a commit's parent (replaying it onto a new base) mathematically guarantees a brand-new commit hash."
  },
  {
    id: 42,
    topic: "Merging & Rebasing",
    question: "What is the Golden Rule of Rebasing?",
    answer: "Never rebase commits that exist on a shared/public branch (like `main` or a branch teammates have pulled). Rewriting shared commit hashes causes diverged histories and duplicate commits across the team."
  },
  {
    id: 43,
    topic: "Merging & Rebasing",
    question: "What is interactive rebase (`git rebase -i`) used for?",
    answer: "It lets you clean up private local commits before opening a PR: reordering commits, combining noisy commits (`squash` / `fixup`), editing commit messages (`reword`), splitting commits (`edit`), or dropping mistakes (`drop`)."
  },
  {
    id: 44,
    topic: "Merging & Rebasing",
    question: "What do the `<<<<<<<`, `=======`, and `>>>>>>>` markers mean in a merge conflict?",
    answer: "Lines between `<<<<<<< HEAD` and `=======` are from your current branch (where HEAD sits). Lines between `=======` and `>>>>>>> branch` are the incoming changes from the branch being merged or rebased. You pick/combine the right code and remove all marker lines."
  },
  {
    id: 45,
    topic: "Merging & Rebasing",
    question: "How do you cancel a merge or rebase halfway through if conflicts get messy?",
    answer: "Run `git merge --abort` (during a merge) or `git rebase --abort` (during a rebase) to safely restore your repository to its exact pre-operation state."
  },
  {
    id: 46,
    topic: "Merging & Rebasing",
    question: "What does `git cherry-pick <commit>` do?",
    answer: "It takes the patch introduced by one specific commit on another branch and applies it onto your current branch as a brand-new commit (with a new SHA). Useful for backporting a single hotfix without merging an entire branch."
  },
  {
    id: 47,
    topic: "Undoing & Recovery",
    question: "How do you unstage a file without losing your edits in the Working Tree?",
    answer: "Run `git restore --staged <file>` (legacy equivalent: `git reset HEAD <file>`)."
  },
  {
    id: 48,
    topic: "Undoing & Recovery",
    question: "How do you discard unstaged local edits in a tracked file?",
    answer: "Run `git restore <file>` (legacy: `git checkout -- <file>`). Warning: uncommitted changes are not stored in Git's commit history and cannot be recovered by `git reflog`."
  },
  {
    id: 49,
    topic: "Undoing & Recovery",
    question: "What is the difference between `git reset --soft`, `--mixed`, and `--hard`?",
    answer: "All three move the current branch/HEAD pointer to the target commit. `--soft` leaves the Staging Area and Working Tree untouched. `--mixed` (the default) resets the Staging Area but preserves Working Tree edits. `--hard` resets BOTH the Staging Area and Working Tree, wiping uncommitted tracked changes!"
  },
  {
    id: 50,
    topic: "Undoing & Recovery",
    question: "When should you use `git revert` instead of `git reset`?",
    answer: "Always use `git revert` when the commit you want to undo has ALREADY been pushed to a shared branch. `git revert` adds a new inverse commit on top of history instead of rewriting/erasing commits teammates rely on."
  },
  {
    id: 51,
    topic: "Undoing & Recovery",
    question: "How do you fix a typo in your most recent LOCAL (unpushed) commit message?",
    answer: "Run `git commit --amend -m \"corrected message\"`. Remember this creates a new commit hash, so only amend unpushed or private PR commits."
  },
  {
    id: 52,
    topic: "Undoing & Recovery",
    question: "How do you add a forgotten file to your most recent local commit without changing its message?",
    answer: "Stage the file with `git add <file>`, then run `git commit --amend --no-edit`."
  },
  {
    id: 53,
    topic: "Undoing & Recovery",
    question: "What does `git stash` do, and why should you pass `-u`?",
    answer: "`git stash` temporarily shelves dirty edits onto a stack and gives you a clean working tree. Passing `-u` (`--include-untracked`) ensures brand-new untracked files are stashed too instead of being left behind."
  },
  {
    id: 54,
    topic: "Undoing & Recovery",
    question: "What is the difference between `git stash pop` and `git stash apply`?",
    answer: "`git stash apply` reapplies the stashed changes to your working tree while keeping the stash saved on the stack. `git stash pop` reapplies the stash AND deletes it from the stack (if there are no conflicts)."
  },
  {
    id: 55,
    topic: "Undoing & Recovery",
    question: "What is `git reflog` and why is it called Git's safety net?",
    answer: "`git reflog` is a private local log of every commit `HEAD` has pointed to (commits, checkouts, resets, rebases). Even after an accidental `git reset --hard` or `git branch -D`, you can grab the old commit SHA from `git reflog` and recover it for ~30 days!"
  },
  {
    id: 56,
    topic: "Undoing & Recovery",
    question: "Can `git reflog` recover uncommitted edits that were wiped by `git reset --hard`?",
    answer: "No. `git reflog` only tracks commit hashes that `HEAD` pointed to. Edits that were never committed (or stashed) do not have a commit object in the reflog."
  },
  {
    id: 57,
    topic: "Undoing & Recovery",
    question: "What does `git clean -fd` do, and how should you preview it first?",
    answer: "`git clean -fd` permanently deletes all untracked files (`-f`) and untracked directories (`-d`). Always run a dry-run preview with `git clean -nd` first so you never delete important untracked files!"
  },
  {
    id: 58,
    topic: "Remotes & Syncing",
    question: "What is `origin` in Git?",
    answer: "`origin` is simply the default shorthand alias Git automatically assigns to the remote repository URL you cloned from. You can rename it or add multiple remotes (like `upstream`)."
  },
  {
    id: 59,
    topic: "Remotes & Syncing",
    question: "What is a remote-tracking branch like `origin/main`?",
    answer: "It is a local, read-only reference stored in `.git/refs/remotes/origin/main` recording the last known position of `main` on the `origin` server from your most recent fetch, pull, or push."
  },
  {
    id: 60,
    topic: "Remotes & Syncing",
    question: "What is the exact difference between `git fetch` and `git pull`?",
    answer: "`git fetch` safely downloads new commits from the remote and updates `origin/*` tracking refs ONLY, without touching your working tree or local branches. `git pull` runs `git fetch` AND immediately merges (or rebases with `--rebase`) those changes into your active branch."
  },
  {
    id: 61,
    topic: "Remotes & Syncing",
    question: "What does the `-u` flag do in `git push -u origin feat/login`?",
    answer: "`-u` (`--set-upstream`) links your local branch `feat/login` to `origin/feat/login` so that future `git push`, `git pull`, and `git status` commands know which remote branch to track without extra arguments."
  },
  {
    id: 62,
    topic: "Remotes & Syncing",
    question: "What does `git fetch --prune` (or `-p`) do?",
    answer: "It removes stale local remote-tracking refs (`origin/<deleted-branch>`) for branches that have already been deleted on the remote server."
  },
  {
    id: 63,
    topic: "Remotes & Syncing",
    question: "What is the difference between `git pull` and `git pull --rebase`?",
    answer: "Default `git pull` integrates incoming remote commits with a 3-way merge commit if your local branch diverged. `git pull --rebase` replays your unpushed local commits linearly on top of the fetched commits, avoiding noisy 'Merge branch main of ...' commits."
  },
  {
    id: 64,
    topic: "Remotes & Syncing",
    question: "Why is `git push --force-with-lease` far safer than `git push --force`?",
    answer: "`--force` blindly overwrites the remote branch even if a teammate pushed new commits you haven't seen. `--force-with-lease` verifies that the remote branch still points to the commit your local `origin/<branch>` expects, aborting if anyone else pushed in the meantime."
  },
  {
    id: 65,
    topic: "Remotes & Syncing",
    question: "How do you delete a branch on GitHub from the command line?",
    answer: "Run `git push origin --delete <branch-name>` (and delete your local copy with `git branch -d <branch-name>`)."
  },
  {
    id: 66,
    topic: "Remotes & Syncing",
    question: "In an open-source fork workflow, what do `origin` and `upstream` typically refer to?",
    answer: "`origin` points to your personal fork on GitHub (where you push PR branches), while `upstream` points to the original maintainer repository (from which you fetch updates to keep your `main` fresh)."
  },
  {
    id: 67,
    topic: "Remotes & Syncing",
    question: "How do you inspect all configured remote URLs for a repository?",
    answer: "Run `git remote -v`, which displays both fetch and push URLs for every configured remote."
  },
  {
    id: 68,
    topic: "Debugging & History",
    question: "What does `git blame <file>` show?",
    answer: "It annotates every line of `<file>` with the commit hash, author, and timestamp of the last commit that modified that line—helping you find the PR or commit explaining why code was written a certain way."
  },
  {
    id: 69,
    topic: "Debugging & History",
    question: "What does `git blame -w` do?",
    answer: "`-w` ignores whitespace-only changes (indentation/reformatting) so `git blame` points to the commit that actually wrote the logic instead of a formatting sweep."
  },
  {
    id: 70,
    topic: "Debugging & History",
    question: "What is Git pickaxe search (`git log -S`)?",
    answer: "`git log -S \"someString\"` searches commit diffs to find every commit that changed the number of occurrences of `someString` (i.e., when a function, config flag, or variable was added or deleted)."
  },
  {
    id: 71,
    topic: "Debugging & History",
    question: "What does `git bisect` do and what is its time complexity?",
    answer: "`git bisect` uses binary search (`O(log N)`) between a known-good commit and a known-bad commit to pinpoint the exact commit that introduced a bug. Searching 1,024 commits takes at most 10 checks!"
  },
  {
    id: 72,
    topic: "Debugging & History",
    question: "What command MUST you run after finishing a `git bisect` session?",
    answer: "Run `git bisect reset` to exit Detached HEAD mode and return cleanly to the branch you were on before starting bisect."
  },
  {
    id: 73,
    topic: "Debugging & History",
    question: "What does `git log --follow -- <file>` do?",
    answer: "It traces a single file's commit history even across file renames or moves, whereas plain `git log <file>` stops at the commit where the file was renamed."
  },
  {
    id: 74,
    topic: "GitHub Collaboration",
    question: "What is a Pull Request (PR) on GitHub?",
    answer: "A Pull Request proposes merging changes from a feature branch (or fork) into a target branch (like `main`). It provides a unified diff view, line-by-line code review comments, automated CI status checks, and merge controls."
  },
  {
    id: 75,
    topic: "GitHub Collaboration",
    question: "When should you open a Draft Pull Request?",
    answer: "Open a Draft PR early when work is still in progress so CI checks run automatically and teammates can give early architectural feedback—while preventing anyone from accidentally merging unfinished code."
  },
  {
    id: 76,
    topic: "GitHub Collaboration",
    question: "Why do engineering teams prefer small, focused Pull Requests?",
    answer: "Small PRs (~100–400 lines, single purpose) get reviewed much faster, uncover far more real bugs than giant rubber-stamped PRs, create fewer merge conflicts, and are trivial to revert if something goes wrong."
  },
  {
    id: 77,
    topic: "GitHub Collaboration",
    question: "What is a `.github/CODEOWNERS` file?",
    answer: "A file mapping file paths or globs to GitHub users or teams (e.g., `/src/billing/ @org/payments`). When a PR touches those files, GitHub automatically requests review from the owners—and can enforce their approval via branch protection."
  },
  {
    id: 78,
    topic: "GitHub Collaboration",
    question: "What is the purpose of GitHub Branch Protection / Repository Rulesets?",
    answer: "They enforce team guardrails server-side on important branches like `main`: blocking direct pushes, blocking force-pushes and deletion, requiring peer PR approvals, and requiring CI status checks to pass before merging."
  },
  {
    id: 79,
    topic: "GitHub Collaboration",
    question: "How do you automatically close a GitHub Issue when a PR merges?",
    answer: "Include a closing keyword plus the issue number in the PR description or commit message, such as `Fixes #142`, `Closes #142`, or `Resolves #142`."
  },
  {
    id: 80,
    topic: "GitHub Collaboration",
    question: "Compare GitHub's 3 PR merge options: Merge Commit, Squash & Merge, and Rebase & Merge.",
    answer: "Merge Commit preserves all PR commits plus a 2-parent merge commit. Squash & Merge combines all PR commits into 1 clean commit on `main`. Rebase & Merge replays each PR commit linearly onto `main` with new SHAs and no merge commit."
  },
  {
    id: 81,
    topic: "GitHub Collaboration",
    question: "What is a GitHub Fork vs a Branch?",
    answer: "A Branch is an isolated line of development inside the SAME repository. A Fork is an independent copy of an entire repository under your own GitHub account—used when you don't have direct write access to the original repo."
  },
  {
    id: 82,
    topic: "GitHub Collaboration",
    question: "What is a GitHub `PULL_REQUEST_TEMPLATE.md` file for?",
    answer: "Placed in `.github/PULL_REQUEST_TEMPLATE.md`, it automatically pre-fills new PR descriptions with prompts (Summary, Linked Issue, Testing Steps, Screenshots) so authors consistently provide useful context for reviewers."
  },
  {
    id: 83,
    topic: "CI/CD & Releases",
    question: "Where do GitHub Actions workflow files live in a repository?",
    answer: "Inside `.github/workflows/` as YAML files (e.g., `.github/workflows/ci.yml`)."
  },
  {
    id: 84,
    topic: "CI/CD & Releases",
    question: "In GitHub Actions, what is the difference between `uses` and `run` inside a step?",
    answer: "`uses` invokes a reusable packaged Action (like `actions/checkout` or `actions/setup-node`). `run` executes shell commands directly on the runner VM (like `npm ci` or `npm test`)."
  },
  {
    id: 85,
    topic: "CI/CD & Releases",
    question: "In GitHub Actions, what does `needs` do on a job?",
    answer: "By default, jobs in a workflow run in parallel. Setting `needs: [lint, test]` on a `deploy` job ensures `deploy` waits until both `lint` and `test` succeed before starting."
  },
  {
    id: 86,
    topic: "CI/CD & Releases",
    question: "What is a build `matrix` in GitHub Actions?",
    answer: "`strategy.matrix` automatically spawns parallel job runs across every combination of variables you specify—such as Node 20 & 22 across Ubuntu, macOS, and Windows."
  },
  {
    id: 87,
    topic: "CI/CD & Releases",
    question: "How do you speed up `npm ci` or `pip install` inside GitHub Actions?",
    answer: "Enable dependency caching—either with built-in cache flags like `cache: 'npm'` on `actions/setup-node` or using `actions/cache` keyed by `hashFiles('**/package-lock.json')`."
  },
  {
    id: 88,
    topic: "CI/CD & Releases",
    question: "What is a Git tag, and what is the difference between lightweight and annotated tags?",
    answer: "A tag marks a fixed milestone commit (like `v1.0.0`). A lightweight tag is just a plain pointer to a commit hash. An annotated tag (`git tag -a v1.0.0 -m '...'`) is a full Git object storing tagger name, email, date, release message, and optional signature—always preferred for releases."
  },
  {
    id: 89,
    topic: "CI/CD & Releases",
    question: "Does a normal `git push` upload your local Git tags to GitHub?",
    answer: "No! You must explicitly push a tag using `git push origin v1.0.0` (or `git push --follow-tags` to push annotated tags reachable from your pushed commits)."
  },
  {
    id: 90,
    topic: "CI/CD & Releases",
    question: "What are Git hooks (like `pre-commit`), and why do teams use Husky or `pre-commit`?",
    answer: "Git hooks are scripts inside `.git/hooks/` that run automatically on local Git events (like formatting/linting before a commit). Since `.git/hooks/` is not committed to Git, tools like Husky or Python `pre-commit` version-control and install hooks automatically for the whole team."
  },
  {
    id: 91,
    topic: "Git Security",
    question: "Why should you use SSH (`ed25519`) keys instead of typing passwords over HTTPS?",
    answer: "GitHub removed account password authentication for Git over HTTPS. An `ed25519` SSH key pair uses modern elliptic-curve cryptography, is fast and compact, never transmits your private key over the network, and works seamlessly with commit signing."
  },
  {
    id: 92,
    topic: "Git Security",
    question: "Can someone forge your name and email in a Git commit if commits are unsigned?",
    answer: "Yes! Git trusts whatever `user.name` and `user.email` are set in local config. Cryptographic commit signing (via SSH or GPG keys) proves you actually authored the commit and displays GitHub's green `Verified` badge."
  },
  {
    id: 93,
    topic: "Git Security",
    question: "What is GitHub Push Protection?",
    answer: "A secret-scanning defense that inspects pushes in real time and blocks the push BEFORE commits land on GitHub if it detects known secret formats (AWS keys, Stripe keys, GitHub tokens, private keys, etc.)."
  },
  {
    id: 94,
    topic: "Git Security",
    question: "If you accidentally push an API secret key to GitHub, does deleting it in a new commit fix the leak?",
    answer: "NO! Git keeps every previous snapshot forever, so the secret remains readable in the older commit and blob. You MUST immediately revoke/rotate the secret first, audit logs, and then scrub history with `git-filter-repo`."
  },
  {
    id: 95,
    topic: "Git Security",
    question: "What is the #1 FIRST step when you discover a real secret was pushed to a remote repository?",
    answer: "IMMEDIATELY revoke and rotate the leaked credential at the provider (AWS, Stripe, OpenAI, DB, etc.) BEFORE spending time scrubbing Git history—automated bots scrape public GitHub commits in seconds."
  },
  {
    id: 96,
    topic: "Large Repos & Config",
    question: "Why shouldn't you commit large binary files (like 200 MB videos or datasets) directly into standard Git?",
    answer: "Because Git stores full snapshots of binary files that compress poorly, every edit adds another huge blob to `.git/objects` permanently, bloating clone times and disk usage for every teammate forever. Use Git LFS or external object storage instead."
  },
  {
    id: 97,
    topic: "Large Repos & Config",
    question: "How does Git LFS (Large File Storage) work?",
    answer: "Git LFS replaces large tracked binary files inside your Git repository with tiny ~130-byte text pointer files containing a SHA-256 hash and file size, while storing the actual binary bytes on an LFS server and downloading them on demand."
  },
  {
    id: 98,
    topic: "Large Repos & Config",
    question: "What does `git clone --depth=1 <url>` do?",
    answer: "It performs a shallow clone containing only the latest 1 commit of history instead of downloading the entire historical DAG—dramatically speeding up CI/CD builds."
  },
  {
    id: 99,
    topic: "Large Repos & Config",
    question: "What are the three levels of `git config` precedence (highest to lowest)?",
    answer: "(1) `--local` (`.git/config`, repository-specific — highest priority), (2) `--global` (`~/.gitconfig`, user-wide), and (3) `--system` (`/etc/gitconfig`, machine-wide — lowest priority)."
  },
  {
    id: 100,
    topic: "Large Repos & Config",
    question: "How do you safely configure different Git emails (e.g., personal vs work) automatically based on folder?",
    answer: "Use conditional includes (`[includeIf \"gitdir:~/work/\"]`) in `~/.gitconfig` pointing to a separate `~/.gitconfig-work` file with your work `user.email` and signing key so you never mix work and personal identities."
  }
];

module.exports = gitGithubBasicQA;
