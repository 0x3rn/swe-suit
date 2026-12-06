/**
 * Module 06 — Git & GitHub
 * Advanced & Senior Production Interview Prep Bank (Questions 101–200)
 * Zero dependencies — run `node -e "console.log(require('./2. GitGithubAdvanced.js').length)"` to inspect.
 */

const gitGithubAdvancedQA = [
  {
    id: 101,
    topic: "Internals & Storage",
    question: "How does Git compute the exact hash of a `blob` object, and why does it prepend a header?",
    answer: "Git hashes the literal byte string `'blob ' + byteLength + '\\0' + rawBytes` with SHA-1 (or SHA-256). Including the object type and exact length prevents cross-type collisions (a blob can never collide with a tree or commit) and mitigates length-extension ambiguity."
  },
  {
    id: 102,
    topic: "Internals & Storage",
    question: "Why does `.git/objects/` store loose objects inside 2-character subdirectories like `.git/objects/9f/2c1a...`?",
    answer: "Splitting by the first two hex characters creates 256 buckets (`00` through `ff`), avoiding placing tens of thousands of loose files into a single directory where some filesystems slow down severely on directory lookups."
  },
  {
    id: 103,
    topic: "Internals & Storage",
    question: "If Git conceptually stores full snapshots, why doesn't a 10-year repository take terabytes of disk space?",
    answer: "First, identical unchanged files reuse existing blobs automatically. Second, during `git gc` or network transfers, Git bundles loose objects into compressed `.pack` files (with `.idx` indexes) that store similar file versions as binary deltas against a base object—keeping snapshot semantics while achieving tiny disk footprints."
  },
  {
    id: 104,
    topic: "Internals & Storage",
    question: "What file modes appear inside a Git `tree` object?",
    answer: "Git tracks only a small set of canonical modes: `100644` (regular non-executable file), `100755` (executable file), `120000` (symbolic link), `040000` (subdirectory / sub-tree), and `160000` (gitlink pointing to a submodule commit)."
  },
  {
    id: 105,
    topic: "Internals & Storage",
    question: "Why did Git introduce SHA-256 object format support (`--object-format=sha256`), and what is SHA-1CD?",
    answer: "Researchers demonstrated practical chosen-prefix SHA-1 collisions (SHAttered / Shambles). Git first hardened SHA-1 using SHA-1CD (collision-detecting SHA-1) to reject collision attacks, and added full SHA-256 support (64-char hashes) for long-term cryptographic resistance."
  },
  {
    id: 106,
    topic: "Internals & Storage",
    question: "What is stored in `.git/packed-refs`?",
    answer: "When a repository has thousands of branches or tags, storing each as a separate 41-byte loose file in `.git/refs/` slows down enumeration. `git pack-refs` (and `git gc`) consolidates them into a single sorted text file `.git/packed-refs` (or modern `reftable` backend in Git 2.45+)."
  },
  {
    id: 107,
    topic: "Internals & Storage",
    question: "What is Git's `reftable` ref backend (introduced in Git 2.45+)?",
    answer: "A binary, block-compressed reference storage format replacing loose files in `.git/refs/` and `packed-refs`. It provides atomic multi-ref transactions, eliminates case-insensitive filesystem collisions on macOS/Windows, and scales cleanly to repos with hundreds of thousands of refs."
  },
  {
    id: 108,
    topic: "Internals & Storage",
    question: "What does the `.git/objects/info/commit-graph` file accelerate?",
    answer: "It caches parsed commit parent relationships and generation numbers in a compact binary file, speeding up `git log --graph`, `git merge-base`, and `git push` reachability walks by orders of magnitude on large repositories."
  },
  {
    id: 109,
    topic: "Internals & Storage",
    question: "Explain the difference between Git 'porcelain' and 'plumbing' commands.",
    answer: "Porcelain commands (`status`, `switch`, `log`, `commit`) are human-friendly interfaces whose output format can evolve. Plumbing commands (`rev-parse`, `cat-file`, `hash-object`, `update-ref`, `for-each-ref`) are low-level, script-stable building blocks guaranteed to keep backwards-compatible output for tooling."
  },
  {
    id: 110,
    topic: "Internals & Storage",
    question: "Why is `git status` so fast even in repositories with 50,000 files?",
    answer: "`.git/index` caches each tracked file's `stat` metadata (mtime, ctime, file size, inode). When `git status` runs, it compares filesystem `stat()` metadata first and only hashes file bytes if metadata changed—and with `core.fsmonitor=true`, an OS file watcher tells Git exactly which files changed!"
  },
  {
    id: 111,
    topic: "Diffs, Index & Attributes",
    question: "What is the `patience` or `histogram` diff algorithm (`diff.algorithm=histogram`) and why prefer it over default `myers`?",
    answer: "Default `myers` can match stray closing braces (`}`) across unrelated functions, creating ugly interleaved diffs. `histogram` aligns on rarer/unique lines first, producing cleaner, more human-readable diffs and smarter merge conflict boundaries."
  },
  {
    id: 112,
    topic: "Diffs, Index & Attributes",
    question: "During a merge conflict, what are the 4 index stages (`0`, `1`, `2`, `3`) shown by `git ls-files -u`?",
    answer: "Stage `0` is a normal resolved file. During a conflict, Git stores up to 3 unmerged entries for the conflicted path: Stage `1` = common ancestor (merge base), Stage `2` = `ours` (`HEAD`), and Stage `3` = `theirs` (incoming branch)."
  },
  {
    id: 113,
    topic: "Diffs, Index & Attributes",
    question: "What does `git checkout --ours <file>` vs `--theirs <file>` mean during a `git rebase`—and why does it trip people up?",
    answer: "During a `git merge`, `ours` is your current branch and `theirs` is the incoming branch. During a `git rebase`, Git checks out the upstream target (`main`) first and replays your commits onto it—so `ours` is `main` and `theirs` is YOUR rebased commit! They are swapped!"
  },
  {
    id: 114,
    topic: "Diffs, Index & Attributes",
    question: "Why should you enable `git config --global merge.conflictStyle zdiff3`?",
    answer: "Standard 2-way markers show only `ours` and `theirs`. `zdiff3` inserts a third section (`||||||| base`) showing the original common ancestor (with redundant identical boundary lines trimmed), so you can immediately see what EACH branch changed relative to the original code."
  },
  {
    id: 115,
    topic: "Diffs, Index & Attributes",
    question: "How does `git add --renormalize .` work after adding a `.gitattributes` file to an existing repo?",
    answer: "Adding `.gitattributes` does not retroactively fix line endings already committed. Running `git add --renormalize .` forces Git to re-apply the new `.gitattributes` EOL rules to every tracked file so you can commit one clean normalization commit."
  },
  {
    id: 116,
    topic: "Diffs, Index & Attributes",
    question: "What is the difference between `git diff A..B` and `git diff A...B` (two dots vs three dots)?",
    answer: "`git diff A..B` (same as `git diff A B`) compares the tip snapshot of `A` directly against the tip of `B`. `git diff A...B` compares the common ancestor (`git merge-base A B`) against `B`—showing ONLY the changes introduced on branch `B` (this is what GitHub PRs display!)."
  },
  {
    id: 117,
    topic: "Diffs, Index & Attributes",
    question: "How does `git log A..B` differ from `git log A...B` (note: opposite intuition from `git diff`!)?",
    answer: "In `git log`, `A..B` shows commits reachable from `B` that are NOT reachable from `A` (what's on `B` only). `A...B` (symmetric difference) shows commits reachable from EITHER `A` or `B`, excluding their shared ancestors (add `--left-right` to see which side each commit came from)."
  },
  {
    id: 118,
    topic: "Diffs, Index & Attributes",
    question: "Why is `git update-index --assume-unchanged` often misused for ignoring tracked config files?",
    answer: "`--assume-unchanged` is a performance promise to Git that you will not modify the file; Git can silently overwrite or discard local changes on checkout/merge. Use `--skip-worktree` only as a temporary local workaround, or better yet commit a `.env.example` template and untrack `.env` properly!"
  },
  {
    id: 119,
    topic: "Branching & Merging",
    question: "How does Git's modern `ort` merge strategy improve upon legacy `recursive`?",
    answer: "`ort` ('Ostensibly Recursive's Twin', default since Git 2.34) is dramatically faster on large repos, handles directory/file rename detection much more accurately, and fixes long-standing subtle correctness edge cases from the older `recursive` engine."
  },
  {
    id: 120,
    topic: "Branching & Merging",
    question: "What is a 'criss-cross merge' and how does Git's `ort`/`recursive` strategy handle it?",
    answer: "When two branches merge from each other back and forth, there can be MORE than one lowest common ancestor (multiple merge bases). Git's `ort`/`recursive` strategy recursively merges those multiple merge bases in memory into a single virtual merge base, then performs the 3-way merge against it."
  },
  {
    id: 121,
    topic: "Branching & Merging",
    question: "What is `git rerere` ('Reuse Recorded Resolution') and how does it help during rebases or long-lived branches?",
    answer: "With `rerere.enabled=true`, whenever you resolve a merge conflict and commit, Git records the pre-image conflict fingerprint and your resolved post-image in `.git/rr-cache/`. If the exact same conflict recurs during a future rebase or merge, Git automatically applies your saved resolution!"
  },
  {
    id: 122,
    topic: "Branching & Merging",
    question: "What is `git rebase --onto` used for?",
    answer: "`git rebase --onto <new-base> <old-upstream> <branch>` transplants a specific slice of commits onto a different base—for example, when you accidentally branched `feat-B` off `feat-A` and now want to move ONLY `feat-B`'s commits onto `main` after `feat-A` was squashed."
  },
  {
    id: 123,
    topic: "Branching & Merging",
    question: "What is `git commit --fixup <sha>` paired with `git rebase -i --autosquash`?",
    answer: "While addressing PR feedback, you run `git commit --fixup <earlier-commit-sha>`, which creates a commit titled `fixup! <original-subject>`. Later, `git rebase -i --autosquash main` automatically reorders and marks every `fixup!` commit directly under its target commit for 1-second squashing!"
  },
  {
    id: 124,
    topic: "Branching & Merging",
    question: "What does `git rebase --update-refs` (Git 2.38+) solve for stacked Pull Requests?",
    answer: "When you have stacked branches (`main -> pr1 -> pr2 -> pr3`), rebasing `pr3` onto `main` normally leaves `pr1` and `pr2` pointing to old pre-rebase commits. `--update-refs` automatically moves every intermediate branch pointer along with the rebased stack!"
  },
  {
    id: 125,
    topic: "Branching & Merging",
    question: "What is `git range-diff` and why do senior reviewers love it after a PR force-push?",
    answer: "When an author rebases a PR onto `main` and force-pushes, GitHub's normal diff can be noisy. `git range-diff origin/main..old-pr origin/main..new-pr` compares two commit series ('diff of diffs'), showing reviewers ONLY what changed in the author's PR commits between v1 and v2!"
  },
  {
    id: 126,
    topic: "Branching & Merging",
    question: "How do you safely revert a merge commit, and what subtle trap happens if you later re-merge that same branch?",
    answer: "Run `git revert -m 1 <merge-sha>` (`-m 1` keeps the first parent, `main`). The classic trap: Git still considers the reverted branch's commits 'already merged' in the DAG! If you later try to re-merge that feature branch, Git ignores its original changes—you must either revert the revert commit first or rebase the branch to create fresh SHAs."
  },
  {
    id: 127,
    topic: "Branching & Merging",
    question: "What is an Octopus merge in Git?",
    answer: "A merge commit with 3 or more parents (`git merge branchA branchB branchC`), used when combining multiple independent topic branches simultaneously that have zero conflicts."
  },
  {
    id: 128,
    topic: "Branching & Merging",
    question: "What is the exact difference between `HEAD~2` and `HEAD^2`?",
    answer: "`HEAD~2` walks 2 generations straight back along the FIRST parent chain (grandparent). `HEAD^2` selects the SECOND parent of a merge commit `HEAD` (fails if `HEAD` is not a merge commit!)."
  },
  {
    id: 129,
    topic: "Branching & Merging",
    question: "Why should you NEVER keep committing on a feature branch after Squash-and-Merging it into `main`?",
    answer: "Because a squash merge creates a single commit on `main` with NO parent link back to the feature branch's commits, Git does not know those changes are already on `main`. Continuing to work on that old branch and opening a second PR causes repeated conflicts on lines you already merged!"
  },
  {
    id: 130,
    topic: "Branching & Merging",
    question: "What does `git cherry-pick -x <sha>` do, and why is it recommended for release backports?",
    answer: "`-x` automatically appends `(cherry picked from commit <full-sha>)` to the commit message, giving auditors and release engineers a traceable link back to the original commit on `main`."
  },
  {
    id: 131,
    topic: "Recovery & Reflog",
    question: "How long do unreachable commits survive in `.git/objects` before `git gc` permanently deletes them?",
    answer: "By default, `gc.reflogExpireUnreachable` keeps unreachable reflog entries for 30 days, and `gc.pruneExpire` waits an additional 2 weeks for loose unreachable objects not referenced by any reflog—giving you roughly a 30+ day rescue window unless you manually force `git gc --prune=now`."
  },
  {
    id: 132,
    topic: "Recovery & Reflog",
    question: "What if you ran `git add` on a crucial file, never committed it, and then accidentally ran `git reset --hard`? Is there ANY way to recover it?",
    answer: "Yes! Because `git add` already wrote a `blob` object into `.git/objects`, that blob is still sitting there as a dangling object! Run `git fsck --lost-found` and inspect `.git/lost-found/other/` to recover your exact staged file contents!"
  },
  {
    id: 133,
    topic: "Recovery & Reflog",
    question: "How do you recover a dropped stash (`git stash drop`)?",
    answer: "A stash is just a commit object! Find dangling stash commits with `git fsck --unreachable | grep commit` (or `git log --graph --oneline --all $(git fsck --no-reflog | awk '/dangling commit/ {print $3}')`), inspect with `git show <sha>`, and re-apply with `git stash apply <sha>`."
  },
  {
    id: 134,
    topic: "Recovery & Reflog",
    question: "What is the difference between `git reflog` (HEAD reflog) and `git reflog show <branch>`?",
    answer: "`git reflog` defaults to `.git/logs/HEAD`, showing every checkout, reset, commit, and rebase across ALL branches. `git reflog show main` reads `.git/logs/refs/heads/main`, showing ONLY movements of the `main` branch pointer itself (e.g., `main@{1}`)."
  },
  {
    id: 135,
    topic: "Recovery & Reflog",
    question: "What happens internally when you run `git stash push -u`?",
    answer: "Git creates a special merge-like commit (pointing `refs/stash` to it) whose parents capture: (1) `HEAD`, (2) the staged Index snapshot, and (3) a third parent commit holding the untracked files (`-u`), while recording the working tree snapshot in the stash commit itself."
  },
  {
    id: 136,
    topic: "Recovery & Reflog",
    question: "What does `git stash push -p` allow you to do?",
    answer: "Interactive patch stashing! Just like `git add -p`, it lets you stash ONLY selected hunks from modified files while keeping other hunks in your working tree—or use `git stash push -k` (`--keep-index`) to test ONLY what you have staged right now."
  },
  {
    id: 137,
    topic: "Recovery & Reflog",
    question: "How does `git worktree prune` work if someone manually deleted a linked worktree folder via `rm -rf`?",
    answer: "If a worktree directory was deleted without `git worktree remove`, Git still keeps metadata under `.git/worktrees/<name>` locking that branch. Running `git worktree prune` cleans up stale administrative metadata for missing worktree folders."
  },
  {
    id: 138,
    topic: "Recovery & Reflog",
    question: "What is the difference between `git reset --merge` and `git reset --hard`?",
    answer: "`git reset --hard` wipes ALL uncommitted changes indiscriminately. `git reset --merge` aborts a conflicted merge while safely preserving unrelated uncommitted local edits in files that were not part of the merge."
  },
  {
    id: 139,
    topic: "Remotes & Transport",
    question: "Explain the subtle failure case of `--force-with-lease` and how `--force-if-includes` closes it.",
    answer: "If a background IDE plugin or script runs `git fetch` silently, your local `origin/feat` tracking ref advances to include a teammate's new commit without you noticing—making `--force-with-lease` think you saw it! Adding `--force-if-includes` (Git 2.30+) requires that the remote tip actually appears in your local branch's reflog before allowing the force-push."
  },
  {
    id: 140,
    topic: "Remotes & Transport",
    question: "What is a Git refspec (e.g., `+refs/heads/*:refs/remotes/origin/*`)?",
    answer: "A refspec maps source refs to destination refs during `fetch` and `push`, formatted as `[+]<src>:<dst>`. The optional leading `+` allows non-fast-forward updates (normal for `fetch` updating `origin/*`). For example, `git fetch origin pull/42/head:pr-42` fetches GitHub PR #42 directly into a local branch!"
  },
  {
    id: 141,
    topic: "Remotes & Transport",
    question: "How can you check out a GitHub Pull Request locally without adding the contributor's fork as a remote?",
    answer: "GitHub exposes read-only PR refs under `refs/pull/<ID>/head`. Run `git fetch origin pull/123/head:pr-123 && git switch pr-123` (or use GitHub CLI: `gh pr checkout 123`)."
  },
  {
    id: 142,
    topic: "Remotes & Transport",
    question: "What is the difference between a bare repository (`git init --bare`) and a standard repository?",
    answer: "A bare repo has NO working tree—its root directory contains the `.git/` contents directly (`objects/`, `refs/`, `HEAD`). Servers (like GitHub) use bare repos because pushing into a non-bare repo's currently checked-out branch would leave its working tree out of sync."
  },
  {
    id: 143,
    topic: "Remotes & Transport",
    question: "What does `git clone --mirror` do compared to `git clone --bare`?",
    answer: "`--bare` clones branches and tags without a working tree. `--mirror` copies EVERY ref identically (including `refs/remotes/*`, notes, and PR refs) and configures fetch to mirror/overwrite all refs—ideal for full repository migrations or backups."
  },
  {
    id: 144,
    topic: "Remotes & Transport",
    question: "How does `git bundle` let you transfer Git commits completely offline (e.g., air-gapped networks or USB)?",
    answer: "`git bundle create repo.bundle main` packages commits, objects, and refs into a single self-contained file that acts like a remote—another machine can run `git clone repo.bundle` or `git fetch repo.bundle main` with zero network access!"
  },
  {
    id: 145,
    topic: "Remotes & Transport",
    question: "Why is `git config --global pull.ff only` a great safety default for `main`?",
    answer: "It guarantees `git pull` will ONLY fast-forward when clean, and refuse with an explicit message if your local branch diverged—forcing you to consciously choose `git pull --rebase` or `git merge` instead of creating accidental merge commits."
  },
  {
    id: 146,
    topic: "Debugging & Archaeology",
    question: "What is the exact difference between `git log -S` and `git log -G`?",
    answer: "`-S <string>` (pickaxe) only matches commits where the TOTAL count of `<string>` in a file changed (added or removed). `-G <regex>` matches any commit whose diff contains an added or removed line matching `<regex>`—catching edits where a line was modified in place without changing how many times the identifier appears!"
  },
  {
    id: 147,
    topic: "Debugging & Archaeology",
    question: "How does `git log -L :funcName:path/to/file` trace a function across commits?",
    answer: "Git uses language-aware hunk header heuristics to locate `funcName` in `path/to/file` and walks backward through history, dynamically adjusting line ranges as lines above the function are added or removed, printing every diff that touched that function."
  },
  {
    id: 148,
    topic: "Debugging & Archaeology",
    question: "What do the flags `-C`, `-C -C`, and `-C -C -C` do in `git blame`?",
    answer: "`-M` detects lines moved within the same file. One `-C` detects lines copied from files modified in the SAME commit; `-C -C` also checks files in the commit that created the file; `-C -C -C` scans ALL files across commits to find the true original author of copy-pasted code."
  },
  {
    id: 149,
    topic: "Debugging & Archaeology",
    question: "How does `.git-blame-ignore-revs` prevent huge Prettier/ESLint commits from ruining `git blame`?",
    answer: "List the full 40-char commit SHAs of mass-formatting commits inside `.git-blame-ignore-revs` at the repo root. GitHub automatically honors it in web Blame views, and developers enable it locally with `git config blame.ignoreRevsFile .git-blame-ignore-revs`."
  },
  {
    id: 150,
    topic: "Debugging & Archaeology",
    question: "In `git bisect run <script>`, what do exit codes `0`, `1–124`, `125`, and `128+` signal to Git?",
    answer: "`0` means the commit is GOOD; `1` through `127` EXCEPT `125` means BAD; `125` specifically tells Git to SKIP the commit (e.g., unrelated build failure); and `128` or higher aborts the entire bisect run immediately (e.g., missing test script)."
  },
  {
    id: 151,
    topic: "Debugging & Archaeology",
    question: "How do you run `git bisect` when you want to find which commit FIXED a bug instead of broke it?",
    answer: "Use `git bisect start --term-old=broken --term-new=fixed` (or Git's built-in `old`/`new` terms instead of `good`/`bad`) so you can binary-search for ANY monotonic transition in history!"
  },
  {
    id: 152,
    topic: "Debugging & Archaeology",
    question: "What does `git bisect start --first-parent` do in a repo with merge commits?",
    answer: "Instead of diving into broken intermediate commits inside feature branches, `--first-parent` binary-searches strictly along `main`'s first-parent line to quickly identify which merged Pull Request introduced the regression."
  },
  {
    id: 153,
    topic: "Debugging & Archaeology",
    question: "How do you find out which branches or tags already contain a specific bug-fix commit `<sha>`?",
    answer: "Run `git branch --contains <sha>` (add `-a` for remote branches) and `git tag --contains <sha>` to verify which releases shipped the fix."
  },
  {
    id: 154,
    topic: "Debugging & Archaeology",
    question: "What does `git log --first-parent --oneline main` show?",
    answer: "It follows only the first parent of each merge commit on `main`, displaying a clean high-level timeline of merged PRs without expanding every internal commit from feature branches."
  },
  {
    id: 155,
    topic: "GitHub Collaboration",
    question: "What problem does a GitHub Merge Queue solve in high-velocity repositories?",
    answer: "Without a Merge Queue, two PRs that each pass CI individually against `main` can create a 'semantic conflict' that breaks `main` when merged back-to-back (or force constant rebase/re-test races). A Merge Queue speculatively groups queued PRs onto `main`, runs CI on the combined result, and merges only if the combined build passes."
  },
  {
    id: 156,
    topic: "GitHub Collaboration",
    question: "Why are GitHub Repository Rulesets preferred over legacy Branch Protection Rules?",
    answer: "Rulesets can target multiple branches or tags dynamically (e.g., `release/*`, `v*`), layer cleanly across an entire GitHub Organization, support an 'Evaluate' audit mode before enforcement, and protect tag immutability—not just a single branch pattern."
  },
  {
    id: 157,
    topic: "GitHub Collaboration",
    question: "Why should `/.github/workflows/` and `/.github/CODEOWNERS` ALWAYS be listed inside `CODEOWNERS`?",
    answer: "Without protecting `.github/workflows/` and `CODEOWNERS` via security/maintainer ownership, a malicious or careless PR could weaken CI checks, disable tests, exfiltrate CI secrets, or remove itself from review requirements!"
  },
  {
    id: 158,
    topic: "GitHub Collaboration",
    question: "What is the 'Rebase and Merge' signature caveat on GitHub?",
    answer: "When you click 'Rebase and merge' on GitHub, GitHub replays commits onto `main`, changing their parent hashes and committer metadata—which invalidates the author's original local GPG/SSH commit signatures (unless signed by GitHub's web-flow key on Squash/Merge)."
  },
  {
    id: 159,
    topic: "GitHub Collaboration",
    question: "What are Stacked PRs and why do large engineering orgs use them?",
    answer: "Instead of one 2,000-line PR, a developer splits a big feature into a chain of small dependent PRs (`base -> PR1 (schema) -> PR2 (API) -> PR3 (UI)`). Reviewers can approve PR1 immediately while the author keeps building PR2/PR3 without being blocked."
  },
  {
    id: 160,
    topic: "GitHub Collaboration",
    question: "What is Trunk-Based Development vs Git Flow, and why do most modern web/SaaS teams prefer Trunk-Based?",
    answer: "Git Flow maintains multiple long-lived branches (`develop`, `release/*`, `hotfix/*`, `main`), causing painful merge lag and delayed integration. Trunk-Based Development uses short-lived feature branches (hours to 1–2 days) merged continuously into `main` behind feature flags, enabling fast CI/CD and tiny diffs."
  },
  {
    id: 161,
    topic: "GitHub Collaboration",
    question: "What is the purpose of 'Dismiss stale pull request approvals when new commits are pushed'?",
    answer: "It closes a critical review bypass: without it, an author could get a teammate's approval on a harmless 5-line PR, then push malicious or buggy code right before clicking Merge."
  },
  {
    id: 162,
    topic: "GitHub Collaboration",
    question: "How do GitHub Environments protect production deployments?",
    answer: "Environments (e.g., `staging`, `production`) let you attach environment-specific secrets, require manual human reviewers before a deploy job runs, add wait timers, and restrict deployments strictly to protected branches or release tags."
  },
  {
    id: 163,
    topic: "CI/CD & Supply Chain",
    question: "How does GitHub Actions OIDC (OpenID Connect) eliminate static cloud credentials?",
    answer: "When a job declares `permissions: { id-token: write }`, GitHub mints a short-lived signed JWT containing claims (`repo`, `ref`, `environment`, `workflow`). AWS/GCP/Azure verify the JWT against GitHub's OIDC issuer and grant temporary scoped STS credentials—zero long-lived keys to rotate or leak!"
  },
  {
    id: 164,
    topic: "CI/CD & Supply Chain",
    question: "Why is pinning third-party Actions by full commit SHA (instead of `@v4` or `@main`) critical for supply-chain defense?",
    answer: "Git tags and branches are mutable pointers. In real-world supply-chain incidents (such as compromised popular Actions), attackers moved version tags like `@v3` to malicious commits that dumped `GITHUB_TOKEN` and cloud secrets to workflow logs. A 40-character commit SHA is cryptographically immutable."
  },
  {
    id: 165,
    topic: "CI/CD & Supply Chain",
    question: "Why is `on: pull_request_target` combined with `actions/checkout` of the PR head SHA a critical vulnerability ('Pwn Request')?",
    answer: "`pull_request_target` executes in the context of the BASE repository with read/write `GITHUB_TOKEN` and access to repository secrets—even for untrusted external forks! Checking out and running `npm test` or build scripts from the fork's PR code lets an attacker steal all repo secrets."
  },
  {
    id: 166,
    topic: "CI/CD & Supply Chain",
    question: "How do you prevent shell script injection inside GitHub Actions `run:` steps?",
    answer: "Never interpolate untrusted expressions like `${{ github.event.pull_request.title }}`, `${{ github.event.issue.body }}`, or `${{ github.head_ref }}` directly into `run:`. Always assign them to an `env:` variable first and reference them as double-quoted shell variables (`\"$PR_TITLE\"`)."
  },
  {
    id: 167,
    topic: "CI/CD & Supply Chain",
    question: "Why should every workflow declare top-level `permissions: { contents: read }`?",
    answer: "Applying the Principle of Least Privilege guarantees that `GITHUB_TOKEN` starts read-only across all jobs, and write scopes (like `packages: write` or `id-token: write`) are granted strictly to the single job that needs them."
  },
  {
    id: 168,
    topic: "CI/CD & Supply Chain",
    question: "What does `concurrency: { group: ..., cancel-in-progress: true }` do in GitHub Actions—and when should you set it to `false`?",
    answer: "On PR CI workflows, `cancel-in-progress: true` immediately cancels outdated runs when you push a new commit to the same PR, saving CI minutes. On PRODUCTION DEPLOY workflows, NEVER cancel in-progress deploys—set `cancel-in-progress: false` so a half-finished deployment isn't killed mid-migration!"
  },
  {
    id: 169,
    topic: "CI/CD & Supply Chain",
    question: "What is the difference between GitHub Actions Reusable Workflows (`workflow_call`) and Composite Actions?",
    answer: "A Composite Action bundles reusable STEPS that run inside an existing job. A Reusable Workflow (`on: workflow_call`) encapsulates entire JOBS, matrices, environments, and secrets policies that multiple repositories can call cleanly."
  },
  {
    id: 170,
    topic: "CI/CD & Supply Chain",
    question: "Why is `npm ci` preferred over `npm install` inside CI/CD pipelines?",
    answer: "`npm ci` installs exact versions strictly from `package-lock.json`, wipes any dirty `node_modules`, fails fast if `package.json` and the lockfile are out of sync, never modifies the lockfile, and is typically faster and deterministic."
  },
  {
    id: 171,
    topic: "CI/CD & Supply Chain",
    question: "What are GitHub Artifact Attestations (SLSA Build Provenance)?",
    answer: "Using `actions/attest-build-provenance` with OIDC + Sigstore, GitHub cryptographically signs a provenance statement linking a built artifact's SHA-256 digest to the exact repo, commit SHA, and workflow that built it—letting production systems verify artifacts were not tampered with."
  },
  {
    id: 172,
    topic: "CI/CD & Supply Chain",
    question: "How do Dependabot security updates and version updates strengthen GitHub repos?",
    answer: "Dependabot monitors lockfiles AND `.github/workflows/*.yml` (when `package-ecosystem: github-actions` is configured in `.github/dependabot.yml`), automatically opening PRs to patch vulnerable dependencies and bump SHA-pinned Actions cleanly."
  },
  {
    id: 173,
    topic: "CI/CD & Supply Chain",
    question: "Why must client-side hooks (`pre-commit`, Husky) always be mirrored by server-side CI checks?",
    answer: "Because client hooks execute on untrusted developer machines and can be bypassed with `--no-verify`, omitted by cloning without installing hooks, or edited locally. Server-side CI + branch protection is the only enforceable gate."
  },
  {
    id: 174,
    topic: "CI/CD & Supply Chain",
    question: "Why shouldn't you use `GITHUB_TOKEN` to trigger another workflow from a workflow?",
    answer: "To prevent infinite workflow recursion loops, pushes or PRs created using the default `GITHUB_TOKEN` do NOT trigger new `on: push` or `on: pull_request` workflow runs. Use a tightly scoped GitHub App installation token when cross-workflow triggering is genuinely required."
  },
  {
    id: 175,
    topic: "Git Security & Secrets",
    question: "How does SSH commit signing (`gpg.format=ssh`) verify signatures locally on teammates' machines?",
    answer: "Locally, Git checks signatures against an `allowedSignersFile` (`gpg.ssh.allowedSignersFile`) mapping email addresses to trusted SSH public keys—similar to SSH's `known_hosts`. On GitHub, GitHub checks against the user's uploaded Signing Keys."
  },
  {
    id: 176,
    topic: "Git Security & Secrets",
    question: "Why did Git deprecate `git filter-branch` in favor of `git-filter-repo`?",
    answer: "`git filter-branch` rewrote history one commit at a time via shell loops—making it agonizingly slow on medium/large repos and full of subtle pitfalls (leaving backup refs in `refs/original/`, missing tags, or corrupting submodules). `git-filter-repo` uses fast-export/fast-import streams, runs 10–100x faster, and handles refs safely."
  },
  {
    id: 177,
    topic: "Git Security & Secrets",
    question: "After running `git-filter-repo` and force-pushing to GitHub, why might a leaked secret STILL be accessible on GitHub?",
    answer: "Because GitHub retains commits referenced by Pull Requests, forks, GitHub's commit cache, and dangling server objects until garbage-collected! That is why revoking/rotating the secret FIRST is mandatory, and contacting GitHub Support to clear cached views is needed for sensitive public leaks."
  },
  {
    id: 178,
    topic: "Git Security & Secrets",
    question: "What happens if one teammate fails to re-clone after you scrub a secret with `git-filter-repo`?",
    answer: "If a teammate still has the old pre-scrubbed history locally and runs `git pull` (merging old + new histories) and `git push`, they can accidentally RE-INJECT the entire scrubbed secret history right back onto GitHub!"
  },
  {
    id: 179,
    topic: "Git Security & Secrets",
    question: "How does `git config --global transfer.fsckObjects true` improve repository security?",
    answer: "It instructs Git to cryptographically validate object integrity and reject malformed/malicious Git objects during `fetch`, `push`, and `receive` transfers."
  },
  {
    id: 180,
    topic: "Git Security & Secrets",
    question: "What is the CVE-style risk behind Git's `safe.directory` check?",
    answer: "If an attacker places a malicious `.git/config` (e.g., overriding `core.fsmonitor` or `core.sshCommand`) inside a shared multi-user directory, merely running `git status` there could execute arbitrary commands. Modern Git refuses to operate in repos owned by another OS user unless explicitly whitelisted in `safe.directory`."
  },
  {
    id: 181,
    topic: "Git Security & Secrets",
    question: "Why should you prefer Fine-Grained Personal Access Tokens (or GitHub Apps) over Classic PATs?",
    answer: "Classic PATs grant broad access across ALL repositories your account can see (e.g., `repo` scope gives full read/write to every private repo!). Fine-grained PATs and GitHub Apps scope permissions to specific repositories, exact read/write permissions, and mandatory expiration dates."
  },
  {
    id: 182,
    topic: "Git Security & Secrets",
    question: "What is GitHub Secret Scanning's 'validity check' and 'partner alert' feature?",
    answer: "For public repos, GitHub Secret Scanning notifies secret partners (like AWS, Stripe, OpenAI, Google Cloud) within seconds of detecting a leaked key—and many partners automatically revoke or quarantine the leaked key immediately to stop fraud!"
  },
  {
    id: 183,
    topic: "Large Repos & Monorepos",
    question: "Compare Shallow Clone (`--depth=1`), Blobless Partial Clone (`--filter=blob:none`), and Treeless Partial Clone (`--filter=tree:0`).",
    answer: "Shallow clones truncate commit history (fast for CI, bad for `git log`/`blame`/`bisect`). Blobless partial clones download ALL commits & trees immediately and lazy-fetch file blobs on demand—the gold standard for developer clones of huge monorepos! Treeless clones even lazy-fetch trees (best only for disposable CI builds)."
  },
  {
    id: 184,
    topic: "Large Repos & Monorepos",
    question: "How does `git sparse-checkout` Cone Mode speed up 100,000-file monorepos?",
    answer: "In Cone Mode (default since Git 2.37), sparse-checkout matches whole directory prefixes (`services/billing/`) instead of expensive per-file gitignore globs, enabling `O(1)` hash-table path checks and a sparse index (`.git/index` doesn't even expand directories outside your cone!)."
  },
  {
    id: 185,
    topic: "Large Repos & Monorepos",
    question: "What does `git maintenance start` configure in the background?",
    answer: "It schedules lightweight periodic background tasks (`prefetch`, `commit-graph`, `loose-objects`, `incremental-repack`) via cron/launchd/Task Scheduler so huge repositories stay snappy without long foreground `git gc` pauses."
  },
  {
    id: 186,
    topic: "Large Repos & Monorepos",
    question: "What is the biggest operational pitfall with Git LFS?",
    answer: "If a developer commits a tracked binary without having `git lfs install` configured, the raw binary goes straight into standard `.git/objects` instead of LFS. Also, LFS incurs separate bandwidth/storage quotas and requires `git lfs migrate import` if binaries were committed before setting up LFS."
  },
  {
    id: 187,
    topic: "Large Repos & Monorepos",
    question: "Compare Git Submodules vs Git Subtrees vs Package Registries (npm/PyPI/Maven) for sharing code.",
    answer: "Submodules pin an exact commit SHA of another Git repo (`160000` gitlink) but require extra commands (`--recurse-submodules`) and confuse teams. Subtrees copy history directly into a subfolder with zero special clone flags but complicate upstream syncs. For most versioned libraries, publishing immutable versioned packages to a registry (or using a monorepo) is far cleaner!"
  },
  {
    id: 188,
    topic: "Large Repos & Monorepos",
    question: "How do you identify the largest blobs currently bloating a repository's history?",
    answer: "Run `git rev-list --objects --all | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' | sort -k3 -n | tail -n 20` (or `git filter-repo --analyze`) to pinpoint exact bloated files before cleaning with `git-filter-repo`."
  },
  {
    id: 189,
    topic: "Large Repos & Monorepos",
    question: "What is `git archive` used for?",
    answer: "`git archive --format=zip --output=release.zip v2.0.0` exports a clean snapshot of any commit, branch, or tag into a `.tar` or `.zip` archive WITHOUT the `.git/` directory—respecting `export-ignore` rules in `.gitattributes`."
  },
  {
    id: 190,
    topic: "Large Repos & Monorepos",
    question: "What does `core.longpaths=true` fix on Windows?",
    answer: "Windows historically capped Win32 file paths at 260 characters (`MAX_PATH`), causing deep `node_modules` or monorepo checkouts to fail. Setting `git config --global core.longpaths true` enables extended-length path handling."
  },
  {
    id: 191,
    topic: "Troubleshooting & Edge Cases",
    question: "Why can case-only filename renames (`Button.js` -> `button.js`) cause painful bugs between macOS/Windows and Linux CI?",
    answer: "macOS (APFS default) and Windows (NTFS) are case-insensitive, so renaming `Button.js` to `button.js` in Finder/Explorer may go unnoticed by Git (`core.ignorecase=true`), while Linux CI is case-sensitive and crashes on import! Always run `git mv Button.js button.js` (or via a temp name) so Git records the rename cleanly."
  },
  {
    id: 192,
    topic: "Troubleshooting & Edge Cases",
    question: "What causes `fatal: refusing to merge unrelated histories` and when is `--allow-unrelated-histories` legitimate?",
    answer: "It happens when two branches share zero common ancestor commits (e.g., you ran `git init` locally AND also initialized GitHub with a README). Passing `--allow-unrelated-histories` is legitimate when intentionally uniting two separate repos, but if unexpected, inspect your remotes first!"
  },
  {
    id: 193,
    topic: "Troubleshooting & Edge Cases",
    question: "How do you cleanly recover if `index.lock` blocks every Git command (`Unable to create '.git/index.lock': File exists`)?",
    answer: "First confirm NO Git process (including an IDE background fetch or rebase) is actively running! Only after verifying no Git process is running, remove the stale lock file (`rm .git/index.lock`) left behind by a crashed process."
  },
  {
    id: 194,
    topic: "Troubleshooting & Edge Cases",
    question: "What does `git status --ignored` or `git check-ignore -v <path>` help you debug?",
    answer: "`git check-ignore -v <path>` tells you the EXACT file (`.gitignore`, `.git/info/exclude`, or global excludesfile), line number, and rule pattern that caused Git to ignore `<path>`—instantly solving mysterious missing-file bugs."
  },
  {
    id: 195,
    topic: "Troubleshooting & Edge Cases",
    question: "What is `git notes` and how does it attach metadata without changing commit hashes?",
    answer: "`git notes` stores auxiliary annotations (like CI audit results or review links) under `refs/notes/commits` keyed by commit SHA. Because notes live outside the commit object itself, you can add or edit notes AFTER committing without altering any commit SHA!"
  },
  {
    id: 196,
    topic: "Troubleshooting & Edge Cases",
    question: "How do you preview the exact merge result of two branches WITHOUT touching your working tree (Git 2.38+)?",
    answer: "Run `git merge-tree --write-tree branchA branchB`. It performs a fast in-memory 3-way merge using `ort` and exits `0` with a tree hash if clean, or exits `1` listing exact conflicted files—used internally by GitHub to compute PR mergeability!"
  },
  {
    id: 197,
    topic: "Troubleshooting & Edge Cases",
    question: "Why does `git tag -d v1.0.0` NOT delete the tag from teammates' clones if it was already pushed?",
    answer: "Tags are expected to be immutable release milestones; `git fetch` does not overwrite or prune existing local tags unless `--prune-tags` or `--force` is used. Never move a published release tag—ship `v1.0.1` instead!"
  },
  {
    id: 198,
    topic: "Troubleshooting & Edge Cases",
    question: "What does `git shortlog -sn --no-merges` produce?",
    answer: "A sorted contributor leaderboard counting non-merge commits per author (`-s` summary counts only, `-n` numeric descending order)—handy for release summaries and repository audits."
  },
  {
    id: 199,
    topic: "Troubleshooting & Edge Cases",
    question: "How can you cleanly split one overly large unpushed local commit into two smaller atomic commits?",
    answer: "Run `git reset --mixed HEAD~1` (keeps all edits unstaged in your Working Tree), stage the first logical change with `git add -p`, commit it, then stage the remaining change and create the second commit!"
  },
  {
    id: 200,
    topic: "Engineering Mastery",
    question: "Summarize the 5 golden habits that separate senior Git & GitHub engineers from beginners.",
    answer: "(1) Think in immutable DAG snapshots & 3 trees rather than memorizing spells. (2) Keep commits atomic and PRs small, using `git add -p` and interactive rebase on private branches only. (3) Never rewrite shared history—use `git revert` on `main` and `--force-with-lease` on private PRs. (4) Rely on `git reflog`, `git bisect`, and `git worktree` calmly under pressure. (5) Harden GitHub with Rulesets, CODEOWNERS, SSH commit signing, SHA-pinned Actions, OIDC, and Push Protection."
  }
];

module.exports = gitGithubAdvancedQA;
