// node scripts/audit-heirlooms.mjs [--lives 200] [--first-seed 1] [--generations 1] [--styles drifter,striver,...] [--workers 6] [--output test-artifacts/heirlooms-audit.json]
//
// Plays seeded families with the real engine under several scripted play styles
// and reports how often each heirloom (record 055) is earned, and at what age.
// It is a balancing aid, not a test: a challenge no style reaches here may still
// be reachable by play these scripts do not attempt, and is listed so that it
// can be checked by hand. Lives are independent and seeded, so the result does
// not depend on --workers. Nothing is written unless --output is given.
import os from 'node:os';
import { writeFile } from 'node:fs/promises';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import * as game from '../engine.js';
import { focusBudget } from '../focus-rules.js';

const argv = isMainThread ? process.argv.slice(2) : workerData.argv;
const option = (name, fallback) => argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback;
const LIVES = Number(option('--lives', 200));
const FIRST_SEED = Number(option('--first-seed', 1));
const GENERATIONS = Number(option('--generations', 1));
const WORKERS = Math.max(1, Number(option('--workers', Math.min(6, os.availableParallelism() - 1))));
const EVENT_BY_ID = new Map(game.EVENTS.map(event => [event.id, event]));
const livingPartner = state => state.partner && state.partner.alive !== false ? state.partner : null;
const fameFocus = state => state.fame ? (state.fame.kind === 'personal' ? 'self' : state.fame.kind) : null;

// A focus plan is a priority list of [focus, points]. Each entry takes what is
// still free in the year's budget, after the year's minimums, and never passes
// the year's limit. A famous activity is always fed first.
const famous = state => { const key = fameFocus(state); return key && key !== 'self' ? [[key, 3]] : []; };
const PLANS = {
  striver: state => [['work', 4], ...famous(state), ['sports', 1], ['extracurricular', 1], ['self', 2], ['social', 2], ['family', 2], ['self', 4], ['social', 4], ['family', 4]],
  social: state => [['work', 2], ...famous(state), ['sports', 1], ['extracurricular', 1], ['self', 1], ['social', 3], ['family', 3], ['social', 4], ['family', 4], ['self', 4]],
  selfcare: state => [['self', 4], ...famous(state), ['sports', 1], ['extracurricular', 1], ['work', 2], ['social', 2], ['family', 2], ['work', 4], ['social', 4]],
  athlete: state => [['self', 4], ['sports', 3], ['work', 2], ['extracurricular', 1], ...famous(state), ['social', 2], ['family', 2], ['social', 4]],
  artist: state => [['extracurricular', 3], ['work', 3], ['self', 3], ['sports', 1], ...famous(state), ['social', 2], ['family', 2], ['work', 4], ['self', 4]],
  parent: state => [['family', 4], ...famous(state), ['work', 2], ['self', 2], ['social', 2], ['sports', 1], ['extracurricular', 1], ['work', 4], ['social', 4]],
};
// `job`: 'first' takes the first offer it can; 'fit' the best-fitting one.
// `date`: 'first' or 'attractive' prospect, or a minimum Attractiveness to
// wait for; `adopt`: ages at which to adopt.
// `hunt`: among an event's choices, prefer one that earns an heirloom at once.
const STYLES = {
  drifter: { about: 'only ever presses Next year: default focus, first choice in every event, first job it can take, never dates', cry: null, enroll: false, plan: null, college: false, job: 'first', date: null, adopt: [], hunt: false },
  striver: { about: 'study and career first: School, College and Career focus at the limit, best college it can afford, best-fitting job, marries, adopts at 30 and 32', cry: 3, enroll: true, plan: 'striver', college: true, job: 'fit', date: 'first', adopt: [30, 32], hunt: true },
  social: { about: 'people first: Friends and Family focus high, pursues the most attractive prospect, marries, adopts at 30 and 32', cry: 3, enroll: true, plan: 'social', college: true, job: 'fit', date: 'attractive', adopt: [30, 32], hunt: true },
  selfcare: { about: 'Yourself focus at the limit, everything else neutral, marries, adopts at 30 and 32', cry: 3, enroll: true, plan: 'selfcare', college: true, job: 'fit', date: 'first', adopt: [30, 32], hunt: true },
  athlete: { about: 'Yourself and the sport at their limits, plays the same sport in college, turns professional when it can', cry: 3, enroll: true, plan: 'athlete', college: true, job: 'athlete', date: 'first', adopt: [30, 32], collegeSport: true, hunt: true },
  artist: { about: 'the extracurricular at its limit with study and Yourself behind it, best-fitting job, marries', cry: 3, enroll: true, plan: 'artist', college: true, job: 'fit', date: 'attractive', adopt: [30], hunt: true },
  charmer: { about: 'Yourself focus at the limit, stays single until someone with Attractiveness 7.0 or more says yes, then marries', cry: 3, enroll: true, plan: 'selfcare', college: true, job: 'fit', date: 7, adopt: [], hunt: true },
  dreamer: { about: 'Yourself focus at the limit, stays single until someone with Attractiveness 8.0 or more says yes, then marries', cry: 3, enroll: true, plan: 'selfcare', college: true, job: 'fit', date: 8, adopt: [], hunt: true },
  parent: { about: 'Family focus at the limit, marries early, adopts a child every year from 25 until the family holds six', cry: 3, enroll: true, plan: 'parent', college: false, job: 'fit', date: 'first', adopt: 'yearly', hunt: true },
};
const WANTED = String(option('--styles', Object.keys(STYLES).join(','))).split(',').filter(Boolean);

