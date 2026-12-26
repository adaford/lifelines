// Record 056: every 0–10 scale is steep at its top, people met can be striking
// at any dating potential, and a life saved before the change keeps every
// rating it shows. Heirloom targets are covered in heirlooms.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as game from '../engine.js';
import { climb, ratingChange, changedRating } from '../rating-changes.js';
import { SCALE_BALANCE } from '../balance.js';
import { inheritRatings } from '../genetics.js';
import { fameNextRating, fameStartingRating } from '../fame.js';
import { createProspects, datingPotential, datingHeightRating } from '../relationships.js';
import { heightReference } from '../growth.js';

const RATINGS = ['health', 'stability', 'attractiveness', 'intelligence', 'strength', 'social', 'creativity'];
const calm = { eventRandom: () => 1, mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1, fameRandom: () => 1 };
const copy = value => structuredClone(value);
const encoded = value => JSON.stringify(value);
const round = value => Math.round(value * 100) / 100;
const bound = value => Math.max(0, Math.min(10, value));
const near = (actual, expected, label) => assert.ok(Math.abs(actual - expected) < 1e-9, `${label ?? 'close'}: ${actual} versus ${expected}`);

// The rules as they were before record 056.
const flatRating = (current, amount) => round(bound(current + ratingChange(current, amount)));
function flatFamilyStats(state) {
  const partner = state.partner && state.partner.alive !== false ? state.partner : null;
  const children = state.children.filter(child => child.alive !== false && child.age < 18).length;
  return { ...state.stats,
    social: round(bound(state.stats.social + (partner ? partner.married ? .9 : .7 : 0) + Math.min(1.2, children * .2))),
    stability: round(bound(state.stats.stability + (partner ? partner.married ? .8 : .6 : 0))) };
}

const EVENT_BY_ID = new Map(game.EVENTS.map(event => [event.id, event]));
function settle(state) {
  while (state.pendingEvents.length) {
    const pending = state.pendingEvents[0], [choice] = game.pendingEventChoices(EVENT_BY_ID.get(pending.eventId), pending);
    assert.equal(game.resolveEventChoice(state, choice.id, pending.eventId, pending.subjectId).ok, true);
  }
  if (game.needsEducationChoice(state)) assert.equal(game.chooseEducation(state, 'work').ok, true);
}
function year(state) {
  settle(state);
  if (!game.advanceYear(state, calm).ok) { state.focus = game.fitFocusAllocation(state, state.focus); assert.equal(game.advanceYear(state, calm).ok, true); }
  settle(state);
}
const lives = new Map();
function lifeAt(age, seed = 56001) {
  const key = `${seed}:${age}`;
  if (!lives.has(key)) {
    const state = game.createGame({ seed, surname: 'Reed', firstName: 'Ada' });
    while (state.age < age) year(state);
    assert.equal(game.validateSave(state), true);
    lives.set(key, state);
  }
  const state = copy(lives.get(key));
  delete state.heirlooms; if (state.yearSummary) delete state.yearSummary.heirlooms;
  return state;
}
// The same life, married through the engine's own offers.
function married(age = 30) {
  const state = lifeAt(age);
  state.conditions = []; state.yearSummary = null;
  for (let guard = 0; !state.partner && guard < 20; guard++) {
    for (const person of [...state.encounters]) if (game.respondToEncounter(state, person.id, 'relationship').accepted) break;
    if (!state.partner) year(state);
  }
  assert.ok(state.partner, 'fixture: someone says yes');
  Object.assign(state.partner, { relationship: 6, yearsTogether: 4, married: true });
  delete state.heirlooms; if (state.yearSummary) delete state.yearSummary.heirlooms;
  assert.equal(game.validateSave(state), true, 'fixture: a married life is a valid save');
  return state;
}
// The ordinary gain needed to climb from 8.0 to a value.
function effort(target) {
  let low = 0, high = 1e6;
  for (let step = 0; step < 200; step++) { const middle = (low + high) / 2; if (climb(8, middle) < target) low = middle; else high = middle; }
  return low;
}

