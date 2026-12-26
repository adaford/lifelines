// Record 055: the heirloom catalog, the +0.1 each heirloom adds, and when the
// engine awards one. Save validation is covered in heirloom-save.test.js and
// the interface in heirloom-app.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as game from '../engine.js';
import {
  HEIRLOOMS, HEIRLOOM_BONUS, HEIRLOOMS_PER_RATING, HEIRLOOM_TIERS,
  heirloomById, heirloomBonuses, newlyEarnedHeirlooms, challengeContext,
} from '../heirlooms.js';
import { gradeLetter, activityGradeLetter } from '../school.js';
import { SCHOOL_BALANCE } from '../balance.js';

const RATINGS = ['health', 'stability', 'attractiveness', 'intelligence', 'strength', 'social', 'creativity'];
const STAT_EMOJI = ['\u2764\uFE0F', '\u{1F9D8}', '\u{1F3E1}', '\u{1F9E0}', '\u{1F4AA}', '\u2728', '\u{1F4AC}', '\u{1F3A8}', '\u{1F91D}'];
const calm = { eventRandom: () => 1, mortalityRandom: () => 1, growthRandom: () => 0, parentCareerRandom: () => 1, fameRandom: () => 1 };
const words = text => text.trim().split(/\s+/);
const held = state => (state.heirlooms || []).map(record => record.id);
const earnedNow = (state, moment) => newlyEarnedHeirlooms(state, game.effectiveStats(state), moment);

// A plain life with every rating at 5 and nothing accomplished: no challenge
// is met until a test changes something. It carries the fields challenges
// read; it is not a complete save (see played() for one).
function plain(age = 30) {
  const state = game.createGame({ seed: 55200, surname: 'Reed', firstName: 'Ada' });
  state.age = age;
  for (const key of RATINGS) state.stats[key] = 5;
  for (const parent of state.parents) { parent.relationship = 5; parent.age = Math.min(age + 28, 89); }
  state.education = { status: age < 18 ? 'school' : 'workforce', years: 0 };
  state.school = age >= 5 && age < 18 ? { gpa: 75, reportedAge: null, offersAge: age, offers: { sports: [], extracurricular: [] }, sports: null, extracurricular: null } : null;
  state.lifestyle = 3; state.encounters = []; state.encounterYear = age;
  return state;
}
// A real, valid life played calmly to an age: no rolled events, no deaths, and
// straight to work at 18. It holds whatever heirlooms that life earned.
const EVENT_BY_ID = new Map(game.EVENTS.map(event => [event.id, event]));
const lives = new Map();
function settle(state) {
  while (state.pendingEvents.length) {
    const pending = state.pendingEvents[0];
    const [choice] = game.pendingEventChoices(EVENT_BY_ID.get(pending.eventId), pending);
    assert.equal(game.resolveEventChoice(state, choice.id, pending.eventId, pending.subjectId).ok, true);
  }
  if (game.needsEducationChoice(state)) assert.equal(game.chooseEducation(state, 'work').ok, true);
}
function played(age, seed = 55200) {
  const key = `${seed}:${age}`;
  if (!lives.has(key)) {
    const state = game.createGame({ seed, surname: 'Reed', firstName: 'Ada' });
    while (state.age < age) {
      settle(state);
      if (!game.advanceYear(state, calm).ok) { state.focus = game.fitFocusAllocation(state, state.focus); assert.equal(game.advanceYear(state, calm).ok, true); }
      assert.equal(state.alive, true);
    }
    settle(state);
    assert.equal(game.validateSave(state), true);
    lives.set(key, state);
  }
  return structuredClone(lives.get(key));
}
// The same life as a save made before heirlooms existed.
function older(age, seed) {
  const state = played(age, seed);
  delete state.heirlooms;
  if (state.yearSummary) delete state.yearSummary.heirlooms;
  assert.equal(game.validateSave(state), true);
  return state;
}
// Plays one year in which only the named roll succeeds; every other roll still happens.
function rollOnly(state, id) {
  const odds = game.eventOdds(state).filter(roll => roll.chance > 0);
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
  assert.equal(game.advanceYear(state, { ...calm, eventRandom: () => odds[calls++].id === id ? 0 : 1 }).ok, true);
}
// Every rating is the rating without heirlooms plus +0.1 for each one held.
function assertBonuses(state) {
  const bare = game.effectiveStats({ ...state, heirlooms: undefined });
  const bonuses = heirloomBonuses(state.heirlooms);
  const full = game.effectiveStats(state);
  for (const key of RATINGS) assert.equal(full[key], Math.round((bare[key] + (bonuses[key] || 0)) * 100) / 100, key);
}
const partner = (overrides = {}) => ({ id: 'partner-1', name: 'Sam Vale', age: 30, alive: true, stats: Object.fromEntries(RATINGS.map(key => [key, 5])), relationship: 5, yearsTogether: 1, married: false, lastProposalAge: -1, ...overrides });
const child = (id, overrides = {}) => ({ id: `child-${id}`, name: `Kid ${id}`, age: 20, alive: true, adopted: true, relationship: 5, stats: Object.fromEntries(RATINGS.map(key => [key, 5])), ...overrides });
const fame = (overrides = {}) => ({ kind: 'sports', activityId: 'soccer', rating: 5, support: 1, startedAge: 15, ...overrides });
const schoolWith = (state, stages) => { state.school = { gpa: 75, reportedAge: state.age, offersAge: state.age, offers: { sports: [], extracurricular: [] }, sports: null, extracurricular: null, stages }; };
const everyYear = score => ({
  elementary: { gpa: score, years: 6, grades: { 5: score, 6: score, 7: score, 8: score, 9: score, 10: score } },
  middle: { gpa: score, years: 3, grades: { 11: score, 12: score, 13: score } },
  high: { gpa: score, years: 4, grades: { 14: score, 15: score, 16: score, 17: score } },
});

