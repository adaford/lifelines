// Record 053: idle school activities slip, and results at either extreme bring
// good or bad activity result events.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { EVENTS, eventChances } from '../events.js';
import { createGame, advanceYear, annualForecast, validateSave, migrateSave, focusMinimums } from '../engine.js';
import { createSchoolRecord, schoolActivity, activitySuccessChange, activitySuccessAfterYear, activityResult, activityGradeLetter, SPORTS, EXTRACURRICULARS } from '../school.js';
import { heightReference } from '../growth.js';
import { changedRating } from '../rating-changes.js';
import { eventClass, eventCanOccur, eventValence, statEventFactor } from '../event-rates.js';
import { eventStatCause, formatEventCause } from '../event-causes.js';
import { SCHOOL_BALANCE } from '../balance.js';

const copy = value => structuredClone(value);
const calm = { mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1 };
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-12, `${actual} versus ${expected}`);
const ids = ['sports_most_valuable_player', 'sports_family_in_the_stands', 'sports_dropped_from_squad', 'sports_extra_drills',
  'club_regional_first_place', 'club_award_framed', 'club_left_out', 'club_extra_practice'];
const results = EVENTS.filter(event => event.activityGrade);
const resultsFor = (kind, direction) => results.filter(event => event.activityGrade[0] === kind && event.activityGrade[1] === direction);
const baselineUrl = new URL('../.baselines/big-events/school.js', import.meta.url);
const baseline = existsSync(baselineUrl) ? await import(baselineUrl) : null;

function pupil(age = 12, success = null) {
  const state = createGame({ seed: 81023 });
  state.age = age;
  state.conditions = [];
  state.effects = [];
  state.maturityAge = 18;
  state.height = heightReference(age, state.growthSex).median / 2.54;
  state.lifestyle = 5;
  state.focus = { work: 3, social: 2, family: 2, self: 1, sports: 1, extracurricular: 1 };
  for (const person of [state, ...state.parents]) for (const key of Object.keys(person.stats)) {
    person.stats[key] = 5;
    person.aptitudes[key] = 0;
  }
  state.school = createSchoolRecord(state);
  state.school.sports = { id: 'soccer', success };
  state.school.extracurricular = { id: 'science_club', success };
  return state;
}
const chanceOf = (state, id) => eventChances(state, state.stats).find(event => event.id === id).chance;

function rollOnly(original, id) {
  for (let attempt = 1; attempt <= 4000; attempt++) {
    const state = copy(original);
    state.rng = Math.imul(attempt, 2654435761) >>> 0;
    assert.equal(advanceYear(state, calm).ok, true);
    assert.ok(state.lastYearEvents.length <= 5, 'result events share the annual cap');
    if (state.lastYearEvents.length === 1 && state.lastYearEvents[0] === id) return state;
  }
  assert.fail(`${id} never rolled alone`);
}

test('an idle activity slips each year unless the abilities it is graded on average 9 or more', () => {
  const state = pupil(), science = schoolActivity('extracurricular', 'science_club');
  const before = copy(state);
  for (const [intelligence, idle] of [[0, -3.15], [3, -2.1], [5, -1.4], [7, -.7], [8, -.35], [9, 0], [10, .35]]) {
    const person = { ...state, stats: { ...state.stats, intelligence } };
    assert.equal(activitySuccessChange(person, science, 0), idle, `Intelligence ${intelligence} at 0 points`);
    assert.ok(activitySuccessChange(person, science, 0) < activitySuccessChange(person, science, 1), 'a point always helps');
  }
  assert.equal(SCHOOL_BALANCE.activityPerformanceStep * (9 - 5), SCHOOL_BALANCE.activityIdleStep, 'performance 9 exactly holds an idle result');
  // The reported case: Intelligence 7 and 0 points no longer hold a C+ forever.
  const seven = { ...state, stats: { ...state.stats, intelligence: 7 } };
  let success = 5.7;
  const letters = [];
  for (let year = 0; year < 4; year++) letters.push(activityGradeLetter(success = activitySuccessAfterYear(seven, science, success, 0)));
  assert.deepEqual(letters, ['C', 'C-', 'D+', 'D']);
  // Chance keeps its old bounded size at 0 points.
  for (const draw of [3, -3]) near(activitySuccessChange(seven, science, 0, draw) - activitySuccessChange(seven, science, 0), draw * .12);
  assert.deepEqual(state, before, 'success reads preserve ratings, enrollment and RNG');
});

