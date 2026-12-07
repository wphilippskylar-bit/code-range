/* Code Range — Git track converted to RangeKit parts (3 modules, 5 lessons). Replaces old stages git1–git5.
   Original sections via SEC() + callouts and quick checks; parts paired with the existing Git-simulator labs. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, TR = 'git';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }

  O('gitw-m1', 'The everyday loop', 'Module 1 combined',
    'Put the steps of starting a project and making a clean first commit in order.',
    [['git init (or git clone)', 'Create or copy the repository.'],
     ['Create .gitignore with .env, secrets and build output', 'Before anything is staged.'],
     ['git status', 'See what Git thinks changed.'],
     ['git add the files you mean to commit', 'Stage deliberately.'],
     ['git diff --staged', 'Review exactly what will be committed.'],
     ['git commit -m "Clear, imperative message"', 'Snapshot the staged changes.'],
     ['git log --oneline', 'Confirm the history looks right.']],
    'Status → add → review → commit → log. The review step is the one that keeps secrets and junk out of history.');
  O('gitw-m2', 'Your push was rejected', 'Module 2 combined',
    'A teammate pushed first and your push is rejected. Put the recovery in order.',
    [['Read the rejection message: the remote has commits you do not have', 'Never force-push on reflex.'],
     ['git fetch', 'Download their commits without touching your work.'],
     ['git pull (merge or --rebase) to combine their work with yours', 'Bring the branch up to date.'],
     ['Resolve any conflict markers in the files', 'Keep the right lines from both sides.'],
     ['git add the resolved files and complete the merge or rebase', 'Mark the conflict fixed.'],
     ['Run the tests', 'A clean merge can still be a broken build.'],
     ['git push', 'Now it fast-forwards on the remote.']],
    'Fetch, integrate, resolve, test, push. Force-pushing over a teammate is how work gets lost.');
  M('gitw-m3', 'Pick the undo', 'Module 3 combined',
    'Pick the safest command for each situation.', ['git commit --amend', 'git restore', 'git reset --soft HEAD~1', 'git revert', 'git stash', 'git reflog', 'git cherry-pick', 'git bisect'],
    [['Typo in the message of the commit you just made (not pushed)', 'git commit --amend', 'Rewrites only the latest local commit.'],
     ['Throw away unsaved edits to one file', 'git restore', 'Back to the last committed version.'],
     ['Undo the last local commit but keep its changes staged', 'git reset --soft HEAD~1', 'Moves the branch back; work stays.'],
     ['A bad commit is already pushed to main', 'git revert', 'Adds a new commit that undoes it — history stays shared-safe.'],
     ['Urgent hotfix while your feature is half done', 'git stash', 'Park the work, fix, then stash pop.'],
     ['You reset --hard and lost commits', 'git reflog', 'Find the old commit ID and get it back.'],
     ['Copy one fix commit from main onto a release branch', 'git cherry-pick', 'Applies just that commit.'],
     ['Something broke in the last 200 commits and you need the exact one', 'git bisect', 'Binary search through history.']],
    'Local and unpushed: rewrite freely. Pushed and shared: revert, do not rewrite.');

  // ================= Module 1 · Foundations =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'The three areas', title: 'Track changes with Git: working tree, staging area and commits',
    goal: 'Explain the working tree, staging area and repository, run the add–commit–log loop, read git status, and keep secrets out of history.',
    parts: [
      P('The three areas and the core loop', 'Explain where a change lives at each step and make clean commits.',
        SEC('git1', [0, 1, 2]) + pro("Commit small, related changes with a message that says what and why: \"Fix tax rounding for refunds\" beats \"stuff\". Your future self reads these during an outage.") + trap("<code>git add</code> stages a snapshot of the file <em>as it is now</em>. Edit it again and the new edits are not staged until you add again."),
        [['Which area holds changes that will go into the next commit?', 'The staging area (index)', ['The working tree', 'The remote', 'The reflog'], 'add moves changes there.'],
         ['Which command shows the history in one line per commit?', 'git log --oneline', ['git status', 'git show --short', 'git history'], 'Compact log.']],
        'gt-first'),
      P('Status, undoing and what never to commit', 'Read git status, undo staged and unstaged changes, and keep secrets out with .gitignore.',
        SEC('git1', [3, 4]) + pro("Create <code>.gitignore</code> before your first commit and put <code>.env</code>, keys and credentials in it. Bots scan public GitHub for leaked keys within minutes.") + trap("Adding a file to <code>.gitignore</code> after it was committed does not remove it from history. Git keeps tracking it until you <code>git rm --cached</code> it — and the old commits still contain it."),
        [['What does .gitignore do to a file that is already committed?', 'Nothing — it is still tracked', ['Deletes it from history', 'Untracks it automatically', 'Encrypts it'], 'Ignore applies to untracked files.'],
         ['Which command unstages a file but keeps your edits?', 'git restore --staged file', ['git restore file', 'git reset --hard', 'git rm file'], 'Out of the index, edits kept.']],
        'gt-ignore')
    ],
    wrap: { recap: ['Working tree → git add → staging area → git commit → repository.', 'git status tells you which area every change is in.', 'restore discards edits; restore --staged unstages.', '.gitignore first; a committed secret stays in history until you rewrite it.'], lab: null } });

  // ================= Module 2 · Branching & remotes =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Branches, merges & remotes', title: 'Work in parallel with branches, merge and resolve conflicts, and sync with a remote',
    goal: 'Create and switch branches, merge with fast-forward or a merge commit, resolve conflicts, and push and pull with a team remote.',
    parts: [
      P('Branches and merges', 'Create branches and explain fast-forward versus merge-commit merges.',
        SEC('git2', [0, 1]) + pro("Name branches after the work: <code>fix/login-timeout</code>, <code>feature/export-csv</code>. Short-lived branches merge cleanly; month-old ones conflict everywhere.") + trap("A branch is just a movable pointer to a commit. Creating one copies nothing, so it is instant even in a huge repo."),
        [['When is a merge a fast-forward?', 'When the target branch has no new commits since the feature branched', ['Always', 'When there are conflicts', 'Only with --squash'], 'The pointer just moves forward.'],
         ['Which command creates a branch and switches to it?', 'git switch -c name', ['git branch -d name', 'git merge name', 'git push name'], 'Also git checkout -b.']],
        'gt-branch'),
      P('Conflicts and the undo toolkit', 'Resolve conflict markers correctly and pick a safe undo.',
        SEC('git2', [2, 4]) + pro("When resolving a conflict, read both sides and the surrounding code. The right answer is often a combination, not \"mine\" or \"theirs\".") + trap("Committing a file that still contains <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> markers breaks the build. Search for them before you add."),
        [['What do <<<<<<< and >>>>>>> mark?', 'The two conflicting versions of the same lines', ['Comments', 'Deleted files', 'Staged changes'], 'Conflict markers.'],
         ['After fixing the conflict in a file, what is next?', 'git add the file, then finish the merge', ['git push --force', 'git reset --hard', 'Delete the branch'], 'Mark it resolved.']],
        'gt-conflict'),
      P('Remotes and working with a team', 'Push, fetch and pull with a shared remote and recover from a rejected push.',
        SEC('git2', [3, 5]) + pro("Run <code>git fetch</code> and look before you pull on a shared branch; knowing what changed upstream avoids surprise merges.") + trap("<code>git push --force</code> on a shared branch overwrites your teammates' commits. If you must, use <code>--force-with-lease</code>, which refuses when the remote moved."),
        [['Difference between fetch and pull?', 'fetch downloads only; pull downloads and integrates', ['They are identical', 'pull only uploads', 'fetch deletes local commits'], 'pull = fetch + merge/rebase.'],
         ['Your push is rejected because the remote has new commits. Safest fix?', 'Pull (merge or rebase), resolve, test, then push', ['git push --force', 'Delete the remote', 'Re-clone and lose your work'], 'Integrate first.']],
        'gt-sync')
    ],
    wrap: { recap: ['Branches are cheap pointers; keep them short-lived.', 'Fast-forward when main has not moved; otherwise a merge commit.', 'Resolve markers by reading both sides, then add and complete.', 'fetch ≠ pull; never plain force-push a shared branch (use --force-with-lease).'], lab: 'gt-pull-conflict' } });

  // ================= Module 3 · Expert =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Undo & recovery', title: 'Fix mistakes safely: amend, reset, revert, stash, reflog and cherry-pick',
    goal: 'Choose the right undo for local versus shared history, use reset modes correctly, park work with stash, and recover lost commits with reflog.',
    parts: [
      P('Pick the right undo and reset modes', 'Match each mistake to amend, restore or reset, and explain soft, mixed and hard.',
        SEC('git3', [0, 1]) + pro("Before any <code>reset --hard</code>, run <code>git status</code> and <code>git stash</code> if anything is unsaved. Hard reset is the one command that destroys uncommitted work.") + trap("<code>--soft</code> keeps changes staged, <code>--mixed</code> (the default) keeps them unstaged, <code>--hard</code> throws them away."),
        [['Which reset mode keeps your changes staged?', '--soft', ['--mixed', '--hard', '--keep-none'], 'Only the branch pointer moves.'],
         ['Which reset mode discards working-tree changes?', '--hard', ['--soft', '--mixed', '--staged'], 'Destructive.']],
        'gt-undo'),
      P('The golden rule: shared history', 'Explain why pushed history is never rewritten and undo a pushed commit with revert.',
        SEC('git3', [2]) + '<p>On a team the practical rule is simple: if the commit exists only on your machine, rewrite it as much as you like. Once it has been pushed and someone may have pulled it, add new commits instead — <code>git revert &lt;id&gt;</code> creates a commit that exactly undoes another one, and everybody\'s history stays consistent.</p>' +
        pro("Revert is also your emergency button for production: reverting the bad release commit and redeploying is faster and safer than hand-editing the fix under pressure.") + trap("<code>git revert HEAD~3</code> reverts that one commit, not the last three. To undo a range, list them or use <code>A..B</code>."),
        [['A bad commit is already on the shared main branch. What do you use?', 'git revert', ['git reset --hard', 'git commit --amend', 'git rebase -i'], 'Adds an undo commit.'],
         ['Why not reset a pushed branch?', 'It rewrites history others already have, causing lost or duplicated work', ['It is slower', 'Reset cannot touch pushed commits', 'It deletes the remote'], 'Golden rule.']],
        'gt-revert'),
      P('stash, reflog and cherry-pick', 'Park unfinished work, recover "lost" commits, and copy a single fix between branches.',
        SEC('git3', [3, 4]) + pro("<code>git reflog</code> is your safety net for about 90 days: almost every \"I lost my commits\" panic ends with finding the old ID there and <code>git branch rescue &lt;id&gt;</code>.") + trap("<code>git stash</code> does not include untracked (new) files unless you add <code>-u</code>."),
        [['Which command lists where HEAD has been, including commits you reset away?', 'git reflog', ['git log', 'git status', 'git stash list'], 'Local record of HEAD moves.'],
         ['How do you stash new, untracked files too?', 'git stash -u', ['git stash -a only', 'git stash --new', 'They are always included'], '-u = include untracked.']],
        'gt-stash')
    ],
    wrap: { recap: ['amend/reset rewrite local history; revert undoes shared history safely.', 'reset --soft keeps staged, --mixed unstaged, --hard discards.', 'stash parks work (-u for new files); stash pop brings it back.', 'reflog finds "lost" commits; cherry-pick copies one commit.'], lab: 'gt-reflog' } });

  RK.add({ track: TR, id: '3.2', dom: 3, short: 'Release workflow', title: 'Ship with the team workflow: feature branches, pull requests, rebase, tags and releases',
    goal: 'Use short-lived feature branches and pull requests, choose between merge and rebase, tag releases, and keep remotes tidy.',
    parts: [
      P('Feature branches, PRs, tags and remotes', 'Run the feature-branch and pull-request flow and tag a release.',
        SEC('git4', [0, 2, 3]) + pro("Keep pull requests small enough to review in ten minutes. Big PRs get rubber-stamped, and that is how bugs reach production.") + trap("Lightweight and annotated tags look the same in a list, but only annotated tags (<code>git tag -a v1.2.0 -m ...</code>) record who tagged and when. Releases should use annotated tags."),
        [['Which tag type stores the tagger, date and a message?', 'Annotated (git tag -a)', ['Lightweight', 'Branch tag', 'Remote tag'], 'Use for releases.'],
         ['Tags are not pushed by plain git push. How do you push one?', 'git push origin v1.2.0 (or --tags)', ['They always push', 'git tag --push', 'git commit --tag'], 'Explicit.']],
        'gt-release'),
      P('Merge vs rebase and release hygiene', 'Explain when to rebase, when to merge, and rebase a feature branch through a conflict.',
        SEC('git4', [1, 4]) + pro("A common team rule: rebase your own feature branch onto main to keep it current, then merge it through the PR. Linear, readable history with no rewriting of shared commits.") + trap("During a rebase, \"ours\" and \"theirs\" are swapped compared with a merge. Read the conflict content, not the labels."),
        [['Main effect of rebasing a feature branch onto main?', 'Replays your commits on top of main, giving linear history', ['Deletes main', 'Creates a merge commit', 'Pushes automatically'], 'New commit IDs.'],
         ['When is rebasing a branch unsafe?', 'When others have already pulled that branch', ['Always', 'When it has one commit', 'When main has no new commits'], 'It rewrites commits.']],
        'gt-rebase')
    ],
    wrap: { recap: ['Short-lived feature branches + small PRs + review.', 'Rebase your own branch for linear history; never rebase what others have pulled.', 'Annotated tags for releases; push tags explicitly.', 'Conflict labels flip during a rebase — read the content.'], lab: null } });

  RK.add({ track: TR, id: '3.3', dom: 3, short: 'Git forensics', title: 'Use history to debug: bisect, blame, log search and removing committed secrets',
    goal: 'Find the commit that introduced a bug with bisect, read history with log and blame, and respond correctly when a secret is committed.',
    parts: [
      P('bisect and reading history', 'Binary-search history for a breaking commit and read who changed a line and why.',
        SEC('git5', [0, 1]) + pro("Pair <code>git bisect run ./test.sh</code> with a script that exits 0 for good and 1 for bad, and Git finds the breaking commit while you get coffee.") + trap("Always finish with <code>git bisect reset</code>; otherwise you are left on a detached HEAD in the middle of old history."),
        [['What does git bisect do?', 'Binary-searches commits to find the one that introduced a bug', ['Splits a commit in two', 'Merges two branches', 'Shows file differences'], 'log2(n) steps.'],
         ['Which command shows who last changed each line of a file?', 'git blame', ['git log --who', 'git show', 'git annotate-all'], 'Line-by-line authorship.']],
        'gt-bisect'),
      P('A secret got committed', 'Contain a committed secret: rotate it, remove it, and stop it happening again.',
        SEC('git5', [2]) + '<h3>The response, in order</h3><p><b>1. Rotate the secret first.</b> Revoke the key or change the password at the provider. Once it has been pushed anywhere, assume it was copied — cleaning history does not un-leak it. <b>2. Remove it from the code</b> and load it from an environment variable or secret manager instead. <b>3. Rewrite history if needed</b> with <code>git filter-repo</code> (or BFG), then force-push and have teammates re-clone. <b>4. Prevent the next one</b> with <code>.gitignore</code>, a pre-commit secret scanner such as gitleaks, and GitHub secret scanning.</p>' +
        pro("If the secret was only committed locally and never pushed, an <code>--amend</code> or interactive rebase removes it cleanly — that is the cheap case, and why reviewing <code>git diff --staged</code> matters.") + trap("Deleting the file in a new commit does not remove the secret. Every older commit still contains it."),
        [['A password was pushed to GitHub. What do you do first?', 'Rotate (revoke) the password at its source', ['Delete the file in a new commit', 'Make the repo private and move on', 'Rename the variable'], 'Assume it is already copied.'],
         ['Which tool rewrites history to purge a file from every commit?', 'git filter-repo', ['git revert', 'git stash', 'git clean'], 'Or BFG Repo-Cleaner.']],
        'gt-secret')
    ],
    wrap: { recap: ['bisect good/bad (or bisect run) finds the breaking commit; finish with bisect reset.', 'blame and log -S show who changed what and why.', 'Leaked secret: rotate first, then remove, rewrite history, prevent.', 'A delete commit does not remove a secret from older commits.'], lab: null } });

  RK.extra(TR, '3.3', [
    ['What does git log -S "API_KEY" search for?', 'Commits that added or removed that string', ['Commit messages only', 'Branch names', 'Staged files'], 'The pickaxe search.'],
    ['Which helps stop secrets being committed in the first place?', 'A pre-commit secret scanner such as gitleaks', ['git gc', 'A longer commit message', 'git tag'], 'Catch it before it lands.']
  ]);
})();
