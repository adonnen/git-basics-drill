/* =============================================================================
   drill.js — the engine.

   Reads three data files that index.html loads before it:
     references.js  REFERENCES   the books and manuals, and their sections
     cards.js       CARDS        the flashcards
     lab.js         LAB          the exercise

   Nothing here needs editing to add content: add cards to cards.js and steps
   to lab.js, and stages, counters and the progress graph follow by themselves.

   Sections
     B1  elements          B6  deck: cards
     B2  text rendering    B7  deck: details modal
     B3  helpers           B8  deck: summary
     B4  state             B9  lab
     B5  theme and views   B10 progress: this browser, and files
                           B11 validation
                           B12 wiring and boot
   ============================================================================= */

/* == B1. elements ========================================================= */

const $ = id => document.getElementById(id);

const el = {
  // header
  blurb:$('blurb'), view:$('view'), chips:$('chips'), theme:$('theme'), level:$('level'),
  filters:$('filters'), filterbar:$('filterbar'), search:$('search'),
  searchClear:$('searchClear'), searchCount:$('searchCount'),
  // progress files
  pLoad:$('pLoad'), pSave:$('pSave'), pSaveAs:$('pSaveAs'),
  pFile:$('pFile'), pStatus:$('pStatus'), pInput:$('pInput'),
  // the session gate, shown when this browser remembers a session
  gate:$('gate'), gSummary:$('gSummary'), gResume:$('gResume'), gFresh:$('gFresh'),
  head:$('pageHead'), body:$('pageBody'),   // made inert while the gate is up
  // cards view
  stage:$('stage'), summary:$('summary'), graph:$('graph'),
  pane:$('pane'), face:$('face'), eyebrow:$('eyebrow'), text:$('cardText'),
  path:$('cardPath'), count:$('cardCount'), hint:$('hint'), details:$('detailsBtn'),
  labNote:$('labNote'),
  // details modal
  backdrop:$('backdrop'), mStage:$('mStage'), mTitle:$('mTitle'), mText:$('mText'),
  mFigure:$('mFigure'), mLink1:$('mLink1'), mLink2:$('mLink2'), mLink3:$('mLink3'), mClose:$('mClose'),
  // alias pop-up
  aliasPop:$('aliasPop'), aTitle:$('aTitle'), aNote:$('aNote'),
  aExpands:$('aExpands'), aHow:$('aHow'), aClose:$('aClose'),
  // lab view
  lab:$('lab')
};


/* == B2. text rendering ===================================================
   The data files are written in plain text with four marks, so that editing
   a card needs no HTML. This turns that text into the HTML the page shows.

       `text`      code, in the accent colour
       *text*      italic
       **text**    bold
       $ command   a line starting with "$" becomes a terminal block
       | drawing   a line starting with "|" becomes a small figure, kept
                   exactly as typed

   Runs of "$" or "|" lines each become one block, wherever they appear.
   Everything else is escaped, so a card can contain < or & safely.
   ========================================================================== */

const escapeHtml = text => String(text)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Apply the inline marks to one run of prose. Bold before italic, since ** would
 * otherwise be read as two italic markers.
 *
 * A code span naming an alias — `git lg`, and nothing else in the sentence has
 * to change — becomes a chip that opens what it expands to. Names not in
 * ALIASES stay ordinary code, so `git status` is left as it was written.
 */