test('a gain counts in full up to 8.0; above it each step takes far more than the one before', () => {
  assert.deepEqual(SCALE_BALANCE, { steepFrom: 8, steepness: 2.5 });
  for (const value of [0, 2.5, 5, 7, 7.99, 8]) for (const amount of [0, .01, .3, 1, 3]) {
    if (value + amount <= 8) assert.equal(climb(value, amount), value + amount, `${value} + ${amount}`);
  }
  for (const value of [0, .2, 5, 8, 9.7, 10]) for (const amount of [.01, .5, 3]) near(climb(value, -amount), Math.max(0, value - amount), 'a loss counts in full');
  assert.equal(climb(9.3, 0), 9.3); assert.equal(climb(9.3, undefined), 9.3);
  assert.equal(climb(10, 2), 10); assert.equal(climb(-3, 1), 1); assert.equal(climb(14, 0), 10);

  // The scale is logarithmic in spirit: 9.8 to 9.9 costs more than 8 to 9.8.
  const nine = effort(9), half = effort(9.5), eight = effort(9.8), last = effort(9.9);
  assert.ok(nine > 2 && nine < 3, `8 to 9 takes ${nine}`);
  assert.ok(half - nine > 2 * nine, `9 to 9.5 takes ${half - nine}`);
  assert.ok(eight - half > 3 * half, `9.5 to 9.8 takes ${eight - half}`);
  assert.ok(last - eight > 1.5 * eight, `9.8 to 9.9 takes ${last - eight}`);
  assert.ok(climb(8, 1e6) < 10 && climb(9.99, 1000) < 10, 'no gain finishes the climb');

  // One large gain goes exactly as far as the same gain in small steps, so
  // nothing is won by splitting it, and more is always worth more.
  let value = 7.4;
  for (let step = 0; step < 2000; step++) value = climb(value, .01);
  near(value, climb(7.4, 20), 'gains add up');
  for (let start = 0; start < 10; start += .5) {
    assert.ok(climb(start, .4) < climb(start, .5));
    assert.ok(climb(start, .4) < climb(start + .1, .4));
  }
});

test('personal ratings keep their old pace up to 8.0 and lose exactly as before', () => {
  for (let step = 0; step <= 200; step++) for (const amount of [.02, .1, .3, .8, 1.5]) {
    const current = step / 20, before = flatRating(current, amount), after = changedRating(current, amount);
    assert.equal(changedRating(current, -amount), flatRating(current, -amount), `${current} - ${amount}`);
    if (before <= 8) assert.equal(after, before, `${current} + ${amount}`);
    else assert.ok(after <= before && after >= current, `${current} + ${amount}: ${after}`);
  }
  // A whole life of large yearly gains stops short of a printed 10.0.
  let rating = 6;
  for (let age = 5; age <= 85; age++) rating = changedRating(rating, .5);
  assert.ok(rating > 9.3 && rating < 9.75, `eighty strong years reach ${rating}`);
});

test('Fame climbs the same scale, keeps hundredths, and is only written about when its shown value moves', () => {
  const person = rating => ({ age: 30, fame: { kind: 'personal', activityId: null, rating, support: 0, startedAge: 20 }, focus: { self: 4 } });
  assert.equal(fameNextRating(person(5)), 5.6);
  assert.equal(fameNextRating(person(7.4)), 8);
  assert.equal(fameNextRating(person(9)), round(climb(9, .6)));
  let rating = 8, years = 0;
  while (rating < 9.45) { rating = fameNextRating(person(rating)); years++; }
  assert.ok(years >= 12 && years <= 20, `9.5 takes ${years} years at full focus`);
  for (; years < 85; years++) rating = fameNextRating(person(rating), 3);
  assert.ok(rating < 9.85, `a lifetime of luck reaches ${rating}`);
  assert.equal(fameStartingRating(1.5), 8);
  assert.ok(fameStartingRating(3) < 9.5, 'nobody starts out at the top');

  const state = lifeAt(30);
  // No perks, so none changes the focus budget (nor last year's review of it).
  state.conditions = []; state.yearSummary = null; state.focus = { work: 1, social: 2, family: 1, self: 4 };
  for (const [start, written] of [[9.6, 0], [5, 1]]) {
    const famous = copy(state);
    famous.fame = { kind: 'personal', activityId: null, rating: start, support: 0, startedAge: 20 };
    assert.equal(game.validateSave(famous), true);
    assert.equal(game.advanceYear(famous, calm).ok, true);
    assert.ok(famous.fame.rating > start, 'the year still counts');
    assert.equal(famous.history.filter(entry => entry.title === 'Your year in the spotlight').length, written, `from ${start}`);
    assert.equal(game.validateSave(famous), true);
    assert.deepEqual(game.migrateSave(copy(famous)), famous, 'hundredths survive a reload');
  }
  const save = copy(state);
  save.fame = { kind: 'personal', activityId: null, rating: 9.53, support: 0, startedAge: 20 };
  assert.equal(game.validateSave(save), true);
  save.fame.rating = 9.531;
  assert.equal(game.validateSave(save), false);
});