function applyPlan(state, style) {
  if (!style.plan || state.age < 5) return; // babies cry and toddlers keep the game's own allocation
  const limits = game.focusLimits(state), minimums = game.focusMinimums(state), keys = Object.keys(limits);
  const target = Object.fromEntries(keys.map(key => [key, Math.min(limits[key], minimums[key] || 0)]));
  let left = focusBudget(state) - Object.values(target).reduce((sum, points) => sum + points, 0);
  for (const [key, want] of PLANS[style.plan](state)) {
    if (!(key in target) || left <= 0) continue;
    const add = Math.max(0, Math.min(Math.min(want, limits[key]) - target[key], left));
    target[key] += add; left -= add;
  }
  // Lower first, then raise, so the running total never passes the budget.
  for (const pass of ['down', 'up']) for (const key of keys) {
    const current = state.focus[key] ?? 0;
    if (pass === 'down' ? target[key] < current : target[key] > current) game.setFocus(state, key, target[key]);
  }
}

function resolvePending(state, style) {
  for (let guard = 0; state.pendingEvents.length && guard < 60; guard++) {
    const pending = state.pendingEvents[0];
    const choices = game.pendingEventChoices(EVENT_BY_ID.get(pending.eventId), pending);
    const held = state.heirlooms?.length || 0;
    const earns = choice => {
      const draft = structuredClone(state);
      return game.resolveEventChoice(draft, choice.id, pending.eventId, pending.subjectId).ok && (draft.heirlooms?.length || 0) > held;
    };
    const order = style.hunt ? [...choices.filter(earns), ...choices] : choices;
    if (!order.some(choice => game.resolveEventChoice(state, choice.id, pending.eventId, pending.subjectId).ok)) return false;
  }
  return !state.pendingEvents.length;
}

function chooseEducation(state, style) {
  if (style.college) {
    const offers = game.offeredColleges(state).filter(offer => offer.affordable).sort((a, b) => b.college.careerPotential - a.college.careerPotential);
    if (offers.some(offer => game.chooseEducation(state, 'college', offer.collegeId).ok)) return;
  }
  game.chooseEducation(state, 'work');
}

function seekJob(state, style) {
  if (state.age < 18 || !state.alive || state.education.status === 'college' || game.needsEducationChoice(state)) return;
  const turnPro = style.job === 'athlete' && state.jobId !== 'athlete' && game.canTakeJob(state, 'athlete').ok;
  if (state.jobId && !turnPro) return;
  const takeable = game.offeredJobs(state).filter(job => game.canTakeJob(state, job).ok);
  const pick = turnPro ? takeable.find(job => job.id === 'athlete')
    : style.job === 'first' ? takeable[0] : [...takeable].sort((a, b) => game.jobFit(state, b) - game.jobFit(state, a))[0];
  if (pick) game.takeJob(state, pick.id);
}

