import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as game from '../engine.js';
import { stageGrades } from '../school.js';
import { withoutHeirlooms } from './helpers/heirlooms.js';

// The runtime frozen just before record 052. It lives only in local checkouts,
// so this test skips without it.
const baselineUrl = new URL('../.baselines/big-events/engine.js', import.meta.url);
const baseline = existsSync(baselineUrl) ? await import(baselineUrl.href) : null;
const calm = { eventRandom: () => 1, mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1 };
const copy = value => structuredClone(value);
const encoded = value => JSON.stringify(value);

function resolveAll(runtime, state) {
  while (state.pendingEvents.length) {
    const pending = state.pendingEvents[0];
    const [choice] = runtime.pendingEventChoices(runtime.EVENTS.find(event => event.id === pending.eventId), pending);
    assert.equal(runtime.resolveEventChoice(state, choice.id, pending.eventId, pending.subjectId).ok, true);
  }
}
function lifeAt(runtime, age, seed) {
  const state = runtime.createGame({ seed });
  while (state.age < age) {
    assert.equal(runtime.advanceYear(state, calm).ok, true);
    resolveAll(runtime, state);
  }
  return state;
}

test('honors and grades saved by the runtime before record 052 load and resolve exactly as before', { skip: baseline ? false : 'Optional .baselines/big-events is absent' }, () => {
  for (const seed of [52001, 52002, 52003]) {
    const old = lifeAt(baseline, 10, seed);
    old.school.stages.elementary.gpa = 99;
    Object.assign(old.focus, { work: 4, family: 1 });
    assert.equal(baseline.advanceYear(old, calm).ok, true);
    const pending = old.pendingEvents.find(entry => entry.eventId === 'school_elementary_honors');
    assert.ok(pending?.options.every(option => typeof option === 'string'), 'fixture: an honors offer in the old format');
    assert.ok(Object.values(old.school.stages).every(entry => !Object.hasOwn(entry, 'grades')), 'fixture: stage records without yearly grades');
    old.pendingEvents = [pending];
    old.lastYearEvents = [];
    assert.equal(baseline.validateSave(old), true);

    assert.equal(game.validateSave(old), true);
    const loaded = game.migrateSave(JSON.parse(encoded(old)));
    assert.equal(encoded(loaded), encoded(old), 'loading changes nothing');
    game.eventOdds(loaded); game.annualForecast(loaded);
    assert.equal(encoded(loaded), encoded(old), 'reads change nothing');
    const event = game.EVENTS.find(entry => entry.id === pending.eventId), before = baseline.EVENTS.find(entry => entry.id === pending.eventId);
    assert.deepEqual(game.pendingEventChoices(event, pending), baseline.pendingEventChoices(before, pending), 'the same three rewards of +.75');
    for (const choice of ['first', 'second', 'third'].slice(0, pending.options.length)) {
      const now = copy(loaded), then = copy(old);
      assert.equal(game.resolveEventChoice(now, choice, pending.eventId).ok, true);
      assert.equal(baseline.resolveEventChoice(then, choice, pending.eventId).ok, true);
      // Record 055: finishing with honors now also earns the Honor Roll Card; nothing else differs.
      assert.equal(encoded(withoutHeirlooms(now)), encoded(then), `${choice} resolves exactly as it did`);
    }

    const next = copy(loaded);
    assert.equal(game.resolveEventChoice(next, 'first', pending.eventId).ok, true);
    assert.equal(game.advanceYear(next, calm).ok, true);
    assert.deepEqual(stageGrades(next.school, 'elementary'), {}, 'years graded before record 052 stay absent');
    assert.deepEqual(Object.keys(stageGrades(next.school, 'middle')), ['11'], 'the first new year keeps its grade');
    assert.equal(next.school.stages.middle.years, 1);
    assert.equal(game.validateSave(next), true);
  }
});
