/* =============================================================================
   cards.js: the flashcards.

   You do not need to know any web development to edit this file. A card is a
   block of plain text between braces. Copy one, change the words, save, and
   reload the page in your browser.

   ---------------------------------------------------------------------------
   THE SHAPE OF A CARD
   ---------------------------------------------------------------------------
   {
     stage:    "02 branching",              which group the card belongs to
     level:    "basics",                    optional, see LEVELS below
     question: "How do you rename a branch?",
     answer: [                              one line per line of text
       "Renames the branch you are on.",
       "$ git branch -m new-name"
     ],
     detail: [                              the longer note in the pop-up
       "This renames only your local branch. A copy on a server keeps the",
       "old name."
     ],
     figure: [                              a drawing for the pop-up, kept as-is
       "before:  old-name",
       "after :  new-name"
     ],
     proGit:   "Git-Branching-Branch-Management",   required
     bottomUp: "the-beauty-of-commits",             optional, may be left out
     lab:      "Delete the merged branch"           optional, see LAB FOOTNOTES
   },

   ---------------------------------------------------------------------------
   WRITING THE TEXT
   ---------------------------------------------------------------------------
   Every line goes in "double quotes" and lines are separated by commas.

     `like this`        shows as code, in orange
     *like this*        shows as italic
     **like this**      shows as bold
     $ git status       a line starting with a dollar becomes a terminal block
     | A ── B ── C      a line starting with a bar becomes a small drawing,
                        shown exactly as typed

   Several "$" or "|" lines in a row each become one block, so a two-command
   answer is just two lines and a four-line diagram is four. Everything else is
   plain text: write < and & normally, and do not worry about HTML.

   A drawing in "answer" is shown on the card itself; the bigger "figure" below
   is shown in the pop-up. Use the first for the shape, the second for detail.

   In "figure" the lines are shown exactly as written, so drawings line up. The
   dollar rule does not apply there.

   ---------------------------------------------------------------------------
   STAGES
   ---------------------------------------------------------------------------
   Reuse one of these to add a card to it, or invent a new one and a new stage
   appears by itself, with its own filter button:

     01 foundations     05 sync basics     09 cherry-picking     13 daily practice
     02 branching       06 conflicts       10 undo · reflog      14 gotchas
     03 stashing        07 rebasing        11 remotes & server   15 tags & releases
     04 merging         08 history edits   12 ssh & auth         16 release branches

   Cards appear in the order they are written here, and stages in the order
   they first appear.

   The order is the teaching order. A card may use only terms that an earlier
   card at its own level has explained, or that it explains itself, in a few
   words, where the term first appears. A reader who starts at the first card
   should never meet an unexplained term.

   ---------------------------------------------------------------------------
   LEVELS
   ---------------------------------------------------------------------------
   A card may carry `level: "basics"` or `level: "intermediate"`. The levels are
   cumulative: the basics filter shows the basics cards, intermediate shows
   basics *and* intermediate, and the full deck shows everything.

   Leaving the field off is a real choice: an untagged card appears only in the
   full deck. That errs on the safe side, since a card nobody classified stays
   out of a beginner's first pass.

   A card belongs in basics when someone in their first month would meet it and
   every idea it leans on is basics too. People most often miss the second
   condition.

   ---------------------------------------------------------------------------
   LAB FOOTNOTES
   ---------------------------------------------------------------------------
   A card the lab practises can name the step that does it, by the step's
   title copied exactly from lab.js. The answer side then ends in a footnote
   naming the act and the step, and clicking it opens the lab there.
   Progress files already know a step by its title, so the footnote uses it
   too and survives steps being renumbered or moved.

   The step may not sit above the card's own level: a reader at that level
   would be sent to a step the switch hides. The console reports both a title
   that matches nothing and a step that is out of reach.

   ---------------------------------------------------------------------------
   IF SOMETHING GOES WRONG
   ---------------------------------------------------------------------------
   A blank page almost always means a missing comma or quote. Open the browser
   console (F12), which names the line. The console also lists any card with a
   missing field or an unknown reference key.
   ============================================================================= */