const renderInline = text => escapeHtml(text)
  .replace(/`([^`]+)`/g, (_, code) => {
    const name = code.startsWith('git ') ? code.slice(4) : '';
    return Object.hasOwn(ALIASES, name)
      ? '<button class="alias" type="button" data-alias="' + name +
        '" title="a git alias: click to see its definition">' + code + '</button>'
      : '<code>' + code + '</code>';
  })
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');

/**
 * Render an array of lines. Prose lines join into a paragraph; runs of "$" or
 * "|" lines each become one block, in the order they appear.
 */
function renderLines(lines){
  let html = '', prose = [], block = null, blockKind = null;

  const flushProse = () => {
    if(prose.length){ html += renderInline(prose.join(' ')); prose = []; }
  };
  const flushBlock = () => {
    if(!block) return;
    const cls = blockKind === '$' ? 'cmdline' : 'drawing';
    html += '<span class="' + cls + '">' + escapeHtml(block.join('\n')) + '</span>';
    block = null; blockKind = null;
  };
  const openBlock = (kind, text) => {
    flushProse();
    if(blockKind !== kind) flushBlock();
    blockKind = kind;
    (block ||= []).push(text);
  };

  for(const line of lines || []){
    // Strip the marker and one optional space after it.
    if(line[0] === '$' || line[0] === '|'){
      openBlock(line[0], line.slice(1).replace(/^ /, ''));
    } else {
      flushBlock();
      prose.push(line);
    }
  }
  flushProse();
  flushBlock();
  return html;
}

/* == B3. helpers ========================================================== */

/** FNV-1a — a short, stable key for any string. */
function hashKey(text){
  let h = 2166136261;
  for(let i = 0; i < text.length; i++){ h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 'k' + (h >>> 0).toString(36);
}

/** Create an element in one call: tag, class, and text or child nodes. */
function make(tag, className, content){
  const node = document.createElement(tag);
  if(className) node.className = className;
  if(typeof content === 'string') node.textContent = content;
  else if(Array.isArray(content)) node.append(...content);
  return node;
}

const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;


/* == B4. state ============================================================
   Cards and lab steps are identified by a hash of their own text, so saved
   progress survives the deck being edited or reordered.
   ========================================================================== */

/**
 * Turn each raw card from cards.js into the form the page uses: the text
 * rendered to HTML once, plus two derived values.
 *   key  identifies the card in a saved progress file. It is a hash of the
 *        card's own words, so reordering the deck never loses anyone's marks.
 *   hay  everything the keyword filter searches, lowercased once here rather
 *        than on every keystroke.
 */
const DECK = CARDS.map(card => ({
  stage:    card.stage,
  level:    card.level,
  question: renderInline(card.question),
  answer:   renderLines(card.answer),
  detail:   renderLines(card.detail),
  figure:   (card.figure || []).join('\n'),
  proGit:   card.proGit,
  bottomUp: card.bottomUp || null,
  manual:   card.manual || null,
  lab:      card.lab || null,
  key:      hashKey('card|' + card.stage + '|' + card.question),
  hay:      [card.stage, card.question, ...(card.answer || []),
             ...(card.detail || []), ...(card.figure || [])]
              .join(' ').toLowerCase()
}));

const STAGES    = [...new Set(DECK.map(card => card.stage))];
const LAB_STEPS = LAB.filter(entry => !entry.act);

/* The difficulty levels, in order, and cumulative: choosing one shows
   everything at or below it, which is what lets any single level stand on its
   own. Under that rule "advanced" and "all" would select the same set, so the
   switch offers three positions rather than four.

   A card or step carrying no level belongs to the full deck only. The absence
   is deliberate and it fails in the safe direction: something nobody
   classified stays out of the beginner's pass instead of ambushing them. */
const LEVELS = ['basics', 'intermediate', 'all'];
const RANK   = { basics:0, intermediate:1, all:2 };
const rankOf = item => RANK[item.level] ?? RANK.all;

LAB_STEPS.forEach(step => { step.key = hashKey('lab|' + step.title); });

/* A card can name the lab step that practises it. It names the step by title,
   as progress files do, so the link survives the lab being renumbered or
   reordered. */
const labStepFor = card =>
  card.lab ? LAB_STEPS.find(step => step.title === card.lab) : undefined;

/** The act a step belongs to: the nearest divider above it in lab.js. */
function actOf(step){
  for(let i = LAB.indexOf(step); i >= 0; i--) if(LAB[i].act) return LAB[i];
  return null;
}

let view      = 'cards';   // 'cards' | 'lab'
let deckPanel = 'stage';   // which cards-view panel is current: 'stage' | 'summary'
let theme     = 'auto';    // 'auto' | 'light' | 'dark'

const grades  = new Map(); // deck index -> 'got' | 'again'
const labDone = new Set(); // keys of completed lab steps

let order      = DECK.map((_, i) => i); // deck indices, in presentation order
let filter     = 'all';                 // active stage, or 'all'
let level      = 'all';                 // active difficulty, one of LEVELS
let terms      = [];                    // keyword filter, OR-ed together
let pos        = 0;                     // cursor within the visible list
let flipped    = false;                 // showing the answer?
let sequential = true;                  // order untouched -> draw stage gaps

/**
 * Does this card survive all three filters? The level must reach it, the stage
 * must match (or be 'all'), and at least one search term must appear somewhere
 * in the card — terms are OR-ed, so "rebase stash" shows cards about either.
 */
function keeps(deckIndex){
  const card = DECK[deckIndex];
  if(rankOf(card) > RANK[level]) return false;
  if(filter !== 'all' && card.stage !== filter) return false;
  if(terms.length && !terms.some(term => card.hay.includes(term))) return false;
  return true;
}

/** Deck indices currently on screen, after both filters. */
const visible = () => order.filter(keeps);
/** The card under the cursor, or undefined if the filter matched nothing. */
const current = () => DECK[visible()[pos]];


/* == B5. theme and views ==================================================
   The theme rides in the progress file rather than browser storage, so the
   page keeps no state of its own between sessions.
   ========================================================================== */

function applyTheme(next){
  theme = ['auto','light','dark'].includes(next) ? next : 'auto';
  document.documentElement.dataset.theme = theme;
  for(const b of el.theme.children) b.classList.toggle('on', b.dataset.theme === theme);
  remember();
}

/** auto -> light -> dark -> auto, for the keyboard shortcut. */
const cycleTheme = () => applyTheme({ auto:'light', light:'dark', dark:'auto' }[theme]);

/**
 * Set the level and light the right button, and nothing else. Kept separate
 * from applyLevel because boot and a loaded progress file both need the level
 * live *before* the lab is built, without also moving the card cursor or
 * writing the session back.
 */
function setLevel(next){
  level = LEVELS.includes(next) ? next : 'all';
  for(const b of el.level.children) b.classList.toggle('on', b.dataset.level === level);
}

/** Switch level from the UI: both views change membership, so both rebuild. */
function applyLevel(next){
  setLevel(next);
  buildLab();          // the lab's step list changed
  syncLab();           // and the ticks have to find the new checkboxes
  pos = 0;
  flipped = false;
  showDeckPanel('stage');
  render();
  remember();
}

/** basics -> intermediate -> all -> basics, for the keyboard shortcut. */
const cycleLevel = () =>
  applyLevel(LEVELS[(LEVELS.indexOf(level) + 1) % LEVELS.length]);

/** Choose which cards-view panel is current, and show it if that view is up. */
function showDeckPanel(which){
  deckPanel = which;
  if(view === 'cards') applyView('cards');
}

/** Switch between the deck and the lab, showing exactly one panel. */
function applyView(next){
  view = next === 'lab' ? 'lab' : 'cards';
  const onCards = view === 'cards';

  el.filters.hidden = !onCards;   // the panel takes both filters with it
  el.stage.hidden   = !onCards || deckPanel !== 'stage';
  el.summary.hidden = !onCards || deckPanel !== 'summary';
  el.lab.hidden     =  onCards;

  for(const b of el.view.children) b.classList.toggle('on', b.dataset.view === view);
  window.scrollTo(0, 0);
}


/* == B6. deck: cards ======================================================
   Chips are built once and only re-styled. The graph is rebuilt only when
   its membership changes; otherwise node classes are updated in place.
   ========================================================================== */

/**
 * Apply a keyword filter. The query is split on whitespace and the terms are
 * OR-ed, so "reset revert" shows cards about either. Composes with the stage
 * chips: both must pass.
 */
function applySearch(text){
  terms = text.toLowerCase().split(/\s+/).filter(Boolean);
  el.searchClear.hidden = terms.length === 0;
  pos = 0;
  flipped = false;
  showDeckPanel('stage');   // a new filter means a new pass, not a stale summary
  render();
}

/** Wipe the keyword filter, including the text in the box. */
function clearSearch(){
  el.search.value = '';
  terms = [];
  el.searchClear.hidden = true;
}

function syncSearchCount(){
  if(!terms.length){
    el.searchCount.textContent = '';
    el.searchCount.className = 'fcount';
    return;
  }
  const n = visible().length;
  el.searchCount.textContent = n ? n + (n === 1 ? ' card' : ' cards') : 'no match';
  el.searchCount.className = 'fcount' + (n ? '' : ' none');
}

function buildChips(){
  for(const name of ['all', ...STAGES]){
    const b = make('button', 'chip', name);
    b.dataset.stage = name;
    b.onclick = () => { filter = name; pos = 0; flipped = false; showDeckPanel('stage'); render(); };
    el.chips.appendChild(b);
  }
}

function syncChips(){
  for(const b of el.chips.children) b.classList.toggle('on', b.dataset.stage === filter);
}

let graphKey = null;   // signature of the node set currently drawn

function drawGraph(){
  const list = visible();
  const key  = sequential + '|' + list.join(',');

  if(key !== graphKey){                       // membership changed — rebuild
    graphKey = key;
    el.graph.replaceChildren();
    list.forEach((deckIdx, slot) => {
      const newStage = slot > 0 && DECK[deckIdx].stage !== DECK[list[slot - 1]].stage;
      if(sequential && newStage) el.graph.appendChild(make('span', 'stage-gap'));

      const node = make('button', 'node');
      node.setAttribute('aria-label', 'Card ' + (slot + 1));
      node.onclick = () => { pos = slot; flipped = false; render(); };
      el.graph.appendChild(node);
    });
  }

  const nodes = el.graph.querySelectorAll('.node');   // spacers excluded
  list.forEach((deckIdx, slot) => {
    const grade = grades.get(deckIdx);
    nodes[slot].className = 'node'
      + (grade ? ' ' + grade : '')
      + (slot === pos ? ' cur' : '');
  });
}

function drawCard(){
  const card = current();
  if(!card){                                  // the filters matched nothing
    // Naming the level matters here: several stages hold no basics cards at
    // all, and "No cards in this stage" would read as a bug rather than as the
    // level doing its job.
    const at  = level === 'all' ? '' : ' at ' + level;
    const why = terms.length && filter !== 'all'
      ? 'No cards match those keywords in ' + filter + at + '.'
      : terms.length ? 'No cards match those keywords' + at + '.'
      : filter !== 'all' ? 'No cards in this stage' + at + '.'
      : 'No cards' + at + '.';
    el.text.className = 'prose q';
    el.text.textContent = why;
    el.path.textContent = '~/git-drill/';
    el.count.textContent = '0/0';
    el.details.hidden = true;
    el.labNote.hidden = true;
    return;
  }
  el.path.textContent    = '~/git-drill/' + card.stage.replace(/[· ]+/g, '-') + '.card';
  el.count.textContent   = (pos + 1) + '/' + visible().length;
  el.eyebrow.textContent = flipped ? 'ANSWER' : 'QUESTION';
  el.eyebrow.className   = 'eyebrow' + (flipped ? ' ans' : '');
  el.text.className      = 'prose ' + (flipped ? 'a' : 'q');
  el.text.innerHTML      = flipped ? card.answer : card.question;
  el.hint.textContent    = flipped ? 'space: back to question' : 'space: flip';
  el.details.hidden      = !flipped;
  syncLabNote(card);
}

/* The answer side of a card the lab practises ends in a footnote that names
   the step and leads to it. Step numbers change with the level, so the note
   names the act and the title, which do not. */
function syncLabNote(card){
  const step = flipped ? labStepFor(card) : undefined;
  el.labNote.hidden = !step;
  if(!step) return;
  const act = actOf(step);
  el.labNote.textContent =
    'lab · act ' + (act ? act.act.split(' ')[0] : '?') + ' · ' + step.title + ' →';
}

function render(){ syncChips(); syncSearchCount(); drawGraph(); drawCard(); }

function flip(){
  el.face.classList.add('swap');
  setTimeout(() => {
    flipped = !flipped;
    drawCard();
    el.face.classList.remove('swap');
  }, prefersReducedMotion ? 0 : 120);
}

function move(step){
  const total = visible().length;
  if(!total) return;
  pos = (pos + step + total) % total;
  flipped = false;
  render();
}

/** Record a grade, then jump to the next ungraded card — or finish. */
function grade(value){
  const list = visible();
  if(!list.length) return;
  grades.set(list[pos], value);
  remember();

  const firstUngraded = list.findIndex(i => !grades.has(i));
  if(firstUngraded === -1){ showSummary(); return; }

  const nextUngraded = list.findIndex((i, slot) => slot > pos && !grades.has(i));
  pos = nextUngraded >= 0 ? nextUngraded : firstUngraded;
  flipped = false;
  render();
}

function shuffle(){
  for(let i = order.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  sequential = false;
  pos = 0; flipped = false;
  render();
}


/* == B7. deck: details modal ============================================== */

const modalOpen = () => !el.backdrop.hidden;

/** Build one reference link, or hide it when the card names no section. */
function setLink(anchor, href, label){
  if(!href){ anchor.hidden = true; return; }
  anchor.href = href;
  anchor.replaceChildren(make('span', null, label), make('span', 'arrow', '↗'));
  anchor.hidden = false;
}

/** Find the manual page that a card names, in git's manual or in OpenSSH's.
    Returns its address and its label, or null when neither list has the key. */
function manualPage(key){
  const manual = [REFERENCES.manual, REFERENCES.openssh].find(m => m.sections[key]);
  return manual
    ? { href: manual.base + key, label: manual.name + ' — ' + manual.sections[key] }
    : null;
}

function openDetails(){
  const card = current();
  if(!card) return;

  el.mStage.textContent = card.stage;
  el.mTitle.innerHTML   = card.question;
  el.mText.innerHTML    = card.detail;

  el.mFigure.textContent = card.figure;
  el.mFigure.hidden      = !card.figure;

  const proGit = REFERENCES.proGit;
  setLink(el.mLink1, proGit.base + card.proGit, 'Pro Git ' + proGit.sections[card.proGit]);

  const bottomUp = REFERENCES.bottomUp;
  const section  = card.bottomUp && bottomUp.sections[card.bottomUp];
  setLink(el.mLink2,
          section ? bottomUp.base + section.path : null,
          section ? 'Git from the Bottom Up — ' + section.title : null);

  const page = manualPage(card.manual);
  setLink(el.mLink3, page && page.href, page && page.label);

  el.backdrop.hidden = false;
  el.mClose.focus();
}

function closeDetails(){
  el.backdrop.hidden = true;
  el.pane.focus();
}


/* -------------------------------------------------------- the alias pop-up
   A card can say `git lg` in passing and mean a shorthand the reader has never
   set up. This is what that chip opens: the expansion, why it is worth having,
   and the one command that installs it. It sits above the details modal,
   because a chip inside that modal has to be able to open it. */

const aliasOpen = () => !el.aliasPop.hidden;

/** Quote an expansion for the shell, so the install line can be pasted as-is. */
const shellQuote = text => text.includes("'")
  ? '"' + text.replace(/(["\\$`])/g, '\\$1') + '"'
  : "'" + text + "'";