test('the catalog holds ten heirlooms for each of the seven ratings, easiest first', () => {
  assert.equal(HEIRLOOM_BONUS, .1);
  assert.equal(HEIRLOOMS_PER_RATING, 10);
  assert.deepEqual(HEIRLOOM_TIERS, ['mild', 'moderate', 'hard', 'severe']);
  assert.equal(HEIRLOOMS.length, RATINGS.length * HEIRLOOMS_PER_RATING);
  assert.deepEqual(game.HEIRLOOMS.map(item => [item.id, item.stat, item.tier, item.emoji, item.name, item.challenge, item.story]),
    HEIRLOOMS.map(item => [item.id, item.stat, item.tier, item.emoji, item.name, item.challenge, item.story]), 'the engine exports the same catalog');
  assert.equal(game.HEIRLOOM_BONUS, HEIRLOOM_BONUS);
  assert.deepEqual(game.HEIRLOOM_TIERS, HEIRLOOM_TIERS);
  assert.equal(game.heirloomById(HEIRLOOMS[0].id).name, HEIRLOOMS[0].name);
  assert.ok(Object.isFrozen(HEIRLOOMS));
  for (const rating of RATINGS) {
    const items = HEIRLOOMS.filter(item => item.stat === rating);
    assert.equal(items.length, HEIRLOOMS_PER_RATING, `${rating} has ten heirlooms`);
    const tiers = items.map(item => HEIRLOOM_TIERS.indexOf(item.tier));
    assert.deepEqual(tiers, [...tiers].sort((a, b) => a - b), `${rating} runs from mild to severe`);
    // Two mild, three moderate, three hard and two severe: the top shelf of
    // each case holds the easier five.
    assert.deepEqual(tiers, [0, 0, 1, 1, 1, 2, 2, 2, 3, 3], `${rating}'s tiers`);
  }
  // Record 056: a 10 is the hardest thing in the game. Only a severe heirloom
  // may ask for one, and only of a rating, which heirlooms themselves can lift.
  for (const item of HEIRLOOMS) {
    if (/\b10\.0\b/.test(item.challenge)) assert.ok(item.tier === 'severe' && !/Fame|relationship|Lifestyle/.test(item.challenge), `${item.id}: ${item.challenge}`);
  }
  assert.equal(heirloomById('cupids_arrow').tier, 'moderate', 'a partner with 8.0+ Attractiveness is an ordinary goal');
  for (const key of ['id', 'name', 'emoji']) assert.equal(new Set(HEIRLOOMS.map(item => item[key])).size, HEIRLOOMS.length, `every ${key} is unique`);
  for (const item of HEIRLOOMS) {
    assert.ok(Object.isFrozen(item));
    assert.deepEqual(Object.keys(item), ['id', 'stat', 'tier', 'emoji', 'name', 'challenge', 'story', 'earned']);
    assert.match(item.id, /^[a-z][a-z0-9]*(_[a-z0-9]+)+$/, `${item.id} is a permanent snake_case id`);
    assert.ok(RATINGS.includes(item.stat) && HEIRLOOM_TIERS.includes(item.tier));
    assert.equal(heirloomById(item.id), item);
    assert.equal(typeof item.earned, 'function');
    // One pictograph, drawn in color everywhere: no joiners, skin tones, flags or
    // variation selectors, and never the emoji a rating already uses.
    assert.equal([...item.emoji].length, 1, `${item.id} uses a single code point`);
    assert.match(item.emoji, /^\p{Emoji_Presentation}$/u, `${item.id} needs no variation selector`);
    assert.equal(STAT_EMOJI.includes(item.emoji), false, `${item.id} must not reuse a rating's emoji`);
  }
  assert.equal(heirloomById('not_an_heirloom'), null);
});

