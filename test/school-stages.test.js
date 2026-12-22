import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENTS, createGame, advanceYear, resolveEventChoice, pendingEventChoices, validateSave, migrateSave } from '../engine.js';
import { SPORTS, EXTRACURRICULARS, SCHOOL_STAGES, schoolStage, stageGpa, stageGrades, schoolYearName, recordStageGrade, activityTraining, annualSchoolOffers, createSchoolRecord, schoolActivity,
  HONORS_REWARDS, HONORS_REWARD_RANGE, honorsReward, honorsRewardSize, honorsRewardChanges } from '../school.js';
import { createCollegeOffers } from '../college.js';
import { defaultFocus } from '../focus-rules.js';
import { SCHOOL_BALANCE } from '../balance.js';
import { changedRating } from '../rating-changes.js';

const copy = value => structuredClone(value);
const round = value => Math.round(value * 100) / 100;
const near = (actual, expected, label) => assert.ok(Math.abs(actual - expected) < 1e-10, `${label}: ${actual} vs ${expected}`);
const calm = { eventRandom: () => 1, mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1 };
const event = id => EVENTS.find(entry => entry.id === id);
function pupil(age = 5, stages, seed = 40917) {
  const state = createGame({ seed });
  Object.assign(state, { age, maturityAge: 18, conditions: [], effects: [], lifestyle: 5 });
  for (const person of [state, ...state.parents]) for (const key of Object.keys(person.stats)) { person.stats[key] = 5; person.aptitudes[key] = 0; }
  state.school = createSchoolRecord(state);
  if (stages) state.school.stages = copy(stages);
  state.focus = defaultFocus(state);
  return state;
}
// School focus within the ten points; Family pays for a fourth School point and changes no player rating.
const study = (state, work) => Object.assign(state.focus, { work, family: work === 4 ? 1 : 2 });
// One calm year; any milestone choice resolves with its first option.
function year(state, work) {
  if (work !== undefined) study(state, work);
  const result = advanceYear(state, calm);
  assert.equal(result.ok, true, result.reason);
  for (const pending of [...state.pendingEvents]) assert.equal(resolveEventChoice(state, 'first', pending.eventId).ok, true);
  return state;
}

test('stage boundaries are inclusive and each stage keeps its own running mean', () => {
  assert.deepEqual(SCHOOL_STAGES.map(stage => [stage.id, stage.from, stage.to]), [['elementary', 5, 10], ['middle', 11, 13], ['high', 14, 17]]);
  assert.deepEqual([4, 5, 10, 11, 13, 14, 17, 18].map(age => schoolStage(age)?.id ?? null), [null, 'elementary', 'elementary', 'middle', 'middle', 'high', 'high', null]);
  const record = { gpa: 80, reportedAge: null };
  assert.deepEqual(recordStageGrade(record, 5, 80), { stage: 'elementary', stageGpa: 80 });
  assert.deepEqual(recordStageGrade(record, 6, 97), { stage: 'elementary', stageGpa: 88.5 });
  assert.deepEqual(recordStageGrade(record, 7, 65), { stage: 'elementary', stageGpa: 80.67 });
  assert.deepEqual(record.stages, { elementary: { gpa: 80.67, years: 3, grades: { 5: 80, 6: 97, 7: 65 } } }, 'each year keeps its own grade (record 052)');
  assert.equal(recordStageGrade(record, 18, 90), null, 'no stage after school');
  assert.equal(stageGpa(record, 'middle'), null);
  assert.equal(stageGpa({ gpa: 91, reportedAge: 12 }, 'middle'), 91, 'saves without stage records read their last report');
  assert.equal(stageGpa({ gpa: 91, reportedAge: 12 }, 'elementary'), null);
});

