/* =============================================================================
   references.js: the two books and the two manuals a card can link to, and
   the aliases.

   A card names a section with a short key instead of a full URL, so the same
   section can be reused by many cards and fixed in one place if it moves.

   To add a section, put a new line in the right "sections" list, then use its
   key as a card's `proGit`, `bottomUp` or `manual` field. If a card names a
   key that is not here, the browser console says so on the next reload.

   ALIASES, at the foot of this file, is what makes `git lg` in a card's text
   into something you can click. Its expansions are copied from
   examples/gitconfig and `tools/check.js` fails if the two ever disagree.
   ============================================================================= */

const REFERENCES = {

  proGit: {
    base: "https://git-scm.com/book/en/v2/",
    sections: {
      "Appendix-A:-Git-in-Other-Environments-Graphical-Interfaces": "A1.1 — Graphical Interfaces",
      "Customizing-Git-Git-Configuration": "8.1 — Git Configuration",
      "Distributed-Git-Contributing-to-a-Project": "5.2 — Contributing to a Project",
      "Distributed-Git-Maintaining-a-Project": "5.3 — Maintaining a Project",
      "Getting-Started-First-Time-Git-Setup": "1.6 — First-Time Git Setup",
      "Getting-Started-Getting-Help": "1.7 — Getting Help",
      "Git-Basics-Getting-a-Git-Repository": "2.1 — Getting a Git Repository",
      "Git-Basics-Git-Aliases": "2.7 — Git Aliases",
      "Git-Basics-Recording-Changes-to-the-Repository": "2.2 — Recording Changes (Ignoring Files)",
      "Git-Basics-Tagging": "2.6 — Tagging",
      "Git-Basics-Undoing-Things": "2.4 — Undoing Things",
      "Git-Basics-Viewing-the-Commit-History": "2.3 — Viewing the Commit History",
      "Git-Basics-Working-with-Remotes": "2.5 — Working with Remotes",
      "Git-Branching-Basic-Branching-and-Merging": "3.2 — Basic Branching and Merging",
      "Git-Branching-Branch-Management": "3.3 — Branch Management",
      "Git-Branching-Branching-Workflows": "3.4 — Branching Workflows",
      "Git-Branching-Branches-in-a-Nutshell": "3.1 — Branches in a Nutshell",
      "Git-Branching-Rebasing": "3.6 — Rebasing",
      "Git-Branching-Remote-Branches": "3.5 — Remote Branches",
      "Git-Internals-Git-References": "10.3 — Git References",
      "Git-Internals-Maintenance-and-Data-Recovery": "10.7 — Maintenance and Data Recovery",
      "Git-Internals-The-Refspec": "10.5 — The Refspec",
      "Git-Tools-Advanced-Merging": "7.8 — Advanced Merging",
      "Git-Tools-Credential-Storage": "7.14 — Credential Storage",
      "Git-Tools-Debugging-with-Git": "7.10 — Debugging with Git",
      "Git-Tools-Interactive-Staging": "7.2 — Interactive Staging",
      "Git-Tools-Rerere": "7.9 — Rerere",
      "Git-Tools-Reset-Demystified": "7.7 — Reset Demystified",
      "Git-Tools-Revision-Selection": "7.1 — Revision Selection",
      "Git-Tools-Rewriting-History": "7.6 — Rewriting History",
      "Git-Tools-Searching": "7.5 — Searching",
      "Git-Tools-Stashing-and-Cleaning": "7.3 — Stashing and Cleaning",
      "Git-Tools-Submodules": "7.11 — Submodules",
      "Git-on-the-Server-Generating-Your-SSH-Public-Key": "4.3 — Generating Your SSH Public Key",
      "Git-on-the-Server-Getting-Git-on-a-Server": "4.2 — Getting Git on a Server"
    }
  },

  bottomUp: {
    base: "https://jwiegley.github.io/git-from-the-bottom-up/",
    sections: {
      "a-commit-by-any-other-name": { title: "A commit by any other name…", path: "1-Repository/6-a-commit-by-any-other-name.html" },
      "branching-and-the-power-of-rebase": { title: "Branching and the power of rebase", path: "1-Repository/7-branching-and-the-power-of-rebase.html" },
      "directory-content-tracking": { title: "Repository: Directory content tracking", path: "1-Repository/1-directory-content-tracking.html" },
      "doing-a-hard-reset": { title: "Doing a hard reset", path: "3-Reset/4-doing-a-hard-reset.html" },
      "doing-a-mixed-reset": { title: "Doing a mixed reset", path: "3-Reset/2-doing-a-mixed-reset.html" },
      "doing-a-soft-reset": { title: "Doing a soft reset", path: "3-Reset/3-doing-a-soft-reset.html" },
      "interactive-rebasing": { title: "Interactive rebasing", path: "1-Repository/8-interactive-rebasing.html" },
      "introduction": { title: "Introduction — glossary", path: "" },
      "meet-the-middle-man": { title: "The Index: Meet the middle man", path: "2-The-Index/1-meet-the-middle-man.html" },
      "stashing-and-the-reflog": { title: "Stashing and the reflog", path: "4-Stashing-and-the-reflog.html" },
      "the-beauty-of-commits": { title: "The beauty of commits", path: "1-Repository/5-the-beauty-of-commits.html" },
      "to-reset-or-not-to-reset": { title: "To reset, or not to reset", path: "3-Reset/1-to-reset-or-not-to-reset.html" }
    }
  },

  // git's own manual, for facts that are in neither book. A key is a page
  // name and the anchor git-scm.com gives the option on it. If the anchor
  // has moved, the link still opens the right page, just at the top. The
  // "name" stands in front of every link to this manual.
  manual: {
    name: "git manual",
    base: "https://git-scm.com/docs/",
    sections: {
      "git-add#Documentation/git-add.txt---resolved": "git add --resolved",
      "git-add#Documentation/git-add.txt---update": "git add -u",
      "git-blame#Documentation/git-blame.txt---ignore-revs-filefile": "git blame --ignore-revs-file",
      "git-branch#Documentation/git-branch.txt---unset-upstream": "git branch --unset-upstream",
      "git-checkout#DETACHED_HEAD": "git checkout: detached HEAD",
      "git-checkout#Documentation/git-checkout.txt---ours": "git checkout --ours",
      "git-cherry#_description": "git cherry",
      "git-cherry-pick#Documentation/git-cherry-pick.txt---no-commit": "git cherry-pick --no-commit",
      "git-cherry-pick#Documentation/git-cherry-pick.txt--x": "git cherry-pick -x",
      "git-cherry-pick#Documentation/git-cherry-pick.txt-commit": "git cherry-pick: commits and ranges",
      "git-cherry-pick#_sequencer_subcommands": "git cherry-pick --continue",
      "git-commit#Documentation/git-commit.txt---datedate": "git commit --date",
      "git-config#Documentation/git-config.txt---edit": "git config --edit",
      "git-config#Documentation/git-config.txt-diffcontext": "git config diff.context",
      "git-config#Documentation/git-config.txt-pushautoSetupRemote": "git config push.autoSetupRemote",
      "git-config#SCOPES": "git config: scopes",
      "git-describe#_description": "git describe",
      "git-fetch#Documentation/git-fetch.txt---prune": "git fetch --prune",
      "git-fetch#Documentation/git-fetch.txt-refspec": "git fetch: refspec",
      "git-fetch#_output": "git fetch: output",
      "git-for-each-ref#_description": "git for-each-ref",
      "git-init#Documentation/git-init.txt---bare": "git init --bare",
      "git-init#Documentation/git-init.txt--bbranch-name": "git init -b",
      "git-log#Documentation/git-log.txt---boundary": "git log --boundary",
      "git-log#Documentation/git-log.txt---excludeglob-pattern": "git log --exclude",
      "git-log#Documentation/git-log.txt---first-parent": "git log --first-parent",
      "git-log#Documentation/git-log.txt---full-history": "git log --full-history",
      "git-log#Documentation/git-log.txt---merges": "git log --merges",
      "git-log#Documentation/git-log.txt---sincedate": "git log --since",
      "git-ls-remote#_description": "git ls-remote",
      "git-merge#Documentation/git-merge.txt---allow-unrelated-histories": "git merge --allow-unrelated-histories",
      "git-merge#Documentation/git-merge.txt---ff-only": "git merge --ff-only",
      "git-merge#Documentation/git-merge.txt---no-ff": "git merge --no-ff",
      "git-merge#Documentation/git-merge.txt---squash": "git merge --squash",
      "git-merge-base#_description": "git merge-base",
      "git-merge-tree#OUTPUT": "git merge-tree",
      "git-mergetool#Documentation/git-mergetool.txt---tool-help": "git mergetool",
      "git-pull#Documentation/git-pull.txt---ff-only": "git pull --ff-only",
      "git-pull#Documentation/git-pull.txt---no-rebase": "git pull --no-rebase",
      "git-pull#Documentation/git-pull.txt---rebasetruemergesfalseinteractive": "git pull --rebase=merges",
      "git-push#Documentation/git-push.txt---follow-tags": "git push --follow-tags",
      "git-push#Documentation/git-push.txt---force-if-includes": "git push --force-if-includes",
      "git-push#Documentation/git-push.txt---force-with-lease": "git push --force-with-lease",
      "git-push#Documentation/git-push.txt-gitpushoriginHEAD": "git push origin HEAD",
      "git-rebase#Documentation/git-rebase.txt---autosquash": "git rebase --autosquash",
      "git-rebase#Documentation/git-rebase.txt---autostash": "git rebase --autostash",
      "git-rebase#Documentation/git-rebase.txt---continue": "git rebase --continue",
      "git-rebase#Documentation/git-rebase.txt---ontonewbase": "git rebase --onto",
      "git-rebase#Documentation/git-rebase.txt---reapply-cherry-picks": "git rebase --reapply-cherry-picks",
      "git-rebase#Documentation/git-rebase.txt---rebase-mergesrebase-cousinsno-rebase-cousins": "git rebase --rebase-merges",
      "git-rebase#Documentation/git-rebase.txt---skip": "git rebase --skip",
      "git-reflog#Documentation/git-reflog.txt---expiretime": "git reflog expire",
      "git-remote#Documentation/git-remote.txt-set-url": "git remote set-url",
      "git-replay#Documentation/git-replay.txt---ref-actionmode": "git replay --ref-action",
      "git-rerere#Documentation/git-rerere.txt-forgetpathspec": "git rerere forget",
      "git-restore#Documentation/git-restore.txt---sourcetree": "git restore --source",
      "git-revert#Documentation/git-revert.txt--mparent-number": "git revert -m",
      "git-revert#_examples": "git revert examples",
      "git-revert#_sequencer_subcommands": "git revert --continue",
      "git-stash#Documentation/git-stash.txt---patch": "git stash push -p",
      "git-stash#Documentation/git-stash.txt-show-u--include-untracked--only-untrackeddiff-optionsstash": "git stash show",
      "git-switch#Documentation/git-switch.txt---guess": "git switch --guess",
      "git-switch#Documentation/git-switch.txt---no-track": "git switch --no-track",
      "git-tag#_on_re_tagging": "git tag: on re-tagging",
      "git-update-ref#_description": "git update-ref",
      "git-worktree#Documentation/git-worktree.txt-addpathcommit-ish": "git worktree add",
      "gitglossary#def_pathspec": "gitglossary: pathspec",
      "gitrevisions#Documentation/gitrevisions.txt-ORIGHEAD": "gitrevisions: ORIG_HEAD",
      "gitrevisions#Documentation/gitrevisions.txt-branchnamepushegmasterpushp": "gitrevisions: @{push}",
      "gitworkflows#_merging_upwards": "gitworkflows: merging upwards"
    }
  },

  // OpenSSH's manual, for the cards on SSH keys. Its keys work like those of
  // git's manual, and a card names them in the same field, `manual`.
  openssh: {
    name: "OpenSSH manual",
    base: "https://man.openbsd.org/",
    sections: {
      "ssh#T": "ssh -T",
      "ssh-keygen#l": "ssh-keygen -l",
      "ssh-keygen#t": "ssh-keygen -t",
      "ssh_config#AddKeysToAgent": "ssh_config: AddKeysToAgent",
      "ssh_config#IdentitiesOnly": "ssh_config: IdentitiesOnly",
      "ssh_config#IdentityFile": "ssh_config: IdentityFile"
    }
  }

};