test('every heirloom is named, states one challenge and tells a short story, with no money in it', () => {
  for (const item of HEIRLOOMS) {
    assert.ok(words(item.name).length >= 2 && words(item.name).length <= 4 && item.name.length <= 26, `${item.id}: name of two to four words`);
    assert.match(item.name, /^[A-Z]/);
    assert.match(item.challenge, /^[A-Z][a-z]+ .*\.$/, `${item.id}: the challenge is a sentence that starts with a verb`);
    assert.ok(words(item.challenge).length <= 14, `${item.id}: challenge of at most 14 words`);
    assert.equal((item.challenge.match(/[.!?](\s|$)/g) || []).length, 1, `${item.id}: one sentence`);
    assert.match(item.story, /^[A-Z].*\.$/);
    assert.ok(words(item.story).length <= 16, `${item.id}: story of at most 16 words`);
    for (const text of [item.name, item.challenge, item.story]) {
      assert.doesNotMatch(text, /\$|\b(money|salary|salaries|income|savings|inherit\w*|wealth\w*|rich|cash|dollars?|paid|pay|wages?)\b/i, `${item.id}: Lifestyle is the only financial number`);
      assert.doesNotMatch(text, /\bbond\w*\b/i, `${item.id}: relationships are called relationships`);
      assert.doesNotMatch(text, /\b(he|she|him|her|his|hers|girl|boy|girlfriend|boyfriend|wife|husband|mother|father|son|daughter)\b/i, `${item.id}: wording fits any character`);
      assert.doesNotMatch(text, /[<>&"]/, `${item.id}: plain text`);
    }
  }
  // The first word of every challenge is one of a small set of plain verbs.
  const verbs = new Set(HEIRLOOMS.map(item => words(item.challenge)[0]));
  for (const verb of verbs) assert.ok(['Reach', 'Have', 'Run', 'Spend', 'Retire', 'Begin', 'Meet', 'Date', 'Become', 'Finish', 'Earn', 'Graduate', 'Join', 'Take', 'Play', 'Hold', 'Work', 'Get', 'Raise', 'Continue', 'Choose', 'Write'].includes(verb), `unexpected opening verb ${verb}`);
  // Ratings are written as the game writes them.
  for (const item of HEIRLOOMS) assert.doesNotMatch(item.challenge, /\b(intelligence|strength|attractiveness|social|creativity|health|lifestyle|fame)\b/, `${item.id}: rating names are capitalised`);
});

test('each heirloom adds +0.1 to its rating as a separate layer over the 0–10 bounds', () => {
  const state = plain();
  const before = game.effectiveStats(state);
  assert.deepEqual(heirloomBonuses(undefined), {});
  assert.deepEqual(heirloomBonuses([]), {});
  assert.deepEqual(heirloomBonuses([{ id: 'not_an_heirloom' }, null]), {}, 'unknown entries add nothing');
  const [first, second, third] = HEIRLOOMS.filter(item => item.stat === 'intelligence');
  const strength = HEIRLOOMS.find(item => item.stat === 'strength');
  state.heirlooms = [first, second, third, strength].map(item => ({ id: item.id, name: 'Ada Reed', age: 30, generation: 1 }));
  const bonuses = heirloomBonuses(state.heirlooms);
  assert.deepEqual(Object.keys(bonuses).sort(), ['intelligence', 'strength']);
  assert.ok(Math.abs(bonuses.intelligence - .3) < 1e-9 && bonuses.strength === .1);
  const after = game.effectiveStats(state);
  for (const key of RATINGS) assert.equal(after[key], key === 'intelligence' ? 5.3 : key === 'strength' ? 5.1 : before[key]);
  assert.deepEqual(Object.values(state.stats), RATINGS.map(() => 5), 'the saved ratings never change');

  // A full case is a whole point, and it sits on top of a rating already at 10.
  state.stats.health = 10; state.stats.social = 9.8;
  state.partner = partner({ married: true });
  state.heirlooms = HEIRLOOMS.filter(item => item.stat === 'health' || item.stat === 'social').map(item => ({ id: item.id, name: 'Ada Reed', age: 30, generation: 1 }));
  const full = game.effectiveStats(state);
  assert.equal(full.health, 11);
  // Record 056: a spouse barely lifts a 9.8. The heirlooms come after that, and in full.
  const married = game.effectiveStats({ ...state, heirlooms: undefined }).social;
  assert.ok(married >= 9.8 && married < 9.9);
  assert.equal(full.social, Math.round((married + 1) * 100) / 100);
  // The bonus is real: it counts wherever the game reads a rating.
  const job = game.JOBS.find(entry => entry.id === 'doctor');
  const doctor = plain(); doctor.stats.intelligence = 6.9; doctor.stats.social = 9;
  assert.ok(game.jobFit({ ...doctor, heirlooms: [{ id: first.id, name: 'Ada Reed', age: 30, generation: 1 }] }, job) > game.jobFit(doctor, job));
});

// For each heirloom: a state that completes its challenge, and near misses.
const lineageEntry = (overrides = {}) => ({ id: 'life-1', name: 'Old Reed', age: 85, generation: 1, alive: true, successor: { id: 'child-1', name: 'Ada Reed', route: 'children' }, ...overrides });
const CASES = {
  birthday_cake_stand: { yes: [s => { s.age = 50; }], no: [s => { s.age = 49; }] },
  retirement_watch: { yes: [s => { s.age = 65; }], no: [s => { s.age = 64; }] },
  garden_oak: { yes: [s => { s.age = 75; }], no: [s => { s.age = 74; }] },
  hand_knit_scarf: { yes: [s => { s.parents[1].age = 90; }], no: [s => { s.parents[1].age = 89; }, s => { Object.assign(s.parents[1], { age: 95, alive: false }); }, s => { Object.assign(s.parents[1], { age: 95, abandonedAt: 4 }); }, s => { s.guardian = { ...s.parents[0], age: 95 }; }] },
  sunday_bicycle: { yes: [s => { s.stats.health = 9; }, s => { s.age = 3; s.stats.health = 9.4; }], no: [s => { s.stats.health = 8.9; }] },
  patient_hourglass: { yes: [s => { s.age = 85; }], no: [s => { s.age = 84; }] },
  marathon_medal: { yes: [[s => {}, { events: ['big_marathon'] }]], no: [[s => {}, { events: ['big_running_club', 'big_marathon_training'] }], s => { s.lastYearEvents = ['big_marathon']; }] },
  anniversary_glasses: { yes: [s => { s.age = 85; s.partner = partner({ married: true }); }], no: [s => { s.age = 84; s.partner = partner({ married: true }); }, s => { s.age = 85; s.partner = partner({ married: false }); }, s => { s.age = 85; s.partner = partner({ married: true, alive: false }); }, s => { s.age = 85; }] },
  porcelain_teacup: { yes: [s => { s.age = 85; s.stats.health = 9; }], no: [s => { s.age = 84; s.stats.health = 10; }, s => { s.age = 85; s.stats.health = 8.9; }] },
  family_album: { yes: [s => { s.age = 85; s.lineage = [lineageEntry(), lineageEntry({ id: 'life-2' })]; }, s => { s.age = 20; s.lineage = [lineageEntry(), lineageEntry({ id: 'life-2' }), lineageEntry({ id: 'life-3' })]; }],
    no: [s => { s.age = 84; s.lineage = [lineageEntry(), lineageEntry({ id: 'life-2' })]; }, s => { s.age = 85; s.lineage = [lineageEntry(), lineageEntry({ id: 'life-2', alive: false })]; }, s => { s.age = 85; s.lineage = [lineageEntry(), lineageEntry({ id: 'life-2', age: 84 })]; }] },

  well_worn_toolbox: { yes: [s => { s.jobId = 'retail'; s.jobYears = 25; }], no: [s => { s.jobId = 'retail'; s.jobYears = 24; }, s => { s.jobYears = 40; }] },
  worn_briefcase: { yes: [s => { s.jobId = 'retail'; s.careerProgress = .5; }, s => { s.jobId = 'retail'; s.careerProgress = .496; }], no: [s => { s.jobId = 'retail'; s.careerProgress = .494; }, s => { s.careerProgress = 1; }] },
  silver_anniversary_spoon: { yes: [s => { s.partner = partner({ married: true, yearsTogether: 25 }); }], no: [s => { s.partner = partner({ married: true, yearsTogether: 24 }); }, s => { s.partner = partner({ yearsTogether: 40 }); }, s => { s.partner = partner({ married: true, yearsTogether: 40, alive: false }); }] },
  silk_top_hat: { yes: [s => { s.jobId = 'retail'; s.careerProgress = 1; }, s => { s.jobId = 'retail'; s.careerProgress = .996; }], no: [s => { s.jobId = 'retail'; s.careerProgress = .994; }, s => { s.careerProgress = 1; }] },
  harbor_anchor: { yes: [s => { s.age = 18; s.stats.stability = 8; }, s => { s.stats.stability = 7.2; s.partner = partner({ married: true }); }], no: [s => { s.age = 17; s.stats.stability = 9; }, s => { s.stats.stability = 7.9; }] },
  front_door_key: { yes: [s => { s.lineage = [lineageEntry({ alive: false }), lineageEntry({ age: 70 })]; }], no: [s => { s.lineage = [lineageEntry(), lineageEntry({ alive: false })]; }, s => { s.lineage = [lineageEntry({ successor: { id: 'x', name: 'X', route: 'siblings' } })]; }, s => { s.lineage = [lineageEntry({ successor: { id: 'x', name: 'X', route: 'beneficiary' } })]; }, s => { s.lineage = [{ id: 'old', name: 'Old', age: 70 }]; }] },
  golden_anniversary_clock: { yes: [s => { s.age = 70; s.partner = partner({ married: true, yearsTogether: 50 }); }], no: [s => { s.age = 70; s.partner = partner({ married: true, yearsTogether: 49 }); }] },
  gold_star_pin: { yes: [s => { s.jobId = 'retail'; s.performance = 1; }, s => { s.jobId = 'retail'; s.performance = .945; }], no: [s => { s.jobId = 'retail'; s.performance = .94; }, s => { s.performance = 1; }] },
  snow_globe_castle: { yes: [s => { s.jobId = 'retail'; s.lifestyle = 8; }], no: [s => { s.jobId = 'retail'; s.lifestyle = 7.9; }, s => { s.lifestyle = 9.5; }] },
  seven_point_crown: { yes: [s => { for (const key of RATINGS) s.stats[key] = 8; }], no: [s => { for (const key of RATINGS) s.stats[key] = 8; s.stats.attractiveness = 7.9; }, s => { for (const key of RATINGS) s.stats[key] = 10; s.stats.health = 7.9; }] },

  first_love_letter: { yes: [s => { s.partner = partner(); }], no: [s => { s.partner = partner({ alive: false }); }] },
  three_bouquets: { yes: [s => { s.encounters = [partner({ id: 'a' }), partner({ id: 'b' }), partner({ id: 'c' })]; }], no: [s => { s.encounters = [partner({ id: 'a' }), partner({ id: 'b' })]; }, s => { s.encounters = [partner({ id: 'a' }), partner({ id: 'b' }), partner({ id: 'c' })]; s.encounterYear = s.age - 1; }] },
  pressed_rose: { yes: [s => { s.partner = partner(); s.partner.stats.attractiveness = 6; }], no: [s => { s.partner = partner(); s.partner.stats.attractiveness = 5.9; }, s => { s.encounters = [partner({ stats: { ...partner().stats, attractiveness: 9 } })]; }] },
  tailored_coat: { yes: [s => { s.age = 18; s.stats.attractiveness = 7; }], no: [s => { s.age = 17; s.stats.attractiveness = 9; }, s => { s.stats.attractiveness = 6.9; }] },
  ribboned_heart_box: { yes: [s => { s.partner = partner(); s.partner.stats.attractiveness = 7; }], no: [s => { s.partner = partner(); s.partner.stats.attractiveness = 6.9; }] },
  studio_clapperboard: { yes: [s => { s.fame = fame(); }, s => { s.fame = fame({ kind: 'personal', activityId: null }); }], no: [s => { s.fame = null; }] },
  shooting_star_plaque: { yes: [s => { s.fame = fame({ rating: 9.5 }); }, s => { s.fame = fame({ rating: 9.46 }); }], no: [s => { s.fame = fame({ rating: 9.4 }); }, s => { s.fame = null; }] },
  cupids_arrow: { yes: [s => { s.partner = partner(); s.partner.stats.attractiveness = 8; }], no: [s => { s.partner = partner(); s.partner.stats.attractiveness = 7.9; }, s => { s.partner = partner({ alive: false }); s.partner.stats.attractiveness = 9; }] },
  cut_glass_gem: { yes: [s => { s.stats.attractiveness = 8; }], no: [s => { s.stats.attractiveness = 7.9; }, s => { s.age = 12; s.stats.attractiveness = 9; }] },
  old_television_set: { yes: [s => { s.fame = fame({ kind: 'personal', activityId: null }); }], no: [s => { s.fame = fame({ kind: 'extracurricular', activityId: 'drama' }); }] },

  honor_roll_card: { yes: [s => { s.age = 11; schoolWith(s, { elementary: { gpa: SCHOOL_BALANCE.honorsGpa, years: 6 } }); }, s => { s.age = 40; schoolWith(s, { elementary: { gpa: 99, years: 2 } }); }], no: [s => { s.age = 11; schoolWith(s, { elementary: { gpa: SCHOOL_BALANCE.honorsGpa - .01, years: 6 } }); }, s => { s.age = 10; schoolWith(s, { elementary: { gpa: 99, years: 5 } }); }, s => { s.age = 14; schoolWith(s, { middle: { gpa: 99, years: 3 } }); }] },
  dog_eared_textbook: { yes: [s => { s.age = 15; schoolWith(s, { high: { gpa: 97, years: 1, grades: { 14: 97 } } }); }], no: [s => { s.age = 15; schoolWith(s, { high: { gpa: 96.9, years: 1, grades: { 14: 96.9 } } }); }, s => { s.age = 14; schoolWith(s, { middle: { gpa: 100, years: 3, grades: { 11: 100, 12: 100, 13: 100 } } }); }, s => { s.age = 15; schoolWith(s, { high: { gpa: 99, years: 1 } }); }] },
  tasseled_cap: { yes: [s => { s.education = { status: 'graduate', years: 4, collegeId: 'regional_college', gpa: 80 }; }, s => { s.education = { status: 'graduate', years: 4 }; }], no: [s => { s.education = { status: 'college', years: 3, collegeId: 'regional_college', gpa: 99 }; }] },
  valedictorian_scroll: { yes: [s => { s.age = 18; schoolWith(s, { high: { gpa: 97, years: 4 } }); }], no: [s => { s.age = 18; schoolWith(s, { high: { gpa: 96.99, years: 4 } }); }, s => { s.age = 17; schoolWith(s, { high: { gpa: 100, years: 3 } }); }, s => { s.age = 18; schoolWith(s, { middle: { gpa: 100, years: 3 } }); }] },
  reading_lamp: { yes: [s => { s.stats.intelligence = 10; }], no: [s => { s.stats.intelligence = 9.9; }] },
  schoolroom_abacus: { yes: [s => { s.age = 17; s.stats.intelligence = 8; }, s => { s.age = 5; s.stats.intelligence = 8; }], no: [s => { s.age = 18; s.stats.intelligence = 10; }, s => { s.age = 4; s.stats.intelligence = 9.5; }, s => { s.age = 12; s.stats.intelligence = 7.9; }] },
  stone_owl: { yes: [s => { s.education = { status: 'graduate', years: 4, collegeId: 'selective_university', gpa: 70 }; }], no: [s => { s.education = { status: 'graduate', years: 4, collegeId: 'research_university', gpa: 99 }; }, s => { s.education = { status: 'college', years: 3, collegeId: 'selective_university', gpa: 99 }; }] },
  brass_microscope: { yes: [s => { s.education = { status: 'graduate', years: 4, collegeId: 'community_transfer', gpa: 97 }; }], no: [s => { s.education = { status: 'graduate', years: 4, collegeId: 'community_transfer', gpa: 96.99 }; }, s => { s.education = { status: 'graduate', years: 4, collegeId: 'community_transfer', gpa: null }; }, s => { s.education = { status: 'college', years: 3, collegeId: 'community_transfer', gpa: 99 }; }] },
  model_rocket: { yes: [s => { s.age = 45; s.jobId = 'retail'; s.careerProgress = 1; }], no: [s => { s.age = 46; s.jobId = 'retail'; s.careerProgress = 1; }, s => { s.age = 30; s.jobId = 'retail'; s.careerProgress = .99; }] },
  thirteen_year_medal: { yes: [s => { s.age = 18; schoolWith(s, everyYear(97)); }], no: [s => { s.age = 18; const stages = everyYear(97); stages.middle.grades[12] = 96; schoolWith(s, stages); }, s => { s.age = 18; const stages = everyYear(100); delete stages.elementary.grades[5]; schoolWith(s, stages); }, s => { s.age = 17; const stages = everyYear(100); delete stages.high.grades[17]; schoolWith(s, stages); }] },

  first_team_sneakers: { yes: [s => { s.age = 5; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: null }; }], no: [s => { s.age = 5; schoolWith(s, undefined); s.school.extracurricular = { id: 'chess', success: 9 }; }] },
  school_trophy: { yes: [s => { s.age = 12; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: 9.4 }; }], no: [s => { s.age = 12; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: 9.39 }; }, s => { s.age = 12; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: null }; }] },
  varsity_cap: { yes: [s => { s.education = { status: 'graduate', years: 4, collegeId: 'state_university', gpa: 80, sport: { id: 'soccer', success: 2, seasons: 4, professionalOffer: false } }; }], no: [s => { s.education = { status: 'college', years: 3, collegeId: 'state_university', gpa: 80, sport: { id: 'soccer', success: 9, seasons: 3, professionalOffer: false } }; }] },
  work_gloves: { yes: [s => { s.jobId = 'builder'; }, s => { s.jobId = 'lifeguard'; s.jobYears = 0; }], no: [s => { s.jobId = 'carpenter'; s.jobYears = 40; }, s => { s.jobId = null; }, s => { s.jobId = 'not_a_job'; }] },
  old_boxing_gloves: { yes: [s => { s.age = 65; s.stats.strength = 7; }], no: [s => { s.age = 64; s.stats.strength = 9; }, s => { s.age = 65; s.stats.strength = 6.9; }] },
  signed_baseball: { yes: [s => { s.age = 17; s.stats.strength = 8; }, s => { s.age = 5; s.stats.strength = 8; }], no: [s => { s.age = 18; s.stats.strength = 9; }, s => { s.age = 4; s.stats.strength = 9; }, s => { s.age = 12; s.stats.strength = 7.9; }] },
  two_letter_jersey: { yes: [s => { s.age = 16; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: 9.4 }; s.school.extracurricular = { id: 'chess', success: 10 }; }], no: [s => { s.age = 16; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: 9.4 }; s.school.extracurricular = { id: 'chess', success: 9.3 }; }, s => { s.age = 16; schoolWith(s, undefined); s.school.extracurricular = { id: 'chess', success: 10 }; }] },
  stadium_megaphone: { yes: [s => { s.fame = fame(); }], no: [s => { s.fame = fame({ kind: 'extracurricular', activityId: 'drama' }); }] },
  conference_pennant: { yes: [s => { s.education = { status: 'college', years: 1, collegeId: 'state_university', gpa: 80, sport: { id: 'soccer', success: 6.6, seasons: 1, professionalOffer: false } }; }], no: [s => { s.education = { status: 'college', years: 1, collegeId: 'state_university', gpa: 80, sport: { id: 'soccer', success: 6.59, seasons: 1, professionalOffer: false } }; }, s => { s.education = { status: 'college', years: 0, collegeId: 'state_university', gpa: null, sport: { id: 'soccer', success: null, seasons: 0, professionalOffer: false } }; }, s => { s.age = 12; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: 8 }; }] },
  match_ball: { yes: [s => { s.jobId = 'athlete'; }], no: [s => { s.jobId = 'personal_trainer'; }] },

  wedding_band: { yes: [s => { s.partner = partner({ married: true }); }], no: [s => { s.partner = partner(); }, s => { s.partner = partner({ married: true, alive: false }); }] },
  threadbare_teddy: { yes: [s => { s.children = [1, 2, 3, 4].map(id => child(id, { age: 1 })); }, s => { s.children = [1, 2, 3, 4].map(id => child(id, { alive: id !== 2 })); }], no: [s => { s.children = [1, 2, 3].map(id => child(id)); }] },
  guest_book: { yes: [s => { s.stats.social = 9; }, s => { s.stats.social = 8.8; s.partner = partner({ married: true }); }], no: [s => { s.stats.social = 8.9; }, s => { s.stats.social = 8.7; s.partner = partner({ married: true }); }] },
  hallway_backpack: { yes: [s => { s.age = 60; s.children = [1, 2, 3, 4].map(id => child(id, { age: 18 })); }], no: [s => { s.age = 60; s.children = [1, 2, 3, 4].map(id => child(id, { age: id === 4 ? 17 : 30 })); }, s => { s.age = 60; s.children = [1, 2, 3, 4].map(id => child(id, { alive: id !== 4 })); }] },
  sunday_telephone: { yes: [s => { s.age = 18; s.parents[0].relationship = 9; }], no: [s => { s.age = 17; s.parents[0].relationship = 10; }, s => { s.parents[0].relationship = 8.9; }, s => { Object.assign(s.parents[0], { relationship: 10, alive: false }); }, s => { Object.assign(s.parents[0], { relationship: 10, abandonedAt: 3 }); }] },
  shared_fishing_rod: { yes: [s => { s.age = 50; s.children = [child(1, { age: 18, relationship: 9 })]; }], no: [s => { s.age = 50; s.children = [child(1, { age: 17, relationship: 10 })]; }, s => { s.age = 50; s.children = [child(1, { relationship: 8.9 })]; }, s => { s.age = 50; s.children = [child(1, { relationship: 10, alive: false })]; }] },
  twin_lockets: { yes: [s => { s.partner = partner({ relationship: 9 }); }], no: [s => { s.partner = partner({ relationship: 8.9 }); }, s => { s.partner = partner({ relationship: 10, alive: false }); }] },
  notched_door_frame: { yes: [s => { s.generation = 5; }], no: [s => { s.generation = 4; }] },
  holiday_pie_tin: { yes: [s => { s.age = 85; s.children = [1, 2, 3, 4, 5, 6].map(id => child(id)); }], no: [s => { s.age = 84; s.children = [1, 2, 3, 4, 5, 6].map(id => child(id)); }, s => { s.age = 85; s.children = [1, 2, 3, 4, 5, 6].map(id => child(id, { alive: id !== 6 })); }] },
  founders_bell: { yes: [s => { s.generation = 10; }], no: [s => { s.generation = 9; }] },

  recital_violin: { yes: [s => { s.age = 12; schoolWith(s, undefined); s.school.extracurricular = { id: 'violin', success: 9.4 }; }], no: [s => { s.age = 12; schoolWith(s, undefined); s.school.extracurricular = { id: 'violin', success: 9.39 }; }, s => { s.age = 12; schoolWith(s, undefined); s.school.sports = { id: 'soccer', success: 8 }; }] },
  lopsided_vase: { yes: [[s => {}, { choice: { eventId: 'adult_class', choiceId: 'creative' } }]], no: [[s => {}, { choice: { eventId: 'adult_class', choiceId: 'technical' } }], [s => {}, { choice: { eventId: 'elder_hobby', choiceId: 'creative' } }], [s => {}, { events: ['adult_class'] }]] },
  parlor_piano: { yes: [s => { s.stats.creativity = 10; }], no: [s => { s.stats.creativity = 9.9; }] },
  first_edition: { yes: [[s => {}, { events: ['big_mentor', 'big_novel_published'] }]], no: [[s => {}, { events: ['big_memoir'] }], [s => {}, { choice: { eventId: 'big_novel_published', choiceId: 'x' } }]] },
  handwritten_score: { yes: [s => { s.jobId = 'designer'; s.jobYears = 20; }], no: [s => { s.jobId = 'designer'; s.jobYears = 19; }, s => { s.jobId = 'journalist'; s.jobYears = 40; }] },
  childhood_sketchbook: { yes: [s => { s.age = 17; s.stats.creativity = 8; }], no: [s => { s.age = 18; s.stats.creativity = 10; }, s => { s.age = 4; s.stats.creativity = 9.5; }, s => { s.age = 12; s.stats.creativity = 7.9; }] },
  stage_masks: { yes: [s => { s.fame = fame({ kind: 'extracurricular', activityId: 'drama' }); }], no: [s => { s.fame = fame({ kind: 'personal', activityId: null }); }] },
  studio_microphone: { yes: [s => { s.jobId = 'musician'; s.careerProgress = 1; }], no: [s => { s.jobId = 'musician'; s.careerProgress = .99; }, s => { s.jobId = 'retail'; s.careerProgress = 1; }] },
  opening_night_ticket: { yes: [s => { s.fame = fame({ kind: 'extracurricular', activityId: 'drama', rating: 9 }); }], no: [s => { s.fame = fame({ kind: 'extracurricular', activityId: 'drama', rating: 8.9 }); }, s => { s.fame = fame({ rating: 10 }); }] },
  kitchen_radio: { yes: [[s => {}, { events: ['big_song_spreads'] }]], no: [[s => {}, { events: ['big_art_prize'] }]] },
};

