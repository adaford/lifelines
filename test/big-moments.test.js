import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, advanceYear, eventOdds, validateSave, migrateSave, EVENTS } from '../engine.js';
import { FAMILY_EVENTS } from '../family-events.js';
import { defaultFocus } from '../focus-rules.js';
import { createSchoolRecord } from '../school.js';
import { changedRating } from '../rating-changes.js';
import { keepsOwnOdds } from '../event-rates.js';

const copy = value => structuredClone(value);
const round = value => Math.round(value * 100) / 100;
const steady = { mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1, fameRandom: () => 1 };
const personal = EVENTS.filter(event => event.category === 'Big moments');
const family = FAMILY_EVENTS.filter(event => event.category === 'Big family moments');
const size = event => Math.max(Math.abs(event.relationship || 0), ...Object.values({ ...event.statChanges, ...event.playerChanges, ...event.subjectChanges }).map(Math.abs));

function teen(seed, age) {
  const state = createGame({ seed });
  Object.assign(state, { age, maturityAge: 18, conditions: [], effects: [], lifestyle: 5 });
  for (const person of [state, ...state.parents]) for (const key of Object.keys(person.stats)) { person.stats[key] = 5; person.aptitudes[key] = 0; }
  state.school = createSchoolRecord(state);
  state.focus = defaultFocus(state);
  return state;
}
// Plays one year in which only the named roll succeeds; every other roll still happens.
function rollOnly(state, id) {
  const odds = eventOdds(state).filter(roll => roll.chance > 0);
  assert.ok(odds.some(roll => roll.id === id), `${id} is eligible`);
  let rng = state.rng;
  const random = () => {
    rng = (rng + 0x6D2B79F5) >>> 0;
    let value = rng;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
  for (let index = odds.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [odds[index], odds[other]] = [odds[other], odds[index]];
  }
  let calls = 0;
  assert.equal(advanceYear(state, { ...steady, eventRandom: () => odds[calls++].id === id ? 0 : 1 }).ok, true);
}
function quietYear(state) {
  assert.equal(advanceYear(state, { ...steady, eventRandom: () => 1 }).ok, true);
}
function reload(state) {
  assert.equal(validateSave(state), true);
  assert.deepEqual(migrateSave(copy(state)), state);
}

test('big moments add a spectrum of rarer, larger changes that keep their own odds (record 052)', () => {
  assert.equal(personal.length, 57);
  assert.equal(family.length, 17);
  for (const event of [...personal, ...family]) {
    assert.ok(keepsOwnOdds(event), `${event.id} keeps its own odds`);
    assert.ok(['moderate', 'major'].includes(event.severity), event.id);
    assert.ok(event.baseChance <= .004, `${event.id} is rare`);
    assert.ok(size(event) >= .5 && size(event) <= 1.5, `${event.id}: ${size(event)}`);
  }
  const sizes = new Set([...personal, ...family].map(size));
  for (const amount of [.5, .6, .75, .8, 1, 1.25, 1.5]) assert.ok(sizes.has(amount), `a moment of size ${amount}`);
  assert.ok(personal.some(event => Object.keys(event.statChanges || {}).length === 2), 'some moments change two ratings');
  for (const kind of ['positive', 'negative']) assert.ok([...personal, ...family].filter(event => event.kind === kind).length >= 30, kind);
  // The owner's two examples.
  assert.equal(family.find(event => event.id === 'household_parent_blowup').relationship, -1.5);
  assert.deepEqual(personal.find(event => event.id === 'big_acne_cleared').statChanges, { attractiveness: 1 });
});

test('clearing up acne raises Attractiveness by a full point and changes nothing else', () => {
  const state = teen(52301, 15), control = copy(state);
  for (const person of [state, control]) person.stats.intelligence = 9;
  rollOnly(state, 'big_acne_cleared');
  quietYear(control);
  assert.deepEqual(state.lastYearEvents, ['big_acne_cleared']);
  assert.equal(state.stats.attractiveness, changedRating(control.stats.attractiveness, 1));
  for (const key of Object.keys(state.stats).filter(key => key !== 'attractiveness')) assert.equal(state.stats[key], control.stats[key], key);
  assert.ok(state.history.some(memory => memory.title === 'Clear skin at last'));
  reload(state);
});

test('a major blowup with a parent costs 1.5 relationship points and changes no rating', () => {
  const state = teen(52302, 14), control = copy(state), parent = state.parents[0];
  rollOnly(state, `household_parent_blowup:${parent.id}`);
  quietYear(control);
  assert.deepEqual(state.lastYearEvents, [`household_parent_blowup:${parent.id}`]);
  assert.equal(state.parents[0].relationship, round(control.parents[0].relationship - 1.5));
  assert.deepEqual(state.parents[0].stats, control.parents[0].stats);
  assert.deepEqual(state.stats, control.stats);
  reload(state);
});