function openAlias(name){
  const alias = ALIASES[name];
  if(!alias) return;

  el.aTitle.textContent   = 'git ' + name;
  el.aNote.innerHTML      = renderInline(alias.note);
  el.aExpands.textContent = name + ' = ' + alias.expands;

  // Shell aliases are long and full of quoting; sending someone to the file is
  // kinder than a paste that a stray quote can break.
  el.aHow.innerHTML = alias.expands.startsWith('!')
    ? 'An alias is a short name for a longer command. This is a shell alias: the ' +
      '<code>!</code> means that your shell, the program that runs the commands in your ' +
      'terminal, runs this line. The line is long, so copy it from ' +
      '<code>examples/gitconfig</code> in the repository of git drill.'
    : 'An alias is a short name for a longer command. To add this alias to your ' +
      'settings, run:' +
      '<span class="cmdline">git config --global alias.' + name + ' ' +
      escapeHtml(shellQuote(alias.expands)) + '</span>' +
      'You can also copy it from <code>examples/gitconfig</code> in the repository of ' +
      'git drill.';

  el.aliasPop.hidden = false;
  el.aClose.focus();
}

function closeAlias(){
  el.aliasPop.hidden = true;
  (modalOpen() ? el.mClose : el.pane).focus();
}


/* == B8. deck: summary ==================================================== */