test('relationships climb the same scale and still fall in full', () => {
  let highest = 0;
  for (let seed = 1; seed <= 1500; seed++) for (const parent of game.createGame({ seed }).parents) highest = Math.max(highest, parent.relationship);
  assert.ok(highest > 8.5 && highest < 9, `the closest first bond is ${highest}`);

  const family = married();
  assert.equal(game.haveChild(family).ok, true);
  const people = state => [state.parents[0], state.partner, state.children[0]];
  const yearly = (start, points) => {
    const state = copy(family); state.focus = { work: 1, social: 1, family: points, self: 2 };
    for (const person of people(state)) person.relationship = start;
    assert.equal(game.validateSave(state), true);
    assert.equal(game.advanceYear(state, calm).ok, true);
    return people(state).map(person => person.relationship);
  };
  const low = yearly(6, 4), high = yearly(9, 4);
  high.forEach((value, index) => {
    assert.ok(low[index] > 6 && value > 9, 'attention always helps');
    near(value, round(climb(9, low[index] - 6)), 'the same attention climbs the steep top');
    assert.ok(value - 9 < (low[index] - 6) / 2);
  });
  const calmLoss = yearly(6, 1), topLoss = yearly(9.5, 1);
  topLoss.forEach((value, index) => near(9.5 - value, 6 - calmLoss[index], 'neglect costs the same at the top'));
});

test('children of outstanding parents are not simply born at 10', () => {
  const parent = value => ({ stats: Object.fromEntries(RATINGS.map(key => [key, value])) });
  const child = (value, draw) => inheritRatings([parent(value), parent(value)], () => draw).intelligence;
  for (const draw of [-3, -1, 0, 1]) near(child(6, draw) - 6, round(child(5, draw) - 5), 'an ordinary family is unchanged');
  for (const draw of [-3, -1]) near(child(9.5, draw), round(9.5 + child(5, draw) - 5), 'variation downward counts in full');
  assert.equal(child(9.5, 0), 9.5);
  assert.ok(child(9.5, 3) > 9.5 && child(9.5, 3) < 9.75, `the luckiest child of two 9.5s is born at ${child(9.5, 3)}`);
});

test('a partner and children lift Social and Mental stability along the same scale', () => {
  const state = married();
  assert.equal(state.familyScale, 1, 'a life begun under the new rule carries its mark');
  for (const [social, stability] of [[5, 5], [7.1, 7.2], [8, 8], [9.2, 9.4], [10, 10]]) {
    Object.assign(state.stats, { social, stability });
    for (const spouse of [true, false]) {
      state.partner.married = spouse;
      const shown = game.effectiveStats(state);
      assert.equal(shown.social, round(climb(social, spouse ? .9 : .7)));
      assert.equal(shown.stability, round(climb(stability, spouse ? .8 : .6)));
      if (social <= 7.1) assert.deepEqual([shown.social, shown.stability], [flatFamilyStats(state).social, flatFamilyStats(state).stability], 'nothing changes up to 8.0');
    }
  }
});

test('a life saved before the change loads unchanged and never drops without a cause', () => {
  const saved = married();
  delete saved.familyScale;
  Object.assign(saved.stats, { social: 9.4, stability: 9.3 });
  const text = encoded(saved);
  const loaded = game.migrateSave(JSON.parse(text));
  assert.equal(encoded(loaded), text, 'loading adds no mark and changes nothing');
  assert.deepEqual([game.effectiveStats(loaded).social, game.effectiveStats(loaded).stability], [10, 10], 'it shows what it always showed');
  assert.deepEqual(game.effectiveStats(loaded), flatFamilyStats(loaded));
  game.annualForecast(loaded); game.eventOdds(loaded); game.statPercentiles(loaded); game.successionInfo(loaded);
  assert.equal(encoded(loaded), text, 'reads leave it alone');

  // While its family still lifts a rating past 8.0 it keeps the old support,
  // and the forecast says exactly what the year then does.
  for (let count = 0; count < 5; count++) {
    settle(loaded);
    const forecast = game.annualForecast(loaded);
    assert.equal(game.advanceYear(loaded, calm).ok, true);
    assert.equal(Object.hasOwn(loaded, 'familyScale'), false);
    assert.deepEqual(game.effectiveStats({ ...loaded, heirlooms: undefined }).social, flatFamilyStats(loaded).social);
    if (!loaded.yearSummary.heirlooms) assert.equal(loaded.yearSummary.stats.social.after, forecast.stats.social.after);
    assert.equal(game.validateSave(loaded), true);
  }

  // The year in which both rules agree on every rating, it changes over.
  for (const prepare of [state => { state.partner = null; }, state => { Object.assign(state.stats, { social: 6, stability: 6 }); }]) {
    const state = game.migrateSave(JSON.parse(text)); prepare(state);
    const marked = { ...copy(state), familyScale: 1 };
    assert.deepEqual(game.effectiveStats(state), game.effectiveStats(marked));
    assert.equal(game.advanceYear(state, calm).ok, true);
    assert.equal(game.advanceYear(marked, calm).ok, true);
    assert.equal(state.familyScale, 1);
    assert.deepEqual(state, marked, 'and lives on exactly as a new life would');
    assert.equal(game.validateSave(state), true);
    assert.deepEqual(game.migrateSave(copy(state)), state);
  }
});

