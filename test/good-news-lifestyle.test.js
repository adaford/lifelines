import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, advanceYear, EVENTS, resolveEventChoice, householdLifestyle, validateSave, migrateSave } from '../engine.js';
import { lifestyleDisplayValue, lifestyleVisiblyRises } from '../lifestyle.js';

// Record 048: good work news always adds at least 0.1 household Lifestyle.
function household(progress, careers = [{}, {}]) {
  const state = createGame({ seed: 771144 });
  state.age = 3; state.conditions = []; state.effects = [];
  state.focus = { work: 2, social: 2, family: 2, self: 2, creative: 2 };
  state.parents.forEach((parent, index) => {
    parent.age = 35; parent.lifestyle = progress;
    parent.career = { focus: 3, status: 'employed', progress, years: 12, jobId: 'plumber', advancement: .8, ...careers[index] };
  });
  state.lifestyle = householdLifestyle(state);
  assert.equal(validateSave(state), true);
  return state;
}
const sequence = values => () => values.length ? values.shift() : 1;
const year = (state, draws) => {
  const result = advanceYear(state, { parentCareerRandom: sequence(draws), growthRandom: () => 0, mortalityRandom: () => 1, eventRandom: () => 1 });
  assert.equal(result.ok, true);
  return state.history.filter(entry => /Household lifestyle/.test(entry.text));
};
const values = entry => /Household lifestyle ([\d.]+) → (\d+(?:\.\d+)?)/.exec(entry.text).slice(1).map(Number);

test('a promotion raises household Lifestyle by at least 0.1 at every level, even past the job ceiling', () => {
  // Draws: no job loss, then a promotion of the smallest size; the other parent has an ordinary year.
  for (const level of [2, 5, 7, 7.95, 8, 8.04, 9, 9.5, 9.7]) {
    const state = household(level);
    const [promotion, ...others] = year(state, [.99, 0, 0, .99, .99]);
    assert.equal(others.length, 0);
    assert.match(promotion.text, /earned a promotion/);
    const [before, after] = values(promotion);
    assert.equal(before, level);
    assert.ok(after - before >= .1 - 1e-9, `${level}: ${before} → ${after}`);
    assert.ok(lifestyleDisplayValue(after) > lifestyleDisplayValue(before));
    assert.equal(state.lifestyle, after, 'the household really has the rating the story reports');
    assert.equal(validateSave(state), true);
    assert.deepEqual(migrateSave(structuredClone(state)), state);
  }
});

test('a household already at the top reports no empty promotion', () => {
  const state = household(9.95);
  assert.deepEqual(year(state, [.99, 0, 0, .99, .99]), []);
  assert.equal(state.lifestyle, 9.95);
});

test('a promotion beside a job loss counts up from what the loss left', () => {
  const state = household(8);
  const entries = year(state, [.99, 0, 0, 0, .5]);
  const loss = entries.find(entry => /lost their job/.test(entry.text)), promotion = entries.find(entry => /promotion/.test(entry.text));
  const [lossBefore, lossAfter] = values(loss), [before, after] = values(promotion);
  assert.equal(lossBefore, 8);
  assert.ok(lossAfter < 8);
  assert.equal(before, lossAfter);
  assert.ok(after - before >= .1 - 1e-9);
});

test('a new job after unemployment also raises Lifestyle by at least 0.1', () => {
  const state = household(9, [{ status: 'unemployed' }, {}]);
  const [news] = year(state, [0, 0, .99, .99]);
  assert.match(news.text, /found a new job/);
  const [before, after] = values(news);
  assert.ok(after - before >= .1 - 1e-9);
});

test('paid events show at least 0.1 and save the support that does it', () => {
  const event = EVENTS.find(entry => entry.id === 'broken_tablet'), original = event.choices;
  for (const level of [5, 8, 9, 9.4]) {
    const state = household(level);
    event.choices = [{ id: 'pay', label: 'Take the work', description: 'It pays well.', years: 1, householdLifestyle: .18 }];
    state.pendingEvents = [{ eventId: event.id, age: state.age }];
    state.lastYearEvents = [event.id];
    try { assert.equal(resolveEventChoice(state, 'pay').ok, true); } finally { event.choices = original; }
    assert.ok(lifestyleVisiblyRises(level, state.lifestyle), `${level} → ${state.lifestyle}`);
    assert.equal(householdLifestyle(state), state.lifestyle);
    if (level === 5) assert.equal(state.effects[0].householdLifestyle, .18, 'support that already shows is unchanged');
    assert.equal(validateSave(state), true);
    assert.deepEqual(migrateSave(structuredClone(state)), state);
  }
});
