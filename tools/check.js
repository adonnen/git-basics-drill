#!/usr/bin/env node
/*
 * check.js — verify the page without opening a browser.
 *
 *     node tools/check.js
 *
 * The whole thing runs on a stock node install. It boots the real engine
 * against a small stand-in for the browser, so a change can be checked from a
 * terminal or in CI. It reports:
 *
 *   - syntax errors in any data file or in the engine
 *   - everything validateData() finds (missing fields, unknown reference keys,
 *     duplicate cards)
 *   - a smoke test of the parts most easily broken by an edit: rendering,
 *     stage filtering, keyword search, view switching, and the save/load round
 *     trip including a file written before the lab existed
 *   - a number in the README or in its sketches that does not match the data
 *
 * Exit code 0 means everything passed; 1 means something failed.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const GITCONFIG = path.join(ROOT, 'examples', 'gitconfig');
const SOURCES = [
  'data/references.js',
  'data/cards.js',
  'data/lab.js',
  'js/drill.js'
];

/* ------------------------------------------------------------------ report */

const failures = [];
const pass = message => console.log('  ok    ' + message);
const fail = message => { failures.push(message); console.log('  FAIL  ' + message); };
const check = (condition, message) => condition ? pass(message) : fail(message);

/* ------------------------------------------------- a stand-in for the DOM
   Only what the engine touches: enough to build elements, set classes and
   read them back. Nothing is rendered; this checks behaviour only. */

function makeElement(tag = 'div') {
  const classes = new Set();
  // Like a real page, a node has one parent at most: adding it moves it there.
  const adopt = (parent, nodes) => nodes.forEach(n => { n.remove?.(); n.parent = parent; });
  return {
    tagName: String(tag).toUpperCase(),
    children: [], dataset: {}, style: {},
    className: '', textContent: '', innerHTML: '',
    hidden: false, files: [], type: '', checked: false, value: '',
    classList: {
      add:      (...names) => names.forEach(n => classes.add(n)),
      remove:   (...names) => names.forEach(n => classes.delete(n)),
      contains: name => classes.has(name),
      toggle(name, force) {
        const on = force === undefined ? !classes.has(name) : !!force;
        on ? classes.add(name) : classes.delete(name);
        return on;
      }
    },
    append(...nodes) { adopt(this, nodes); this.children.push(...nodes); },
    appendChild(node) { this.append(node); return node; },
    prepend(...nodes) { adopt(this, nodes); this.children.unshift(...nodes); },
    replaceChildren(...nodes) { this.children = []; this.append(...nodes); },
    remove() {
      if (this.parent) this.parent.children = this.parent.children.filter(n => n !== this);
      this.parent = null;
    },
    querySelectorAll(selector) {
      const wanted = selector.replace('.', '');
      const found = [];
      const walk = node => {
        if (String(node.className).split(' ').includes(wanted)) found.push(node);
        (node.children || []).forEach(walk);
      };
      (this.children || []).forEach(walk);
      return found;
    },
    closest(selector) {
      const wanted = selector.replace('.', '');
      let node = this;
      while (node && !String(node.className).split(' ').includes(wanted)) node = node.parent;
      return node || null;
    },
    setAttribute() {}, getAttribute: () => null, focus() {}, blur() {}, click() {}
  };
}

const registry = {};
global.document = {
  documentElement: { dataset: {} },
  body: makeElement('body'),
  createElement: makeElement,
  createTextNode: text => ({ textContent: text }),
  getElementById: id => (registry[id] ||= makeElement(id === 'pInput' ? 'input' : 'div')),
  addEventListener() {}
};
global.window = { scrollY: 0, scrollTo(x, y) { this.scrollY = y; } };
global.matchMedia = () => ({ matches: false });