function showSummary(){
  const list  = visible();
  const got   = list.filter(i => grades.get(i) === 'got').length;
  const again = list.length - got;
  const clean = again === 0;

  const status = make('div', 'status');
  status.innerHTML = clean
    ? '$ git status<br><b>nothing to commit, working tree clean</b>'
    : '$ git status<br><b>' + got + ' known</b> · <b class="r">' + again + ' to repeat</b>';

  const heading = make('h2', null, clean
    ? 'You knew all the cards.'
    : again + (again > 1 ? ' cards' : ' card') + ' to repeat.');

  const body = make('p', null, clean
    ? 'Repeat the whole deck in a week. You remember more when you repeat the cards ' +
      'after a pause.'
    : 'Repeat these cards until you know each answer before you flip the card.');

  const row = make('div', 'row');
  const button = (label, cls, fn) => {
    const b = make('button', cls, label);
    b.onclick = fn;
    row.appendChild(b);
  };
  if(!clean) button('repeat these cards (' + again + ')', 'amber', reviewMissed);
  button('restart deck',      'ghost', () => restart(false));
  button('shuffle & restart', 'ghost', () => restart(true));

  el.summary.replaceChildren(status, heading, body, row);
  showDeckPanel('summary');
}

/** Narrow the deck to the cards graded "again" and clear those grades. */
function reviewMissed(){
  const missed = visible().filter(i => grades.get(i) === 'again');
  missed.forEach(i => grades.delete(i));
  order = missed;
  filter = 'all'; sequential = false;
  clearSearch();            // the review set is the missed cards, nothing less
  pos = 0; flipped = false;
  showDeckPanel('stage'); render();
}

function restart(withShuffle){
  grades.clear();
  remember();
  order = DECK.map((_, i) => i);
  filter = 'all'; sequential = true;
  clearSearch();
  pos = 0; flipped = false;
  showDeckPanel('stage');
  if(withShuffle) shuffle(); else render();
}


/* == B9. lab ==============================================================
   The lab is one long page, so each act folds: the divider is the section
   header, the steps up to the next divider are its body, and the round button
   at the right end of the divider's rule opens and shuts it. An act whose
   steps are all ticked folds itself, but only when a whole session arrives at
   once — a file load, or a resume after a refresh. Ticking the last box by
   hand leaves the act open, because collapsing the thing under the cursor is
   how a reader loses their place.
   ========================================================================== */

/** How many steps sit under an act marked optional — counted, never hardcoded. */

/** The steps this level shows, in file order. LAB_STEPS stays whole: it is the
    identity of the lab, and every progress file is measured against all of it. */
const labSteps = () => LAB_STEPS.filter(step => rankOf(step) <= RANK[level]);

/** Does this act keep a step at this level? An act's steps are the entries that
    follow its divider, so this walks forward to the next one. */
function actHasVisibleStep(actEntry){
  const start = LAB.indexOf(actEntry);
  for(let i = start + 1; i < LAB.length && !LAB[i].act; i++){
    if(rankOf(LAB[i]) <= RANK[level]) return true;
  }
  return false;
}

/* Both numbers follow the level. A reader at basics is working through a
   30-step lab, and every count in front of them should describe that lab; the
   full totals belong to the progress file, which describes the artefact. The
   numerator has to be counted rather than read off labDone.size, because ticks
   survive a level change and someone who did 40 steps at "all" would otherwise
   be told "40 of 31". */
function labProgressText(){
  const shown = labSteps();
  const done  = shown.filter(step => labDone.has(step.key)).length;
  const rest  = LAB_STEPS.length - shown.length;
  return '<b>' + done + '</b> of ' + shown.length + ' steps done' +
         (rest ? ' · ' + rest + ' more in the full lab' : '');
}

function buildIntro(){
  const intro = make('div', 'lab-intro prose');
  // Every count here is derived, because at basics the hardcoded ones were all
  // wrong: two acts keep no steps and are not drawn at all.
  const acts = LAB.filter(entry => entry.act && actHasVisibleStep(entry));
  const optionalActs = acts.filter(entry => entry.optional).length;
  const shown = labSteps().length;
  intro.innerHTML =
    '<h2>Lab: build a repository from nothing</h2>' +
    '<p>This lab has ' + shown + ' steps in ' + acts.length + ' parts, called acts. You do ' +
    'the steps in your own terminal. Read the task of a step and try to do it. Then show ' +
    'the solution, and compare it with your own commands.</p>' +
    '<p>You need git and a terminal: Terminal on macOS or Linux, Git Bash on Windows. ' +
    'Everything happens in a few directories on your computer, and you do not need an ' +
    'account. In the last act, a directory on your computer does the work of a server, ' +
    'which is a computer that keeps the shared copy of a project.</p>' +
    '<p>The files in the lab are a small Python program. You do not need to know Python, ' +
    'because no step runs the program, and you can also use files of your own. Some steps ' +
    'need changes of a special kind, for example two changes that are far apart in one ' +
    'file. In these steps, the task says so, and the solution explains why. If a task does ' +
    'not give you the text for a file or a commit message, you can write any text.</p>' +
    '<p>' +
    (level === 'basics'
      ? 'Do act X too, although it is marked optional. There you learn to send your work ' +
        'to a server (push) and to get the work of other people from it (pull). '
      : optionalActs ? 'You can skip the acts that are marked optional. ' : '') +
    (acts.length < LAB.filter(entry => entry.act).length
      ? 'Some act numbers are missing, because this level does not show all acts. ' : '') +
    'The last step deletes the directories of the lab.</p>' +
    '<p>In the solutions, the text after <code>#</code> is a comment for you. On macOS, ' +
    'copy the command without the comment: zsh, the program that runs your commands ' +
    'there, does not accept comments that you paste. If you want to paste them too, run ' +
    '<code>setopt interactive_comments</code> first.</p>' +
    '<p>Tick each step that you have done. The page saves your ticks with your progress.</p>' +
    '<div class="lab-count" id="labCount">' + labProgressText() + '</div>';
  return intro;
}

