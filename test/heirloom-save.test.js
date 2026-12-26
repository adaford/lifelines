// Record 055: heirlooms are optional saved state. These checks cover what a
// save may hold, that loading and reading never award or change anything, and
// that lives saved before the feature keep working exactly.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as game from '../engine.js';
import { HEIRLOOMS, HEIRLOOM_BONUS, validHeirloomCollection, validYearHeirlooms } from '../heirlooms.js';

// The runtime frozen just before record 055. It lives only in local checkouts,
// so the comparisons with it skip without it.
const baselineUrl = new URL('../.baselines/pre-heirlooms/engine.js', import.meta.url);
const baseline = existsSync(baselineUrl) ? await import(baselineUrl.href) : null;
const withBaseline = { skip: baseline ? false : 'Optional .baselines/pre-heirlooms is absent' };
const calm = { eventRandom: () => 1, mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1, fameRandom: () => 1 };
const copy = value => structuredClone(value);
const encoded = value => JSON.stringify(value);
const record = (id, overrides = {}) => ({ id, name: 'Ada Reed', age: 30, generation: 1, ...overrides });

function resolveAll(runtime, state) {
  while (state.pendingEvents.length) {
    const pending = state.pendingEvents[0];
    const [choice] = runtime.pendingEventChoices(runtime.EVENTS.find(event => event.id === pending.eventId), pending);
    assert.equal(runtime.resolveEventChoice(state, choice.id, pending.eventId, pending.subjectId).ok, true);
  }
}
function step(runtime, state) {
  if (runtime.needsEducationChoice(state)) assert.equal(runtime.chooseEducation(state, 'work').ok, true);
  assert.equal(runtime.advanceYear(state, calm).ok, true);
  resolveAll(runtime, state);
}
function lifeAt(runtime, age, seed) {
  const state = runtime.createGame({ seed });
  while (state.age < age) step(runtime, state);
  return state;
}
function rejected(state, mutate, label) {
  const invalid = copy(state); mutate(invalid);
  const before = copy(invalid);
  assert.equal(game.validateSave(invalid), false, label);
  assert.equal(game.migrateSave(invalid), null, label);
  assert.deepEqual(invalid, before, `${label}: no repair or mutation`);
}

test('a saved collection round-trips exactly, and a life without one has no field at all', () => {
  const fresh = game.createGame({ seed: 55001 });
  assert.equal(Object.hasOwn(fresh, 'heirlooms'), false, 'a new family holds no field until it earns an heirloom');
  assert.equal(game.validateSave(fresh), true);

  const state = lifeAt(game, 6, 55001);
  delete state.heirlooms; delete state.yearSummary.heirlooms;
  state.heirlooms = [record(HEIRLOOMS[0].id, { age: 6 }), record(HEIRLOOMS.at(-1).id, { name: 'Bo Reed', age: 85, generation: 4 })];
  state.yearSummary.heirlooms = [HEIRLOOMS[0].id];
  const saved = encoded(state);
  assert.equal(game.validateSave(state), true);
  assert.deepEqual(game.migrateSave(JSON.parse(saved)), state);
  game.effectiveStats(state); game.annualForecast(state); game.eventOdds(state); game.statPercentiles(state); game.successionInfo(state);
  assert.equal(encoded(state), saved, 'validation, reload and reads preserve every saved byte');
  assert.equal(encoded(game.migrateSave(JSON.parse(saved))), saved);

  const whole = copy(state);
  whole.heirlooms = HEIRLOOMS.map(item => record(item.id));
  whole.yearSummary.heirlooms = HEIRLOOMS.map(item => item.id);
  assert.equal(game.validateSave(whole), true, 'a complete hall is a valid save');
});