test('one or more points keep the exact steps of the runtime before record 053', { skip: baseline ? false : 'Optional .baselines/big-events is absent' }, () => {
  let compared = 0;
  for (const [kind, list] of [['sports', SPORTS], ['extracurricular', EXTRACURRICULARS]]) for (const activity of list) {
    for (const value of [0, 2.5, 4.99, 5, 6.37, 9, 10]) for (const draw of [-3, -1.3, 0, .7, 3]) {
      const person = pupil();
      person.lifestyle = 10;
      for (const key of Object.keys(person.stats)) person.stats[key] = value;
      for (const points of [1, 2]) {
        assert.equal(activitySuccessChange(person, activity, points, draw), baseline.activitySuccessChange(person, baseline.schoolActivity(kind, activity.id), points, draw));
        compared++;
      }
      // A famous activity still earns its third point exactly as before.
      const famous = { ...person, fame: { kind, activityId: activity.id, rating: 6, support: 0, startedAge: 12 } };
      assert.equal(activitySuccessChange(famous, activity, 3, draw), baseline.activitySuccessChange(famous, baseline.schoolActivity(kind, activity.id), 3, draw));
      const idle = activitySuccessChange(person, activity, 0, draw), old = baseline.activitySuccessChange(person, baseline.schoolActivity(kind, activity.id), 0, draw);
      assert.ok(Math.abs(idle - (old - .8)) < .0101, `0 points costs .8 more than before: ${idle} versus ${old}`);
    }
  }
  assert.ok(compared > 3000);
});

test('eight activity result events give each kind two good and two bad outcomes driven by its grade', () => {
  assert.deepEqual(results.map(event => event.id), ids);
  for (const kind of ['sports', 'extracurricular']) for (const direction of ['high', 'low']) assert.equal(resultsFor(kind, direction).length, 2);
  for (const event of results) {
    assert.equal(event.category, 'Activity results');
    assert.equal(event.minAge, 5);
    assert.equal(event.maxAge, event.focusMinimums ? 16 : 17, `${event.id}: required practice still falls in a school year`);
    assert.equal(event.choices, undefined, `${event.id} is automatic`);
    assert.equal(event.statFactors, undefined, `${event.id} is caused by the activity grade, not a rating`);
    assert.equal(event.activityFocus, undefined);
    assert.deepEqual(event.modifiers, {});
    assert.equal(eventClass(event), 'stat', 'grade-driven events are not thinned as random events');
    assert.equal(eventCanOccur(event), true);
    assert.equal(eventValence(event), event.activityGrade[1] === 'high' ? 1 : -1);
    assert.equal(event.kind, event.activityGrade[1] === 'high' ? 'positive' : 'negative');
    assert.equal(event.statChanges?.stability, undefined, 'record 029: no mental stability change');
    if (event.focusMinimums) {
      assert.deepEqual(event.focusMinimums, { standard: { [event.activityGrade[0]]: 2 } });
      assert.equal(event.years, 1);
    } else assert.equal(event.years, 0, `${event.id}: changes are permanent`);
  }
});