test('a plain life has completed no challenge', () => {
  for (const age of [0, 4, 10, 17, 18, 30, 49]) assert.deepEqual(earnedNow(plain(age)), [], `age ${age}`);
  assert.deepEqual(earnedNow(plain(30), { events: [], choice: null, summary: null }), []);
});

test('every challenge is met by the accomplishment it names and missed by a near miss', () => {
  assert.deepEqual(Object.keys(CASES).sort(), HEIRLOOMS.map(item => item.id).sort(), 'every heirloom has its own cases');
  const run = (id, entry) => {
    const [change, moment] = Array.isArray(entry) ? entry : [entry];
    const state = plain();
    change(state);
    return earnedNow(state, moment).includes(id);
  };
  for (const item of HEIRLOOMS) {
    const { yes, no } = CASES[item.id];
    assert.ok(yes.length && no.length, `${item.id} has a met case and a near miss`);
    yes.forEach((entry, index) => assert.equal(run(item.id, entry), true, `${item.id}: met case ${index + 1}`));
    no.forEach((entry, index) => assert.equal(run(item.id, entry), false, `${item.id}: near miss ${index + 1}`));
  }
});

test('challenges read the ratings, grades and percentages the player is shown', () => {
  // The grade letters the challenges name are the game's own bands.
  assert.deepEqual([gradeLetter(97), gradeLetter(96.99), activityGradeLetter(9.4), activityGradeLetter(9.39), activityGradeLetter(6.6), activityGradeLetter(6.59), activityGradeLetter(null)], ['A+', 'A', 'A+', 'A', 'B', 'B-', 'N/A']);
  assert.equal(SCHOOL_BALANCE.honorsGpa, 87);
  // A rating that prints as 9.0 counts as 9.0, and one that prints 8.9 does not.
  for (const value of [8.95, 8.96, 9, 9.04]) {
    const state = plain(); state.stats.health = value;
    assert.equal(earnedNow(state).includes('sunday_bicycle'), Number(game.effectiveStats(state).health.toFixed(1)) >= 9, `Health ${value}`);
  }
  // An earned heirloom's own +0.1 counts toward later challenges.
  const state = plain(); state.stats.intelligence = 9.9;
  assert.equal(earnedNow(state).includes('reading_lamp'), false);
  state.heirlooms = [{ id: 'honor_roll_card', name: 'Ada Reed', age: 11, generation: 1 }];
  assert.equal(earnedNow(state).includes('reading_lamp'), true);
  // Job ratings come from the job cards: +3 is the largest value a card shows.
  for (const job of game.JOBS) assert.ok(Object.values(job.affinities).every(value => [1, 2, 3].includes(value)));
  assert.ok(game.JOBS.filter(job => job.affinities.strength === 3).length >= 8);
  assert.ok(game.JOBS.filter(job => job.affinities.creativity === 3 && !job.requiresCollege).length >= 8);
  // Every event and choice a challenge names is live in the catalog.
  const event = id => game.EVENTS.find(entry => entry.id === id);
  for (const id of ['big_marathon', 'big_novel_published', 'big_song_spreads']) assert.ok(event(id) && !event(id).choices?.length, `${id} is an automatic event`);
  assert.ok(event('adult_class').choices.some(choice => choice.id === 'creative'));
  assert.ok(game.JOBS.some(job => job.id === 'athlete'));
});