function buildStep(entry, number){
  const step = make('article', 'step');

  // head: number, title, done checkbox
  const box = make('input');
  box.type = 'checkbox';
  box.onchange = () => {
    box.checked ? labDone.add(entry.key) : labDone.delete(entry.key);
    step.classList.toggle('done', box.checked);
    syncLabCount();
    remember();
  };
  entry.box = box;   // so a loaded progress file can tick it

  const head = make('div', 'step-head', [
    make('span', 'step-num', String(number).padStart(2, '0')),
    make('h3', null, entry.title),
    make('label', 'step-done', [box, document.createTextNode('done')])
  ]);

  const task = make('div', 'prose step-task');
  task.innerHTML = renderLines(entry.task);

  // solution: blurred until the step is opened
  const toggle   = make('button', 'tbtn', 'show solution');
  const solution = make('pre', 'solution', (entry.solution || []).join('\n'));
  solution.setAttribute('aria-hidden', 'true');

  const toggleSolution = () => {
    const open = step.classList.toggle('open');
    toggle.textContent = open ? 'hide solution' : 'show solution';
    solution.setAttribute('aria-hidden', String(!open));
  };
  toggle.onclick   = toggleSolution;
  solution.onclick = () => { if(!step.classList.contains('open')) toggleSolution(); };

  step.append(head, task, make('div', 'step-reveal', [toggle, solution]));
  return step;
}

/* The act sections, in page order. Held here rather than found by selector
   each time, so that folding never walks the whole lab. */
const actGroups = [];

/** One act: the divider that names it, and the box its steps go in. */
function buildAct(entry, tint, index){
  const group = make('section', 'act-group');
  const steps = make('div', 'act-steps');
  steps.id = 'act-steps-' + index;

  // The chevron is decoration; the name a screen reader reads out is written by
  // setActFolded, which is the only thing that knows which way the act stands.
  const chev = make('span', 'chev', '▾');
  chev.setAttribute('aria-hidden', 'true');
  const fold = make('button', 'act-fold', [chev]);
  fold.type = 'button';
  fold.setAttribute('aria-controls', steps.id);
  fold.onclick = () => setActFolded(group, !group.classList.contains('folded'));

  // The tally says what a folded act is hiding. Its text is written by
  // syncActTallies from the steps the act was actually dealt, so nothing here
  // knows how many there are.
  const tally = make('span', 'act-tally');

  const divider = make('div', 'act ' + tint + (entry.optional ? ' optional' : ''));
  divider.append(make('span', null, entry.act.toUpperCase()));
  if(entry.optional) divider.append(make('span', 'badge', 'OPTIONAL'));
  divider.append(tally, fold);       // the CSS orders both past the divider rule

  group.append(divider, steps);
  group.name  = entry.act;
  group.steps = steps;
  group.fold  = fold;
  group.tally = tally;
  group.boxes = [];                  // filled by buildLab as the steps are dealt
  setActFolded(group, false);
  return group;
}

function setActFolded(group, folded){
  group.classList.toggle('folded', folded);
  group.fold.setAttribute('aria-expanded', String(!folded));
  group.fold.setAttribute('aria-label',
    (folded ? 'show' : 'hide') + ' the steps of act ' + group.name);
}

/** Ticked over total on each act's divider, counted from the act's own steps. */
function syncActTallies(){
  for(const group of actGroups){
    const total = group.boxes.length;
    const done  = group.boxes.filter(box => box.checked).length;
    group.tally.textContent = total ? done + '/' + total : '';
    group.tally.classList.toggle('all-done', total > 0 && done === total);
  }
}

/** Fold the acts that are finished, unfold the rest. See the section note. */
function foldFinishedActs(){
  for(const group of actGroups){
    setActFolded(group, group.boxes.length > 0 && group.boxes.every(box => box.checked));
  }
}

function buildLab(){
  el.lab.replaceChildren(buildIntro());
  actGroups.length = 0;

  // buildStep parks its checkbox on the entry, and a rebuild at a narrower
  // level would otherwise leave excluded steps holding a box that is no longer
  // in the document — which syncLab would then tick, invisibly. Clearing first
  // is what makes its `if(!step.box)` guard mean what it says.
  for(const step of LAB_STEPS) step.box = null;

  let number = 0, group = null, tint = '';
  for(const entry of LAB){
    if(entry.act){
      // An act with nothing left at this level is not drawn at all. It has to
      // be decided before the divider is built: the tint cycle runs off
      // actGroups.length, so a group dropped after the fact would shift the
      // colour of every act behind it.
      if(!actHasVisibleStep(entry)){ group = null; tint = ''; continue; }
      // each act deals the next of four tint classes; the colours are in the CSS
      tint  = 'act-c' + (actGroups.length % 4 + 1);
      group = buildAct(entry, tint, actGroups.length);
      actGroups.push(group);
      el.lab.appendChild(group);
    } else {
      if(rankOf(entry) > RANK[level]) continue;   // skip before ++number, so the
      const step = buildStep(entry, ++number);    // survivors number 01..n solid
      if(tint) step.classList.add(tint);
      // A step before the first divider belongs to no act, so it cannot fold.
      if(group){ group.steps.appendChild(step); group.boxes.push(entry.box); }
      else el.lab.appendChild(step);
    }
  }
  syncActTallies();
}

/* The jump from a card to its lab step is an entry in the browser's history.
   Back returns to the card and Forward opens the step again. The button on the
   step and the cards switch only press Back, so there is one way back and it
   behaves the same everywhere. */

const backButton = make('button', 'tbtn back', '← back to the card');
backButton.onclick = () => history.back();

let deckScroll = 0;   // how far down the page the reader was on leaving the deck

/** Follow a card's footnote: add the history entry, then open the step. */
function followLabNote(step){
  if(!step) return;
  deckScroll = window.scrollY;
  history.pushState({ labStep: step.key }, '');
  openLabStep(step);
}

/** Leave the deck for the lab and bring one step into view, unfolding its act
    if it was folded. A step the current level does not draw has no box. */
function openLabStep(step){
  if(!step) return;
  applyView('lab');
  if(!step.box) return;
  const group = actGroups.find(g => g.boxes.includes(step.box));
  if(group) setActFolded(group, false);
  const node = step.box.closest('.step');
  node.prepend(backButton);
  node.scrollIntoView?.({ block: 'start' });
}

/** After Back or Forward. An entry made by followLabNote names its step, and any
    other entry is the deck. The deck kept its place while the lab was open, so
    the reader finds the same card, with its answer still up. */
function onHistoryMove(state){
  const step = LAB_STEPS.find(s => s.key === state?.labStep);
  if(step) return openLabStep(step);
  backButton.remove();
  applyView('cards');
  window.scrollTo(0, deckScroll);
}

function syncLabCount(){
  const counter = $('labCount');
  if(counter) counter.innerHTML = labProgressText();
  syncActTallies();
}

/** Reflect `labDone` onto the checkboxes — used after loading a file. */
function syncLab(){
  for(const step of LAB_STEPS){
    if(!step.box) continue;
    const done = labDone.has(step.key);
    step.box.checked = done;
    step.box.closest('.step').classList.toggle('done', done);
  }
  syncLabCount();
  foldFinishedActs();
}


