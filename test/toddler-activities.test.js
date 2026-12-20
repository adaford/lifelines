import { focusEffect, defaultFocus } from '../focus-rules.js';
import { stripWellbeingAptitudes, neutralWellbeingAptitudes } from './helpers/legacy-height.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, advanceYear, setFocus, validateSave, migrateSave, annualForecast } from '../engine.js';
import { TODDLER_FOCUS, skillChanges, childhoodWellbeing, toddlerActivityEffects } from '../development.js';
import { expectedSpareFocus } from './helpers/spare-focus.js';

const copy = value => structuredClone(value);
const toddler = () => {
  const state = createGame({ seed: 42110 });
  state.age = 2;
  state.conditions = [];
  state.effects = [];
  state.focus = { ...TODDLER_FOCUS };
  return state;
};
const survives = { mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1 };

test('activity contributions are neutral at two and ordinary effects triple at endpoints without consuming RNG', () => {
  for (const aptitude of [-3, 0, 3]) {
    const state = toddler();
    for (const key of Object.keys(state.aptitudes)) state.aptitudes[key] = aptitude;
    const before = copy(state);
    for (const [activity, stats] of Object.entries(toddlerActivityEffects(state))) {
      assert.ok(Object.values(stats).every(amount => amount === 0));
      for (const points of [0, 1, 2, 3, 4]) {
        const selected = { ...state, focus: { ...state.focus, [activity]: points } };
        const effects = toddlerActivityEffects(selected)[activity];
        for (const [stat, amount] of Object.entries(effects)) {
          if (!['health', 'stability'].includes(stat)) assert.ok(Math.abs(amount - (skillChanges(selected)[stat] - skillChanges(state)[stat])) < 1e-12);
          if ((points === 0 || points === 4) && !(activity === 'creative' && stat === 'intelligence')) {
            const unit = toddlerActivityEffects({ ...state, focus: { ...state.focus, [activity]: points === 0 ? 1 : 3 } })[activity][stat];
            assert.ok(Math.abs(amount - unit * (activity === 'social' ? 2 : 3)) < 1e-12, `${activity} ${stat} endpoint scales its adjacent choice`);
          }
        }
      }
    }
    assert.deepEqual(state, before);
    assert.equal(Object.hasOwn(toddlerActivityEffects(state).work, 'creativity'), false);
  }
});

test('rest uses the stronger toddler health response and crafts spend the shared budget', () => {
  const state = toddler();
  state.aptitudes.health = 0;
  const higher = { ...state, focus: { ...state.focus, self: 4 } };
  assert.ok(Math.abs(childhoodWellbeing(higher).health - childhoodWellbeing(state).health - .225) < 1e-12);
  assert.equal(setFocus(state, 'creative', 3).ok, false);
  assert.equal(setFocus(state, 'work', 1).ok, true);
  assert.equal(setFocus(state, 'creative', 3).ok, true);
  assert.equal(setFocus(state, 'creative', 6).ok, false);
  assert.equal(setFocus(state, 'creative', 1.5).ok, false);
  assert.equal(validateSave(state), true);
  assert.deepEqual(migrateSave(state), state);
  state.age = 5;
  delete state.focus.creative;
  assert.equal(setFocus(state, 'creative', 1).ok, false);
});

test('crafts intelligence changes only at zero or four points by half an adjacent Electronics change', () => {
  for (const age of [2, 3, 4]) for (const aptitude of [-3, 0, 3]) {
    const state = toddler();
    state.age = age;
    state.aptitudes.intelligence = aptitude;
    state.focus.work = 2;
    const before = copy(state);
    const baseline = skillChanges(state);
    for (const points of [0, 1, 2, 3, 4]) {
      const crafts = skillChanges({ ...state, focus: { ...state.focus, creative: points } });
      const intelligenceChange = crafts.intelligence - baseline.intelligence;
      if (points === 0 || points === 4) {
        const electronics = skillChanges({ ...state, focus: { ...state.focus, social: points === 0 ? 1 : 3 } });
        assert.ok(Math.abs(intelligenceChange * 2 - (electronics.intelligence - baseline.intelligence)) < 1e-12,
          `crafts ${points} is half an adjacent Electronics change at age ${age}, aptitude ${aptitude}`);
        assert.equal(Math.sign(intelligenceChange), points === 0 ? -1 : 1);
      } else assert.equal(intelligenceChange, 0, `crafts ${points} does not train or neglect Intelligence`);
      assert.equal(Math.sign(crafts.creativity - baseline.creativity), Math.sign(points - 2));
      assert.equal(crafts.social, baseline.social);
      assert.equal(crafts.strength, baseline.strength);
    }
    assert.deepEqual(state, before, 'development and activity reads preserve the save and RNG');
  }
});