test('a held heirloom is never earned again, and a context exposes only saved state', () => {
  const state = plain(70);
  const earned = earnedNow(state);
  assert.deepEqual(earned, ['birthday_cake_stand', 'retirement_watch'], 'catalog order');
  state.heirlooms = [{ id: 'retirement_watch', name: 'Ada Reed', age: 65, generation: 1 }];
  assert.deepEqual(earnedNow(state), ['birthday_cake_stand']);
  const before = JSON.stringify(state);
  const context = challengeContext(state, game.effectiveStats(state), { events: ['household_parent_road_trip:parent-1'], choice: { eventId: 'adult_class', choiceId: 'creative' } });
  assert.deepEqual(Object.keys(context), ['state', 'stats', 'summary', 'events', 'choice', 'partner', 'job', 'happened', 'chose']);
  assert.equal(context.happened('household_parent_road_trip'), true, 'family events carry their subject after a colon');
  assert.equal(context.happened('household_parent'), false);
  assert.equal(context.chose('adult_class', 'creative'), true);
  assert.equal(context.partner, null);
  assert.equal(JSON.stringify(state), before, 'evaluating challenges changes nothing');
  // A challenge that cannot be evaluated counts as not earned.
  assert.deepEqual(newlyEarnedHeirlooms({ age: 70, children: null, parents: null, lineage: null }, {}, {}), ['birthday_cake_stand', 'retirement_watch']);
});