test('result events need an earned extreme result in a current school activity, and odds rise toward the extreme', () => {
  for (const kind of ['sports', 'extracurricular']) {
    const other = kind === 'sports' ? 'extracurricular' : 'sports';
    const high = resultsFor(kind, 'high'), low = resultsFor(kind, 'low');
    const state = pupil();
    state.school[other].success = 5;
    const before = copy(state);
    for (const success of [null, 4, 5, 6.5, 7.99]) {
      state.school[kind].success = success;
      for (const event of [...high, ...low]) assert.equal(chanceOf(state, event.id), 0, `${event.id} at ${success}`);
    }
    for (const [events, values, direction] of [[high, [8, 8.5, 9, 9.5, 10], 'high'], [low, [3.99, 3, 2, 1, 0], 'low']]) {
      for (const event of events) {
        let previous = 0;
        for (const success of values) {
          state.school[kind].success = success;
          const chance = chanceOf(state, event.id);
          assert.ok(chance > previous, `${event.id} grows toward the extreme`);
          near(chance, event.baseChance * 3 * statEventFactor(success, direction));
          previous = chance;
        }
      }
    }
    state.school[kind].success = 10;
    for (const event of high) {
      assert.equal(chanceOf({ ...state, focus: { ...state.focus, [kind]: 0 } }, event.id), 0, 'excellence needs at least 1 point this year');
      assert.equal(chanceOf({ ...state, focus: { ...state.focus, [kind]: 2 } }, event.id), chanceOf(state, event.id), 'more points do not add odds');
    }
    state.school[kind].success = 0;
    for (const event of low) assert.ok(chanceOf({ ...state, focus: { ...state.focus, [kind]: 0 } }, event.id) > 0, 'an idle poor result still has setbacks');
    for (const success of [0, 10]) {
      state.school[kind].success = success;
      for (const event of success ? high : low) {
        assert.equal(chanceOf({ ...state, school: { ...state.school, [kind]: null } }, event.id), 0);
        assert.equal(chanceOf({ ...state, ended: true }, event.id), 0);
        for (const age of [4, 18, 30]) assert.equal(chanceOf({ ...state, age }, event.id), 0, `${event.id} is a school-age event`);
        assert.equal(chanceOf({ ...state, age: 17 }, event.id) > 0, !event.focusMinimums);
      }
      // Only this kind's result causes this kind's events.
      for (const event of resultsFor(other, 'high').concat(resultsFor(other, 'low'))) assert.equal(chanceOf(state, event.id), 0);
    }
    state.school[kind].success = null;
    assert.deepEqual(state, before, 'reading odds preserves results, ratings and RNG');
  }
  const paused = pupil(12, 10);
  paused.school.sports.id = 'lacrosse';
  for (const event of resultsFor('sports', 'high')) {
    assert.equal(chanceOf({ ...paused, lifestyle: 6.99 }, event.id), 0, 'a paused sport causes no result events');
    assert.ok(chanceOf({ ...paused, lifestyle: 7 }, event.id) > 0);
  }
  assert.equal(activityResult({ ...paused, lifestyle: 6.99 }, 'sports'), null);
});

test('no result event can change a stat that grades the activity, and every activity keeps a good and a bad outcome', () => {
  for (const [kind, list] of [['sports', SPORTS], ['extracurricular', EXTRACURRICULARS]]) for (const activity of list) {
    const state = pupil();
    state.lifestyle = 10;
    for (const success of [10, 0]) {
      state.school[kind] = { id: activity.id, success };
      const possible = results.filter(event => event.activityGrade[0] === kind && chanceOf(state, event.id) > 0);
      assert.ok(possible.length >= 1, `${activity.id} at ${success} has an outcome`);
      for (const event of possible) {
        const graded = Object.keys(activity.weights);
        assert.deepEqual(Object.keys(event.statChanges || {}).filter(key => graded.includes(key)), [], `${activity.id}: ${event.id}`);
      }
    }
  }
  // Social grades debate, so a debate result never changes Social; science club results may.
  const debate = pupil(12, 10);
  debate.school.extracurricular.id = 'debate';
  assert.equal(chanceOf(debate, 'club_regional_first_place'), 0);
  assert.ok(chanceOf(debate, 'club_award_framed') > 0);
  assert.ok(chanceOf(pupil(12, 10), 'club_regional_first_place') > 0);
});