test('toddler social practice has equal signed units while family time builds only the parents', () => {
  for (const age of [2, 3, 4]) {
    const state = toddler();
    state.age = age;
    state.aptitudes.social = 0;
    state.focus.self = 2;
    state.parents.forEach(parent => { parent.relationship = 5; });
    const before = copy(state);
    const baseline = skillChanges(state);
    const more = activity => ({ ...state, focus: { ...state.focus, [activity]: state.focus[activity] + 1 } });
    const play = skillChanges(more('work'));
    const electronics = skillChanges(more('social'));
    const family = skillChanges(more('family'));
    const playGain = play.social - baseline.social;
    const electronicsGain = electronics.social - baseline.social;
    const familyGain = family.social - baseline.social;
    assert.ok(playGain > 0 && electronicsGain < 0);
    assert.ok(Math.abs(electronicsGain * -1 - playGain) < 1e-12);
    assert.equal(familyGain, 0, 'Family time changes none of your ratings');
    assert.deepEqual(family, baseline);
    assert.deepEqual(toddlerActivityEffects(more('family')).family, {});
    const neutral = annualForecast(state);
    const closer = annualForecast(more('family'));
    for (const parent of neutral.parents) {
      const next = closer.parents.find(person => person.id === parent.id);
      assert.equal(parent.relationship.change, 0);
      assert.equal(next.relationship.change, .02);
      assert.equal(parent.health.change, 0);
      assert.equal(next.health.change, .02, 'Family time raises each caregiver Health');
    }
    assert.deepEqual(state, before, 'practice and forecast reads preserve the save and RNG');
  }
});

test('age two unlocks five activities and the school transition preserves the completed choices', () => {
  const infant = createGame({ seed: 42111 });
  infant.age = 1;
  infant.conditions = [];
  infant.effects = [];
  assert.equal(advanceYear(infant, survives).ok, true);
  assert.deepEqual(infant.focus, TODDLER_FOCUS);
  const state = toddler();
  state.age = 4;
  state.focus = { work: 3, social: 0, family: 2, self: 1, creative: 4 };
  const decisions = copy(state.focus);
  const before = copy(state);
  annualForecast(state);
  assert.deepEqual(state, before);
  assert.equal(advanceYear(state, survives).ok, true);
  assert.equal(state.age, 5);
  assert.deepEqual(state.yearSummary.decisions, { focus: decisions, workLabel: 'Play', focusMax: 4, focusBudget: 10 });
  // Record 047: the crafts points are placed, first raising Friends and Yourself to neutral, then Family.
  assert.deepEqual(state.focus, expectedSpareFocus(state, { work: 3, social: 0, family: 2, self: 1, sports: 0, extracurricular: 0 }));
  assert.deepEqual(state.focus, { work: 3, social: 2, family: 3, self: 2, sports: 0, extracurricular: 0 });
  assert.equal(validateSave(state), true);
  assert.deepEqual(migrateSave(state), state);
});

test('v10 toddler saves gain an empty crafts allocation without rewriting progress or old reviews', () => {
  const state = toddler();
  state.age = 3;
  state.focus = defaultFocus(3);
  advanceYear(state, survives);
  // Schema 10 predates the scheduling records a current annual roll may add.
  state.effects = state.effects.filter(effect => !effect.focusLimits && !effect.focusCapacity && !effect.focusMinimums && !effect.focusPoints);
  stripWellbeingAptitudes(state);
  state.version = 10;
  delete state.focus.creative;
  delete state.yearSummary.decisions.focus.creative;
  const before = copy(state);
  const migrated = migrateSave(state);
  assert.deepEqual(state, before);
  assert.ok(migrated);
  const expected = { ...copy(before), version: 20, focus: { work: 2, social: 2, family: 2, self: 2, creative: 0 } };
  neutralWellbeingAptitudes(expected);
  assert.deepEqual(migrated, expected);
  assert.equal(Object.hasOwn(migrated.yearSummary.decisions.focus, 'creative'), false);
  assert.deepEqual(migrateSave(migrated), migrated);
  for (const focus of [
    { ...migrated.focus, creative: 5 },
    { ...migrated.focus, creative: -1 },
    { ...migrated.focus, creative: .5 },
    { ...migrated.focus, invented: 0 },
  ]) assert.equal(migrateSave({ ...migrated, focus }), null);
});