function yearlyActions(state, style) {
  if (state.age < 2 && style.cry && state.cryLevel !== style.cry) game.setCryLevel(state, style.cry);
  if (style.enroll && state.school && state.age >= 5 && state.age < 18) for (const kind of ['sports', 'extracurricular']) {
    if (!state.school[kind]) state.school.offers[kind].some(id => game.enrollSchoolActivity(state, kind, id).ok);
  }
  if (style.collegeSport && state.education.status === 'college' && !state.education.sport) game.joinCollegeSport(state, state.school?.sports?.id ?? 'soccer');
  if (state.age >= 18 && state.alive) {
    const pool = state.encounterYear === state.age ? state.encounters : [];
    if (style.date && !livingPartner(state) && pool.length) {
      // 'first' asks one person; 'attractive' asks the most attractive; a number
      // asks everyone at or above that Attractiveness, most attractive first.
      const ranked = [...pool].sort((a, b) => b.stats.attractiveness - a.stats.attractiveness);
      const asked = style.date === 'first' ? [pool[0]] : style.date === 'attractive' ? [ranked[0]]
        : ranked.filter(person => Number(person.stats.attractiveness.toFixed(1)) >= style.date);
      for (const person of asked) if (game.respondToEncounter(state, person.id, 'relationship').accepted) break;
    }
    const partner = livingPartner(state);
    if (partner && !partner.married && style.date) game.proposeMarriage(state);
    if (style.adopt === 'yearly' ? state.age >= 25 : style.adopt.includes(state.age)) game.haveChild(state);
  }
  applyPlan(state, style);
}

function advance(state, style) {
  for (let attempt = 0; attempt < 5; attempt++) {
    if (game.advanceYear(state).ok) return true;
    if (state.pendingEvents.length) { if (!resolvePending(state, style)) return false; continue; }
    if (game.needsEducationChoice(state)) { chooseEducation(state, style); continue; }
    state.focus = game.fitFocusAllocation(state, state.focus);
  }
  return false;
}

// One family: the first character, then (with --generations above 1) the first
// available heir each time a chapter closes. Heirlooms stay with the family.
function playFamily(seed, styleName) {
  const style = STYLES[styleName];
  const state = game.createGame({ seed });
  let characters = 1, years = 0, stuck = false;
  const ends = [];
  while (years < 120 * GENERATIONS) {
    if (!resolvePending(state, style)) { stuck = true; break; }
    if (!state.alive || state.needsSuccession || state.ended) {
      ends.push({ age: state.age, alive: state.alive });
      const heir = characters < GENERATIONS && !state.ended ? game.successionInfo(state).candidates[0] : null;
      if (!heir || !game.succeed(state, heir.id).ok) break;
      characters++;
      continue;
    }
    if (game.needsEducationChoice(state)) chooseEducation(state, style);
    seekJob(state, style);
    yearlyActions(state, style);
    if (!advance(state, style)) { stuck = true; break; }
    years++;
  }
  return { seed, stuck, characters, ends, earned: Object.fromEntries((state.heirlooms || []).map(record => [record.id, [record.age, record.generation]])) };
}

if (!isMainThread) {
  parentPort.postMessage(workerData.seeds.map(seed => playFamily(seed, workerData.style)));
  process.exit(0);
}