/* == B10. progress: this browser, and files ===============================
   One shape of data, two places to keep it. The browser holds the session so
   that closing the tab costs nothing; the JSON file carries it to another
   browser or machine, and is the only store where the page is opened from disk
   in a browser that refuses storage on file:// URLs.

   The browser is written to on every change and never read without asking:
   finding a session on the way in raises the gate, and nothing behind it is
   touched until the reader has chosen to resume or to start over.

   The File System Access API is what allows overwriting a file the reader
   picks; where it is missing (Firefox, sandboxed frames) this falls back to a
   download and a plain file input.
   ========================================================================== */

const PICKER_TYPES = [{ description:'git drill progress', accept:{ 'application/json':['.json'] } }];
const STORE_KEY    = 'gitDrill.progress.v1';

let fileHandle  = null;   // bound file, once picked
let statusTimer = null;
let booted      = false;  // suppress writes while the page is still assembling

/**
 * Say what just happened, under the buttons. A success fades; a failure stays
 * until something replaces it, because a message that vanishes while you are
 * looking elsewhere is a message that did not happen.
 */
function status(message, isError){
  el.pStatus.textContent = message;
  el.pStatus.className = 'tstatus show' + (isError ? ' err' : '');
  clearTimeout(statusTimer);
  if(!isError) statusTimer = setTimeout(() => { el.pStatus.className = 'tstatus'; }, 4000);
}

function bindFile(handle){
  fileHandle = handle;
  el.pFile.textContent = '· ' + handle.name;
  el.pFile.hidden = false;
}

function serialize(){
  const marks = {};
  DECK.forEach((card, i) => { if(grades.has(i)) marks[card.key] = grades.get(i); });
  return JSON.stringify({
    app:'git-drill', version:1,
    saved:new Date().toISOString(),
    theme, level,
    // The sizes describe the whole artefact, never the current level's view of
    // it: the file has to stay readable by someone drilling at another level.
    deckSize:DECK.length, graded:Object.keys(marks).length,
    labSize:LAB_STEPS.length, labDone:labDone.size,
    marks,
    lab:[...labDone]
  }, null, 2);
}

function deserialize(text){
  let data;
  try { data = JSON.parse(text); }
  catch { return status('this file is not valid JSON', true); }
  if(!data || data.app !== 'git-drill' || !data.marks){
    return status('this is not a progress file of git drill', true);
  }

  // Card grades, matched by key so reordering the deck is harmless. Nothing is
  // committed until the tally is in: a file whose keys are hashes of questions
  // that have since been reworded matches nothing, and must not be allowed to
  // wipe the session that is already on screen.
  const byKey = new Map(DECK.map((card, i) => [card.key, i]));
  const next  = new Map();
  let unmatched = 0;
  for(const [key, value] of Object.entries(data.marks)){
    if(byKey.has(key) && (value === 'got' || value === 'again')) next.set(byKey.get(key), value);
    else unmatched++;
  }

  // Files written before the lab existed have no `lab` key, so leave whatever
  // is on screen rather than clearing it.
  const labKeys = Array.isArray(data.lab) ? data.lab : null;
  const restored = next.size;
  const restoredLab = labKeys ? labKeys.filter(key => LAB_STEPS.some(s => s.key === key)).length : 0;

  if(restored === 0 && restoredLab === 0 && unmatched){
    return status('nothing restored · ' + unmatched +
                  (unmatched === 1 ? ' grade is' : ' grades are') +
                  ' from an older version of the deck', true);
  }

  if(data.theme) applyTheme(data.theme);

  // Order matters, and getting it wrong is silent. The level has to be live
  // before the lab is rebuilt, and the rebuild has to happen before the ticks
  // go back on — syncLab writes onto the checkboxes buildLab creates, so any
  // other order ticks a tree that is about to be replaced.
  if(data.level) setLevel(data.level);
  buildLab();

  if(labKeys){
    labDone.clear();
    labKeys.forEach(key => labDone.add(key));
  }
  syncLab();

  grades.clear();
  for(const [index, value] of next) grades.set(index, value);

  order = DECK.map((_, i) => i);
  filter = 'all'; sequential = true; flipped = false;
  clearSearch();
  const firstUngraded = order.findIndex(i => !grades.has(i));
  pos = firstUngraded >= 0 ? firstUngraded : 0;

  deckPanel = 'stage';
  render();
  applyView(view);            // stay in whichever view the reader was using
  remember();                 // what was loaded is now the live session

  const parts = [restored + ' card' + (restored === 1 ? '' : 's')];
  if(labDone.size) parts.push(labDone.size + ' lab step' + (labDone.size === 1 ? '' : 's'));
  if(unmatched)    parts.push(unmatched + ' grade' + (unmatched === 1 ? '' : 's') + ' lost');
  status('restored ' + parts.join(' · '));
}

/* ------------------------------------------------------- the browser's copy
   Safari refuses localStorage on file:// URLs and throws on the first touch
   rather than returning nothing, so this asks once and remembers the answer.
   Where the answer is no, the file buttons are the whole of the story. */

const store = (() => {
  try{
    const probe = STORE_KEY + '.probe';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return localStorage;
  } catch { return null; }
})();

/**
 * Write the session to the browser. Called after anything that changes it, and
 * silent while the page is assembling or while the gate is up — until the
 * reader has chosen, the stored session is theirs and not to be written over.
 */
function remember(){
  if(!store || !booted || gateOpen()) return;
  try { store.setItem(STORE_KEY, serialize()); } catch { /* full, or private mode */ }
}

/** The stored session, parsed and sanity-checked, or null if there is none. */
function recall(){
  if(!store) return null;
  try{
    const data = JSON.parse(store.getItem(STORE_KEY));
    return (data && data.app === 'git-drill' && data.marks) ? data : null;
  } catch { return null; }
}

function forget(){
  if(!store) return;
  try { store.removeItem(STORE_KEY); } catch { /* nothing to be done about it */ }
}

/** How much of a stored session this deck can still take back. */
function storedCounts(data){
  const cardKeys = new Set(DECK.map(card => card.key));
  const labKeys  = new Set(LAB_STEPS.map(step => step.key));
  const marks    = Object.keys(data.marks || {});
  return {
    cards:     marks.filter(key => cardKeys.has(key)).length,
    unmatched: marks.filter(key => !cardKeys.has(key)).length,
    lab:       (data.lab || []).filter(key => labKeys.has(key)).length
  };
}

/** "4 minutes ago", roughly. Precision past the hour is of no use here. */
function ago(iso){
  const then = Date.parse(iso);
  if(!then) return 'earlier';
  const minutes = Math.floor((Date.now() - then) / 60000);
  if(minutes < 1)    return 'a moment ago';
  if(minutes < 60)   return minutes + (minutes === 1 ? ' minute ago' : ' minutes ago');
  const hours = Math.floor(minutes / 60);
  if(hours < 24)     return hours + (hours === 1 ? ' hour ago' : ' hours ago');
  const days = Math.floor(hours / 24);
  return days + (days === 1 ? ' day ago' : ' days ago');
}