test('excellent results roll their rewards and record the grade that caused them', () => {
  for (const [id, kind] of [['sports_most_valuable_player', 'sports'], ['club_regional_first_place', 'extracurricular']]) {
    const original = pupil(12, 9.5), event = EVENTS.find(event => event.id === id);
    original.school[kind === 'sports' ? 'extracurricular' : 'sports'].success = 5;
    const found = rollOnly(original, id);
    const recorded = found.history.find(entry => entry.title === event.name);
    const values = recorded.text.match(/^Your social (\d+(?:\.\d+)?) → (\d+(?:\.\d+)?)\.$/);
    assert.ok(values, `${id} records only Social: ${recorded.text}`);
    assert.equal(Number(values[2]), changedRating(Number(values[1]), .3));
    const name = schoolActivity(kind, original.school[kind].id).name;
    assert.equal(recorded.cause, `Your ${name} success (${activityGradeLetter(9.5)}) contributed to this event.`, 'the start-of-year grade is recorded');
    assert.equal(activityGradeLetter(9.5), 'A+');
    assert.equal(formatEventCause(recorded.cause, event), recorded.cause, 'the saved cause displays unchanged');
    assert.equal(found.effects.some(effect => effect.id === id), false, 'the reward is permanent');
    assert.equal(validateSave(found), true);
    assert.deepEqual(migrateSave(copy(found)), found);
  }
  const original = pupil(12, 9.5);
  original.school.extracurricular.success = 5;
  const found = rollOnly(original, 'sports_family_in_the_stands');
  for (const [index, parent] of found.parents.entries()) {
    const start = original.parents[index].relationship;
    assert.ok(parent.relationship > start, 'every caregiver at home is prouder');
  }
  assert.equal(validateSave(found), true);
  assert.deepEqual(migrateSave(copy(found)), found);
});

test('poor results roll setbacks, and required practice holds the activity for one school year', () => {
  for (const [id, kind] of [['sports_extra_drills', 'sports'], ['club_extra_practice', 'extracurricular']]) {
    const original = pupil(12, 1);
    original.focus = { work: 3, social: 2, family: 2, self: 3, sports: 0, extracurricular: 0 };
    original.school[kind === 'sports' ? 'extracurricular' : 'sports'].success = 5;
    const found = rollOnly(original, id);
    assert.ok(found.history.find(entry => entry.title === EVENTS.find(event => event.id === id).name).cause.endsWith(' contributed to this event.'));
    const effect = found.effects.find(entry => entry.id === id);
    assert.deepEqual(effect.focusMinimums, { standard: { [kind]: 2 } });
    assert.equal(effect.years, 1, 'the next school year is complete');
    assert.equal(focusMinimums(found)[kind], 2);
    assert.ok(found.focus[kind] >= 2, 'the year starts with the required practice in place');
    assert.equal(validateSave(found), true);
    assert.deepEqual(migrateSave(copy(found)), found);
  }
  const original = pupil(12, 1);
  original.school.sports.success = 5;
  const found = rollOnly(original, 'club_left_out');
  assert.match(found.history.find(entry => entry.title === 'Left out of the competition').text, /^Your social (\d+(?:\.\d+)?) → (\d+(?:\.\d+)?)\.$/);
});

test('cause notes come from the start-of-year grade and are empty without an earned result', () => {
  const state = pupil(12, 3.2), event = EVENTS.find(event => event.id === 'club_left_out');
  assert.equal(eventStatCause(event, state), 'Your Science club success (D) contributed to this event.');
  assert.equal(eventStatCause(event, pupil(12, null)), '');
  const holding = annualForecast(pupil(12, 3.2));
  assert.ok(holding.school.activities.every(entry => entry.before === 3.2 && entry.after === 3.2), 'one point holds an average performer');
  const idle = pupil(12, 3.2);
  idle.focus = { ...idle.focus, self: 3, sports: 0, extracurricular: 0 };
  assert.ok(annualForecast(idle).school.activities.every(entry => entry.after === 1.8), 'idle, the same result slips 1.4');
});