test('yearly grades are a pure read named after US school years, and older saves show what they kept', () => {
  assert.deepEqual([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(schoolYearName), ['Kindergarten', '1st grade', '2nd grade', '3rd grade', '4th grade', '5th grade',
    '6th grade', '7th grade', '8th grade', '9th grade', '10th grade', '11th grade', '12th grade']);
  const record = { gpa: 80, reportedAge: null };
  for (const [age, gpa] of [[5, 80], [6, 97], [7, 65]]) recordStageGrade(record, age, gpa);
  const before = copy(record), grades = stageGrades(record, 'elementary');
  assert.deepEqual(grades, { 5: 80, 6: 97, 7: 65 });
  grades[8] = 50;
  assert.deepEqual(record, before, 'the returned grades are a copy');
  assert.deepEqual(stageGrades(record, 'middle'), {});
  assert.deepEqual(stageGrades(null, 'elementary'), {});
  // Saves from before stage records (record 042) show their latest report under its year.
  assert.deepEqual(stageGrades({ gpa: 91, reportedAge: 12 }, 'middle'), { 11: 91 });
  assert.deepEqual(stageGrades({ gpa: 91, reportedAge: 12 }, 'elementary'), {});
  assert.deepEqual(stageGrades({ gpa: 91, reportedAge: null }, 'elementary'), {});
  const legacy = { gpa: 91, reportedAge: 12 };
  assert.deepEqual(recordStageGrade(legacy, 12, 85), { stage: 'middle', stageGpa: 88 });
  assert.deepEqual(legacy.stages, { middle: { gpa: 88, years: 2, grades: { 11: 91, 12: 85 } } }, 'the seeded legacy report keeps its year');
  // Stage records from before record 052 have no yearly grades; only new years are added.
  const staged = { gpa: 84, reportedAge: 7, stages: { elementary: { gpa: 82, years: 2 } } };
  assert.deepEqual(stageGrades(staged, 'elementary'), {});
  assert.deepEqual(recordStageGrade(staged, 7, 90), { stage: 'elementary', stageGpa: 84.67 });
  assert.deepEqual(staged.stages.elementary, { gpa: 84.67, years: 3, grades: { 7: 90 } });
});

test('completed school years update the running stage mean and restart it at 11 and 14', () => {
  const state = pupil(5), reports = {}, grades = {};
  const plan = [2, 3, 2, 3, 2, 2, 1, 4, 2, 3, 2, 4, 1];
  for (const work of plan) {
    const age = state.age;
    year(state, work);
    const report = state.yearSummary.school, stage = schoolStage(age).id;
    (reports[stage] ??= []).push(report.gpa);
    (grades[stage] ??= {})[age] = report.gpa;
    const expected = reports[stage].reduce((mean, gpa, index) => round((mean * index + gpa) / (index + 1)), 0);
    assert.equal(report.stage, stage, `age ${age} reports its stage`);
    assert.equal(report.stageGpa, expected, `age ${age} running ${stage} mean`);
    assert.deepEqual(state.school.stages[stage], { gpa: expected, years: reports[stage].length, grades: grades[stage] });
    assert.deepEqual(stageGrades(state.school, stage), grades[stage]);
    assert.equal(state.school.gpa, report.gpa, 'the latest report is still saved separately');
    assert.equal(validateSave(state), true);
    if (age === 11 || age === 14) assert.deepEqual(state.school.stages[stage], { gpa: report.gpa, years: 1, grades: { [age]: report.gpa } }, `a new stage starts fresh at ${age}`);
  }
  assert.deepEqual(Object.fromEntries(Object.entries(state.school.stages).map(([id, entry]) => [id, entry.years])), { elementary: 6, middle: 3, high: 4 });
  assert.equal(state.age, 18);
});

test('college offers use the high-school mean, not the final report or earlier stages', () => {
  const state = pupil(5);
  for (const work of [4, 4, 4, 4, 4, 4, 4, 4, 4, 1, 1, 1, 4]) year(state, work);
  const { high } = state.school.stages;
  assert.equal(high.years, 4);
  assert.notEqual(high.gpa, state.school.gpa, 'fixture: the final report differs from the stage mean');
  assert.notEqual(high.gpa, state.school.stages.middle.gpa);
  assert.equal(state.collegeApplications.schoolGpa, high.gpa);
  const fallback = copy(state);
  delete fallback.school.stages;
  fallback.school.gpa = high.gpa;
  const before = copy(state);
  assert.deepEqual(createCollegeOffers(state), createCollegeOffers(fallback), 'stage mean and an equal legacy GPA admit identically');
  const lastReport = copy(state);
  lastReport.school.gpa = high.gpa > 75 ? 50 : 100;
  assert.deepEqual(createCollegeOffers(lastReport), createCollegeOffers(state), 'the final report alone changes nothing');
  assert.deepEqual(state, before, 'offer reads are pure');
});

test('honors at 87 or better queue one saved three-option choice of concrete rewards, without gameplay RNG', () => {
  for (const [stage, age, stages] of [['elementary', 10, { elementary: { gpa: 95, years: 5 } }], ['middle', 13, { elementary: { gpa: 80, years: 6 }, middle: { gpa: 90, years: 2 } }]]) {
    const id = `school_${stage}_honors`, start = pupil(age, stages);
    study(start, 4);
    assert.equal(validateSave(start), true);
    const runs = [copy(start), copy(start)].map(state => { assert.equal(advanceYear(state, calm).ok, true); return state; });
    assert.deepEqual(runs[0], runs[1], 'the same year produces the same saved options');
    const [state] = runs, pending = state.pendingEvents.find(entry => entry.eventId === id), gpa = state.school.stages[stage].gpa;
    assert.ok(gpa >= SCHOOL_BALANCE.honorsGpa);
    assert.deepEqual(Object.keys(pending).sort(), ['age', 'eventId', 'options']);
    assert.equal(pending.age, age + 1);
    assert.equal(pending.options.length, 3);
    assert.equal(new Set(pending.options.map(option => option.id)).size, 3);
    for (const option of pending.options) {
      assert.deepEqual(Object.keys(option).sort(), ['amount', 'id']);
      assert.ok(honorsReward(option.id), option.id);
      near(Math.min(Math.abs(option.amount - honorsRewardSize(gpa)), SCHOOL_BALANCE.honorsRewardSpread), Math.abs(option.amount - honorsRewardSize(gpa)), 'within a tenth of the grade’s reward');
      assert.equal(option.amount, round(option.amount), 'amounts are saved in hundredths');
    }
    assert.ok(new Set(pending.options.flatMap(option => honorsReward(option.id).stats)).size >= 3, 'the rewards reach at least three ratings');
    assert.equal(state.lastYearEvents.includes(id), false, 'a scheduled milestone is not a rolled event');
    const unrolled = copy(start);
    unrolled.school.stages[stage].gpa = 80;
    assert.equal(advanceYear(unrolled, calm).ok, true);
    assert.equal(unrolled.pendingEvents.length, 0);
    assert.equal(unrolled.rng, state.rng, 'queueing honors consumes no gameplay RNG');
    const saved = copy(state);
    const choices = pendingEventChoices(event(id), pending);
    assert.deepEqual(pendingEventChoices(event(id), pending), choices, 'repeated reads give the same options');
    assert.deepEqual(choices.map(choice => [choice.id, choice.label, choice.description, choice.statChanges]), pending.options.map((option, index) => {
      const reward = honorsReward(option.id);
      return [['first', 'second', 'third'][index], reward.label, reward.description, Object.fromEntries(reward.stats.map(stat => [stat, round(option.amount / reward.stats.length)]))];
    }));
    assert.deepEqual(state, saved, 'reading the choices is pure');
    assert.equal(validateSave(state), true);
    assert.deepEqual(migrateSave(JSON.parse(JSON.stringify(state))), state, 'the saved options survive a reload exactly');
    for (const [index, choiceId] of ['first', 'second', 'third'].entries()) {
      const resolved = copy(state), expected = { ...state.stats };
      for (const [stat, amount] of Object.entries(choices[index].statChanges)) expected[stat] = changedRating(state.stats[stat], amount);
      assert.equal(resolveEventChoice(resolved, choiceId, id).ok, true);
      assert.deepEqual(resolved.stats, expected, `${choiceId} raises only its reward’s ratings`);
      assert.equal(resolved.rng, state.rng);
      assert.equal(resolved.pendingEvents.length, 0);
      assert.equal(validateSave(resolved), true);
    }
    const next = copy(state), entries = () => next.history.filter(entry => entry.title === event(id).name).length;
    assert.equal(resolveEventChoice(next, 'first', id).ok, true);
    assert.equal(entries(), 2, 'the offer and the chosen reward');
    year(next); year(next);
    assert.equal(entries(), 2, 'honors arrive once per stage');
  }
});

test('better grades bring bigger honors rewards that vary a little, and two-rating rewards give each half', () => {
  assert.deepEqual([87, 90, 93, 97, 100].map(honorsRewardSize), [.5, .65, .8, 1, 1.15]);
  assert.equal(honorsRewardSize(80), .5, 'the size at the threshold is the smallest');
  assert.deepEqual(HONORS_REWARD_RANGE, { min: .4, max: 1.25 });
  assert.equal(new Set(HONORS_REWARDS.map(entry => entry.id)).size, HONORS_REWARDS.length);
  for (const stat of SCHOOL_BALANCE.honorsStats) assert.equal(HONORS_REWARDS.filter(entry => entry.stats.length === 1 && entry.stats[0] === stat).length, 5, `five rewards for ${stat}`);
  const pairs = HONORS_REWARDS.filter(entry => entry.stats.length === 2);
  assert.equal(pairs.length, 5);
  assert.ok(pairs.every(entry => entry.stats[0] !== entry.stats[1] && entry.stats.every(stat => SCHOOL_BALANCE.honorsStats.includes(stat))));
  assert.ok(HONORS_REWARDS.every(entry => Object.isFrozen(entry) && entry.label && entry.description));
  assert.deepEqual(honorsRewardChanges(honorsReward('ski_trip'), .9), { strength: .45, health: .45 });
  assert.deepEqual(honorsRewardChanges(honorsReward('puppy'), .9), { health: .9 });
  assert.equal(honorsReward('pony'), null);
  assert.equal(honorsReward('constructor'), null);
  const amounts = { threshold: [], top: [] };
  let pair = null;
  for (let seed = 1; seed <= 30; seed++) {
    for (const [band, earlier] of [['threshold', 87], ['top', 100]]) {
      const state = pupil(10, { elementary: { gpa: earlier, years: 5 } }, seed);
      study(state, 4);
      assert.equal(advanceYear(state, calm).ok, true);
      const gpa = state.school.stages.elementary.gpa, pending = state.pendingEvents.find(entry => entry.eventId === 'school_elementary_honors');
      assert.ok(pending, `fixture: seed ${seed} earns honors with ${gpa}`);
      for (const option of pending.options) {
        assert.ok(Math.abs(option.amount - honorsRewardSize(gpa)) <= SCHOOL_BALANCE.honorsRewardSpread + 1e-9, `${option.amount} near ${honorsRewardSize(gpa)}`);
        assert.ok(option.amount >= HONORS_REWARD_RANGE.min && option.amount <= HONORS_REWARD_RANGE.max);
        amounts[band].push(option.amount);
        if (!pair && honorsReward(option.id).stats.length === 2) pair = { state, option, index: pending.options.indexOf(option) };
      }
    }
  }
  assert.ok(Math.max(...amounts.threshold) < Math.min(...amounts.top), 'top grades always beat bare honors');
  for (const list of Object.values(amounts)) assert.ok(new Set(list).size > 5, 'amounts vary between lives');
  assert.ok(pair, 'fixture: some offer raises two ratings');
  const reward = honorsReward(pair.option.id), choiceId = ['first', 'second', 'third'][pair.index];
  const [choice] = pendingEventChoices(event('school_elementary_honors'), pair.state.pendingEvents[0]).filter(entry => entry.id === choiceId);
  assert.deepEqual(choice.statChanges, Object.fromEntries(reward.stats.map(stat => [stat, round(pair.option.amount / 2)])));
  const resolved = copy(pair.state);
  assert.equal(resolveEventChoice(resolved, choiceId, 'school_elementary_honors').ok, true);
  for (const stat of reward.stats) assert.equal(resolved.stats[stat], changedRating(pair.state.stats[stat], round(pair.option.amount / 2)), stat);
});

test('honors offered before record 052 keep their rating-only rewards of +.75', () => {
  const state = pupil(10, { elementary: { gpa: 95, years: 5 } });
  study(state, 4);
  assert.equal(advanceYear(state, calm).ok, true);
  state.pendingEvents[0].options = ['health', 'social', 'creativity'];
  for (const entry of Object.values(state.school.stages)) delete entry.grades;
  assert.equal(validateSave(state), true);
  const loaded = migrateSave(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(loaded, state, 'an old offer loads unchanged');
  const choices = pendingEventChoices(event('school_elementary_honors'), loaded.pendingEvents[0]);
  assert.deepEqual(choices.map(choice => [choice.id, choice.label, choice.statChanges]), [['first', 'A family hiking trip', { health: .75 }], ['second', 'A big party', { social: .75 }], ['third', 'An art and music kit', { creativity: .75 }]]);
  const resolved = copy(loaded);
  assert.equal(resolveEventChoice(resolved, 'second', 'school_elementary_honors').ok, true);
  assert.deepEqual(resolved.stats, { ...loaded.stats, social: changedRating(loaded.stats.social, .75) });
  assert.equal(resolved.rng, loaded.rng);
  assert.equal(validateSave(resolved), true);
});

test('honors offer only ratings that can still rise and reject forged saved options', () => {
  const start = pupil(10, { elementary: { gpa: 95, years: 5 } });
  study(start, 4);
  for (const stat of ['strength', 'attractiveness', 'social', 'creativity']) start.stats[stat] = 10;
  assert.equal(advanceYear(start, calm).ok, true);
  const open = SCHOOL_BALANCE.honorsStats.filter(stat => start.stats[stat] < 10), { options } = start.pendingEvents[0];
  assert.ok(open.length < SCHOOL_BALANCE.honorsStats.length, 'fixture: some rewards are already at 10 after the year');
  assert.equal(options.length, Math.min(3, open.length));
  assert.ok(options.every(option => honorsReward(option.id).stats.every(stat => open.includes(stat))), 'a reward never raises a maxed rating');
  assert.equal(validateSave(start), true);
  const state = pupil(10, { elementary: { gpa: 95, years: 5 } });
  study(state, 4);
  assert.equal(advanceYear(state, calm).ok, true);
  const offer = (id, amount = .8) => ({ id, amount });
  for (const options of [[], ['intelligence'], ['health', 'health'], ['strength', 'social', 'creativity', 'health'], 'health', undefined,
    [offer('puppy'), offer('puppy', .9)], [offer('pony')], [offer('constructor')], [offer('puppy', 1.26)], [offer('puppy', .39)], [offer('puppy', '.8')],
    [offer('puppy', Number.NaN)], [offer('puppy', Infinity)], [{ id: 'puppy' }], [{ ...offer('puppy'), extra: 1 }], [offer('puppy'), 'health'],
    [offer('puppy'), offer('guitar'), offer('camera'), offer('sleepover')], [null], [[]]]) {
    const forged = copy(state);
    forged.pendingEvents[0].options = options;
    assert.equal(validateSave(forged), false, JSON.stringify(options));
    assert.equal(migrateSave(forged), null);
  }
  for (const options of [[offer('puppy', .4)], [offer('ski_trip', 1.25), offer('guitar', .9)], ['health', 'social']]) {
    const accepted = copy(state);
    accepted.pendingEvents[0].options = options;
    assert.equal(validateSave(accepted), true, JSON.stringify(options));
  }
  const rolled = copy(state);
  rolled.pendingEvents = [{ eventId: 'school_team', age: rolled.age, options: ['health'] }];
  rolled.lastYearEvents = ['school_team'];
  assert.equal(validateSave(rolled), false, 'ordinary pending events never carry options');
  const graded = grades => ({ elementary: { gpa: 80, years: 2, grades } });
  for (const stages of [{ middle: { gpa: 80, years: 1 } }, { elementary: { gpa: 49, years: 1 } }, { elementary: { gpa: 80, years: 0 } }, { elementary: { gpa: 80, years: 7 } }, { elementary: { gpa: 80 } }, { college: { gpa: 80, years: 1 } }, [],
    graded({}), graded({ 5: 80, 6: 81, 7: 82 }), graded({ 4: 80 }), graded({ 10: 80 }), graded({ 11: 80 }), graded({ 5: 49 }), graded({ 5: 101 }), graded({ 5: '80' }), graded([80]), graded(null),
    graded({ '05': 80 }), graded({ 5.5: 80 }), { elementary: { gpa: 80, years: 2, grades: { 5: 80 }, extra: 1 } }]) {
    const bad = pupil(10);
    bad.school.stages = stages;
    assert.equal(validateSave(bad), false, JSON.stringify(stages));
  }
  for (const stages of [graded({ 5: 80 }), graded({ 8: 80, 9: 79 }), { elementary: { gpa: 80, years: 5, grades: { 5: 80, 6: 79, 7: 81, 8: 80, 9: 80 } } }]) {
    const good = pupil(10);
    good.school.stages = stages;
    assert.equal(validateSave(good), true, JSON.stringify(stages));
  }
});

test('a GPA below 73 brings one warning that costs Social, Creativity or Mental stability, never Intelligence', () => {
  // The control's earlier years lift its stage mean into the quiet 73-87 band.
  for (const [stage, age, stages, quiet] of [['elementary', 10, { elementary: { gpa: 60, years: 5 } }, 80], ['middle', 13, { elementary: { gpa: 80, years: 6 }, middle: { gpa: 55, years: 2 } }, 90]]) {
    const start = pupil(age, stages);
    start.focus.work = 0;
    const control = copy(start);
    control.school.stages[stage].gpa = quiet;
    const warned = copy(start);
    assert.equal(advanceYear(warned, calm).ok, true);
    assert.equal(advanceYear(control, calm).ok, true);
    assert.ok(warned.school.stages[stage].gpa < SCHOOL_BALANCE.warningGpa);
    assert.equal(warned.pendingEvents.length, 0, 'the warning is automatic');
    const changed = Object.keys(warned.stats).filter(stat => warned.stats[stat] !== control.stats[stat]);
    assert.equal(changed.length, 1);
    assert.ok(SCHOOL_BALANCE.warningStats.includes(changed[0]), changed[0]);
    assert.equal(warned.stats[changed[0]], changedRating(control.stats[changed[0]], -.5), 'one -.5 change on the rating scale');
    assert.equal(warned.stats.intelligence, control.stats.intelligence, 'poor grades never cost Intelligence');
    assert.equal(warned.rng, control.rng, 'the warning consumes no gameplay RNG');
    const entries = warned.history.filter(entry => entry.title === event(`school_${stage}_warning`).name);
    assert.equal(entries.length, 1);
    assert.doesNotMatch(entries[0].text, /^Reward|^undefined/);
    assert.equal(validateSave(warned), true);
    assert.deepEqual(migrateSave(copy(warned)), warned);
    year(warned, 0); year(warned, 0);
    assert.equal(warned.history.filter(entry => entry.title === entries[0].title).length, 1, 'the warning applies once per stage');
  }
  const finalYear = pupil(17, { high: { gpa: 55, years: 3 } });
  finalYear.focus.work = 0;
  assert.equal(advanceYear(finalYear, calm).ok, true);
  assert.equal(finalYear.history.some(entry => /^Shouting about|honors$/.test(entry.title)), false, 'high school ends without a milestone');
});

test('the first school year always offers both activity categories', () => {
  for (let index = 0; index < 3000; index++) for (const lifestyle of [0, 2, 5]) {
    const person = { id: `first-${index}`, seed: index + 7, generation: 1, age: 5, lifestyle, stats: pupil().stats };
    for (const kind of ['sports', 'extracurricular']) assert.ok(annualSchoolOffers(person, kind).length > 0, `${kind} at Lifestyle ${lifestyle}, seed ${index + 7}`);
  }
  let empty = 0;
  for (let index = 0; index < 500; index++) empty += Number(!annualSchoolOffers({ id: `later-${index}`, seed: index + 7, generation: 1, age: 6, lifestyle: 0 }, 'sports').length);
  assert.ok(empty > 300, 'later years keep their Lifestyle chance');
  const born = createGame({ seed: 51515 });
  born.conditions = [];
  while (born.age < 5) year(born);
  assert.ok(born.school.offers.sports.length > 0 && born.school.offers.extracurricular.length > 0, 'a real life starts school with offers');
});

test('activity training is exactly the graded stats except height, each unit shared by their count', () => {
  for (const activity of [...SPORTS, ...EXTRACURRICULARS]) {
    const stats = Object.keys(activity.weights).filter(stat => stat !== 'height');
    assert.deepEqual(Object.keys(activity.training).sort(), [...stats].sort(), activity.id);
    for (const stat of stats) near(activity.training[stat], SCHOOL_BALANCE.trainingUnits[stat] / stats.length, `${activity.id} ${stat}`);
    assert.deepEqual(activity.training, activityTraining(activity.weights));
    assert.ok(Object.isFrozen(activity.training));
  }
  assert.deepEqual(schoolActivity('sports', 'basketball').training, { strength: .3 });
  assert.deepEqual(schoolActivity('sports', 'soccer').training, { strength: .3 });
  assert.deepEqual(schoolActivity('extracurricular', 'student_council').training, { social: .12, intelligence: .1125 });
  assert.deepEqual(activityTraining({ strength: .7, height: .3 }), { strength: .3 });
  assert.deepEqual(activityTraining({ stability: .4, creativity: .3, health: .3 }), { stability: .1, creativity: .08, health: .035 });
});