test('actions award heirlooms once, with who earned them, and draw no randomness', () => {
  const state = game.createGame({ seed: 55201, surname: 'Reed', firstName: 'Ada' });
  while (state.age < 5) assert.equal(game.advanceYear(state, calm).ok, true);
  assert.equal(state.pendingEvents.length, 0);
  delete state.heirlooms; delete state.yearSummary.heirlooms;
  const [sport] = state.school.offers.sports;
  const before = { rng: state.rng, nextId: state.nextId, history: state.history.length, stats: { ...state.stats } };
  assert.equal(game.enrollSchoolActivity(state, 'sports', sport).ok, true);
  assert.deepEqual(state.heirlooms, [{ id: 'first_team_sneakers', name: state.name, age: 5, generation: 1 }]);
  assert.deepEqual({ rng: state.rng, nextId: state.nextId, history: state.history.length, stats: { ...state.stats } }, before, 'an award takes no draw, no id and no journal entry, and leaves the saved ratings alone');
  assert.equal(game.effectiveStats(state).strength, Math.round((state.stats.strength + .1) * 100) / 100);
  assert.equal(game.validateSave(state), true);
  // Repeating the action, or any other, awards nothing more.
  assert.equal(game.enrollSchoolActivity(state, 'sports', sport).ok, true);
  assert.equal(game.setFocus(state, 'sports', 1).ok, true);
  assert.equal(state.heirlooms.length, 1);
  // A failed action awards nothing.
  const other = game.createGame({ seed: 55201, surname: 'Reed', firstName: 'Ada' });
  while (other.age < 5) game.advanceYear(other, calm);
  delete other.heirlooms;
  assert.equal(game.enrollSchoolActivity(other, 'sports', 'not_a_sport').ok, false);
  assert.equal(Object.hasOwn(other, 'heirlooms'), false);
});