test('a malformed collection or review list is refused and never repaired', () => {
  const state = lifeAt(game, 6, 55002);
  delete state.heirlooms; delete state.yearSummary.heirlooms;
  const [first, second] = HEIRLOOMS;
  state.heirlooms = [record(first.id)];
  assert.equal(game.validateSave(state), true);
  const cases = [
    ['an empty list (no heirlooms is an absent field)', s => { s.heirlooms = []; }],
    ['null', s => { s.heirlooms = null; }],
    ['an object instead of a list', s => { s.heirlooms = { 0: record(first.id) }; }],
    ['a bare id', s => { s.heirlooms = [first.id]; }],
    ['an unknown heirloom', s => { s.heirlooms = [record('heirloom_that_never_existed')]; }],
    ['the same heirloom twice', s => { s.heirlooms = [record(first.id), record(first.id)]; }],
    ['an extra field', s => { s.heirlooms = [{ ...record(first.id), bonus: 5 }]; }],
    ['a missing field', s => { delete s.heirlooms[0].generation; }],
    ['an empty name', s => { s.heirlooms[0].name = ''; }],
    ['a name longer than any character name', s => { s.heirlooms[0].name = 'x'.repeat(51); }],
    ['a name that is not text', s => { s.heirlooms[0].name = 7; }],
    ['a fractional age', s => { s.heirlooms[0].age = 30.5; }],
    ['a negative age', s => { s.heirlooms[0].age = -1; }],
    ['an age past the last playable year', s => { s.heirlooms[0].age = 86; }],
    ['generation zero', s => { s.heirlooms[0].generation = 0; }],
    ['a fractional generation', s => { s.heirlooms[0].generation = 1.5; }],
    ['more heirlooms than exist', s => { s.heirlooms = [...HEIRLOOMS.map(item => record(item.id)), record(first.id)]; }],
    ['a review list naming an heirloom the family does not hold', s => { s.yearSummary.heirlooms = [second.id]; }],
    ['a review list with a repeat', s => { s.yearSummary.heirlooms = [first.id, first.id]; }],
    ['an empty review list', s => { s.yearSummary.heirlooms = []; }],
    ['a review list that is not a list', s => { s.yearSummary.heirlooms = first.id; }],
    ['a review list without a collection', s => { delete s.heirlooms; s.yearSummary.heirlooms = [first.id]; }],
  ];
  for (const [label, mutate] of cases) rejected(state, mutate, label);
  assert.equal(validHeirloomCollection(undefined), false);
  assert.equal(validYearHeirlooms([first.id], undefined), false);
});

test('loading and reading a life that already meets challenges awards nothing; its next action does', () => {
  const state = lifeAt(game, 71, 55003);
  assert.ok(state.heirlooms?.length, 'fixture: a long calm life earns heirlooms');
  const earned = state.heirlooms.map(entry => entry.id);
  // The same life as a build before record 055 saved it.
  const old = copy(state);
  delete old.heirlooms; delete old.yearSummary.heirlooms;
  const saved = encoded(old);
  assert.equal(game.validateSave(old), true);
  const loaded = game.migrateSave(JSON.parse(saved));
  assert.equal(encoded(loaded), saved, 'loading changes nothing and awards nothing');
  game.effectiveStats(loaded); game.annualForecast(loaded); game.eventOdds(loaded); game.mortalityOdds(loaded);
  game.successionInfo(loaded); game.offeredJobs(loaded); game.focusLimits(loaded); game.setFocus(loaded, 'work', loaded.focus.work);
  assert.equal(encoded(loaded), saved, 'reads and focus changes award nothing');
  assert.equal(game.dismissYearSummary(loaded).ok, true);
  assert.equal(Object.hasOwn(loaded, 'heirlooms'), false);

  // Adopting a child is an action whose own randomness, ids and journal entry
  // do not depend on ratings. One copy earns its standing heirlooms through
  // it; the other already holds exactly those, so it earns none.
  const earning = game.migrateSave(JSON.parse(saved));
  assert.equal(game.haveChild(earning).ok, true);
  const standing = earning.heirlooms.map(entry => entry.id);
  assert.ok(standing.length && standing.every(id => earned.includes(id)), 'challenges the life already met are honoured by its next action');
  for (const entry of earning.heirlooms) assert.deepEqual([entry.name, entry.age, entry.generation], [earning.name, earning.age, earning.generation]);
  assert.equal(game.validateSave(earning), true);
  const holding = game.migrateSave(JSON.parse(saved));
  holding.heirlooms = copy(earning.heirlooms);
  assert.equal(game.haveChild(holding).ok, true);
  assert.deepEqual(holding.heirlooms, earning.heirlooms, 'an heirloom is earned once');
  assert.equal(earning.rng, holding.rng, 'an award draws no randomness');
  assert.equal(earning.nextId, holding.nextId, 'an award takes no id');
  assert.deepEqual(earning.history, holding.history, 'an award writes no journal entry');
  assert.equal(encoded({ ...earning, heirlooms: null }), encoded({ ...holding, heirlooms: null }), 'nothing but the collection differs');

  // A year's review lists exactly what that year awarded.
  assert.equal(game.advanceYear(loaded, calm).ok, true);
  assert.deepEqual(loaded.yearSummary.heirlooms, loaded.heirlooms.map(entry => entry.id));
  assert.equal(game.validateSave(loaded), true);
  const held = loaded.heirlooms.length;
  assert.equal(game.advanceYear(loaded, calm).ok, true);
  assert.deepEqual(loaded.yearSummary.heirlooms ?? [], loaded.heirlooms.slice(held).map(entry => entry.id), 'a later year lists only its own');
  assert.equal(game.validateSave(loaded), true);
});