/* ---------------------------------------------------------------- the gate
   The one moment the page asks a question. Everything behind it is dimmed and
   made inert, because a half-restored session is worse than either choice. */

const gateOpen = () => !el.gate.hidden;

let gateData = null;   // what the gate is holding, so resume needs no re-read

function openGate(data){
  gateData = data;
  const count = storedCounts(data);
  const parts = [count.cards + (count.cards === 1 ? ' card graded' : ' cards graded')];
  if(count.lab) parts.push(count.lab + (count.lab === 1 ? ' lab step done' : ' lab steps done'));

  el.gSummary.innerHTML =
    'This browser has saved your session from ' + ago(data.saved) + ': <b>' +
    parts.join('</b>, <b>') + '</b>.' +
    (count.unmatched ? ' ' + count.unmatched + ' other ' +
      (count.unmatched === 1
        ? 'grade is lost, because its question has'
        : 'grades are lost, because their questions have') + ' changed since then.' : '') +
    ' If you start a new session, git drill deletes the saved session.';

  el.gate.hidden = false;
  document.body.classList.add('gated');
  el.head.inert = el.body.inert = true;   // no tabbing into what is behind it
  el.gResume.focus();
}

function closeGate(){
  el.gate.hidden = true;
  document.body.classList.remove('gated');
  el.head.inert = el.body.inert = false;
}

/** Take the stored session back, and carry on from the first ungraded card. */
function resumeSession(){
  const data = gateData || recall();
  closeGate();
  if(data) deserialize(JSON.stringify(data));
}

/** Drop it and start clean. The store goes with it, so a reload does not ask. */
function newSession(){
  closeGate();
  forget();
  labDone.clear();
  syncLab();
  applyView('cards');
  restart(false);
  status('new session');
  remember();
}


/** Offer the file as a download — the fallback when no picker is available. */
function downloadFile(text){
  const url = URL.createObjectURL(new Blob([text], { type:'application/json' }));
  const a = make('a');
  a.href = url;
  a.download = 'git-drill-progress.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  status('saved as a download');
}

async function saveProgress(forcePicker){
  const text = serialize();
  try{
    if(window.showSaveFilePicker){
      const handle = (!forcePicker && fileHandle) ? fileHandle : await window.showSaveFilePicker({
        suggestedName: fileHandle ? fileHandle.name : 'git-drill-progress.json',
        types: PICKER_TYPES
      });
      const writable = await handle.createWritable();
      await writable.write(text);
      await writable.close();
      bindFile(handle);

      const saved = [grades.size + ' graded'];
      if(labDone.size) saved.push(labDone.size + '/' + LAB_STEPS.length + ' lab');
      return status('saved · ' + saved.join(' · '));
    }
  } catch(err){
    if(err?.name === 'AbortError')      return status('cancelled');
    if(err?.name === 'NotAllowedError') return status('permission denied', true);
  }
  downloadFile(text);
}

async function loadProgress(){
  try{
    if(window.showOpenFilePicker){
      const [handle] = await window.showOpenFilePicker({ types: PICKER_TYPES, multiple:false });
      deserialize(await (await handle.getFile()).text());
      return bindFile(handle);
    }
  } catch(err){
    if(err?.name === 'AbortError') return status('cancelled');
  }
  el.pInput.click();   // fallback picker
}


/* == B11. validation ======================================================
   The check below runs on every load and reports malformed content in the
   browser console. It is here so that someone adding a card gets told what is
   wrong instead of meeting a blank screen.
   ========================================================================== */

function validateData(){
  const problems = [];

  CARDS.forEach((card, i) => {
    const where = 'cards.js, card ' + (i + 1) + ' (' + (card.stage || 'no stage') + ')';

    for(const field of ['stage', 'question', 'proGit']){
      if(typeof card[field] !== 'string' || !card[field]){
        problems.push(where + ': "' + field + '" is missing, or is not text in quotes');
      }
    }
    for(const field of ['answer', 'detail', 'figure']){
      if(!Array.isArray(card[field]) || !card[field].length){
        problems.push(where + ': "' + field + '" should be a list of lines in [ ]');
      }
    }
    if(card.proGit && !REFERENCES.proGit.sections[card.proGit]){
      problems.push(where + ': "' + card.proGit + '" is not in references.js');
    }
    if(card.bottomUp && !REFERENCES.bottomUp.sections[card.bottomUp]){
      problems.push(where + ': "' + card.bottomUp + '" is not in references.js');
    }
    if(card.manual && !manualPage(card.manual)){
      problems.push(where + ': "' + card.manual + '" is not in references.js');
    }
    // A misspelt level is the one mistake here that hides rather than shows:
    // it silently demotes the card to the full deck, which is exactly what a
    // missing level does on purpose, so nothing looks wrong.
    if(card.level !== undefined && !LEVELS.includes(card.level)){
      problems.push(where + ': "' + card.level + '" is not a level — use ' + LEVELS.join(', '));
    }
    // A footnote names its step by title, so a typo or a renamed step would
    // drop it without a sound. A step above the card's level would send the
    // reader to something the level switch hides.
    if(card.lab !== undefined){
      const step = typeof card.lab === 'string' ? labStepFor(card) : undefined;
      if(!step){
        problems.push(where + ': "lab" is not the title of a step in lab.js; ' +
          'copy the title exactly');
      } else if(rankOf(step) > rankOf(card)){
        problems.push(where + ': "lab" names a step with a higher level than the card');
      }
    }
  });

  let step = 0;
  LAB.forEach(entry => {
    if(entry.act) return;
    step++;
    const where = 'lab.js, step ' + step;
    if(typeof entry.title !== 'string' || !entry.title){
      problems.push(where + ': "title" is missing');
    }
    for(const field of ['task', 'solution']){
      if(!Array.isArray(entry[field]) || !entry[field].length){
        problems.push(where + ': "' + field + '" should be a list of lines in [ ]');
      }
    }
    if(entry.level !== undefined && !LEVELS.includes(entry.level)){
      problems.push(where + ': "' + entry.level + '" is not a level — use ' + LEVELS.join(', '));
    }
  });

  // Two cards with the same stage and question would share one slot in a
  // saved progress file, so grading one would silently grade the other.
  const seen = new Set();
  DECK.forEach((card, i) => {
    if(seen.has(card.key)){
      problems.push('cards.js, card ' + (i + 1) + ': another card has the same stage and question');
    }
    seen.add(card.key);
  });

  if(problems.length){
    console.warn('git drill found ' + problems.length + ' problem(s) in the data files:');
    problems.forEach(problem => console.warn('  ' + problem));
  }
  return problems;
}


/* == B12. wiring and boot ================================================= */