// Enough of the browser's history for the jump from a card to its lab step: a
// list of entries, and Back and Forward, which tell the engine where they went.
const entries = [null];
let entryAt = 0;
const travel = step => {
  if (!(entryAt + step in entries)) return;
  entryAt += step;
  window.onpopstate?.({ state: entries[entryAt] });
};
global.history = {
  get state() { return entries[entryAt]; },
  pushState(state) { entries.splice(++entryAt, Infinity, state); },
  replaceState(state) { entries[entryAt] = state; },
  back: () => travel(-1),
  forward: () => travel(1)
};

// Enough of localStorage for the session store: the engine probes it once at
// boot and falls back to files alone if it throws.
const cells = new Map();
global.localStorage = {
  getItem: key => (cells.has(key) ? cells.get(key) : null),
  setItem: (key, value) => cells.set(key, String(value)),
  removeItem: key => cells.delete(key)
};
global.URL = { createObjectURL: () => 'blob:', revokeObjectURL() {} };
global.Blob = class {};

// The overlays carry `hidden` in the markup; elements here start visible.
document.getElementById('gate').hidden = true;
document.getElementById('aliasPop').hidden = true;

// The two segmented switches need their buttons to exist before boot.
for (const [id, key, values] of [
  ['view',  'view',  ['cards', 'lab']],
  ['theme', 'theme', ['auto', 'light', 'dark']]
]) {
  const host = document.getElementById(id);
  values.forEach(value => {
    const button = makeElement('button');
    button.dataset[key] = value;
    host.children.push(button);
  });
}

/* ------------------------------------------------------------------- boot */

console.log('\nfiles');
const parts = [];
for (const file of SOURCES) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) { fail(file + ' is missing'); continue; }
  parts.push(fs.readFileSync(full, 'utf8'));
  pass(file);
}
if (failures.length) { console.log('\n' + failures.length + ' failure(s)\n'); process.exit(1); }

// index.html must reference exactly these files, or the browser sees something
// different from what this script just checked.
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const file of SOURCES) {
  check(html.includes('src="' + file + '"'), 'index.html loads ' + file);
}

const warnings = [];
const realWarn = console.warn;
console.warn = (...args) => warnings.push(args.join(' '));

// The probe runs inside the same scope as the engine, so it can see its
// internals — there are no exports to import.
const probe = `
globalThis.api = {
  DECK, CARDS, LAB, LAB_STEPS, STAGES, REFERENCES, el, grades, labDone,
  visible, applySearch, applyView, showSummary, restart,
  serialize, deserialize, applyTheme, renderLines, renderInline,
  remember, recall, forget, openGate, resumeSession, newSession, gateOpen, STORE_KEY,
  ALIASES, openAlias, closeAlias, aliasOpen, openDetails, closeDetails,
  LEVELS, applyLevel, setLevel, buildLab, labSteps, labProgressText, actGroups,
  drawCard, labStepFor, actOf, backButton,
  get flipped(){ return flipped; }, set flipped(v){ flipped = v; },
  get pos(){ return pos; }, set pos(v){ pos = v; },
  get view(){ return view; },
  get filter(){ return filter; }, set filter(v){ filter = v; },
  get theme(){ return theme; },
  get level(){ return level; }
};`;

try {
  (0, eval)(parts.join('\n;\n') + probe);
} catch (error) {
  console.warn = realWarn;
  console.log('\nengine failed to start:');
  console.log('  ' + error.message);
  process.exit(1);
}
console.warn = realWarn;
const api = globalThis.api;

/* ------------------------------------------------------------- validation */

console.log('\ncontent');
check(warnings.length === 0, 'validateData() reports no problems');
warnings.forEach(w => console.log('        ' + w));
check(api.DECK.length > 0, api.DECK.length + ' cards across ' + api.STAGES.length + ' stages');
check(api.LAB_STEPS.length > 0, api.LAB_STEPS.length + ' lab steps');