test('a year’s heirlooms are awarded at its end, listed in its review and counted in its ratings', () => {
  const state = played(49);
  const had = held(state);
  assert.equal(had.includes('birthday_cake_stand'), false);
  const before = game.effectiveStats(state);
  assert.equal(game.advanceYear(state, calm).ok, true);
  assert.equal(state.age, 50);
  const earned = state.yearSummary.heirlooms;
  assert.ok(earned.includes('birthday_cake_stand'));
  assert.deepEqual(held(state), [...had, ...earned]);
  for (const id of earned) assert.deepEqual(state.heirlooms.find(record => record.id === id), { id, name: state.name, age: 50, generation: 1 });
  const after = game.effectiveStats(state);
  for (const key of RATINGS) {
    assert.equal(state.yearSummary.stats[key].before, before[key]);
    assert.equal(state.yearSummary.stats[key].after, after[key], 'the review ends where the next year starts');
    assert.equal(state.yearSummary.stats[key].change, Math.round((after[key] - before[key]) * 100) / 100 || 0);
  }
  assertBonuses(state);
  assert.equal(game.validateSave(state), true);
  // A year that earns nothing new has no list in its review.
  let quiet = 0;
  for (let year = 0; year < 3; year++) {
    const count = state.heirlooms.length;
    assert.equal(game.advanceYear(state, calm).ok, true);
    assert.equal(Object.hasOwn(state.yearSummary, 'heirlooms'), state.heirlooms.length !== count);
    if (state.heirlooms.length === count) quiet++;
  }
  assert.ok(quiet >= 1);
});

test('a save from before heirlooms loads unchanged and is caught up by the next action', () => {
  const state = older(50);
  state.stats.health = 8.92; // shown as 8.9
  assert.equal(game.effectiveStats(state).health, 8.92);
  assert.equal(game.validateSave(state), true);
  const loaded = game.migrateSave(structuredClone(state));
  assert.deepEqual(loaded, state, 'loading awards nothing');
  for (const read of [game.effectiveStats, game.annualForecast, game.eventOdds, game.mortalityOdds, game.successionInfo, game.offeredJobs, game.statPercentiles]) read(loaded);
  assert.deepEqual(loaded, state, 'reading awards nothing');
  assert.equal(game.setFocus(state, 'self', state.focus.self).ok, true);
  assert.equal(Object.hasOwn(state, 'heirlooms'), false, 'changing focus is not an accomplishment');
  // Adopting is an action, so everything this life has already done is counted.
  assert.equal(game.haveChild(state).ok, true);
  assert.equal(state.stats.health, 8.92);
  const ids = held(state);
  assert.ok(ids.includes('birthday_cake_stand'));
  // The cake stand's +0.1 lifts Health to 9.0, which completes a second
  // challenge in the same check.
  assert.ok(ids.includes('sunday_bicycle') && ids.indexOf('sunday_bicycle') > ids.indexOf('birthday_cake_stand'));
  // (This calm life's parent turned 90 as well, which is a third Health heirloom.)
  const health = state.heirlooms.filter(record => heirloomById(record.id).stat === 'health').length;
  assert.ok(health >= 2);
  assert.equal(game.effectiveStats(state).health, Math.round((8.92 + .1 * health) * 100) / 100);
  assert.ok(state.heirlooms.every(record => record.name === state.name && record.age === 50 && record.generation === 1));
  assertBonuses(state);
  assert.equal(game.validateSave(state), true);
  // A second action finds nothing left to award.
  const collection = structuredClone(state.heirlooms);
  assert.equal(game.setFocus(state, 'self', state.focus.self).ok, true);
  assert.deepEqual(state.heirlooms, collection);
});

test('an event choice can earn an heirloom, and only the choice that completes the challenge does', () => {
  for (const [choiceId, expected] of [['creative', ['lopsided_vase']], ['technical', []]]) {
    const state = played(30);
    const had = held(state);
    state.lastYearEvents = ['adult_class'];
    state.pendingEvents = [{ eventId: 'adult_class', age: 30 }];
    assert.equal(game.validateSave(state), true);
    const marks = [state.rng, state.nextId];
    const result = game.resolveEventChoice(state, choiceId, 'adult_class');
    assert.equal(result.ok, true);
    assert.deepEqual(held(state).filter(id => !had.includes(id)), expected);
    if (expected.length) assert.deepEqual(state.heirlooms.at(-1), { id: 'lopsided_vase', name: state.name, age: 30, generation: 1 });
    assert.equal(game.validateSave(state), true);
    assert.equal(state.rng, marks[0]);
  }
});

