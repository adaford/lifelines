// Record 055 in the interface: the Heirlooms tab and its trophy hall, the
// inspect dialog, the notices when one is earned, and what happens to the hall
// when a new family starts or a story is restored. These DOM checks run in
// Node and are not a substitute for looking at the layout in a browser.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { afterEach, test } from 'node:test';
import { parseHTML } from 'linkedom';
import * as game from '../engine.js';
import { HEIRLOOMS, HEIRLOOM_BONUS } from '../heirlooms.js';

const SAVE_KEY = 'lifelines.save.v1';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const nativeSetTimeout = globalThis.setTimeout;
const nativeClearTimeout = globalThis.clearTimeout;
const originalGlobals = new Map(['document', 'window', 'localStorage', 'setTimeout'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
const timers = new Set();
let importId = 0;

async function mount(initial) {
  for (const timer of timers) nativeClearTimeout(timer);
  timers.clear();
  const { document, window } = parseHTML(html);
  let focused = document.body;
  Object.defineProperty(document, 'activeElement', { configurable: true, get: () => focused });
  window.HTMLElement.prototype.focus = function () { focused = this; };
  const storage = new Map(initial === null ? [] : [[SAVE_KEY, typeof initial === 'string' ? initial : JSON.stringify(initial)]]);
  let saveWrites = 0;
  Object.assign(globalThis, {
    document, window,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => { saveWrites++; storage.set(key, String(value)); },
      removeItem: key => storage.delete(key),
    },
    setTimeout: (...args) => { const timer = nativeSetTimeout(...args); timer.unref(); timers.add(timer); return timer; },
  });
  await import(`../app.js?heirloom-dom-test=${++importId}`);
  const query = selector => {
    const result = document.querySelector(selector);
    assert.ok(result, `Expected DOM element ${selector}`);
    return result;
  };
  return {
    document, storage, query,
    writes: () => saveWrites,
    all: selector => [...document.querySelectorAll(selector)],
    saved: () => JSON.parse(storage.get(SAVE_KEY)),
    click: selector => query(selector).dispatchEvent(new window.Event('click', { bubbles: true, cancelable: true })),
    change: async (selector, file) => {
      const element = query(selector);
      Object.defineProperty(element, 'files', { configurable: true, value: [file] });
      element.dispatchEvent(new window.Event('change', { bubbles: true }));
      await Promise.resolve();
      await Promise.resolve();
    },
  };
}

afterEach(() => {
  for (const timer of timers) nativeClearTimeout(timer);
  timers.clear();
  for (const [key, descriptor] of originalGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
});

const calm = { eventRandom: () => 1, mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1, fameRandom: () => 1 };
const CASE_ORDER = ['health', 'stability', 'attractiveness', 'intelligence', 'strength', 'social', 'creativity'];
const LABELS = { health: 'Health', stability: 'Mental stability', attractiveness: 'Attractiveness', intelligence: 'Intelligence', strength: 'Strength', social: 'Social', creativity: 'Creativity' };
const record = (id, overrides = {}) => ({ id, name: 'Ada Reed', age: 30, generation: 1, ...overrides });
const byStat = stat => HEIRLOOMS.filter(item => item.stat === stat);
const openHall = ui => ui.click('.nav-list [data-tab="heirlooms"]');

// A life that already meets several challenges but, like a save from before
// record 055, holds no heirlooms yet.
function standingLife(seed = 55101, age = 71) {
  const state = game.createGame({ seed, surname: 'Reed', firstName: 'Ada' });
  while (state.age < age) {
    if (game.needsEducationChoice(state)) assert.equal(game.chooseEducation(state, 'work').ok, true);
    assert.equal(game.advanceYear(state, calm).ok, true);
    assert.equal(state.pendingEvents.length, 0);
  }
  assert.ok(state.heirlooms?.length, 'fixture: a long calm life earns heirlooms');
  const earned = state.heirlooms.map(entry => entry.id);
  delete state.heirlooms; delete state.yearSummary.heirlooms;
  state.yearSummary.dismissed = true;
  assert.equal(game.validateSave(state), true);
  return { state, earned };
}

test('the Heirlooms tab is a hall of seven cases with two shelves of five places each', async () => {
  const fixture = game.createGame({ seed: 55100, surname: 'Reed', firstName: 'Ada' });
  const ui = await mount(fixture), before = ui.saved(), writes = ui.writes();
  openHall(ui);
  assert.equal(ui.query('.nav-list [data-tab="heirlooms"]').getAttribute('aria-current'), 'page');
  assert.match(ui.query('.chapter-heading h2').textContent, /^Handed down\.$/);
  assert.equal(ui.all('[data-action="advance"]').length, 0, 'the hall cannot advance time');
  assert.equal(ui.query('.heirloom-summary .tag').textContent, `0 OF ${HEIRLOOMS.length}`);
  assert.equal(ui.query('.heirloom-summary [data-action="topic-help"]').dataset.topic, 'heirlooms');
  assert.equal(ui.query('.heirloom-progress').getAttribute('aria-label'), `0 of ${HEIRLOOMS.length} heirlooms earned`);

  const cases = ui.all('.heirloom-case');
  assert.deepEqual(cases.map(node => node.dataset.stat), CASE_ORDER, 'cases follow the order ratings have everywhere else');
  for (const node of cases) {
    const stat = node.dataset.stat, items = byStat(stat);
    assert.equal(node.querySelector('h4').textContent, LABELS[stat]);
    assert.equal(node.querySelector('.heirloom-case-count').textContent, '0 of 10');
    const shelves = [...node.querySelectorAll('.heirloom-shelf')];
    assert.deepEqual(shelves.map(shelf => shelf.querySelectorAll('.heirloom-tile').length), [5, 5]);
    const tiles = [...node.querySelectorAll('.heirloom-tile')];
    assert.deepEqual(tiles.map(tile => tile.dataset.id), items.map(item => item.id), 'places keep the catalog order, easiest first');
    for (const [index, tile] of tiles.entries()) {
      assert.equal(tile.tagName, 'BUTTON');
      assert.equal(tile.dataset.action, 'heirloom');
      assert.equal(tile.getAttribute('aria-haspopup'), 'dialog');
      assert.equal(tile.getAttribute('aria-label'), `${items[index].name}, not yet earned`);
      assert.ok(tile.classList.contains('locked') && !tile.classList.contains('earned'));
      assert.equal(tile.querySelector('.heirloom-glyph').dataset.emoji, items[index].emoji);
      assert.equal(tile.querySelector('.heirloom-glyph').getAttribute('aria-hidden'), 'true');
      assert.equal(tile.textContent, '', 'the keepsake is drawn by CSS and named by its label');
    }
  }
  assert.equal(ui.all('.heirloom-tile').length, HEIRLOOMS.length);
  assert.equal(ui.all('#main-content .rating-track, #main-content .status-strip, #main-content .form-note').length, 0);
  assert.deepEqual(ui.saved(), before);
  assert.equal(ui.writes(), writes, 'visiting the hall writes nothing');
});

test('earned heirlooms light up, count toward their case and raise the rating shown on Year', async () => {
  const fixture = game.createGame({ seed: 55102, surname: 'Reed', firstName: 'Ada' });
  const [first, second, third] = byStat('intelligence'), strength = byStat('strength')[4];
  const plain = game.effectiveStats(fixture);
  fixture.heirlooms = [record(first.id), record(third.id), record(second.id), record(strength.id)];
  assert.equal(game.validateSave(fixture), true);
  const ui = await mount(fixture), writes = ui.writes();
  const shown = stat => ui.query(`.status-strip [data-stat="${stat}"] .status-value`).firstChild.textContent;
  assert.equal(shown('intelligence'), (plain.intelligence + 3 * HEIRLOOM_BONUS).toFixed(1));
  assert.equal(shown('strength'), (plain.strength + HEIRLOOM_BONUS).toFixed(1));
  assert.equal(shown('social'), plain.social.toFixed(1), 'other ratings are untouched');
  assert.equal(ui.all('.status-strip .stat-effect-indicator, .status-strip .aptitude').length, ui.all('.status-strip .aptitude').length, 'the bonus shows only in the final value');
  assert.deepEqual(ui.saved().stats, fixture.stats, 'the saved ratings themselves never change');

  openHall(ui);
  assert.equal(ui.query('.heirloom-summary .tag').textContent, `4 OF ${HEIRLOOMS.length}`);
  assert.equal(ui.query('.heirloom-case[data-stat="intelligence"] .heirloom-case-count').textContent, '3 of 10 · +.3');
  assert.equal(ui.query('.heirloom-case[data-stat="strength"] .heirloom-case-count').textContent, '1 of 10 · +.1');
  assert.equal(ui.query('.heirloom-case[data-stat="health"] .heirloom-case-count').textContent, '0 of 10');
  assert.deepEqual(ui.all('.heirloom-tile.earned').map(tile => tile.dataset.id).sort(), [first.id, second.id, third.id, strength.id].sort());
  assert.equal(ui.query(`.heirloom-tile[data-id="${first.id}"]`).getAttribute('aria-label'), `${first.name}, earned`);
  assert.equal(ui.all('.heirloom-tile.locked').length, HEIRLOOMS.length - 4);
  assert.equal(ui.writes(), writes);

  // A full case adds a whole point, and a rating may pass 10 with it.
  const top = game.createGame({ seed: 55102, surname: 'Reed', firstName: 'Ada' });
  top.stats.creativity = 9.95;
  top.heirlooms = byStat('creativity').map(item => record(item.id));
  const full = await mount(top);
  assert.equal(full.query('.status-strip [data-stat="creativity"] .status-value').firstChild.textContent, (game.effectiveStats(top).creativity).toFixed(1));
  assert.ok(game.effectiveStats(top).creativity > 10);
  assert.equal(full.query('.status-strip [data-stat="creativity"] .rating-track').getAttribute('aria-valuemax'), game.effectiveStats(top).creativity.toFixed(1).replace(/\.0$/, ''));
  openHall(full);
  assert.equal(full.query('.heirloom-case[data-stat="creativity"] .heirloom-case-count').textContent, '10 of 10 · +1');
});

test('any place can be inspected: a challenge for one still to earn, its story and earner once held', async () => {
  const fixture = game.createGame({ seed: 55103, surname: 'Reed', firstName: 'Ada' });
  const [held, missing] = byStat('social');
  fixture.heirlooms = [record(held.id, { name: '<b>Bo</b> & "Reed"', age: 44, generation: 3 })];
  assert.equal(game.validateSave(fixture), true);
  const ui = await mount(fixture), before = ui.saved(), writes = ui.writes();
  openHall(ui);

  const lockedTile = ui.query(`.heirloom-tile[data-id="${missing.id}"]`);
  lockedTile.focus();
  ui.click(`.heirloom-tile[data-id="${missing.id}"]`);
  const dialog = ui.query('.heirloom-popup');
  assert.equal(dialog.getAttribute('role'), 'dialog');
  assert.equal(dialog.getAttribute('aria-modal'), 'true');
  assert.equal(dialog.getAttribute('aria-describedby'), 'heirloom-content');
  assert.equal(ui.query('#modal-title').textContent, missing.name);
  assert.equal(ui.query('.heirloom-popup .heirloom-bonus .stat-change').textContent, '+.1 Social');
  assert.ok(ui.query('.heirloom-popup .heirloom-bonus .stat-change').classList.contains('gain'));
  assert.match(ui.query('.heirloom-popup .heirloom-bonus .tag').textContent, /^(Mild|Moderate|Hard|Severe)$/);
  assert.equal(ui.query('.heirloom-popup .heirloom-challenge').textContent, missing.challenge);
  assert.equal(ui.query('.heirloom-popup .heirloom-status').textContent, 'Not yet earned.');
  assert.ok(ui.query('.heirloom-popup .heirloom-display').classList.contains('locked'));
  assert.equal(ui.all('.heirloom-popup .heirloom-story, .heirloom-popup .heirloom-earned').length, 0, 'the story is kept for the day it is earned');
  assert.equal(ui.query('#app').hasAttribute('inert'), true);
  ui.click('.heirloom-popup [data-action="close"]');
  assert.equal(ui.all('[role="dialog"]').length, 0);
  assert.equal(ui.document.activeElement, lockedTile, 'focus returns to the place that was inspected');

  ui.click(`.heirloom-tile[data-id="${held.id}"]`);
  assert.equal(ui.query('#modal-title').textContent, held.name);
  assert.equal(ui.query('.heirloom-popup .heirloom-challenge').textContent, held.challenge);
  assert.equal(ui.query('.heirloom-popup .heirloom-story').textContent, held.story);
  assert.equal(ui.query('.heirloom-popup .heirloom-earned').textContent, 'Earned by <b>Bo</b> & "Reed" at age 44, generation 3.');
  assert.equal(ui.all('.heirloom-popup .heirloom-earned b').length, 0, 'a saved name is shown as text, never as markup');
  assert.ok(ui.query('.heirloom-popup .heirloom-display').classList.contains('earned'));
  assert.equal(ui.all('.heirloom-popup .heirloom-status').length, 0);
  ui.click('.modal-backdrop');
  assert.equal(ui.all('[role="dialog"]').length, 0);

  // Every one of the seventy opens, names itself and states one challenge.
  for (const item of HEIRLOOMS) {
    ui.click(`.heirloom-tile[data-id="${item.id}"]`);
    assert.equal(ui.query('#modal-title').textContent, item.name);
    assert.equal(ui.query('.heirloom-popup .heirloom-bonus .stat-change').textContent, `+.1 ${LABELS[item.stat]}`);
    assert.equal(ui.query('.heirloom-popup .heirloom-challenge').textContent, item.challenge);
    ui.click('.heirloom-popup [data-action="close"]');
  }
  assert.deepEqual(ui.saved(), before);
  assert.equal(ui.writes(), writes, 'inspecting never writes the save');
});

test('the Heirlooms help popup is short and says what an heirloom does', async () => {
  const ui = await mount(game.createGame({ seed: 55104, surname: 'Reed', firstName: 'Ada' }));
  openHall(ui);
  ui.click('.heirloom-summary [data-action="topic-help"]');
  assert.equal(ui.query('.help-popup #modal-title').textContent, 'Heirlooms');
  const text = ui.query('.help-popup .modal-body').textContent;
  assert.equal(text, 'Complete a challenge to earn its heirloom for good; tap any place in the hall to see how. Each one adds +.1 to its rating for every character you play.');
  assert.ok((text.match(/(?<=\S)[.!?](?=\s|$)/g) || []).length <= 2 && text.split(/\s+/).length <= 45);
});

// The app plays a year with the life's own randomness, so pick a life whose
// next year is an ordinary one: alive at the end, with no choice to make.
function ordinaryYear(build) {
  for (let seed = 55101; seed < 55141; seed++) {
    const fixture = build(seed);
    const trial = structuredClone(fixture.state);
    if (game.advanceYear(trial).ok && trial.alive && !trial.pendingEvents.length) return fixture;
  }
  return assert.fail('fixture: a life whose next year is ordinary');
}

test('a year that earns heirlooms lists them in its review, under ratings that already include them', async () => {
  const { state } = ordinaryYear(seed => standingLife(seed));
  const ui = await mount(state);
  assert.equal(ui.all('[role="dialog"]').length, 0);
  ui.click('[data-action="advance"]');
  const saved = ui.saved();
  assert.ok(saved.yearSummary.heirlooms?.length, 'fixture: the year awards the heirlooms this life had already earned');
  assert.deepEqual(saved.heirlooms.map(entry => entry.id), saved.yearSummary.heirlooms);
  const block = ui.query('.year-review-modal .year-review-heirlooms');
  assert.equal(block.querySelector('h3').textContent, saved.yearSummary.heirlooms.length === 1 ? 'Heirloom earned' : 'Heirlooms earned');
  const rows = [...block.querySelectorAll('li')];
  assert.deepEqual(rows.map(row => row.dataset.heirloom), saved.yearSummary.heirlooms);
  for (const row of rows) {
    const item = game.heirloomById(row.dataset.heirloom);
    assert.equal(row.querySelector('strong').textContent, item.name);
    assert.equal(row.querySelector('.stat-change').textContent, `+.1 ${LABELS[item.stat]}`);
    assert.equal(row.querySelector('.heirloom-glyph').dataset.emoji, item.emoji);
  }
  // The review's ratings end where the header's begin.
  const effective = game.effectiveStats(saved);
  for (const key of Object.keys(effective)) assert.equal(saved.yearSummary.stats[key].after, effective[key]);
  assert.equal(block.closest('.year-changes, .year-review-events, .forecast-parents'), null);
  assert.equal(ui.query('#toast-root').textContent, '', 'the review announces them, so no toast repeats it');
  ui.click('.year-review-modal [data-action="close"]');
  assert.doesNotMatch(ui.query('#toast-root').textContent, /heirloom/i);

  // A year that earns nothing shows no block.
  const quiet = await mount(ordinaryYear(seed => ({ state: game.createGame({ seed, surname: 'Reed', firstName: 'Ada' }) })).state);
  quiet.click('[data-action="advance"]');
  assert.equal(Object.hasOwn(quiet.saved().yearSummary, 'heirlooms'), false);
  assert.equal(quiet.all('.year-review-modal').length, 1);
  assert.equal(quiet.all('.year-review-heirlooms').length, 0);
});

test('an heirloom earned by another action joins that action’s toast', async () => {
  const { state, earned } = standingLife();
  const ui = await mount(state);
  ui.click('.nav-list [data-tab="family"]');
  ui.click('[data-action="child"]');
  const saved = ui.saved();
  assert.ok(saved.heirlooms?.length && saved.heirlooms.every(entry => earned.includes(entry.id)));
  const notice = saved.heirlooms.length === 1 ? `Heirloom earned: ${game.heirloomById(saved.heirlooms[0].id).name}.` : `${saved.heirlooms.length} heirlooms earned.`;
  assert.equal(ui.query('#toast-root .toast').textContent, `Welcome to the family, little one. ${notice}`);
  for (const entry of saved.heirlooms) assert.deepEqual([entry.name, entry.age, entry.generation], [saved.name, saved.age, saved.generation]);
  // The notice is said once.
  ui.click('.nav-list [data-tab="year"]');
  ui.click('[data-action="menu"]');
  ui.click('.menu-list [data-action="export"]');
  assert.equal(ui.query('#toast-root .toast').textContent, 'Your story has been exported.');
  ui.click('.nav-list [data-tab="heirlooms"]');
  assert.deepEqual(ui.all('.heirloom-tile.earned').map(tile => tile.dataset.id).sort(), saved.heirlooms.map(entry => entry.id).sort());
});

test('heirlooms earned over several event choices are announced together after the last choice', async () => {
  const { state } = standingLife();
  state.lastYearEvents = ['community_project', 'adult_class'];
  state.pendingEvents = [{ eventId: 'community_project', age: state.age }, { eventId: 'adult_class', age: state.age }];
  assert.equal(game.validateSave(state), true);
  const ui = await mount(state);
  ui.click('[data-action="event-choice"][data-event="community_project"][data-choice="build"]');
  const first = ui.saved().heirlooms.map(entry => entry.id);
  assert.ok(first.length >= 1, 'fixture: the first choice counts what this life had already done');
  assert.equal(ui.query('#toast-root').textContent, '', 'a choice is still waiting, so nothing is announced yet');
  ui.click('[data-action="event-choice"][data-event="adult_class"][data-choice="creative"]');
  const all = ui.saved().heirlooms.map(entry => entry.id);
  assert.deepEqual(all, [...first, 'lopsided_vase']);
  assert.equal(ui.query('#toast-root .toast').textContent, `Choice saved. ${all.length} heirlooms earned.`);
  // The hall then shows every one of them.
  ui.click('.nav-list [data-tab="heirlooms"]');
  assert.equal(ui.all('.heirloom-tile.earned').length, all.length);
});

test('a new family keeps the hall, and says so before the old life is replaced', async () => {
  const fixture = game.createGame({ seed: 55105, surname: 'Reed', firstName: 'Ada' });
  const held = [record(byStat('health')[0].id), record(byStat('stability')[9].id, { name: 'Bo Reed', age: 85, generation: 2 })];
  fixture.heirlooms = structuredClone(held);
  const ui = await mount(fixture);
  ui.click('[data-action="menu"]');
  ui.click('.menu-list [data-action="new"]');
  assert.equal(ui.query('.modal-body .section-description').textContent, 'This replaces your saved life. Your heirlooms carry over.');
  ui.query('#new-surname').value = 'Vale';
  ui.query('#new-name').value = 'Cy';
  ui.click('[data-action="confirm-new"]');
  const next = ui.saved();
  assert.equal(next.name, 'Cy Vale');
  assert.deepEqual([next.age, next.generation, next.lineage.length], [0, 1, 0]);
  assert.deepEqual(next.heirlooms, held, 'the whole collection, with who earned each one');
  assert.equal(game.validateSave(next), true);
  assert.equal(ui.query('#toast-root .toast').textContent, 'Welcome to the Vale family.');
  ui.click('.nav-list [data-tab="heirlooms"]');
  assert.equal(ui.query('.heirloom-summary .tag').textContent, `2 OF ${HEIRLOOMS.length}`);

  // Without heirlooms the dialog keeps its single sentence.
  const plain = await mount(game.createGame({ seed: 55106, surname: 'Reed', firstName: 'Ada' }));
  plain.click('[data-action="menu"]');
  plain.click('.menu-list [data-action="new"]');
  assert.equal(plain.query('.modal-body .section-description').textContent, 'This replaces your saved life.');
  plain.click('[data-action="confirm-new"]');
  assert.equal(Object.hasOwn(plain.saved(), 'heirlooms'), false);
});

test('restoring a story brings its own hall exactly, with a warning for heirlooms left behind', async () => {
  const [a, b, c] = byStat('attractiveness');
  const current = game.createGame({ seed: 55107, surname: 'Reed', firstName: 'Ada' });
  current.heirlooms = [record(a.id), record(b.id), record(c.id)];
  const incoming = game.createGame({ seed: 55108, surname: 'Vale', firstName: 'Cy' });
  incoming.heirlooms = [record(a.id, { name: 'Cy Vale', age: 12 })];
  const raw = JSON.stringify(incoming);
  const ui = await mount(current);
  await ui.change('#import-file', { size: raw.length, text: async () => raw });
  assert.equal(ui.query('.modal-body .restore-heirlooms').textContent, 'That story does not hold 2 of your heirlooms; restoring it leaves them behind.');
  assert.deepEqual(ui.saved(), current, 'nothing changes until the restore is confirmed');
  ui.click('#restore-save');
  assert.deepEqual(ui.saved(), incoming, 'the restored story is exactly what was exported');

  // One heirloom left behind, and none left behind.
  const one = structuredClone(incoming); one.heirlooms = [record(b.id)];
  const single = JSON.stringify(one);
  await ui.change('#import-file', { size: single.length, text: async () => single });
  assert.equal(ui.query('.modal-body .restore-heirlooms').textContent, 'That story does not hold one of your heirlooms; restoring it leaves it behind.');
  ui.click('.modal [data-action="close"]');
  const superset = structuredClone(incoming); superset.heirlooms = [record(a.id, { name: 'Cy Vale', age: 12 }), record(c.id)];
  const more = JSON.stringify(superset);
  await ui.change('#import-file', { size: more.length, text: async () => more });
  assert.equal(ui.all('.restore-heirlooms').length, 0);
  ui.click('#restore-save');
  assert.deepEqual(ui.saved(), superset);

  // A file whose collection is malformed is not a save, and changes nothing.
  const forged = structuredClone(incoming); forged.heirlooms = [record('heirloom_that_never_existed')];
  const bad = JSON.stringify(forged);
  await ui.change('#import-file', { size: bad.length, text: async () => bad });
  assert.match(ui.query('#toast-root .toast').textContent, /isn’t a valid Lifelines save/);
  assert.deepEqual(ui.saved(), superset, 'an invalid import never overwrites a valid life');
});

test('an unreadable stored life still hands on an intact collection', async () => {
  const [first] = byStat('strength');
  const broken = JSON.stringify({ version: 1, age: 10, heirlooms: [record(first.id, { name: 'Old Reed', age: 60, generation: 5 })] });
  const ui = await mount(broken);
  assert.match(ui.query('#toast-root').textContent, /could not be read/);
  assert.equal(ui.storage.get(SAVE_KEY), broken, 'the unreadable save is kept until a family is named');
  ui.query('#new-surname').value = 'newman';
  ui.click('[data-action="confirm-new"]');
  const next = ui.saved();
  assert.equal(game.validateSave(next), true);
  assert.deepEqual(next.heirlooms, [record(first.id, { name: 'Old Reed', age: 60, generation: 5 })]);

  // A collection that is itself damaged is not carried.
  const worse = JSON.stringify({ version: 1, age: 10, heirlooms: [record('heirloom_that_never_existed')] });
  const fresh = await mount(worse);
  fresh.query('#new-surname').value = 'newman';
  fresh.click('[data-action="confirm-new"]');
  assert.equal(Object.hasOwn(fresh.saved(), 'heirlooms'), false);
});
