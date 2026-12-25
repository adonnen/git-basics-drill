# git drill

Flashcards and a lab for learning git, on one page:
[adonnen.github.io/git-basics-drill](https://adonnen.github.io/git-basics-drill/).
You do not need an account, and you can also use the page offline.

- **Flashcards** in groups, called stages, from your first commit to a release
- **A lab** with exercises, called steps, that you do in your own terminal
- **Links to the sources.** Every card links to a section of the book *Pro Git*.
  Many cards also link to the book *Git from the Bottom Up*, to git's manual, or
  to OpenSSH's manual

---

## Start in thirty seconds

Open
[adonnen.github.io/git-basics-drill](https://adonnen.github.io/git-basics-drill/).
There is nothing to install. The page saves your progress in your browser, and
writes a file to your computer only when you choose to save one.

If you are new to git, set the third switch at the top right to **basics**. Then
you see only the cards and steps that you need first, see [Levels](#levels).

For the lab, you need git and a terminal: Terminal on macOS or Linux, **Git
Bash** on Windows.

To use the page offline, copy this repository to your computer:

```bash
git clone https://github.com/adonnen/git-basics-drill.git
```

Then open the file `index.html` in your browser, for example with a double
click. Without git, press **Code → Download ZIP** on GitHub and unpack the ZIP
file. Keep `index.html` in the same place as the directories beside it, because
the page loads its styles and its texts from them.

The page works in Chrome, Edge, Firefox and Safari. Safari cannot always save
your progress in the browser. [Saving progress](#saving-progress) explains when.

---

## The two views

With the first switch at the top right, you choose between the cards and the
lab.

### Cards

![The cards view](docs/ui-cards.svg)

Read the question and answer it in your head. Then flip the card, compare your
answer with the card, and grade yourself honestly: **got it** or **again**.
After the last card, the page says how many cards you have to repeat, and a
button shows you only these cards.

If a lab step practises what the card asks, the answer ends with a note that
names the step. Click the note to open the step in the lab. To return, press
**back to the card** on the step, or the Back button of your browser.

There are two filters above the card, and you can use them together:

- **The keyword box** shows the cards that contain at least one of your words.
  For example, `rebase stash` shows the cards about rebase and the cards about
  stash. The number beside the box says how many cards you see now.
- **The stage buttons** show the cards of one stage, for example only the cards
  about merging, or the cards of all stages.

Below the card, there is one dot for each card that the filters show. A dot is
green for **got it** and red for **again**, and an orange ring marks the card
that you see now. Click a dot to go to its card.

**Keyboard**, in the cards view:

| key | what it does |
|---|---|
| `space` | flip the card |
| `←` `→` | go to the previous or next card |
| `g` | mark the card "got it" |
| `a` | mark the card "again" |
| `d` | open the details |
| `/` | go to the keyword box (`esc` empties it) |
| `s` | shuffle the deck |
| `l` | change the level: basics, intermediate, all |
| `t` | change the theme |
| `⌘/ctrl-s` | save your progress, also in the lab |

### The details pop-up

![The details pop-up](docs/ui-details.svg)

After you flip a card, press **details**. The pop-up explains the reasons for
the answer, and the exceptions. On many cards, it also draws the commits after
each command. Below the text, there is often a list of commands or a drawing,
and then the links to the sources.

### Lab

![A lab step](docs/ui-lab.svg)

In the lab, you do exercises in your own terminal, in a directory on your
computer. Each step has a task, which says what the result must be. You find the
commands that lead to this result. If you need a command that is new to you, the
task names it or says where git lists it. The solution is below the task, and is
blurred until you press **show solution** or click on the blurred text. When you
have finished a step, tick its **done** box.

You build one repository from nothing, in ten parts that are called acts. Acts
VI, IX and X are marked **optional**. If you skip them, the other acts still
work. In act X, a second repository on your computer is the server, so you can
practise `git push` and `git pull` without an account.

The files in the lab are a small Python program. No step runs the program, so
you do not need Python. You can also use files of your own. Some steps need
changes of a special kind, for example two changes that are far apart in one
file. In these steps, the task says so, and the solution explains why.

The round button at the right end of an act's heading hides the steps of the
act, and shows them again. The heading always says how many steps of the act you
have ticked. When you open the page again and continue, the steps of every
finished act are hidden.

In the lab, you create the directory `taskrunner`. In act X, you create two more
directories beside it: `taskrunner-origin.git` and `colleague`. In the last step
of act X, you delete all three. If you stop before that step, delete the
directories yourself.

---

## Levels

![The level switch](docs/ui-levels.svg)

There are three levels, and the third switch at the top right changes the level
of the cards and of the lab. When you open the page for the first time, the
level is **all**. It is for people who already know some git. If you are new to
git, start with **basics**.

- **basics** is the minimum that you need to work with git: create a repository,
  stage, commit, read the status, branch, merge, rebase, push and pull, and
  resolve one real conflict. It has 49 cards and 31 steps.
- **intermediate** has the basics, and what you need for everyday work.
- **all** has everything.

Every level also contains the lower levels.

Acts VI to IX have no basics steps, so the page hides them at that level. The
other acts keep their numbers: I, II, III, IV, V and X. Act X is marked
optional, but do it at the basics level too, because you learn to push and pull
there.

If you change the level, you lose nothing. The grades and ticks of hidden cards
and steps come back when you choose a higher level again.

---

## Saving progress

![The control block and the progress file](docs/ui-progress.svg)

Your browser saves your session all the time: each grade, each tick in the lab,
the theme and the level. So you can close the tab whenever you want. (There is
one exception for Safari, at the end of this section.) When you open the page
again, a panel asks what to do with the saved session:

![The session panel](docs/ui-session.svg)

- **resume** opens the saved session, at the first card without a grade. The key
  `enter` does the same.
- **new session** deletes the saved session and starts with an empty one.

The panel says how many cards and steps are in the saved session. You cannot use
the page behind the panel until you choose.

The session stays in this one browser. To use it in another browser or on
another computer, or to keep a copy, save it into a file:

- **save progress** writes to the file that you used last. The first time, it
  asks you for a file.
- **save as…** writes to another file. The old file does not change.
- **load progress…** reads a file. The session in this file replaces your
  current session.

In Chrome and Edge, the page writes to the same file every time. Firefox and
Safari do not allow this, so they download a new file each time. The content of
the file is the same in all browsers.

The page finds a card by its *stage* and its *question*, and a lab step by its
*title*. If a new version of the deck changes the stage or the question of a
card, you lose the grade of this card. If it changes the title of a step, you
lose the tick. All other changes keep your progress. After you load a file, the
page says how many grades are lost. If the page can use nothing in the file, it
does not load the file, and your current session stays.

Safari does not save anything in the browser for a page that you opened from
your disk. In that case, the session ends when you close the tab, so save the
session into a file. On the page at github.io, Safari saves the session. But if
you use Safari for about a week without a visit to the page, Safari deletes the
session. In Chrome, two copies of git drill that you open from your disk share
one session.

## Themes

There are three themes: **auto**, **light** and **dark**. Auto follows the
setting of your system. If your system changes to dark in the evening, the page
changes too. Press `t` to go to the next theme.

---

## Example aliases and settings

An *alias* is a short name for a git command. Some cards use an alias, such as
`git lg`, `git fixit` or `git nuke`, and the page shows it as a green button.
Click the button to see what the alias means and how to add it to your settings.
You can use every card without the aliases.

All aliases and settings that the cards mention are in
[`examples/gitconfig`](examples/gitconfig). Each of them has a comment that
explains it. To use some of them, open your own settings with `git config
--global --edit` and copy the lines that you want. These are good for a start:

```ini
[alias]
    lg  = log --all --oneline --graph --decorate   # the graph of all branches
    lgb = log --oneline --graph --decorate         # the graph of your branch
    s   = status -sb                               # a short status
    staged = diff --cached                         # what you are about to commit
    fixit  = commit --amend --no-edit              # add to the last commit

[pull]
    rebase = merges        # put your commits after the new ones from the server
[merge]
    conflictStyle = zdiff3 # also show the old text in a conflict (git 2.35+)
[rerere]
    enabled = true         # resolve the same conflict only once
[fetch]
    prune = true           # forget origin/… branches that the server has deleted
[push]
    autoSetupRemote = true # push a new branch without -u (git 2.37+)
```

Of these, `rerere` and `push.autoSetupRemote` save the most work, and you can
use both in every repository.

The file also has the alias `nuke`. This alias asks you first, and then deletes
everything that you have not committed, new files too. The settings for
submodules are in the file as comments. To use one, remove the `#` in front of
the setting and in front of its heading, such as `[submodule]`.

---

## Contributing

The cards and the lab steps are in the directory `data/`. To add a card or a
step, you do not have to change the program in `js/`.

```
git-basics-drill/
├── index.html          the page
├── css/drill.css       the styles
├── js/drill.js         the program
├── data/
│   ├── cards.js        the flashcards        ← add cards here
│   ├── lab.js          the lab steps         ← add steps here
│   ├── references.js   the sources and aliases that cards link to
│   └── version.js      "dev" here; the published page has the release tag
├── examples/gitconfig  the aliases and settings that the cards mention
├── tools/check.js      checks a change without a browser
├── docs/               the drawings in this README
└── .github/            the workflow that checks and publishes the page
```

### Adding a card

![Adding a card](docs/add-card.svg)

Open [`data/cards.js`](data/cards.js), find the stage, and copy a card. A card
is a block of text, so you do not need to know HTML or JavaScript:

```js
{
  stage:    "02 branching",
  level:    "intermediate",
  question: "How do you rename the branch that you are on?",
  answer: [
    "$ git branch -m <new-name>",
    "Git changes only the name in your repository."
  ],
  detail: [
    "If you have already pushed the branch, the server still has the old name.",
    "Push the new name, and then delete the old name on the server."
  ],
  figure: [
    "git push -u origin <new-name>",
    "git push origin --delete <old-name>"
  ],
  proGit:   "Git-Branching-Branch-Management"
},
```

**The text.** Write every line in `"double quotes"`, with a comma between two
lines. If you need a `"` inside a line, write `\"`. You can use five marks in
`question`, `answer`, `detail` and the tasks of the lab:

| you write | you get |
|---|---|
| `` `git status` `` | code |
| `*text*` | *italic*, for a new term where you explain it |
| `**text**` | **bold** |
| `$ git status` | a terminal block |
| `\| A ── B ── C` | a small drawing, shown exactly as you type it |

Several `$` lines after each other become one block. The same is true for `|`
lines. All other text is normal text. You can write `<` and `&` as they are.

**The drawings.** A drawing in `answer` is on the card. A drawing in `detail` is
between the sentences that explain it. The `figure` is below the text of the
pop-up. Draw at most 58 characters in a line of `detail`, and at most 75 in a
line of `figure`. A wider drawing gets a scrollbar.

**The stage.** Use the name of an existing stage, or write a new name. The page
then creates the new stage and its button.

**The level.** `level` is optional and can be `"basics"` or `"intermediate"`. A
card without a level is only in the full deck. So if you forget the level, a
beginner does not get a card that is too difficult. Two things must be true for
a basics card. People need it in their first month with git. And every term on
it is explained, on this card or on an earlier basics card. People often forget
to check the second one.

**The sources.** `proGit` is required. `bottomUp` and `manual` are optional. All
three contain a key, which is a short name for a section, and
[`data/references.js`](data/references.js) lists all the keys. Use `manual` for
a fact that is in neither book. Its key names a page of git's manual or of
OpenSSH's manual, and a place on that page. If the section that you need is not
in `data/references.js` yet, add it there first.

**The lab note.** `lab` is optional. It is the title of the lab step that
practises what the card asks, copied from [`data/lab.js`](data/lab.js). The step
must not have a higher level than the card, because a reader at the level of the
card would not see the step.

**An alias.** The list of aliases is at the end of
[`data/references.js`](data/references.js). If you write `` `git lg` `` or
another alias from this list, the page shows the alias as a button. To add an
alias to this list, copy its definition from
[`examples/gitconfig`](examples/gitconfig). [`tools/check.js`](tools/check.js)
fails when the two definitions are different.

When you are done, reload the page and **open the browser console** (F12, or
Cmd+Option+I on a Mac). Each time the page loads, it checks its data. The
console then says which card or step has a problem:

```
git drill found 2 problem(s) in the data files:
  cards.js, card 47 (06 conflicts): "detail" should be a list of lines in [ ]
  cards.js, card 47 (06 conflicts): "Git-Basics-Typo" is not in references.js
```

If the page shows no cards, a comma or a quote is usually missing. The console
says in which line.

### Adding a lab step

A lab step in [`data/lab.js`](data/lab.js) looks like a card:

```js
{
  title: "Delete the merged branch",
  level: "basics",
  task: [
    "Delete the branch `feature/queue`. Use the flag of `git branch` that refuses",
    "to delete a branch that is not merged. Then check that its commits are still",
    "in `main`."
  ],
  solution: [
    "git branch -d feature/queue",
    "git log --oneline       # the commits of the branch are still there"
  ]
},
```

The task says what the result must be, and does not show the complete command.
But it gives everything else that the reader needs, such as the names of
branches and files. If the step needs a command or a flag that no earlier step
has used, the task names it or says where git lists it. The page shows the
`solution` lines exactly as you type them.

People do the steps in order and in one repository. So before you add, move or
delete a step, look at the later steps of every level. Each of them must still
find the files, branches and commits that it needs. This is why some basics
steps only prepare a later step. For example, *Add the first real source file*
writes the two lines that have a conflict in act IV. `node tools/check.js`
cannot find a mistake of this kind. To find it, do the lab again.

The heading of an act is an entry with `act` and without a task. `optional:
true` marks the act as optional:

```js
{ act: "IV — divergence and a real conflict" },
{ act: "X — optional: working with a remote", optional: true },
```

The page numbers the steps itself, so you can insert or move a step. But do not
change the *title* of a step without a good reason: every reader loses the tick
for this step.

### Checking a change

```bash
node tools/check.js
```

The script needs only Node.js, and loads the page without a browser. It checks
the data files, the five marks, the aliases, the filters and the levels. It also
checks that progress is saved and loaded, and that the numbers of cards and
steps in this README are right. If something is wrong, it ends with the exit
code 1. The workflow that publishes the page runs the same script, so a version
that fails the check is never published.

To check the layout, the themes or the blurred solutions, open the page in a
browser.

### Style

All cards and steps should read as if one person had written them:

- **Simple English.** Many readers learn git in a second language. Write short
  sentences with common words, and put one idea into each sentence. Do not use
  idioms. Write the name of the branch, the commit or the file in place of "it"
  or "this one".
- **One question for each card.** If the answer needs two parts, make two cards.
- **A question from practice.** "You rebased, and the server rejects your push.
  Why?" is better than "What does `--force-with-lease` do?".
- **A short answer.** The reasons and the exceptions belong in the pop-up.
- **Known terms only.** A card uses only terms that an earlier card at the same
  or a lower level has explained. If there is no such card, the new card
  explains the term. The same is true for the steps of the lab. If a card needs
  something from a later stage, it says in one sentence what the reader needs to
  know now, and names the stage.
- **A figure with new information.** Show a graph, the states before and after a
  command, or a table. Do not repeat the answer.
- **The same symbols everywhere.** `C1` is a commit on `main`, `F1` a commit on
  a feature branch, `D1` on `dev`, `T1` from a teammate, and `M` is a merge
  commit. `F1'` is a copy of `F1`. `← main` is beside the commit that `main`
  points to, and `(HEAD)` is beside the name of the branch that you are on. Draw
  one picture for each command.
- **Real output.** Run every command before you write down what it prints.

**Write in your own words, and draw your own figures.** You may link to all the
sources, but you may not copy from them:

- *Pro Git* ([progit/progit2](https://github.com/progit/progit2)) has the
  licence CC BY-NC-SA 3.0. This licence is not compatible with the MIT licence
  of this repository. So do not copy or change the text or the figures of the
  book.
- *Git from the Bottom Up*
  ([jwiegley/git-from-the-bottom-up](https://github.com/jwiegley/git-from-the-bottom-up))
  has the licence CC BY 4.0. This licence allows a copy if you name the author.
  But then every fork would have to name the author too, so do not copy from
  this book either.
- git's manual ([git/git](https://github.com/git/git)) has the licence GPL-2.0,
  and OpenSSH's manual has licences of its own. Do not copy their sentences.

You may quote what git and SSH print.

---

## How it works

There is no build step: the browser loads the files as they are in this
repository. After you change a file, reload the page. The data files are scripts
for a reason. A browser does not let a page from your disk read other files on
its own, but the page can load scripts.

[`js/drill.js`](js/drill.js) has twelve sections, and the comment at its top
lists them. The cards, the stages and the steps are only in `data/`.

You can also show the page with a small web server:

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

### Publishing a copy

Every web server can show the page. This repository uses GitHub Pages. When
there is a push to `main`, the workflow
[`static.yml`](.github/workflows/static.yml) runs `tools/check.js`, writes the
name of the last release tag into [`data/version.js`](data/version.js), and
publishes the page. So the published page shows its version, for example
*release v1.2.0*, or *release v1.2.0+* when there are commits after the tag. To
publish a fork, choose *Settings → Pages → Source: GitHub Actions* in the fork.

---

## Credits

The cards link to these sources. All of them are free to read:

- **Pro Git** by Scott Chacon and Ben Straub: <https://git-scm.com/book/en/v2>
- **Git from the Bottom Up** by John Wiegley:
  <https://jwiegley.github.io/git-from-the-bottom-up/>
- **git's manual**: <https://git-scm.com/docs>
- **OpenSSH's manual**: <https://man.openbsd.org/ssh>

Read the books to learn git, and use the cards to find out what you remember. No
text and no figure in this repository is copied from these sources.

Many answers on Stack Overflow explain git with a small graph that is drawn
again after every command, for example [this answer about
rebase](https://stackoverflow.com/questions/44795166/git-rebase-strange-behavior).
The drawings in the pop-ups follow this idea. Thank you to everyone who has
explained git in this way. The examples in the drawings are new.

The author built this repository to learn the basics of git, and vibe-coded it
with Claude. The commit messages say so too. Every output in a lab step comes
from a real run of git. The outputs on the cards were checked by hand, so
mistakes are possible. If you find one, please open an issue.

---

## License

MIT, see [LICENSE](LICENSE). You can use and change git drill for any purpose,
including a commercial one. Every copy must keep the copyright notice and the
text of the licence.
