/* =============================================================================
   lab.js: the exercises.

   This file is a list of steps that the reader does in a terminal. Everything
   happens on the reader's own computer. Three acts are optional: VI rewrites the
   first commit of the repository, IX shows how git saves the names of branches,
   and X adds a server, which is a bare repository in a directory next to the
   first repository.

   ---------------------------------------------------------------------------
   THE PARTS OF A STEP
   ---------------------------------------------------------------------------
   {
     title: "Delete the merged branch",
     level: "basics",                       optional, see LEVELS below
     task: [                                what the reader has to do
       "Delete the branch `feature/queue`. Use the flag of `git branch` that",
       "refuses to delete a branch that is not merged. Then check that its",
       "commits are still in `main`."
     ],
     solution: [                            blurred until the reader opens it
       "git branch -d feature/queue",
       "git log --oneline       # the commits of the branch are still there"
     ]
   },

   A task says what the result must be. It does not show the complete command,
   because the reader has to find it. But it gives everything else that the
   reader needs: the names of branches and files, the text for a file, and the
   branch that the reader must be on. If the step needs a command or a flag that
   no earlier step at the same or a lower level has used, the task names it or
   says where git lists it, for example `git switch -h`.

   In "task", you can use the same five marks as in cards.js: `code`, *italic*,
   **bold**, "$" lines and "|" lines. If the reader has to type a certain text
   into a file, put this text into the task as "|" lines. Nobody should need the
   solution to find out what to type. The page shows the "solution" lines as you
   type them.

   People do the steps in order. If no earlier step at the same or a lower level
   has explained a term, explain it in a few words, in the task or in a comment
   of the solution. If a step needs something from a later act, it says in one
   sentence what the reader needs to know now.

   ---------------------------------------------------------------------------
   ACTS
   ---------------------------------------------------------------------------
   The heading of an act is an entry with "act" and without a task:

     { act: "IV — divergence and a real conflict" },
     { act: "X — optional: working with a remote", optional: true },

   The page numbers the steps itself. If you insert a step, the numbers of all
   later steps change.

   The page saves each tick with the *title* of the step. So you can move a step,
   but if you change its title, every reader loses the tick for this step.

   ---------------------------------------------------------------------------
   LEVELS
   ---------------------------------------------------------------------------
   A step can have `level: "basics"` or `level: "intermediate"`. The levels work
   as in the deck, and a step without a level is only in the full lab.

   The lab has one more rule. The reader does the steps of a level in order and
   in one repository. So the steps of each level must also work without the steps
   that this level hides. A step may use only files, branches and commits that an
   earlier step at the same or a lower level has made, and no step may delete
   what a later step needs.

   This is why some basics steps exist only to prepare a later step. "Add the
   first real source file" writes the two lines that get a conflict in act IV.
   They are far enough apart that git reports two conflicts. "Mix the two sides,
   then abandon the merge" ends with `git merge --abort`. The next basics step
   starts a new merge, and git refuses a new merge while the old one is not
   finished.

   So before you move a step to a lower level, check what its solution creates,
   and not only what it teaches. The page hides an act that has no steps at the
   level of the reader. The other acts keep their numbers: at basics, the reader
   sees the acts I, II, III, IV, V and X.
   ============================================================================= */