for (const name of WANTED) if (!STYLES[name]) throw new Error(`Unknown style ${name}. Choose from ${Object.keys(STYLES).join(', ')}.`);
const CHUNK = 20, jobs = [];
for (const style of WANTED) for (let seed = FIRST_SEED; seed < FIRST_SEED + LIVES; seed += CHUNK) {
  jobs.push({ style, argv, seeds: Array.from({ length: Math.min(CHUNK, FIRST_SEED + LIVES - seed) }, (_, index) => seed + index) });
}
const chunks = new Array(jobs.length);
let nextJob = 0;
await Promise.all(Array.from({ length: Math.min(WORKERS, jobs.length) }, async () => {
  while (nextJob < jobs.length) {
    const index = nextJob++;
    chunks[index] = await new Promise((resolve, reject) => {
      const worker = new Worker(new URL(import.meta.url), { workerData: jobs[index] });
      let settled = false;
      worker.once('message', families => { settled = true; resolve(families); });
      worker.once('error', reject);
      worker.once('exit', code => { if (!settled) reject(new Error(`A worker for ${jobs[index].style} stopped with code ${code}.`)); });
    });
  }
}));

const median = values => { const sorted = [...values].sort((a, b) => a - b); return sorted.length ? sorted[Math.floor(sorted.length / 2)] : null; };
const families = Object.fromEntries(WANTED.map(style => [style, jobs.flatMap((job, index) => job.style === style ? chunks[index] : [])]));
const rate = (id, style) => families[style].filter(family => family.earned[id]).length / LIVES;
const report = {
  assumptions: 'Scripted play styles on seeded lives; percentages describe these scripts, not real players. Heirlooms and their challenges are game fiction.',
  lives: LIVES, seeds: `${FIRST_SEED}..${FIRST_SEED + LIVES - 1}`, generations: GENERATIONS,
  styles: Object.fromEntries(WANTED.map(style => [style, STYLES[style].about])),
  stuck: Object.fromEntries(WANTED.map(style => [style, families[style].filter(family => family.stuck).length])),
  heldAtEnd: Object.fromEntries(WANTED.map(style => [style, { mean: Math.round(100 * families[style].reduce((sum, family) => sum + Object.keys(family.earned).length, 0) / LIVES) / 100, most: Math.max(...families[style].map(family => Object.keys(family.earned).length)) }])),
  heirlooms: game.HEIRLOOMS.map(item => ({
    id: item.id, stat: item.stat, tier: item.tier, name: item.name,
    earned: Object.fromEntries(WANTED.map(style => [style, Math.round(1000 * rate(item.id, style)) / 10])),
    best: Math.round(1000 * Math.max(...WANTED.map(style => rate(item.id, style)))) / 10,
    medianAge: median(WANTED.flatMap(style => families[style].map(family => family.earned[item.id]?.[0]).filter(Number.isFinite))),
  })),
};
report.neverEarned = report.heirlooms.filter(item => item.best === 0).map(item => item.id);

const pad = (text, width) => String(text).padEnd(width);
console.log(`${LIVES} families per style, seeds ${report.seeds}, ${GENERATIONS} generation${GENERATIONS === 1 ? '' : 's'} each. Percent of families that earned each heirloom:`);
console.log(`${pad('heirloom', 30)}${pad('tier', 10)}${WANTED.map(style => pad(style, 9)).join('')}median age`);
for (const stat of [...new Set(game.HEIRLOOMS.map(item => item.stat))]) {
  console.log(`\n${stat}`);
  for (const item of report.heirlooms.filter(entry => entry.stat === stat)) {
    console.log(`${pad(`  ${item.id}`, 30)}${pad(item.tier, 10)}${WANTED.map(style => pad(item.earned[style].toFixed(1), 9)).join('')}${item.medianAge ?? '-'}`);
  }
}
console.log(`\nHeirlooms held when the family's last chapter closed (mean / most): ${WANTED.map(style => `${style} ${report.heldAtEnd[style].mean} / ${report.heldAtEnd[style].most}`).join(', ')}`);
if (Object.values(report.stuck).some(Boolean)) console.log(`Families the script could not finish: ${JSON.stringify(report.stuck)}`);
console.log(report.neverEarned.length ? `Never earned in this run (check by hand): ${report.neverEarned.join(', ')}` : 'Every heirloom was earned by at least one family.');
if (option('--output')) await writeFile(option('--output'), `${JSON.stringify(report, null, 2)}\n`);