test('an automatic event earns its heirloom in the year it happens', () => {
  const state = played(30);
  state.stats.creativity = 9.5;
  assert.equal(held(state).includes('first_edition'), false);
  rollOnly(state, 'big_novel_published');
  assert.deepEqual(state.lastYearEvents, ['big_novel_published']);
  assert.ok(state.yearSummary.heirlooms.includes('first_edition'));
  assert.deepEqual(state.heirlooms.find(record => record.id === 'first_edition'), { id: 'first_edition', name: state.name, age: 31, generation: 1 });
  assert.equal(game.validateSave(state), true);
  // The event belongs to that year only: it is not earned again or later.
  const quiet = played(30);
  quiet.stats.creativity = 9.5;
  assert.equal(game.advanceYear(quiet, calm).ok, true);
  assert.equal(held(quiet).includes('first_edition'), false);
});

test('the dead earn nothing', () => {
  const state = older(49);
  assert.equal(game.advanceYear(state, { ...calm, mortalityRandom: () => 0 }).ok, true);
  assert.equal(state.alive, false, 'fixture: the year ends in death');
  assert.equal(state.age, 50);
  assert.equal(Object.hasOwn(state, 'heirlooms'), false, 'reaching 50 in the year of death earns nothing');
  assert.equal(Object.hasOwn(state.yearSummary, 'heirlooms'), false);
  assert.equal(game.validateSave(state), true);
  // The heir, though, is alive: taking over is an action and is checked.
  const info = game.successionInfo(state);
  assert.equal(info.eligible, true);
  assert.equal(game.succeed(state, info.candidates[0].id).ok, true);
  assert.equal(held(state).includes('birthday_cake_stand'), state.age >= 50);
  assert.equal(held(state).includes('front_door_key'), false, 'the key is for retiring while living');
});

test('heirlooms pass to every heir and to a new family, and the heir can earn more', () => {
  const state = played(66);
  assert.equal(game.haveChild(state).ok, true);
  const collection = structuredClone(state.heirlooms);
  assert.ok(collection.length >= 2 && held(state).includes('retirement_watch'));
  assert.equal(held(state).includes('front_door_key'), false);
  const info = game.successionInfo(state);
  assert.equal(info.eligible, true);
  assert.equal(info.route, 'children');
  const former = state.name;
  assert.equal(game.succeed(state, info.candidates[0].id).ok, true);
  assert.equal(state.generation, 2);
  assert.notEqual(state.name, former);
  assert.deepEqual(state.heirlooms.slice(0, collection.length), collection, 'the heir holds what the family earned, with who earned it');
  assert.deepEqual(state.heirlooms.slice(collection.length), [{ id: 'front_door_key', name: state.name, age: state.age, generation: 2 }],
    'retiring while living to continue as your own child is itself a challenge');
  assertBonuses(state);
  assert.ok(game.effectiveStats(state).health > state.stats.health, 'the heir’s Health carries the family’s health heirlooms');
  assert.equal(game.validateSave(state), true);

  // A new family starts with the same collection, as its own copy.
  const next = game.createGame({ seed: 55202, surname: 'Vale', firstName: 'Cy', heirlooms: state.heirlooms });
  assert.deepEqual(next.heirlooms, state.heirlooms);
  assert.notEqual(next.heirlooms, state.heirlooms);
  assert.notEqual(next.heirlooms[0], state.heirlooms[0]);
  assertBonuses(next);
  assert.equal(game.validateSave(next), true);
  // Anything that is not a valid collection is ignored, never repaired.
  for (const bad of [[], [{ id: 'not_an_heirloom', name: 'A', age: 1, generation: 1 }], 'x', [{ ...state.heirlooms[0] }, { ...state.heirlooms[0] }], [{ ...state.heirlooms[0], extra: 1 }]]) {
    assert.equal(Object.hasOwn(game.createGame({ seed: 55202, heirlooms: bad }), 'heirlooms'), false);
  }
  // The same seed plays out the same with or without a collection, apart from the bonus.
  const without = game.createGame({ seed: 55202, surname: 'Vale', firstName: 'Cy' });
  const { heirlooms, ...rest } = next;
  assert.deepEqual(rest, without);
});

test('no challenge can fail to evaluate on a real life, at any age or after any succession', () => {
  const eventById = new Map(game.EVENTS.map(event => [event.id, event]));
  let checked = 0;
  for (let seed = 55500; seed < 55506; seed++) {
    const state = game.createGame({ seed });
    let draw = seed;
    const pick = list => list[(draw = (Math.imul(draw, 1664525) + 1013904223) >>> 0) % list.length];
    const check = moment => {
      const context = challengeContext(state, game.effectiveStats(state), moment);
      for (const item of HEIRLOOMS) { assert.equal(typeof Boolean(item.earned(context)), 'boolean', item.id); checked++; }
    };
    for (let years = 0, lives = 1; years < 260 && lives <= 3; years++) {
      while (state.pendingEvents.length) {
        const pending = state.pendingEvents[0];
        const choice = pick(game.pendingEventChoices(eventById.get(pending.eventId), pending));
        assert.equal(game.resolveEventChoice(state, choice.id, pending.eventId, pending.subjectId).ok, true);
        check({ choice: { eventId: pending.eventId, choiceId: choice.id } });
      }
      if (!state.alive || state.needsSuccession) {
        check();
        const info = game.successionInfo(state);
        if (!info.eligible || !game.succeed(state, info.candidates[0].id).ok) break;
        lives++; check();
        continue;
      }
      if (game.needsEducationChoice(state)) {
        const offer = game.offeredColleges(state).find(entry => entry.affordable);
        assert.equal(game.chooseEducation(state, offer && seed % 2 ? 'college' : 'work', offer?.collegeId).ok, true);
      }
      if (state.age >= 18 && !state.jobId && state.education.status !== 'college') { const job = game.offeredJobs(state).find(entry => game.canTakeJob(state, entry).ok); if (job) game.takeJob(state, job.id); }
      if (state.age >= 5 && state.age < 18 && state.school) for (const kind of ['sports', 'extracurricular']) if (!state.school[kind] && state.school.offers[kind].length) game.enrollSchoolActivity(state, kind, state.school.offers[kind][0]);
      if (state.age >= 18 && state.encounterYear === state.age && state.encounters.length && !(state.partner && state.partner.alive !== false)) game.respondToEncounter(state, state.encounters[0].id, 'relationship');
      if (state.partner && state.partner.alive !== false && !state.partner.married) game.proposeMarriage(state);
      if (state.age === 30 || state.age === 31) game.haveChild(state);
      if (!game.advanceYear(state).ok) { state.focus = game.fitFocusAllocation(state, state.focus); assert.equal(game.advanceYear(state).ok, true); }
      check({ summary: state.yearSummary, events: state.lastYearEvents });
      assert.equal(game.validateSave(state), true, `seed ${seed}, age ${state.age}`);
    }
  }
  assert.ok(checked > 20000);
});