const LAB = [

{ act: "I — a repository from nothing" },

{
  title: "Create the repository",
  level: "basics",
  task: [
    "Make a directory called `taskrunner` and move into it. Then create a",
    "*repository* there, the place where git keeps a project's history. Its first",
    "*branch* (a named series of saved versions) must have the name `main`. The",
    "command is `git init`, and a *flag* sets this name, so find the flag before",
    "you run the command. A flag is a word such as `-a` that you add to a command",
    "to change what it does. `git init -h` lists the flags of `git init`, and",
    "`-h` does the same for every other git command. When a later task says that",
    "there is a flag, look for it in this way. At the end, check with `git",
    "status` that the repository exists."
  ],
  solution: [
    "mkdir taskrunner && cd taskrunner",
    "git init -b main",
    "",
    "ls -a          # -a shows hidden files too: a .git directory should now be there",
    "git status     # \"On branch main / No commits yet\". A commit is a saved version",
    "",
    "# .git holds the repository. All the other files in taskrunner, the ones you",
    "# edit, are the working tree"
  ]
},

{
  title: "Set an identity for this repository only",
  level: "basics",
  task: [
    "A *commit* is a saved version of your project, and every commit records a",
    "name and an email. Set both with `git config`: write the name of the",
    "setting, and then the value in quotes. The two settings are called",
    "`user.name` and `user.email`. Without a flag, `git config` changes only the",
    "repository that you are in, and that is what you want here. Then prove that",
    "both settings are in this repository's own config file. `git config --list`",
    "prints all your settings, and the flag `--show-origin` also prints the file",
    "that each of them comes from."
  ],
  solution: [
    "git config user.name \"Your Name\"",
    "git config user.email \"you@example.com\"",
    "",
    "git config --list --show-origin | grep user.",
    "# --list prints your settings and --show-origin says which file each came from.",
    "# | passes the output to grep, which keeps only the lines containing \"user.\"",
    "# The last two lines come from file:.git/config, this repository's own file. If",
    "# two lines above them come from .gitconfig in your home directory, those are the",
    "# settings for all your repositories"
  ]
},

{
  title: "Your first commit",
  level: "basics",
  task: [
    "Create a `README.md` that contains the single line `# taskrunner`. Look at",
    "the status. Then *stage* the file with `git add`: this puts the file into",
    "the *index*, which holds what the next commit will contain. Look at the",
    "status again to see what changed. Then commit the file with `git commit`.",
    "With the flag `-m` and a text in quotes, you give the commit its message,",
    "which says what you changed. Without `-m`, git opens an editor for the",
    "message."
  ],
  solution: [
    "echo \"# taskrunner\" > README.md    # > writes the text into the file",
    "",
    "git status -sb          # ?? README.md   (untracked: git has not recorded it yet)",
    "git add README.md",
    "git status -sb          # A  README.md   (staged)",
    "",
    "git commit -m \"Add README\"",
    "",
    "# -sb is the short form of status. The first column shows what is staged and the",
    "# second what is changed but not staged: M modified, A added, D deleted.",
    "# -m gives the commit its message, a note saying what changed"
  ]
},

{
  title: "Add the first real source file",
  level: "basics",
  task: [
    "Create `src/runner.py` with the content below, stage it and commit it. Keep",
    "this file, because most later steps edit it. You can use a file of your own",
    "instead, if it has a constant near the top, and a line that raises an error",
    "at least ten lines below the constant. The later steps name lines of this",
    "file, so you will then have to pick matching lines in yours.",
    "| QUEUE_DEPTH = 8",
    "|",
    "|",
    "| class TaskRunner:",
    "|     \"\"\"Runs queued tasks one at a time.\"\"\"",
    "|",
    "|     def __init__(self, depth=QUEUE_DEPTH):",
    "|         self.depth = depth",
    "|         self.pending = []",
    "|",
    "|     def submit(self, task):",
    "|         if len(self.pending) >= self.depth:",
    "|             raise RuntimeError(\"queue full\")",
    "|         self.pending.append(task)",
    "|",
    "|     def run_all(self):",
    "|         results = []",
    "|         while self.pending:",
    "|             results.append(self.pending.pop(0)())",
    "|         return results"
  ],
  solution: [
    "mkdir src",
    "cat > src/runner.py <<'EOF'",
    "QUEUE_DEPTH = 8",
    "",
    "",
    "class TaskRunner:",
    "    \"\"\"Runs queued tasks one at a time.\"\"\"",
    "",
    "    def __init__(self, depth=QUEUE_DEPTH):",
    "        self.depth = depth",
    "        self.pending = []",
    "",
    "    def submit(self, task):",
    "        if len(self.pending) >= self.depth:",
    "            raise RuntimeError(\"queue full\")",
    "        self.pending.append(task)",
    "",
    "    def run_all(self):",
    "        results = []",
    "        while self.pending:",
    "            results.append(self.pending.pop(0)())",
    "        return results",
    "EOF",
    "",
    "git add src/runner.py",
    "git commit -m \"Add TaskRunner skeleton\"",
    "",
    "# cat with <<'EOF' writes every line up to EOF into the file, so you do not need",
    "# an editor. Later steps change QUEUE_DEPTH and the \"queue full\" error, and they",
    "# need those two lines to be far apart"
  ]
},

{
  title: "Keep junk out of the repository",
  level: "basics",
  task: [
    "Create two directories, `build/` and `__pycache__/`, each with any file",
    "inside. Then make git ignore both, with an ignore file: a file called",
    "`.gitignore` in the top directory of the repository, with one name on each",
    "line. After that, `git status` should list only the ignore file. Commit it."
  ],
  solution: [
    "mkdir build __pycache__",
    "touch build/output.log __pycache__/runner.pyc    # touch creates empty files",
    "",
    "git status -sb          # both directories show as untracked",
    "",
    "printf 'build/\\n__pycache__/\\n' > .gitignore   # printf writes text; \\n ends a line",
    "",
    "git status -sb          # now only ?? .gitignore",
    "git add .gitignore",
    "git commit -m \"Ignore build output and bytecode\""
  ]
},

{
  title: "Read the history two ways",
  level: "basics",
  task: [
    "Print the history with `git log`, as one line per commit. The flag for this",
    "is `--oneline`. Then print everything about the newest commit with `git",
    "show`: its message, its author and its *diff*, which is the list of lines it",
    "changed."
  ],
  solution: [
    "git log --oneline",
    "# three commits: README, TaskRunner skeleton, .gitignore",
    "# each line starts with the commit's short hash, its ID. If the output is longer",
    "# than your window, git shows it page by page: press the space bar for the next",
    "# page, and q to quit",
    "",
    "git show HEAD",
    "# or: git show          (without a name, git shows HEAD. HEAD names the branch",
    "#                       you are on, so it also means that branch's newest commit)"
  ]
},

{
  title: "Ask git about a flag you do not know",
  level: "intermediate",
  task: [
    "Print the same history again, this time with the number of lines each commit",
    "changed. There is a flag for that, and your task is to find it. First ask",
    "git for the short list of flags, with `git log -h`. The flag you need is not",
    "in that list. Then open the full manual page with `git help log`, find the",
    "flag, and run the log again with it. On macOS and Linux the page opens in",
    "the terminal, where `/` searches and `q` quits. On Windows it opens in your",
    "browser. Then find the page that explains the ways to name a commit, such as",
    "`HEAD~2` for the commit two before the newest one. `git help -h` shows",
    "several flags that print lists of git's manual pages. The page that you need",
    "is in one of these lists, but not in the list that you will probably try",
    "first."
  ],
  solution: [
    "git log -h",
    "# a short summary without --stat. -h lists only the flags that belong to log",
    "# itself, and leaves out the ones log shares with git diff",
    "",
    "git help log            # the full page. --stat is explained here",
    "",
    "git log --stat",
    "# the same three commits, each with its files and a +/- count",
    "",
    "git help -h             # the ways to list pages: -a, -g, --user-interfaces",
    "git help -g             # guides about ideas. The page you need is not here",
    "git help --user-interfaces   # pages about using git: revisions is here",
    "git help revisions      # where HEAD~2 and the other forms are defined"
  ]
},

{ act: "II — the index, precisely" },

{
  title: "Two edits, one file",
  level: "intermediate",
  task: [
    "Open `src/runner.py` and make two *unrelated* changes. Add a line",
    "`self.retries = 3` just below `self.pending = []`, and add this method at",
    "the end of the class, exactly as written:",
    "|     def stop(self):",
    "|         self.pending.clear",
    "If you use a file of your own, keep at least seven unchanged lines between",
    "the two edits. Do not stage anything yet. Just check that `git status` shows",
    "one modified file."
  ],
  solution: [
    "# edit src/runner.py so that __init__ ends with:",
    "#         self.pending = []",
    "#         self.retries = 3",
    "#",
    "# and the class ends with:",
    "#",
    "#     def stop(self):",
    "#         self.pending.clear",
    "",
    "git status -sb          # \" M src/runner.py\": one file, two changes",
    "",
    "# git shows a change as a hunk: a block of changed lines with three unchanged",
    "# lines (the context) on each side. When two edits are too close together, they",
    "# become one hunk, and the next step needs two.",
    "#",
    "# The next step also stages a change: it copies the change into the index (the",
    "# staging area), which holds what the next commit will contain"
  ]
},

{
  title: "Stage only the first change",
  level: "intermediate",
  task: [
    "Stage the `retries` line and leave the `stop()` method unstaged. Do not edit",
    "the file and do not use a second file. `git add -h` lists a flag that shows",
    "you the changes one at a time, and asks whether to stage each of them. The",
    "help text calls such a change a *hunk*. Answer `y` for yes or `n` for no.",
    "Type `?` to see what the other keys do."
  ],
  solution: [
    "git add -p src/runner.py",
    "",
    "# -p (for patch, the text form of a change) shows you the changes one at a time",
    "# and asks whether to stage each one.",
    "# git shows the retries hunk first  → answer  y",
    "# then the stop() hunk             → answer  n",
    "#",
    "# if git shows both changes as ONE hunk, press s to split it,",
    "# or press q and start again with less context:",
    "#   git -c diff.context=1 add -p src/runner.py"
  ]
},

{
  title: "Prove the two diffs are different",
  level: "intermediate",
  task: [
    "`git diff` without a flag shows the changes that you have not staged, so the",
    "next commit will not contain them. With a flag, it shows the staged changes,",
    "which the next commit will contain. Find this flag in `git help diff`, and",
    "run `git diff` with and without this flag. The two outputs should show",
    "different changes. Then commit only the staged change."
  ],
  solution: [
    "git diff --staged      # the retries line",
    "git diff               # the stop() method",
    "",
    "git commit -m \"Add retry counter to TaskRunner\""
  ]
},

{
  title: "Commit the remainder, then fix its message",
  level: "intermediate",
  task: [
    "Stage and commit the `stop()` method with any message you like. Then change",
    "that message to `Add stop() method`, without making a second commit: `git",
    "commit -h` lists the flag that amends (corrects) the last commit. Write down",
    "the commit hash before and after."
  ],
  solution: [
    "git add src/runner.py",
    "git commit -m \"add stop\"",
    "",
    "git log --oneline -1        # -1: the newest commit only. Write down the hash",
    "",
    "git commit --amend -m \"Add stop() method\"",
    "",
    "git log --oneline -1        # the corrected message, and a DIFFERENT hash",
    "# amend makes a new commit, which replaces the old one on the branch"
  ]
},

{
  title: "Repair the last commit, keep the rest",
  level: "intermediate",
  task: [
    "Look again at the `stop()` you committed: `self.pending.clear` has no",
    "parentheses, so Python never calls `clear`. That mistake was there on",
    "purpose, in the step *Two edits, one file*. If you corrected it while",
    "typing, take the parentheses out again and amend the last commit, because",
    "this step needs that commit to contain the mistake. Now correct the line in",
    "your editor, and in the same file add an unrelated method below `submit()`:",
    "|     def start(self):",
    "|         self.started = True",
    "Put the correction into the last commit, so that the mistake is gone from",
    "the history. Keep the message of that commit: use the flag `--no-edit`",
    "together with `--amend`. Do not put `start()` into the same commit, and do",
    "not lose it. Then commit `start()` separately, and prove that each change is",
    "in the right commit."
  ],
  solution: [
    "# edit src/runner.py: parentheses onto self.pending.clear(), and the",
    "# start() method inserted below submit()",
    "",
    "git add -p src/runner.py",
    "# the start() hunk is higher in the file, so it comes first  → answer n",
    "# the parenthesis fix comes second                           → answer y",
    "",
    "git commit --amend --no-edit",
    "# amend makes the last commit again, with your staged changes added. Unstaged",
    "# edits stay out of it, and they do not stop an amend",
    "",
    "git show HEAD | grep clear      # shows: +        self.pending.clear()",
    "git status -sb                  #  M src/runner.py: start() is still there, unstaged",
    "",
    "git add src/runner.py",
    "git commit -m \"Add start() method\"",
    "git show --stat HEAD            # start(), as its own commit",
    "",
    "# If git shows both changes as one hunk, press s to split it. If there is no",
    "# unchanged line between them, press e: git opens the hunk in your editor, and",
    "# you can edit it by hand.",
    "#",
    "# You can amend without risk here, because nobody else has a copy of this",
    "# repository. When somebody has one, there is more to check. You do not need",
    "# that yet. It comes in act X"
  ]
},

{
  title: "Stage a directory, then take one file back out",
  level: "basics",
  task: [
    "Write a second file, `src/timer.py`, with the content below, and add the",
    "line `MAX_WAIT = 60` at the end of `src/runner.py`. Stage both with one `git",
    "add` that names neither file. `git add` also accepts the name of a",
    "directory. Then you decide that the change to `src/runner.py` should wait",
    "for a later commit. Take that change out of the index again (the staging",
    "area, which holds what the next commit will contain), but keep the edit in",
    "the file. `git status` names the command for this. Commit, so that the",
    "commit contains only the new file.",
    "| class Timer:",
    "|     \"\"\"Wall-clock timing for one run of the queue.\"\"\"",
    "|",
    "|     def __init__(self):",
    "|         self.started = None"
  ],
  solution: [
    "cat > src/timer.py <<'EOF'",
    "class Timer:",
    "    \"\"\"Wall-clock timing for one run of the queue.\"\"\"",
    "",
    "    def __init__(self):",
    "        self.started = None",
    "EOF",
    "",
    "echo \"MAX_WAIT = 60\" >> src/runner.py    # >> adds to the end of a file",
    "",
    "git add src/            # a directory means everything under it, new files too",
    "git status -sb",
    "# M  src/runner.py",
    "# A  src/timer.py",
    "",
    "git restore --staged src/runner.py",
    "git status -sb",
    "#  M src/runner.py     ← out of the index, edit still in the file",
    "# A  src/timer.py      ← still staged",
    "",
    "git diff                # what you changed and have not staged: the MAX_WAIT line",
    "git commit -m \"Add Timer skeleton\""
  ]
},

{
  title: "Stage the tracked changes only",
  level: "basics",
  task: [
    "You decide that the project does not need the timer, so delete",
    "`src/timer.py`. Then create `src/scratch.py`, a temporary file. It is",
    "*untracked*: git keeps no history of it. The `MAX_WAIT` edit is still",
    "unstaged, so you now have three kinds of change at once: an edit, a deletion",
    "and a new file. Stage the edit and the deletion with one command that cannot",
    "stage the new file: `git add -h` lists the flag for *tracked* files, the",
    "files whose history git keeps. Then commit. At the end, delete the temporary",
    "file yourself."
  ],
  solution: [
    "rm src/timer.py",
    "echo \"print('debug')\" > src/scratch.py",
    "",
    "git status -sb",
    "#  M src/runner.py",
    "#  D src/timer.py",
    "# ?? src/scratch.py",
    "",
    "git add -u              # tracked files only: the edit and the deletion",
    "git status -sb",
    "# M  src/runner.py",
    "# D  src/timer.py      ← the deletion is staged too",
    "# ?? src/scratch.py    ← untracked, so -u skips it",
    "",
    "git commit -m \"Add MAX_WAIT and drop the Timer skeleton\"",
    "",
    "rm src/scratch.py",
    "# For a tracked file such as src/timer.py, git rm deletes the file and stages the",
    "# deletion in one step.",
    "# git add -A would have staged the scratch file too. Here git add . would do the",
    "# same, because it stages everything in this directory and below it"
  ]
},

{
  title: "Rename a file and stage the rename",
  level: "intermediate",
  task: [
    "Add `src/util.py` with the function below and commit it. Then you decide",
    "that the name should be `src/utils.py`. Rename the file with `git mv`, which",
    "also stages the rename, and commit. Then show that the file's history still",
    "includes the commit from before the rename. `git log -- <file>` prints the",
    "history of one file, and `git help log` explains a flag that also shows the",
    "commits from before a rename.",
    "| def clamp(value, lowest, highest):",
    "|     return max(lowest, min(value, highest))"
  ],
  solution: [
    "cat > src/util.py <<'EOF'",
    "def clamp(value, lowest, highest):",
    "    return max(lowest, min(value, highest))",
    "EOF",
    "git add src/util.py && git commit -m \"Add a clamp helper\"",
    "",
    "git mv src/util.py src/utils.py",
    "git status -sb",
    "# R  src/util.py -> src/utils.py     ← one line, already staged",
    "",
    "git commit -m \"Rename util to utils\"",
    "",
    "git log --follow --oneline -- src/utils.py      # -- means: a path comes next",
    "# both commits: --follow also shows the commits from before a rename",
    "#",
    "# mv src/util.py src/utils.py && git add -A does exactly the same thing.",
    "# Git keeps no record of a rename. It finds one by comparing the files when it",
    "# shows a diff"
  ]
},

{
  title: "Untrack a file without deleting it",
  level: "intermediate",
  task: [
    "Create a file `debug.log` and commit it. Pretend that this was a mistake.",
    "Now make git stop tracking it, but keep it on disk. Without a flag, `git rm`",
    "would delete the file, so you need a flag that keeps the file: `git rm -h`",
    "lists it. Then add an ignore rule for all log files: in `.gitignore`,",
    "`*.log` means every name that ends with `.log`. Commit both changes",
    "together."
  ],
  solution: [
    "echo \"started at 09:12\" > debug.log",
    "git add debug.log && git commit -m \"Add debug log\"    # the mistake",
    "",
    "git rm --cached debug.log    # --cached: stop tracking it, keep the file",
    "git status -sb",
    "# D  debug.log      ← the next commit will no longer contain it",
    "# ?? debug.log      ← the file itself, still on disk and now untracked",
    "",
    "printf '*.log\\n' >> .gitignore",
    "git status -sb",
    "#  M .gitignore",
    "# D  debug.log      ← the ?? line is gone: the new rule matches the file",
    "",
    "git commit -am \"Stop tracking debug.log and ignore log files\"",
    "# -a stages every tracked file that changed",
    "",
    "ls debug.log        # still there",
    "# git rm debug.log, without --cached, would have deleted it as well"
  ]
},

{
  title: "Stage whole files from a menu",
  level: "intermediate",
  task: [
    "Add the line `RETRY_DELAY = 2` at the end of `src/runner.py`. At the end of",
    "`src/utils.py`, add two empty lines and this function:",
    "| def noop():",
    "|     return None",
    "Also create a new file, `src/tmp.py`. Now open git's menu with `git add -i`,",
    "and stage the two tracked files there by their numbers, without typing their",
    "paths. The menu's update command does not list one of the three files. Which",
    "one, and why? Then commit, and delete `src/tmp.py`."
  ],
  solution: [
    "echo \"RETRY_DELAY = 2\" >> src/runner.py",
    "cat >> src/utils.py <<'EOF'",
    "",
    "",
    "def noop():",
    "    return None",
    "EOF",
    "echo \"print('temp')\" > src/tmp.py",
    "",
    "git add -i",
    "#            staged     unstaged path",
    "#   1:    unchanged        +1/-0 src/runner.py",
    "#   2:    unchanged        +4/-0 src/utils.py",
    "#",
    "# *** Commands ***",
    "#   1: [s]tatus   2: [u]pdate   3: [r]evert   4: [a]dd untracked",
    "#   5: [p]atch    6: [d]iff     7: [q]uit     8: [h]elp",
    "#",
    "# What now> u        ← update",
    "# Update>> 1-2       ← a range; 1,2 and single numbers work too",
    "# Update>>           ← blank line ends it: \"updated 2 paths\"",
    "# What now> q",
    "#",
    "# src/tmp.py was never in that list: update offers tracked files only.",
    "# [a]dd untracked is the item for new files",
    "",
    "git status -sb",
    "# M  src/runner.py",
    "# M  src/utils.py",
    "# ?? src/tmp.py",
    "",
    "git commit -m \"Add a retry delay and a noop helper\"",
    "rm src/tmp.py"
  ]
},

{ act: "III — branches and a fast-forward merge" },

{
  title: "Branch and switch in one command",
  level: "basics",
  task: [
    "Create a branch called `feature/queue` and *switch* to it (make it the",
    "branch you are on) with one command: `git switch -h` lists the flag that",
    "also creates the branch. Then check with `git branch` which branch you are",
    "on."
  ],
  solution: [
    "git switch -c feature/queue",
    "",
    "git branch              # * marks feature/queue",
    "git status -sb          # \"## feature/queue\"",
    "",
    "# A branch name points at one commit, the newest on that branch. When you commit,",
    "# the name moves to the new commit. When you switch to a branch, git changes your",
    "# files to match that branch's newest commit"
  ]
},

{
  title: "Two commits on the branch",
  level: "basics",
  task: [
    "Add a new file `src/queue.py` with this content, and commit it:",
    "| class Queue:",
    "|     def __init__(self):",
    "|         self.items = []",
    "Then add this method and commit again, so that you have two separate",
    "commits:",
    "|     def push(self, item):",
    "|         self.items.append(item)"
  ],
  solution: [
    "cat > src/queue.py <<'EOF'",
    "class Queue:",
    "    def __init__(self):",
    "        self.items = []",
    "EOF",
    "git add src/queue.py",
    "git commit -m \"Add Queue skeleton\"",
    "",
    "cat >> src/queue.py <<'EOF'",
    "",
    "    def push(self, item):",
    "        self.items.append(item)",
    "EOF",
    "git add src/queue.py",
    "git commit -m \"Add Queue.push\"",
    "",
    "git log --oneline -3     # -3: the newest three"
  ]
},

{
  title: "Park an edit, switch away, and bring it back",
  level: "intermediate",
  task: [
    "Start a third change in `src/queue.py`, but do not commit it:",
    "|     def pop(self):",
    "|         return self.items.pop(0)",
    "Now you need to check something on `main`. Git can save the unfinished edit",
    "in its *stash*, a list of changes that you set aside. Put the edit there",
    "with `git stash push`, and use `-m` to add a message that says what the edit",
    "is. Switch to `main` and back. Then get the edit back with `git stash pop`,",
    "which also deletes it from the list. Finish by committing it."
  ],
  solution: [
    "cat >> src/queue.py <<'EOF'",
    "",
    "    def pop(self):",
    "        return self.items.pop(0)",
    "EOF",
    "",
    "git switch main                     # refused: it would overwrite your edit",
    "",
    "git stash push -m \"queue pop method\"   # the stash: git's list of changes set aside",
    "git status -sb                      # no changes left, so the switch will work",
    "",
    "git switch main",
    "git log --oneline -1                # whatever you needed to check",
    "git switch -                        # - means the branch you were on before",
    "",
    "git stash list                      # stash@{0}: On feature/queue: queue pop method",
    "# stash@{0} is the newest entry",
    "git stash pop                       # puts the edit back and takes it off the list",
    "",
    "git add src/queue.py && git commit -m \"Add Queue.pop\""
  ]
},

{
  title: "Merge it back, then delete the branch",
  level: "basics",
  task: [
    "Switch back to `main` and *merge* the branch with `git merge`: a merge",
    "brings another branch's commits into the branch you are on. In git's output,",
    "find the word that says how git merged. A commit's *parent* is the commit",
    "before it, and a *merge commit* has two parents. Did git make a merge commit",
    "here? Why, or why not? Then delete the branch: `git branch -h` lists a flag",
    "that deletes a branch only if its commits are merged. Check that the commits",
    "are still there."
  ],
  solution: [
    "git switch main",
    "git merge feature/queue",
    "# \"Fast-forward\"",
    "",
    "git log --oneline --graph -5",
    "# --graph draws the history. Here it is a straight line, with no merge commit.",
    "# main had no new commits since you created the branch, so git only moved the",
    "# name main forward to the branch's newest commit. Git calls this a fast-forward",
    "",
    "git branch -d feature/queue     # -d refuses if the commits are not merged",
    "git branch                      # only main remains",
    "git log --oneline -3            # the commits are still there",
    "# a branch is only a name, so deleting it removes the name and not the commits"
  ]
},

{ act: "IV — divergence and a real conflict" },

{
  title: "Change two lines on a branch",
  level: "basics",
  task: [
    "Create a branch `feature/retry` and switch to it. Then change two lines in",
    "`src/runner.py`: `QUEUE_DEPTH = 8` becomes `QUEUE_DEPTH = 16`, and the error",
    "in `submit()` becomes `raise RuntimeError(\"queue full, try again\")`. If you",
    "use a file of your own, change any two lines with about ten unchanged lines",
    "between them, and write down which lines. The next step changes the same",
    "two. Stage and commit both changes with one command: `git commit -h` lists",
    "the flag that commits all changed files."
  ],
  solution: [
    "git switch -c feature/retry",
    "",
    "# edit src/runner.py, two places:",
    "#   QUEUE_DEPTH = 16",
    "#   raise RuntimeError(\"queue full, try again\")",
    "",
    "git commit -am \"Raise the queue depth and soften the overflow error\"",
    "# -a stages every tracked file that changed. A new file still needs git add"
  ]
},

{
  title: "Change the same two lines on main",
  level: "basics",
  task: [
    "Switch back to `main` and change the same two lines in a different way:",
    "`QUEUE_DEPTH = 32`, and the error message `f\"queue full at {self.depth}\"`.",
    "Commit this too. Now both branches have changed the same two lines. When you",
    "merge them, git cannot know which version you want. It stops and shows you",
    "two *conflicts*, one for each line."
  ],
  solution: [
    "git switch main",
    "",
    "# edit src/runner.py, the same two places:",
    "#   QUEUE_DEPTH = 32",
    "#   raise RuntimeError(f\"queue full at {self.depth}\")",
    "",
    "git commit -am \"Raise the queue depth and name the limit in the error\"",
    "",
    "git log --oneline --graph --all -6",
    "# --all shows every branch. The graph splits in two, because the branches have",
    "# diverged: each one has a commit that the other does not have",
    "",
    "# The two lines you changed are far apart on purpose. If they were close",
    "# together, git would show them as one conflict"
  ]
},

{
  title: "Ask git what the merge would do, before running it",
  level: "intermediate",
  task: [
    "You know that a merge of `feature/retry` into `main` will stop with",
    "conflicts, because you changed the same lines on both branches. Now let git",
    "tell you this without merging. `git merge-tree --write-tree` takes two",
    "branches, calculates the merge, and prints the result. It does not change",
    "your files or the index. (`--write-tree` needs git 2.38 or newer.) Run it",
    "for `HEAD` and `feature/retry`. Every command also returns a number when it",
    "ends, its *exit code*, and `echo $?` prints the exit code of the last",
    "command. Use the exit code to prove that the real merge would stop. Then use",
    "`git status` to prove that nothing in your files has changed."
  ],
  solution: [
    "git merge-tree --write-tree HEAD feature/retry",
    "# First the ID of the tree that the merge would produce (a tree is git's record of",
    "# what a directory contains), then the file with the conflicts, then",
    "# CONFLICT (content): Merge conflict in src/runner.py",
    "",
    "echo $?          # 1: the real merge would stop. 0 means that it would succeed",
    "",
    "git status -sb   # no changes in your files or in the index",
    "",
    "# --write-tree needs git 2.38 or newer. git merge --no-commit is different: it is a",
    "# real merge. It changes your files and the index, and stops before the merge commit"
  ]
},

{
  title: "Trigger the conflict and read it",
  level: "basics",
  task: [
    "Merge `feature/retry` into `main`. Git stops at the conflicts. Find out with",
    "`git status` which file they are in: git calls such a file *unmerged*. Then",
    "open the file. Git has written *conflict markers* into it: lines of `<`, `=`",
    "and `>` that separate the two versions of the text, the two *sides* of each",
    "conflict. Count the conflicts, and say which side comes from which branch.",
    "The merge is still in progress now. Leave it like that, because the next",
    "steps use it."
  ],
  solution: [
    "git merge feature/retry",
    "# CONFLICT (content): Merge conflict in src/runner.py",
    "",
    "git status",
    "# \"Unmerged paths:  both modified:  src/runner.py\"",
    "",
    "grep -c '^<<<<<<<' src/runner.py  # -c counts the lines that match: 2 conflicts",
    "",
    "cat src/runner.py",
    "# <<<<<<< HEAD              ← main's side           (32)",
    "# QUEUE_DEPTH = 32",
    "# =======",
    "# QUEUE_DEPTH = 16",
    "# >>>>>>> feature/retry     ← feature/retry's side  (16)",
    "#   …",
    "# <<<<<<< HEAD",
    "#             raise RuntimeError(f\"queue full at {self.depth}\")",
    "# =======",
    "#             raise RuntimeError(\"queue full, try again\")",
    "# >>>>>>> feature/retry",
    "#",
    "# Git merged everything outside the markers by itself"
  ]
},

{
  title: "See what both sides started from",
  level: "basics",
  task: [
    "The markers show you both sides, but not the version that both branches",
    "started from. That version is in their *common ancestor*, the newest commit",
    "that both branches contain. The merge is still in progress, so git can write",
    "the conflicts into the file again, in another style. `git checkout",
    "--conflict=zdiff3 <file>` puts the ancestor's version between the two sides.",
    "Run it, and read the file again. What did each branch change? Then make",
    "`zdiff3` the default style in this repository, with the setting",
    "`merge.conflictStyle`."
  ],
  solution: [
    "git checkout --conflict=zdiff3 src/runner.py",
    "# git checkout is an older command. When you give it a file name, it overwrites that",
    "# file, so you lose the edits you made to the file since the merge stopped",
    "",
    "cat src/runner.py",
    "# <<<<<<< HEAD",
    "# QUEUE_DEPTH = 32",
    "# ||||||| 4f1c2ab",
    "# QUEUE_DEPTH = 8          ← the ancestor's version: both sides raised it",
    "# =======",
    "# QUEUE_DEPTH = 16",
    "# >>>>>>> feature/retry",
    "#",
    "# The label of the middle section is the short hash of the common ancestor. Git",
    "# 2.97 and older write other labels here: ours, base and theirs",
    "",
    "git config merge.conflictStyle zdiff3",
    "# This writes the setting into this repository's .git/config, like user.name in",
    "# act I. From now on, every new conflict in this repository has the third section.",
    "# With --global, the setting would apply to all your repositories"
  ]
},

{
  title: "Take one whole side, and see what it costs",
  level: "intermediate",
  task: [
    "The merge is still in progress, and you are on `main`. In the second",
    "conflict, the error message, you want `main`'s side. Without opening the",
    "file, replace it with `main`'s version of the whole file: `git checkout -h`",
    "lists the flag for that. Then check what this did to the first conflict.",
    "Finally, put both conflicts back into the file. The flag `--merge` of `git",
    "checkout` does this, and `git help checkout` explains the flag."
  ],
  solution: [
    "git checkout --ours src/runner.py",
    "# During a conflict, the index holds three versions of the file: the common",
    "# ancestor's, ours and theirs. Ours is from the branch you are on (main), and",
    "# theirs is from the branch you merge (feature/retry). This command copies ours",
    "# into your file",
    "",
    "grep -n QUEUE_DEPTH src/runner.py",
    "# QUEUE_DEPTH = 32: the first conflict has main's side now too, and git did not warn",
    "# you. --ours always takes the whole file",
    "",
    "git diff",
    "# During a conflict, git diff shows only the lines that match neither side. Here",
    "# you see only a header, because every line in the file comes from main",
    "",
    "git checkout --merge src/runner.py",
    "# Both conflicts are back. --merge builds the file again from the three versions in",
    "# the index, in the style you set in the previous step. So you can take a side, look",
    "# at the result, and still change your mind"
  ]
},

{
  title: "Take the other side of the same conflict",
  level: "intermediate",
  task: [
    "Now take the version of `feature/retry` for the whole file, again without",
    "opening it. Check the two lines, and then check `git status`. Does git count",
    "the conflicts in this file as resolved now? When you have the answer, put",
    "the markers back."
  ],
  solution: [
    "git checkout --theirs src/runner.py",
    "",
    "grep -n 'QUEUE_DEPTH\\|queue full' src/runner.py",
    "# QUEUE_DEPTH = 16 and \"queue full, try again\": both lines are from feature/retry",
    "",
    "git status",
    "# still \"both modified\". The conflicts count as resolved only when you stage the",
    "# file with git add. Until then, you can change the file as often as you want",
    "",
    "git checkout --merge src/runner.py    # the markers are back"
  ]
},

{
  title: "Mix the two sides, then abandon the merge",
  level: "basics",
  task: [
    "The merge is still in progress. You do not have to take the same side in",
    "every conflict. Resolve the two conflicts by editing the file: keep `main`'s",
    "depth and `feature/retry`'s error message, and delete everything else",
    "between the markers, and the markers too. Then run `git diff`. During a",
    "conflict, it shows only the lines that match neither side. Finally, abandon",
    "the whole merge, so that everything is as it was before you started it. `git",
    "status` names the command for that."
  ],
  solution: [
    "# edit src/runner.py:",
    "#   keep  QUEUE_DEPTH = 32                               ← main's side",
    "#   keep  raise RuntimeError(\"queue full, try again\")    ← feature/retry's side",
    "#   and delete the rest of both conflicts, with every marker line",
    "",
    "git diff",
    "# only a header: every line you kept comes from one of the two sides",
    "",
    "git merge --abort",
    "git status -sb                       # no changes, and no merge in progress",
    "grep -n QUEUE_DEPTH src/runner.py    # 32: main's file, as before the merge",
    "",
    "# --abort undoes the whole merge: the markers, what you did to resolve them, and the",
    "# parts that git merged by itself. Both branches stay as they were"
  ]
},

{
  title: "Decide the winner before the merge starts",
  level: "intermediate",
  task: [
    "Merge `feature/retry` into `main` two more times. Each time, tell git in the",
    "merge command which side to take wherever the two sides conflict: `main`'s",
    "side the first time, `feature/retry`'s side the second time. The flag for",
    "this is `-X`, with `ours` or `theirs` after it. Git then does not stop at",
    "the conflicts, and you never see a marker. Git opens an editor with the",
    "message of the merge commit. Save the message and close the editor. (If the",
    "editor is Vim: type `:wq` and press Enter.) After each merge, check the two",
    "lines, and undo the merge with `git reset --hard ORIG_HEAD`. This command",
    "moves `main` back to the commit it was on before the merge, and makes your",
    "files match that commit. This is all you need to know about `reset` for now.",
    "The rest is in act VII. How is such a merge different from using `git",
    "checkout --ours` after a merge has stopped?"
  ],
  solution: [
    "git merge -X ours feature/retry",
    "# Git takes main's side in both conflicts. Before it makes the merge commit, it opens",
    "# an editor with the commit message: save the message and close the editor. On a new",
    "# computer the editor is often Vim: type :wq and press Enter",
    "",
    "grep -n 'QUEUE_DEPTH\\|queue full' src/runner.py",
    "# 32 and f\"queue full at {self.depth}\": main's two lines",
    "",
    "git reset --hard ORIG_HEAD",
    "# git merge saves the commit you were on under the name ORIG_HEAD. reset --hard also",
    "# overwrites your files, so uncommitted edits would be lost. You have none here",
    "",
    "git merge -X theirs feature/retry",
    "grep -n 'QUEUE_DEPTH\\|queue full' src/runner.py",
    "# 16 and \"queue full, try again\": feature/retry's two lines",
    "",
    "git reset --hard ORIG_HEAD",
    "",
    "# -X takes one side only for the hunks that conflict, and the rest of the file still",
    "# comes from both sides. git checkout --ours takes the whole file from one side,",
    "# after the merge has stopped. With -X you never see the conflicts: git leaves out one",
    "# side of each conflict and does not tell you. That is fine for a file that a tool",
    "# generates. In code that people write, resolve the conflicts yourself"
  ]
},

{
  title: "Let git refuse a half-finished resolution",
  level: "intermediate",
  task: [
    "From git 2.56, `git add` has a flag that checks for forgotten markers. With",
    "this flag, git stages only the files that were in conflict, and refuses",
    "while one of them still contains a marker. Find the flag with `git add -h`.",
    "(If your git is older, read the solution instead.) First add a second line",
    "to `README.md`, and do not stage it:",
    "| Runs queued tasks, one at a time.",
    "Start the merge again. Resolve only the conflict about the depth (keep 16),",
    "and stage the file with that flag. Read the error, and check that git has",
    "staged nothing. Then resolve the conflict about the error message too, in",
    "any way you like, and run the same command again. You have now edited two",
    "files, `README.md` and `src/runner.py`. Which of them is staged? Finally,",
    "abandon the merge and remove the line from `README.md`, so that the next",
    "step starts without changes."
  ],
  solution: [
    "echo \"Runs queued tasks, one at a time.\" >> README.md",
    "git merge feature/retry",
    "# The new line in README.md does not stop the merge: it is not staged, and the merge",
    "# does not change README.md",
    "",
    "# edit src/runner.py: QUEUE_DEPTH = 16, with that conflict's marker lines",
    "# gone. Leave the error-message conflict exactly as git wrote it",
    "",
    "git add --resolved",
    "# fatal: the following paths still have conflict markers:",
    "#         src/runner.py",
    "git ls-files -u              # lists the versions of each unmerged file",
    "# still three versions of src/runner.py, so git has staged nothing. Git also",
    "# refuses if the only marker left is the ||||||| line, which zdiff3 adds",
    "",
    "# edit src/runner.py: resolve the error-message conflict and delete its markers",
    "",
    "git add --resolved           # prints nothing: the file is staged",
    "git status -sb",
    "#  M README.md               ← not staged, so it is not part of the merge",
    "# M  src/runner.py           ← staged",
    "",
    "git merge --abort",
    "git status -sb               # \" M README.md\": --abort did not change it",
    "git restore README.md        # deletes the line that you did not stage",
    "",
    "# git add -A would have staged the README line too, and --abort would then have",
    "# deleted it. --abort keeps an edit only if it is not staged. On git 2.55 and older,",
    "# git add --resolved prints \"error: unknown option `resolved'\" and stages nothing. The",
    "# next step looks for forgotten markers with grep"
  ]
},

{
  title: "Resolve, finish, and inspect the merge commit",
  level: "basics",
  task: [
    "Merge `feature/retry` into `main` one last time. Compare the markers with",
    "those of your first conflict: what is new, and why? Now resolve both",
    "conflicts by editing the file. Keep `feature/retry`'s `QUEUE_DEPTH = 16`,",
    "and write an error message that combines both sides: `f\"queue full at",
    "{self.depth}, try again\"`. Delete every marker line, and check that no",
    "marker is left. Then check with `git diff` that your error message is the",
    "only line that matches neither side. Stage the file, and finish the merge:",
    "`git status` names the command for that. Git opens an editor with a message",
    "for the merge commit. Save the message and close the editor. (If the editor",
    "is Vim: type `:wq` and press Enter.) Then prove that the new commit has two",
    "parents: in the output of `git show`, look for the line that starts with",
    "`Merge`. At the end, delete `feature/retry`, as in act III."
  ],
  solution: [
    "git merge feature/retry",
    "# The same two conflicts. Git calculates them from the newest commit of each branch",
    "# and their common ancestor, and none of the three has changed. The third section is",
    "# new: it comes from the setting merge.conflictStyle that you made in this act",
    "",
    "# edit src/runner.py: QUEUE_DEPTH = 16, the combined error message,",
    "# and no marker lines left in either conflict",
    "",
    "grep -rn '^<<<<<<<\\|^|||||||\\|^=======\\|^>>>>>>>' src/    # should print nothing",
    "# This looks for all four markers. \\| means \"or\", ^ is the start of a line, and -r",
    "# searches the whole directory",
    "",
    "git diff",
    "# only the error message: the depth line matches one of the sides, so git diff does",
    "# not show it",
    "",
    "git add src/runner.py",
    "# When you stage the file, git counts its conflicts as resolved. It does not check",
    "# the text, and that is why you searched for markers first. From git 2.56, git add",
    "# --resolved checks for you",
    "git merge --continue        # or: git commit",
    "# Git opens an editor with a message already in it: save the message and close the",
    "# editor. On a new computer the editor is often Vim: type :wq and press Enter",
    "",
    "git show -s --format='%h  parents: %p' HEAD",
    "# -s hides the diff, and the format asks for the short hash and the parents. You see",
    "# two parents, and only a merge commit has more than one",
    "",
    "git log --oneline --graph -8",
    "# the graph splits into two lines and joins again at the merge commit",
    "",
    "git branch -d feature/retry",
    "# the commits of feature/retry are merged, so -d deletes the branch"
  ]
},

{
  title: "Trace one line back, and one value that vanished",
  level: "intermediate",
  task: [
    "Answer two questions about the file you just merged. First: which commit",
    "last changed the `QUEUE_DEPTH` line, who made it, and when? `git blame`",
    "shows that for every line of a file. Make it print only this line: `git",
    "blame -h` lists the flag. Second: `QUEUE_DEPTH = 32` was on `main` before",
    "the merge, and is no longer in the file. Which commit added it? The flag",
    "`-S` of `git log` finds the commits that added or removed a text. But by",
    "default, `git log` does not look at what a merge commit changed. In `git",
    "help log`, find the flag that makes `git log` look at merge commits too. Use",
    "it to show the merge that removed the 32."
  ],
  solution: [
    "grep -n QUEUE_DEPTH src/runner.py       # note the line number",
    "git blame -L 1,1 src/runner.py          # -L 1,1: only line 1, the number you noted",
    "# one line: the commit that last changed it, its author and its date",
    "",
    "git log -S 'QUEUE_DEPTH = 32' --oneline",
    "# -S finds the commits that added or removed this text. One line: the commit on main",
    "# that added it",
    "",
    "git log -S 'QUEUE_DEPTH = 32' --oneline -m",
    "# With -m, git log also looks at merge commits. Now you see two lines: the merge that",
    "# removed the text, marked (from <its first parent>), and the commit that added it.",
    "# A merge's first parent is the commit that your branch was on before the merge",
    "",
    "# git blame reads the file as it is now, so it cannot find a line that is gone. git",
    "# log -S reads the changes in the history, so it can"
  ]
},

{ act: "V — rewriting a branch before you merge it" },

{
  title: "Build a deliberately messy branch",
  level: "basics",
  task: [
    "Create a branch `feature/logging`. On it, write a new file, `src/log.py`, in",
    "three commits, with one new line in each commit:",
    "| import logging",
    "| LOG = logging.getLogger(__name__)",
    "| LEVEL = 'INFO'",
    "Give the first commit a good message. Give the second only the message",
    "`wip`, which is short for “work in progress”. Put a typo into the message of",
    "the third: write `defualt`."
  ],
  solution: [
    "git switch -c feature/logging",
    "",
    "echo \"import logging\" > src/log.py",
    "git add src/log.py && git commit -m \"Add logging module\"",
    "",
    "echo \"LOG = logging.getLogger(__name__)\" >> src/log.py",
    "git add src/log.py && git commit -m \"wip\"",
    "",
    "echo \"LEVEL = 'INFO'\" >> src/log.py",
    "git add src/log.py && git commit -m \"Add defualt log level\"",
    "",
    "git log --oneline -3",
    "# At the intermediate level, a later step repairs these messages. At the basics level",
    "# they stay as they are, and nothing depends on them"
  ]
},

{
  title: "Give main a commit that your branch does not have",
  level: "basics",
  task: [
    "Switch to `main`. This branch is often called the *trunk*, because all",
    "finished work is merged into it. Add a line of description to the README and",
    "commit it. (You can also change something else, but not a file that your",
    "branch changes.) Then switch back to your branch. `main` now has a commit",
    "that your branch does not have."
  ],
  solution: [
    "git switch main",
    "",
    "printf '# taskrunner\\n\\nA tiny task runner.\\n' > README.md",
    "git commit -am \"Expand README\"",
    "",
    "git switch feature/logging",
    "",
    "git log --oneline --graph --all -8",
    "# your branch starts from an older commit of main, and main has a newer one",
    "",
    "# Your branch does not change the README, so there will be no conflict in the next",
    "# steps. You practised conflicts in act IV"
  ]
},

{
  title: "Preview the rebase before you run it",
  level: "intermediate",
  task: [
    "A *rebase* goes to the newest commit of another branch and *replays* the",
    "commits of your branch there: it makes them again, one by one. `git rebase`",
    "has no dry run, a way to show what would happen without doing it. But you",
    "can find out two things before you rebase `feature/logging` onto `main`.",
    "First, list the commits that git will replay: `git log A..B` prints the",
    "commits that B has and A does not. Then use `git merge-tree`, as in act IV,",
    "to see whether your branch conflicts with `main`."
  ],
  solution: [
    "git log --oneline main..HEAD     # the commits that git will replay: your three",
    "# A..B is a range: the commits that B has and A does not",
    "",
    "git merge-tree --write-tree main HEAD",
    "# prints one hash, and no line that says CONFLICT",
    "echo $?      # 0: no conflict, because the two branches changed different files",
    "",
    "# This checks your branch as a whole. A rebase replays the commits one at a time, so",
    "# it can still stop with a conflict. You can always go back:",
    "#   git rebase --abort            # during the rebase, like git merge --abort",
    "#   git reset --hard ORIG_HEAD    # right after the rebase. Act VII explains reset",
    "#",
    "# git replay can calculate a whole rebase without changing anything, but git's manual",
    "# calls it experimental: git replay --ref-action=print --onto main main..HEAD"
  ]
},

{
  title: "Rebase onto the trunk and watch the hashes change",
  level: "basics",
  task: [
    "Write down the hashes of your three commits. Then look at the two dates in",
    "the newest one: the *author date*, when the change was written, and the",
    "*committer date*, when the commit was made. `git log --format=fuller` shows",
    "both. Now *rebase* your branch onto `main` with `git rebase`: git goes to",
    "the newest commit of `main` and makes your three commits there again, one by",
    "one. Compare the hashes and the dates. Why does your branch now contain the",
    "README change, although you did not commit it on this branch?"
  ],
  solution: [
    "git log --oneline -3           # write these hashes down",
    "git log -1 --format=fuller     # the two dates are the same",
    "",
    "git rebase main",
    "",
    "git log --oneline -3           # the same messages, DIFFERENT hashes",
    "git log --oneline -5           # \"Expand README\" is now below your commits",
    "git log -1 --format=fuller     # the same AuthorDate, a new CommitDate",
    "",
    "# Your three commits are now copies. The first copy has a new parent: the newest commit",
    "# of main. Git calculates a commit's hash from everything in the commit, also from its",
    "# parent, so all three hashes changed. The README commit comes from main. It is now an",
    "# ancestor of your commits, so your branch contains it too",
    "#",
    "# A copy keeps the author date, because you wrote the change then. It gets a new",
    "# committer date, because git made the copy just now. git log shows only the author",
    "# date, so after the rebase it still shows when you wrote each change"
  ]
},

{
  title: "Clean up the branch with an interactive rebase",
  level: "intermediate",
  task: [
    "An *interactive rebase* first opens the list of commits in your editor, so",
    "you can change what git will do with each of them. Run an interactive rebase",
    "of your branch onto `main`, with `git rebase -i`. Combine the `wip` commit",
    "with the commit before it, without the `wip` message, and correct `defualt`",
    "in the message of the third commit. The help text below the list explains",
    "the words that you can use. (If the editor is Vim: press i to type, then",
    "press Esc, type :wq and press Enter.) At the end, your branch adds two",
    "commits to `main`."
  ],
  solution: [
    "git rebase -i main",
    "",
    "# Git opens the list in your editor. On a new installation, that is often Vim:",
    "# press i to type. Then press Esc, type :wq and press Enter to save and close.",
    "# git config --global core.editor sets another editor.",
    "# The list has three lines that start with pick, and a help text below them. Change",
    "# the three lines to:",
    "#",
    "#   pick   xxxxxxx # Add logging module",
    "#   fixup  xxxxxxx # wip",
    "#   reword xxxxxxx # Add defualt log level",
    "#",
    "# fixup puts a commit into the one above it and does not keep its message. reword keeps",
    "# the commit and lets you change its message. Save and close. Git then opens the",
    "# message of the third commit. Change it to:",
    "#   Add default log level",
    "",
    "git log --oneline -3",
    "# your branch adds two commits now, and both have a good message"
  ]
},

{
  title: "Merge it with the branch shape preserved",
  level: "basics",
  task: [
    "Merge `feature/logging` into `main`. Git could fast-forward `main` here.",
    "Make a merge commit instead, so that the graph shows that this work was done",
    "on a branch. `git merge -h` lists the flag as `--[no-]ff`. This means that",
    "the flag has two forms, `--ff` and `--no-ff`. Then delete `feature/logging`."
  ],
  solution: [
    "git switch main",
    "git merge --no-ff feature/logging -m \"Merge logging\"",
    "# --no-ff means no fast-forward, and -m gives the merge commit its message",
    "",
    "git log --oneline --graph -8",
    "# the graph shows where the branch started and where it was merged",
    "",
    "git branch -d feature/logging"
  ]
},

{
  title: "Branch twice from the wrong place",
  level: "intermediate",
  task: [
    "Now make a common mistake twice, so that you can repair it in the next",
    "steps. First create `logging/rotation` from `main`. Add this line at the end",
    "of `src/log.py`, and commit it:",
    "| ROTATE_AT = 1_000_000",
    "Stay on this branch, and create `queue/drain` from here. This is the",
    "mistake: you do not switch to `main` first. Make two commits on",
    "`queue/drain`. Each commit adds one method at the end of `src/queue.py`:",
    "|     def drain(self):",
    "|         while self.items:",
    "|             yield self.items.pop(0)",
    "|",
    "|     def is_empty(self):",
    "|         return not self.items",
    "Switch back to `logging/rotation` and make the same mistake again: create",
    "`logging/retention` from there, add this line at the end of `src/log.py`,",
    "and commit it:",
    "| ROTATE_KEEP = 7",
    "You wanted `queue/drain` and `logging/retention` to start from `main`, but",
    "both started from `logging/rotation`. `queue/drain` changes a different file",
    "than `logging/rotation`. `logging/retention` changes the same file: its new",
    "line is directly below the line that `logging/rotation` added."
  ],
  solution: [
    "git switch -c logging/rotation",
    "echo \"ROTATE_AT = 1_000_000\" >> src/log.py",
    "git commit -am \"Rotate the log at a million lines\"",
    "",
    "git switch -c queue/drain",
    "# the mistake: git switch -c starts the new branch at HEAD, and you are not on main",
    "# append drain() to src/queue.py, then:",
    "git commit -am \"Add Queue.drain\"",
    "# append is_empty() to src/queue.py, then:",
    "git commit -am \"Add Queue.is_empty\"",
    "",
    "git switch logging/rotation",
    "git switch -c logging/retention",
    "echo \"ROTATE_KEEP = 7\" >> src/log.py",
    "git commit -am \"Keep a week of rotated logs\"",
    "",
    "git branch",
    "# logging/retention, logging/rotation, main, queue/drain",
    "# Three branches at the same time, one for each piece of work. Until now, you had only",
    "# one branch besides main at a time, and you always started it from main"
  ]
},

{
  title: "Count what the branch would add",
  level: "intermediate",
  task: [
    "Switch to `queue/drain`. How many commits did you make on it? Answer from",
    "memory. Then list the commits that it would add to `main`, and compare the",
    "two numbers. Next, try the repair that seems obvious: rebase the branch onto",
    "`main`, and read what git answers. Then find out where the extra commit came",
    "from. Two commands look useful but do not help. `git merge-base` prints the",
    "newest commit that two branches share, the common ancestor from act IV. The",
    "*reflog* of a branch is git's own list of where that branch has pointed, and",
    "`git reflog show <branch>` prints it. Run `git merge-base` on `main` and",
    "`queue/drain`, print the reflog of `queue/drain`, and read what they say.",
    "Two other commands do help: `git reflog` alone, which prints the reflog of",
    "HEAD with a line for every switch, and `git branch --contains <commit>`,",
    "which lists the branches that contain a commit."
  ],
  solution: [
    "git switch queue/drain",
    "",
    "git log --oneline main..HEAD      # three commits, and you made two",
    "git rev-list --count main..HEAD   # 3",
    "",
    "git rebase main",
    "# Current branch queue/drain is up to date.",
    "#   The branch already contains the newest commit of main, so git has nothing to",
    "#   replay. The extra commit is still there",
    "",
    "git merge-base main HEAD          # the newest commit of main ...",
    "git rev-parse main                # ... the same hash. This does not help: you would",
    "#   see the same if the branch had started from main",
    "",
    "git reflog show queue/drain | tail -1",
    "# ... queue/drain@{2}: branch: Created from HEAD",
    "#   tail -1 shows only the last line, here the oldest entry. It says \"from HEAD\" and",
    "#   does not name a branch, because you did not name one in git switch -c",
    "",
    "git reflog | grep 'to queue/drain' | tail -1",
    "# ... checkout: moving from logging/rotation to queue/drain",
    "#   This is the reflog of HEAD, and it names the branch that you came from. A reflog",
    "#   exists only on your computer, and git deletes its entries after one to three months",
    "",
    "git log --oneline logging/rotation..HEAD   # your two commits, and nothing else",
    "git branch --contains $(git rev-list main..HEAD | tail -1)",
    "# logging/retention, logging/rotation, queue/drain",
    "#   git rev-list prints the hashes of main..HEAD, the newest first, so tail -1 keeps",
    "#   the oldest: the extra commit. $( ) puts that hash into the command. The commit is",
    "#   also on logging/rotation, the branch where it was made"
  ]
},

{
  title: "Move the independent branch onto the trunk",
  level: "intermediate",
  task: [
    "`queue/drain` and `logging/rotation` change different files, so you can move",
    "the two commits of `queue/drain` onto `main` without a conflict and without",
    "the commit of `logging/rotation`. One command does this: `git rebase",
    "--onto`. It needs three names, in this order: the new base, the branch whose",
    "commits git should not replay, and the branch to move. Check that",
    "`queue/drain` now adds exactly two commits to `main`, and that",
    "`logging/rotation` still has its own commit. Then read `src/log.py` on",
    "`queue/drain`. Which line is missing, and why?"
  ],
  solution: [
    "git rebase --onto main logging/rotation queue/drain",
    "#   onto main, without the commits of logging/rotation, move queue/drain",
    "",
    "git log --oneline main..HEAD              # two commits, with new hashes",
    "git log --oneline main..logging/rotation  # its own commit, still there",
    "",
    "cat src/log.py                            # ROTATE_AT is not there any more",
    "git diff ORIG_HEAD --stat    # ORIG_HEAD: where the branch was before the rebase",
    "#  src/log.py | 1 -",
    "#   Your two commits never changed src/log.py. The line was there only because",
    "#   queue/drain started from the branch that added the line. Now it starts from main.",
    "#   When a rebase has no conflict, you know that git could apply every change. You do",
    "#   not know whether the program still works, so check that yourself"
  ]
},

{
  title: "The replay that stops",
  level: "intermediate",
  task: [
    "Now try the same with `logging/retention`. It adds its line directly below",
    "the line of `logging/rotation`, so this time `git rebase --onto` stops with",
    "a conflict. Run the command and read the conflict, but do not resolve it.",
    "One side is empty: which one, and why? Compare that side with `src/log.py`",
    "on `main`. Then abort the rebase, so that the branch stays where it was."
  ],
  solution: [
    "git switch logging/retention",
    "git rebase --onto main logging/rotation logging/retention",
    "# CONFLICT (content): Merge conflict in src/log.py",
    "# error: could not apply 582d87e... Keep a week of rotated logs",
    "",
    "git status --short             # UU src/log.py: both sides changed it",
    "",
    "cat src/log.py",
    "# <<<<<<< HEAD",
    "# ||||||| parent of 582d87e (Keep a week of rotated logs)",
    "# ROTATE_AT = 1_000_000",
    "# =======",
    "# ROTATE_AT = 1_000_000",
    "# ROTATE_KEEP = 7",
    "# >>>>>>> 582d87e (Keep a week of rotated logs)",
    "#   (your hash is different)",
    "#   In this rebase, HEAD is the newest commit of main. The HEAD side is empty, because",
    "#   main never had these lines. The middle part shows them as they were before your",
    "#   commit. It is there because you set merge.conflictStyle to zdiff3 in act IV",
    "",
    "git show main:src/log.py   # the file as it is on main: three lines, no ROTATE_AT",
    "",
    "git rebase --abort",
    "#   logging/retention builds on logging/rotation, so it was right to start it there.",
    "#   It has to wait until logging/rotation is merged. If you resolved the conflict now,",
    "#   you would copy the work of logging/rotation into your own commit"
  ]
},

{
  title: "Merge the three branches, one after the other",
  level: "intermediate",
  task: [
    "Merge the three branches into `main`, in the order that the last two steps",
    "showed. `queue/drain` is ready. `logging/rotation` is next: rebase it onto",
    "the new `main`, and then merge it. After that merge, you can also rebase and",
    "merge `logging/retention`. This time, `git rebase main` without `--onto` is",
    "enough. Watch what git does with the commit of `logging/rotation` that",
    "`logging/retention` still contains. Every merge here is a fast-forward. At",
    "the end, `main` is the only branch."
  ],
  solution: [
    "git switch main",
    "git merge queue/drain          # Fast-forward",
    "git branch -d queue/drain",
    "",
    "git switch logging/rotation",
    "git rebase main",
    "git switch main",
    "git merge logging/rotation     # Fast-forward",
    "git branch -d logging/rotation",
    "",
    "git switch logging/retention",
    "git rebase main",
    "# warning: skipped previously applied commit ...",
    "#   main already has the change of logging/rotation's commit, so git leaves that commit",
    "#   out and replays only the commit of logging/retention",
    "git log --oneline main..HEAD   # one commit",
    "",
    "git switch main",
    "git merge logging/retention    # Fast-forward",
    "git branch -d logging/retention",
    "",
    "git branch                     # only main",
    "git rev-list --merges --count main   # 2, the merge commits from before this step"
  ]
},

{ act: "VI — optional: a file that should have been there from the start", optional: true },

{
  title: "Put a licence into the very first commit",
  task: [
    "This project needs a licence, and the licence should have been in the",
    "repository from the start. Before you start, create a second branch on the",
    "newest commit of `main`. That branch keeps the old history, so you can go",
    "back. Then write a file called `LICENSE`, and put this file into the *root",
    "commit*, the commit that has no parent, so that every commit on `main` has",
    "the file. Do this in two parts. First go to the root commit with `git",
    "checkout --detach <commit>`. There, add the file and amend the commit. Now",
    "you have a new root commit. Then rebase all the other commits of `main` onto",
    "the new root commit, with `--onto` as in act V. A normal rebase would leave",
    "out the two merge commits from acts IV and V: `git help rebase` names the",
    "flag that keeps them. The rebase will stop at two problems. Each time, read",
    "git's message before you look at the solution. At the end, every other file",
    "that git tracks must be the same as before. So if you see a conflict that",
    "you have resolved before, resolve it in the same way."
  ],
  solution: [
    "printf 'MIT License\\n\\nCopyright (c) 2026 Your Name\\n' > LICENSE",
    "git branch before-rewrite      # this branch keeps the old history, so you can go back",
    "",
    "ROOT=$(git rev-list --max-parents=0 HEAD)   # the commit that has no parent",
    "# git rev-list prints the hashes of commits. $( ) runs it, ROOT= saves the output in a",
    "# shell variable, and $ROOT reads the variable",
    "git checkout --detach $ROOT",
    "# --detach puts HEAD directly on that commit, not on a branch: a \"detached HEAD\"",
    "git add LICENSE",
    "git commit --amend --no-edit   # a NEW root commit: the same message, a new hash",
    "",
    "# replay all the other commits on top of the new root commit",
    "git rebase --rebase-merges --onto HEAD $ROOT main",
    "",
    "# Stop one: \"untracked working tree files would be overwritten\". Git wants to replay the",
    "# commit that first added debug.log. That file is still in your working tree, and it has",
    "# been untracked since act II, so git does not overwrite it. No later step needs this",
    "# file, so delete it:",
    "rm debug.log",
    "git rebase --continue",
    "",
    "# Stop two: the conflict from act IV again. Git does not copy a merge commit. It runs",
    "# the merge again, so you have to resolve the conflict again. (With the setting",
    "# rerere.enabled, git would have saved your first resolution and used it here.) Resolve",
    "# it as you did in act IV: depth 16, and the combined message. The next step checks that",
    "# the files are the same as before. Then:",
    "git add src/runner.py",
    "git rebase --continue",
    "",
    "# You are on main again. Without --rebase-merges, both merge commits would be gone"
  ]
},

{
  title: "Confirm every commit contains it",
  task: [
    "Check that the rewrite did what you wanted, and nothing else. There are four",
    "things to check. Every commit on `main` has the licence: `git cat-file -e",
    "<commit>:<file>` prints an error if the commit does not have the file, and",
    "nothing if it does. `git rev-list main` prints the hashes of all commits on",
    "`main`. The graph still shows both merges. The number of commits is the same",
    "as on your backup branch. No other file has changed: `git diff` compares two",
    "branches if you give it both names. Then delete the backup branch."
  ],
  solution: [
    "for c in $(git rev-list main); do",
    "  git cat-file -e $c:LICENSE 2>/dev/null || echo \"missing in $c\"",
    "done                           # no output means that every commit has it",
    "# for runs the middle line once for each commit, and $c is the hash of that commit.",
    "# git cat-file -e checks that something exists, and <commit>:<path> names a file in a",
    "# commit. 2>/dev/null hides the error message. || runs echo only if the check fails",
    "",
    "git log --oneline --graph main # both merges are still there",
    "git rev-list --count before-rewrite   # the number of commits before the rewrite",
    "git rev-list --count main             # the same number now",
    "git diff before-rewrite main -- . ':!LICENSE'   # no output: no other file changed",
    "# :! leaves a path out of the diff",
    "",
    "git branch -D before-rewrite   # everything is right, so delete the backup",
    "# You need -D here. -d refuses, because no other branch has the old commits. Every hash",
    "# has changed, but the reflog still has the old commits"
  ]
},

{ act: "VII — undoing things" },

{
  title: "Stash again, this time with untracked files",
  level: "intermediate",
  task: [
    "Add the line `TIMEOUT = 30` at the end of `src/runner.py`, and create a new",
    "file, `src/probe.py`, with any text in it. Do not stage them. Stash your",
    "work, and look at your files: one of the two changes is still there. Which",
    "one, and why? Bring the stash back. Then find the flag that also stashes",
    "untracked files (`git stash -h` lists it), and stash again. Look at what is",
    "in this stash with `git stash show`, the new file included (`git stash show",
    "-h` lists the flag). At the end, bring the stash back."
  ],
  solution: [
    "echo \"TIMEOUT = 30\" >> src/runner.py",
    "echo \"# scratch\" > src/probe.py",
    "",
    "git stash push -m \"try a timeout\"",
    "git status -sb          # ?? src/probe.py is still here: git does not track this file,",
    "                        # so the stash did not take it",
    "",
    "git stash pop           # bring the edit back, and stash again, now with -u",
    "git stash push -u -m \"try a timeout\"",
    "git status -sb          # no changes: both are in the stash",
    "",
    "git stash list          # stash@{0}: On main: try a timeout",
    "git stash show -p -u    # the diff of the stash. It changes no file. Without -u, this",
    "                        # command does not show the untracked file",
    "",
    "git stash pop",
    "# In git stash push, -u takes untracked files too, and -a also takes ignored files"
  ]
},

{
  title: "Discard an uncommitted edit for real",
  level: "intermediate",
  task: [
    "You decide that you do not want the `TIMEOUT` line. Delete the edit with",
    "`git restore`, so that `src/runner.py` is as it was in the last commit. Then",
    "delete `src/probe.py` too. In the previous step, `git stash pop` brought",
    "your edit back. Why can it not do that now?"
  ],
  solution: [
    "git restore src/runner.py",
    "rm src/probe.py         # git does not track this file, so git restore cannot help here",
    "",
    "git status -sb          # no changes",
    "tail -3 src/runner.py   # the TIMEOUT line is not there any more",
    "",
    "# git stash saves your edit before it takes the edit out of the file. git restore saves",
    "# nothing, so now there is no stash that git stash pop could bring back"
  ]
},

{
  title: "Take one file back to an older commit",
  level: "intermediate",
  task: [
    "You want to read `src/runner.py` as it was when it was first committed,",
    "without a change to any other file. First find that commit: `git log` with a",
    "path lists only the commits that changed this file, and the oldest of them",
    "is the commit that you need. Then use `git restore` to write the file from",
    "that commit into your working tree. `git restore -h` lists the flag that",
    "names a commit. Now check three things. Your branch has not moved. The",
    "change is not staged. The first value of `QUEUE_DEPTH` is back. At the end,",
    "undo the change, so that you have no uncommitted changes."
  ],
  solution: [
    "git log --oneline -- src/runner.py | tail -1",
    "# the oldest commit that changed this file. You need its hash in the next command",
    "",
    "git restore --source=<that-hash> src/runner.py",
    "# write your hash in place of <that-hash>, without the < and the >",
    "",
    "git status -sb          # one changed file. git restore never moves a branch",
    "git diff --stat         # git diff shows the change, so it is not staged. git restore",
    "                        # writes into the index only if you add --staged",
    "head -1 src/runner.py   # QUEUE_DEPTH = 8, the first value",
    "",
    "git restore src/runner.py",
    "git status -sb          # no changes",
    "",
    "# Without --source, git restore takes the file from the index"
  ]
},

{
  title: "Remove untracked clutter, carefully",
  level: "intermediate",
  task: [
    "Create two untracked files, `src/scratch.py` and `notes.txt`. `git clean`",
    "deletes untracked files. First let it only list what it would delete, and",
    "then let it delete the files. `git clean -h` lists the flags that you need."
  ],
  solution: [
    "touch src/scratch.py notes.txt     # touch creates an empty file",
    "",
    "git clean -nd           # -n only lists: \"Would remove ...\". -d: directories too",
    "git clean -fd           # -f deletes them",
    "",
    "git status -sb          # no changes",
    "# git restore and git reset do not delete untracked files. git clean does"
  ]
},

{
  title: "Collapse three commits into one",
  level: "intermediate",
  task: [
    "Make three small commits. Each one adds one line to a new file, `notes.md`.",
    "Then turn the three commits into one, with the message `Add release notes`.",
    "Use `git reset`, and not an interactive rebase. `git reset <commit>` moves",
    "your branch to the commit that you name. With `--soft`, it changes nothing",
    "else. With `--mixed`, the default, it also makes the index match that",
    "commit, so your changes are not staged any more. With `--hard`, it makes",
    "both the index and your files match that commit, so uncommitted changes are",
    "deleted. Which of the three do you need here?"
  ],
  solution: [
    "printf 'A\\n' >> notes.md && git add notes.md && git commit -m \"note A\"",
    "printf 'B\\n' >> notes.md && git add notes.md && git commit -m \"note B\"",
    "printf 'C\\n' >> notes.md && git add notes.md && git commit -m \"note C\"",
    "",
    "git reset --soft HEAD~3",
    "# HEAD~3 is the commit from before the first note. Your branch is there now, but the",
    "# index and your files have not changed",
    "",
    "git status -sb          # A  notes.md: the changes of all three commits are staged",
    "cat notes.md            # A, B and C are still there",
    "",
    "git commit -m \"Add release notes\"",
    "git log --oneline -2    # one commit for the notes, and below it the commit from before"
  ]
},

{
  title: "Undo a commit by adding history, not removing it",
  level: "intermediate",
  task: [
    "Now pretend that your colleagues already have the commit with the release",
    "notes. Undo it with `git revert`, which is safe in this case: it makes a new",
    "commit that undoes the changes, and it does not change any existing commit.",
    "Then check that `git log` shows both the commit with the release notes and",
    "the commit that undoes it."
  ],
  solution: [
    "git revert HEAD --no-edit",
    "# git writes the message of the new commit. --no-edit uses it and opens no editor",
    "",
    "git log --oneline -3",
    "# Revert \"Add release notes\" is the newest commit, and \"Add release notes\" is below it",
    "",
    "ls notes.md 2>/dev/null || echo \"notes.md is gone\"",
    "# 2>/dev/null hides the error message of ls, and || runs echo only if ls fails.",
    "# The file is not there any more, but the history still has it"
  ]
},

{
  title: "Merge two features, one with a merge commit and one without",
  level: "intermediate",
  task: [
    "This step and the next three belong together: you undo two features on a",
    "branch that other people already have, and then bring both features back.",
    "`main` should not change, so create a branch `shared` from `main`. Pretend",
    "that your whole team works on `shared`, and that everyone has pulled it.",
    "From `shared`, create two feature branches. Each of them adds one new file",
    "in two commits, with one line in each commit. `feature/cache` adds",
    "`src/cache.py`:",
    "| CACHE_SIZE = 128",
    "| CACHE_TTL = 60",
    "`feature/progress` adds `src/progress.py`:",
    "| BAR_WIDTH = 40",
    "| BAR_FILL = \"#\"",
    "Merge `feature/cache` into `shared` with a merge commit. Then rebase",
    "`feature/progress` onto `shared`, and merge it into `shared` with a",
    "fast-forward. Do not delete the two feature branches yet. Look at the graph."
  ],
  solution: [
    "git switch -c shared main",
    "",
    "git switch -c feature/cache shared",
    "echo \"CACHE_SIZE = 128\" > src/cache.py",
    "git add src/cache.py && git commit -m \"Add cache size\"",
    "echo \"CACHE_TTL = 60\" >> src/cache.py",
    "git commit -am \"Add cache expiry\"",
    "",
    "git switch -c feature/progress shared",
    "echo \"BAR_WIDTH = 40\" > src/progress.py",
    "git add src/progress.py && git commit -m \"Add progress bar\"",
    "echo 'BAR_FILL = \"#\"' >> src/progress.py",
    "git commit -am \"Add bar fill\"",
    "",
    "git switch shared",
    "git merge --no-ff feature/cache -m \"Merge feature/cache\"",
    "",
    "git switch feature/progress",
    "git rebase shared              # onto the merge commit, so that shared can fast-forward",
    "git switch shared",
    "git merge feature/progress     # Fast-forward",
    "",
    "git log --oneline --graph -6",
    "# * 2b37bbb (HEAD -> shared, feature/progress) Add bar fill",
    "# * 7ebeae9 Add progress bar",
    "# *   0f28fa9 Merge feature/cache",
    "# |\\",
    "# | * 292e6b3 (feature/cache) Add cache expiry",
    "# | * dcaa8ae Add cache size",
    "# |/",
    "# * be74056 (main) Revert \"Add release notes\"",
    "#   (your hashes are different). The two cache commits have a merge commit above them.",
    "#   The two progress commits have no merge commit: they are two normal commits on shared,",
    "#   and only their messages say that they belong together"
  ]
},

{
  title: "Undo a whole feature in one commit",
  level: "intermediate",
  task: [
    "The cache does not work, and your team has already pulled `shared`. Undo all",
    "of `feature/cache` with one new commit on `shared`. First run `git revert`",
    "with the merge commit and no flag, and read the error. A merge commit has",
    "two parents, and git wants to know which side to keep. To see the parents,",
    "use `git show -s --format='%h  parents: %p' <commit>`: it prints the short",
    "hash of a commit and the short hashes of its parents. Which parent is the",
    "commit where `shared` was before the merge? Then run `git revert` again, and",
    "tell git to keep the side of that parent. `git revert -h` lists the flag.",
    "The flag takes the number of the parent: 1 for the first parent that `git",
    "show` printed, 2 for the second."
  ],
  solution: [
    "git revert --no-edit HEAD~2",
    "# error: commit 0f28fa9… is a merge but no -m option was given.",
    "#   HEAD~2 is the merge commit, because the two progress commits come after it. Git does",
    "#   not choose a side for you",
    "",
    "git show -s --format='%h  parents: %p' HEAD~2",
    "# 0f28fa9  parents: be74056 292e6b3",
    "#   -s leaves out the diff. The first parent is the last commit of main, where shared",
    "#   was before the merge. The second is the newest commit of feature/cache",
    "",
    "git revert --no-edit -m 1 HEAD~2",
    "# [shared c2d85d8] Revert \"Merge feature/cache\"",
    "#  delete mode 100644 src/cache.py",
    "#   -m 1 keeps the side of the first parent, and undoes everything that came from the",
    "#   second parent. So one new commit undoes both cache commits",
    "",
    "ls src/cache.py 2>/dev/null || echo \"cache.py is gone\"",
    "git log --oneline --graph -5"
  ]
},

{
  title: "Undo a feature that left no merge commit",
  level: "intermediate",
  task: [
    "Now undo the progress bar too. `feature/progress` has no merge commit, so",
    "you have to find its first and its last commit yourself. Use `git log",
    "--oneline --first-parent`: at a merge commit, it follows only the first",
    "parent, so it leaves out the commits that came in with the merge. Then",
    "revert the two progress commits with one command. `git revert` also takes a",
    "range `A..B`: the commits that B has and A does not."
  ],
  solution: [
    "git log --oneline --first-parent -5",
    "# c2d85d8 Revert \"Merge feature/cache\"",
    "# 2b37bbb Add bar fill",
    "# 7ebeae9 Add progress bar",
    "# 0f28fa9 Merge feature/cache",
    "# be74056 Revert \"Add release notes\"",
    "#   The feature is the two commits after the merge commit",
    "",
    "git revert --no-edit HEAD~3..HEAD~1",
    "# [shared d567eb4] Revert \"Add bar fill\"",
    "# [shared 6920d09] Revert \"Add progress bar\"",
    "#   A range, as in act V: the commits that HEAD~1 has and HEAD~3 does not. Git reverts",
    "#   the newest commit first: it removes the second line, and then it removes the file,",
    "#   which has only the first line now. If you name the commits one by one, git reverts",
    "#   them in the order that you type. If you type the older commit first, the revert stops",
    "#   with a conflict here. With --no-commit and then git commit, you would get one new",
    "#   commit for both",
    "",
    "ls src/progress.py 2>/dev/null || echo \"progress.py is gone\"",
    "git log --oneline --graph -6"
  ]
},

{
  title: "Merge the fixed branch, and watch half of it stay gone",
  level: "intermediate",
  task: [
    "Your team wants the cache back, with a test. Switch to `feature/cache`, and",
    "commit the test there as `tests/test_cache.py`:",
    "| from src.cache import CACHE_SIZE",
    "| assert CACHE_SIZE == 128",
    "Merge `feature/cache` into `shared` again, and look for `src/cache.py`. Then",
    "try to merge `feature/progress` again too. Which files are missing, and why?",
    "Now bring both features back: revert the three revert commits with one",
    "command and a range. At the end, switch to `main`, and delete `shared` and",
    "both feature branches."
  ],
  solution: [
    "git switch feature/cache",
    "mkdir tests",
    "cat > tests/test_cache.py <<'EOF'",
    "from src.cache import CACHE_SIZE",
    "assert CACHE_SIZE == 128",
    "EOF",
    "git add tests && git commit -m \"Test the cache size\"",
    "",
    "git switch shared",
    "git merge --no-ff feature/cache -m \"Merge feature/cache again\"",
    "# Merge made by the 'ort' strategy.",
    "#  tests/test_cache.py | 2 ++",
    "ls src/cache.py 2>/dev/null || echo \"cache.py is gone\"",
    "#   The test is there, but the code that it tests is not. A merge brings only commits",
    "#   that shared does not have yet, and shared already has both cache commits. So the",
    "#   revert of the cache still undoes them, and git does not warn you",
    "",
    "git merge feature/progress",
    "# Already up to date.",
    "#   progress.py is still missing too, because shared already has both progress commits",
    "",
    "git log --oneline --first-parent -5",
    "#   the new merge commit, and below it the three reverts",
    "git revert --no-edit HEAD~4..HEAD~1",
    "# [shared 7cbb1bc] Reapply \"Add progress bar\"",
    "# [shared 8ea7639] Reapply \"Add bar fill\"",
    "# [shared da8d4ba] Reapply \"Merge feature/cache\"",
    "#   A revert is a normal commit with one parent, so you can revert it without -m. Since",
    "#   git 2.43, the message then says Reapply",
    "ls src/cache.py src/progress.py tests/test_cache.py",
    "",
    "#   In your own projects, revert the revert first, and then merge. If the new commit on",
    "#   feature/cache had changed src/cache.py, the merge would have stopped with a conflict,",
    "#   because the revert of the cache had deleted that file",
    "",
    "git switch main",
    "git branch -D shared feature/cache feature/progress",
    "# -d would refuse, because main does not have the commits of these branches. -D deletes",
    "# the branches anyway"
  ]
},

{
  title: "Rescue a commit from a deleted branch",
  task: [
    "Create a branch `experiment`. On it, commit a new file, `src/version.py`,",
    "with one line: `VERSION = \"0.1.0\"`. Return to `main`, and delete the branch",
    "with `-D`. No branch points to your commit now. Find the commit again in the",
    "reflog, git's own list of the commits that HEAD has pointed to (`git reflog`",
    "prints it). Then use `git cherry-pick` with the hash of the commit. This",
    "command copies the commit onto the branch that you are on, here `main`. That",
    "is all you need to know about `cherry-pick` for now. The rest is in act",
    "VIII."
  ],
  solution: [
    "git switch -c experiment",
    "printf 'VERSION = \"0.1.0\"\\n' > src/version.py",
    "git add src/version.py && git commit -m \"Add version constant\"",
    "",
    "git switch main",
    "git branch -D experiment",
    "# Deleted branch experiment (was 3c1d9ab).",
    "#   git prints the hash of the last commit of the branch. When you cannot see this line any",
    "#   more, the reflog still has the hash",
    "",
    "git reflog                     # find the line with \"commit: Add version constant\"",
    "git cherry-pick <that-hash>",
    "# write the hash from that line in place of <that-hash>",
    "",
    "git log --oneline -2",
    "cat src/version.py             # the file is on main now. The copy has a new hash"
  ]
},

{
  title: "Break the branch, then recover it",
  task: [
    "Write down the hash of the newest commit on `main`. Now make a mistake: move",
    "`main` two commits back with `git reset --hard`, and check in `git log` that",
    "the two newest commits are missing. Then bring `main` back to where it was.",
    "Use the reflog of `main` to find the commit: `git reflog main` lists every",
    "commit that `main` has pointed to, the newest first."
  ],
  solution: [
    "git log --oneline -3           # write down the hash in the first line",
    "",
    "git reset --hard HEAD~2",
    "git log --oneline -3           # the two newest commits are not on main any more",
    "",
    "git reflog main",
    "# ... main@{0}: reset: moving to HEAD~2",
    "# ... main@{1}: the line from before the reset, with the hash that you wrote down",
    "git reset --hard main@{1}      # or: git reset --hard <your hash>",
    "# main@{1} is the commit where main was before its last move",
    "",
    "git log --oneline -3           # the same three commits as at the start",
    "# git reset moved the branch. It did not delete the commits"
  ]
},

{
  title: "Final review",
  level: "intermediate",
  task: [
    "Look at the result of your work. Print the whole history of all branches as",
    "a graph, list all branches, and count the commits. You have merged many",
    "branches into `main`, but the graph shows only a few merge commits. Why does",
    "it not show the other merges?"
  ],
  solution: [
    "git log --oneline --graph --all",
    "# Two merge commits: the conflict from act IV and the logging branch from act V. All",
    "# other merges into main were fast-forwards, and a fast-forward makes no merge commit. So",
    "# those commits are in the straight line of main. The branch shared had merge commits",
    "# too, but you deleted shared, so the graph does not show them",
    "",
    "git branch -a                  # only main",
    "git rev-list --count HEAD      # the number of commits",
    "",
    "# The next act uses this repository too. When you have finished the whole lab, you can",
    "# delete it:",
    "#   cd .. && rm -rf taskrunner"
  ]
},

{ act: "VIII — a release branch beside main" },

{
  title: "Keep a release branch, and promote main into it",
  level: "intermediate",
  task: [
    "Some teams have a second branch that they never delete, `release`, with the",
    "version that their users get. When `main` is ready, they merge `main` into",
    "`release`. In this act, such a merge is called a *promotion*. Create the",
    "branch `release` at the newest commit of `main`, but stay on `main`. Then",
    "add a new file to `main`, `src/report.py`, and commit it:",
    "| def success_rate(results):",
    "|     \"\"\"Share of tasks that returned a true value.\"\"\"",
    "|     return sum(1 for r in results if r) / len(results)",
    "|",
    "|",
    "| def summary(results):",
    "|     \"\"\"One line for the end of a run.\"\"\"",
    "|     return f\"{len(results)} tasks, {success_rate(results):.0%} succeeded\"",
    "Now promote `main`: merge it into `release` with a merge commit, so that the",
    "graph shows the promotion. At the end, switch back to `main`."
  ],
  solution: [
    "git branch release             # a new branch at the newest commit of main. You stay on main",
    "",
    "cat > src/report.py <<'EOF'",
    "def success_rate(results):",
    "    \"\"\"Share of tasks that returned a true value.\"\"\"",
    "    return sum(1 for r in results if r) / len(results)",
    "",
    "",
    "def summary(results):",
    "    \"\"\"One line for the end of a run.\"\"\"",
    "    return f\"{len(results)} tasks, {success_rate(results):.0%} succeeded\"",
    "EOF",
    "git add src/report.py && git commit -m \"Add a run summary\"",
    "",
    "git switch release",
    "git merge --no-ff main -m \"Promote main to release\"",
    "git switch main",
    "",
    "git log --oneline --graph --all -4",
    "# *   65208c7 Promote main to release",
    "# |\\",
    "# | * 52dd3e8 Add a run summary",
    "# |/",
    "# * … and two older commits",
    "#   (your hashes are different). Without --no-ff, git would only move release up to main,",
    "#   and the graph would not show the promotion"
  ]
},

{
  title: "Let main run ahead of the release",
  level: "intermediate",
  task: [
    "Now make two commits on `main` that are not ready for the release. First",
    "create `src/export.py` with this text, and commit it:",
    "| def to_csv(results):",
    "|     return \",\".join(str(r) for r in results)",
    "Then add a line about the CSV export at the end of `README.md`, and commit",
    "that too. Which commits would the next promotion bring to `release`? Ask git",
    "for the list."
  ],
  solution: [
    "cat > src/export.py <<'EOF'",
    "def to_csv(results):",
    "    return \",\".join(str(r) for r in results)",
    "EOF",
    "git add src/export.py && git commit -m \"Add a CSV export\"",
    "",
    "printf '\\nResults can be exported as CSV.\\n' >> README.md",
    "git commit -am \"Announce the CSV export\"",
    "",
    "git log --oneline release..main",
    "# de3cc06 Announce the CSV export",
    "# a8fd19a Add a CSV export",
    "#   the range from act V: the commits that main has and release does not. A merge would",
    "#   bring exactly these two"
  ]
},

{
  title: "Copy one fix to the release, alone",
  level: "intermediate",
  task: [
    "There is a bug in the release: `success_rate([])` divides by zero, so a run",
    "without tasks stops with an error. In this team, every fix goes into `main`",
    "first. So correct the bug on `main`: add these two lines to `success_rate`,",
    "directly below the line in triple quotes, and commit with the message `Guard",
    "success_rate against an empty run`. (In a later step, you will search for",
    "this message.)",
    "|     if not results:",
    "|         return 0.0",
    "`release` needs this fix now, but the two commits from the previous step are",
    "not ready. So you cannot merge `main`, because a merge brings the fix",
    "together with all commits before it. Copy the fix with `git cherry-pick`",
    "instead: it makes a new commit with the same change on the branch that you",
    "are on. Create a branch `hotfix/empty-run` from `release`, and copy the fix",
    "onto it. Use the flag `-x`, which writes the hash of the original commit",
    "into the message of the copy. Then read this message. Merge",
    "`hotfix/empty-run` into `release` with a merge commit, and delete",
    "`hotfix/empty-run`. At the end, switch to `main`, and ask for the list from",
    "the previous step again. Why is your fix from `main` in this list, although",
    "`release` now has the same change?"
  ],
  solution: [
    "# edit src/report.py so that success_rate reads:",
    "#     \"\"\"Share of tasks that returned a true value.\"\"\"",
    "#     if not results:",
    "#         return 0.0",
    "#     return sum(1 for r in results if r) / len(results)",
    "git commit -am \"Guard success_rate against an empty run\"",
    "git log --oneline -1           # the hash of the fix: you need it for the copy",
    "",
    "git switch -c hotfix/empty-run release",
    "git cherry-pick -x <the-fix-hash>    # write your hash in place of <the-fix-hash>",
    "git log -1 --format=%B",
    "# Guard success_rate against an empty run",
    "#",
    "# (cherry picked from commit 9550b19eba7071db57499681339db7eb6fcef120)",
    "#   -x added the last line. The copy is a new commit with a new hash, and only this line",
    "#   says which commit it comes from",
    "",
    "git switch release",
    "git merge --no-ff hotfix/empty-run -m \"Merge hotfix/empty-run\"",
    "git branch -d hotfix/empty-run",
    "git switch main",
    "",
    "git log --oneline release..main",
    "# 9550b19 Guard success_rate against an empty run",
    "# de3cc06 Announce the CSV export",
    "# a8fd19a Add a CSV export",
    "#   A range compares commits, and release does not have the commit 9550b19. The same change",
    "#   is on release, but in another commit: the copy"
  ]
},

{
  title: "Ask what the next promotion really brings",
  level: "intermediate",
  task: [
    "The list from the previous step has three commits, but `release` already has",
    "the change of one of them. `git cherry release main` shows which commit: it",
    "lists the commits that `main` has and `release` does not, and it compares",
    "their changes with the changes on `release`. Run it with `-v`, which adds",
    "the messages. What do the plus and the minus mean? Then compare two diffs,",
    "both with `--stat`, which prints only a list of the changed files. `git diff",
    "release...main`, with three dots, shows what `main` has changed since the",
    "merge base, the newest commit that both branches have. `git diff release",
    "main` compares the two branches as they are now. Which of the two diffs",
    "lists `src/report.py`, the file with the fix, and why?"
  ],
  solution: [
    "git cherry -v release main     # -v adds the message of each commit",
    "# + a8fd19a… Add a CSV export",
    "# + de3cc06… Announce the CSV export",
    "# - 9550b19… Guard success_rate against an empty run",
    "#   plus: release does not have this change yet",
    "#   minus: release already has this change, in another commit",
    "",
    "git diff --stat release...main",
    "#  README.md     | 2 ++",
    "#  src/export.py | 2 ++",
    "#  src/report.py | 2 ++        ← main has added the fix since the merge base",
    "",
    "git diff --stat release main",
    "#  README.md     | 2 ++",
    "#  src/export.py | 2 ++        ← no src/report.py: it is the same on both branches"
  ]
},

{
  title: "Promote again, and watch the copy meet its original",
  level: "intermediate",
  task: [
    "The two commits for the CSV export are ready now, so you can promote `main`.",
    "This merge also brings your fix commit from `main`, and `release` already",
    "has a copy of it. Will there be a conflict? Decide before you merge. Then",
    "promote `main` into `release`, as in the first step of this act. How many",
    "lines of `src/report.py` contain `if not results` now? (`grep -c` counts",
    "these lines.) And how many commits have `empty run` in their message? (`git",
    "log --all --grep` searches the messages of all branches.) At the end, switch",
    "back to `main`."
  ],
  solution: [
    "git switch release",
    "git merge --no-ff main -m \"Promote main to release\"",
    "# Merge made by the 'ort' strategy.",
    "#  README.md     | 2 ++",
    "#  src/export.py | 2 ++",
    "#   There is no conflict, and src/report.py is not in the list. Since the merge base, both",
    "#   branches have made the same change there, and a merge takes the same change only once",
    "",
    "grep -c 'if not results' src/report.py     # 1",
    "git log --oneline --all --grep='empty run'",
    "# 9550b19 Guard success_rate against an empty run",
    "# d278e37 Guard success_rate against an empty run",
    "#   two commits with the same change, and both are in the history of release now",
    "",
    "git switch main"
  ]
},

{
  title: "Watch a revert stay behind",
  task: [
    "There is a second bug: for one task, `summary` returns `1 tasks`. Correct it",
    "on `main`: write these two lines in place of the `return` line of `summary`,",
    "and commit.",
    "|     noun = \"task\" if len(results) == 1 else \"tasks\"",
    "|     return f\"{len(results)} {noun}, {success_rate(results):.0%} succeeded\"",
    "Copy this fix to `release` as you copied the first fix, on a branch",
    "`hotfix/one-task`. Then your team decides against this fix: another program",
    "reads this text, so the text has to stay as it was before. Switch to `main`,",
    "revert the fix there, and promote `main` into `release`. Now compare",
    "`src/report.py` on the two branches. Did the revert reach `release`? Find",
    "the copy of the fix on `release`, and revert that copy too. At the end,",
    "switch back to `main`."
  ],
  solution: [
    "# edit src/report.py: those two lines replace summary's return",
    "git commit -am \"Say 1 task, not 1 tasks\"",
    "",
    "git switch -c hotfix/one-task release",
    "git cherry-pick -x main        # the name of a branch means its newest commit, here the fix",
    "git switch release",
    "git merge --no-ff hotfix/one-task -m \"Merge hotfix/one-task\"",
    "git branch -d hotfix/one-task",
    "",
    "git switch main",
    "git revert --no-edit HEAD",
    "",
    "git switch release",
    "git merge --no-ff main -m \"Promote main to release\"",
    "# Merge made by the 'ort' strategy.",
    "#   There is no list of files, because this merge changed nothing on release. Since the",
    "#   merge base, main has made the fix and undone it again, so for the merge, main has no",
    "#   change. Only release has a change, the copy of the fix, and the merge keeps it",
    "",
    "git diff main release -- src/report.py",
    "# -    return f\"{len(results)} tasks, {success_rate(results):.0%} succeeded\"",
    "# +    noun = \"task\" if len(results) == 1 else \"tasks\"",
    "# +    return f\"{len(results)} {noun}, {success_rate(results):.0%} succeeded\"",
    "#   the revert did not reach the copy, and git did not warn you",
    "",
    "git log --oneline --no-merges main..release",
    "# fce0adb Say 1 task, not 1 tasks",
    "# d278e37 Guard success_rate against an empty run",
    "#   the commits that only release has, without the merge commits: the two copies",
    "git revert --no-edit fce0adb                 # write your hash in place of fce0adb",
    "git diff main release -- src/report.py       # no output: the file is the same on both",
    "",
    "git switch main"
  ]
},

{
  title: "Fix once, and merge the fix into both",
  task: [
    "You have copied two fixes. The third fix will reach both branches as the",
    "same commit. First add another function that is not ready for the release,",
    "at the end of `src/export.py` on `main`, and commit it:",
    "| def to_tsv(results):",
    "|     return \"\\t\".join(str(r) for r in results)",
    "Now the third bug: `summary` rounds 99.6% to 100%. Create a branch",
    "`fix/precision` at the merge base of `main` and `release` (`git merge-base",
    "main release` prints its hash), and switch to it. In `summary`, write `.1%`",
    "in place of `.0%`, so that the text has one decimal place, and commit. Merge",
    "`fix/precision` into `main`, and then into `release`, both times with a",
    "merge commit. Delete `fix/precision`, and switch to `main`. Which commits",
    "would the next promotion bring? And which commit is the merge base now?"
  ],
  solution: [
    "cat >> src/export.py <<'EOF'",
    "",
    "",
    "def to_tsv(results):",
    "    return \"\\t\".join(str(r) for r in results)",
    "EOF",
    "git commit -am \"Add a TSV export\"",
    "",
    "git switch -c fix/precision $(git merge-base main release)",
    "#   Both branches already have everything up to the merge base, so this branch brings only",
    "#   its own commit",
    "# edit src/report.py: {success_rate(results):.1%} in summary's return",
    "git commit -am \"Show the success rate to one decimal place\"",
    "",
    "git switch main",
    "git merge --no-ff fix/precision -m \"Merge fix/precision\"",
    "git switch release",
    "git merge --no-ff fix/precision -m \"Merge fix/precision\"",
    "git branch -d fix/precision",
    "git switch main",
    "",
    "git log --oneline release..main",
    "# ce73b55 Merge fix/precision",
    "# 09d6233 Add a TSV export",
    "#   the fix is not in the list, because release has the same commit",
    "",
    "git log --oneline -1 $(git merge-base main release)",
    "# a558363 Show the success rate to one decimal place",
    "#   The fix is the merge base now. So no promotion brings it again, and if you revert it on",
    "#   main, the next promotion brings the revert to release"
  ]
},

{
  title: "Move main up without leaving your branch",
  level: "intermediate",
  task: [
    "Git puts a new commit on the branch that you are on, and sometimes that is",
    "the wrong branch. Create a branch `docs/guide` from `main`, for a guide that",
    "you want to write, and switch to it. Before you start the guide, make two",
    "commits here that belong on `main`: one with a new file `CONTRIBUTING.md`,",
    "and one with a new file `.editorconfig`, each with any text. List the",
    "commits that `docs/guide` has and `main` does not. There are only these two,",
    "and no commit for the guide, so `main` can move up to them with a",
    "fast-forward. Do this with `git fetch`, without leaving `docs/guide`. `git",
    "fetch` brings commits from another repository. A dot in place of that",
    "repository's name means the repository that you are in. After the dot, write",
    "two branches as `source:target`. Git reads the branch `source`, and moves",
    "the branch `target` to the same commit. Check that `main` has moved, and",
    "that you are still on `docs/guide`. Then try two moves that git refuses, and",
    "read the errors: move `main` to the newest commit of `release`, and move",
    "`docs/guide` to the newest commit of `main`."
  ],
  solution: [
    "git switch -c docs/guide",
    "printf 'Open an issue before a large change.\\n' > CONTRIBUTING.md",
    "git add CONTRIBUTING.md && git commit -m \"Add a contributing note\"",
    "printf 'root = true\\n' > .editorconfig",
    "git add .editorconfig && git commit -m \"Add an editor config\"",
    "",
    "git log --oneline main..docs/guide",
    "# 602b51c Add an editor config",
    "# a3f9675 Add a contributing note",
    "",
    "git fetch . docs/guide:main",
    "# From .",
    "#    ce73b55..602b51c  docs/guide -> main",
    "#   Git reads docs/guide and moves main to the same commit. It copies nothing, and your",
    "#   index and your files do not change",
    "git log --oneline -1 main      # Add an editor config",
    "git status -sb                 # ## docs/guide",
    "",
    "git fetch . release:main",
    "#  ! [rejected] release    -> main  (non-fast-forward)",
    "#   release does not have the two commits that main has just got, so this move would remove",
    "#   them from main. Without --force, a fetch moves a branch only forward. git branch -f main",
    "#   release would do this move without a warning",
    "",
    "git fetch . main:docs/guide",
    "# fatal: refusing to fetch into branch 'refs/heads/docs/guide' checked out at ...",
    "#   you are on docs/guide, and your index and your files come from this branch, so a fetch",
    "#   cannot move it"
  ]
},

{
  title: "Move only the commits that belong on main",
  level: "intermediate",
  task: [
    "Now start the guide: commit a new file, `docs/guide.md`, on `docs/guide`.",
    "Then make two more commits here that belong on `main`: one with a new file",
    "`SECURITY.md`, and one with a new file `CHANGELOG.md`. List again the",
    "commits that `docs/guide` has and `main` does not. Why would the `git fetch`",
    "from the previous step be wrong now? In this list, which commit is directly",
    "below the two commits for `main`? Count back from `HEAD`: `HEAD~1` is the",
    "commit before `HEAD`. Now switch to `main`, and copy these two commits with",
    "one `git cherry-pick` and a range. Switch back to `docs/guide`, and remove",
    "the two original commits from this branch with `git reset --hard`. Then",
    "compare the newer of the two copies with its original commit: look at the",
    "hash and at both dates with `git log -1 --format=fuller`. The original",
    "commit is on no branch any more, so find it in the reflog of `docs/guide`.",
    "At the end, bring the guide to `main`: rebase `docs/guide` onto `main`, move",
    "`main` up to `docs/guide` as in the previous step, switch to `main`, and",
    "delete `docs/guide`."
  ],
  solution: [
    "mkdir docs",
    "printf 'How to run the task runner.\\n' > docs/guide.md",
    "git add docs/guide.md && git commit -m \"Start the guide\"",
    "printf 'Report a vulnerability by email.\\n' > SECURITY.md",
    "git add SECURITY.md && git commit -m \"Add a security note\"",
    "printf 'Unreleased: nothing yet.\\n' > CHANGELOG.md",
    "git add CHANGELOG.md && git commit -m \"Start a changelog\"",
    "",
    "git log --oneline main..docs/guide",
    "# e219653 Start a changelog",
    "# 8b5a8ff Add a security note",
    "# 34cc6e8 Start the guide",
    "#   The commit for the guide is below the two. A branch contains all commits before the one",
    "#   that it points to, so with that git fetch, the unfinished guide would be on main too",
    "",
    "git log --oneline -1 HEAD~2    # Start the guide",
    "#   HEAD is the newer commit of the two, HEAD~1 is the older one, and HEAD~2 is the commit",
    "#   below them",
    "",
    "git switch main",
    "git cherry-pick docs/guide~2..docs/guide",
    "#   A range leaves out its first commit, so git copies only the two, the older one first",
    "git switch docs/guide",
    "git reset --hard HEAD~2        # HEAD is now at 34cc6e8 Start the guide",
    "",
    "git log --oneline main..docs/guide     # only \"Start the guide\"",
    "git reflog -2 docs/guide",
    "# 34cc6e8 docs/guide@{0}: reset: moving to HEAD~2",
    "# e219653 docs/guide@{1}: commit: Start a changelog",
    "#   docs/guide@{1} is the commit where docs/guide was one move ago",
    "git log -1 --format=fuller docs/guide@{1}      # the original",
    "git log -1 --format=fuller main                # its copy",
    "#   The copy has a new hash, the same AuthorDate and a newer CommitDate, as after a rebase.",
    "#   The original is only in the reflog now, so a note that names its hash is out of date",
    "",
    "git rebase main",
    "git fetch . docs/guide:main",
    "git switch main",
    "git branch -d docs/guide",
    "git log --oneline -3",
    "# the guide is the newest commit, and the two copies are below it, in one straight line"
  ]
},

{
  title: "Reorder a branch so that main can take one commit",
  level: "intermediate",
  task: [
    "There is a second way to get a commit from your branch onto `main`: change",
    "the order of your commits, so that this commit is the oldest of them. Create",
    "a branch `docs/faq` from `main`, and make three commits on it, in this",
    "order, each with one new file: `docs/faq.md`, `docs/windows.md`, and",
    "`CODE_OF_CONDUCT.md`. The first two are not ready for `main`, but the third",
    "belongs there now. Then add a line to `docs/faq.md`, and do not commit it.",
    "Start an interactive rebase onto `main`. Git refuses, because you have an",
    "uncommitted change. Find the option in `git rebase -h` that stashes this",
    "change before the rebase and brings it back afterwards, and start again. In",
    "the list of commits, move the line of the commit with `CODE_OF_CONDUCT.md`",
    "to the top. Save, and close the editor. The commit with `CODE_OF_CONDUCT.md`",
    "is `HEAD~2` now, so `main` can move up to this commit with a fast-forward.",
    "`git fetch . HEAD~2:main` gives an error, because `git fetch` accepts only a",
    "name or a full hash as the source. `git push` accepts `HEAD~2` too, so use",
    "`git push` with the same dot and the same `HEAD~2:main`. That is all you",
    "need to know about `git push` for now. The rest is in act X. Check that",
    "`docs/faq` now has only two commits that `main` does not have, the first two",
    "that you made, and that your uncommitted line is still in `docs/faq.md`.",
    "Then commit this line."
  ],
  solution: [
    "git switch -c docs/faq",
    "printf 'Does it need a server? No.\\n' > docs/faq.md",
    "git add docs/faq.md && git commit -m \"Start the FAQ\"",
    "printf 'On Windows, use Git Bash.\\n' > docs/windows.md",
    "git add docs/windows.md && git commit -m \"Add a note for Windows\"",
    "printf 'Be kind.\\n' > CODE_OF_CONDUCT.md",
    "git add CODE_OF_CONDUCT.md && git commit -m \"Add a code of conduct\"",
    "printf 'Is it fast? Fast enough.\\n' >> docs/faq.md",
    "",
    "git rebase -i main",
    "# error: cannot rebase: You have unstaged changes.",
    "#   If the list opens and you do not see this error, the setting rebase.autoStash is on in",
    "#   your git config, and it adds --autostash to every rebase. Then do not run the next",
    "#   command, and edit the list as shown below that command",
    "git rebase -i --autostash main",
    "# The list starts with the oldest commit, so the line for the code of conduct is the last",
    "# pick line. Move this line to the top:",
    "#",
    "#   pick xxxxxxx # Add a code of conduct",
    "#   pick xxxxxxx # Start the FAQ",
    "#   pick xxxxxxx # Add a note for Windows",
    "#",
    "# Save, and close the editor. The three commits change different files, so the new order",
    "# causes no conflict. If commits change the same lines, or lines next to each other, git",
    "# stops with a conflict when you change their order",
    "",
    "git log --oneline main..docs/faq",
    "# 935772a Add a note for Windows",
    "# 3215965 Start the FAQ",
    "# 99d09f1 Add a code of conduct",
    "",
    "git push . HEAD~2:main",
    "# To .",
    "#    2f03775..99d09f1  HEAD~2 -> main",
    "#   A push moves a branch only forward too, unless you force it.",
    "#",
    "#   In this drawing, main was on C1. F1 and F2 are the two commits that are not ready, and",
    "#   C2 is the commit with the code of conduct:",
    "#",
    "#   before  C1 ── F1 ── F2 ── C2      ← docs/faq",
    "#           ↑ main",
    "#   after   C1 ── C2' ── F1' ── F2'   ← docs/faq",
    "#                 ↑ main",
    "",
    "git log --oneline main..docs/faq     # only the two commits that are not ready",
    "git status -sb                       # \" M docs/faq.md\": your line is still there",
    "git commit -am \"Answer a second question\"",
    "",
    "# Git has copied F1 and F2 too, so F1' and F2' have new hashes. If F1 and F2 are already on a",
    "# server, do the same as in the previous step: copy C2 onto main with git cherry-pick, and",
    "# then remove it from your branch with git reset --hard. Then F1 and F2 keep their hashes.",
    "# Commit or stash your changes before that, because git reset --hard deletes them"
  ]
},

{
  title: "Delete a line from the rebase list, then rescue the commit",
  level: "intermediate",
  task: [
    "You decide that the note for Windows was a mistake. Start an interactive",
    "rebase of `docs/faq` onto `main`, and delete the line of the commit with the",
    "note for Windows from the list. Save, and close the editor. What does git",
    "say about the missing commit? Is `docs/windows.md` still there? Then you",
    "decide that you want the note for Windows back. The commit with the note is",
    "on no branch any more. But the reflog of `docs/faq` still lists the commit",
    "where the branch was before the rebase. List the commits in the history of",
    "that old commit that `main` does not have. Then copy only the commit with",
    "the note for Windows onto `docs/faq`. Which other command would undo the",
    "whole rebase instead? At the end, move `main` up to `docs/faq` with `git",
    "fetch`, as before, switch to `main`, and delete `docs/faq`."
  ],
  solution: [
    "git rebase -i main",
    "# Delete the line \"pick xxxxxxx # Add a note for Windows\". Save, and close the editor:",
    "# Successfully rebased and updated refs/heads/docs/faq.",
    "#   Git does not mention the missing commit. A deleted line does the same as the word drop",
    "#   in place of pick: git leaves the commit out. If you want a warning, run git config",
    "#   rebase.missingCommitsCheck warn. Then git lists the commits whose lines you have deleted",
    "",
    "git log --oneline main..docs/faq",
    "# 8f8ce89 Answer a second question",
    "# 3215965 Start the FAQ",
    "#   \"Start the FAQ\" still has its old hash. \"Answer a second question\" came after the",
    "#   deleted commit, so git copied it, and the copy has a new hash",
    "ls docs                              # faq.md  guide.md: there is no windows.md",
    "",
    "git reflog -2 docs/faq",
    "# 8f8ce89 docs/faq@{0}: rebase (finish): refs/heads/docs/faq onto 99d09f1...",
    "# 7c1475f docs/faq@{1}: commit: Answer a second question",
    "#   The whole rebase is one line in this reflog, so docs/faq@{1} is the commit where the",
    "#   branch was before the rebase",
    "git log --oneline main..docs/faq@{1}",
    "# 7c1475f Answer a second question",
    "# 935772a Add a note for Windows",
    "# 3215965 Start the FAQ",
    "",
    "git cherry-pick docs/faq@{1}~1       # the parent of that commit: the note for Windows",
    "ls docs                              # faq.md  guide.md  windows.md",
    "#   In place of the cherry-pick, git reset --hard docs/faq@{1} would have undone the whole",
    "#   rebase. Now you would write docs/faq@{2}, because the cherry-pick has added a line to",
    "#   the reflog, and the number of each older line is one higher",
    "",
    "git fetch . docs/faq:main",
    "git switch main",
    "git branch -d docs/faq"
  ]
},

{ act: "IX — optional: under the branch names", optional: true },

{
  title: "Read a branch straight off the disk",
  level: "intermediate",
  task: [
    "A branch is only a name for a commit, and git usually saves each name in a",
    "small file. Such a name is called a *ref*. Print the file `.git/HEAD`, which",
    "says on which branch you are. Then print the file of `main`, in the",
    "directory `.git/refs/heads`. Compare the content of this file with the hash",
    "that `git rev-parse main` prints."
  ],
  solution: [
    "cat .git/HEAD                 # ref: refs/heads/main",
    "cat .git/refs/heads/main      # 40 characters: the hash of the newest commit on main",
    "git rev-parse main            # the same hash",
    "ls .git/refs/heads            # main  release: one file for each branch",
    "",
    "# If your repository has no such file, this is normal. git gc, the clean-up command of git, may",
    "# have moved the refs into one file, .git/packed-refs. Or your repository uses the newer format",
    "# reftable, which never saves one file for each ref. In such a repository, .git/HEAD always",
    "# contains ref: refs/heads/.invalid. git rev-parse --show-ref-format prints the format of your",
    "# repository"
  ]
},

{
  title: "Make a branch by writing its ref",
  task: [
    "If a branch is only a ref, you can create a branch without `git branch` and",
    "`git switch`. Git has *low-level commands*, small commands that the everyday",
    "commands are built from. One of them is `git update-ref`. You give it the",
    "full name of a ref and a commit, and it writes the ref. The full name of a",
    "branch starts with `refs/heads/`. Create a branch `scratch` at your current",
    "commit in this way, and check that `git branch` lists it. Then delete",
    "`scratch` with `git update-ref` too (`git update-ref -h` lists the options)."
  ],
  solution: [
    "git update-ref refs/heads/scratch HEAD",
    "git branch                    # main, release, scratch",
    "cat .git/refs/heads/scratch   # the same hash as main",
    "",
    "git update-ref -d refs/heads/scratch",
    "git branch                    # main, release",
    "",
    "# A low-level command does not stop you when you make a mistake. git update-ref refs/heads/main",
    "# <commit> moves main immediately. git branch main <commit> refuses:",
    "# fatal: a branch named 'main' already exists"
  ]
},

{
  title: "Leave commits where no branch command looks",
  task: [
    "Some AI agents in code editors save a commit after each chat turn (one",
    "question and its answer). Such a commit is a *checkpoint*, and it is on no",
    "branch. Git deletes commits that no ref leads to, so the agent creates a ref",
    "for each checkpoint, in a directory of its own. Make two such checkpoints,",
    "without `git commit` and `git switch`. The low-level command `git",
    "commit-tree` makes a commit from a tree (git's record of the files, see act",
    "IV), a parent (`-p`) and a message (`-m`), and prints the hash of the new",
    "commit. It does not create a ref, so write each ref with `git update-ref`,",
    "as in the previous step. The first checkpoint has the tree of HEAD, which",
    "you write as `\"HEAD^{tree}\"`, and HEAD as its parent. Its ref is",
    "`refs/agents/demo/checkpoints/turn/0`. The second checkpoint has the same",
    "tree, and the first checkpoint as its parent. Its ref is",
    "`refs/agents/demo/checkpoints/turn/1`. Which of these commands show the",
    "checkpoints: `git branch`, `git status`, `git log --oneline --graph --all`",
    "and `git for-each-ref`?"
  ],
  solution: [
    "C0=$(git commit-tree -p HEAD -m \"checkpoint turn 0\" \"HEAD^{tree}\")",
    "git update-ref refs/agents/demo/checkpoints/turn/0 $C0",
    "C1=$(git commit-tree -p $C0 -m \"checkpoint turn 1\" \"HEAD^{tree}\")",
    "git update-ref refs/agents/demo/checkpoints/turn/1 $C1",
    "#   C0=$(...) saves the hash that the command prints in a shell variable, and $C0 reads the",
    "#   variable. The quotes stop the shell from changing the ^ and the braces",
    "",
    "git branch                    # main, release: nothing new",
    "git status -sb                # ## main: nothing new",
    "git log --oneline --graph --all -3",
    "# * d4103d8 checkpoint turn 1",
    "# * 5f7e4d2 checkpoint turn 0",
    "#   The graph shows the checkpoints, but no name beside them, because no branch points to them.",
    "#   (Your hashes are different.)",
    "git for-each-ref --format='%(refname)'",
    "# refs/agents/demo/checkpoints/turn/0",
    "# refs/agents/demo/checkpoints/turn/1",
    "# refs/heads/main",
    "# refs/heads/release",
    "",
    "# --all starts at every ref, so the graph shows the checkpoints. git branch lists only the refs",
    "# in refs/heads/. The names in brackets beside a commit are called decorations. If you add",
    "# --clear-decorations, git log also prints the names of the two new refs"
  ]
},

{
  title: "Hide them from the graph, two ways",
  task: [
    "Draw the graph again, but without the checkpoints. There are two ways. You",
    "can leave out their directory with `--exclude='refs/agents/*'`, where `*`",
    "means any text. Or you can replace `--all` with the refs that you want to",
    "see: `--branches`, `--remotes`, `--tags` and `HEAD`. `--remotes` means the",
    "branches of a server, and `--tags` means fixed names for commits. You do not",
    "have any of them yet. Try both ways. Then make two mistakes on purpose:",
    "write `--exclude` after `--all`, and write `--exclude=refs/agents`, without",
    "`/*`. What does the graph show each time?"
  ],
  solution: [
    "git log --oneline --graph --exclude='refs/agents/*' --all -3",
    "git log --oneline --graph --branches --remotes --tags HEAD -3",
    "#   Neither graph shows the checkpoints. --remotes and --tags find nothing in this repository,",
    "#   and git prints no error",
    "",
    "git log --oneline --graph --all --exclude='refs/agents/*' -3",
    "#   The checkpoints are back. --exclude has an effect only on an option that comes after it,",
    "#   such as --all or --branches",
    "git log --oneline --graph --exclude=refs/agents --all -3",
    "#   The checkpoints are back again. Without the *, you name one ref, and there is no ref with",
    "#   the name refs/agents",
    "",
    "# In zsh, you need the quotes. Without them, zsh stops with \"no matches found\". Other shells",
    "# give the * to git"
  ]
},

{
  title: "Delete the folder, and watch the commits outlive it",
  task: [
    "`git rev-parse refs/agents/demo/checkpoints/turn/0` prints the hash of the",
    "first checkpoint. Save this hash in a shell variable, with",
    "`KEEP=$(<command>)`. Then delete all refs in `refs/agents/` with one",
    "command, and do not type their names. `git for-each-ref refs/agents/` lists",
    "only these refs. Do not leave out `refs/agents/`: without it, the list also",
    "has your branches, and you would delete them too. With `--format`, `git",
    "for-each-ref` can print lines such as `delete <ref>`. In the text after",
    "`--format`, `%(refname)` means the name of each ref. `git update-ref",
    "--stdin` reads such lines and deletes the refs. With `|`, you send the",
    "output of one command to another command. Check with `git cat-file -t $KEEP`",
    "that git still has the first checkpoint. The command prints `commit`, or an",
    "error if there is no such commit. Close your editor and every other program",
    "that could write to this repository. Then delete the checkpoint from the",
    "repository with `git gc --prune=now`, and check again."
  ],
  solution: [
    "KEEP=$(git rev-parse refs/agents/demo/checkpoints/turn/0)",
    "",
    "git for-each-ref --format='delete %(refname)' refs/agents | git update-ref --stdin",
    "#   git for-each-ref prints one line \"delete <ref>\" for each ref, and | sends the lines to",
    "#   git update-ref. refs/agents at the end limits the list to these refs. Without it, the",
    "#   command would delete main and release too",
    "git for-each-ref refs/agents  # no output: the refs are deleted",
    "git cat-file -t $KEEP         # commit: git still has it, although no ref leads to it",
    "",
    "# git gc deletes commits that no ref and no reflog leads to, when they are older than two weeks.",
    "# With --prune=now, it does not wait. Run this only when no other program is writing to the",
    "# repository, so close your editor first",
    "git gc --prune=now",
    "git cat-file -t $KEEP",
    "# fatal: git cat-file: could not get object info",
    "",
    "# No reflog had these commits, because HEAD never pointed to them, and git writes no reflog for",
    "# refs in a directory such as refs/agents/. git gc has also moved your branches into the file",
    "# .git/packed-refs, so cat .git/refs/heads/main now prints an error. The first step of this act",
    "# explains why"
  ]
},

{ act: "X — optional: working with a remote", optional: true },

{
  title: "Make a \"server\" on your own machine",
  level: "basics",
  task: [
    "Until now, you have worked in one repository. A *remote* is another copy of",
    "your repository, usually on a server. You can send commits to it and get",
    "commits from it. To practise, you do not need a server or an account: a",
    "directory on your own computer works in the same way. Next to your project,",
    "create a repository called `taskrunner-origin.git`, with `main` as its first",
    "branch. Make it *bare*: `git init -h` lists the flag. A bare repository has",
    "no working tree, only git's own data. That is right for a server, because",
    "nobody edits files there."
  ],
  solution: [
    "cd ..                                  # leave taskrunner",
    "git init --bare -b main taskrunner-origin.git",
    "# -b main sets the branch that a copy of this repository will start on. Without it,",
    "# the copy that you make two steps later could start on a branch that does not exist",
    "",
    "ls taskrunner-origin.git                # HEAD, config, objects/, refs/, but no src/",
    "cd taskrunner"
  ]
},

{
  title: "Connect and make the first push",
  level: "basics",
  task: [
    "In `taskrunner`, save the address of the bare repository with `git remote",
    "add`, under the usual name `origin`. The address is the path of its",
    "directory. From now on, the lab calls that repository *the server*. Then",
    "*push* `main` with `git push`: this sends your commits to the server and",
    "creates the branch there. In the same command, pair your `main` with the",
    "server's `main`, so that later you can push, and *pull* (get the server's",
    "commits), without naming a branch. The server's `main` is then the",
    "*upstream* of your `main`. `git push -h` lists the flag that sets the",
    "upstream. Finally, ask the server with `git ls-remote` which branches it",
    "has."
  ],
  solution: [
    "git remote add origin ../taskrunner-origin.git",
    "git remote -v                  # lists each remote with its address",
    "",
    "git push -u origin main",
    "# -u pairs your main with the server's main, which is now your main's upstream. Git",
    "# also says that your main tracks it. (A tracked file is something else.)",
    "# The push created origin/main in your repository: your own record of where the",
    "# server's main was at your last push or fetch. Git calls such a record a",
    "# remote-tracking branch. To fetch means to download commits, and you do it for the",
    "# first time later in this act",
    "",
    "git ls-remote origin           # asks the server for its refs",
    "                               # (a ref is a name for a commit, such as a branch)",
    "git status -sb                 # \"## main...origin/main\""
  ]
},

{
  title: "Clone it as if you were someone else",
  level: "basics",
  task: [
    "Now pretend that you are a colleague. Use `git clone` to make a new copy of",
    "the server's repository, in a directory called `colleague` next to the other",
    "two. The lab calls this copy *the clone*. This one command creates the",
    "repository, saves the server's address as `origin`, and downloads all the",
    "commits. A clone does not get your settings, so the name and email that you",
    "set in act I are missing. Give the clone a different name and email."
  ],
  solution: [
    "cd ..",
    "git clone taskrunner-origin.git colleague",
    "cd colleague",
    "",
    "git config user.name \"A Colleague\"",
    "git config user.email \"colleague@example.com\"",
    "# Without these two settings, git uses your --global name and email. If you have none,",
    "# git guesses them from your user name and your computer's name, or refuses to commit",
    "",
    "git log --oneline -5           # the whole history is here",
    "git remote -v                  # origin is already set",
    "git status -sb                 # main already has its upstream, origin/main"
  ]
},

{
  title: "Push a change from the clone",
  level: "basics",
  task: [
    "In the clone, add a line to `README.md`, commit it and push it. The server",
    "then has a commit that `taskrunner` does not have."
  ],
  solution: [
    "printf '\\nRun with: python -m taskrunner\\n' >> README.md",
    "git commit -am \"Document how to run it\"",
    "git push",
    "",
    "git log --oneline -2"
  ]
},

{
  title: "See what is incoming before you take it",
  level: "basics",
  task: [
    "Go back to `taskrunner`. Download the new commit with `git fetch`, which",
    "does not change your branch or your files. It only updates `origin/main`,",
    "your record of the server's `main`. List the commits that your `main` does",
    "not have yet: `git log A..B` prints the commits that B has and A does not.",
    "Then add them to your `main` with `git pull`, which fetches and then merges."
  ],
  solution: [
    "cd ../taskrunner",
    "",
    "git fetch                             # downloads commits to origin/main, not to main",
    "git status -sb                        # \"behind 1\"",
    "git log HEAD..origin/main --oneline   # one commit: the change from the clone",
    "",
    "git pull                              # fetches, then merges into your branch",
    "git log --oneline -2"
  ]
},

{
  title: "Push a new branch without retyping its name",
  level: "basics",
  task: [
    "Create a branch with a long name, `Component/feature/queue-metrics`, and",
    "switch to it. Add the line `METRICS = True` at the end of `src/runner.py`,",
    "commit it, and run `git push`. Git refuses, because the new branch has no",
    "*upstream*: it is not paired with a branch on the server. Push the branch",
    "again, with the flag from your first push that sets the upstream. Do not",
    "type the long name again: `HEAD` means the branch you are on."
  ],
  solution: [
    "git switch -c Component/feature/queue-metrics",
    "printf 'METRICS = True\\n' >> src/runner.py",
    "git commit -am \"Add metrics flag\"",
    "",
    "git push",
    "# fatal: The current branch ... has no upstream branch.",
    "",
    "git push -u origin HEAD        # HEAD means the branch you are on",
    "git push                       # from now on, this is enough"
  ]
},

{
  title: "Collide on the trunk, then recover",
  level: "basics",
  task: [
    "In the clone, commit a new file, `AUTHORS.md`, on `main` and push it. Then",
    "go to `taskrunner`. Do not pull. Change a different file there, and commit",
    "it on `main`. Try to push, and read the error. To get the clone's commit",
    "from the server, use `git pull`. Without a flag, it would stop and ask how",
    "to combine your `main` with the server's `main`. Use `git pull -h` to find",
    "the flag that rebases your commit onto the clone's commit, as in act V. Then",
    "push again."
  ],
  solution: [
    "cd ../colleague",
    "printf 'A Colleague\\n' > AUTHORS.md",
    "git add AUTHORS.md && git commit -m \"Add an authors file\"",
    "git push",
    "",
    "cd ../taskrunner",
    "git switch main",
    "printf '\\n## Status\\n\\nEarly days.\\n' >> README.md",
    "git commit -am \"Add status section\"",
    "",
    "git push",
    "# ! [rejected]  main -> main (fetch first)",
    "#   the server has a commit that you do not have",
    "",
    "git pull --rebase              # fetches, then puts your commit after the clone's",
    "git push",
    "",
    "# Your commit and the clone's commit changed different files, so there was no conflict.",
    "# The server refused the push only because your main and its main had diverged"
  ]
},

{
  title: "Rebase a pushed branch and push it again",
  level: "basics",
  task: [
    "Switch back to `Component/feature/queue-metrics` and rebase it onto your",
    "`main`, which has the new commits from the previous step. Then push it. The",
    "push is refused, because the hash of your commit has changed. So you need a",
    "*force-push*, which replaces the server's branch with yours. Use the safe",
    "form, `--force-with-lease`. What is dangerous about `--force`?"
  ],
  solution: [
    "git switch Component/feature/queue-metrics",
    "git rebase main                # replays your commit, which gets a new hash",
    "",
    "git push",
    "# ! [rejected] ... (non-fast-forward)",
    "#   the push would remove the old commit from the server's branch, so git refuses it",
    "",
    "git push --force-with-lease",
    "# This replaces the server's branch only if it is still where your record of it says.",
    "# If someone has pushed since your last fetch or push, git refuses with \"stale info\".",
    "# --force does not check this, so it can delete the commits of a colleague"
  ]
},

{
  title: "Follow the bad hint, and watch what it builds",
  level: "intermediate",
  task: [
    "First, the server's `main` needs one more commit. In the clone, on `main`,",
    "run `git pull`. Then add a line to `AUTHORS.md`, commit it, and push. In",
    "`taskrunner`, on the feature branch, fetch, rebase onto `origin/main`, and",
    "push. The push is rejected. Read the hint: it says that your branch is",
    "*behind*, and it suggests `git pull`. This time, do what the hint says, with",
    "`git pull --rebase`, and push again. Then list the commits that your branch",
    "has and `origin/main` does not. One of these commits does not belong on your",
    "branch."
  ],
  solution: [
    "cd ../colleague",
    "git pull                       # gets the last commit that you pushed from taskrunner.",
    "                               # Without this pull, the push below is rejected",
    "                               # (fetch first)",
    "printf 'A Second Colleague\\n' >> AUTHORS.md",
    "git commit -am \"Add a second author\"",
    "git push",
    "",
    "cd ../taskrunner",
    "git fetch",
    "git rebase origin/main         # replays your commit, which gets a new hash again",
    "",
    "git push",
    "# ! [rejected] ... (non-fast-forward)",
    "# hint: Updates were rejected because the tip of your current branch is behind",
    "# hint: its remote counterpart. If you want to integrate the remote changes,",
    "# hint: use 'git pull' before pushing again.",
    "#   This hint is wrong here. Git only sees that your branch and the server's branch",
    "#   have different commits. It cannot know that you rewrote yours",
    "",
    "git pull --rebase              # a mistake, made on purpose",
    "# warning: skipped previously applied commit ...",
    "#   The pull replays your branch on top of the old commit on the server's branch. That",
    "#   commit already has the change of your rebased commit, so git leaves your commit",
    "#   out. Git replays only the new commit from main",
    "",
    "git push                       # the server accepts this one",
    "",
    "git log --oneline origin/main..HEAD",
    "# The list has the clone's commit, \"Add a second author\", with a new hash. So a copy of",
    "# a commit from main is now on your branch"
  ]
},

{
  title: "Take the stray commit back out",
  level: "intermediate",
  task: [
    "Rebase the branch onto `origin/main` once more, and watch what git does with",
    "the copied commit. Check that the branch now adds only one commit to",
    "`origin/main`, your own. Then push. The push is rejected again, for the same",
    "reason as in the previous step. This time, give the right answer."
  ],
  solution: [
    "git rebase origin/main",
    "# warning: skipped previously applied commit ...",
    "#   A rebase also compares what the commits change. origin/main already has the change",
    "#   to AUTHORS.md, so git leaves the copy out and replays only your own commit",
    "",
    "git log --oneline origin/main..HEAD    # one commit: yours",
    "",
    "git push",
    "# ! [rejected]: the same words as before, and again because you rewrote your commit",
    "git push --force-with-lease",
    "",
    "# Use git pull after a rejected push when someone else has pushed new commits to the",
    "# same branch. After your own rebase, use --force-with-lease, and do not pull the branch"
  ]
},

{
  title: "Watch the force-push arrive",
  level: "intermediate",
  task: [
    "In the clone, fetch, and then switch to the feature branch. Use only its",
    "name, without `-c` and without `origin/`. Go back to `taskrunner`, change",
    "the message of the metrics commit, and force-push the branch. In the clone,",
    "fetch again. Look at the character in front of the line that git prints for",
    "this branch. Then run `git status`. You changed nothing in the clone. What",
    "does git say about the clone's branch?"
  ],
  solution: [
    "cd ../colleague",
    "git fetch                # gets the server's version of the feature branch",
    "git switch Component/feature/queue-metrics",
    "# Exactly one remote has a branch with this name. So git creates the local branch and",
    "# pairs it with the server's branch",
    "",
    "cd ../taskrunner",
    "git commit --amend -m \"Add a metrics toggle\"",
    "git push --force-with-lease",
    "",
    "cd ../colleague",
    "git fetch",
    "# + 4ed890d...9c1e07f Component/… -> origin/Component/…  (forced update)",
    "#   the + means that the update was not a fast-forward: someone rewrote the branch",
    "",
    "git status",
    "# \"Your branch and 'origin/Component/feature/queue-metrics' have",
    "#  diverged, and have 1 and 1 different commits each\", although you did",
    "#  nothing here. Git suggests git pull again. After the step \"Follow the bad",
    "#  hint\", you know what that does"
  ]
},

{
  title: "Sort your copy, then follow the rewrite",
  level: "intermediate",
  task: [
    "The clone's branch still has the old commit. Before you change anything,",
    "find out which commits on that branch are old versions of commits on the",
    "server, and which exist only in the clone. `git cherry`, from act VIII,",
    "tells you this for each commit. Then move the clone's branch to the server's",
    "version without losing work."
  ],
  solution: [
    "git cherry -v origin/Component/feature/queue-metrics",
    "# - 4ed890d… Add metrics flag",
    "#   The minus means that the rewritten branch already has this change, under a new",
    "#   hash. So this is an old version, and you do not need it. A plus would mean that",
    "#   only this clone has the change. Then you would run",
    "#   git rebase origin/Component/feature/queue-metrics, which keeps the + commits and",
    "#   leaves out the - commits",
    "",
    "git reset --hard origin/Component/feature/queue-metrics",
    "git status -sb           # the same as the server's branch again, and nothing is lost"
  ]
},

{
  title: "Force-push after a background fetch",
  level: "intermediate",
  task: [
    "In the clone, make one commit on `main` and one on the feature branch. On",
    "`main`, add a line at the end of `README.md`. On the feature branch, add a",
    "line at the end of `src/runner.py`. Then push both branches. In",
    "`taskrunner`, fetch, as some code editors do by themselves, and rebase the",
    "feature branch onto the new `origin/main`. Now ask git whether a force-push",
    "with only `--force-with-lease` would succeed. Use `--dry-run`, which shows",
    "what a push would do and pushes nothing. Add `--no-force-if-includes`, in",
    "case your config turns on the second check, `--force-if-includes`. Then push",
    "with both checks on: `--force-with-lease` and `--force-if-includes`. The",
    "second check also reads your reflog, git's own list of where your branch has",
    "pointed. Read why git refuses. Move your feature branch to the newest commit",
    "of the server's feature branch, rebase again, and repeat the push. At the",
    "end, update the local `main` in `taskrunner` too."
  ],
  solution: [
    "cd ../colleague",
    "git switch main",
    "printf '\\nIssues welcome.\\n' >> README.md",
    "git commit -am \"Invite issues\"",
    "git push",
    "git switch Component/feature/queue-metrics",
    "printf 'METRICS_EVERY = 60\\n' >> src/runner.py",
    "git commit -am \"Sample metrics every minute\"",
    "git push",
    "",
    "cd ../taskrunner",
    "git fetch                      # here you do what an editor may do by itself",
    "git rebase origin/main         # onto the new main, with a new hash again",
    "",
    "git push --dry-run --force-with-lease --no-force-if-includes",
    "# --no-force-if-includes turns the reflog check off, in case your config turns it on",
    "# + 6f265f6...89a09f1 Component/… -> Component/…  (forced update)",
    "#   The lease passes. It compares the server's branch with your record of it, and the",
    "#   fetch has moved that record to the clone's commit. Without --dry-run, that commit",
    "#   would now be gone from the server",
    "",
    "git push --force-with-lease --force-if-includes",
    "# ! [rejected] ... (remote ref updated since checkout)",
    "#   The reflog shows that the clone's commit was never in your branch: the fetch only",
    "#   updated your record. The hint suggests git pull again, and after your own rebase",
    "#   that would be the same mistake as in \"Follow the bad hint\"",
    "",
    "git log --oneline HEAD..origin/Component/feature/queue-metrics",
    "# 6f265f6 Sample metrics every minute    the clone's commit",
    "# e581bcb Add a metrics toggle           yours, before this rebase",
    "#   the two commits that a push with only the lease would have deleted",
    "",
    "git reset --hard origin/Component/feature/queue-metrics",
    "git rebase origin/main         # the same rebase, now with the clone's commit",
    "git push --force-with-lease --force-if-includes",
    "# + ... (forced update): after the reset, the clone's commit is in your reflog",
    "",
    "git switch main",
    "git pull                       # two commits from the clone: the second author and the",
    "                               # README line"
  ]
},

{
  title: "The fetch that fails over an unrelated branch",
  level: "intermediate",
  task: [
    "Give the server a branch that exists only for a short time. In `taskrunner`,",
    "create a branch `hotfix` at the newest commit of `main`, without switching",
    "to it, and push it. In the clone, fetch once, so that the clone has a record",
    "of it. In `taskrunner`, delete `hotfix` from the server, rename your local",
    "`hotfix` to `hotfix/typo`, and push `hotfix/typo`. (`git push -h` lists the",
    "flag that deletes, and `git branch -h` lists the flag that renames.) In the",
    "clone, fetch again, but turn *pruning* off for this one command, with `-c",
    "fetch.prune=false` before `fetch`. (Pruning deletes your records of branches",
    "that the server does not have any more.) Read the error. Which of the",
    "clone's records stops the fetch, and why? Delete that record by hand, with",
    "`git update-ref -d`. This command needs the full name of the record, which",
    "starts with `refs/remotes/`. Then fetch again. At the end, delete",
    "`hotfix/typo` from the server and from `taskrunner`."
  ],
  solution: [
    "cd ../taskrunner",
    "git branch hotfix main         # creates the branch and does not switch to it",
    "git push -u origin hotfix",
    "",
    "cd ../colleague",
    "git fetch                      # * [new branch]  hotfix -> origin/hotfix",
    "",
    "cd ../taskrunner",
    "git push origin --delete hotfix",
    "git branch -m hotfix hotfix/typo",
    "# You have to rename the branch, because hotfix and hotfix/typo cannot exist at the same",
    "# time. Git can store a branch as a file with the branch's name, and then hotfix would",
    "# have to be a file and a directory",
    "git push -u origin hotfix/typo",
    "",
    "cd ../colleague",
    "git -c fetch.prune=false fetch",
    "# error: some local refs could not be updated; try running",
    "#  'git remote prune origin' to remove any old, conflicting branches",
    "#  ! [new branch] hotfix/typo -> origin/hotfix/typo (unable to update local ref)",
    "# The clone's old record origin/hotfix is in the way of the new name. Git still updates",
    "# its other records. But the fetch ends with an error, so git pull stops here too, even",
    "# if you do not need that branch",
    "",
    "git update-ref -d refs/remotes/origin/hotfix",
    "# git update-ref -d deletes one ref. It needs the full name",
    "git fetch                      # * [new branch]  hotfix/typo: this works now",
    "# git fetch --prune deletes the old record and fetches in one command. With pruning on,",
    "# this error does not happen, so you turned it off above. The next step shows how to",
    "# turn it on for every fetch",
    "",
    "cd ../taskrunner",
    "git push origin --delete hotfix/typo",
    "git branch -D hotfix/typo",
    "# This deletes only the name. The commit is still there, because main points to it"
  ]
},

{
  title: "Tidy up the server",
  level: "basics",
  task: [
    "First run `git fetch` in the clone, so that the clone has a record of",
    "`Component/feature/queue-metrics`, the feature branch. Then go to",
    "`taskrunner`, merge the feature branch into `main` with a merge commit, as",
    "in act V, and push `main`. Delete the feature branch in `taskrunner` and on",
    "the server. `git push -h` lists the flag that deletes a branch on the",
    "server. The help text says `delete refs`: a branch is one kind of *ref*. The",
    "clone still has its record of the deleted branch. Fetch there once more,",
    "with the flag that also removes such records. `git fetch -h` lists the flag,",
    "and calls the records *remote-tracking branches*."
  ],
  solution: [
    "cd ../colleague",
    "git fetch",
    "git branch -r                  # lists the clone's records of the server's branches. One is",
    "                               # origin/Component/feature/queue-metrics",
    "",
    "cd ../taskrunner",
    "git switch main",
    "git merge --no-ff Component/feature/queue-metrics -m \"Merge queue metrics\"",
    "git push",
    "",
    "git branch -d Component/feature/queue-metrics",
    "git push origin --delete Component/feature/queue-metrics",
    "",
    "cd ../colleague",
    "git fetch --prune              # also removes the records of branches that the",
    "                               # server does not have any more",
    "git branch -r                  # only origin/main and origin/HEAD are left.",
    "                               # origin/HEAD records the server's default branch",
    "",
    "git config --global fetch.prune true   # optional: every fetch then does this"
  ]
},

{
  title: "Lose a merge to a pull, then put it back",
  level: "intermediate",
  task: [
    "Go back to `taskrunner`, create a branch `docs/usage` from `main`, and",
    "switch to it. Make two commits on it, each with one new file: `USAGE.md` and",
    "`FAQ.md`. Merge the branch into `main` with a merge commit, and write a",
    "message that describes the branch. Look at the graph, but do not push yet.",
    "Now run `git pull --rebase`. A `git pull` without a flag does the same when",
    "the setting `pull.rebase` is `true`, and so does the sync button in some",
    "editors. The server has nothing new for you. Push, and look at the graph",
    "again: what is missing? Find the missing commit in the reflog of `main`.",
    "Check that this commit has all commits of `origin/main` in its history, and",
    "then move your `main` back to it with `git reset --hard`. Before you push",
    "again, pull once more, this time with the value of `--rebase` that keeps",
    "merge commits (`git pull -h` lists the values). Then push, without force. At",
    "the end, delete `docs/usage`."
  ],
  solution: [
    "cd ../taskrunner",
    "git switch -c docs/usage",
    "printf 'Run it with python -m taskrunner.\\n' > USAGE.md",
    "git add USAGE.md && git commit -m \"Add a usage note\"",
    "printf 'How do I stop it? Press ctrl-c.\\n' > FAQ.md",
    "git add FAQ.md && git commit -m \"Start a FAQ\"",
    "",
    "git switch main",
    "git merge --no-ff docs/usage -m \"Merge the usage docs: how to run and stop it\"",
    "git log --oneline --graph -4",
    "",
    "git pull --rebase",
    "# Successfully rebased and updated refs/heads/main.",
    "#   The server had nothing new, but git ran a rebase, because there is a merge commit among",
    "#   the commits that you have not pushed. A rebase replays the commits one by one and leaves",
    "#   out merge commits. Without a merge commit, git would print \"Current branch main is up",
    "#   to date.\" and change nothing",
    "git push                       # the server accepts the push, and git does not warn you",
    "git log --oneline --graph -4",
    "#   The merge commit of docs/usage is missing. The merge commit of the metrics branch is",
    "#   still there, because the server already had it, so the pull did not replay it",
    "",
    "git reflog -2 main",
    "# 5d1c0fe main@{0}: pull --rebase (finish): refs/heads/main onto ...",
    "# 83b7a2c main@{1}: merge docs/usage: Merge made by the 'ort' strategy.",
    "git log --oneline main@{1}..origin/main",
    "#   No output: main@{1}, your main before the pull, has all commits of origin/main. So the",
    "#   server can accept main@{1} as a fast-forward",
    "",
    "git reset --hard main@{1}",
    "git status -sb                 # ahead 1: only the merge commit is not on the server",
    "git pull --rebase=merges       # git pull --rebase would leave the merge commit out again",
    "git log --oneline --graph -4   # the merge is still there",
    "git push",
    "",
    "git branch -d docs/usage",
    "",
    "# With git config --global pull.rebase merges, every git pull without a flag keeps merge",
    "# commits"
  ]
},

{
  title: "Tag a release, and send the tag to the server",
  level: "intermediate",
  task: [
    "In `taskrunner`, mark the newest commit of `main` as version 0.1.0 with a",
    "*tag*. A tag is a name for one commit. A branch moves when you commit on it,",
    "but a tag stays on its commit. Create an *annotated* tag with the name",
    "`v0.1.0` (`git tag -a`). An annotated tag also saves who created it, the",
    "date and a message. Then run `git push`, and list the branches and tags on",
    "the server with `git ls-remote origin`. Is your tag there? Now send the tag",
    "to the server too: `git push` takes the name of a tag in the same place as",
    "the name of a branch. Check again. At the end, make one more small commit,",
    "and run `git describe`. What do the three parts of its output mean?"
  ],
  solution: [
    "cd ../taskrunner",
    "",
    "git tag -a v0.1.0 -m \"First usable version\"",
    "git push",
    "# Everything up-to-date",
    "git ls-remote origin           # no line with refs/tags: git push does not send tags",
    "",
    "git push origin v0.1.0         # push the tag by its name",
    "git ls-remote origin           # refs/tags/v0.1.0: now the server has the tag",
    "",
    "printf '\\n## Ideas\\n' >> README.md",
    "git commit -am \"Start an ideas section\"",
    "git describe                   # v0.1.0-1-g…: the last tag, one commit after it, and the",
    "                               # short hash of your commit after the letter g",
    "",
    "# git describe uses only annotated tags. git tag v0.1.0, without -a and -m, makes a",
    "# lightweight tag, which is only a name. git describe uses such a tag only with --tags"
  ]
},

{
  title: "Clean up everything",
  level: "basics",
  task: [
    "The lab used three directories: `taskrunner`, `colleague` and",
    "`taskrunner-origin.git`. Go to the directory that contains them, and delete",
    "all three with `rm -rf`. This command deletes a directory and everything in",
    "it, and does not ask first. You cannot undo it, so check the three names",
    "before you press Enter."
  ],
  solution: [
    "cd ..",
    "rm -rf taskrunner colleague taskrunner-origin.git",
    "# rm -rf deletes the directories and everything in them, and you cannot undo it",
    "",
    "# The lab installed nothing. Outside these directories, it changed only your --global",
    "# config, if you chose to set something there. To look at that config:",
    "#   git config --global --edit"
  ]
}

];