// Record 056 came later. It slows gains above 8.0, marks each life with
// familyScale and spreads the looks of new people more widely. The lives below
// never pass 8.0, so those last two are all that sets them apart.
const beforeSteepTop = state => {
  const { familyScale, ...rest } = copy(state);
  assert.equal(familyScale, state.familyScale === undefined ? undefined : 1);
  for (const person of rest.encounters) delete person.stats.attractiveness;
  return encoded(rest);
};
const highest = state => Math.max(...Object.values(state.stats), ...[...state.parents, ...state.siblings].flatMap(person => [...Object.values(person.stats), person.relationship]));

test('a life saved before record 055 plays on exactly as before until it earns an heirloom', withBaseline, () => {
  for (const seed of [55011, 55024, 55039]) {
    const now = game.createGame({ seed }), then = baseline.createGame({ seed });
    assert.equal(beforeSteepTop(now), beforeSteepTop(then), 'a new life is unchanged');
    let awarded = false;
    while (!awarded && now.age < 85) {
      step(game, now); step(baseline, then);
      assert.ok(highest(then) <= 8, `seed ${seed}: fixture stays below the steep top`);
      if (!now.heirlooms) { assert.equal(beforeSteepTop(now), beforeSteepTop(then), `seed ${seed}, age ${now.age}: nothing differs before the first heirloom`); continue; }
      awarded = true;
      // The award itself: the collection, the review's list and the +0.1 it
      // adds to the reviewed ratings. Everything else is the same year.
      const bonus = Object.fromEntries(Object.keys(now.stats).map(key => [key, 0]));
      for (const entry of now.heirlooms) bonus[game.heirloomById(entry.id).stat] += HEIRLOOM_BONUS;
      for (const key of Object.keys(now.stats)) {
        assert.equal(now.yearSummary.stats[key].before, then.yearSummary.stats[key].before);
        assert.equal(now.yearSummary.stats[key].after, Math.round((then.yearSummary.stats[key].after + bonus[key]) * 100) / 100, `${key} is reviewed with its heirlooms`);
        assert.equal(game.effectiveStats(now)[key], now.yearSummary.stats[key].after, 'the review ends where the next year starts');
      }
      const rest = copy(now);
      delete rest.heirlooms; delete rest.yearSummary.heirlooms; rest.yearSummary.stats = then.yearSummary.stats;
      assert.equal(beforeSteepTop(rest), beforeSteepTop(then), `seed ${seed}: an award draws no randomness, takes no id and writes no journal entry`);
    }
    assert.ok(awarded, `seed ${seed}: fixture earns an heirloom`);
  }
});

test('saves cross between the old and new builds in both directions', withBaseline, () => {
  const old = lifeAt(baseline, 40, 55021);
  const saved = encoded(old);
  assert.equal(game.validateSave(old), true, 'an old save is a valid save');
  assert.equal(encoded(game.migrateSave(JSON.parse(saved))), saved, 'and loads byte for byte');
  for (const read of ['effectiveStats', 'annualForecast', 'eventOdds', 'mortalityOdds', 'successionInfo']) {
    assert.deepEqual(game[read](old), baseline[read](old), `${read} reads an old save as the old build did`);
  }
  assert.equal(encoded(old), saved);

  // A build cached from before the feature still accepts a save that holds heirlooms.
  const current = lifeAt(game, 40, 55021);
  current.heirlooms = [record(HEIRLOOMS[0].id)];
  current.yearSummary.heirlooms = [HEIRLOOMS[0].id];
  assert.equal(game.validateSave(current), true);
  assert.equal(baseline.validateSave(current), true, 'the old validator ignores the new optional fields');
  assert.deepEqual(baseline.migrateSave(copy(current)), current, 'and keeps them through a reload');
});