test('the family mark is optional and strictly validated, and every heir begins under the new rule', () => {
  const state = lifeAt(30);
  for (const value of [0, 2, true, '1', null]) {
    const invalid = { ...copy(state), familyScale: value };
    assert.equal(game.validateSave(invalid), false, String(value));
    assert.equal(game.migrateSave(invalid), null);
  }
  const elder = lifeAt(66);
  delete elder.familyScale;
  assert.equal(game.validateSave(elder), true);
  const [heir] = game.successionInfo(elder).candidates;
  const before = copy(heir.stats);
  assert.equal(game.succeed(elder, heir.id).ok, true);
  assert.equal(elder.familyScale, 1);
  assert.deepEqual(elder.stats, before, 'an heir arrives with the ratings the preview showed');
  assert.equal(game.validateSave(elder), true);
});

test('people met can be striking at any dating potential, and ordinary looks are unchanged', () => {
  // Every input at one value, height included, so that it is the potential too.
  const heights = Array.from({ length: 600 }, (_, index) => heightReference(20, 'male').median / 2.54 - 12 + index / 25);
  const actor = (value, age = 20) => {
    const height = heights.reduce((best, inches) => Math.abs(datingHeightRating({ height: inches, growthSex: 'male' }) - value) < Math.abs(datingHeightRating({ height: best, growthSex: 'male' }) - value) ? inches : best);
    const person = { age, alive: true, seed: 56, rng: 1, stats: Object.fromEntries(RATINGS.map(key => [key, value])), lifestyle: value, height, growthSex: 'male',
      gender: 'male', attractedTo: ['female'], focus: { social: 2 }, partner: null };
    assert.ok(Math.abs(datingPotential(person) - value) < .05, `fixture: dating potential ${value}`);
    return person;
  };
  // One draw still decides a prospect's looks. Up to the middle of the pool it
  // gives what it always gave; above it the best draws reach much further.
  const met = draw => createProspects(actor(5), { random: () => draw, integer: low => low, uid: () => 'prospect-1', personName: () => 'Riley Reed', randomAptitudes: () => Object.fromEntries(RATINGS.map(key => [key, 0])) })[0];
  const center = 2.6 + 5.5 * (datingPotential(actor(5)) - 1) / 9;
  for (const draw of [0, .1, .25, .39]) {
    assert.equal(met(draw).stats.attractiveness, round(center + (draw - .5) * 4.4), `draw ${draw}`);
    assert.equal(met(draw).stats.social, met(draw).stats.attractiveness, 'as for every other rating');
  }

  let rng = 5600;
  const random = () => { rng = (rng + 0x6D2B79F5) >>> 0; let value = Math.imul(rng ^ rng >>> 15, rng | 1); value ^= value + Math.imul(value ^ value >>> 7, value | 61); return ((value ^ value >>> 14) >>> 0) / 4294967296; };
  const helpers = { random, integer: (low, high) => low + Math.floor(random() * (high - low + 1)), uid: () => 'prospect-1', personName: () => 'Riley Reed' };
  const pool = (state, size = 12000) => { const looks = [], social = []; while (looks.length < size) for (const person of createProspects(state, helpers)) { looks.push(person.stats.attractiveness); social.push(person.stats.social); } return { looks, social }; };
  const share = (values, at) => values.filter(value => value >= at).length / values.length;
  const middle = values => [...values].sort((a, b) => a - b)[values.length >> 1];
  let last = 0;
  for (const [potential, low, high] of [[3, .01, .04], [5, .045, .09], [6, .085, .13], [7, .14, .2], [8, .23, .31]]) {
    const { looks, social } = pool(actor(potential));
    const striking = share(looks, 7.95);
    assert.ok(striking > low && striking < high, `potential ${potential}: ${(100 * striking).toFixed(1)}% of new people have 8.0+`);
    assert.ok(striking > last, 'better potential still means better matches'); last = striking;
    assert.ok(Math.abs(middle(looks) - middle(social)) < .12, 'the typical person looks as before');
    assert.ok(share(looks, 9) < striking / 3 && Math.max(...looks) < 9.95, 'and nobody is a 10');
  }
  assert.ok(share(pool(actor(6, 40)).looks, 7.95) < .06, 'looks still fade with age');
});