// card
el.pane.onclick    = flip;
el.pane.onkeydown  = e => {
  if(e.target.tagName === 'BUTTON') return;   // the chips and "details" answer for themselves
  if(e.key === 'Enter'){ e.preventDefault(); flip(); }
};
el.details.onclick = e => { e.stopPropagation(); openDetails(); };   // don't also flip
el.labNote.onclick = e => { e.stopPropagation(); followLabNote(labStepFor(current())); };
$('prev').onclick  = () => move(-1);
$('next').onclick  = () => move(1);
$('got').onclick   = () => grade('got');
$('again').onclick = () => grade('again');

// modal
el.mClose.onclick   = closeDetails;
el.backdrop.onclick = e => { if(e.target === el.backdrop) closeDetails(); };

// alias chips, wherever they are. Caught on the way down, so a chip inside the
// card opens the pop-up instead of flipping the card underneath it.
document.addEventListener('click', e => {
  const chip = e.target.closest?.('[data-alias]');
  if(!chip) return;
  e.preventDefault();
  e.stopPropagation();
  openAlias(chip.dataset.alias);
}, true);

el.aClose.onclick   = closeAlias;
el.aliasPop.onclick = e => { if(e.target === el.aliasPop) closeAlias(); };

// keyword filter
el.search.oninput      = () => applySearch(el.search.value);
el.searchClear.onclick = () => { clearSearch(); applySearch(''); el.search.focus(); };

// switches. On a step that a card led to, the cards switch goes back to that card.
for(const b of el.view.children)  b.onclick = () =>
  b.dataset.view === 'cards' && history.state?.labStep ? history.back() : applyView(b.dataset.view);
for(const b of el.theme.children) b.onclick = () => applyTheme(b.dataset.theme);
for(const b of el.level.children) b.onclick = () => applyLevel(b.dataset.level);

// the browser's Back and Forward buttons
window.onpopstate = e => onHistoryMove(e.state);

// the session gate
el.gResume.onclick = resumeSession;
el.gFresh.onclick  = newSession;

// progress files
el.pLoad.onclick   = () => loadProgress();
el.pSave.onclick   = () => saveProgress(false);
el.pSaveAs.onclick = () => saveProgress(true);
el.pInput.onchange = async () => {
  const file = el.pInput.files?.[0];
  if(file) deserialize(await file.text());
  el.pInput.value = '';
};

document.addEventListener('keydown', e => {
  // The gate answers to Enter and nothing else. Escape is not offered: both
  // ways out of it are a decision, and one of them throws work away.
  if(gateOpen()){
    if(e.key === 'Enter'){ e.preventDefault(); resumeSession(); }
    return;
  }

  // Save works everywhere, including with the modal open.
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's'){
    e.preventDefault(); saveProgress(false); return;
  }
  // Innermost overlay first: the alias pop-up can be open on top of the details
  // modal, and Escape should peel one layer at a time.
  if(aliasOpen()){ if(e.key === 'Escape') closeAlias(); return; }
  if(modalOpen()){ if(e.key === 'Escape') closeDetails(); return; }

  // While typing in the search box, only Escape is ours: it clears and leaves.
  if(e.target === el.search){
    if(e.key === 'Escape'){ clearSearch(); applySearch(''); el.search.blur(); }
    return;
  }

  if(view !== 'cards' || deckPanel !== 'stage') return;      // lab and summary: no shortcuts
  if(e.target.tagName === 'BUTTON' && e.key === ' ') return;  // let space click the button

  switch(e.key){
    case ' ':           e.preventDefault(); flip(); break;
    case 'ArrowLeft':   move(-1); break;
    case 'ArrowRight':  move(1);  break;
    case 'g': case 'G': grade('got');   break;
    case 'a': case 'A': grade('again'); break;
    case 'd': case 'D': if(flipped) openDetails(); break;
    case 's': case 'S': shuffle(); break;
    case 'l': case 'L': cycleLevel(); break;
    case 't': case 'T': cycleTheme(); break;
    case '/':           e.preventDefault(); el.search.focus(); break;
  }
});

// Counts are read from the data, so adding a card or a step needs no edit here.
el.blurb.innerHTML =
  DECK.length + ' cards in ' + STAGES.length + ' stages, and a lab with ' + LAB_STEPS.length +
  ' steps for your own terminal. New to git? Set the switch to <b>basics</b>, and you see ' +
  'only the cards and steps that you need first. Flip a card and press <b>details</b> for ' +
  'an explanation, a drawing, and links to the right section of the books ' +
  '<i>Pro Git</i> and <i>Git from the Bottom Up</i>, or of a manual. The ' +
  '<a href="https://github.com/adonnen/git-basics-drill#readme" target="_blank" ' +
  'rel="noopener noreferrer">readme</a> explains how to use the page offline and how to ' +
  'add cards of your own.';

// The version arrives from data/version.js: "dev" in a local copy, the output
// of `git describe --tags` on the published site, where the deploy workflow
// rewrites that file. The tag itself is the only thing anyone maintains.
(function(){
  if(typeof VERSION === 'undefined' || !VERSION) return;
  // Two tag spellings are understood: "rls_0_0_3", and the conventional
  // "v0.0.3" (the "v" optional) that a fork is far more likely to use. Either
  // way `git describe` may append "-<n>-g<sha>" for commits past the tag.
  const m = VERSION.match(
    /^(?:rls_(\d+)_(\d+)_(\d+)|v?(\d+)\.(\d+)\.(\d+))(?:-(\d+)-g[0-9a-f]+)?$/);
  const parts = m && (m[1] ? [m[1], m[2], m[3]] : [m[4], m[5], m[6]]);
  // A trailing "+" marks a build past the tag: v0.0.3+ was built from commits
  // newer than release 0.0.3 — the base it grew from, never the next number.
  const label =
    !parts ? 'not a release (' + escapeHtml(VERSION) + ')'
           : 'release v' + parts.join('.') + (m[7] ? '+' : '');
  el.blurb.innerHTML += ' This copy is ' + label + '.';
})();

validateData();

// The stored session is read before anything is drawn, so that the theme it
// carries is the first one painted. Its marks wait behind the gate.
const stored = recall();
applyTheme(stored?.theme || 'auto');
// The level is set before buildLab rather than through applyLevel, which would
// build the lab a second time. Default 'all': someone arriving for the first
// time should see the whole thing and choose to narrow it.
setLevel(stored?.level || 'all');
buildChips();
buildLab();
render();
applyView('cards');
// The browser keeps this entry's state through a reload, but the page starts at
// the deck again. Without this line, a later Back could open the old step.
history.replaceState(null, '');
booted = true;

if(stored){
  const count = storedCounts(stored);
  if(count.cards || count.lab) openGate(stored);
  // A session whose every mark predates a rewording has nothing left to offer.
  // Say so once, quietly, and let the first grade overwrite it.
  else if(count.unmatched){
    status('the session in this browser is from an older version of the deck', true);
  }
} else if(!store){
  status('this browser cannot save your session · save it to a file');
}