// Stage labels carry a two-digit prefix that fixes their order.
const unprefixed = api.STAGES.filter(s => !/^\d\d /.test(s));
check(unprefixed.length === 0, 'every stage label starts with a number' +
  (unprefixed.length ? ' — offenders: ' + unprefixed.join(', ') : ''));

// Two cards sharing a key would share one slot in a saved progress file.
const keys = new Set(api.DECK.map(c => c.key));
check(keys.size === api.DECK.length, 'every card has a distinct progress key');

const labKeys = new Set(api.LAB_STEPS.map(s => s.key));
check(labKeys.size === api.LAB_STEPS.length, 'every lab step has a distinct progress key');

/* --------------------------------------------------------------- aliases
   The pop-up quotes examples/gitconfig from a copy in references.js, because a
   page opened from disk cannot read the file itself. This is what stops the two
   from drifting: the definitions are parsed back out of the gitconfig and
   compared. Continuation lines are joined and runs of whitespace collapsed, so
   only the substance has to match, not the indentation. */

console.log('\naliases');

function parseGitconfigAliases(text) {
  const found = {};
  let inAliases = false, name = null, value = '';

  // git's own unquoting: a value wrapped in double quotes loses them, and the
  // backslashes that protected quotes inside it go with them.
  const commit = () => {
    if (name) {
      let text = value.replace(/\s+/g, ' ').trim();
      if (/^".*"$/.test(text)) text = text.slice(1, -1).replace(/\\(["\\])/g, '$1');
      found[name] = text;
    }
    name = null; value = '';
  };

  for (const raw of text.split('\n')) {
    const line = raw.replace(/\s+$/, '');
    if (/^\s*\[/.test(line)) { commit(); inAliases = /^\s*\[alias\]/.test(line); continue; }
    if (!inAliases) continue;

    if (name) {                                   // still inside a continued value
      value += ' ' + line.replace(/\\$/, '').trim();
      if (!/\\$/.test(line)) commit();
      continue;
    }
    if (/^\s*#/.test(line) || !line.trim()) continue;

    const match = line.match(/^\s*([\w-]+)\s*=\s*(.*)$/);
    if (!match) continue;
    name = match[1];
    value = match[2].replace(/\\$/, '');
    if (!/\\$/.test(line)) commit();
  }
  commit();
  return found;
}

const configured = parseGitconfigAliases(fs.readFileSync(GITCONFIG, 'utf8'));
check(Object.keys(configured).length > 10,
      Object.keys(configured).length + ' aliases read from examples/gitconfig');

for (const [name, alias] of Object.entries(api.ALIASES)) {
  const theirs = configured[name];
  const mine   = alias.expands.replace(/\s+/g, ' ').trim();
  if (theirs === undefined) { fail('references.js knows "' + name + '", examples/gitconfig does not'); continue; }
  check(theirs === mine, '"' + name + '" matches examples/gitconfig' +
    (theirs === mine ? '' : '\n        gitconfig: ' + theirs + '\n        references: ' + mine));
  check(typeof alias.note === 'string' && alias.note.length > 20, '"' + name + '" says what it is for');
}

// The chip is what makes an alias mention clickable, and it must not fire on
// ordinary commands that happen to be written the same way.
check(api.renderInline('run `git lg` often').includes('data-alias="lg"'), 'a known alias becomes a chip');
check(api.renderInline('run `git status` often').includes('<code>git status</code>'),
      'an ordinary command stays plain code');
check(!api.renderInline('`lg` alone').includes('data-alias'), 'a bare name is not a chip');

const chips = api.DECK.filter(c => (c.question + c.answer + c.detail).includes('data-alias')).length;
pass(chips + ' cards carry at least one alias chip');

// The other direction: a card naming an alias that examples/gitconfig defines
// but references.js has never heard of would quietly render as plain code, and
// the reader would be left to guess what the name meant.
const missed = new Set();
const everyLine = [...api.CARDS, ...api.LAB].flatMap(entry => Object.values(entry).flat())
  .filter(value => typeof value === 'string');
for (const line of everyLine) {
  for (const [, name] of line.matchAll(/`git ([\w-]+)`/g)) {
    if (configured[name] && !api.ALIASES[name]) missed.add(name);
  }
}
check(missed.size === 0, missed.size
  ? 'named in a card but missing from ALIASES in references.js: ' + [...missed].join(', ')
  : 'every alias a card names is in ALIASES, so every mention is clickable');

api.openAlias('nuke');
check(api.aliasOpen() && api.el.aTitle.textContent === 'git nuke', 'a chip opens the pop-up');
check(api.el.aHow.innerHTML.includes('shell alias'), 'a "!" alias sends the reader to the file');
api.openAlias('s');
check(api.el.aHow.innerHTML.includes("git config --global alias.s 'status -sb'"),
      'a plain alias comes with the command that installs it');
api.closeAlias();
check(!api.aliasOpen(), 'the pop-up closes');

/* ---------------------------------------------------------------- render */

console.log('\nrendering');
check(api.renderLines(['plain `code` here']).includes('<code>code</code>'), 'backticks become code');
check(api.renderLines(['**bold**']).includes('<b>bold</b>'), 'double asterisks become bold');
check(api.renderLines(['*italic*']).includes('<em>italic</em>'), 'single asterisks become italic');
check(api.renderLines(['$ git status']).includes('class="cmdline"'), '"$" lines become a terminal block');
check(api.renderLines(['| A ── B']).includes('class="drawing"'), '"|" lines become a drawing');
check(api.renderLines(['a < b & c']).includes('&lt;'), 'angle brackets and ampersands are escaped');
check((api.renderLines(['$ one', '$ two']).match(/cmdline/g) || []).length === 1,
      'consecutive "$" lines share one block');

const withDrawings = api.DECK.filter(c => c.answer.includes('class="drawing"')).length;
pass(withDrawings + ' cards show a drawing on the card itself');

/* ---------------------------------------------------------- lab footnotes
   A card can name the lab step that practises it. validateData() above has
   already refused a title that matches no step and a step above the card's
   level; this checks what the reader sees: a note on the answer side only,
   naming the act as well as the step, leading into the lab, and a way back to
   the same card from there. */

console.log('\nlab footnotes');
const noted = api.DECK.map((_, i) => i).filter(i => api.DECK[i].lab);
check(noted.length > 0, noted.length + ' cards name a lab step');

const showCard = (deckIndex, side) => {
  api.pos = api.visible().indexOf(deckIndex);
  api.flipped = side === 'answer';
  api.drawCard();
};
const firstNoted = noted[0];
const notedStep = api.labStepFor(api.DECK[firstNoted]);
showCard(firstNoted, 'question');
check(api.el.labNote.hidden, 'the question side shows no footnote');
showCard(firstNoted, 'answer');
check(!api.el.labNote.hidden && api.el.labNote.textContent.includes(notedStep.title),
      'the answer side names the step');
check(api.el.labNote.textContent.includes('act ' + api.actOf(notedStep).act.split(' ')[0] + ' '),
      'and the act it sits in');
showCard(api.visible().find(i => !api.DECK[i].lab), 'answer');
check(api.el.labNote.hidden, 'a card naming no step shows no footnote');

// The reader follows the note from a card part-way down the page, comes back by
// each of the three ways, and goes forward again.
const laterNoted = noted[5];
const laterStep  = api.labStepFor(api.DECK[laterNoted]);
const stepNode   = () => laterStep.box.closest('.step');
const follow     = () => api.el.labNote.onclick({ stopPropagation() {} });
const cameBack   = () => api.view === 'cards' && api.flipped && window.scrollY === 120 &&
                         api.DECK[api.visible()[api.pos]] === api.DECK[laterNoted];
showCard(laterNoted, 'answer');
window.scrollY = 120;

follow();
check(api.view === 'lab', 'the footnote leads into the lab');
check(stepNode().children[0] === api.backButton, 'the step starts with a button back to the card');
api.backButton.onclick();
check(cameBack(), 'the button returns to the same card, at the same place, its answer still up');
check(!stepNode().children.includes(api.backButton), 'and the button leaves the step');
history.forward();
check(api.view === 'lab' && stepNode().children[0] === api.backButton,
      "the browser's Forward opens the step again");
history.back();
check(cameBack(), "the browser's Back returns to the card");
follow();
api.el.view.children.find(b => b.dataset.view === 'cards').onclick();
check(cameBack() && history.state === null, 'the cards switch goes back the same way');

api.flipped = false;
api.pos = 0;

/* -------------------------------------------------------- details pop-up
   The fine print links every card to Pro Git, and to Git from the Bottom Up
   and a manual, git's or OpenSSH's, when the card names a section there. The
   manual link is the one most often absent, so both sides of it are checked. */

console.log('\ndetails pop-up');
for (const manual of [api.REFERENCES.manual, api.REFERENCES.openssh]) {
  const cited = api.visible().filter(i => manual.sections[api.DECK[i].manual]);
  check(cited.length > 0, cited.length + ' cards cite the ' + manual.name);
  if (!cited.length) continue;
  showCard(cited[0], 'answer');
  api.openDetails();
  check(!api.el.mLink3.hidden &&
        api.el.mLink3.href === manual.base + api.DECK[cited[0]].manual,
        'a card citing the ' + manual.name + ' links to its page and anchor');
  api.closeDetails();
}
showCard(api.visible().find(i => !api.DECK[i].manual), 'answer');
api.openDetails();
check(api.el.mLink3.hidden, 'a card citing no manual page shows no manual link');
api.closeDetails();
api.flipped = false;
api.pos = 0;

/* --------------------------------------------------------------- filters */

console.log('\nfilters');
const total = api.visible().length;
api.applySearch('rebase');
const rebase = api.visible().length;
api.applySearch('stash');
const stash = api.visible().length;
api.applySearch('rebase stash');
const either = api.visible().length;
check(rebase > 0 && stash > 0, 'keyword search finds cards');
check(either >= Math.max(rebase, stash), 'multiple keywords are OR-ed, not AND-ed');
api.applySearch('span');
check(api.visible().length < 5, 'markup is not searchable — "span" matches almost nothing');
api.applySearch('');
check(api.visible().length === total, 'clearing the search restores every card');

api.filter = api.STAGES[1];
const staged = api.visible().length;
check(staged > 0 && staged < total, 'the stage filter narrows the deck');
api.filter = 'all';

/* ---------------------------------------------------------------- levels
   The whole claim of the feature is set containment: basics inside
   intermediate inside all. That is checked directly rather than by counting,
   because counts can agree while membership is wrong. */

console.log('\nlevels');

const at = name => { api.applyLevel(name); return api.visible().slice(); };
const basicsCards = at('basics');
const midCards    = at('intermediate');
const allCards    = at('all');

check(allCards.length === total, 'the full deck is what "all" shows');
check(basicsCards.length > 0 && basicsCards.length < allCards.length,
  'basics narrows the deck — ' + basicsCards.length + ' of ' + allCards.length + ' cards');
check(basicsCards.every(i => midCards.includes(i)), 'every basics card is also in intermediate');
check(midCards.every(i => allCards.includes(i)), 'every intermediate card is also in the full deck');
check(basicsCards.every(i => api.DECK[i].level === 'basics'),
  'nothing above basics leaks into the basics deck');

// An untagged card belongs to the full deck only. That is the fail-safe
// direction and it has to stay that way: the alternative is a card nobody
// classified turning up in a beginner's first pass.
const untagged = api.DECK.filter(c => c.level === undefined);
check(untagged.length === 0 || !basicsCards.some(i => api.DECK[i].level === undefined),
  untagged.length + ' untagged cards, none of them shown at basics');

// The lab is the half that can break: its steps run in order, in one
// repository, so a level's steps have to remain a sequence someone can follow.
api.applyLevel('basics');
const basicsSteps = api.labSteps().length;
const emptyActs = api.actGroups.filter(g => g.boxes.length === 0).length;
check(emptyActs === 0, 'no act is drawn with nothing under it at basics');
check(basicsSteps > 0 && basicsSteps < api.LAB_STEPS.length,
  'basics narrows the lab — ' + basicsSteps + ' of ' + api.LAB_STEPS.length + ' steps');

// buildStep parks a checkbox on the entry; a rebuild at a narrower level must
// not leave excluded steps holding one that is no longer in the document.
const stale = api.LAB_STEPS.filter(s => s.box && api.labSteps().indexOf(s) === -1);
check(stale.length === 0, 'excluded steps keep no checkbox from the previous build');

check(api.labProgressText().includes('of ' + basicsSteps),
  'the step counter reports the level, not the whole lab');

api.applyLevel('all');
check(api.labSteps().length === api.LAB_STEPS.length, 'switching back restores every step');
check(api.visible().length === total, 'switching back restores every card');

/* ----------------------------------------------------------------- views */

console.log('\nviews');
api.applyView('lab');
check(!api.el.lab.hidden && api.el.stage.hidden, 'the lab view hides the deck');
check(api.el.filters.hidden, 'the deck filters hide with it');
api.showSummary();
api.applyView('cards');
check(!api.el.summary.hidden && api.el.stage.hidden, 'leaving and returning restores the summary');
api.restart(false);
check(!api.el.stage.hidden && api.el.summary.hidden, 'restart returns to the card');

/* --------------------------------------------------------------- storage */

console.log('\nprogress files');
api.grades.set(0, 'got');
api.grades.set(1, 'again');
api.labDone.add(api.LAB_STEPS[0].key);
api.applyTheme('light');

const saved = api.serialize();
api.grades.clear();
api.labDone.clear();
api.applyTheme('dark');
api.deserialize(saved);

check(api.grades.size === 2, 'card grades survive a save and load');
check(api.labDone.size === 1, 'lab ticks survive a save and load');
check(api.theme === 'light', 'the theme survives a save and load');
check(api.level === 'all', 'the level survives a save and load');

/* A file written at one level, opened at another. This is the case most likely
   to break later, because the fix for it is a non-change: the counts a progress
   file is measured against describe the whole lab, never the level's view of
   it. Narrow them and a file full of ticks above the current level restores
   nothing and reports itself as coming from an older deck. */
api.applyLevel('all');
api.grades.clear();
api.labDone.clear();
api.LAB_STEPS.forEach(step => api.labDone.add(step.key));   // every step ticked
api.DECK.forEach((_, i) => api.grades.set(i, 'got'));
const wideFile = api.serialize();

api.applyLevel('basics');
api.deserialize(wideFile);
check(!api.el.pStatus.className.includes('err'),
  'a file saved at "all" loads at basics without reporting a failure');
check(api.labDone.size === api.LAB_STEPS.length,
  'it keeps the ticks for steps this level does not show');
check(api.grades.size === api.DECK.length,
  'and the grades for cards this level does not show');
api.applyLevel('all');
api.grades.clear();
api.labDone.clear();
api.deserialize(saved);

const legacy = JSON.parse(saved);
delete legacy.lab;
api.labDone.clear();
api.labDone.add(api.LAB_STEPS[2].key);
api.deserialize(JSON.stringify(legacy));
check(api.labDone.size === 1, 'a file without lab data leaves lab ticks alone');

// A file whose keys belong to an older wording of the deck restores nothing.
// It must say so in the error colour rather than report a cheerful zero.
api.deserialize(JSON.stringify({
  app: 'git-drill', version: 1, marks: { kgonestale: 'got', kalsogone: 'again' }, lab: []
}));
check(api.el.pStatus.className.includes('err') &&
      api.el.pStatus.textContent.includes('older version of the deck'),
      'a file from an older deck reports a failure, not "restored 0 cards"');

api.deserialize('not json at all');
api.deserialize(JSON.stringify({ app: 'something-else' }));
pass('malformed input is rejected without throwing');

/* ------------------------------------------------------- the session store */

console.log('\nthe browser session');

// Everything that changes the session writes it; nothing needs an explicit save.
api.grades.clear();
api.labDone.clear();
api.grades.set(3, 'got');
api.applyTheme('dark');
check(cells.has(api.STORE_KEY), 'a change writes the session to the browser');

const kept = api.recall();
check(kept && Object.keys(kept.marks).length === 1 && kept.theme === 'dark',
      'the stored session holds the marks and the theme');

// The gate stands between a stored session and the page behind it.
api.grades.clear();
api.applyTheme('auto');
api.openGate(kept);
check(api.gateOpen(), 'a stored session raises the gate');
check(api.el.gSummary.innerHTML.includes('1 card graded'), 'the gate says what it is holding');

api.resumeSession();
check(!api.gateOpen() && api.grades.size === 1 && api.theme === 'dark',
      'resume closes the gate and takes the session back');

api.newSession();
check(!api.gateOpen() && api.grades.size === 0 && api.recall() !== null,
      'a new session starts clean and replaces what was stored');

// A file that matches nothing must leave the live session where it is.
api.grades.set(5, 'again');
api.deserialize(JSON.stringify({ app: 'git-drill', version: 1, marks: { kgonestale: 'got' }, lab: [] }));
check(api.grades.size === 1 && api.el.pStatus.className.includes('err'),
      'a load that matches nothing leaves the session alone');

/* ---------------------------------------------------------------- the README
   The README and its sketches name a few numbers. They are counted here from
   the data, so a new card or step cannot make them wrong without a notice. */

console.log('\nREADME');

const upTo = (list, ...levels) => list.filter(item => levels.includes(item.level || 'all')).length;
const counts = {};
for (const [name, levels] of [['basics', ['basics']], ['intermediate', ['basics', 'intermediate']],
                              ['all', ['basics', 'intermediate', 'all']]]) {
  counts[name] = { cards: upTo(api.DECK, ...levels), steps: upTo(api.LAB_STEPS, ...levels) };
}
const actSize = numeral => {
  const start = api.LAB.findIndex(entry => entry.act && entry.act.startsWith(numeral + ' '));
  const next  = api.LAB.findIndex((entry, i) => i > start && entry.act);
  return (next < 0 ? api.LAB.length : next) - start - 1;
};
const conflictStep =
  api.LAB_STEPS.findIndex(step => step.title === 'Trigger the conflict and read it') + 1;

// Every text here has to be in its file. Line breaks count as spaces.
const expectedTexts = {
  'README.md': [counts.basics.cards + ' cards and ' + counts.basics.steps + ' steps'],
  'docs/ui-levels.svg': Object.values(counts).map(n => n.cards + ' cards · ' + n.steps + ' steps'),
  'docs/ui-lab.svg': ['>' + conflictStep + '<', '/' + actSize('IV') + '<',
                      '>' + actSize('X') + '/' + actSize('X') + '<']
};
for (const [file, texts] of Object.entries(expectedTexts)) {
  const content = fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\s+/g, ' ');
  const missing = texts.filter(text => !content.includes(text));
  check(missing.length === 0, missing.length
    ? file + ' has an old number, it should say: ' + missing.join(' | ')
    : 'the numbers in ' + file + ' match the data');
}

/* ------------------------------------------------------------------- end */

console.log();
if (failures.length) {
  console.log(failures.length + ' failure(s):');
  failures.forEach(f => console.log('  - ' + f));
  console.log();
  process.exit(1);
}
console.log('all checks passed\n');