/* -----------------------------------------------------------------------------
   The aliases the cards mention.

   Write `git lg` in a card, between backticks, and it becomes a chip that opens
   what the alias expands to. Nothing else is needed: no field on the card, no
   second mark to remember. A name that is not listed here stays plain code, so
   `git status` is left alone.

   To add one: copy its definition out of examples/gitconfig, exactly as it
   stands there, and write a sentence saying what it does for you. The check script
   compares the two and fails on drift.
   -------------------------------------------------------------------------- */

const ALIASES = {

  lg: {
    expands: "log --all --oneline --graph --decorate",
    note: "The shape of the whole repository in one screen: every branch and every " +
          "tag, drawn as a graph. The one alias to learn first."
  },

  s: {
    expands: "status -sb",
    note: "Status without the tutorial: one line per file, plus a branch line at " +
          "the top saying how far ahead or behind you are."
  },

  fixit: {
    expands: "commit --amend --no-edit",
    note: "Folds whatever you have staged into the last commit and keeps its " +
          "message, so a forgotten file costs no “fix typo” commit."
  },

  recent: {
    expands: "branch --sort=-committerdate --format='%(HEAD) %(color:yellow)%(refname:short)%(color:reset) - %(color:dim)%(committerdate:relative)%(color:reset)'",
    note: "Your branches in the order you last touched them, each with how long " +
          "ago that was. Answers “what was I working on last week”."
  },

  first: {
    expands: "!f() { if [ \"$(git symbolic-ref --short -q HEAD)\" = main ]; then " +
             "git log --oneline --max-parents=0 HEAD; " +
             "else git log main..HEAD --oneline | tail -1; fi }; f",
    note: "The branch's own first commit: the oldest line of `ahead`. On " +
          "main, where that range is empty, it prints the root commit."
  },

  "nuke-preview": {
    expands: "!echo '── tracked changes that would be reset ──' && git diff --stat && echo '── untracked files that would be removed ──' && git clean -nd",
    note: "Shows exactly what a full reset would destroy, and destroys nothing. " +
          "Run it before the real thing, every time."
  },

  nuke: {
    expands: "!f() { echo 'This discards ALL uncommitted changes AND untracked files.'; " +
             "printf 'Are you sure? (y/N) '; read ans; if [ \"$ans\" = 'y' ] || [ \"$ans\" = 'Y' ]; " +
             "then git reset --hard HEAD && git clean -fd && echo 'Done.'; else echo 'Aborted.'; fi }; f",
    note: "Working tree back to HEAD and untracked files gone, after asking. It " +
          "asks because neither half can be recovered: no reflog returns " +
          "uncommitted work."
  }

};