const CARDS = [

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Create a repository in the current folder, and name its first branch `main`.",
  answer: [
    "A *repository* holds the history of a project. Git keeps the repository in a",
    "directory named `.git/`, and `git init` creates that directory in the",
    "current folder. All the other files in the folder are your *working tree*:",
    "the files you edit.",
    "$ git init -b main"
  ],
  detail: [
    "`-b main` names the first *branch*. A branch is a named series of saved",
    "versions, and every repository starts with one. If you delete `.git/`, your",
    "files stay but the history is gone. `-b` is a *flag*, also called an option.",
    "A flag changes what a command does. This flag needs git 2.28 or newer. On an",
    "older version, run `git init` and then `git checkout -b main`."
  ],
  figure: [
    "taskrunner/",
    "├── .git/    ← the repository: history and settings",
    "└── src/     ← your files: the working tree"
  ],
  proGit:   "Git-Basics-Getting-a-Git-Repository",
  bottomUp: "introduction",
  manual:   "git-init#Documentation/git-init.txt--bbranch-name",
  lab:      "Create the repository"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Which two identity settings must git know before your first commit?",
  answer: [
    "Your name and email. A *commit* is a saved version of the project. Git",
    "writes your name and email into every commit you make. Add `--global` to set",
    "them for all your repositories on this machine.",
    "$ git config user.name \"Your Name\"",
    "$ git config user.email \"you@example.com\""
  ],
  detail: [
    "If you change your name or email later, old commits keep the old ones.",
    "Without `--global`, the settings go into `.git/config` and apply to this",
    "repository only. So you can use a work address in work projects and a",
    "personal one in the others."
  ],
  figure: [
    "scope     file              when two files set the same value",
    "─────────────────────────────────────────────────────────────",
    "system    /etc/gitconfig    used if no other file sets it",
    "global    ~/.gitconfig      used instead of system",
    "local     .git/config       used instead of both",
    "",
    "git config --list --show-origin",
    "     ← prints every setting and the file it comes from"
  ],
  proGit:   "Getting-Started-First-Time-Git-Setup",
  lab:      "Set an identity for this repository only"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "`git status` sorts your files into groups. What do the groups mean?",
  answer: [
    "**Untracked**: git does not keep a history of this file. **Modified**: git",
    "keeps a history of the file (it is *tracked*), and you changed it in the",
    "working tree only. **Staged**: the change is in the *index*, also called the",
    "staging area, which holds what the next commit will contain. A file with no",
    "changes is not listed."
  ],
  detail: [
    "`git status -sb` prints the same information with one line per file and the",
    "branch on top. The first column shows what is staged. The second column",
    "shows what is modified but not staged, so `M ` and ` M` mean different",
    "things. `??` means untracked. After a commit, the staged change is part of",
    "the history, and `git status` no longer lists it."
  ],
  figure: [
    "$ git status -sb",
    "## main",
    "M  src/states.py    ← staged",
    " M src/queue.py     ← modified, not staged",
    "?? src/scratch.py   ← untracked"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  bottomUp: "meet-the-middle-man",
  lab:      "Your first commit"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "What is the staging area (the index) for?",
  answer: [
    "It is a draft of your next commit. You choose which changes to put into it,",
    "so you can turn many mixed changes into several small commits that each do",
    "one thing."
  ],
  detail: [
    "A commit that does one thing is easier to review and easier to undo. The",
    "next card shows `git add`, the command that puts changes into the index. It",
    "can also take only a part of a file, so you can split one afternoon's edits",
    "to a single file into separate commits."
  ],
  figure: [
    "src/runner.py, edited in two places:",
    "",
    "  overflow fix  ──▶ index ──▶ commit \"Fix overflow\"",
    "  new log line  ──▶ stays in the file for a later commit"
  ],
  proGit:   "Git-Tools-Interactive-Staging",
  bottomUp: "meet-the-middle-man",
  lab:      "Stage a directory, then take one file back out"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Put a file's current changes into the next commit, without committing yet?",
  answer: [
    "$ git add src/runner.py",
    "$ git add .          (every change in this directory and below)",
    "Putting a change into the index is called *staging*. To take a change out of",
    "the index again, use `git restore --staged <file>`: your edits stay in the",
    "file. That is all you need to know about `restore` for now. The rest is in",
    "stage 10."
  ],
  detail: [
    "`git add` copies the file into the index as it is at that moment. If you",
    "edit the file again, you have two versions: the staged one and the newer one",
    "on disk. `git status` then shows the file as both staged and modified."
  ],
  figure: [
    "git add <file>     one file",
    "git add <dir>/     that directory and everything below it",
    "git add .          the directory you are in, and below",
    "git add -A         the whole repository, from any directory"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  bottomUp: "meet-the-middle-man",
  lab:      "Your first commit"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Stage every change under `src/` and leave everything else alone?",
  answer: [
    "$ git add src/",
    "You can name a directory as well as a file. Git then stages every change",
    "below that directory, at any depth."
  ],
  detail: [
    "`git add .` follows the same rule, because `.` means the directory you are",
    "in. Any path you type starts from that directory too, so `src/` means the",
    "`src/` inside it. If you stage only one directory, your commit changes only",
    "that part of the code. With a path, `git add` stages new files and deletions",
    "as well as edits. `git add -A` does the same for the whole repository."
  ],
  figure: [
    "$ git add src/api/",
    "",
    "  src/api/routes.py      staged   ← edited",
    "  src/api/models/db.py   staged   ← edited, one level deeper",
    "  src/api/queue.py       staged   ← a new file",
    "  src/api/legacy.py      staged   ← deleted",
    "",
    "  src/cli.py             not staged: outside src/api/",
    "  tests/test_api.py      not staged: outside src/api/"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  lab:      "Stage a directory, then take one file back out"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Keep build output out of the repository, for everyone who works on the project?",
  answer: [
    "Create a file called `.gitignore` in the top directory of the repository,",
    "and commit it. Each line is a *pattern*, such as `*.log`, that matches names",
    "of files or directories. Git then leaves every match out of `git status` and",
    "`git add .`, in that directory and everywhere below it."
  ],
  detail: [
    "Because the file is committed, everyone on the project gets the same rules.",
    "A pattern that starts with `/` matches only at the top of the repository. A",
    "pattern that starts with `!` is an exception to an earlier line. The rules",
    "work only on untracked files: a file git already tracks stays tracked."
  ],
  figure: [
    "__pycache__/        every directory with this name, at any depth",
    "/dist/              only the dist/ at the top of the repository",
    "*.log               every file whose name ends in .log",
    "!audit.log          ...but not audit.log",
    "reports/**/*.csv    every CSV file below reports/, at any depth"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  lab:      "Keep junk out of the repository"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "You edited three tracked files and deleted a fourth. There is also a new temporary file that no ignore rule matches. Stage only the edits and the deletion?",
  answer: [
    "$ git add -u",
    "`-u` stands for *update*. It stages the edits and the deletions in all",
    "tracked files and skips new files."
  ],
  detail: [
    "Because `-u` skips new files, it cannot stage a log file or a password file",
    "that you forgot to ignore. `-A` stages the same changes and the new files",
    "too. Without a path, `git add -u` and `git add -A` work on the whole",
    "repository, from any directory. `git add .` works only on the directory you",
    "are in and everything below it. If you add a path after `-u` or `-A`, git",
    "works only on that path."
  ],
  figure: [
    "                edits   deletions   new files   run inside src/",
    "git add -u        ✓         ✓           ·       whole repository",
    "git add -A        ✓         ✓           ✓       whole repository",
    "git add .         ✓         ✓           ✓       src/ only"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  manual:   "git-add#Documentation/git-add.txt---update",
  lab:      "Stage the tracked changes only"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "Ignore `.DS_Store` in every repository on this machine. What are the two steps?",
  answer: [
    "$ echo \".DS_Store\" >> ~/.gitignore_global",
    "$ git config --global core.excludesFile ~/.gitignore_global",
    "The first command writes the rule into a file. The second tells git to read",
    "that file in every repository."
  ],
  detail: [
    "Use this file for what your own machine creates: operating system files,",
    "editor backup files and editor settings. Put files that the project creates,",
    "such as `build/`, into the project's own `.gitignore`, so that everyone on",
    "the project ignores them."
  ],
  figure: [
    "~/.gitignore_global        files your machine makes",
    "    .DS_Store              macOS",
    "    ._*                    macOS",
    "    Thumbs.db              Windows",
    "    desktop.ini            Windows",
    "    .idea/                 an editor's settings",
    "",
    "<repo>/.gitignore          files the project makes",
    "    build/",
    "    *.o"
  ],
  proGit:   "Customizing-Git-Git-Configuration"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Record whatever is staged as a permanent commit?",
  answer: [
    "$ git commit -m \"Add task state enum\"",
    "The commit contains only what you staged. Edits you did not stage stay in",
    "your working tree, still uncommitted."
  ],
  detail: [
    "Git prints a short *hash* for the new commit. A hash is a unique ID,",
    "calculated from the commit's contents. In most repositories the full hash",
    "has 40 characters, and you will also see it called a *SHA*. Each commit also",
    "records its *parent*, the commit you were on when you made it. These links",
    "from commit to parent are the project's history. `-m` gives the commit its",
    "*message*, a note that says what changed. Without `-m`, git opens your",
    "editor, which is better for a longer message. `git commit -a` first stages",
    "every changed tracked file. That is quick, but you no longer choose what",
    "the commit contains."
  ],
  figure: [
    "$ git commit -m \"Add task state enum\"",
    "[main c7d8e9f] Add task state enum     ← c7d8e9f: the short hash",
    "",
    "git commit -m \"Fix typo\"    a one-line message",
    "git commit                  opens your editor for a longer one",
    "git commit -a -m \"…\"        stages changed tracked files first"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  lab:      "Your first commit"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "What is `HEAD`?",
  answer: [
    "Your current position. `HEAD` names the branch you are on, and a branch",
    "points at its newest commit. When you commit, the branch moves to the new",
    "commit and HEAD moves with it."
  ],
  detail: [
    "`.git/HEAD` is a one-line file that names the current branch. When you",
    "commit on `main`, the commit that `main` points at becomes the new commit's",
    "parent. Then `main` moves to the new commit. HEAD moves too, because HEAD",
    "names `main`:",
    "| before:  C1 ── C2          ← main (HEAD)",
    "| after:   C1 ── C2 ── C3    ← main (HEAD)",
    "In these drawings `C1` is a commit, `←` shows which commit a name points at,",
    "and `(HEAD)` marks the branch you are on. HEAD can also point directly at a",
    "commit. You do not need that yet. It comes in stage 14."
  ],
  figure: [
    "HEAD ──▶ main ──▶ c7d8e9f ──▶ b4e5f6a ──▶ a1b2c3d",
    "",
    "newest commit first; each one points back at its parent"
  ],
  proGit:   "Git-Internals-Git-References",
  bottomUp: "introduction"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "`git status` only names the files. How do you see the exact lines you changed, first the unstaged ones and then the staged ones?",
  answer: [
    "$ git diff",
    "$ git diff --staged",
    "A *diff* lists the lines that differ between two versions. Without a flag,",
    "`git diff` compares your working tree with the index. With `--staged`, it",
    "compares the index with HEAD, your last commit."
  ],
  detail: [
    "After you stage a change, `git diff` no longer shows it, and `git diff",
    "--staged` does. Read `git diff --staged` before each commit, to check that",
    "the commit will contain only what you want."
  ],
  figure: [
    "working tree ──diff──▶ index ──diff --staged──▶ HEAD",
    "",
    "git diff            changes not staged yet",
    "git diff --staged   changes the next commit will contain",
    "git diff HEAD       both together"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "Show the commit history as one line per commit?",
  answer: [
    "$ git log --oneline"
  ],
  detail: [
    "Each line starts with a commit's short hash, and the newest commit comes",
    "first. Other flags change what `git log` shows. `-5` shows only five",
    "commits, and `--stat` adds the files that each commit changed. `-p` adds",
    "each commit's diff, and `--graph` draws the history as a graph. You can",
    "combine them."
  ],
  figure: [
    "$ git log --oneline",
    "c7d8e9f Add task state enum",
    "b4e5f6a Add TaskRunner skeleton",
    "a1b2c3d Initial commit: project description"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Read the history two ways"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "Inspect one commit: its message, author and full diff?",
  answer: [
    "$ git show a1b2c3d",
    "$ git show          (without a name: HEAD)"
  ],
  detail: [
    "There are other ways to name a commit. `git show HEAD~2` shows the commit",
    "two before HEAD. `~2` means: go to the parent, and then to that commit's",
    "parent. `git show main:src/runner.py` prints a file as it is on the branch",
    "`main`, and changes nothing on disk."
  ],
  figure: [
    "git show HEAD              the last commit, with its diff",
    "git show HEAD~2            the commit two before HEAD",
    "git show main:src/runner.py  that file, as it is on main",
    "git log -p -3              the last three commits, with diffs"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Read the history two ways"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "Remove a file from the project, deleting it from disk and staging the deletion, in one command?",
  answer: [
    "$ git rm src/legacy.py",
    "You still have to commit. `rm src/legacy.py` and then `git add",
    "src/legacy.py` do the same in two steps."
  ],
  detail: [
    "If the file has uncommitted changes, `git rm` refuses to delete it. With",
    "`-f`, git deletes it anyway, and you lose those changes. `--cached` stops",
    "tracking the file but leaves it on disk. To remove a directory, add `-r`. To",
    "undo a `git rm` before you commit, run `git restore --staged --worktree",
    "<file>`, which puts the file back in the index and on disk."
  ],
  figure: [
    "git rm src/legacy.py           delete, and stage the deletion",
    "git rm -r src/experiments/     a whole directory",
    "git rm -f src/legacy.py        even if it has uncommitted changes",
    "git rm --cached secrets.env    stop tracking it, keep it on disk",
    "",
    "git restore --staged --worktree src/legacy.py   ← undo, before the commit"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "You added a file to `.gitignore` but git keeps tracking it. Why, and how do you fix it?",
  answer: [
    "Ignore rules work only on untracked files, and git already tracks this file.",
    "Tell git to stop tracking the file but keep it on disk:",
    "$ git rm --cached .DS_Store",
    "Git no longer tracks the file, so the ignore rule works now. Commit the",
    "change."
  ],
  detail: [
    "`--cached` keeps the file on disk. Without it, `git rm` deletes the file",
    "too. To see whether git tracks a file, run `git ls-files .DS_Store`. If the",
    "command prints nothing, git does not track the file, and the ignore rule",
    "already works."
  ],
  figure: [
    "git ls-files .DS_Store          ← does git track it?",
    "git rm --cached .DS_Store       ← stop tracking, keep on disk",
    "git rm .DS_Store                ← stop tracking AND delete"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  lab:      "Untrack a file without deleting it"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "Rename a tracked file so that `git status` shows one rename?",
  answer: [
    "$ git mv src/util.py src/utils.py",
    "Git renames the file on disk and stages the change. `git status` shows the",
    "rename as one line that starts with `renamed:`."
  ],
  detail: [
    "Git keeps no record of a rename, so `mv` followed by `git add -A` gives the",
    "same result. When git shows you a diff, it compares the deleted file with",
    "the new one. If their contents are similar, git reports a rename. If you",
    "also change most of the file, git shows a deletion and a new file instead.",
    "On macOS and Windows, `Readme.md` and `README.md` usually count as the same",
    "file name, so git does not notice when `mv` changes only the capitals. Use",
    "`git mv` for that. In the figure, `--follow` makes `git log` show the",
    "commits from before the rename too. `--` tells git that everything after it",
    "is a path, because a branch and a file can have the same name."
  ],
  figure: [
    "$ git mv src/util.py src/utils.py",
    "$ git status -sb",
    "R  src/util.py -> src/utils.py",
    "",
    "git log --follow -- src/utils.py   ← commits before the rename too",
    "git mv Readme.md README.md         ← only the capitals change"
  ],
  proGit:   "Git-Basics-Recording-Changes-to-the-Repository",
  lab:      "Rename a file and stage the rename"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "One file holds two unrelated changes. Stage only the first?",
  answer: [
    "$ git add -p src/runner.py",
    "Git shows you the changes one *hunk* at a time and asks whether to stage",
    "each one. A hunk is a block of changed lines."
  ],
  detail: [
    "Answer `y` to stage a hunk, `n` to skip it, `s` to split one that is too",
    "big, and `q` to stop. This way, you can split an afternoon of mixed edits",
    "into two or three commits that each do one thing."
  ],
  figure: [
    "(1/2) Stage this hunk [y,n,q,a,d,s,e,…,?]?",
    "",
    "  y  stage it        n  skip it",
    "  s  split it        q  quit",
    "  e  edit the hunk by hand",
    "  ?  explain every letter"
  ],
  proGit:   "Git-Tools-Interactive-Staging",
  bottomUp: "meet-the-middle-man",
  lab:      "Stage only the first change"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "`git add -p` offers you five hunks in one file. What is a hunk?",
  answer: [
    "A group of changed lines, *plus* the unchanged lines around it: three before",
    "and three after, by default. One file can have several hunks."
  ],
  detail: [
    "The unchanged lines are called the *context*. When the context of two",
    "changes overlaps or touches, git puts both changes in one hunk. If you",
    "change lines 10 and 14, you get one hunk. If you change lines 10 and 40, you",
    "get two. The first line of a hunk shows which lines of the file it contains,",
    "before and after the change."
  ],
  figure: [
    "@@ -18,7 +18,9 @@ class TaskQueue:",
    "     old file: from line 18, 7 lines",
    "     new file: from line 18, 9 lines",
    "",
    " context line      unchanged, shown so you can find the place",
    "-removed line",
    "+added line"
  ],
  proGit:   "Git-Tools-Interactive-Staging",
  bottomUp: "meet-the-middle-man",
  lab:      "Stage only the first change"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "One hunk holds two changes, and you want to stage only one of them. What are the two ways to split it?",
  answer: [
    "Press `s`, and git splits the hunk wherever there is an unchanged line",
    "between two changes. If there is no such line, press `e`. Git then opens the",
    "hunk in your editor as a *patch*, a text that describes the change, and you",
    "edit that text line by line."
  ],
  detail: [
    "In the editor, delete a `+` line if you do not want to stage that new line.",
    "If the next commit should keep a line that you removed, change its `-` into",
    "a space. Never delete a `-` line or a context line: the patch would no",
    "longer match the file, and git would reject it."
  ],
  figure: [
    "s  split at an unchanged line; fails if there is none",
    "e  edit the patch by hand, line by line",
    "",
    "     self.depth = depth          ← context: do not touch",
    "+    self.overflow = 0           ← delete: it is not staged",
    "-    self.legacy_mode = False    ← '-' to ' ': it is not removed"
  ],
  proGit:   "Git-Tools-Interactive-Staging",
  bottomUp: "meet-the-middle-man"
},

{
  stage:    "01 foundations",
  question: "`s` will not split a hunk. Which setting makes git offer smaller hunks?",
  answer: [
    "`diff.context`, the number of unchanged lines around each change. With fewer",
    "unchanged lines, git joins fewer changes into one hunk.",
    "$ git -c diff.context=1 add -p src/runner.py"
  ],
  detail: [
    "`-c key=value` changes a setting for this one command and saves nothing. The",
    "default is three lines of context, and the command above uses one. Try this",
    "before you press `e`: it often turns one hunk into two, and you can answer",
    "each of them separately."
  ],
  figure: [
    "you changed lines 10 and 14",
    "",
    "context 3   lines 7-13 and 11-17 overlap   → one hunk",
    "context 1   lines 9-11 and 13-15 do not    → two hunks"
  ],
  proGit:   "Git-Tools-Interactive-Staging",
  manual:   "git-config#Documentation/git-config.txt-diffcontext"
},

{
  stage:    "01 foundations",
  question: "Eight files changed and five belong in this commit. Pick them from a numbered list instead of typing paths?",
  answer: [
    "$ git add -i",
    "Type `u` (update), and then the numbers of the files: `1-3` for a range,",
    "`1,4` for two of them. An empty line ends the list."
  ],
  detail: [
    "In the same menu, `r` unstages files, `d` shows the diff of what you have",
    "staged, and `p` is `git add -p`. Only `a` offers untracked files, because",
    "`u` lists only files that git already tracks. You can do all of this with",
    "paths on the command line too. The menu saves you typing them."
  ],
  figure: [
    "           staged     unstaged path",
    "  1:    unchanged        +1/-0 src/runner.py",
    "  2:    unchanged        +4/-0 src/utils.py",
    "",
    "*** Commands ***",
    "  1: [s]tatus   2: [u]pdate   3: [r]evert   4: [a]dd untracked",
    "  5: [p]atch    6: [d]iff     7: [q]uit     8: [h]elp",
    "What now> u",
    "Update>> 1-2       ← then a blank line: “updated 2 paths”"
  ],
  proGit:   "Git-Tools-Interactive-Staging",
  lab:      "Stage whole files from a menu"
},

{
  stage:    "01 foundations",
  level:    "intermediate",
  question: "Define a shortcut that draws a graph of all branches. In which file do you put it, and which command does git run for it?",
  answer: [
    "An *alias* gives a long command a short name. Put it into `~/.gitconfig`,",
    "your personal settings file:",
    "| [alias]",
    "|     lg = log --all --oneline --graph --decorate",
    "Now `git lg` runs `git log` with those four flags."
  ],
  detail: [
    "Git replaces `lg` with the text after the `=`, and puts any flags you add at",
    "the end. `--decorate` writes branch names beside their commits. `--all`",
    "shows every branch. Without it, `git log` shows only the branch you are on.",
    "`--all` can also show commits that are on no branch. You do not need those",
    "yet. They come in stage 14. An alias that starts with `!` runs a shell",
    "command. This project's example config uses `!` for `git nuke`, which asks",
    "you before it deletes all uncommitted work."
  ],
  figure: [
    "[alias]",
    "    lg = log --all --oneline --graph --decorate",
    "    s  = status -sb",
    "",
    "$ git lg --author=you     ← git adds your flags at the end"
  ],
  proGit:   "Git-Basics-Git-Aliases"
},

{
  stage:    "01 foundations",
  level:    "basics",
  question: "You need a flag and you do not know its name. Ask git two ways, and say which one leaves options out.",
  answer: [
    "$ git log -h        the one-screen summary",
    "$ git help log      the full manual page",
    "The summary leaves options out on purpose. It lists only the flags that",
    "belong to `log` itself, without the flags that `log` shares with other",
    "commands."
  ],
  detail: [
    "For example, `git log -h` never mentions `--stat`, because `log` and `diff`",
    "share that flag. `git help log` explains it. So use `-h` to check the",
    "spelling of a flag you know, and `help` to find one you do not know. Git",
    "also has guides about ideas, such as the glossary, and `git help -g` lists",
    "them. The guide on how to name commits, `git help revisions`, is in a second",
    "list: `git help --user-interfaces`."
  ],
  figure: [
    "git log -h         the flags that belong to log",
    "git help log       those, plus the ones log shares with diff",
    "",
    "git help -a        every command there is",
    "git help -g        guides about ideas",
    "git help glossary  what git's words mean",
    "",
    "git help --user-interfaces   guides about using git",
    "git help revisions           how to name a commit"
  ],
  proGit:   "Getting-Started-Getting-Help"
},

{
  stage:    "02 branching",
  level:    "basics",
  question: "Create a new branch and switch to it in one command?",
  answer: [
    "$ git switch -c feature/task-queue",
    "The new branch starts at the commit you are on. To start it at another",
    "commit, add a *start point*: `git switch -c feature/task-queue main`."
  ],
  detail: [
    "When you switch to a branch, git changes your files to match that branch's",
    "newest commit. Edits you have not committed stay in your files. If the",
    "switch would overwrite one of them, git refuses to switch, so commit the",
    "edit first. Right after `switch -c`, the old branch and the new branch point",
    "at the same commit, and HEAD is on the new branch:",
    "| C1 ── C2      ← main, feature/task-queue (HEAD)",
    "Your next commit moves only the branch that HEAD is on. `F1` is that commit:",
    "| C1 ── C2      ← main",
    "|         \\",
    "|          F1   ← feature/task-queue (HEAD)",
    "The commit a branch points at is called its *tip*. The branch that collects",
    "a team's finished work, usually `main`, is often called the *trunk*."
  ],
  figure: [
    "git switch -c feature/x           starts at the commit you are on",
    "git switch -c feature/x main      starts at main's tip",
    "git branch feature/x              creates it, but does not switch to it"
  ],
  proGit:   "Git-Branching-Branches-in-a-Nutshell",
  bottomUp: "the-beauty-of-commits",
  lab:      "Branch and switch in one command"
},

{
  stage:    "02 branching",
  level:    "basics",
  question: "List your branches, and see which one you are on?",
  answer: [
    "$ git branch",
    "The `*` marks the branch you are on."
  ],
  detail: [
    "A long list is easier to read when you sort it by date, as the second",
    "command in the figure does. The branches with the newest commits then come",
    "first."
  ],
  figure: [
    "git branch                              all your branches",
    "git branch --sort=-committerdate        most recent first"
  ],
  proGit:   "Git-Branching-Branch-Management",
  bottomUp: "the-beauty-of-commits",
  lab:      "Branch and switch in one command"
},

{
  stage:    "02 branching",
  level:    "intermediate",
  question: "Jump back to the branch you were on before, like `cd -` in a shell?",
  answer: [
    "$ git switch -"
  ],
  detail: [
    "The dash is short for `@{-1}`, the branch you were on before the last",
    "switch. `git switch @{-2}` takes you to the branch you were on two switches",
    "ago. `git switch -` is useful when you go to another branch to check",
    "something, and want to return without typing a long name."
  ],
  figure: [
    "$ git switch feature/task-queue     # ...work...",
    "$ git switch main                   # check something on main",
    "$ git switch -                      # back to feature/task-queue"
  ],
  proGit:   "Git-Branching-Branches-in-a-Nutshell",
  lab:      "Park an edit, switch away, and bring it back"
},

{
  stage:    "02 branching",
  level:    "intermediate",
  question: "Why prefer `switch` over `checkout` for branch work?",
  answer: [
    "`checkout` has two jobs: it switches branches, and it restores files, which",
    "means that it replaces a file with a saved version. Your unstaged edits to",
    "that file are then lost, and git does not ask first. Git 2.23 added one",
    "command for each job: **switch** for branches, **restore** for files."
  ],
  detail: [
    "`git checkout name` switches to the branch `name`. If there is no such",
    "branch, but there is a file called `name`, git restores the file, and your",
    "edits are gone. `git switch name` never touches a file: without such a",
    "branch, it stops with an error. `checkout` still works, and you will see it",
    "in many older guides."
  ],
  figure: [
    "git checkout ──┬── branches ──▶ git switch",
    "               └── files    ──▶ git restore"
  ],
  proGit:   "Git-Branching-Branches-in-a-Nutshell"
},

{
  stage:    "02 branching",
  level:    "intermediate",
  question: "Rename the branch you’re currently on?",
  answer: [
    "$ git branch -m feature/better-name"
  ],
  detail: [
    "This renames the branch in your own repository. If you have shared the",
    "branch through a server, the copy there keeps its old name. You do not need",
    "that yet. Servers come in stage 05, and deleting a branch on a server comes",
    "in stage 11."
  ],
  figure: [
    "git branch -m new-name             rename the branch you are on",
    "git branch -m old-name new-name    rename another branch"
  ],
  proGit:   "Git-Branching-Branch-Management",
  lab:      "The fetch that fails over an unrelated branch"
},

{
  stage:    "02 branching",
  level:    "intermediate",
  question: "What is a branch, as git stores it?",
  answer: [
    "A *ref*: a name that git keeps together with one commit hash. The ref for",
    "`main` is usually a small file, `.git/refs/heads/main`, that holds the hash",
    "of `main`'s newest commit. Git copies none of your files when you create a",
    "branch, so creating a branch is very fast."
  ],
  detail: [
    "When you commit, git writes the hash of the new commit into the file of the",
    "branch you are on. When you switch branches, git changes HEAD to name the",
    "file of the other branch. A new branch adds only one file to",
    "`.git/refs/heads/`, so it is normal to make a branch for every task. Git can",
    "also pack many refs into one file, `.git/packed-refs`, and a branch then has",
    "no file of its own."
  ],
  figure: [
    "$ cat .git/refs/heads/main",
    "5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f",
    "",
    "$ ls .git/refs/heads/",
    "dev   feature   main     ← feature/ is a directory, for the",
    "                           branch feature/task-queue"
  ],
  proGit:   "Git-Branching-Branches-in-a-Nutshell",
  bottomUp: "the-beauty-of-commits",
  lab:      "Read a branch straight off the disk"
},

{
  stage:    "03 stashing",
  level:    "intermediate",
  question: "Set aside your uncommitted edits, with a label that you will recognize later?",
  answer: [
    "$ git stash push -m \"queue limit, first try\"",
    "Your tracked files go back to how they are in the last commit. Git saves",
    "your edits in the *stash*, a list of changes you have set aside.",
    "| before          after",
    "|  M runner.py     (no edits)   ← working tree",
    "|  ?? scratch.py   ?? scratch.py",
    "|                  stash@{0}    ← your edits, set aside"
  ],
  detail: [
    "Without `-u` or `-a`, `git stash push` leaves untracked files where they",
    "are. Git refuses a switch that would overwrite one of those files. `-u`",
    "stashes them too, and `-a` also stashes ignored files. With `-p`, git asks",
    "about each hunk, as `git add -p` does, so you can stash a part of your",
    "edits. Always write a message: after three days, a stash without one is hard",
    "to recognize."
  ],
  figure: [
    "git stash push -m \"note\"       tracked files only",
    "git stash push -u -m \"note\"    + untracked files",
    "git stash push -a -m \"note\"    + ignored files",
    "git stash push -p -m \"note\"    asks about each hunk"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  bottomUp: "stashing-and-the-reflog",
  manual:   "git-stash#Documentation/git-stash.txt---patch",
  lab:      "Park an edit, switch away, and bring it back"
},

{
  stage:    "03 stashing",
  level:    "intermediate",
  question: "You have unfinished edits and need to switch branches. How do you set the edits aside, and get them back afterwards?",
  answer: [
    "Stash the edits, switch to the other branch and back, then *pop* the stash.",
    "Popping puts the edits back into your files and removes the stash from the",
    "list.",
    "$ git stash push -m \"half-finished parser\"",
    "$ git switch main",
    "$ git switch -             # back where you were",
    "$ git stash pop",
    "| working tree                    stash",
    "|      │                            │",
    "|      ├──── stash push ───────────▶│   the edits leave your files",
    "|      │                            │   now you can switch",
    "|      ◀──── stash pop ─────────────┤   your edits come back"
  ],
  detail: [
    "Git refuses a switch that would overwrite your uncommitted edits. You could",
    "commit them first, but then the history gets a commit with unfinished work",
    "in it. With a stash there is no such commit, and the switch works. Switching",
    "branches with unfinished work is the most common reason to use the stash."
  ],
  figure: [
    "$ git switch main",
    "error: Your local changes to the following files",
    "would be overwritten by checkout:",
    "        src/runner.py",
    "",
    "$ git stash push -m \"half-finished parser\"",
    "Saved working directory and index state On feature: half-finished parser",
    "",
    "$ git switch main          # works now",
    "$ git switch -",
    "$ git stash pop            # edits back, stash gone from the list"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  bottomUp: "stashing-and-the-reflog",
  lab:      "Park an edit, switch away, and bring it back"
},

{
  stage:    "03 stashing",
  level:    "intermediate",
  question: "List your stashes, and preview one before applying it?",
  answer: [
    "$ git stash list",
    "$ git stash show -p stash@{1}"
  ],
  detail: [
    "`stash@{0}` is always the newest stash, so the numbers change when you add",
    "or remove one. Look at a stash before you *apply* it (put its edits back",
    "into your files). This is quicker than applying the wrong stash and then",
    "undoing the changes."
  ],
  figure: [
    "$ git stash list",
    "stash@{0}: On feature/task-queue: queue limit, first try",
    "stash@{1}: On dev: half-finished tests",
    "",
    "$ git stash show -p stash@{1}    shows the diff, applies nothing"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  bottomUp: "stashing-and-the-reflog",
  manual:   "git-stash#Documentation/git-stash.txt-show-u--include-untracked--only-untrackeddiff-optionsstash",
  lab:      "Stash again, this time with untracked files"
},

{
  stage:    "03 stashing",
  level:    "intermediate",
  question: "`stash pop` vs `stash apply`?",
  answer: [
    "Both put the edits back into your files. `pop` then removes the stash from",
    "the list, and `apply` keeps it. Use `apply` when you want the same edits on",
    "several branches."
  ],
  detail: [
    "Sometimes your stashed edit and the branch changed the same lines. That is",
    "called a *conflict*. For now you only need to know that `pop` keeps the",
    "stash when a conflict happens, so nothing is lost. Resolving a conflict",
    "comes in stage 06. After you resolve it, delete the stash yourself with `git",
    "stash drop`."
  ],
  figure: [
    "git stash pop              apply, then delete from the list",
    "git stash apply            apply, and keep in the list",
    "git stash apply stash@{1}  apply an older one"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  bottomUp: "stashing-and-the-reflog"
},

{
  stage:    "03 stashing",
  level:    "intermediate",
  question: "You stashed, but new untracked files are still in your working tree. Why, and how do you include them?",
  answer: [
    "Without `-u` or `-a`, a stash takes only the files that git tracks. To stash",
    "the new files too, add `-u`:",
    "$ git stash push -u -m \"note\""
  ],
  detail: [
    "A new file that the stash did not take is the usual reason why a switch",
    "still fails after a stash, or why your program still finds a temporary file.",
    "`-a` stashes ignored files too. You rarely want that, because the stash then",
    "takes your whole build directory too."
  ],
  figure: [
    "(no flag)  tracked files with changes",
    "-u         + untracked files",
    "-a         + ignored files too   ← usually too much"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  bottomUp: "stashing-and-the-reflog",
  lab:      "Stash again, this time with untracked files"
},

{
  stage:    "03 stashing",
  level:    "intermediate",
  question: "How do you delete a single stash, and why is `git stash clear` dangerous?",
  answer: [
    "`git stash drop stash@{1}` deletes one stash. `git stash clear` deletes all",
    "of them at once, without asking, and there is no simple way to get them",
    "back."
  ],
  detail: [
    "*Git from the Bottom Up* suggests a safer command, which deletes only old",
    "stashes: `git reflog expire --expire=30.days refs/stash`. It deletes the",
    "ones older than 30 days and keeps the rest. The command says `reflog`",
    "because the stash list is a *reflog*: git's record of the commits that a",
    "name has pointed at. That is all you need to know about reflogs for now. The",
    "rest is in stage 10."
  ],
  figure: [
    "git stash drop stash@{1}                        one stash",
    "git stash clear                                 ALL of them",
    "git reflog expire --expire=30.days refs/stash   the old ones"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  bottomUp: "stashing-and-the-reflog"
},

{
  stage:    "04 merging",
  level:    "basics",
  question: "Merge `feature` into `main`. What are the two commands, in order?",
  answer: [
    "A *merge* brings another branch's commits into the branch you are on:",
    "$ git switch main",
    "$ git merge feature"
  ],
  detail: [
    "A merge changes only the branch you are on. So you can also merge `main`",
    "into your feature branch: the feature branch gets `main`'s new commits, and",
    "`main` does not change. When both branches have new commits, git makes a",
    "*merge commit*, a commit with two parents. If you are on `main`, the merge",
    "commit goes on `main`, and `feature` does not move:",
    "| C1 ── C2 ── C3 ── M     ← main (HEAD)",
    "|         \\         │",
    "|          F1 ── F2─┘     ← feature",
    "If you are on `feature`, the merge commit goes on `feature`, and `main` does",
    "not move:",
    "| C1 ── C2 ── C3 ──────┐   ← main",
    "|         \\            │",
    "|          F1 ── F2 ── M   ← feature (HEAD)"
  ],
  figure: [
    "git switch main",
    "git merge feature      main gets the commits, feature stays as it was",
    "",
    "git switch feature",
    "git merge main         feature gets the commits, main stays as it was"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "Merge it back, then delete the branch"
},

{
  stage:    "04 merging",
  level:    "basics",
  question: "What is a fast-forward merge?",
  answer: [
    "If `main` has no new commits since you created the branch, there is nothing",
    "to combine. Git only moves `main` forward to your branch's tip. There is no",
    "merge commit, and the history stays a straight line.",
    "| before:  C1 ── C2              ← main",
    "|                  \\",
    "|                   F1 ── F2     ← feature",
    "| after:   C1 ── C2 ── F1 ── F2  ← main, feature"
  ],
  detail: [
    "A fast-forward works when `main`'s newest commit is an *ancestor* of the",
    "branch's tip. An ancestor is a commit that you reach when you go from the",
    "tip to its parent, and then from parent to parent. The feature branch then",
    "already contains everything that `main` has, so git only has to move a name."
  ],
  figure: [
    "$ git merge feature",
    "Updating 62deec0..e7cb1b5",
    "Fast-forward",
    " src/queue.py | 7 +++++++",
    " 1 file changed, 7 insertions(+)"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  lab:      "Merge it back, then delete the branch"
},

{
  stage:    "04 merging",
  level:    "intermediate",
  question: "What does a merge commit have that ordinary commits don’t?",
  answer: [
    "Two parents: the tips of the two branches that were merged. So the history",
    "shows that a branch was merged at this commit, and which commits that branch",
    "added.",
    "|            ┌── G   the branch you were on   (parent 1)",
    "|       M ───┤",
    "|            └── C   what you merged in       (parent 2)"
  ],
  detail: [
    "The parents have an order. The first is the tip of the branch you were on,",
    "and the second is the tip of the branch you merged. At each merge commit,",
    "`git log --first-parent main` follows only the first parent. So it lists the",
    "commits made on `main` and the merges into `main`, without the commits of",
    "the merged branches."
  ],
  figure: [
    "         ┌── parent 1 ── G   (main, the branch you were on)",
    "    M ───┤",
    "         └── parent 2 ── C   (feature, what you merged)",
    "",
    "git log --first-parent main   ← follows parent 1 only"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  bottomUp: "the-beauty-of-commits",
  lab:      "Resolve, finish, and inspect the merge commit"
},

{
  stage:    "04 merging",
  level:    "intermediate",
  question: "The branches have both moved. What does git compare to build the merge?",
  answer: [
    "Three versions of each file: your branch's, the other branch's, and the one",
    "in their **common ancestor**, the newest commit that both branches contain.",
    "That commit is also called the *merge base*. The two branches are the two",
    "*sides* of the merge. Git compares each side with the merge base, to see",
    "which side changed a line. A merge that compares three versions is called a",
    "*three-way merge*."
  ],
  detail: [
    "If only one side changed a line since the ancestor, git takes that side's",
    "version. If both sides made the same change, git takes it once. If both",
    "sides changed the same lines in different ways, git stops and asks you,",
    "which is called a *conflict*. You do not need to resolve one yet. That comes",
    "in stage 06."
  ],
  figure: [
    "C1 ── C2 ── C3 ── C4 ── C5     ← main (HEAD)",
    "              \\",
    "               F1 ── F2        ← feature",
    "",
    "git merge feature compares three versions of each file:",
    "  C3   the common ancestor: git merge-base main feature prints it",
    "  C5   your side",
    "  F2   the other side",
    "",
    "only one side changed a line      →  git takes that side",
    "both sides made the same change   →  git takes it once",
    "both changed it in different ways →  conflict: you decide"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  lab:      "See what both sides started from"
},

{
  stage:    "04 merging",
  level:    "intermediate",
  question: "Make a merge commit even when a fast-forward would work. Which flag, and why?",
  answer: [
    "`--no-ff`, short for “no fast-forward”. Git then always makes a merge",
    "commit, so the graph still shows that this work was done on a branch.",
    "| default    C1 ── C2 ── F1 ── F2",
    "|",
    "| --no-ff    C1 ── C2 ─────────── M",
    "|                    \\           /",
    "|                     F1 ── F2 ──"
  ],
  detail: [
    "The merge commit records when you merged the feature into `main`, and which",
    "commits belong to the feature. The disadvantage is one more commit. In a",
    "small repository of your own you rarely need that record, and a history",
    "without it is easier to read."
  ],
  figure: [
    "$ git merge --no-ff feature -m \"Merge feature\"",
    "$ git log --oneline --graph",
    "*   7c1a4e0 Merge feature",
    "|\\",
    "| * 9c8b7a6 Add overflow counter",
    "| * 4d5e6f7 Add queue skeleton",
    "|/",
    "* 1a2b3c4 Add README"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  manual:   "git-merge#Documentation/git-merge.txt---no-ff",
  lab:      "Merge it with the branch shape preserved"
},

{
  stage:    "04 merging",
  level:    "intermediate",
  question: "Refuse the merge entirely unless it can fast-forward?",
  answer: [
    "`--ff-only`. Git then either fast-forwards or stops with an error, so it",
    "never makes a merge commit.",
    "$ git merge --ff-only feature"
  ],
  detail: [
    "If git stops, the two branches have *diverged*: each has commits that the",
    "other does not have. If you want a merge commit then, run `git merge",
    "feature` without the flag. The other way to bring diverged branches together",
    "is a *rebase*. You do not need that yet. It comes in stage 07."
  ],
  figure: [
    "$ git merge --ff-only feature",
    "fatal: Not possible to fast-forward, aborting.",
    "       ↑ each branch has commits that the other does not have"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  manual:   "git-merge#Documentation/git-merge.txt---ff-only"
},

{
  stage:    "04 merging",
  level:    "intermediate",
  question: "Name a commit by its position: the parent of HEAD, and five commits back?",
  answer: [
    "`HEAD^` is the parent of HEAD. `HEAD~5` is the commit five steps back, from",
    "parent to parent. You can combine the two, for example `HEAD~2^`."
  ],
  detail: [
    "Without a number, both signs mean the parent. With a number, they are",
    "different. After `~`, the number says how many steps to go back, always to",
    "the first parent. After `^`, it chooses one of the parents, so `HEAD^2`",
    "works only if HEAD is a merge commit. Here HEAD is on the merge commit `M`:",
    "| C1 ── C2 ── C3 ── M     ← main (HEAD)",
    "|         \\         │",
    "|          F1 ── F2─┘",
    "|",
    "| HEAD^  = HEAD~1 = C3    HEAD~2   = C2",
    "| HEAD^2 = F2             HEAD^2~1 = F1"
  ],
  figure: [
    "HEAD      the commit you are on",
    "HEAD^     its parent, the same commit as HEAD~1",
    "HEAD~5    five steps back, always to the first parent",
    "HEAD^2    the second parent, which only a merge commit has"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Collapse three commits into one"
},

{
  stage:    "04 merging",
  level:    "basics",
  question: "The feature is merged. What do you do with the branch label?",
  answer: [
    "Delete it: `git branch -d feature/task-queue`. The commits are part of",
    "`main` now, so you do not need the name any more."
  ],
  detail: [
    "If you keep the names of old branches, the list that `git branch` prints",
    "gets long and hard to read. `git branch --merged main` lists the branches",
    "that are already merged into `main`. You can delete all of them except",
    "`main` itself, which is in the list too."
  ],
  figure: [
    "git branch --merged main            the branches already in main",
    "git branch -d feature/task-queue    delete one; git refuses if it",
    "                                    is not merged"
  ],
  proGit:   "Git-Branching-Branch-Management",
  lab:      "Merge it back, then delete the branch"
},

{
  stage:    "04 merging",
  level:    "basics",
  question: "Delete a merged branch, and force-delete an unmerged one?",
  answer: [
    "`git branch -d` deletes a branch only if its commits are already merged.",
    "`git branch -D` deletes the branch even if its commits are not merged, so",
    "use it only for work that you do not want to keep."
  ],
  detail: [
    "“Merged” means merged into the branch you are on, so switch to `main` first.",
    "(For a branch that you share through a server, git looks at the server's",
    "copy. You do not need that yet. It comes in stage 05.) In this example,",
    "`feature/done` is already part of `main`, and X1 and X2 are only on",
    "`feature/scrapped`:",
    "| C1 ── C2 ── C3      ← main (HEAD), feature/done",
    "|         \\",
    "|          X1 ── X2   ← feature/scrapped",
    "`git branch -d feature/done` works, because `main` contains C3. For",
    "`feature/scrapped` you need `-D`. It deletes only the name: X1 and X2 stay",
    "in the repository for some weeks, on no branch. Git prints the hash of the",
    "old tip, and with that hash you can create the branch again."
  ],
  figure: [
    "$ git branch -d feature/scrapped",
    "error: the branch 'feature/scrapped' is not fully merged",
    "",
    "$ git branch -D feature/scrapped",
    "Deleted branch feature/scrapped (was 5e6f7a8).",
    "",
    "$ git branch feature/scrapped 5e6f7a8    ← brings it back"
  ],
  proGit:   "Git-Branching-Branch-Management",
  lab:      "Merge it back, then delete the branch"
},

{
  stage:    "04 merging",
  level:    "intermediate",
  question: "List only the branches already merged into `main`?",
  answer: [
    "$ git branch --merged main",
    "`--no-merged main` does the opposite: it lists the branches with commits",
    "that `main` does not have."
  ],
  detail: [
    "Without a branch name, both flags compare with the branch you are on, so",
    "write `main` if you mean `main`. The `--merged` list also contains `main`",
    "itself. Remove `main` from the list before you delete all the other branches",
    "with one command."
  ],
  figure: [
    "git branch --merged main      safe to delete, except main itself",
    "git branch --no-merged main   has commits that main does not have"
  ],
  proGit:   "Git-Branching-Branch-Management"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "What is a remote?",
  answer: [
    "Another copy of the repository, usually on a server. Your repository saves a",
    "short name for it, and that name stands for the copy's address, a URL. This",
    "stage is about moving commits between the two copies."
  ],
  detail: [
    "Each copy is a full repository, with its own commits and branches. The one",
    "on the server is special only because a team agrees to use it as the common",
    "copy. To *fetch* means to copy the server's new commits into your",
    "repository. To *push* means to copy your new commits to the server, and to",
    "move the server's branch to your newest commit. Git copies nothing between",
    "your repository and the server until you run one of these commands. Your",
    "repository also keeps a record of where the server's branches were at your",
    "last fetch or push. The records have names such as `origin/main`, because",
    "`origin` is the usual name for the copy on the server."
  ],
  figure: [
    "your repository                   the copy on the server (origin)",
    "  commits, branches  ── push ──▶    commits, branches",
    "                     ◀─ fetch ──",
    "  origin/main   ← where the server's main was at your last fetch",
    "",
    "git remote -v   lists the remotes that your repository knows"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  lab:      "Connect and make the first push"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "Get your own copy of a repository that already exists on a server?",
  answer: [
    "$ git clone git@example.com:repos/taskrunner.git",
    "Git creates a directory with a new repository in it, saves the server's",
    "address under the name `origin`, and downloads the whole history. Then it",
    "creates a *local* branch `main`, a branch of your own, and puts the files of",
    "that branch into your working tree. The new repository is called a *clone*."
  ],
  detail: [
    "Use `git clone` when the project already exists, and `git init` only to",
    "start a new one. An address like `git@example.com:repos/…` uses *SSH*, a",
    "secure way to log in to a server. That is all you need to know about SSH for",
    "now. The rest is in stage 12. Git creates a local branch only for the",
    "server's *default branch*, usually `main`. For every branch on the server,",
    "the clone keeps a record of where that branch was at your last fetch, such",
    "as `origin/dev`. Such a record is called a *remote-tracking branch*, and you",
    "do not commit on it. If the server has `main` and `dev`, your clone looks",
    "like this:",
    "| C1 ── C2 ── C3      ← main (HEAD), origin/main",
    "|         \\",
    "|          D1         ← origin/dev",
    "If you also want a local `dev`, run `git switch dev`. The clone has one more",
    "record, `origin/HEAD`: it says which branch is the server's default."
  ],
  figure: [
    "git clone <url>   does all of this:",
    "",
    "  mkdir repo/                        the directory",
    "  git init                           the repository",
    "  git remote add origin <url>        the server's address",
    "  git fetch                          the whole history",
    "  git switch -c main --track …       a local main, paired with",
    "                                     the server's main"
  ],
  proGit:   "Git-Basics-Getting-a-Git-Repository",
  lab:      "Clone it as if you were someone else"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "What is `origin`, and how do you see where it points?",
  answer: [
    "The usual name for a remote. `git clone` gives this name to the server that",
    "you cloned from. Git also uses `origin` when nothing else says which remote",
    "to use. This command lists every remote with its URL:",
    "$ git remote -v"
  ],
  detail: [
    "A repository can have several remotes. In this example, `origin` is on",
    "GitHub, a website that stores git repositories, and `backup` is a second",
    "server to which you also push. Git prints two lines for each remote, because",
    "the URL for a push can be different from the URL for a fetch. `git remote",
    "rename` changes a remote's name, and `git remote set-url` changes its URL."
  ],
  figure: [
    "$ git remote -v",
    "origin  git@github.com:yourname/taskrunner.git (fetch)",
    "origin  git@github.com:yourname/taskrunner.git (push)",
    "backup  git@example.com:repos/taskrunner.git (fetch)",
    "backup  git@example.com:repos/taskrunner.git (push)"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  lab:      "Connect and make the first push"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "You started with `git init`. Connect your repository to a server, then check the address you saved?",
  answer: [
    "$ git remote add origin git@example.com:repos/taskrunner.git",
    "$ git remote -v",
    "The first command saves the server's address under the name `origin`. The",
    "second shows you what is saved."
  ],
  detail: [
    "The address has the form `user@host:path`: a user name on the server, the",
    "server, and the repository's directory there. If the path does not start",
    "with `/`, it starts in the home directory of that user. Neither command",
    "contacts the server. So if the address is wrong, you see an error only at",
    "your first fetch or push."
  ],
  figure: [
    "git@example.com:repos/taskrunner.git",
    "                ↑ starts in the home directory of the user git",
    "",
    "git@example.com:/srv/repos/taskrunner.git",
    "                ↑ with a /, it is the full path on the server"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  lab:      "Connect and make the first push"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "What is `origin/main`, and why can it be out of date?",
  answer: [
    "A *remote-tracking branch*: your own record of where the server's `main` was",
    "at your last fetch or push. If a colleague pushes after that, the server's",
    "`main` moves, and your record does not."
  ],
  detail: [
    "`git status` compares your `main` with `origin/main`. It does not ask the",
    "server, so it can say “up to date” although the server has newer commits. In",
    "this example, the server got C3 and C4 after your last fetch:",
    "| server:  C1 ── C2 ── C3 ── C4   ← main",
    "| yours:   C1 ── C2               ← main (HEAD), origin/main",
    "Your `main` and `origin/main` are both on C2, so `git status` says “up to",
    "date”. After `git fetch`, `origin/main` is on C4. Then `git status` says",
    "that your `main` is 2 commits behind `origin/main`:",
    "| yours:   C1 ── C2 ── C3 ── C4   ← origin/main",
    "|                ↑",
    "|                main (HEAD)",
    "`git branch -r` lists your remote-tracking branches. `git branch -a` lists",
    "them together with your local branches."
  ],
  figure: [
    "main on the server     moves when someone pushes",
    "     │",
    "     │  copied only when you fetch or push",
    "     ▼",
    "origin/main            your record of it",
    "main                   your branch",
    "",
    "git status compares main with origin/main, and never asks the server"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  lab:      "See what is incoming before you take it"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "`fetch` vs `pull`?",
  answer: [
    "`git fetch` downloads the server's new commits and updates `origin/main`. It",
    "does not change your branch or your files. `git pull` does a fetch, and then",
    "also merges the new commits into your branch."
  ],
  detail: [
    "If you want to read the new commits before they change your files, fetch",
    "first and merge later. After the fetch, `git log HEAD..origin/main` lists",
    "the commits that a merge would add to your branch. The two dots make a",
    "*range*: the commits that `origin/main` has and `HEAD` does not. When you",
    "are ready, `git merge origin/main` brings them into your branch."
  ],
  figure: [
    "fetch:  server ──▶ origin/main                (your branch stays)",
    "pull :  server ──▶ origin/main ──▶ main       (your branch moves)",
    "",
    "git fetch",
    "git log HEAD..origin/main --oneline    ← what a merge would bring",
    "git merge origin/main"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  lab:      "See what is incoming before you take it"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "What does `git pull` do?",
  answer: [
    "It runs two commands: **fetch**, then **merge**. The fetch updates",
    "`origin/main` from the server. The merge then brings the new commits into",
    "the branch you are on."
  ],
  detail: [
    "If only the server's branch has new commits, the merge is a fast-forward. If",
    "your branch and the server's branch both have new commits, `git pull` stops",
    "and asks how you want to combine them. `git pull --no-rebase` tells git to",
    "merge. (The other way is a *rebase*. You do not need that yet. It comes in",
    "stage 07.) In this example, you committed L1 while a colleague pushed S1.",
    "The fetch moves only `origin/main`:",
    "| C1 ── C2 ── L1          ← main (HEAD)",
    "|         \\",
    "|          S1             ← origin/main",
    "Then `--no-rebase` merges `origin/main` into your branch:",
    "| C1 ── C2 ── L1 ── M     ← main (HEAD)",
    "|         \\         │",
    "|          S1 ──────┘     ← origin/main",
    "A merge can also stop with a *conflict*, if both branches changed the same",
    "lines in different ways. You do not need to resolve one yet. That comes in",
    "stage 06."
  ],
  figure: [
    "git pull  =  git fetch, then git merge origin/main",
    "",
    "git fetch                updates origin/main, not your branch or files",
    "git merge origin/main    changes your branch and your files"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  manual:   "git-pull#Documentation/git-pull.txt---no-rebase",
  lab:      "See what is incoming before you take it"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "Send your local commits up to the remote?",
  answer: [
    "$ git push",
    "This copies the new commits of the branch you are on to the server, and",
    "moves the server's branch to the same commit as yours."
  ],
  detail: [
    "`git push` sends only the branch you are on. Git has to know which branch on",
    "the server is paired with your branch. For the `main` that you got from `git",
    "clone`, git knows that already. For a new branch, you tell git once: the",
    "question about `-u`, later in this stage, shows how. If the server's branch",
    "has commits that you do not have, the server refuses the push, because the",
    "push would remove those commits from the branch. In that case, get those",
    "commits first, and then push again. After a push, git also updates",
    "`origin/main`, because it now knows where the server's branch is:",
    "| before:  C3 ── C4 ── C5   ← main (HEAD)",
    "|          ↑",
    "|          origin/main",
    "| after:   C3 ── C4 ── C5   ← main (HEAD), origin/main"
  ],
  figure: [
    "before:  your main ──▶ C5      the server's main ──▶ C3",
    "after :  your main ──▶ C5      the server's main ──▶ C5",
    "",
    "$ git push",
    " ! [rejected]  main -> main (fetch first)",
    "   ↑ the server has commits that you do not have"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  lab:      "Push a change from the clone"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "`git push` is rejected with `fetch first`. What now?",
  answer: [
    "The server has commits that you do not have. Get those commits and merge",
    "them, then push again:",
    "$ git pull --no-rebase",
    "$ git push"
  ],
  detail: [
    "This happens often: a colleague pushed while you were working. (If you have",
    "already fetched, git prints `non-fast-forward` instead of `fetch first`. The",
    "answer is the same.) Your `main` and the server's `main` both have new",
    "commits now. So `git pull` without a flag stops and asks how to combine",
    "them, and `--no-rebase` tells git to merge. Do not use `git push --force`",
    "here: it would remove your colleague's commits from the server's branch.",
    "That is all you need to know about `--force` for now. The rest is in stage",
    "07. In this example, you committed L1 while a colleague pushed S1:",
    "| server:  C1 ── C2 ── S1     ← main",
    "| yours:   C1 ── C2 ── L1     ← main (HEAD)",
    "The pull fetches S1 and merges it into your branch. Your branch now contains",
    "S1 too, so the server accepts the push:",
    "| yours:   C1 ── C2 ── L1 ── M     ← main (HEAD)",
    "|                  \\         │",
    "|                   S1 ──────┘     ← origin/main"
  ],
  figure: [
    "$ git push",
    " ! [rejected]  main -> main (fetch first)",
    "",
    "$ git pull",
    "fatal: Need to specify how to reconcile divergent branches.",
    "",
    "$ git pull --no-rebase",
    "$ git push"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  manual:   "git-pull#Documentation/git-pull.txt---no-rebase",
  lab:      "Collide on the trunk, then recover"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "Push a new branch for the first time and set up tracking, so plain `push` and `pull` work afterwards?",
  answer: [
    "$ git push -u origin feature/task-queue",
    "This creates the branch on the server. `-u`, short for `--set-upstream`,",
    "also pairs your branch with it: the server's branch is now your branch's",
    "*upstream*. From now on, `git push` and `git pull` know which branch to use."
  ],
  detail: [
    "Git writes the upstream as `origin/feature/task-queue`, the name of your",
    "record of the server's branch. With an upstream, `git status` can also tell",
    "you how many commits your branch is ahead or behind. Without an upstream,",
    "you have to name the remote and the branch in every push. A branch that has",
    "an upstream is called a *tracking branch*. The name is close to",
    "*remote-tracking branch*, but the two are different: here",
    "`feature/task-queue` is the tracking branch, and `origin/feature/task-queue`",
    "is the remote-tracking branch."
  ],
  figure: [
    "git push -u origin feature/task-queue    the first time",
    "git push                                 every time after that",
    "",
    "$ git status -sb",
    "## feature/task-queue...origin/feature/task-queue [ahead 2]"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  lab:      "Connect and make the first push"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "Which flag shows each branch’s upstream and how far ahead or behind it is?",
  answer: [
    "$ git branch -vv",
    "With one `v`, git shows each branch's newest commit, and how many commits",
    "the branch is ahead or behind. The second `v` adds the name of the upstream."
  ],
  detail: [
    "The numbers compare your branch with your record of the server's branch,",
    "such as `origin/dev`. They show the state at your last fetch, so run `git",
    "fetch` first. A branch without square brackets has no upstream.",
    "`[origin/dev: gone]` means that your repository has no record `origin/dev`",
    "any more. You see it after someone deleted the branch on the server and you",
    "ran `git fetch --prune`, a fetch that also removes the records of deleted",
    "branches."
  ],
  figure: [
    "$ git branch -vv",
    "  dev            f2a3b4c [origin/dev: behind 3] Bump queue depth",
    "* feature/parser 5e6f7a8 [origin/feature/parser: ahead 2] Add parser",
    "  scratch        1a2b3c4 Experiment         ← no upstream"
  ],
  proGit:   "Git-Branching-Remote-Branches"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "`git push` says the branch has no upstream. Pair it with its remote counterpart without pushing anything.",
  answer: [
    "$ git branch -u origin/feature/task-queue",
    "This saves the upstream in your repository's config. `git push` and `git",
    "pull` then know which branch to use, and `git status` shows how many commits",
    "your branch is ahead or behind."
  ],
  detail: [
    "`-u` is short for `--set-upstream-to`. The command sets the upstream of the",
    "branch you are on, unless you add the name of another branch. It works only",
    "if your repository already has `origin/feature/task-queue`. If the branch is",
    "not on the server yet, use `git push -u origin feature/task-queue` instead.",
    "A renamed branch needs a new upstream too: after `git branch -m old new`,",
    "the upstream is still `origin/old`. `git branch --unset-upstream` removes",
    "the upstream."
  ],
  figure: [
    "the first line of git status -sb:",
    "  ## main...origin/main [ahead 2]    main has an upstream",
    "  ## feature/x                       feature/x has none",
    "",
    "git branch -u origin/feature/x     sets it, and pushes nothing",
    "git push -u origin feature/x       sets it, and pushes",
    "git branch --unset-upstream        removes it"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  manual:   "git-branch#Documentation/git-branch.txt---unset-upstream"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "You branched with `switch -c`, committed a quick fix, and `git push` refuses: “the current branch has no upstream branch”. What is missing, and how do you fix it without retyping a long branch name?",
  answer: [
    "A new branch has no upstream, so git does not know where to push it. Set the",
    "upstream in the same command that pushes, and write `HEAD` instead of the",
    "branch's name:",
    "$ git push -u origin HEAD"
  ],
  detail: [
    "`HEAD` means the branch you are on, so git creates a branch with the same",
    "name on the server. After this push, `git push` and `git pull` work without",
    "arguments on this branch."
  ],
  figure: [
    "$ git switch -c Component/feature/new_branch",
    "$ git commit -am \"Fix off-by-one in retry count\"",
    "$ git push",
    "fatal: The current branch Component/feature/new_branch has no",
    "       upstream branch.",
    "",
    "$ git push -u origin HEAD      ← HEAD = the branch you are on",
    "$ git push                     ← every time after that"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  manual:   "git-push#Documentation/git-push.txt-gitpushoriginHEAD",
  lab:      "Push a new branch without retyping its name"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "Make a plain `git push` create the upstream by itself for any new branch?",
  answer: [
    "$ git config --global push.autoSetupRemote true",
    "From now on, when you push a branch that has no upstream, git creates the",
    "branch on the server and makes it the upstream."
  ],
  detail: [
    "The setting needs git 2.37 or newer. `git --version` shows your version.",
    "With an older git, use `git push -u origin HEAD` for the first push of each",
    "branch."
  ],
  figure: [
    "git config --global push.autoSetupRemote true",
    "",
    "$ git switch -c fix/retry-count",
    "$ git commit -am \"Fix off-by-one\"",
    "$ git push                     ← also creates the upstream",
    "",
    "git --version                  ← needs 2.37 or newer"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  manual:   "git-config#Documentation/git-config.txt-pushautoSetupRemote"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "You created `fix/queue-full` from `origin/main` and committed. Now `git push` refuses: the upstream branch “does not match the name of your current branch”. Git suggests two other pushes. Which of them do you not want?",
  answer: [
    "The first one: `git push origin HEAD:main` puts your commit on the server's",
    "`main`. Use the second one, and add `-u`:",
    "$ git push -u origin HEAD",
    "Git refused because your branch has the wrong upstream. When you create a",
    "branch from `origin/main`, git makes `origin/main` the upstream of the new",
    "branch. And `git push` without arguments does not push to a branch with a",
    "different name."
  ],
  detail: [
    "With `-u`, `origin/fix/queue-full` becomes the new upstream, so your next",
    "`git push` works. The first suggestion is dangerous on a shared server. It",
    "puts your commit on the server's `main` before a colleague has looked at it,",
    "unless the server refuses direct pushes to `main`. The setting",
    "`push.autoSetupRemote` does not help here. It acts only when a branch has no",
    "upstream, and this branch has one. To avoid the problem, use `--no-track`",
    "when you create the branch: `git switch --no-track -c fix/queue-full",
    "origin/main`. The branch then starts without an upstream."
  ],
  figure: [
    "$ git switch -c fix/queue-full origin/main",
    "branch 'fix/queue-full' set up to track 'origin/main'.",
    "$ git push",
    "fatal: The upstream branch of your current branch does not match",
    "the name of your current branch.  To push to the upstream branch",
    "on the remote, use",
    "",
    "    git push origin HEAD:main      ← goes to the server's main",
    "",
    "To push to the branch of the same name on the remote, use",
    "",
    "    git push origin HEAD           ← goes to fix/queue-full there"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  manual:   "git-switch#Documentation/git-switch.txt---no-track"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "Make `pull` refuse whenever it would need a merge commit?",
  answer: [
    "$ git pull --ff-only",
    "$ git config --global pull.ff only",
    "The flag works for one pull, and the setting for every pull. Git then either",
    "fast-forwards your branch or stops with an error."
  ],
  detail: [
    "If git stops, you have commits that the server does not have, and the server",
    "has commits that you do not have. On `main`, that often means that you",
    "committed there by mistake. The error tells you this before git makes a",
    "merge commit that you could push to the server."
  ],
  figure: [
    "$ git pull --ff-only",
    "fatal: Not possible to fast-forward, aborting.",
    "       ↑ both sides have new commits: look at yours first"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  manual:   "git-pull#Documentation/git-pull.txt---ff-only"
},

{
  stage:    "05 sync basics",
  level:    "basics",
  question: "A colleague pushed `feature/parser` and you have fetched it. Get a local branch tracking it, in one command with no flags.",
  answer: [
    "$ git switch feature/parser",
    "You have no local branch with this name, and exactly one remote has a branch",
    "with this name. So git creates a local `feature/parser` from your record,",
    "`origin/feature/parser`, and pairs it with the remote's branch."
  ],
  detail: [
    "Git looks only at your records of the remote's branches, and does not ask",
    "the server. If it does not find the branch, run `git fetch` first. If two",
    "remotes have a branch with this name, git stops with an error, because it",
    "cannot know which one you want. Name the remote yourself: `git switch",
    "--track origin/feature/parser`. Or tell git which remote to use whenever",
    "several remotes have a branch with the same name: `git config",
    "checkout.defaultRemote origin`."
  ],
  figure: [
    "origin/feature/parser     exists: you have fetched it",
    "feature/parser            does not exist yet",
    "",
    "git switch feature/parser",
    "  → creates the local branch feature/parser",
    "  → makes origin/feature/parser its upstream",
    "",
    "if two remotes have this name: git stops, and you name the remote"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  manual:   "git-switch#Documentation/git-switch.txt---guess"
},

{
  stage:    "05 sync basics",
  level:    "intermediate",
  question: "Which of your commits has the server not got yet, and which of its commits have you not merged?",
  answer: [
    "$ git log @{u}.. --oneline      yours, not yet pushed",
    "$ git log ..@{u} --oneline      the server's, not yet merged",
    "`@{u}` means the upstream of the branch you are on, so the same two commands",
    "work on every branch that has an upstream."
  ],
  detail: [
    "These are ranges with one end missing, and git puts `HEAD` there. So",
    "`@{u}..` is `@{u}..HEAD`: the commits that you have and the upstream does",
    "not. And `..@{u}` is `HEAD..@{u}`: the commits that the upstream has and you",
    "do not. In `[ahead 2, behind 3]`, from `git status -sb`, the 2 and the 3",
    "count these same commits. Run `git fetch` first, because `@{u}` is only your",
    "record of the server's branch. `@{push}` is similar: it means the branch",
    "that `git push` would update. The two are different if, for example, you",
    "pull from one remote and push to another."
  ],
  figure: [
    "        ┌── C1 ── C2            (HEAD)",
    "A ── B ─┤",
    "        └── S1 ── S2 ── S3      (@{u}, here origin/main)",
    "",
    "git log @{u}..   →  C1 C2       ahead 2",
    "git log ..@{u}   →  S1 S2 S3    behind 3",
    "git status -sb   →  [ahead 2, behind 3]"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "a-commit-by-any-other-name",
  manual:   "gitrevisions#Documentation/gitrevisions.txt-branchnamepushegmasterpushp"
},

{
  stage:    "06 conflicts",
  level:    "basics",
  question: "A merge stops with `CONFLICT (content)`. Which command shows you what is left to do?",
  answer: [
    "$ git status",
    "A *conflict* means that both branches changed the same lines in different",
    "ways, so git cannot choose for you. Git calls a file with a conflict",
    "*unmerged*, and `git status` lists it under *Unmerged paths*. The merge is",
    "still in progress until you finish it or abandon it."
  ],
  detail: [
    "Git merges everything that it can merge by itself. If it could merge a file",
    "completely, it stages the file, and you do not have to do anything with it.",
    "Above the lists, `git status` also prints the two commands you can choose",
    "from now: one finishes the merge, and one abandons it."
  ],
  figure: [
    "$ git status",
    "You have unmerged paths.",
    "  (fix conflicts and run \"git merge --continue\")",
    "  (use \"git merge --abort\" to abort the merge)",
    "",
    "Changes to be committed:      ← git merged these by itself",
    "        modified:   src/states.py",
    "",
    "Unmerged paths:               ← here you have to decide",
    "        both modified:   src/runner.py"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  lab:      "Trigger the conflict and read it"
},

{
  stage:    "06 conflicts",
  level:    "basics",
  question: "The three markers git writes into a conflicted file?",
  answer: [
    "Your side, the version from the branch you are on, is between `<<<<<<<` and",
    "`=======`. The other side, from the branch that you merge, is between",
    "`=======` and `>>>>>>>`. To *resolve* the conflict, edit the part from",
    "`<<<<<<<` to `>>>>>>>` until it contains the text you want, and delete all",
    "three marker lines."
  ],
  detail: [
    "Git calls your side *ours* and the other side *theirs*. The final text can",
    "be one of the two, a mix of both, or something new. `git add` does not check",
    "the file, so a marker that you forgot gets committed. From git 2.56, `git",
    "add --resolved` does check."
  ],
  figure: [
    "<<<<<<< HEAD",
    "  QUEUE_DEPTH = 16        ← ours: the branch you are on",
    "=======",
    "  QUEUE_DEPTH = 8         ← theirs: the branch you merge",
    ">>>>>>> feature/task-queue",
    "",
    "grep -rn \"<<<<<<<\" src/    ← finds a marker that you forgot"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  lab:      "Trigger the conflict and read it"
},

{
  stage:    "06 conflicts",
  level:    "basics",
  question: "You’ve fixed a conflicted file. The two steps that finish the merge?",
  answer: [
    "$ git add src/runner.py",
    "$ git merge --continue",
    "`git add` tells git that the conflicts in this file are resolved. When no",
    "unmerged file is left, `git merge --continue` makes the merge commit, and",
    "the merge is finished."
  ],
  detail: [
    "Git counts a file as resolved as soon as you stage it. `git add` does not",
    "check the text, so look for forgotten markers before you continue. From git",
    "2.56, `git add --resolved` does that check for you: it stages only the files",
    "that were in conflict, and it refuses while one of them still contains a",
    "marker. It checks nothing else. Some conflicts have no markers, for example",
    "when one side deleted the file, or when the file is binary (not text).",
    "`--resolved` stages such a file as it is, even if you have not decided yet.",
    "If you want the file to be deleted, run `git rm <file>`. A line that only",
    "looks like a marker, such as seven `=` under a Markdown heading, also makes",
    "`--resolved` refuse. Stage that file with `git add <file>`."
  ],
  figure: [
    "                     a forgotten marker   edits in other files",
    "git add <file>       is staged too        are not staged",
    "git add -A           is staged too        become part of the merge;",
    "                                          --abort then deletes them",
    "git add --resolved   git refuses, and     are not staged",
    "  (git 2.56+)        stages nothing",
    "",
    "git status             ← are there still unmerged files?",
    "git merge --continue"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  manual:   "git-add#Documentation/git-add.txt---resolved",
  lab:      "Resolve, finish, and inspect the merge commit"
},

{
  stage:    "06 conflicts",
  level:    "basics",
  question: "Abandon a half-done merge and return to the pre-merge state?",
  answer: [
    "$ git merge --abort"
  ],
  detail: [
    "Your files and the index go back to how they were before the merge. If you",
    "started the merge with uncommitted changes, git cannot always bring those",
    "back, so commit them before you merge."
  ],
  figure: [
    "git merge --abort     undoes the whole merge",
    "git status            no conflicts, and no merge in progress"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "Mix the two sides, then abandon the merge"
},

{
  stage:    "06 conflicts",
  level:    "intermediate",
  question: "A conflict shows you two versions of a line. How do you make git also show the version that both sides started from?",
  answer: [
    "$ git config --global merge.conflictStyle zdiff3",
    "Each new conflict then has a third section, which starts with `|||||||`. It",
    "holds the common ancestor's version, the text that both sides started from."
  ],
  detail: [
    "The two sides alone show you where the branches differ, but they do not show",
    "what each branch changed. If you see the old text too, you can keep both",
    "changes instead of undoing one by accident. `zdiff3` also keeps a conflict",
    "short: lines at its start or end that are the same on both sides stay",
    "outside the markers. `zdiff3` needs git 2.35 or newer. The older style",
    "`diff3` leaves those lines inside the markers. Without `--global`, the",
    "setting applies only to the current repository. If you already have a",
    "conflict in a file, `git checkout --conflict=zdiff3 <file>` writes the file",
    "again, with its conflicts in this style. You lose the edits you made to that",
    "file since the merge stopped."
  ],
  figure: [
    "<<<<<<< HEAD",
    "QUEUE_DEPTH = 32          ← ours",
    "||||||| 21a8961",
    "QUEUE_DEPTH = 8           ← what both sides started from",
    "=======",
    "QUEUE_DEPTH = 16          ← theirs",
    ">>>>>>> feature/retry",
    "",
    "both sides raised it from 8, so you have to decide"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "See what both sides started from"
},

{
  stage:    "06 conflicts",
  level:    "intermediate",
  question: "One whole side of the conflict is correct. Take it without hand-editing?",
  answer: [
    "$ git checkout --ours src/runner.py",
    "$ git checkout --theirs src/runner.py",
    "Each command writes one side's version of the whole file into your working",
    "tree, and stages nothing. The conflict counts as resolved when you stage the",
    "file with `git add`."
  ],
  detail: [
    "In a merge, *ours* is the branch you are on, and *theirs* is the branch you",
    "named in `git merge`. (In a rebase, the two names are swapped. You do not",
    "need that yet. It comes in stage 07.) Both commands take the *whole file*",
    "from one side, including the parts that had no conflict. That is right for a",
    "file that a tool generates. It is wrong when the side that you did not take",
    "also changed other parts of the file, because you lose those changes. So",
    "look at the file before you stage it. To get the conflict back, run `git",
    "checkout --merge <file>`."
  ],
  figure: [
    "git checkout --ours <file>     your side's version of the whole file",
    "git checkout --theirs <file>   the other side's version of it",
    "",
    "then: git add <file>, and git merge --continue"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "Take one whole side, and see what it costs"
},

{
  stage:    "06 conflicts",
  level:    "intermediate",
  question: "You hand-edited a conflicted file into a mess. Get the conflict back exactly as git wrote it?",
  answer: [
    "$ git checkout --merge src/runner.py",
    "Or `git restore --merge src/runner.py`. Git merges this one file again and",
    "writes the markers back into it. Your edits to the file are lost."
  ],
  detail: [
    "During a conflict, the index holds three versions of the file, each with a",
    "number: 1 is the common ancestor's, 2 is ours, and 3 is theirs. From these",
    "three, git can build the file with its markers as often as you want. If one",
    "side deleted the file, the number of that side is missing. With",
    "`--conflict=zdiff3` in place of `--merge`, the markers also show the",
    "ancestor's version. `git checkout --merge` and `git restore --merge` change",
    "only the file that you name. `git merge --abort` undoes the whole merge."
  ],
  figure: [
    "$ git ls-files -u src/runner.py",
    "100644 bc94f0e 1  src/runner.py    ← the common ancestor's",
    "100644 54916db 2  src/runner.py    ← ours",
    "100644 73ba2c8 3  src/runner.py    ← theirs",
    "",
    "git checkout --merge src/runner.py             ← the markers again",
    "git checkout --conflict=zdiff3 src/runner.py   ← and the ancestor"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "Take one whole side, and see what it costs"
},

{
  stage:    "06 conflicts",
  level:    "intermediate",
  question: "You are resolving a conflict. Which command shows the lines of the file that match neither side?",
  answer: [
    "$ git diff",
    "During a conflict, `git diff` prints a *combined diff*: it compares your",
    "file with both sides at once, and shows only the places that match neither",
    "of them. You see the text that you wrote yourself, and any marker that you",
    "forgot."
  ],
  detail: [
    "If you took one side's text at each conflict, you see only the header of the",
    "diff. There is one exception: if two conflicts are only a few lines apart",
    "and you took different sides, git shows both places, because together they",
    "match neither side. `git diff --ours` and `git diff --theirs` compare the",
    "file with one side only. `git log --merge -p <file>` shows the commits on",
    "both branches that changed the file, which often explains why they conflict."
  ],
  figure: [
    "$ git diff",
    "diff --cc src/runner.py",
    "@@@ -1,2 -1,2 +1,2 @@@",
    "- QUEUE_DEPTH = 32     ← ours, and not in your file",
    " -QUEUE_DEPTH = 16     ← theirs, and not in your file",
    "++QUEUE_DEPTH = 24     ← in your file, and on neither side",
    "  RETRIES = 1          ← the same in all three versions"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "Mix the two sides, then abandon the merge"
},

{
  stage:    "06 conflicts",
  level:    "intermediate",
  question: "Merge `feature/retry`, and take its version wherever the two sides conflict, without opening a file?",
  answer: [
    "$ git merge -X theirs feature/retry",
    "Where both sides changed the same lines, git takes the version of",
    "`feature/retry` and does not stop. It merges everything else as usual. `-X",
    "ours` takes your side instead."
  ],
  detail: [
    "`git checkout --theirs <file>` does something else: it takes one whole file,",
    "after the merge has stopped. `-s ours` does something else too: git makes a",
    "merge commit that contains only your side. The other branch then counts as",
    "merged, but you have none of its changes. With `-X`, git leaves out one side",
    "of each conflict and does not show it to you. Use it for files that a tool",
    "generates, and resolve the conflicts yourself in code that people write. Git",
    "still stops if one side deleted a file that the other side changed."
  ],
  figure: [
    "-X theirs                  the hunks that conflict",
    "checkout --theirs <file>   one whole file, after the merge stops",
    "-s ours                    everything: you get none of their changes",
    "",
    "one hunk conflicts, and each side also has one hunk of its own:",
    "  -X theirs  →  their version of the conflict, and both other hunks",
    "  -s ours    →  your files, as they were before the merge"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "Decide the winner before the merge starts"
},

{
  stage:    "06 conflicts",
  level:    "intermediate",
  question: "Resolve a conflicted file in a three-pane editor instead of by hand?",
  answer: [
    "$ git mergetool",
    "Git opens each unmerged file in the tool that you configured. The tool shows",
    "your side, their side, and the merged file that you are writing, each in its",
    "own part of the window, called a *pane*."
  ],
  detail: [
    "`git mergetool --tool-help` prints two lists: the tools that git can use on",
    "your computer now, and the ones it could use if you installed them. Choose",
    "one from the first list, and save its name in the setting `merge.tool`. When",
    "you save the file and close the tool, git stages the file for you. The file",
    "then counts as resolved, even if you left a conflict in it, so check it",
    "before you continue. Git also keeps a copy of each file with its markers,",
    "under a name that ends in `.orig`. If you do not want these copies, set",
    "`mergetool.keepBackup` to `false`."
  ],
  figure: [
    "git mergetool --tool-help          the tools you can use",
    "git config --global merge.tool <a name from that list>",
    "git config --global mergetool.keepBackup false",
    "",
    "what the tool calls the versions of the file:",
    "  LOCAL    ours",
    "  REMOTE   theirs",
    "  BASE     the common ancestor's",
    "  MERGED   the file you are writing"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  manual:   "git-mergetool#Documentation/git-mergetool.txt---tool-help"
},

{
  stage:    "06 conflicts",
  question: "Ask what a merge *would* do, conflicts included, without touching your working tree?",
  answer: [
    "`git merge-tree` calculates the merge without changing your files or the",
    "index, and prints the result. Every command also returns a number when it",
    "ends, its *exit code*. Here 0 means that the merge would succeed, and 1",
    "means that it would stop with a conflict.",
    "$ git merge-tree --write-tree HEAD feature"
  ],
  detail: [
    "`--write-tree` needs git 2.38 or newer. First the command prints the ID of",
    "the *tree* that the merge would produce. A tree is git's record of what a",
    "directory contains. Then it lists the files with conflicts. It also works in",
    "a repository without a working tree, such as the ones on a server. `git",
    "merge --no-commit` looks similar, but it is a real merge. It changes your",
    "files and the index, and stops before the merge commit, so the merge is",
    "still in progress. To go back, run `git merge --abort`."
  ],
  figure: [
    "$ git merge-tree --write-tree HEAD feature/retry",
    "3a5f01c…                        ← the tree the merge would produce",
    "100644 … 1  src/runner.py      ← the common ancestor's version",
    "100644 … 2  src/runner.py      ← ours",
    "100644 … 3  src/runner.py      ← theirs",
    "Auto-merging src/runner.py",
    "CONFLICT (content): Merge conflict in src/runner.py",
    "",
    "$ echo $?          # 1: the real merge would stop with a conflict",
    "$ git status -sb   # no changes: your files are as they were"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  manual:   "git-merge-tree#OUTPUT",
  lab:      "Ask git what the merge would do, before running it"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "Replay your feature branch’s commits on top of the latest `main`?",
  answer: [
    "$ git switch feature",
    "$ git rebase main",
    "A *rebase* goes to `main`'s tip and *replays* your commits there: one by",
    "one, it makes each change again as a new commit. At the end, it moves",
    "`feature` to the last new commit.",
    "| before:  C4 ── F1 ── F2 ── F3          ← feature (HEAD)",
    "|            \\",
    "|             C5                         ← main",
    "|",
    "| after:   C4 ── C5 ── F1'── F2'── F3'   ← feature (HEAD)",
    "|                ↑",
    "|                main"
  ],
  detail: [
    "The mark ' means a copy: F1' is a copy of F1. After the rebase, the history",
    "looks as if you had created `feature` from C5. If you want your commits on",
    "top of the server's `main`, run `git fetch` first. Then rebase onto",
    "`origin/main`, your record of the server's `main`, because your own `main`",
    "can be out of date. In this example, you have fetched a new commit C6 from",
    "the server, and your `main` is still on C5:",
    "| C4 ── F1 ── F2 ── F3      ← feature (HEAD)",
    "|   \\",
    "|    C5 ── C6               ← origin/main",
    "|    ↑",
    "|    main",
    "`git rebase main` puts your commits after C5, so your branch does not get",
    "the server's C6. `git rebase origin/main` puts them after C6:",
    "| C4 ── C5 ── C6 ── F1'── F2'── F3'   ← feature (HEAD)"
  ],
  figure: [
    "$ git rebase main",
    "Successfully rebased and updated refs/heads/feature."
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "Rebase onto the trunk and watch the hashes change"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "What happens to the hashes of rebased commits?",
  answer: [
    "Every commit that the rebase replays gets a new hash. The rebase makes",
    "*copies* of your commits on the new *base*, the commit that the branch now",
    "starts from. A copy makes the same change as the original. But it has a",
    "different parent, so it also has a different hash.",
    "| old:  C4 ── F1 ── F2 ── F3       no branch points here any more",
    "| new:  C5 ── F1'── F2'── F3'      ← feature (HEAD)"
  ],
  detail: [
    "Git calculates a commit's hash from everything in the commit: its files, its",
    "message, its author, its dates and its parents. If a commit gets a new",
    "parent, its hash changes. Then the next commit has a new parent too, so its",
    "hash changes as well, and so on up to the tip. When you replace commits with",
    "new copies, you are *rewriting history*. On a shared branch this causes",
    "trouble, because everyone else still has the old commits. In your own",
    "repository, git keeps the old commits for some weeks, so they are not lost",
    "at once."
  ],
  figure: [
    "before:  9c8b7a6 Add overflow counter",
    "         4d5e6f7 Add queue skeleton",
    "",
    "after :  e5b62af Add overflow counter",
    "         0bf1e28 Add queue skeleton",
    "",
    "same messages, new hashes"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "Rebase onto the trunk and watch the hashes change"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "A rebase stops on a conflict. What steps do you repeat, and which command do you avoid until it finishes?",
  answer: [
    "**Resolve the conflict → `git add` → `git rebase --continue`.** Repeat these",
    "steps for each commit that stops with a conflict. Do not run `git commit`",
    "during a rebase, because `--continue` makes the commit for you."
  ],
  detail: [
    "A rebase replays your commits one at a time. So the same file can have a",
    "conflict several times, once for each commit that changes it. A merge is",
    "different: there, you resolve all conflicts in one commit. After",
    "`--continue`, git opens your editor with the commit's old message. Save the",
    "message and close the editor, and the rebase goes on. If you use `git",
    "commit` instead, the new commit gets your name and today's date, even if a",
    "colleague wrote the original. `--continue` keeps the original author and",
    "date."
  ],
  figure: [
    "a rebase that replays three commits:",
    "",
    "  F1 ✓ ─▶ F2 ✗ conflict ─▶ resolve ─▶ add ─▶ --continue ─▶ F3 ✓",
    "",
    "each ✗ needs its own resolve, add and --continue"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-rebase#Documentation/git-rebase.txt---continue"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "Besides `--continue`, the two other exits from a conflicted rebase?",
  answer: [
    "`git rebase --skip` leaves out the commit that has the conflict, and goes on",
    "with the next one. `git rebase --abort` stops the rebase and puts your",
    "branch and your files back as they were before it."
  ],
  detail: [
    "Use `--skip` if you do not need the commit any more, for example because",
    "`main` already has the same change from another commit. Be careful: if you",
    "skip a commit whose change you still need, the change is missing from your",
    "branch, and git does not warn you."
  ],
  figure: [
    "when a rebase has stopped with a conflict:",
    "",
    "  --continue   makes the commit that you resolved, and goes on",
    "  --skip       leaves this commit out, and goes on",
    "  --abort      puts everything back as it was before the rebase"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-rebase#Documentation/git-rebase.txt---skip"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Which side is “ours” and which is “theirs”, and why does the answer flip during a rebase?",
  answer: [
    "In a **merge**, “ours” is the branch you are on, and “theirs” is the branch",
    "that you merge. In a **rebase**, “ours” is the branch that you replay",
    "*onto*, and “theirs” is your own commit, the one that git is replaying now.",
    "The reason is that a rebase starts at the tip of the branch that you replay",
    "onto, and adds your commits there."
  ],
  detail: [
    "Almost everyone finds this surprising at first, so read the labels at the",
    "conflict markers before you choose a side. In this example, you rebase",
    "`feature` onto `main`. Git has replayed F1, and F2 has a conflict:",
    "| C1 ── C2 ── C3 ── F1'     ← HEAD",
    "|         \\",
    "|          F1 ── F2         ← feature",
    "`main` is on C3. During a rebase, HEAD points directly to a commit, here",
    "F1', and not to a branch. This state is called a *detached HEAD*. “Ours” is",
    "the version at HEAD: it has `main`'s changes, and also the changes that git",
    "has already replayed. “Theirs” is the version in F2. `feature` moves to the",
    "new commits only when the rebase has finished."
  ],
  figure: [
    "you merge feature into main:",
    "  <<<<<<< HEAD                  ours:   main",
    "  >>>>>>> feature               theirs: feature",
    "",
    "you rebase feature onto main:",
    "  <<<<<<< HEAD                  ours:   main, and what git has",
    "                                        already replayed",
    "  >>>>>>> 5e6f7a8 (Add parser)  theirs: your own commit"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  manual:   "git-checkout#Documentation/git-checkout.txt---ours",
  lab:      "The replay that stops"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "The same conflict keeps returning every time you rebase onto the moving trunk. Which setting makes git replay your past resolution automatically?",
  answer: [
    "$ git config --global rerere.enabled true",
    "*rerere* is short for “reuse recorded resolution”. When you resolve a",
    "conflict, git saves your resolution. When the same conflict comes back, git",
    "writes the saved resolution into the file."
  ],
  detail: [
    "The rebase still stops, so you can check the file. Then run `git add` and",
    "`git rebase --continue` as usual. Git uses a saved resolution only if the",
    "text of the conflict is exactly the same. If you saved a wrong resolution,",
    "`git rerere forget <file>` deletes it, but only while the file has that",
    "conflict. The saved resolutions are in `.git/rr-cache` in your own",
    "repository, and a push does not send them."
  ],
  figure: [
    "first rebase:  conflict ─▶ you resolve it ─▶ git saves your resolution",
    "",
    "next rebase:   the same conflict",
    "               Resolved 'src/queue.py' using previous resolution.",
    "               ─▶ you check it, git add, --continue"
  ],
  proGit:   "Git-Tools-Rerere",
  manual:   "git-rerere#Documentation/git-rerere.txt-forgetpathspec"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "You rebased onto main, but main’s changes don’t appear as “your” commits in `git log`. Where are they?",
  answer: [
    "In the list from `git log`, they are below your commits, because they are",
    "ancestors of your commits. A branch contains *every commit that you can",
    "reach from its tip* when you go from parent to parent, including commits",
    "that other people wrote. So your files already have `main`'s changes."
  ],
  detail: [
    "To check this, run `git diff main --stat`. If it lists only files that you",
    "changed, your branch has everything from `main`. If your editor still shows",
    "an old version of a file, open the file again. The file on the disk is",
    "correct."
  ],
  figure: [
    "C3 ── C4 ── C5 ── F1'── F2'── F3'   ← feature (HEAD)",
    "            ↑",
    "            main",
    "",
    "git log                F3' F2' F1' C5 C4 C3 …   everything",
    "git log main..HEAD     F3' F2' F1'              only your commits"
  ],
  proGit:   "Git-Branching-Rebasing",
  lab:      "Rebase onto the trunk and watch the hashes change"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Rebase refuses to start because you have uncommitted changes. What are the two ways past it?",
  answer: [
    "Stash your changes yourself, or let git stash them for every rebase:",
    "$ git config --global rebase.autoStash true"
  ],
  detail: [
    "With this setting, git stashes your changes before the rebase and puts them",
    "back after it. So your working tree can show changes right after a rebase:",
    "they are the ones that you had before. If your changes conflict with the new",
    "files, git tells you, and keeps your changes in the stash too. If you want",
    "this for one rebase only, use `git rebase --autostash`."
  ],
  figure: [
    "$ git rebase origin/main",
    "error: cannot rebase: You have unstaged changes.",
    "error: Please commit or stash them.",
    "",
    "you do it:     git stash",
    "               git rebase origin/main",
    "               git stash pop",
    "",
    "git does it:   git config --global rebase.autoStash true"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-rebase#Documentation/git-rebase.txt---autostash",
  lab:      "Reorder a branch so that main can take one commit"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Can you try a rebase without running it?",
  answer: [
    "Not completely. `git rebase` has no *dry run*, a way to show what would",
    "happen without doing it. That is because the conflicts in one commit depend",
    "on how you resolve the conflicts in the commits before it. But you can list",
    "the commits that git will replay:",
    "$ git log --oneline main..HEAD"
  ],
  detail: [
    "You can also ask whether your branch as a whole conflicts with `main`. `git",
    "merge-tree --write-tree main HEAD` calculates a merge of `main` and your",
    "branch, and does not change your files. If it prints no `CONFLICT` line, a",
    "merge would have no conflict. A rebase can still stop with a conflict,",
    "because it replays the commits one at a time. You can always go back: with",
    "`git rebase --abort` during the rebase, and with `git reset --hard",
    "ORIG_HEAD` right after it. `ORIG_HEAD` is git's name for the commit where",
    "your branch was before the rebase. Be careful: `git reset --hard` also",
    "deletes uncommitted changes. That is all you need to know about `reset` for",
    "now. The rest is in stage 10. Git also has a command that can calculate a",
    "whole rebase without changing anything: `git replay --ref-action=print",
    "--onto main main..HEAD`. Git's manual calls `git replay` experimental, so it",
    "may still change."
  ],
  figure: [
    "which commits?    git log --oneline main..HEAD",
    "any conflicts?    git merge-tree --write-tree main HEAD",
    "                  (for the branch as a whole)",
    "",
    "to go back:",
    "  git rebase --abort             during the rebase",
    "  git reset --hard ORIG_HEAD     right after it"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  manual:   "git-replay#Documentation/git-replay.txt---ref-actionmode",
  lab:      "Preview the rebase before you run it"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "After rebasing a branch that was already pushed, plain `git push` is rejected. Why, and what’s the correct next command?",
  answer: [
    "The server's branch has the old commits, and your branch has new copies",
    "instead. Your push would remove the old commits from the server's branch, so",
    "git refuses it. Here you want to remove the old commits, because the copies",
    "replace them. So tell git to overwrite the server's branch. This is called a",
    "*force-push*:",
    "$ git push --force-with-lease",
    "Do not use `--force`, because it also deletes commits that a colleague has",
    "just pushed."
  ],
  detail: [
    "The push is not a fast-forward, because the server's F2 is not an ancestor",
    "of your F2'. Your repository now has both versions of the branch:",
    "| C4 ── F1 ── F2          ← origin/feature",
    "|   \\",
    "|    C5 ── F1'── F2'      ← feature (HEAD)",
    "Git's message says that your branch is behind, and suggests `git pull`. Do",
    "not do that here: a pull would bring the old commits back into your branch."
  ],
  figure: [
    "$ git push",
    " ! [rejected]  feature -> feature (non-fast-forward)",
    "",
    "$ git push --force-with-lease",
    " + b96c84f...570dacc feature -> feature (forced update)",
    "   ↑ F2      ↑ F2'"
  ],
  proGit:   "Git-Branching-Rebasing",
  lab:      "Rebase a pushed branch and push it again"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "`--force` vs `--force-with-lease`?",
  answer: [
    "Both replace the server's branch with yours. `--force-with-lease` first",
    "checks that the server's branch is still where your record of it says. For",
    "`feature`, your record is `origin/feature`. This check is called the",
    "*lease*. If someone has pushed since your last fetch, git refuses with",
    "“stale info”. `--force` checks nothing, so it also deletes commits that",
    "someone else has pushed."
  ],
  detail: [
    "In this example, a colleague pushed S1 after your last fetch, and you",
    "rebased your branch onto C2:",
    "| server:  C1 ── F1 ── S1    ← feature",
    "| yours:   C1 ── F1          ← origin/feature",
    "|            \\",
    "|             C2 ── F1'      ← feature (HEAD)",
    "With `--force`, your branch replaces the server's branch, and S1 is lost.",
    "The lease compares the server's `feature`, which is on S1, with your",
    "`origin/feature`, which is on F1. They are different, so git refuses. But",
    "in one case the lease does not protect you. Some editors run `git fetch` in",
    "the background. Then `origin/feature` moves to S1, and the check passes,",
    "although your branch does not have S1. The setting `push.useForceIfIncludes`",
    "protects you in this case: git then also checks that S1 has been in your",
    "branch."
  ],
  figure: [
    "--force              replaces the server's branch",
    "--force-with-lease   replaces it only if it is still where your",
    "                     origin/feature says. If it is not:",
    "                     ! [rejected]  (stale info)",
    "",
    "to be safe after a background fetch too:",
    "  git config --global push.useForceIfIncludes true"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-push#Documentation/git-push.txt---force-with-lease",
  lab:      "Rebase a pushed branch and push it again"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "A rebase finished cleanly. Do you need to stage or commit anything before pushing?",
  answer: [
    "No. The rebase has already made the commits, and your branch points to the",
    "last one. You only have to push:",
    "$ git push --force-with-lease"
  ],
  detail: [
    "(If this branch was never on the server, a normal push is enough.) If `git",
    "status` shows changes right after a rebase, they are not from the rebase.",
    "Either `rebase.autoStash` has put back the changes that you had before, or",
    "your editor has saved an old copy of a file. Read `git diff` before you",
    "commit them."
  ],
  figure: [
    "$ git status",
    "On branch feature/task-queue",
    "nothing to commit, working tree clean",
    "",
    "$ git push --force-with-lease"
  ],
  proGit:   "Git-Branching-Rebasing",
  lab:      "Rebase a pushed branch and push it again"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "The one-sentence rule for merge vs rebase on your feature branch?",
  answer: [
    "**Rebase if only you have the branch. Merge if someone else has pulled it.**"
  ],
  detail: [
    "If only you have the old commits, the only extra work after a rebase is one",
    "force-push. If a colleague has them too, that colleague has to repair their",
    "own copy of the branch after your rebase."
  ],
  figure: [
    "for a branch that only you have:",
    "",
    "  git fetch origin",
    "  git rebase origin/main",
    "  git push --force-with-lease"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase"
},

{
  stage:    "07 rebasing",
  level:    "basics",
  question: "The golden rule of rebase?",
  answer: [
    "**Never rewrite commits that another clone already has.** You can always",
    "rewrite a branch that only you have, even if you have pushed it. But if",
    "another clone has the commits, correct a mistake with a new commit."
  ],
  detail: [
    "In this example, you rebased `feature` onto C5 and force-pushed it. A",
    "colleague's clone still has the old F1 and F2. When the colleague pulls with",
    "a merge, git combines the old commits with the new ones in the colleague's",
    "clone:",
    "| C4 ── F1 ── F2 ── M      ← feature (HEAD)",
    "|   \\               │",
    "|    C5 ── F1'── F2'┘      ← origin/feature",
    "Now the clone has each of your commits twice, and the colleague's next push",
    "brings the old ones back to the server. To repair this, everyone has to",
    "remove the old commits from their branch by hand, in their own clone. The",
    "rule also applies to clones of your own, for example on a second computer or",
    "on a build server. So before you rewrite commits, ask: does any other clone",
    "have them?"
  ],
  figure: [
    "you may rewrite    commits that you have not pushed",
    "                   a branch that only you have",
    "",
    "never rewrite      main",
    "                   commits that another clone has",
    "",
    "to undo a commit that others have:",
    "  git revert <commit>    makes a new commit that undoes its changes"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "When would you choose merge over rebase to bring trunk changes into your feature branch?",
  answer: [
    "When someone else has pulled your branch. A rebase replaces your commits",
    "with copies that have new hashes, so the colleague's branch does not match",
    "yours any more. A merge adds one commit and changes none of the existing",
    "ones."
  ],
  detail: [
    "There is a second case: a branch that you keep for a long time and rebase",
    "again and again onto a `main` that gets many new commits. The same conflict",
    "can come back in every rebase. `rerere` resolves most of these conflicts for",
    "you. If `rerere` does not help, one merge commit is less work than resolving",
    "the same conflict five times."
  ],
  figure: [
    "only you have the branch     →  rebase   the history is a straight line",
    "someone else has pulled it   →  merge    no commit is rewritten"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Pull, but replay your local commits on top of the incoming ones instead of merging?",
  answer: [
    "$ git pull --rebase",
    "$ git config --global pull.rebase merges",
    "Git fetches, and then replays your commits on top of the server's commits.",
    "The flag does this for one pull, and the setting for every `git pull`",
    "without a flag."
  ],
  detail: [
    "On a shared branch, every pull that merges can add a commit such as “Merge",
    "branch 'main' of git@example.com:repos/taskrunner”. Such commits make the",
    "history longer and tell the reader nothing. After a rebase, your commits",
    "come after the server's commits in a straight line. The disadvantage is that",
    "git replays each of your commits, and each of them can have a conflict. The",
    "value `merges` means that git also keeps the merge commits that you have not",
    "pushed yet. The value `true`, and the flag `--rebase` alone, would leave",
    "those merge commits out. That is all you need to know about the value",
    "`merges` for now. The rest is in stage 14."
  ],
  figure: [
    "git pull --no-rebase",
    "  C1 ── C2 ── L1 ── M     ← main (HEAD)",
    "          \\         │",
    "           S1 ──────┘     ← origin/main",
    "",
    "git pull --rebase",
    "  C1 ── C2 ── S1 ── L1'   ← main (HEAD)",
    "              ↑",
    "              origin/main"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-pull#Documentation/git-pull.txt---rebasetruemergesfalseinteractive",
  lab:      "Collide on the trunk, then recover"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Your `--force-with-lease` went through, and a colleague’s commit is now gone from the server. How did the lease allow that, and which option would have stopped it?",
  answer: [
    "A fetch ran in the background, for example in your editor, and moved your",
    "`origin/feature` to the colleague's commit. The lease only compares the",
    "server's branch with `origin/feature`, and both were on the same commit.",
    "`--force-if-includes` adds the missing check: your branch must have",
    "contained the newest commit of the server's branch at some time.",
    "$ git push --force-with-lease --force-if-includes",
    "$ git config --global push.useForceIfIncludes true"
  ],
  detail: [
    "Before the fetch, the server has S1, and your repository does not:",
    "| server:  C1 ── F1 ── S1    ← feature",
    "| yours:   C1 ── F1          ← origin/feature",
    "|            \\",
    "|             C2 ── F1'      ← feature (HEAD)",
    "The fetch moves `origin/feature` to S1 and does not change your branch. Now",
    "a push with the lease alone would replace F1 and S1 on the server with F1':",
    "| yours:   C1 ── F1 ── S1    ← origin/feature",
    "|            \\",
    "|             C2 ── F1'      ← feature (HEAD)",
    "`--force-if-includes` also reads the *reflog* of `feature`, git's own list",
    "of every commit that the branch has pointed to. (That is all you need to",
    "know about the reflog for now. The rest is in stage 10.) S1 has never been",
    "in your branch, so git refuses with `remote ref updated since checkout`. To",
    "continue, run `git reset --hard origin/feature`, which moves your branch to",
    "S1, and do the rebase again. This is safe only if the server has all your",
    "commits, as it does here. After the reset, S1 is in the reflog of `feature`,",
    "so the same push command works:",
    "| yours:   C1 ── F1 ── S1       ← origin/feature",
    "|            \\",
    "|             C2 ── F1'── S1'   ← feature (HEAD)",
    "The check has limits. If you merge S1 and then remove it from your branch",
    "again, the push still passes, and S1 is lost. `--force-if-includes` does",
    "nothing without `--force-with-lease`, and also nothing if you name the",
    "expected commit yourself, as in `--force-with-lease=<branch>:<commit>`. It",
    "needs git 2.30 or newer."
  ],
  figure: [
    "S1 is on the server, and you …     lease alone   with if-includes",
    "  have not fetched it              refuses       refuses",
    "  fetched it, nothing more         passes  ✗     refuses",
    "  merged it, or rebased onto it    passes        passes",
    "  merged it, then removed it       passes  ✗     passes  ✗",
    "",
    "✗  the push deletes S1 from the server"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "stashing-and-the-reflog",
  manual:   "git-push#Documentation/git-push.txt---force-if-includes",
  lab:      "Force-push after a background fetch"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Nobody else works on your branch, so a plain `--force` can’t hurt anyone. What is wrong with that reasoning?",
  answer: [
    "One part of it is right: nobody else has the old commits, so your rewrite",
    "breaks nobody else's clone. But the server's branch can still get new",
    "commits while you work, and `--force` deletes them. The lease and a second",
    "check look for such commits when you push:",
    "$ git push --force-with-lease --force-if-includes"
  ],
  detail: [
    "Such commits can come from a button on the server's website that updates",
    "your branch, from a program that formats the code automatically (a *bot*),",
    "or from your own second computer. In this example, a bot pushed S1 while you",
    "were rebasing:",
    "| server:  C1 ── F1 ── S1    ← feature",
    "| yours:   C1 ── F1          ← origin/feature",
    "|            \\",
    "|             C2 ── F1'      ← feature (HEAD)",
    "`--force` deletes S1 without a warning. The lease refuses. If a fetch in the",
    "background has already moved `origin/feature` to S1, the lease passes, but",
    "`--force-if-includes` refuses. So you need the golden rule and the two",
    "checks. The golden rule tells you whether you may rewrite the branch at all.",
    "The two checks tell you whether the newest commit of the server's branch has",
    "been in your branch."
  ],
  figure: [
    "what can go wrong              what protects you",
    "another clone has the          the golden rule: never rewrite",
    "  old commits                    commits that another clone has",
    "the server has                 --force-with-lease",
    "  new commits                    with --force-if-includes",
    "",
    "if you work alone, the first cannot happen, but the second can"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-push#Documentation/git-push.txt---force-with-lease",
  lab:      "Force-push after a background fetch"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "You rebased a pushed branch, the push was rejected, and the hint claims your branch is *behind* and suggests `git pull`. What happens if you follow it?",
  answer: [
    "The pull brings your *old* commits back into your branch. The server then",
    "accepts your next push, so the server's branch gets the mistake too. Git",
    "suggests the pull because it only sees that your branch and the server's",
    "branch have different commits. It cannot know that you rewrote yours."
  ],
  detail: [
    "If you have not told git how to pull, the pull stops with `fatal: Need to",
    "specify how to reconcile divergent branches.`, and your branch has not",
    "changed. The pull goes on if you add `--rebase` or `--no-rebase`, or if",
    "`pull.rebase` is set. A pull that merges and a pull that rebases both start",
    "from this state, after your rebase:",
    "| C4 ── F1 ── F2            ← origin/feature",
    "|   \\",
    "|    C5 ── F1'── F2'        ← feature (HEAD)",
    "A pull that merges keeps both versions, so each of your commits is in your",
    "branch twice:",
    "| C4 ── F1 ── F2 ──────┐    ← origin/feature",
    "|   \\                  │",
    "|    C5 ── F1'── F2'── M    ← feature (HEAD)",
    "A pull that rebases replays your branch on top of F2, the old commit on the",
    "server. Git leaves out F1' and F2', because F1 and F2 already have their",
    "changes. It replays only C5, a commit from `main`. So your branch now has a",
    "copy of someone else's commit:",
    "| C4 ── F1 ── F2 ── C5'     ← feature (HEAD)",
    "The right answer to the rejected push is `git push --force-with-lease`. It",
    "replaces the server's branch with yours, but only if the server's branch is",
    "still where your record of it says. The old commits are then gone from the",
    "server's branch."
  ],
  figure: [
    "git pull --no-rebase   your commits twice, and a merge commit",
    "git pull --rebase      a copy of a commit from main",
    "",
    "git push --force-with-lease     ← the right answer",
    "  server still on F2     →  F2' replaces it",
    "  someone else pushed    →  ! [rejected]  (stale info)"
  ],
  proGit:   "Git-Branching-Rebasing",
  lab:      "Follow the bad hint, and watch what it builds"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Before pushing a rebased branch, list the commits it would add to `main`?",
  answer: [
    "$ git log --oneline origin/main..HEAD",
    "You should see only your own commits, each of them once. If there are more,",
    "the branch has commits that do not belong on it."
  ],
  detail: [
    "Look for two things. If you see a commit that someone else made on `main`,",
    "it is a copy of that commit, with a new hash. If you see one of your own",
    "commits twice, the old and the new version of your branch were merged. Both",
    "happen when you pull a branch that you have just rebased. This one command",
    "shows you both problems before your colleagues see them."
  ],
  figure: [
    "right:  F2' F1'               your commits, each of them once",
    "wrong:  C5' F2  F1            a copy of a commit from main",
    "wrong:  M   F2' F1' F2 F1     your commits twice, and a merge commit",
    "",
    "A..B lists the commits that B has and A does not"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Take the stray commit back out"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "The pull already happened: the branch holds copies of trunk commits, or your own commits twice. Clean it without picking commits apart by hand?",
  answer: [
    "If the branch has copies of `main`'s commits, rebase it onto `origin/main`",
    "again, and force-push it:",
    "$ git rebase origin/main",
    "$ git push --force-with-lease",
    "If the branch has your own commits twice, move the branch back to the commit",
    "where your rebase ended, and then force-push it. The reflog shows you the",
    "hash of that commit:",
    "$ git reflog feature",
    "$ git reset --hard <hash>"
  ],
  detail: [
    "A rebase also compares what the commits change. If the branch that you",
    "rebase onto already has the same change, git leaves the commit out and",
    "prints a warning with the hash of that commit. So a rebase repairs a branch",
    "that has copies of `main`'s commits. In this example, git leaves out C5',",
    "because C5 already makes the same change, and replays F1 and F2 on top of",
    "C5:",
    "| before:  C4 ── F1 ── F2 ── C5'   ← feature (HEAD)",
    "|            \\",
    "|             C5                   ← origin/main",
    "|",
    "| after:   C4 ── C5 ── F1'── F2'   ← feature (HEAD)",
    "The second case is a pull that merged. Both versions of your commits are",
    "then on your own branch, and `origin/main` has neither of them. A rebase",
    "would replay both versions, and it would stop with a conflict if two of your",
    "commits changed the same lines. The reflog is easier: it still has the",
    "commit where your rebase ended, in a line with `rebase (finish)`. `git reset",
    "--hard` moves the branch to that commit, changes your files to match, and",
    "deletes uncommitted changes. (That is all you need to know about `reset` for",
    "now. The rest is in stage 10.) Your branch is then as it was before the",
    "pull:",
    "| before:  C4 ── F1 ── F2 ──────┐",
    "|            \\                  │",
    "|             C5 ── F1'── F2'── M   ← feature (HEAD)",
    "|",
    "| after:   C4 ── C5 ── F1'── F2'    ← feature (HEAD)",
    "In both cases, read `git log --oneline origin/main..HEAD` before you push."
  ],
  figure: [
    "a copy of a commit from main:",
    "  $ git rebase origin/main",
    "  warning: skipped previously applied commit c5c0f3e",
    "",
    "your own commits twice:",
    "  $ git reflog feature",
    "  2d05fe1 feature@{0}: pull --no-rebase: Merge made by …",
    "  4ad0c11 feature@{1}: rebase (finish): refs/heads/feature …",
    "  $ git reset --hard 4ad0c11",
    "",
    "in both cases:",
    "  $ git log --oneline origin/main..HEAD    ← only your commits",
    "  $ git push --force-with-lease"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "stashing-and-the-reflog",
  manual:   "git-rebase#Documentation/git-rebase.txt---reapply-cherry-picks",
  lab:      "Take the stray commit back out"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "Your fetch prints `+ ae653d0...58f7c2b topic -> origin/topic  (forced update)`, on a branch you did not change. What is git telling you?",
  answer: [
    "Someone rewrote that branch and force-pushed it. The `+` means that the",
    "update was not a fast-forward: your `origin/topic` pointed to the old",
    "commits, and now it points to the new ones. You did nothing wrong. Git only",
    "tells you what is on the server now."
  ],
  detail: [
    "Git prints this line only once, because `origin/topic` has now moved. If you",
    "also have a local `topic`, it is still on the old commits. So `git status`",
    "says that your `topic` and `origin/topic` “have diverged, and have 1 and 1",
    "different commits each”, although you did not commit anything. `git status`",
    "also suggests `git pull`. Do not do that: the pull would combine the old",
    "commits with the new ones, and your next push would bring the old ones back",
    "to the server. In this example, a colleague changed the message of the last",
    "commit. Before the fetch, `topic` and `origin/topic` both pointed to B.",
    "After the fetch, only `origin/topic` has moved:",
    "| C1 ── A ── B       ← topic",
    "|        \\",
    "|         B'         ← origin/topic"
  ],
  figure: [
    "$ git fetch",
    " + ae653d0...58f7c2b topic -> origin/topic  (forced update)",
    "   ↑ B       ↑ B'",
    "",
    "ae653d0   the old commit, where your topic still is",
    "58f7c2b   the new commit, where origin/topic is now"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  manual:   "git-fetch#_output",
  lab:      "Watch the force-push arrive"
},

{
  stage:    "07 rebasing",
  level:    "intermediate",
  question: "A branch you track was force-pushed. Update your local copy, first when nothing on it is yours, then when some commits are.",
  answer: [
    "First ask git which commits are yours. `git cherry -v origin/topic` lists",
    "the commits that your branch has and `origin/topic` does not. A `-` means",
    "that `origin/topic` already has the same change. A `+` means that it does",
    "not. If every line has a `-`, move your branch to `origin/topic`:",
    "$ git reset --hard origin/topic",
    "If one or more lines have a `+`, replay your commits onto the new version:",
    "$ git rebase origin/topic"
  ],
  detail: [
    "`git reset --hard` moves your branch to `origin/topic` and changes your",
    "files to match. Commits that only you had are then not on the branch any",
    "more, and uncommitted changes are deleted. So run `git cherry` first, and",
    "read the messages of the commits with a `+`. Such a commit is not always",
    "yours: if the rewrite changed or removed an old commit, that old commit gets",
    "a `+` too, and the rebase would bring it back. The rebase sorts the commits",
    "by itself: it leaves out the ones with a `-` (“skipped previously applied",
    "commit”) and replays the ones with a `+`. In this example, you added a",
    "commit N to the old version. `git cherry` marks B with a `-` and N with a",
    "`+`:",
    "| C1 ── A ── B ── N    ← topic (HEAD)",
    "|        \\",
    "|         B'           ← origin/topic",
    "The rebase leaves out B, and puts N on top of the new version:",
    "| C1 ── A ── B'── N'   ← topic (HEAD)"
  ],
  figure: [
    "$ git cherry -v origin/topic",
    "- ae653d0… Add metrics    origin/topic already has this change",
    "+ a8e569d… Add a note     only you have this change",
    "",
    "only -        →  git reset --hard origin/topic",
    "one or more + →  git rebase origin/topic"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  manual:   "git-cherry#_description",
  lab:      "Sort your copy, then follow the rewrite"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Fix the message of the last commit?",
  answer: [
    "$ git commit --amend -m \"Add configurable queue depth\"",
    "Git replaces the last commit with a new one that has this message. If you",
    "have staged changes, they become part of the new commit too."
  ],
  detail: [
    "Without `-m`, git opens your editor with the old message, so you do not have",
    "to type the whole message again. With or without `-m`, the new commit has a",
    "new hash. So if you have already pushed the old commit, you need `git push",
    "--force-with-lease` afterwards."
  ],
  figure: [
    "git commit --amend -m \"New subject\"    replaces the message",
    "git commit --amend                     opens the old message in",
    "                                       your editor"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "doing-a-soft-reset",
  lab:      "Commit the remainder, then fix its message"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "You forgot to stage one file for the last commit. Add it to that commit, and keep the message?",
  answer: [
    "$ git add src/queue.py",
    "$ git commit --amend --no-edit",
    "`--no-edit` keeps the old message."
  ],
  detail: [
    "Without `--amend`, you would need a second commit with a message such as",
    "“forgot a file”, and many such commits make a history hard to read. This is",
    "the most common use of `--amend`, so the example config of this deck has an",
    "alias for it, `git fixit`."
  ],
  figure: [
    "[alias]",
    "    fixit = commit --amend --no-edit",
    "",
    "$ git add src/queue.py",
    "$ git fixit"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "doing-a-soft-reset",
  lab:      "Repair the last commit, keep the rest"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "The last commit has a broken line. The fix is in your working tree, together with unfinished work. Put only the fix into that commit?",
  answer: [
    "Stage only the fix, and then amend:",
    "$ git add -p src/runner.py",
    "$ git commit --amend --no-edit",
    "Git makes the new commit from the old commit and from what is staged. It",
    "does not use your unstaged changes, so you do not need a stash."
  ],
  detail: [
    "The unfinished work stays in your working tree, and you can commit it later.",
    "If the fix and the unfinished work are in the same hunk, use `s` or `e` to",
    "separate them. If you have already staged everything, `git restore --staged",
    "-p` lets you take the unfinished work out of the index again, one hunk at a",
    "time. Be careful: here, `y` means *unstage*, the opposite of what it means",
    "in `git add -p`. If you have already pushed the commit, you need `git push",
    "--force-with-lease` afterwards."
  ],
  figure: [
    "working tree           the fix, and an unfinished start()",
    "",
    "git add -p             stages only the fix",
    "git commit --amend     makes a new commit: the same message,",
    "                       and the line is correct",
    "",
    "working tree           still has start(), not committed"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "doing-a-soft-reset",
  lab:      "Repair the last commit, keep the rest"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "What does `--amend` do to the old commit?",
  answer: [
    "It replaces the old commit. Git makes a new commit, with a new hash, and",
    "moves your branch to it. The old commit is not on a branch any more, but the",
    "reflog still has it for about 30 days."
  ],
  detail: [
    "Git never changes an existing commit. The new commit has the same parent as",
    "the old commit, so the branch now goes from that parent to the new commit.",
    "The consequences are the same as after a rebase. If the old commit is",
    "already on the server, you need a force-push. And if a colleague has the old",
    "commit, they keep it until they repair their own copy of the branch."
  ],
  figure: [
    "before:  C1 ── C2 ── C3       ← main (HEAD)",
    "",
    "after:   C1 ── C2 ── C3'      ← main (HEAD)",
    "                 \\",
    "                  C3          only the reflog still has it"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "doing-a-soft-reset",
  lab:      "Commit the remainder, then fix its message"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "The last commit has the wrong author or a wrong date. Fix it without touching the content?",
  answer: [
    "$ git commit --amend --author=\"Your Name <you@example.com>\" --no-edit",
    "$ git commit --amend --date=now --no-edit",
    "The first command changes the author. The second one sets the author date to",
    "now."
  ],
  detail: [
    "You need `--author`, for example, when you committed on a new computer",
    "before you had set your name and email there. Each commit has two dates. The",
    "*author date* says when the change was written, and the *committer date*",
    "says when this commit was made. A rebase keeps the author date and sets a",
    "new committer date."
  ],
  figure: [
    "author date       when the change was written    a rebase keeps it",
    "committer date    when this commit was made      new after a rebase",
    "",
    "git log --format=fuller     shows both dates"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "doing-a-soft-reset",
  manual:   "git-commit#Documentation/git-commit.txt---datedate"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Open interactive rebase for everything since `main` diverged; for just the last five commits?",
  answer: [
    "$ git rebase -i main",
    "$ git rebase -i HEAD~5",
    "In an *interactive rebase*, git first opens your editor with a list of the",
    "commits that it will replay, so you can change what happens to them. This",
    "list is called the *todo list*. It has one line for each commit, and each",
    "line starts with `pick`."
  ],
  detail: [
    "Git replays the list from top to bottom, so the oldest commit is in the",
    "first line. (`git log` shows the newest one first.) `pick` keeps a commit as",
    "it is, and the next questions explain the other words that you can write",
    "in place of `pick`. If you move a line, you change the order of the commits.",
    "If you delete a line, git leaves that commit out. The word `drop` does the",
    "same. If you delete all lines, git does nothing and your branch stays as it",
    "was."
  ],
  figure: [
    "pick 1a2b3c4 # Add task queue skeleton    ← the oldest",
    "pick 4d5e6f7 # wip",
    "pick 9c8b7a6 # Add overlfow counter       ← the newest",
    "",
    "# p pick · r reword · s squash · f fixup · d drop · e edit"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing",
  lab:      "Clean up the branch with an interactive rebase"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Put a commit into the one above it, and combine both messages?",
  answer: [
    "In the todo list, write `squash` instead of `pick` in the line of that",
    "commit. Git puts the changes of this commit into the commit on the line",
    "above. Then git opens your editor with both messages, so that you can write",
    "one message for the new commit."
  ],
  detail: [
    "Use `squash` when both messages say something useful and you want to write",
    "one message from them. `squash` always uses the commit on the line *above*.",
    "So if the two commits are not next to each other, move one of the lines",
    "first. In this example, F2 has the word `squash`. F1 and F2 become one",
    "commit. F3 now has a different parent, so it gets a new hash:",
    "| before:  C1 ── F1 ── F2 ── F3   ← feature (HEAD)",
    "| after:   C1 ── F1+2 ── F3'      ← feature (HEAD)"
  ],
  figure: [
    "pick   F1  Add queue skeleton",
    "squash F2  Add overflow guard         ← becomes part of F1",
    "",
    "then your editor opens with both messages, and you write one"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Put a commit into the one above it, and drop its message?",
  answer: [
    "In the todo list, write `fixup` instead of `pick` in the line of that",
    "commit. Git puts the changes of this commit into the commit on the line",
    "above, as `squash` does. But git keeps only the message of the upper commit,",
    "and does not open your editor. Use `fixup` for commits with a message such",
    "as `wip` (work in progress) or `fix typo`."
  ],
  detail: [
    "Perhaps you make many small commits in a day, only to save your work. With",
    "`fixup`, you can turn them into the two or three commits that your",
    "colleagues want to read."
  ],
  figure: [
    "pick  F1  Add queue skeleton",
    "fixup F2  wip                    ← keeps the changes, drops the message",
    "fixup F3  fix typo               ← the same",
    "pick  F4  Add overflow counter",
    "",
    "result:  F1+2+3 ── F4'"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing",
  lab:      "Clean up the branch with an interactive rebase"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "The interactive-rebase verb for changing only a commit’s *message*?",
  answer: [
    "`reword`. Git keeps the changes of the commit, and opens your editor with",
    "its message."
  ],
  detail: [
    "Use it when the changes are right but the message is not, for example",
    "because the message only says `wip` or has a spelling mistake. Git makes a",
    "new commit here too, so this commit and all the commits after it get new",
    "hashes."
  ],
  figure: [
    "reword 9c8b7a6 # Add overlfow counter",
    "       ↓",
    "       Add overflow counter"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing",
  lab:      "Clean up the branch with an interactive rebase"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Pause a rebase at one particular commit so you can change its content?",
  answer: [
    "In the todo list, write `edit` instead of `pick` in the line of that commit.",
    "Git stops after it has replayed this commit. Change the commit, and then run",
    "`git rebase --continue`."
  ],
  detail: [
    "To correct something in the commit, change the file, stage it, and run `git",
    "commit --amend`. You can also split one large commit into two. For this, run",
    "`git reset HEAD^`. This removes the commit from the branch and leaves its",
    "changes in your files, unstaged. (That is all you need to know about `reset`",
    "for now. The rest is in stage 10.) Then stage and commit the first part, and",
    "after it the second part."
  ],
  figure: [
    "edit 1a2b3c4 # Add queue and rewrite the runner",
    "",
    "  git reset HEAD^             removes the commit, keeps the changes",
    "  git add -p ; git commit     the first part",
    "  git add .  ; git commit     the second part",
    "  git rebase --continue"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "What does `drop` do, and what can go wrong?",
  answer: [
    "`drop` in place of `pick` removes the commit *and its changes* from the",
    "branch. If a later commit changes lines that the dropped commit wrote, the",
    "later commit now has a conflict, because those lines are not there any more."
  ],
  detail: [
    "Use `drop` if you do not want the changes at all, for example for an",
    "experiment that did not work. If you want to keep the changes, but not as a",
    "separate commit, use `fixup`. If the commit has a password in it and you",
    "have already pushed it, `drop` is not enough: other people may have a copy,",
    "so change the password as well."
  ],
  figure: [
    "pick F1  add overflow_count",
    "drop F2  write overflow_count to the log",
    "pick F3  change the format of that log line",
    "         ↑ conflict: the line that F3 changes is not there"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing",
  lab:      "Delete a line from the rebase list, then rescue the commit"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Commit a fix for an *older* commit now, and put it into that commit later, without editing a todo list?",
  answer: [
    "$ git commit --fixup=1a2b3c4",
    "$ git rebase --autosquash main",
    "The first command commits what you have staged, and marks the new commit as",
    "a fix for commit 1a2b3c4. You can run the second command much later. It",
    "replays your branch, and puts the fix into commit 1a2b3c4."
  ],
  detail: [
    "The new commit gets the message `fixup!`, followed by the first line of the",
    "old commit's message. `--autosquash` finds this word. In the todo list, it",
    "moves the new commit below the commit that it fixes, and writes `fixup` in",
    "place of `pick`. If you want to check the list first, add `-i`. With a git",
    "older than 2.44, `--autosquash` works only together with `-i`. The setting",
    "`rebase.autoSquash` turns `--autosquash` on for every `git rebase -i`, but",
    "not for a rebase without `-i`."
  ],
  figure: [
    "git commit --fixup=1a2b3c4     → \"fixup! Add queue skeleton\"",
    "",
    "git rebase -i --autosquash main",
    "  pick  1a2b3c4 # Add queue skeleton",
    "  fixup 7f8e9d0 # fixup! Add queue skeleton   ← git moved it here",
    "  pick  9c8b7a6 # Add overflow counter"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "interactive-rebasing",
  manual:   "git-rebase#Documentation/git-rebase.txt---autosquash"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "You wrote two commits on `task-queue`, and `git log --oneline main..HEAD` lists three. Where did the third come from?",
  answer: [
    "You created `task-queue` while you were on another branch, `refactor`. So",
    "`task-queue` contains `refactor`'s commit as well as your two commits, and",
    "`main..HEAD` lists all three.",
    "$ git log --oneline refactor..HEAD    # only your two commits",
    "| C1 ── C2                  ← main",
    "|         \\",
    "|          R1               ← refactor",
    "|            \\",
    "|             T1 ── T2      ← task-queue (HEAD)"
  ],
  detail: [
    "Git does not warn you when this happens. Two obvious checks do not show that",
    "`task-queue` started from `refactor`. `git merge-base main HEAD` prints the",
    "tip of `main`, and it would print the same for a branch that started from",
    "`main`. The oldest line in the reflog of `task-queue` says only `Created",
    "from HEAD`. But HEAD has a reflog too, with a line for every switch. One of",
    "these lines says that you moved from `refactor` to `task-queue`. (Git",
    "deletes such lines after one to three months.) You can also run `git branch",
    "--contains` with the hash of the third commit. The command lists every",
    "branch that has this commit, and `refactor` is one of them."
  ],
  figure: [
    "$ git log --oneline main..HEAD",
    "9c8b7a6 Report queue depth        ← yours",
    "7f8e9d0 Drain the queue           ← yours",
    "1a2b3c4 Extract the retry loop    ← from refactor",
    "",
    "$ git reflog show task-queue | tail -1     (the oldest line)",
    "1a2b3c4 task-queue@{2}: branch: Created from HEAD",
    "",
    "$ git reflog | grep 'to task-queue' | tail -1",
    "1a2b3c4 HEAD@{2}: checkout: moving from refactor to task-queue"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "Count what the branch would add"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "Your branch sits on the wrong base, so you run `git rebase main`. It answers `Current branch task-queue is up to date.` What happened?",
  answer: [
    "Nothing happened. The tip of `main` is already an ancestor of `task-queue`,",
    "so git has nothing to replay. `task-queue` still contains `refactor`'s",
    "commit.",
    "$ git log --oneline main..HEAD    # still three commits"
  ],
  detail: [
    "If `main` gets a new commit, the same command does something, but it still",
    "does not remove `refactor`'s commit. In this example, `main` has a new",
    "commit C3:",
    "| C1 ── C2 ── C3              ← main",
    "|         \\",
    "|          R1 ── T1 ── T2     ← task-queue (HEAD)",
    "|          ↑",
    "|          refactor",
    "Now git replays three commits, because `main` does not have `refactor`'s",
    "commit R1 either. `task-queue` gets a copy of R1 with a new hash, and",
    "`refactor` keeps the original:",
    "| C1 ── C2 ── C3 ── R1'── T1'── T2'  ← task-queue (HEAD)",
    "|         \\",
    "|          R1                        ← refactor",
    "So `git rebase main` alone cannot remove R1 from `task-queue`. You have to",
    "tell git which commits are not yours. The next question shows how, with",
    "`--onto`."
  ],
  figure: [
    "if main has no new commit:",
    "  $ git rebase main",
    "  Current branch task-queue is up to date.",
    "  → your branch has not changed",
    "",
    "if main has a new commit:",
    "  $ git rebase main",
    "  Successfully rebased and updated refs/heads/task-queue.",
    "  → your branch now has a copy of refactor's commit"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "Count what the branch would add"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "You branched off the wrong branch. Move your two commits onto `main`, leaving behind the branch you started from?",
  answer: [
    "$ git rebase --onto main refactor task-queue",
    "Git takes the commits that `task-queue` has and `refactor` does not, and",
    "replays them on top of `main`. If you are on `task-queue` and know that the",
    "last two commits are yours, you can also count them instead of naming",
    "`refactor`:",
    "$ git rebase --onto main HEAD~2",
    "| before:  C1 ── C2 ── R1 ── T1 ── T2   ← task-queue (HEAD)",
    "|                ↑     ↑",
    "|                main  refactor",
    "|",
    "| after:   C1 ── C2 ── T1'── T2'        ← task-queue (HEAD)",
    "|                  \\",
    "|                   R1                  ← refactor"
  ],
  detail: [
    "The command needs three names: the new base, the branch whose commits git",
    "should not replay, and the branch to move. Do not write `task-queue` as the",
    "second name. Git would then look for commits that `task-queue` has and",
    "`task-queue` does not have. There are none, so it replays nothing. Git still",
    "prints `Successfully rebased`, but your commits are not on `task-queue` any",
    "more. (The reflog still has them.) Git's manual calls the second name",
    "*upstream*. That has nothing to do with the upstream of a branch."
  ],
  figure: [
    "git rebase --onto main refactor task-queue",
    "                  │    │        │",
    "                  │    │        └─ the branch to move",
    "                  │    └────────── git does not replay these commits",
    "                  └─────────────── the new base"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  manual:   "git-rebase#Documentation/git-rebase.txt---ontonewbase",
  lab:      "Move the independent branch onto the trunk"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "The rebase with `--onto` had no conflict, because your commits and `refactor` changed different files. What is different in your files now?",
  answer: [
    "Your files do not have `refactor`'s changes any more. These changes were",
    "never in your own commits. You only had them because `task-queue` started",
    "from `refactor`.",
    "$ git diff ORIG_HEAD --stat"
  ],
  detail: [
    "`ORIG_HEAD` is the commit where `task-queue` was before the rebase, so this",
    "command shows what the rebase changed in your files. When a rebase has no",
    "conflict, you only know that git could apply every change. You do not know",
    "whether the program still works. For example, your code may call a function",
    "that only `refactor` has. So read the files that `refactor` changed, or run",
    "the tests. The program can also break when you and `refactor` changed the",
    "same file: if the changes are far apart, there is no conflict. If your work",
    "needs `refactor`, do not rebase `task-queue` onto `main` until `refactor` is",
    "merged into `main`."
  ],
  figure: [
    "$ git rebase --onto main refactor task-queue",
    "Successfully rebased and updated refs/heads/task-queue.",
    "",
    "$ git diff ORIG_HEAD --stat",
    " src/retry.py | 1 -",
    " 1 file changed, 1 deletion(-)",
    "",
    "neither of your two commits changed src/retry.py"
  ],
  proGit:   "Git-Branching-Rebasing",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "Move the independent branch onto the trunk"
},

{
  stage:    "08 history edits",
  level:    "intermediate",
  question: "The same `--onto` stops on a conflict, and the `HEAD` side of the marker is empty. What is it telling you?",
  answer: [
    "Git is replaying a commit of yours that changes lines that only `refactor`",
    "has. During a rebase, HEAD is at the new base, so the empty side is",
    "`main`'s: `main` never had these lines.",
    "| <<<<<<< HEAD",
    "| ||||||| parent of 30ee10f (Keep a week of retries)",
    "| RETRY_AT = 3          ← as it was before your commit",
    "| =======",
    "| RETRY_AT = 3",
    "| RETRY_KEEP = 7        ← the line that your commit added",
    "| >>>>>>> 30ee10f (Keep a week of retries)"
  ],
  detail: [
    "Git shows the middle part only if `merge.conflictStyle` is set to `diff3` or",
    "`zdiff3`. To check that `main` does not have these lines, run `git show",
    "main:<file>`. Do not resolve this conflict by hand, because you would copy",
    "`refactor`'s work into your own commit. You have two better choices, and",
    "both start with `git rebase --abort`. You can then leave `task-queue` on top",
    "of `refactor`. Or you can merge `refactor` into `main`, and then rebase",
    "`task-queue`. This time, `git rebase main` is enough, because `main` has",
    "`refactor`'s commit."
  ],
  figure: [
    "$ git rebase --onto main refactor task-queue",
    "Auto-merging src/retry.py",
    "CONFLICT (content): Merge conflict in src/retry.py",
    "error: could not apply 30ee10f... Keep a week of retries",
    "",
    "$ git status --short",
    "UU src/retry.py"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  bottomUp: "branching-and-the-power-of-rebase",
  lab:      "The replay that stops"
},

{
  stage:    "08 history edits",
  question: "Your rebase came out in a straight line and the merge commits are gone. Keep the shape?",
  answer: [
    "A rebase replays your commits one after the other and leaves out the merge",
    "commits, so the result is a straight line. With `--rebase-merges`, git makes",
    "the merges again too:",
    "$ git rebase --rebase-merges main"
  ],
  detail: [
    "Git does not copy a merge commit. It runs the merge again. So if you",
    "resolved a conflict in that merge, the rebase stops at the same conflict. If",
    "`rerere` (stage 07) was on when you resolved it, git can use your old",
    "resolution. If you made other changes by hand in the merge commit, those",
    "changes are lost, with `--rebase-merges` and without it. The setting",
    "`rebase.rebaseMerges` turns `--rebase-merges` on for every rebase."
  ],
  figure: [
    "git rebase                  git rebase --rebase-merges",
    "",
    "  * second work               *   Merge second",
    "  * feature work              |\\",
    "  * main moves                | * second work",
    "  * Second                    |/",
    "  * First commit              *   Merge feature",
    "                              |\\",
    "                              | * feature work",
    "                              * | main moves",
    "                              |/",
    "                              * Second",
    "                              * First commit",
    "",
    "  5 commits, no merge         7 commits, 2 of them merges"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "branching-and-the-power-of-rebase",
  manual:   "git-rebase#Documentation/git-rebase.txt---rebase-mergesrebase-cousinsno-rebase-cousins",
  lab:      "Put a licence into the very first commit"
},

{
  stage:    "08 history edits",
  question: "A licence should have been in the repository from the very first commit. Put it there?",
  answer: [
    "$ ROOT=$(git rev-list --max-parents=0 HEAD)",
    "$ git checkout --detach $ROOT",
    "$ git add LICENSE && git commit --amend --no-edit",
    "$ git rebase --rebase-merges --onto HEAD $ROOT main",
    "Write the file `LICENSE` first. The first line of the commands finds the",
    "first commit. The next two lines move HEAD to that commit, and add the",
    "licence to it. The last line replays all the other commits on top of the new",
    "first commit."
  ],
  detail: [
    "`--max-parents=0` finds the commit that has no parent, the *root commit*.",
    "`--detach` puts HEAD directly on it. The amend makes a new root commit, and",
    "a commit's hash depends on its parent, so every commit on `main` gets a new",
    "hash. If you have already pushed the branch, you need a force-push. Everyone",
    "who has a clone then has to move their own `main` to the new history, for",
    "example with `git fetch` and `git reset --hard origin/main`. That also",
    "removes commits that they have not pushed, so they have to save those first.",
    "A `git pull` that merges stops with `refusing to merge unrelated histories`,",
    "because the two histories have no commit in common."
  ],
  figure: [
    "before:  C1 ── C2 ── C3         no licence in C1",
    "",
    "after:   C1'── C2'── C3'        C1' has the licence, so C2'",
    "                                and C3' have it too"
  ],
  proGit:   "Git-Tools-Rewriting-History",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Put a licence into the very first commit"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "Copy one specific commit from anywhere in the repo onto your current branch?",
  answer: [
    "$ git cherry-pick a1b2c3d",
    "Git makes a new commit on your branch, with the same changes and the same",
    "message. The new commit has a different parent, so it has a new hash.",
    "| C1 ── C2 ── C3 ── C4   ← main",
    "|   \\",
    "|    C3'                 ← release (HEAD)",
    "Here, a1b2c3d is C3. The copy is C3', and C3 stays on `main`."
  ],
  detail: [
    "Commit or stash your staged changes first. Git refuses to cherry-pick while",
    "you have staged changes. After the pick, the same change is in your",
    "repository twice, in two commits. Later, you may merge the two branches. If",
    "nobody has changed the lines of this change again, the merge takes the",
    "change once, and there is no conflict. If one of the two branches has",
    "changed these lines again, the merge can stop with a conflict, although both",
    "branches already have the change."
  ],
  figure: [
    "$ git switch release",
    "$ git cherry-pick a1b2c3d",
    "[release d4103d8] Fix the overflow check",
    " Date: Thu Jan 1 10:00:00 2026 +0100",
    " 1 file changed, 1 insertion(+), 1 deletion(-)",
    "",
    "the date is from the original commit: the copy keeps it"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  lab:      "Copy one fix to the release, alone"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "Two classic cherry-pick use cases?",
  answer: [
    "The first: copy one fix from `main` to a *release branch*, a branch for a",
    "version that people already use and that gets only fixes. Such a copy is",
    "called a *backport*. The second: save one good commit from an experiment",
    "before you delete its branch."
  ],
  detail: [
    "In both cases, you want one commit without the rest of its branch. If you",
    "want most of the commits of a branch, merge or rebase the whole branch",
    "instead."
  ],
  figure: [
    "a fix on main         ──▶  copy it to release/1.2",
    "a failed experiment   ──▶  copy its one good commit to main"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  lab:      "Copy one fix to the release, alone"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "Cherry-pick a whole range of commits. Which end is excluded?",
  answer: [
    "$ git cherry-pick a1b2c3d..b7c8d9e",
    "Git leaves out the first commit, a1b2c3d, and copies the commits after it,",
    "up to and including b7c8d9e. All ranges with two dots work in this way.",
    "| C1 ── C2 ── C3 ── C4 ── C5   ← main",
    "|",
    "| C2..C5    copies C3, C4 and C5",
    "| C2^..C5   copies C2, C3, C4 and C5"
  ],
  detail: [
    "To copy the first commit too, write `^` after its hash. `a1b2c3d^` means the",
    "parent of a1b2c3d, so the range starts one commit earlier. Git copies the",
    "commits one by one, the oldest first. It stops at a merge commit, because a",
    "merge commit has two parents, and git does not know which of them to compare",
    "it with. So use a range only where the history is one straight line."
  ],
  figure: [
    "A..B    the commits that B has and A does not",
    "A^..B   the same commits, and also A"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  manual:   "git-cherry-pick#Documentation/git-cherry-pick.txt-commit"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "Apply a commit’s changes to your working tree *without* committing yet?",
  answer: [
    "$ git cherry-pick -n a1b2c3d",
    "Git puts the changes into your files and stages them, but it does not",
    "commit. `-n` is short for `--no-commit`."
  ],
  detail: [
    "Use `-n` when you want only a part of a commit: undo the changes that you do",
    "not want, and then commit. You can also make one commit from several",
    "commits, because `-n` works with a range too. When you copy one commit with",
    "`-n` and then run `git commit`, git proposes the message of that commit. But",
    "the new commit has your name and the date of today. A normal cherry-pick",
    "keeps the author and the date of the original."
  ],
  figure: [
    "git cherry-pick -n a1b2c3d",
    "   all changes of the commit are staged",
    "",
    "git restore --staged --worktree src/metrics.py",
    "   the changes to this file are undone",
    "",
    "git commit",
    "   the new commit has all the other changes"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  manual:   "git-cherry-pick#Documentation/git-cherry-pick.txt---no-commit"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "A cherry-pick stops on a conflict. The three ways out?",
  answer: [
    "The same three as for a rebase. You can resolve the conflict, stage the",
    "file, and run `git cherry-pick --continue`. You can leave this commit out",
    "with `git cherry-pick --skip`. Or you can undo the whole command with `git",
    "cherry-pick --abort`."
  ],
  detail: [
    "A conflict does not mean that something is broken. The commit was written",
    "for the code on another branch, and the code on your branch is different. If",
    "you copy a range, the commits that git copied before the stop are already on",
    "your branch, and `--abort` removes them again. A cherry-pick also stops when",
    "your branch already has the same change. Git then says that the cherry-pick",
    "is `now empty`, and you can leave the commit out with `--skip`."
  ],
  figure: [
    "git cherry-pick --continue   the conflict is resolved: go on",
    "git cherry-pick --skip       leave this commit out, and go on",
    "git cherry-pick --abort      back to the state before the command"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  manual:   "git-cherry-pick#_sequencer_subcommands"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "Three commits that belong on `main` are on your branch `topic`. Do you move `main`, or do you copy the commits?",
  answer: [
    "First list the commits that `topic` has and `main` does not:",
    "$ git log --oneline main..topic",
    "If the list has only these three commits, move `main` up to them. If some of",
    "your own commits come before the three, copy the three. A branch contains",
    "all commits before the one that it points to, so if you moved `main`, your",
    "own commits would be on `main` too.",
    "| only the three, so move main:",
    "|   C1 ── C2 ── T1 ── T2 ── T3              ← topic",
    "|         ↑ main",
    "| your own commits before them, so copy the three:",
    "|   C1 ── C2 ── F1 ── F2 ── T1 ── T2 ── T3  ← topic",
    "|         ↑ main"
  ],
  detail: [
    "Git puts a new commit on the branch that is checked out. So a commit gets on",
    "the wrong branch when you forget to switch, or when a script, a coding agent",
    "or a second terminal commits while you are on your branch. In the drawings,",
    "T1, T2 and T3 are the commits for `main`, and F1 and F2 are your own work,",
    "which is not ready for `main`. If you can move `main`, do that. This move is",
    "a fast-forward (stage 04), so git copies nothing, and the commits keep their",
    "hashes. If `main` has a new commit of its own, a fast-forward is not",
    "possible, and you have to copy the three in this case too."
  ],
  figure: [
    "$ git log --oneline main..topic",
    "ae346ae Add the retry note         ┐",
    "7cd3c5f Document the timeout       │ these belong on main",
    "e098019 Fix the default port       ┘",
    "897de96 Draft the report layout    ┐ these are your own,",
    "9f343cb Start the report           ┘ so copy the top three"
  ],
  proGit:   "Git-Tools-Revision-Selection"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "Your branch `topic` has exactly three commits that `main` does not have, and all three belong on `main`. Move `main` up to them without leaving `topic`.",
  answer: [
    "$ git fetch . topic:main",
    "The dot, in place of the name of a server, means the repository that you are",
    "in. `topic:main` means: read the branch `topic`, and move `main` to the same",
    "commit. Git copies nothing.",
    "| before   C1 ── C2 ── T1 ── T2 ── T3   ← topic (HEAD)",
    "|                ↑ main",
    "| after    C1 ── C2 ── T1 ── T2 ── T3   ← topic (HEAD), main"
  ],
  detail: [
    "Without `--force`, a fetch moves a branch only as a fast-forward, so `main`",
    "can get new commits, but it cannot lose a commit. If the move is not a",
    "fast-forward, git prints `! [rejected] ... (non-fast-forward)`, and `main`",
    "stays where it is. Your index and your files do not change, so you can do",
    "this while you have uncommitted changes. In `topic:main`, `topic` is the",
    "*source* and `main` is the *target*. The target cannot be the branch that",
    "you are on. The source has to be a name, such as the name of a branch, or a",
    "full hash. Git stops with an error at a short hash or at `topic~1`. In these",
    "two cases, use `git push` in place of `git fetch`, as in `git push .",
    "topic~1:main`. The same `source:target` pair also works with your server:",
    "`git fetch origin main:main` moves your `main` to the newest commit of the",
    "server's `main` while you stay on your branch."
  ],
  figure: [
    "three ways to move main up to topic",
    "",
    "                              you stay    only a",
    "                              on topic    fast-forward",
    "git fetch . topic:main        yes         yes",
    "git switch main, and then",
    "  git merge --ff-only topic   no          yes",
    "git branch -f main topic      yes         no: it can also move",
    "                                          main backward",
    "",
    "$ git fetch . topic:main",
    "From .",
    "   39aa5fc..3d5e699  topic      -> main"
  ],
  proGit:   "Git-Internals-The-Refspec",
  manual:   "git-fetch#Documentation/git-fetch.txt-refspec",
  lab:      "Move main up without leaving your branch"
},

{
  stage:    "09 cherry-picking",
  level:    "intermediate",
  question: "On `topic`, three commits that belong on `main` come after two commits of your own. Move only the three to `main`.",
  answer: [
    "Copy the three commits onto `main`, and then remove the original commits",
    "from your branch:",
    "$ git switch main",
    "$ git cherry-pick topic~3..topic",
    "$ git switch topic",
    "$ git reset --hard topic~3",
    "| before   C1 ── C2 ── F1 ── F2 ── T1 ── T2 ── T3   ← topic (HEAD)",
    "|                ↑ main",
    "| after    C1 ── C2 ── T1' ── T2' ── T3'   ← main",
    "|                  \\",
    "|                   F1 ── F2               ← topic (HEAD)"
  ],
  detail: [
    "Before you start, commit or stash your uncommitted changes, because `git",
    "reset --hard` deletes them. Then count from the end of the branch: `topic~3`",
    "is the commit three before the newest one. Here it is F2, the newer of your",
    "own two commits. A range leaves out its first commit, so `topic~3..topic` is",
    "T1, T2 and T3. The reset then moves `topic` back to F2. The copies on `main`",
    "have new hashes. The original commits are now on no branch, and only the",
    "reflog still has them. So if a message or a note names an old hash, it is",
    "out of date now. The cherry-pick can stop with a conflict, because `main`",
    "does not have your own commits. This happens when one of the three commits",
    "changes a line that your own commits have changed too."
  ],
  figure: [
    "                 the original,     its copy,",
    "                 on no branch      on main",
    "hash             ae346ae           8ff823d",
    "author date      20:12:07          20:12:07    the same",
    "committer date   20:12:07          20:13:22    new",
    "",
    "$ git reflog -2 topic",
    "897de96 topic@{0}: reset: moving to topic~3",
    "ae346ae topic@{1}: commit: Add the retry note"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  bottomUp: "doing-a-hard-reset",
  lab:      "Move only the commits that belong on main"
},

{
  stage:    "10 undo · reflog",
  level:    "basics",
  question: "Unstage a file but keep your edits in the working tree?",
  answer: [
    "$ git restore --staged src/runner.py",
    "This takes the file's changes out of the index again. The file on your disk",
    "does not change."
  ],
  detail: [
    "Git copies the file from the last commit back into the index. So if you have",
    "staged too much, for example with `git add .`, you can always take the extra",
    "files out again. If a file is new and was never committed, git takes it out",
    "of the index, and the file is *untracked* again. You do not have to remember",
    "the command: `git status` prints it above the list of staged files."
  ],
  figure: [
    "git add src/runner.py                  your file   ──▶  index",
    "git restore --staged src/runner.py     last commit ──▶  index",
    "",
    "neither command changes your file"
  ],
  proGit:   "Git-Basics-Undoing-Things",
  bottomUp: "doing-a-mixed-reset",
  lab:      "Stage a directory, then take one file back out"
},

{
  stage:    "10 undo · reflog",
  level:    "basics",
  question: "Throw away your uncommitted edits to one file, back to the committed version?",
  answer: [
    "$ git restore src/runner.py",
    "This deletes the edits that you have not staged. Git has no copy of them, so",
    "it cannot bring them back."
  ],
  detail: [
    "`git restore` copies the file from the index into your working tree. So if",
    "you have already staged some of the edits, these edits stay. To delete the",
    "staged edits too, first take them out of the index with `git restore",
    "--staged`, and then run `git restore`. If you may need the edits later, run",
    "`git stash -u` instead. It takes all your uncommitted changes, in every file",
    "and not only in this one, out of your files and saves them. `git stash pop`",
    "puts them back. That is all you need to know about `git stash` for now."
  ],
  figure: [
    "git restore src/runner.py    deletes the edits in one file",
    "git restore .                deletes the edits in every tracked",
    "                             file, here and in all subdirectories",
    "git stash -u                 takes the edits out of your files too,",
    "                             but saves them"
  ],
  proGit:   "Git-Basics-Undoing-Things",
  bottomUp: "doing-a-hard-reset"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "`restore` cleaned up the tracked files, but scratch files and build output are still there. Which command removes them, and how do you look first?",
  answer: [
    "$ git clean -nd     ← only shows what it would delete",
    "$ git clean -fd     ← deletes those files",
    "`git restore` changes only files that git tracks. `git clean` deletes the",
    "files that git does not track."
  ],
  detail: [
    "Always run the command with `-n` first, because git cannot bring deleted",
    "files back. `-d` includes directories, and `-f` (force) is required: without",
    "`-n` or `-f`, git stops with an error. `git clean` does not delete files",
    "that an ignore rule matches, and many projects ignore their build output. To",
    "delete ignored files too, add `-x`. Be careful: `-x` also deletes ignored",
    "files that you need, for example a file with your local settings."
  ],
  figure: [
    "$ git clean -nd",
    "Would remove src/scratch.py",
    "",
    "$ git clean -ndx        ← a rule in .gitignore matches build/",
    "Would remove build/",
    "Would remove src/scratch.py",
    "",
    "-n  only show        -d  directories too",
    "-f  delete           -x  ignored files too"
  ],
  proGit:   "Git-Tools-Stashing-and-Cleaning",
  lab:      "Remove untracked clutter, carefully"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "You want *one file* back as it stood three commits ago, with everything else left as it is.",
  answer: [
    "$ git restore --source=HEAD~3 src/core/runner.py",
    "Git writes this one file into your working tree, as it was in commit",
    "`HEAD~3`. HEAD, your branch and all other files stay the same."
  ],
  detail: [
    "`--source` takes any commit: a hash, a branch, or a form such as `HEAD~3`.",
    "Without `--source`, git takes the file from the index. The command in the",
    "answer does not stage the change, so you can read the change with `git diff`",
    "before you commit. With `--staged`, git writes the file into the index only,",
    "and with `-SW`, short for `--staged --worktree`, into both. With `-p`, git",
    "asks about each hunk, as `git add -p` does. In older instructions, you will",
    "find `git checkout HEAD~3 -- src/core/runner.py`. This command does the same",
    "as `git restore` with `-SW`, so the change is staged at once."
  ],
  figure: [
    "HEAD~3 ── HEAD~2 ── HEAD~1 ── HEAD     ← main (does not move)",
    "  │",
    "  └──▶ src/core/runner.py ──▶ your working tree",
    "",
    "git restore --source=X file            into the working tree",
    "git restore --source=X --staged file   into the index",
    "git restore --source=X -SW file        into both"
  ],
  proGit:   "Git-Basics-Undoing-Things",
  manual:   "git-restore#Documentation/git-restore.txt---sourcetree",
  lab:      "Take one file back to an older commit"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "`reset --soft` vs the default (`--mixed`) vs `--hard`?",
  answer: [
    "All three move your branch to the commit that you name. They differ in what",
    "else they change. `--soft` changes nothing else, so the changes from the",
    "commits that left the branch are now staged. `--mixed` also makes the index",
    "match the commit that you name, so these changes are still in your files,",
    "but they are not staged any more. `--hard` makes both the index and your",
    "tracked files match that commit, so uncommitted changes in these files are",
    "deleted."
  ],
  detail: [
    "Commits that are not on the branch any more are not lost. `git reflog` still",
    "lists them. More about the reflog comes later in this stage. But uncommitted",
    "changes that `--hard` has deleted are lost. In this example, `main` was on",
    "C3 before `git reset HEAD~2`. After the reset, with any of the three",
    "options, `main` is on C1:",
    "| C1               ← main (HEAD)",
    "|   \\",
    "|    C2 ── C3      ← no branch, but the reflog still has them"
  ],
  figure: [
    "                 branch   index       your files",
    "reset --soft     moves    unchanged   unchanged",
    "reset --mixed    moves    reset       unchanged    ← the default",
    "reset --hard     moves    reset       reset"
  ],
  proGit:   "Git-Tools-Reset-Demystified",
  bottomUp: "to-reset-or-not-to-reset"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "Reset everything, tracked *and* untracked, in two commands?",
  answer: [
    "$ git reset --hard HEAD",
    "$ git clean -fd",
    "The first command makes all tracked files the same as in the last commit.",
    "The second command deletes all untracked files and directories. It does not",
    "delete ignored files."
  ],
  detail: [
    "No git command undoes this. So the example config of this deck has two",
    "aliases: `git nuke-preview` shows what you would lose, and `git nuke` asks",
    "you before it runs both commands. If you may need your changes later, use",
    "`git stash -u` instead. Your files then look the same as after the two",
    "commands, and `git stash pop` brings the changes back."
  ],
  figure: [
    "git reset --hard HEAD    tracked files: as in the last commit",
    "git clean -fd            untracked files and directories: deleted",
    "",
    "if you may need the changes later:   git stash -u"
  ],
  proGit:   "Git-Tools-Reset-Demystified",
  bottomUp: "doing-a-hard-reset"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "Your last three commits should have been one. Collapse them without an interactive rebase?",
  answer: [
    "$ git reset --soft HEAD~3",
    "$ git commit -m \"Add task queue\"",
    "The first command moves your branch back by three commits, but it does not",
    "change the index or your files. So all the changes from the three commits",
    "are now staged, and the second command makes one commit from them."
  ],
  detail: [
    "If you had staged something else before, it becomes part of the new commit",
    "too. The three old commits are not on the branch any more, but the reflog",
    "still has them. If they are already on the server, you need a force-push",
    "afterwards, as after a rebase."
  ],
  figure: [
    "before:                   C1 ── C2 ── C3 ── C4   ← main (HEAD)",
    "",
    "git reset --soft HEAD~3   C1                     ← main (HEAD)",
    "                          staged: the changes of C2, C3 and C4",
    "",
    "git commit                C1 ── C5               ← main (HEAD)",
    "                          C5 has all these changes"
  ],
  proGit:   "Git-Tools-Reset-Demystified",
  bottomUp: "doing-a-soft-reset",
  lab:      "Collapse three commits into one"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "Undo a commit that colleagues have already pulled?",
  answer: [
    "$ git revert a1b2c3d",
    "Git makes a new commit that undoes the changes of a1b2c3d, which is C3 in",
    "this drawing. `git revert` does not change any existing commit, so it is",
    "safe on a shared branch.",
    "| C1 ── C2 ── C3 ── C3⁻¹   ← main (HEAD)",
    "|                   ↑",
    "|                   the new commit: it undoes C3"
  ],
  detail: [
    "After you push, your colleagues get the new commit with a normal `git pull`.",
    "C3 stays in the history, so everyone can see what happened. Git opens your",
    "editor with a message for the new commit, for example `Revert \"Add retry\"`.",
    "With `--no-edit`, git uses this message and does not open the editor. If a",
    "later commit has changed the same lines as C3, the revert stops with a",
    "conflict. Resolve the conflict, stage the file, and run `git revert",
    "--continue`. To revert a merge commit, you need one more flag, `-m`. You do",
    "not need that yet. It comes later in this stage."
  ],
  figure: [
    "git revert a1b2c3d            opens your editor with a message",
    "git revert --no-edit HEAD     uses git's message",
    "git revert --abort            stops a revert that has a conflict"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  manual:   "git-revert#_sequencer_subcommands",
  lab:      "Undo a commit by adding history, not removing it"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "`revert` vs `reset`: what is the one-line distinction?",
  answer: [
    "**`revert` adds a commit. `reset` moves your branch back, so that commits",
    "are not on it any more.** Use `revert` for commits that other people have,",
    "and `reset` for commits that only you have."
  ],
  detail: [
    "To choose, ask the same question as for merge and rebase: does another clone",
    "already have these commits? The drawing shows two ways to undo C3, with",
    "`reset` or with `revert`:",
    "| reset:   C1 ── C2                 ← main (HEAD)",
    "| revert:  C1 ── C2 ── C3 ── C3⁻¹   ← main (HEAD)",
    "If you use `reset` and then force-push, a colleague's clone can still have",
    "C3, and the colleague's next push puts C3 back on the server. With `revert`,",
    "that cannot happen, because every clone gets the commit that undoes C3."
  ],
  figure: [
    "only you have the commit      →  git reset    it is not on your",
    "                                              branch any more",
    "another clone has it too      →  git revert   a new commit",
    "                                              undoes it"
  ],
  proGit:   "Git-Tools-Reset-Demystified",
  lab:      "Undo a commit by adding history, not removing it"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "A feature arrived as a merge commit and has to go. Undo all of it in one commit?",
  answer: [
    "$ git revert -m 1 <merge>",
    "A merge commit has two parents. The first parent is the commit where your",
    "branch was before the merge. `-m 1` tells git to keep the side of this first",
    "parent, so the new commit undoes everything that the merge brought in from",
    "the other branch.",
    "| C1 ─────────── M ── M⁻¹   ← shared (HEAD)",
    "|   \\            │",
    "|    F1 ── F2 ───┘",
    "M⁻¹ undoes F1 and F2 together."
  ],
  detail: [
    "Without `-m`, git stops with `error: commit … is a merge but no -m option",
    "was given.`, because it does not choose a side for you. To see the parents,",
    "run `git show -s --format='%h  parents: %p' <merge>`. The command prints the",
    "short hash of the merge commit and the short hashes of its parents, the",
    "first parent first. F1 and F2 stay in the history."
  ],
  figure: [
    "git revert <merge>         error: no -m option was given",
    "git revert -m 1 <merge>    undoes what the feature branch brought",
    "git revert -m 2 <merge>    keeps the feature, and undoes what",
    "                           only shared had before the merge"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  manual:   "git-revert#Documentation/git-revert.txt--mparent-number",
  lab:      "Undo a whole feature in one commit"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "A feature was rebased and fast-forwarded, so no merge commit stands for it. Undo all of it?",
  answer: [
    "Find the first and the last commit of the feature, and revert the range:",
    "$ git log --oneline --first-parent",
    "$ git revert <first>^..<last>",
    "Git makes one new commit for each commit in the range, and it starts with",
    "the newest commit.",
    "| C1 ── F1 ── F2 ── F2⁻¹ ── F1⁻¹   ← shared (HEAD)"
  ],
  detail: [
    "The history does not say where the feature starts or ends, so you have to",
    "read the messages. A range `A..B` does not contain the commit A. So write",
    "`<first>^`, which is the parent of the feature's first commit, and the range",
    "contains the first commit too. Later commits of a feature often change lines",
    "that its earlier commits wrote, so git undoes the newest commit first. If",
    "you want only one new commit, use `--no-commit`: git then only stages the",
    "changes, and you run `git commit` yourself."
  ],
  figure: [
    "git revert <first>^..<last>                one new commit for each",
    "",
    "git revert --no-commit <first>^..<last>    stages the changes",
    "git commit -m \"Revert the progress bar\"    one new commit for all"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  manual:   "git-revert#_examples",
  lab:      "Undo a feature that left no merge commit"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "You reverted a merged feature, fixed its branch and merged it again. Why is the feature still missing?",
  answer: [
    "The old commits of the feature are already in the history of `shared`, the",
    "branch that you merged into. A merge brings only commits that `shared` does",
    "not have yet. So the second merge brings only your fix, and the revert still",
    "undoes the rest of the feature. Git does not warn you. First revert the",
    "revert commit, and then merge the feature branch:",
    "$ git revert <the revert commit>",
    "$ git merge <the feature branch>"
  ],
  detail: [
    "A revert is a normal commit with one parent. So you can revert it too,",
    "without `-m`, and that brings the feature back. Since git 2.43, the message",
    "of a revert of a revert starts with `Reapply`. Keep this order. If your fix",
    "changes a file that the revert deleted, and you merge first, git stops with",
    "`CONFLICT (modify/delete)`. A feature that was fast-forwarded behaves in the",
    "same way: if you merge its branch again and it has no new commit, git says",
    "`Already up to date.`"
  ],
  figure: [
    "C1 ─────────── M ── M⁻¹ ── M2   ← shared (HEAD)",
    "  \\            │           │",
    "   F1 ── F2 ───┴─── fix ───┘",
    "",
    "M already has F1 and F2, so M2 brings only the fix.",
    "M⁻¹ still undoes F1 and F2."
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  manual:   "git-revert#Documentation/git-revert.txt--mparent-number",
  lab:      "Merge the fixed branch, and watch half of it stay gone"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "What is the reflog?",
  answer: [
    "The *reflog* is git's own list of the commits that HEAD has pointed to. Git",
    "adds a line each time HEAD moves, for example with a commit, a switch, a",
    "rebase or a reset. So the list still has commits that are on no branch any",
    "more. Each branch has a reflog too.",
    "| git log       the commits that you can reach from HEAD now",
    "| git reflog    every commit that HEAD has pointed to"
  ],
  detail: [
    "The word is short for *reference log*. A *reference* is a name that points",
    "to a commit, such as HEAD or a branch. The newest line comes first, and",
    "`HEAD@{2}` is the commit where HEAD was two moves ago. `git reflog feature`",
    "prints the reflog of the branch `feature`. A reflog exists only in your own",
    "repository, and git deletes its lines after one to three months. A server",
    "usually keeps no reflog. So after a wrong force-push, you need a clone that",
    "still has the old commits."
  ],
  figure: [
    "$ git reflog",
    "2b3c4d5 HEAD@{0}: reset: moving to HEAD~1",
    "9c8b7a6 HEAD@{1}: commit: Add overflow counter",
    "2b3c4d5 HEAD@{2}: commit: Add queue skeleton",
    "7d6e5f4 HEAD@{3}: checkout: moving from main to feature",
    "",
    "after the reset, 9c8b7a6 is on no branch,",
    "but the reflog still has it"
  ],
  proGit:   "Git-Internals-Maintenance-and-Data-Recovery",
  bottomUp: "stashing-and-the-reflog",
  manual:   "git-reflog#Documentation/git-reflog.txt---expiretime"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "A hard reset went to the wrong place. The recovery sequence?",
  answer: [
    "$ git reflog",
    "$ git reset --hard HEAD@{1}",
    "Find the newest line from before the mistake, and move your branch back to",
    "the commit in that line. If the wrong reset was your last command, it is in",
    "the line `HEAD@{0}`, and the line from before it is `HEAD@{1}`. You can also",
    "use the hash at the start of the line."
  ],
  detail: [
    "The same two steps also work after a wrong rebase or a wrong amend, because",
    "these commands move your branch too and do not delete the old commits. The",
    "reflog has only commits, so you cannot get back the uncommitted changes that",
    "the wrong reset deleted. The second reset deletes uncommitted changes too,",
    "so first commit or stash any new work. If you deleted a whole branch, do not",
    "use `git reset`, because it would move the branch that you are on now. The",
    "next question shows what to do."
  ],
  figure: [
    "wrong reset, rebase or amend    git reset --hard HEAD@{n}",
    "deleted branch                  git branch <name> <hash>",
    "deleted uncommitted changes     the reflog does not have them"
  ],
  proGit:   "Git-Internals-Maintenance-and-Data-Recovery",
  bottomUp: "doing-a-hard-reset"
},

{
  stage:    "10 undo · reflog",
  level:    "intermediate",
  question: "You deleted a branch with `-D` and now want it back. Two steps?",
  answer: [
    "$ git reflog",
    "$ git branch feature/task-queue 5e6f7a8",
    "Find the last commit of the branch in the reflog. Then create a branch with",
    "the same name on that commit."
  ],
  detail: [
    "If you can still see what git printed when you deleted the branch, you do",
    "not need the reflog: `Deleted branch feature/task-queue (was 5e6f7a8).`",
    "Here, `5e6f7a8` is the hash of the last commit of the branch. A branch is",
    "only a name for a commit, so git deletes the name and keeps the commits. Git",
    "also deletes the branch's own reflog. So run `git reflog` without the name",
    "of the branch, and it prints the reflog of HEAD. Later, git deletes the",
    "commits that nothing points to, in a clean-up called *garbage collection*.",
    "As long as the reflog lists a commit, git keeps that commit. So you have",
    "about 30 days to create the branch again."
  ],
  figure: [
    "git reflog                     find the last commit of the branch",
    "git branch <name> <hash>       create the branch, stay where you are",
    "git switch -c <name> <hash>    create the branch, and switch to it"
  ],
  proGit:   "Git-Internals-Maintenance-and-Data-Recovery"
},

{
  stage:    "10 undo · reflog",
  question: "What is `ORIG_HEAD`, and when does it save you?",
  answer: [
    "`ORIG_HEAD` is a name for the commit where your branch was before the last",
    "merge, rebase, reset or pull. So this command undoes the last of these four:",
    "$ git reset --hard ORIG_HEAD"
  ],
  detail: [
    "If the mistake was your last command, this is quicker than the reflog. But",
    "`ORIG_HEAD` holds only one commit, and the next merge, rebase, reset or pull",
    "replaces it. In this example, you ran `git merge dev`. `ORIG_HEAD` is now",
    "C3, where `main` was before the merge:",
    "| C1 ── C2 ── C3 ── M     ← main (HEAD)",
    "|         \\         │",
    "|          D1 ──────┘     ← dev",
    "`git reset --hard ORIG_HEAD` moves `main` back to C3 and deletes uncommitted",
    "changes. This reset sets `ORIG_HEAD` too, now to M. So if you run the same",
    "command again, `main` is on M again."
  ],
  figure: [
    "git merge dev",
    "git reset --hard ORIG_HEAD     undoes the merge",
    "",
    "set by a merge, a rebase, a reset and a pull",
    "holds one commit. The reflog has the older ones"
  ],
  proGit:   "Git-Internals-Maintenance-and-Data-Recovery",
  manual:   "gitrevisions#Documentation/gitrevisions.txt-ORIGHEAD",
  lab:      "Decide the winner before the merge starts"
},

{
  stage:    "11 remotes & server",
  level:    "intermediate",
  question: "You ran `init`, added the remote, and `git branch -u origin/main` failed: “no commit on branch 'main' yet.” Why, and what is the right tool?",
  answer: [
    "`git init` makes a repository without commits, and a branch exists only from",
    "its first commit on. So there is no `main` yet that could get an upstream.",
    "For a project that is already on a server, run `git clone <url>` in place of",
    "`git init`. `git clone` creates the repository, gets the commits, and sets",
    "the upstream."
  ],
  detail: [
    "If you already have files in this directory and want to keep them there, run",
    "`git fetch`, and then `git switch -c main --track origin/main`. The second",
    "command creates your `main` at the newest commit of the server's `main`, and",
    "sets the upstream. If one of your files has the same name as a file on the",
    "server, git stops and changes nothing, so move your file to another",
    "directory first."
  ],
  figure: [
    "the project is already on a server",
    "  git clone <url>",
    "",
    "you ran git init, and want to keep the files in this directory",
    "  git remote add origin <url>",
    "  git fetch",
    "  git switch -c main --track origin/main"
  ],
  proGit:   "Git-Basics-Getting-a-Git-Repository",
  lab:      "Clone it as if you were someone else"
},

{
  stage:    "11 remotes & server",
  level:    "intermediate",
  question: "“fatal: refusing to merge unrelated histories”: what happened, and what are the two ways out?",
  answer: [
    "Your branch and the server's branch have no commit in common. Each branch",
    "has its own history, with its own first commit. This usually happens when",
    "you run `git init`, make a commit, and then pull from a server that already",
    "has a history. The better way is to make a new clone, copy your files into",
    "it, and commit them there. The second way is to force the merge with",
    "`--allow-unrelated-histories`."
  ],
  detail: [
    "Git refuses because such a merge is nearly always a mistake. A merge",
    "compares both sides with their newest common commit, and these two branches",
    "have no common commit. So each file that both sides have with different text",
    "ends in a conflict. If you force the merge, the history has two *root",
    "commits* (commits without a parent), and every graph shows them:",
    "| L1 ── L2 ──────── M    ← main (HEAD)",
    "|                   │",
    "| R1 ── R2 ── R3 ───┘    ← origin/main"
  ],
  figure: [
    "usually better:",
    "  git clone <url> <new-directory>",
    "  then copy your files into it, and commit them",
    "",
    "to force the merge:",
    "  git pull --no-rebase --allow-unrelated-histories origin main"
  ],
  proGit:   "Git-Basics-Getting-a-Git-Repository",
  manual:   "git-merge#Documentation/git-merge.txt---allow-unrelated-histories"
},

{
  stage:    "11 remotes & server",
  question: "You create a repository on a server, and people will push to it. What kind of repository do you need, and why?",
  answer: [
    "You need a *bare* repository:",
    "$ git init --bare -b main taskrunner.git",
    "A bare repository has no working tree, only the things that are normally in",
    "`.git`. In a normal repository, one branch is checked out, and git refuses a",
    "push to this branch, because the files in the working tree would not match",
    "the branch any more. A bare repository has no files checked out, so you can",
    "push to every branch."
  ],
  detail: [
    "The command also creates the directory, so you do not need `mkdir`. Run it",
    "in the directory where you keep the repositories of the server, and not",
    "inside another repository. The ending `.git` is a convention for bare",
    "repositories. `-b main` sets the branch that a clone checks out. If people",
    "push only branches with other names, a clone has no files, and git prints",
    "`warning: remote HEAD refers to nonexistent ref, unable to checkout`."
  ],
  figure: [
    "taskrunner.git/",
    "├── HEAD",
    "├── config",
    "├── objects/",
    "└── refs/              no working tree",
    "",
    "normal repository      your files, and .git/",
    "bare repository        only the content of .git/"
  ],
  proGit:   "Git-on-the-Server-Getting-Git-on-a-Server",
  manual:   "git-init#Documentation/git-init.txt---bare",
  lab:      "Make a \"server\" on your own machine"
},

{
  stage:    "11 remotes & server",
  level:    "intermediate",
  question: "List the branches and tags on the server, without fetching anything?",
  answer: [
    "$ git ls-remote origin",
    "Git asks the server and prints a list of its branches and tags, each with",
    "its hash. Nothing changes in your repository. A *tag* is a name for one",
    "commit, for example for a release. That is all you need to know about tags",
    "for now. The rest is in stage 15."
  ],
  detail: [
    "Run this command first when a push or a pull does something that you do not",
    "expect. If there is no output, the repository on the server is still empty.",
    "If you see `refs/heads/master` and no `refs/heads/main`, the server's main",
    "branch is called `master`, an older default name. If you know none of the",
    "branches, your URL may be wrong. If you get an SSH error, the problem is the",
    "login or the address."
  ],
  figure: [
    "$ git ls-remote origin",
    "a1b2c3d…    HEAD                 the branch that a clone checks out",
    "f4e5d6c…    refs/heads/dev",
    "a1b2c3d…    refs/heads/main",
    "",
    "no output: the server has no commits yet"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  manual:   "git-ls-remote#_description",
  lab:      "Connect and make the first push"
},

{
  stage:    "11 remotes & server",
  level:    "basics",
  question: "The server has a new address, or your login name on it has changed. How do you tell your repository, without a new clone?",
  answer: [
    "$ git remote set-url origin git@newhost.example.com:repos/taskrunner.git",
    "`origin` is the name that your repository uses for the server, and the URL",
    "is the address of the server. This command changes only the address."
  ],
  detail: [
    "You can use the same command to change from an HTTPS address (`https://…`)",
    "to an SSH address (`git@host:path`). Look at the result with `git remote",
    "-v`. Git does not test the new address, so if you make a typing mistake, you",
    "see an error only at the next push or fetch."
  ],
  figure: [
    "git remote -v                       show the address of each server",
    "git remote set-url origin <url>     change the address",
    "git remote rename origin backup     change the name"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  manual:   "git-remote#Documentation/git-remote.txt-set-url"
},

{
  stage:    "11 remotes & server",
  level:    "intermediate",
  question: "The feature is merged. Delete the branch on the remote as well as locally?",
  answer: [
    "$ git branch -d feature/task-queue",
    "$ git push origin --delete feature/task-queue",
    "The first command deletes your own branch, and the second command deletes",
    "the branch on the server."
  ],
  detail: [
    "The second command also deletes `origin/feature/task-queue`, your record of",
    "the server's branch. Your colleagues have this record in their clones too,",
    "until they run `git fetch --prune`. If they set `fetch.prune` to `true`,",
    "every fetch deletes such old records. A fetch never deletes their own local",
    "branches."
  ],
  figure: [
    "git branch -d feature/task-queue              your branch",
    "git push origin --delete feature/task-queue   the server's branch",
    "",
    "in every other clone:",
    "git fetch --prune                             the old record",
    "git config --global fetch.prune true          prune at every fetch"
  ],
  proGit:   "Git-Branching-Remote-Branches",
  lab:      "Tidy up the server"
},

{
  stage:    "11 remotes & server",
  level:    "basics",
  question: "Update your records of the branches on all servers with one command, and delete the records of branches that no longer exist?",
  answer: [
    "$ git fetch --all --prune",
    "Git asks every server that your repository knows, and updates your records",
    "of their branches, such as `origin/main`. `--prune` deletes the records of",
    "branches that the server does not have any more."
  ],
  detail: [
    "Without `--all`, git asks only one server, usually `origin`. Without",
    "`--prune`, the old records stay, so the list of `origin/...` branches gets",
    "longer and longer. This command does not change your own branches or your",
    "files, so you can run it at any time."
  ],
  figure: [
    "git fetch                 one server, usually origin",
    "git fetch --all           every server that your repository knows",
    "git fetch --all --prune   and delete the old records",
    "",
    "changes your records, such as origin/main and backup/main,",
    "and never your own branches"
  ],
  proGit:   "Git-Basics-Working-with-Remotes",
  manual:   "git-fetch#Documentation/git-fetch.txt---prune",
  lab:      "Tidy up the server"
},

{
  stage:    "12 ssh & auth",
  level:    "intermediate",
  question: "Generate a new SSH key with a meaningful filename rather than the default?",
  answer: [
    "$ ssh-keygen -t ed25519 -C \"github-personal\" -f ~/.ssh/github_personal",
    "The command creates two files. `github_personal` is the private key. It",
    "stays on your computer, and you never give it to anyone.",
    "`github_personal.pub` is the public key, and you give it to the server. SSH",
    "uses the two together to log you in."
  ],
  detail: [
    "`ed25519` keys are short and secure, and new versions of `ssh-keygen` create",
    "this type by default. Use `rsa` only for an old server that does not accept",
    "`ed25519`. The command asks you for a *passphrase*, which is a password for",
    "the private key. Set a passphrase, because without it, anyone who can read",
    "the file can use your key."
  ],
  figure: [
    "-t ed25519   the type of the key",
    "-C \"text\"    a comment, so that you recognize the key later",
    "-f <path>    where to save the key",
    "",
    "~/.ssh/github_personal       private: never give it to anyone",
    "~/.ssh/github_personal.pub   public: give it to the server"
  ],
  proGit:   "Git-on-the-Server-Generating-Your-SSH-Public-Key",
  manual:   "ssh-keygen#t"
},

{
  stage:    "12 ssh & auth",
  level:    "intermediate",
  question: "You have an SSH key on each of two computers. How do you find out if both computers have the same key?",
  answer: [
    "Compare the *fingerprints* of the keys. A fingerprint is a short text that",
    "is calculated from the key, so the same key always has the same fingerprint.",
    "Run this command on both computers:",
    "$ ssh-keygen -lf ~/.ssh/github_personal.pub"
  ],
  detail: [
    "Do not compare the comments, such as `you@old-laptop`. A comment is only a",
    "text that was written when the key was created. If you copy the key to a new",
    "computer, the comment does not change, and SSH ignores it when you log in.",
    "You can also compare your key with the keys that a server accepts. On your",
    "own server, `ssh-keygen -lf ~/.ssh/authorized_keys` prints a fingerprint for",
    "each key that can log in. GitHub shows the fingerprints of your keys in your",
    "settings."
  ],
  figure: [
    "$ ssh-keygen -lf ~/.ssh/github_personal.pub",
    "256 SHA256:1eGaGaQ+TZ8ufrj… github-personal (ED25519)",
    "",
    "which key does the server accept?",
    "$ ssh -v git@github.com 2>&1 | grep -i 'offering\\|accepts'",
    "debug1: Offering public key: ~/.ssh/github_personal ED25519 …",
    "debug1: Server accepts key: ~/.ssh/github_personal ED25519 …"
  ],
  proGit:   "Git-on-the-Server-Generating-Your-SSH-Public-Key",
  manual:   "ssh-keygen#l"
},

{
  stage:    "12 ssh & auth",
  level:    "intermediate",
  question: "You made a key with a custom name and the server still refuses you. What’s missing?",
  answer: [
    "SSH does not know that it should use your key file. Without more",
    "information, SSH only looks for files with a few standard names, such as",
    "`~/.ssh/id_ed25519`. So write the path of your file into `~/.ssh/config`, in",
    "a `Host` block. A `Host` block has the settings for one server."
  ],
  detail: [
    "After that, SSH uses this key each time that you connect to the server, and",
    "so does git when it pushes or fetches over SSH. Other users must not be able",
    "to change the file `~/.ssh/config`. If they can, SSH stops with `Bad owner",
    "or permissions`. The rule for your private key is stricter: if other users",
    "can read the file, SSH ignores the key. On macOS and Linux, `chmod 600",
    "<file>` sets the right permissions for both files."
  ],
  figure: [
    "in the file ~/.ssh/config:",
    "",
    "Host github.com",
    "    User git",
    "    IdentityFile ~/.ssh/github_personal",
    "    IdentitiesOnly yes",
    "",
    "IdentitiesOnly yes: SSH offers the server only the keys that",
    "this block names"
  ],
  proGit:   "Git-on-the-Server-Generating-Your-SSH-Public-Key",
  manual:   "ssh_config#IdentityFile"
},

{
  stage:    "12 ssh & auth",
  level:    "intermediate",
  question: "What does `IdentitiesOnly yes` do on a machine with several keys?",
  answer: [
    "With this line, SSH offers the server only the keys that the `Host` block",
    "names. Without this line, SSH also tries the keys of the *SSH agent*, a",
    "program that keeps your keys in memory. SSH can try these keys first, so the",
    "server can accept the wrong key."
  ],
  detail: [
    "A server logs you in with the first key that it accepts. If you have two",
    "accounts on one server, for example a personal account and a work account,",
    "the wrong key logs you in to the wrong account, and SSH does not warn you.",
    "So write one `Host` block for each account. You can choose the name after",
    "`Host`, and `HostName` is the address of the server. Then use the name that",
    "you have chosen in the URL: `git clone git@github-work:org/repo.git`."
  ],
  figure: [
    "# the personal account",
    "Host github.com",
    "    IdentityFile ~/.ssh/github_personal",
    "    IdentitiesOnly yes",
    "",
    "# the account for work, on the same server",
    "Host github-work",
    "    HostName github.com",
    "    IdentityFile ~/.ssh/github_work",
    "    IdentitiesOnly yes"
  ],
  proGit:   "Git-on-the-Server-Generating-Your-SSH-Public-Key",
  manual:   "ssh_config#IdentitiesOnly"
},

{
  stage:    "12 ssh & auth",
  level:    "intermediate",
  question: "Stop being asked for the key passphrase on every single push?",
  answer: [
    "Use the *SSH agent*, a program that runs in the background and keeps your",
    "keys in memory after you have typed the passphrase. Write `AddKeysToAgent",
    "yes` into `~/.ssh/config`. Then you type the passphrase only once: SSH gives",
    "the key to the agent, and the key stays there until the agent stops.",
    "$ ssh-add -l      lists the keys that the agent has"
  ],
  detail: [
    "If no agent is running, SSH asks for the passphrase every time, and it does",
    "not tell you why. Then `ssh-add -l` says `Could not open a connection to",
    "your authentication agent.` Each system starts the agent in its own way. On",
    "Linux, the desktop usually starts it when you log in. On macOS, the agent",
    "always runs. With `UseKeychain yes`, macOS also saves the passphrase in the",
    "*Keychain*, its store for passwords, so you do not have to type it again",
    "after a restart. On Windows, the agent is a service that you have to switch",
    "on once. Git for Windows has its own `ssh` program, which does not find this",
    "service, so tell git to use the `ssh` of Windows. If you do not want a key",
    "to stay in memory for long, write a time limit in place of `yes`, for",
    "example `AddKeysToAgent 8h`."
  ],
  figure: [
    "in the file ~/.ssh/config, on every system:",
    "  Host *",
    "      AddKeysToAgent yes",
    "",
    "macOS, one more line in the same block:",
    "      UseKeychain yes",
    "",
    "Windows, once, in PowerShell as administrator:",
    "  Get-Service ssh-agent | Set-Service -StartupType Automatic",
    "  Start-Service ssh-agent",
    "and then, for git:",
    "  git config --global core.sshCommand C:/Windows/System32/OpenSSH/ssh.exe"
  ],
  proGit:   "Git-Tools-Credential-Storage",
  manual:   "ssh_config#AddKeysToAgent"
},

{
  stage:    "12 ssh & auth",
  level:    "basics",
  question: "How do you test your SSH login to GitHub, without a repository?",
  answer: [
    "$ ssh -T git@github.com",
    "*SSH* is a program that logs you in to another computer. With GitHub, it",
    "uses a *key*, a small file on your computer, in place of a password. If the",
    "login works, GitHub answers with your account name."
  ],
  detail: [
    "You need a key first. `ssh-keygen` creates it, in two files, and asks you",
    "for a *passphrase*, a password for the key. Copy the text from the file that",
    "ends in `.pub` into the settings of your GitHub account, on the page for SSH",
    "keys. Never give the other file to anyone. At the first connection, SSH",
    "prints the *fingerprint* of the server, a short text that belongs only to",
    "this server, and asks if you want to continue. GitHub shows its fingerprints",
    "in its documentation. If they are the same, type `yes`. GitHub's answer also",
    "says that it `does not provide shell access`. That is not an error: you can",
    "use the login only for git. This test helps when a push fails. If the test",
    "works, your login is right, and the problem is something else."
  ],
  figure: [
    "$ ssh -T git@github.com",
    "Hi yourname! You've successfully authenticated, but GitHub",
    "does not provide shell access.",
    "     the login works",
    "",
    "$ ssh -T git@github.com",
    "git@github.com: Permission denied (publickey).",
    "     GitHub does not know your key"
  ],
  proGit:   "Git-on-the-Server-Generating-Your-SSH-Public-Key",
  manual:   "ssh#T"
},

{
  stage:    "12 ssh & auth",
  level:    "basics",
  question: "GitHub answers a pull with “Password authentication is not supported.” What broke, and the two fixes?",
  answer: [
    "GitHub has not accepted the password of your account for git since 2021. You",
    "can change the URL of `origin` to the SSH address of the repository. Or you",
    "can keep the HTTPS address and use a *personal access token*, a long",
    "password that you create in your GitHub settings for programs such as git."
  ],
  detail: [
    "For your own projects, SSH is less work, because you set up a key only once.",
    "A token is useful when your network does not allow SSH. A token usually has",
    "an end date, and after this date you have to create a new one. When git asks",
    "for your password, enter the token."
  ],
  figure: [
    "SSH:",
    "  git remote set-url origin git@github.com:yourname/taskrunner.git",
    "",
    "HTTPS with a token:",
    "  Username: yourname",
    "  Password: <the token>"
  ],
  proGit:   "Git-Tools-Credential-Storage"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Where does the global gitconfig live on Windows, and what command finds it on any OS?",
  answer: [
    "`%USERPROFILE%\\.gitconfig`, and `~/.gitconfig` on macOS and Linux. You do",
    "not have to look for it:",
    "$ git config --global --edit",
    "This opens the right file wherever you are."
  ],
  detail: [
    "Four layers stack, each overriding the one before: system, global, local,",
    "worktree. The last holds settings for one extra working tree attached to the",
    "repository, and is rarely used. When a setting misbehaves, `git config",
    "--list --show-origin` prints every value with the file it came from, which",
    "usually shows a local override you forgot."
  ],
  figure: [
    "git config --global --edit        open the right file, any OS",
    "git config --list --show-origin   which file set each value",
    "",
    "system → global → local → worktree      (later wins)"
  ],
  proGit:   "Customizing-Git-Git-Configuration"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "A config setting has a value you did not expect. Which command shows where every value came from?",
  answer: [
    "$ git config --list --show-origin",
    "Four layers stack (system, global, local, worktree), and the later one wins."
  ],
  detail: [
    "The cause is usually a local `.git/config` override set months ago and",
    "forgotten. Add `--get` with a key name to check a single setting."
  ],
  figure: [
    "system    /etc/gitconfig          lowest",
    "global    ~/.gitconfig               ↓",
    "local     .git/config                ↓",
    "worktree  .git/config.worktree    highest",
    "",
    "git config --get --show-origin pull.rebase"
  ],
  proGit:   "Customizing-Git-Git-Configuration",
  lab:      "Set an identity for this repository only"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "`git log --since=2 weeks ago` → “fatal: ambiguous argument 'weeks'”. What went wrong?",
  answer: [
    "The shell split the unquoted value into three arguments before git saw it.",
    "Quote it, `--since=\"2 weeks ago\"`, or use the form with dots and no spaces:",
    "`--since=2.weeks`."
  ],
  detail: [
    "Git accepts many date formats, such as relative phrases, named days and ISO",
    "dates, but each has to arrive as one argument. ISO-8601 (`2026-04-01`) is",
    "unambiguous. Dates with slashes depend on locale, so avoid them."
  ],
  figure: [
    "--since=\"2 weeks ago\"     quoted",
    "--since=2.weeks           dot form, no quoting needed",
    "--since=2026-04-01        ISO, unambiguous",
    "--since=04/01/2026        ambiguous: avoid"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  bottomUp: "a-commit-by-any-other-name"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Show the commits that are on `dev` but not yet on `main`?",
  answer: [
    "$ git log main..dev --oneline",
    "Two dots: “reachable from the second, not from the first”."
  ],
  detail: [
    "The same syntax answers everyday questions: `main..HEAD` is what your branch",
    "adds, and `HEAD..origin/main` is what is waiting to arrive. Three dots give",
    "the symmetric form: commits on *either* side but not both, which shows how",
    "far two branches have diverged."
  ],
  figure: [
    "        ┌── D1 ── D2 ── D3      (dev)",
    "A ── B ─┤",
    "        └──                     (main)",
    "",
    "git log main..dev   →  D1 D2 D3",
    "git log main...dev  →  both sides' unique commits"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Let main run ahead of the release"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Find the commit where `feature/task-queue` split off from `main`?",
  answer: [
    "$ git merge-base main feature/task-queue",
    "It prints the newest commit the two histories share: the merge base, which",
    "is usually where the branch split off."
  ],
  detail: [
    "History does not record where a branch was created, because a branch is a",
    "name and commits do not record names. So git answers a question it can",
    "compute: the newest commit reachable from both sides. That matches the",
    "starting point until a merge or a rebase moves it. The creation itself is",
    "recorded only locally: the oldest entry of `git reflog show",
    "feature/task-queue` reads “branch: Created from …”, and it expires with the",
    "rest of the reflog after about 90 days."
  ],
  figure: [
    "              E ── F   (feature/task-queue)",
    "             /",
    "A ── B ── C ── D      (main)",
    "          ↑",
    "          git merge-base main feature/task-queue",
    "",
    "git log main..feature/task-queue --oneline | tail -1   its first own commit",
    "git reflog show feature/task-queue                     the creation, recorded"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Count what the branch would add"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "`git log main...dev` and `git diff main...dev` both take three dots. Do they ask the same question?",
  answer: [
    "No. `log` lists the commits unique to either side. `diff` shows what `dev`",
    "changed since it left `main`, measured from their merge base, and ignores",
    "whatever `main` did meanwhile.",
    "| log   main...dev   commits on either side, not on both",
    "| diff  main...dev   merge base → dev: dev's own work"
  ],
  detail: [
    "A *pull request*, a hosting site's request to merge a branch after review,",
    "shows this three-dot diff, so the review covers the branch's own work. It",
    "has one blind spot: a change both branches already hold, such as a fix",
    "copied with `cherry-pick`. The merge base predates the copy, so the",
    "three-dot diff still lists the change. `git diff main dev`, with a space or",
    "two dots, compares the two tips as they stand: `dev`'s work, plus whatever",
    "`main` did meanwhile shown as undone. A change both sides hold does not",
    "appear in this diff, while the three-dot form still lists it."
  ],
  figure: [
    "        ┌── D1 ── D2      (dev)",
    "A ── B ─┤",
    "        └── M1            (main)",
    "",
    "git log  main...dev    D1 D2 M1    unique to either side",
    "git diff main...dev    B → D2      what dev changed",
    "git diff main dev      M1 → D2     dev's work, and M1 undone"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  lab:      "Ask what the next promotion really brings"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Hide merge commits from a log; show *only* the merges?",
  answer: [
    "`--no-merges` and `--merges`. The second is a quick “what came in this week”",
    "on a busy branch."
  ],
  detail: [
    "A third option often beats both when every feature arrives as a merge:",
    "`--first-parent` follows only the branch the merges went into, so each",
    "merged branch appears as one entry. Thousands of commits become a readable",
    "list."
  ],
  figure: [
    "--no-merges              hide merge commits",
    "--merges                 only merge commits",
    "--first-parent main      one entry per merge, inner commits hidden"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  bottomUp: "a-commit-by-any-other-name"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Read a busy trunk as a list of merges, hiding the commits inside each merged branch?",
  answer: [
    "$ git log --first-parent main --oneline",
    "This follows only each merge's first parent."
  ],
  detail: [
    "A merge commit's first parent is the branch you were on, so following it",
    "reduces each merged branch to a single entry. On a trunk with thousands of",
    "commits, that gives you a readable weekly summary. Here two branches were",
    "merged into `main`:",
    "| C1 ── M1 ──────── M2    ← main",
    "|   \\   │ \\         │",
    "|    A1─┘  B1 ── B2─┘",
    "`--first-parent` lists M2, M1 and C1, so each merged branch shows up once,",
    "as its merge commit, and A1, B1 and B2 are left out."
  ],
  figure: [
    "full log        every commit from every merged branch",
    "--first-parent  one entry per merge",
    "",
    "git log --first-parent main --since=2.weeks --oneline"
  ],
  proGit:   "Git-Tools-Revision-Selection",
  bottomUp: "a-commit-by-any-other-name"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Limit a log to commits touching one directory?",
  answer: [
    "Everything after `--` is a *pathspec*, a pattern that selects files:",
    "$ git log --oneline -- src/core/",
    "On a large repository this cuts the log down to what you care about."
  ],
  detail: [
    "The `--` separates paths from branch names, since a directory and a branch",
    "can share a name. Pathspecs also take wildcards and exclusions:",
    "`:(exclude)vendor/` drops a noisy directory. The same syntax works with",
    "`diff`, `add` and `status`."
  ],
  figure: [
    "git log -- src/core/                       one directory",
    "git log -- '*.py'                        by extension",
    "git log -- . ':(exclude)vendor/'          everything but vendor",
    "git log --follow -- src/core/runner.py      follow across renames"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  lab:      "Take one file back to an older commit"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "One line in a file makes no sense to you. Who wrote it, when, and in which commit?",
  answer: [
    "$ git blame -L 40,60 src/core/runner.py",
    "Each line is prefixed with the commit that last touched it, its author and",
    "its date. `-L` limits the range, since you rarely need the whole file."
  ],
  detail: [
    "*Blame* names the *last* commit to touch the line, which is often a reformat",
    "and not the decision you are looking for. To step past it, blame the parent,",
    "`git blame <hash>^ -- <file>`, and read the same range again. A repository",
    "that ran a formatter over everything can list those commits in a file and",
    "have blame skip them: `git config blame.ignoreRevsFile",
    ".git-blame-ignore-revs`. GitHub and GitLab use the same file in their blame",
    "views."
  ],
  figure: [
    "git blame -L 40,60 file       just that range",
    "git blame <hash>^ -- file     the file before that commit touched it",
    "git blame -w file             ignore whitespace-only changes",
    "git blame -C file             follow lines moved in from other files",
    "",
    ".git-blame-ignore-revs        the formatting commits to skip"
  ],
  proGit:   "Git-Tools-Debugging-with-Git",
  lab:      "Trace one line back, and one value that vanished"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "A constant named `QUEUE_DEPTH` is gone from the codebase. Which commit deleted it?",
  answer: [
    "$ git log -S QUEUE_DEPTH --oneline",
    "It lists each commit that changed how many times that text appears: the one",
    "that added it and the one that removed it."
  ],
  detail: [
    "Blame cannot answer this: it reports lines the file still has, and this line",
    "is gone. `-S`, nicknamed the *pickaxe*, searches the diffs, across every",
    "file and the whole history, so it needs no path. `-S` counts occurrences, so",
    "an edit that keeps the count the same does not match. `-G` takes a regular",
    "expression and matches any commit whose diff adds or removes a line that",
    "fits it, which catches that edit. Add `-p` to either to see the diffs. Two",
    "cases return nothing, and neither is an error. Adding a path turns on",
    "*history simplification*, which can hide the side branch the string was on,",
    "and `--full-history` brings it back. Merge commits are not diffed by",
    "default, so a value deleted *while resolving a merge* needs `-m`."
  ],
  figure: [
    "git log -S QUEUE_DEPTH          count of the text changed",
    "git log -G 'QUEUE_.*'           regular expression, any line touched",
    "git log -S QUEUE_DEPTH -p       and show the diffs",
    "",
    "blame    → lines that are still there",
    "pickaxe  → lines that are gone",
    "",
    "-S 'X' -- path                  can find NOTHING: the branch was simplified",
    "-S 'X' --full-history -- path   the branch is back",
    "-S 'X' -m                       and merge diffs are searched too"
  ],
  proGit:   "Git-Tools-Searching",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Trace one line back, and one value that vanished"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "Monday morning, and you have to say what you did last week. Ask git.",
  answer: [
    "$ git log --since=1.week --author=you --oneline",
    "The command combines two filters: a time window and a person. Both narrow",
    "the list a bare `git log` would print."
  ],
  detail: [
    "`--since` and `--until` take the same date formats, such as `2.weeks`,",
    "`\"last monday\"` and `2026-04-01`, and bound the window from either end, so",
    "`--since=2.weeks --until=1.week` is the week before last. They filter on the",
    "committer date, and a rebase resets the committer date. So work written a",
    "month ago and rebased yesterday counts as yesterday's here. To compare,",
    "`--pretty=format:\"%h %ad %cd %s\" --date=iso` prints both dates side by",
    "side, with the time, so a rebase made today shows up too."
  ],
  figure: [
    "--since=1.week                  the last seven days",
    "--until=2026-04-01              up to a fixed date",
    "--since=2.weeks --until=1.week  the week before last",
    "",
    "--author=name     who wrote it          (author date)",
    "--committer=name  who made the commit   (committer date, what --since reads)"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  bottomUp: "a-commit-by-any-other-name"
},

{
  stage:    "13 daily practice",
  level:    "intermediate",
  question: "You keep a branch checked out for days, and commits meant for `main` keep landing on it. Stop that at the source?",
  answer: [
    "Give the branch a folder of its own and leave `main` checked out in the",
    "first one:",
    "$ git switch main",
    "$ git worktree add ../project-topic topic",
    "| project/         main    scripts and tools commit here",
    "| project-topic/   topic   your long work"
  ],
  detail: [
    "A *working tree* is the folder that holds the checked-out files. A",
    "repository starts with one, and `git worktree add` attaches another: a",
    "second folder with its own HEAD, index and files, over the same commits and",
    "branches. Nothing is pushed or pulled between the two, and a commit made in",
    "one shows in the other's `git log` at once. Git keeps a branch to one",
    "folder. `git switch topic` in the first folder now fails with `fatal:",
    "'topic' is already used by worktree at ...`, which is also why you switch",
    "to `main` before adding the folder. A fetch that writes a branch checked",
    "out in either folder is refused, so `git fetch . topic:main` (stage 09) no",
    "longer works from the new one. `git worktree list` shows the folders, and",
    "`git worktree remove ../project-topic` takes the folder away and keeps the",
    "branch."
  ],
  figure: [
    "$ git worktree add ../project-topic topic",
    "Preparing worktree (checking out 'topic')",
    "HEAD is now at 897de96 Draft the report layout",
    "",
    "$ git worktree list",
    "/home/you/project       8ff823d [main]",
    "/home/you/project-topic 897de96 [topic]"
  ],
  proGit:   "Git-Branching-Branching-Workflows",
  manual:   "git-worktree#Documentation/git-worktree.txt-addpathcommit-ish"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "The rebase succeeded and `git diff` is clean, but your editor still shows the old file. What happened?",
  answer: [
    "Your editor still has the old version in memory. Git changed the file on",
    "disk, and your editor has not reloaded it."
  ],
  detail: [
    "After any command that changes files (switch, rebase, merge, reset, pull),",
    "assume open editor tabs are out of date. Saving from one writes the old",
    "content back over what git just produced."
  ],
  figure: [
    "confirm the disk is right:",
    "  git status --porcelain -- path/to/file",
    "  no output ⇒ disk matches git, so the editor is out of date",
    "",
    "reload:  VS Code \"Revert File\" · vim :e!",
    "         JetBrains \"Reload from Disk\""
  ],
  proGit:   "Appendix-A:-Git-in-Other-Environments-Graphical-Interfaces"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "In Eclipse you pressed F5 and the sources are *still* stale. Why isn’t a refresh enough?",
  answer: [
    "F5 refreshes only the workspace's filesystem model, one of four cache",
    "layers. Open editor buffers and build indexes are not updated."
  ],
  detail: [
    "Work through them in order: close and reopen the affected editors, then",
    "`Project → Clean`, then restart Eclipse. Running git from a terminal,",
    "outside EGit, leaves one less cache to clear."
  ],
  figure: [
    "1  filesystem          ← correct after the git command",
    "2  workspace model      ← F5 refreshes this",
    "3  open editor buffers  ← close & reopen",
    "4  build index / model  ← Project > Clean"
  ],
  proGit:   "Appendix-A:-Git-in-Other-Environments-Graphical-Interfaces"
},

{
  stage:    "14 gotchas",
  level:    "basics",
  question: "`git status` says “HEAD detached at a1b2c3d”. What does that mean, and what should you do before committing?",
  answer: [
    "HEAD points straight at a commit with no branch, so new commits would belong",
    "to no branch. Create one first, and your uncommitted changes come along:",
    "$ git switch -c feature/whatever"
  ],
  detail: [
    "You get here by moving onto a commit in place of a branch, as `git switch",
    "--detach a1b2c3d` does. If you already committed while detached, the commits",
    "are safe for now. While still detached, `git switch -c <name>` puts those",
    "commits on the new branch. If you have since switched away, `git reflog`",
    "plus `git branch <name> <hash>` rescues them before git's automatic clean-up",
    "removes them. With HEAD detached at C2, it points at a commit and at no",
    "branch:",
    "| C1 ── C2 ── C3     ← main",
    "|       ↑",
    "|       HEAD",
    "A new commit then moves only HEAD:",
    "| C1 ── C2 ── C3     ← main",
    "|         \\",
    "|          X1        ← HEAD",
    "If you switch away before running `switch -c`, no branch points at X1, and",
    "the reflog is the only way back to it."
  ],
  figure: [
    "On branch feature, behind by 3   ← harmless: just out of date",
    "HEAD detached at a1b2c3d         ← create a branch before committing",
    "",
    "already committed and switched away:",
    "  git reflog → git branch <name> <hash>"
  ],
  proGit:   "Git-Internals-Git-References"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "You committed inside a submodule and the commits later vanished. Why?",
  answer: [
    "A *submodule* is a repository nested inside another, pinned to one commit.",
    "It checks out that commit with a *detached HEAD* by default, so your commits",
    "belonged to no branch and were eventually cleaned up."
  ],
  detail: [
    "Switch to a branch inside the submodule before committing. The parent",
    "repository records one specific hash, so push the submodule's commits to",
    "their own remote before pushing the parent. Otherwise anyone pulling the",
    "parent gets a hash that exists only on your machine."
  ],
  figure: [
    "cd submodules/foo",
    "git switch main          ← attach before committing",
    "git commit … && git push  ← push the submodule FIRST",
    "cd ../..",
    "git add submodules/foo && git commit && git push",
    "",
    "git config --global push.recurseSubmodules check"
  ],
  proGit:   "Git-Tools-Submodules"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "You merged `feature` with `--no-ff`, then pressed your editor's sync button. Nobody else had pushed and git reported no error, but the merge commit is gone from `git lg`. What happened?",
  answer: [
    "The button ran `git pull`, then `git push`. With `pull.rebase` set to",
    "`true`, that pull is a rebase. A rebase replays ordinary commits and leaves",
    "merge commits out, and the push sent the result.",
    "| before  C1 ── C2 ────────── M    ← main (HEAD)",
    "|                 \\           │",
    "|                  F1 ── F2 ──┘    ← feature",
    "| after   C1 ── C2 ── F1 ── F2     ← main (HEAD), feature"
  ],
  detail: [
    "The server had nothing new, so you would expect the pull to do nothing. It",
    "does nothing when your unpushed commits form a straight line on top of",
    "`origin/main`: git prints `Current branch main is up to date.` One merge",
    "commit among them is enough to make git run the rebase anyway. Here F1 and",
    "F2 already sat in a line on C2, so they kept their hashes and only M was",
    "left out. M's message went with it. So does any change made in the merge",
    "commit itself, again with no warning. Two traces remain. The pull printed",
    "`Successfully rebased and updated refs/heads/main.`, a line an editor may",
    "show only in its output panel. And the reflog, below, has a rebase right",
    "after the merge. The words in front of `(start)` are the command that ran,",
    "so a pull you did not type shows up there too. All this needs a `main` you",
    "push to yourself. Where pull requests are merged on the server, the merge",
    "commit reaches you by fetch, and no pull of yours replays it."
  ],
  figure: [
    "$ git reflog",
    "7948586 HEAD@{0}: pull --tags origin main (finish): ...",
    "7948586 HEAD@{1}: pull --tags origin main (start): ...",
    "a0a2c14 HEAD@{2}: merge feature: Merge made by ...   ← M"
  ],
  proGit:   "Git-Branching-Rebasing",
  lab:      "Lose a merge to a pull, then put it back"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "A pull dropped your merge commit, and the straight history is already on the server. Put the merge back without a force-push?",
  answer: [
    "Find the merge in the reflog, check that the server has nothing it lacks,",
    "then go back to it and push:",
    "$ git reflog",
    "$ git log --oneline a0a2c14..origin/main    # prints nothing",
    "$ git reset --hard a0a2c14",
    "$ git push"
  ],
  detail: [
    "The push is a fast-forward because of M's second parent. The pull left the",
    "server's `main` on F2, the tip of `feature`, and F2 is what M merged in. So",
    "M is one commit ahead of the server:",
    "| C1 ── C2 ────────── M    ← main (HEAD)",
    "|         \\           │",
    "|          F1 ── F2 ──┘    ← origin/main",
    "Push before anything pulls. While `pull.rebase` is still `true`, another",
    "pull drops M again. The reset throws away uncommitted edits, so commit or",
    "stash them first. It also takes commits made after the pull off the branch.",
    "Copy those back from the reflog with `git cherry-pick` before you push. If",
    "the range check lists commits, the server has gone past M: you pushed a",
    "later commit too, or the pull brought in someone's work and replayed F1 and",
    "F2 on top of it as copies. A plain push is then rejected. On a shared `main`",
    "leave the straight history as it is, since a merge commit is not worth a",
    "force-push there."
  ],
  figure: [
    "git log --oneline a0a2c14..origin/main",
    "",
    "prints nothing    M holds all the server has",
    "                  → reset, then a plain push",
    "prints commits    the server has gone past M",
    "                  → a plain push is rejected"
  ],
  proGit:   "Git-Internals-Maintenance-and-Data-Recovery",
  bottomUp: "doing-a-hard-reset",
  lab:      "Lose a merge to a pull, then put it back"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "Keep replaying your commits on every pull, without losing a merge commit you have not pushed yet?",
  answer: [
    "$ git config --global pull.rebase merges",
    "Your commits still go on top of what arrived, and a merge commit among them",
    "is made again there. For a single pull, use `git pull --rebase=merges`."
  ],
  detail: [
    "With nothing new on the server, M stays as it is and keeps its hash. When a",
    "teammate's T1 has arrived, F1 and F2 are copied onto it and the copies are",
    "merged, under M's message:",
    "| C1 ── C2 ── T1 ──────────── M'   ← main (HEAD)",
    "|               \\             │",
    "|                F1'── F2'────┘",
    "Git runs the merge again and does not copy M's content. A conflict you",
    "resolved in M therefore stops the pull a second time. `rerere` (stage 07)",
    "fills in the resolution if it recorded one, and you stage the file and",
    "continue. A change you added to M outside any conflict is lost. And",
    "`feature` still points at the original F2, so git does not count it as",
    "merged. You avoid all three by pushing a merge before you pull again. If the",
    "push is rejected and the merge is all you have unpushed, redo it: `git reset",
    "--hard origin/main`, then merge again. `true` is the better value when you",
    "do not want the merge commit, for example where the server accepts straight",
    "history only. Set it in that one repository: `git config pull.rebase true`."
  ],
  figure: [
    "M is a merge commit you have not pushed",
    "",
    "pull.rebase   server unchanged   server has new commits",
    "false         M kept             M kept, plus a new merge",
    "true          M dropped          M dropped",
    "merges        M kept             M made again on top"
  ],
  proGit:   "Git-Branching-Rebasing",
  manual:   "git-pull#Documentation/git-pull.txt---rebasetruemergesfalseinteractive",
  lab:      "Lose a merge to a pull, then put it back"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "Your pull request's branch is behind `main`. How do you update it, and why not finish with the editor's sync button?",
  answer: [
    "If the branch is yours alone, rebase it and force-push:",
    "$ git fetch",
    "$ git rebase origin/main",
    "$ git push --force-with-lease --force-if-includes",
    "If someone else has it too, run `git merge origin/main` and push at once.",
    "The sync button pulls before it pushes, and that pull can copy `main`'s",
    "commits onto your branch."
  ],
  detail: [
    "After the rebase your branch is C1, T1, F1', and the server still holds the",
    "old F1. Sync pulls that F1 back in. It skips F1', because F1 already makes",
    "the same change, and replays T1, a teammate's commit from `main`:",
    "| C1 ── T1         ← origin/main",
    "|   \\",
    "|    F1 ── T1'     ← feature (HEAD), origin/feature",
    "The push that follows needs no force, so nothing stops it, and the review",
    "shows T1 as part of your change. After a merge, sync builds the same graph",
    "when `pull.rebase` is `true`. To repair either, run `git rebase origin/main`",
    "again, which drops the copy, and force-push as above. Once your own push has",
    "gone through, sync is harmless, because the server has nothing old to bring",
    "back. Merging also suits two cases on a branch of your own: a conflict that a",
    "rebase stops on commit after commit, and a pull request that will be",
    "squashed into one commit, since the branch's history disappears anyway."
  ],
  figure: [
    "pressing sync before you have pushed the update",
    "",
    "pull.rebase   after a rebase       after a merge",
    "true          T1 copied            T1 copied",
    "merges        T1 copied            merge kept",
    "false         F1 twice, and an     merge kept",
    "              extra merge"
  ],
  proGit:   "Git-Branching-Rebasing",
  lab:      "Follow the bad hint, and watch what it builds"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "`--since` combined with `--graph --all` returns a set that looks arbitrary. What is going on?",
  answer: [
    "`--since` cuts the walk short: git follows parents from each starting point",
    "and stops on a line when it reaches an older commit. `--all` starts from",
    "every ref, and old branches stop immediately."
  ],
  detail: [
    "The results are correct but look wrong. `--graph` adds to the confusion by",
    "connecting each commit to its nearest shown ancestor, so its lines do not",
    "always match real parents. Nothing in the repository changes. To debug,",
    "start from a bare `git log --since=…` and add the display flags back one at",
    "a time."
  ],
  figure: [
    "git log --since=2.weeks                       clean, walks HEAD",
    "git log --since=2.weeks --all --graph         looks arbitrary",
    "",
    "tame it:  --simplify-by-decoration   or   --first-parent"
  ],
  proGit:   "Git-Basics-Viewing-the-Commit-History",
  bottomUp: "a-commit-by-any-other-name"
},

{
  stage:    "14 gotchas",
  question: "A branch is a ref under `refs/heads/`. What else can live under `refs/`, and what does git do with a folder it has no command for?",
  answer: [
    "Any folder name is allowed, and the folder decides which commands see a ref:",
    "`heads/` for `git branch`, `tags/` for `git tag` (stage 15), `remotes/` for",
    "`git branch -r`. A ref in any other folder still keeps its commits alive,",
    "but no everyday command shows it. To see it, ask git for every ref:",
    "$ git for-each-ref --format='%(refname)'",
    "$ git log --oneline --graph --all"
  ],
  detail: [
    "Git itself keeps refs outside those folders too: `refs/stash` points at your",
    "newest stash, and `refs/notes/commits` holds your notes, which are text",
    "attached to commits. Other programs add folders of their own. GitHub keeps",
    "every pull request as `refs/pull/<n>/head`, and some AI agents in editors",
    "keep one checkpoint commit per chat turn under refs such as",
    "`refs/agents/<session>/checkpoints/turn/<n>`. A program keeps its commits",
    "under refs because garbage collection deletes commits that nothing reaches.",
    "Neither push nor clone copies these refs by default, though `git push",
    "--mirror` does."
  ],
  figure: [
    "$ git for-each-ref --format='%(refname)'",
    "refs/agents/demo/checkpoints/turn/0   ← no everyday command shows it",
    "refs/heads/main                       ← git branch",
    "refs/heads/release",
    "refs/notes/commits                    ← git notes list",
    "refs/remotes/origin/main              ← git branch -r",
    "refs/stash                            ← git stash list",
    "refs/tags/v0.1.0                      ← git tag"
  ],
  proGit:   "Git-Internals-Git-References",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Leave commits where no branch command looks"
},

{
  stage:    "14 gotchas",
  level:    "intermediate",
  question: "`git lg` suddenly draws dozens of commits that sit on no branch, and `git branch` lists nothing new. Where do they come from?",
  answer: [
    "From refs in a folder of their own. `--all` starts at every ref under",
    "`refs/`, including ones that are not branches, and some program has started",
    "keeping commits there. Count the refs per folder, then leave the new folder",
    "out, with the exclusion written before `--all`:",
    "$ git for-each-ref --format='%(refname)' | cut -d/ -f1-2 | sort | uniq -c",
    "$ git log --oneline --graph --exclude='refs/agents/*' --all"
  ],
  detail: [
    "A common source is an AI agent in the editor that keeps one checkpoint",
    "commit per chat turn, under refs such as",
    "`refs/agents/<session>/checkpoints/turn/<n>`. The graph draws them with",
    "no label because `--decorate` names only HEAD, branches, remote branches,",
    "tags and the stash; add `--clear-decorations` to see every name. Three",
    "mistakes break the filter: an `--exclude` written after `--all` excludes",
    "nothing, `refs/agents` without the `/*` matches nothing, and zsh stops",
    "at an unquoted `*` with `no matches found`. Quote it at the prompt; an",
    "alias needs no quotes. To keep out folders that do not exist yet, name",
    "what to show instead: `--branches --remotes --tags HEAD`."
  ],
  figure: [
    "git log --exclude='refs/agents/*' --all     one folder out",
    "git log --branches --remotes --tags HEAD    only these in",
    "",
    "git log --all --exclude='refs/agents/*'     excludes nothing",
    "git log --exclude=refs/agents --all         excludes nothing"
  ],
  proGit:   "Git-Internals-Git-References"
},

{
  stage:    "14 gotchas",
  question: "Delete every ref under `refs/agents/` in one command. When are the commits they held gone?",
  answer: [
    "Have `for-each-ref` print one delete instruction per ref, and let",
    "`update-ref` apply them all together:",
    "$ git for-each-ref --format='delete %(refname)' refs/agents | git update-ref --stdin",
    "The commits stay stored until a garbage collection finds them unreachable",
    "and older than its grace period, two weeks by default."
  ],
  detail: [
    "A deleted branch's commits usually remain in the HEAD reflog for thirty",
    "days, because you made them while on the branch. A program's checkpoints did",
    "not move HEAD, and a ref in a program's own folder gets no reflog by",
    "default. So the delete leaves them unreachable at once, protected only by",
    "the grace period. `git gc --prune=now` skips it. Close the program that",
    "wrote the refs first: it may be writing objects at that moment, and anything",
    "it meant to restore from those refs goes with them."
  ],
  figure: [
    "$ git cat-file -t 5f7e4d2     ← a checkpoint whose ref is gone",
    "commit",
    "$ git gc --prune=now",
    "$ git cat-file -t 5f7e4d2",
    "fatal: Not a valid object name 5f7e4d2"
  ],
  proGit:   "Git-Internals-Maintenance-and-Data-Recovery",
  lab:      "Delete the folder, and watch the commits outlive it"
},

{
  stage:    "14 gotchas",
  question: "`git fetch` suddenly fails with “some local refs could not be updated”, and names a branch you have not used. What broke?",
  answer: [
    "A branch name was reused with a slash in it: `hotfix` was deleted on the",
    "server and `hotfix/typo` pushed in its place. Your old `origin/hotfix`",
    "blocks the new name, and one blocked ref fails the whole fetch. Delete the",
    "old ref, then fetch again:",
    "$ git update-ref -d refs/remotes/origin/hotfix",
    "$ git fetch"
  ],
  detail: [
    "Refs are stored like file paths, and a file named `hotfix` cannot sit beside",
    "a folder named `hotfix/`, so `origin/hotfix` and `origin/hotfix/typo` cannot",
    "both exist. The server dropped one and offers the other, and your clone",
    "still holds the old name. This can fail on a branch you do not use, because",
    "a fetch updates every branch's ref. `git fetch --prune` removes old names",
    "and writes the new ones in one command, and with `fetch.prune` set to `true`",
    "(stage 11) this collision does not happen. Your own branches collide the",
    "same way: a local branch called `hotfix` blocks creating `hotfix/typo` until",
    "you delete or rename it."
  ],
  figure: [
    "$ git fetch",
    "error: some local refs could not be updated; try running",
    " 'git remote prune origin' to remove any old, conflicting branches",
    " ! [new branch]  hotfix/typo -> origin/hotfix/typo  (unable to update local ref)",
    "",
    "origin/hotfix       ← you hold it; deleted on the server",
    "origin/hotfix/typo  ← the server offers it; blocked by the line above"
  ],
  proGit:   "Git-Internals-Git-References",
  lab:      "The fetch that fails over an unrelated branch"
},

{
  stage:    "15 tags & releases",
  level:    "intermediate",
  question: "Mark your newest commit as release `v0.1.0`, so that git also saves who made the release and when?",
  answer: [
    "$ git tag -a v0.1.0 -m \"First usable version\"",
    "A *tag* is a name for one commit, and it does not move. With `-a`, git makes",
    "an *annotated* tag, which also has your name, the date and a message.",
    "`git tag v0.1.0`, without `-a` and `-m`, makes a *lightweight* tag, which is",
    "only a name."
  ],
  detail: [
    "Use annotated tags for releases. For such a tag, `git show v0.1.0` prints",
    "who made the release, when, and the message, and below them the commit. Use",
    "lightweight tags for yourself, for example to find a commit again later.",
    "Some commands, such as `git describe`, ignore lightweight tags. You do not",
    "need `git describe` yet. It comes later in this stage. `git tag` alone lists",
    "all tags."
  ],
  figure: [
    "git tag -a v0.1.0 -m \"text\"   annotated: name, date, message",
    "git tag v0.1.0                lightweight: only a name",
    "",
    "git tag -n                    list the tags with their messages",
    "git show v0.1.0               print the tag and its commit"
  ],
  proGit:   "Git-Basics-Tagging",
  bottomUp: "a-commit-by-any-other-name",
  lab:      "Tag a release, and send the tag to the server"
},

{
  stage:    "15 tags & releases",
  level:    "intermediate",
  question: "A tag and a branch are both names for a commit. What is the difference?",
  answer: [
    "Each time that you commit on a branch, the branch moves to the new commit. A",
    "tag stays on the commit where you created it. So the tag of a release always",
    "means the same commit."
  ],
  detail: [
    "In this example, you tag C2, and then you commit C3 on `main`:",
    "| before:  C1 ── C2         ← main (HEAD), v0.1.0",
    "| after:   C1 ── C2 ── C3   ← main (HEAD)",
    "|                ↑",
    "|                v0.1.0",
    "For git, both are *references*, names that point to a commit. The full name",
    "of a branch starts with `refs/heads/`, and the full name of a tag starts",
    "with `refs/tags/`. An annotated tag points to a *tag object*, which has the",
    "message and points to the commit. You can move a tag with `git tag -f`, but",
    "nobody expects the tag of a release to move."
  ],
  figure: [
    "$ git show-ref",
    "5e6f7a8… refs/heads/main     ← changes with every commit",
    "9d3c740… refs/tags/v0.1.0    ← does not change"
  ],
  proGit:   "Git-Internals-Git-References",
  bottomUp: "a-commit-by-any-other-name"
},

{
  stage:    "15 tags & releases",
  level:    "intermediate",
  question: "You tagged a release and pushed, yet `git ls-remote` shows no tag on the server. What happened?",
  answer: [
    "`git push` sends branches, but no tags. You have to push a tag by its name:",
    "$ git push origin v0.1.0"
  ],
  detail: [
    "`git push --tags` sends all your tags, also the tags that you made only for",
    "yourself. If you set `push.followTags` to `true`, a normal push also sends",
    "the annotated tags on the commits of your branch. It does not send",
    "lightweight tags. To delete a tag on the server, use the same command as for",
    "a branch: `git push origin --delete v0.1.0`."
  ],
  figure: [
    "git push                    the branch, no tags",
    "git push origin v0.1.0      this tag",
    "git push --tags             all tags, no branch",
    "",
    "send annotated tags with every push:",
    "git config --global push.followTags true",
    "",
    "git ls-remote origin        prints refs/tags/v0.1.0 when the",
    "                            tag is on the server"
  ],
  proGit:   "Git-Basics-Tagging",
  manual:   "git-push#Documentation/git-push.txt---follow-tags",
  lab:      "Tag a release, and send the tag to the server"
},

{
  stage:    "15 tags & releases",
  level:    "intermediate",
  question: "Which command makes a version name for your current commit from the last release tag?",
  answer: [
    "$ git describe",
    "On the commit with the tag, git prints only the name of the tag. After more",
    "commits, it prints for example `v0.1.0-3-g4680cd7`: the last tag, the number",
    "of commits after it, and the short hash of your commit."
  ],
  detail: [
    "The `g` before the hash stands for git. `git describe` uses only annotated",
    "tags. With `--tags`, it uses lightweight tags too. You can save this name in",
    "your program when you build it. Then the program can print the name, and you",
    "always know which commit the program was built from."
  ],
  figure: [
    "on the tag        v0.1.0",
    "",
    "3 commits later   v0.1.0-3-g4680cd7",
    "                  │      │  │",
    "                  │      │  └─ the short hash of your commit",
    "                  │      └─ the number of commits after the tag",
    "                  └─ the last tag"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  bottomUp: "a-commit-by-any-other-name",
  manual:   "git-describe#_description",
  lab:      "Tag a release, and send the tag to the server"
},

{
  stage:    "15 tags & releases",
  level:    "intermediate",
  question: "You want to look at the code of release `v0.1.0`. Which command do you use, and where does `HEAD` point after it?",
  answer: [
    "$ git switch --detach v0.1.0",
    "Your files are now the same as in the release. HEAD points to a commit and",
    "not to a branch, which is called a *detached HEAD*. You can read, build and",
    "test the code. Create a branch before you commit anything, because a new",
    "commit would be on no branch."
  ],
  detail: [
    "To correct a bug in this release, create a branch at the tag: `git switch -c",
    "hotfix/0.1.1 v0.1.0`. In older instructions, you will find `git checkout",
    "v0.1.0`. This command does the same as `git switch --detach v0.1.0`, and",
    "prints a long explanation of the detached HEAD."
  ],
  figure: [
    "git switch --detach v0.1.0          read, build and test",
    "git switch -                        go back to your branch",
    "git switch -c hotfix/0.1.1 v0.1.0   start a branch at the tag"
  ],
  proGit:   "Git-Basics-Tagging"
},

{
  stage:    "15 tags & releases",
  level:    "intermediate",
  question: "The tag of a release is on the wrong commit. How do you move it, and when is it too late?",
  answer: [
    "You can move the tag as long as nobody has fetched it:",
    "$ git tag -fa v0.1.0 <right-commit>",
    "$ git push -f origin v0.1.0",
    "When someone has already fetched the tag, it is too late. A clone that has",
    "the old tag does not get the new tag. Then the name `v0.1.0` means one",
    "commit in that clone, and another commit on the server."
  ],
  detail: [
    "`-f` forces git to replace a tag that exists. A normal `git fetch` does not",
    "change a tag that a clone already has, and it does not warn anyone. So a",
    "moved tag is worse than a branch that was rewritten and pushed with force.",
    "For such a branch, the next fetch at least shows `forced update`. If someone",
    "may already have the tag, do not move it. Tag the right commit with the next",
    "number, `v0.1.1`."
  ],
  figure: [
    "nobody has the tag     git tag -fa v0.1.0 <right-commit>",
    "                       git push -f origin v0.1.0",
    "",
    "someone may have it    git tag -a v0.1.1 <right-commit>",
    "                       git push origin v0.1.1",
    "",
    "delete a tag           git tag -d v0.1.0",
    "                       git push origin --delete v0.1.0"
  ],
  proGit:   "Git-Basics-Tagging",
  manual:   "git-tag#_on_re_tagging"
},

{
  stage:    "16 release branches",
  level:    "intermediate",
  question: "On `main`, a fix comes after two commits that are not ready for the release. Why can't a merge of `main` into `release` bring only the fix?",
  answer: [
    "A merge brings a commit together with all commits before it. The parent of",
    "the fix is one of the two unfinished commits, so all three get into",
    "`release`. To bring only the fix, copy it onto `release`:",
    "$ git switch release",
    "$ git cherry-pick <fix>",
    "| C1 ── C2 ── D1 ── D2 ── F   ← main",
    "|         \\",
    "|          R1 ── F'           ← release (HEAD)",
    "F' has the change of F, but `release` does not get D1 and D2."
  ],
  detail: [
    "Stage 09 showed a release branch for one version, `release/1.2`, which gets",
    "only fixes. This stage is about a second kind: a branch that the team never",
    "deletes, `release`, with the version that users get. When `main` is ready,",
    "the team merges it into `release`. In this deck, such a merge is called a",
    "*promotion*. A pull request ends in a merge, so a pull request from `main`",
    "brings the commits before the fix too. If your team works with pull",
    "requests, copy the fix onto a new branch that starts at `release`, and open",
    "the pull request from that branch. The copy is a new commit with a new hash."
  ],
  figure: [
    "git merge main           brings D1, D2 and F",
    "",
    "git cherry-pick <fix>    brings only the change of F,",
    "                         in a new commit"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  bottomUp: "the-beauty-of-commits",
  lab:      "Copy one fix to the release, alone"
},

{
  stage:    "16 release branches",
  level:    "intermediate",
  question: "Copy a fix onto `release` so that the copy says where it came from?",
  answer: [
    "$ git cherry-pick -x <fix>",
    "With `-x`, git adds a line at the end of the copy's message. The line has",
    "the full hash of the original commit:",
    "| (cherry picked from commit 9550b19eba7071db57499681339db7eb6fcef120)"
  ],
  detail: [
    "Without this line, nothing in git connects the copy with the original. They",
    "are two separate commits on two branches:",
    "| C1 ── C2 ── D1 ── F      ← main",
    "|         \\",
    "|          R1 ── F'        ← release (HEAD)",
    "With the line, you can find the copy of a commit: `git log --all",
    "--grep=9550b19` searches all messages for the hash. Use `-x` when other",
    "people can see both branches. If the original is only on a branch of your",
    "own, nobody else can look up its hash, so leave `-x` out. Git's manual says",
    "that git adds the line only when the pick has no conflict. But git also adds",
    "it when you resolve a conflict and run `git cherry-pick --continue`."
  ],
  figure: [
    "$ git cherry-pick -x 9550b19",
    "$ git log -1 --format=%B",
    "Guard success_rate against an empty run",
    "",
    "(cherry picked from commit 9550b19eba7071db57499681339db7eb6fcef120)"
  ],
  proGit:   "Distributed-Git-Maintaining-a-Project",
  manual:   "git-cherry-pick#Documentation/git-cherry-pick.txt--x",
  lab:      "Copy one fix to the release, alone"
},

{
  stage:    "16 release branches",
  level:    "intermediate",
  question: "The next promotion brings a fix into `release`, which already has a copy of this fix. Does the merge stop with a conflict?",
  answer: [
    "No, if nobody has changed the lines of the fix again. A merge compares both",
    "branches with their merge base, the newest commit that both have. Since that",
    "commit, both branches have made the same change, and git takes it once.",
    "Before the merge, `git cherry` shows which commits of `main` already have a",
    "copy on `release`:",
    "$ git cherry -v release main"
  ],
  detail: [
    "`git log release..main` still lists the original, because a range compares",
    "commits, and the copy is a different commit. `git cherry` compares the",
    "changes, so it marks the original with a minus. In this drawing, M is the",
    "promotion:",
    "| C1 ── C2 ── D1 ── F ── D2 ─┐   ← main",
    "|         \\                  │",
    "|          R1 ── F' ──────── M   ← release (HEAD)",
    "If one of the two branches changes a line of the fix again before the",
    "promotion, or a line next to it, the two branches do not have the same",
    "change any more. Then the merge can stop with a conflict. And if you had to",
    "resolve a conflict when you made the copy, the change of the copy is",
    "different from the change of the original. Then `git cherry` marks the",
    "original with a plus."
  ],
  figure: [
    "$ git cherry -v release main",
    "+ a8fd19a… Add a CSV export",
    "+ de3cc06… Announce the CSV export",
    "- 9550b19… Guard success_rate against an empty run",
    "",
    "+   release does not have this change",
    "-   release already has this change, as a copy"
  ],
  proGit:   "Git-Branching-Basic-Branching-and-Merging",
  manual:   "git-cherry#_description",
  lab:      "Promote again, and watch the copy meet its original"
},

{
  stage:    "16 release branches",
  question: "You copied a fix to `release`, and then the fix was reverted on `main`. After the next promotion, which branch still has the fix?",
  answer: [
    "`release` still has it, and git does not warn you. Since the merge base,",
    "`main` has made the fix and undone it again, so for the merge, `main` has",
    "no change to the lines of the fix. Only `release` has a change, the copy,",
    "and the merge keeps it. So revert the copy too:",
    "$ git switch release",
    "$ git revert <copy>"
  ],
  detail: [
    "In this drawing, F⁻¹ is the revert on `main`, and M is the promotion:",
    "| C1 ── C2 ── F ── F⁻¹ ──┐   ← main",
    "|         \\              │",
    "|          F' ────────── M   ← release (HEAD)",
    "To find the copy, list the commits that `release` has and `main` does not,",
    "without the merge commits: `git log --no-merges main..release`. You have",
    "this problem only when the fix and its revert are both new in the same",
    "promotion. If an earlier promotion has already brought F to `release`, the",
    "next promotion brings the revert too, like any other change."
  ],
  figure: [
    "since the merge base C2:",
    "  main      the fix and its revert   →  no change",
    "  release   the copy                 →  the fix",
    "",
    "the merge keeps the change of release, so the fix stays"
  ],
  proGit:   "Git-Tools-Advanced-Merging",
  lab:      "Watch a revert stay behind"
},

{
  stage:    "16 release branches",
  question: "Bring one fix to both `main` and `release` as the same commit, without a copy?",
  answer: [
    "Create a branch for the fix at the newest commit that both branches have,",
    "their merge base. Commit the fix on this branch, and then merge the branch",
    "into both. The first command is:",
    "$ git switch -c fix/precision $(git merge-base main release)",
    "`$( )` runs the inner command first and puts its output, here a hash, into",
    "the outer command."
  ],
  detail: [
    "Both branches already have everything up to the merge base, so neither merge",
    "brings unfinished work. After the two merges, the fix itself is the newest",
    "commit that both branches have. So the next promotion does not bring it",
    "again, and if you revert it on `main`, a promotion brings the revert to",
    "`release`. But you have to choose this way before you write the fix, because",
    "you write the fix for the code at the merge base. That code is older than",
    "the code on `main`. Do not use `git merge --squash` for these merges. With",
    "it, you make a new commit from the changes of the branch, so you would have",
    "a copy again."
  ],
  figure: [
    "         D1 ── D2 ──── M1     ← main",
    "        /             /",
    "C1 ── C2 ─────────── F        ← fix/precision",
    "        \\             \\",
    "         R1 ────────── M2     ← release",
    "",
    "C2       the merge base before the fix",
    "M1, M2   the two merges: both bring the same commit F"
  ],
  proGit:   "Git-Branching-Branching-Workflows",
  manual:   "git-merge-base#_description",
  lab:      "Fix once, and merge the fix into both"
},

{
  stage:    "16 release branches",
  question: "The branch with a fix was squashed into `main` and merged into `release`. Why does `git log release..main` still list the fix?",
  answer: [
    "Because `main` has only a copy of it. `git merge --squash` stages the",
    "changes of the branch, and you make a new commit from them. So the fix on",
    "`main` and the fix on `release` are two different commits, as after a",
    "cherry-pick."
  ],
  detail: [
    "The commit that you make after a squash has one parent and no connection to",
    "the fix branch. So for git, the fix branch was never merged into `main`, and",
    "the merge base stays where it was. Hosting sites offer *squash* and *rebase*",
    "as ways to merge a pull request, and both put new commits on the branch that",
    "receives the pull request. So if one fix has to reach two branches as the",
    "same commit, choose a merge commit for both pull requests."
  ],
  figure: [
    "git merge --no-ff <branch>    main gets the fix commit itself,",
    "                              and a merge commit",
    "git merge --squash <branch>   main gets a new commit with the",
    "                              same change: a copy",
    "",
    "git log release..main         lists the copy, although release",
    "                              has the fix"
  ],
  proGit:   "Distributed-Git-Contributing-to-a-Project",
  manual:   "git-merge#Documentation/git-merge.txt---squash"
},

{
  stage:    "16 release branches",
  question: "The fix went into `release` first. Bring it to `main` without making a copy?",
  answer: [
    "Merge `release` into `main`. Then `main` gets the fix commit itself, and",
    "also every other commit that `release` has and `main` does not:",
    "$ git switch main",
    "$ git merge release"
  ],
  detail: [
    "Before you merge, list what comes with the fix: `git log --oneline",
    "main..release`. The list has the merge commits of the earlier promotions,",
    "and they become part of the history of `main`. The list can also have",
    "commits that are only for the release, for example a commit with a new",
    "version number. If you do not want such a change on `main`, revert it there",
    "after the merge. Some teams always work in this direction, and so do the",
    "developers of git itself: they put a fix into the oldest branch that needs",
    "it, and then merge that branch into the newer ones."
  ],
  figure: [
    "the fix is already on main       copy it to release",
    "the fix is already on release    merge release into main",
    "you have not written the fix     start it at the merge base,",
    "                                 and merge it into both"
  ],
  proGit:   "Git-Branching-Branching-Workflows",
  manual:   "gitworkflows#_merging_upwards"
}

];
