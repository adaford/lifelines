import { annualForecast, effectiveStats, needsEducationChoice, focusLimits, caregivers, JOBS } from './engine.js?v=focus-grades-prospects';
import { infantChoiceEffects, caregiverCryEffects, caregiverFamilyEffects, unemploymentFocusCoefficient, unemploymentStabilityChange, toddlerActivityEffects, toddlerActivityNeutral, toddlerActivitySteps, schoolFocusEffects, schoolFocusSteps, focusChoiceEffects, focusEffectStrength, standardFocusCoefficients, TODDLER_FOCUS, TODDLER_ACTIVITY_EFFECTS, PARENT_FAMILY_HEALTH_GAIN, PARENT_FAMILY_RELATIONSHIP_GAIN } from './development.js?v=focus-grades-prospects';
import { DEFAULT_FOCUS, focusEffect, focusNeutralFor, isSchoolActivityFocus } from './focus-rules.js?v=focus-grades-prospects';
import { changedRating } from './rating-changes.js?v=focus-grades-prospects';
import { fameFocusKey } from './fame.js?v=focus-grades-prospects';

const nonzero = value => Math.abs(value) > .000001;
const keyOf = entry => `${entry.parentId || 'you'}:${entry.stat}`;
const bounded = (before, change) => Math.max(0, Math.min(10, before + change)) - before;

// Activity help compares direct per-point effects for the same stat across
// activities. The activity rows separately account for selected points.
export function toddlerActivityImpacts(activity) {
  const impacts = Object.entries(TODDLER_ACTIVITY_EFFECTS[activity] || {}).filter(([,change]) => nonzero(change)).map(([stat,change]) => {
    const level = focusEffectStrength(TODDLER_ACTIVITY_EFFECTS, activity, stat);
    return { stat, change, level };
  });
  // Family time is the only toddler activity that supports the parents.
  if (activity === 'family') impacts.push({ stat: 'health', change: PARENT_FAMILY_HEALTH_GAIN, level: 1, target: 'parents' }, { stat: 'relationship', change: PARENT_FAMILY_RELATIONSHIP_GAIN, level: 1, target: 'parents' });
  return impacts;
}

function personalChoiceEntries(state, effects, clip) {
  // Clip underlying ratings at their limits; temporary modifiers can carry the
  // displayed total beyond them. Expiration is not part of an activity effect.
  const next = { ...state, effects: state.effects.filter(effect => effect.years > 1) };
  const before = clip ? effectiveStats(next) : null;
  const after = clip ? effectiveStats({ ...next, stats: { ...state.stats,
    ...Object.fromEntries(Object.entries(effects).map(([stat, change]) => [stat, changedRating(state.stats[stat], change)])),
  } }) : null;
  return Object.entries(effects).map(([stat, change]) => ({ stat, change: clip ? after[stat] - before[stat] : change, group: 'you' }));
}

function toddlerChoiceEntries(state, activity, points, clip) {
  const candidate = { ...state, focus: { ...state.focus, [activity]: points } };
  const contributions = toddlerActivityEffects(candidate)[activity];
  const effects = Object.fromEntries(Object.entries(contributions).map(([stat, change]) => {
    const balanced = { ...candidate, focus: { ...candidate.focus, [activity]: toddlerActivityNeutral(activity, stat) } };
    return [stat, change - toddlerActivityEffects(balanced)[activity][stat]];
  }));
  const entries = personalChoiceEntries(state, effects, clip);
  if (activity === 'family') entries.push(...caregiverEntries(state, points, clip));
  return entries;
}

// Family focus reaches each caregiver's Health, Mental stability and relationship.
function caregiverEntries(state, points, clip) {
  return caregivers(state).flatMap(parent => {
    const effects = caregiverFamilyEffects(parent, points);
    return [
      ...['health', 'stability'].map(stat => ({ stat, parentId: parent.id, group: 'others', change: clip ? changedRating(parent.stats[stat], effects[stat]) - parent.stats[stat] : effects[stat] })),
      { stat: 'relationship', parentId: parent.id, group: 'relationships', change: clip ? bounded(parent.relationship, effects.relationship) : effects.relationship },
    ];
  });
}

// Each row shows its own contribution relative to the balanced activity points.
// Comparing all 0–4 choices keeps the signs stable while reallocating a budget;
// unrelated household changes and unused-point rest do not belong to any row.
export function toddlerChoiceImpacts(state, activity) {
  if (state.age < 2 || state.age >= 5 || !Object.hasOwn(TODDLER_FOCUS, activity) || state.ended || state.alive === false || state.needsSuccession || state.pendingEvents.length || needsEducationChoice(state)) return [];
  const points = Math.max(0, Math.min(focusLimits(state)[activity], state.focus[activity] ?? DEFAULT_FOCUS));
  const entries = toddlerChoiceEntries(state, activity, points, true);
  return proportionalChoiceEntries(entries, points, entry => toddlerActivitySteps(activity, entry.stat, points));
}

// Each sign represents an equal raw contribution for this activity/person/stat.
// Aptitude and current-rating response affect the outcome, never this scale.
function proportionalChoiceEntries(entries, points, stepsFor = () => focusEffect(points)) {
  return entries.filter(entry => nonzero(entry.change)).map(entry => ({
    ...entry, level: Math.abs(stepsFor(entry)),
  }));
}

function schoolChoiceEntries(state, area, points, clip) {
  const candidate = { ...state, focus: { ...state.focus, [area]: points } };
  const entries = personalChoiceEntries(state, schoolFocusEffects(candidate, area, JOBS.find(job => job.id === state.jobId)), clip);
  if (area === 'family') entries.push(...caregiverEntries(state, points, clip));
  return entries;
}

// School, college, and an adult fame source isolate each choice. Activity
// points use their own scale; core choices retain their full 0–4 reference.
export function schoolChoiceImpacts(state, area) {
  if (state.age < 5 || state.age >= 18 && state.education.status !== 'college' && fameFocusKey(state) !== area
      || !Object.hasOwn(standardFocusCoefficients(state), area) || state.ended
      || state.alive === false || state.needsSuccession || state.pendingEvents.length || needsEducationChoice(state)) return [];
  const points = Math.max(0, Math.min(focusLimits(state)[area], state.focus[area] ?? focusNeutralFor(state, area)));
  const entries = schoolChoiceEntries(state, area, points, true);
  return proportionalChoiceEntries(entries, points, entry => state.age < 18 || isSchoolActivityFocus(state, area) ? schoolFocusSteps(area, entry.stat, points) : focusEffect(points));
}

function forecastEntries(state, forecast) {
  // Lifestyle remains a household/financial outcome, never an activity preview.
  const entries = Object.entries(forecast.stats)
    .map(([stat, value]) => ({ stat, change: value.change, group: 'you' }));
  for (const parent of caregivers(state)) {
    const changes = forecast.parents.find(person => person.id === parent.id);
    for (const stat of ['health', 'stability', 'relationship']) {
      if (changes?.[stat]) entries.push({ stat, parentId: parent.id, change: changes[stat].change,
        group: stat === 'relationship' ? 'relationships' : 'others' });
    }
  }
  return entries;
}

function cryEntries(state, level, clip) {
  const candidate = { ...state, cryLevel: level };
  const entries = forecastEntries(candidate, annualForecast(candidate))
    .filter(entry => entry.parentId);
  // Personal crying effects omit unrelated innate development and wellbeing
  // reversion, so an unchanged skill is never presented as an effect of crying.
  const effects = infantChoiceEffects(candidate);
  // Evaluate with next year's retained modifiers, clipping only the underlying
  // rating and excluding the independent effect of a modifier expiring.
  const next = { ...state, effects: state.effects.filter(effect => effect.years > 1) };
  const before = clip ? effectiveStats(next) : null;
  const after = clip ? effectiveStats({ ...next, stats: { ...state.stats,
    ...Object.fromEntries(Object.entries(effects).map(([stat, change]) => [stat, changedRating(state.stats[stat], change)])),
  } }) : null;
  for (const [stat, change] of Object.entries(effects)) {
    entries.push({ stat, change: clip ? after[stat] - before[stat] : change, group: 'you' });
  }
  for (const entry of entries) {
    if (!entry.parentId) continue;
    const parent = caregivers(state).find(person => person.id === entry.parentId);
    const effects = caregiverCryEffects(parent, level);
    if (entry.stat === 'stability' || entry.stat === 'health') {
      const effect = effects[entry.stat];
      entry.change = clip ? changedRating(parent.stats[entry.stat], effect) - parent.stats[entry.stat] : effect;
    } else if (entry.stat === 'relationship') {
      const effect = effects.relationship;
      entry.change = clip ? bounded(parent.relationship, effect) : effect;
    }
  }
  return entries;
}

function adultFocusEntries(state, clip) {
  const career = JOBS.find(job => job.id === state.jobId);
  const effects = focusChoiceEffects(state, career);
  const unemployedStrain = unemploymentStabilityChange(state, career);
  const entries = personalChoiceEntries(state, effects, clip);
  const stability = entries.find(entry => entry.stat === 'stability');
  if (unemployedStrain) stability.change = clip
    ? changedRating(changedRating(state.stats.stability, effects.stability), unemployedStrain) - state.stats.stability
    : stability.change + unemployedStrain;
  entries.push(...caregiverEntries(state, state.focus.family, clip));
  return entries;
}

function adultFocusLevel(state, entry) {
  if (entry.parentId) return Math.abs(focusEffect(state.focus.family));
  const career = JOBS.find(job => job.id === state.jobId);
  const coefficients = standardFocusCoefficients(state, career);
  coefficients.work.stability += unemploymentFocusCoefficient(state, career);
  const units = Object.entries(coefficients).reduce((sum, [area, effects]) => sum + Math.sign(effects[entry.stat] || 0) * focusEffectStrength(coefficients, area, entry.stat) * (state.age < 18 || isSchoolActivityFocus(state, area) ? schoolFocusSteps(area, entry.stat, state.focus[area]) : focusEffect(state.focus[area])), 0);
  return Math.min(6, Math.max(1, Math.abs(units)));
}

// Qualitative signs compare options for the same person and stat, never a fixed
// point cutoff shared by unrelated stats. Clipping hides impossible changes but
// does not turn a stronger crying choice into a weaker-looking one near a limit.
export function choiceImpacts(state) {
  if (state.ended || state.alive === false || state.needsSuccession || state.pendingEvents.length || needsEducationChoice(state)) return [];
  const infant = state.age < 2;
  if (!infant) {
    const limits = focusLimits(state);
    state = { ...state, focus: Object.fromEntries(Object.entries(limits).map(([area, cap]) => [area, Math.max(0, Math.min(cap, state.focus[area] ?? DEFAULT_FOCUS))])) };
  }
  const entries = infant ? cryEntries(state, state.cryLevel, true) : adultFocusEntries(state, true);
  const comparisons = infant
    ? [1, 2, 3, 4, 5].map(level => cryEntries(state, level, false))
    : [];
  const raw = infant ? cryEntries(state, state.cryLevel, false) : adultFocusEntries(state, false);
  return entries.filter(entry => nonzero(entry.change)).map(entry => {
    const key = keyOf(entry);
    const change = raw.find(candidate => keyOf(candidate) === key).change;
    const possible = comparisons.map(options => options.find(option => keyOf(option) === key)?.change || 0);
    const magnitudes = possible.filter(candidate => nonzero(candidate) && Math.sign(candidate) === Math.sign(change)).map(Math.abs);
    let level;
    if (infant) {
      const ordered = [...new Set(magnitudes.map(value => Math.round(value * 1e8)))].sort((a, b) => a - b);
      level = Math.min(3, ordered.indexOf(Math.round(Math.abs(change) * 1e8)) + 1);
    } else {
      level = adultFocusLevel(state, entry);
    }
    return { ...entry, level };
  });
}

// Crying is one rule, so its preview reads as one line for you and one for
// your parents: the ratings that can still move, their direction and their
// relative strength. Parents with matching changes share a line, and a rating
// held at its limit drops out of its line.
const CRY_STAT_ORDER = ['health', 'stability', 'attractiveness', 'intelligence', 'strength', 'social', 'creativity', 'relationship'];
export function cryImpactLines(state) {
  if (state.age >= 2) return [];
  const entries = choiceImpacts(state);
  const group = list => {
    const lines = [];
    for (const entry of [...list].sort((a, b) => CRY_STAT_ORDER.indexOf(a.stat) - CRY_STAT_ORDER.indexOf(b.stat))) {
      const change = Math.sign(entry.change);
      let line = lines.find(item => item.change === change && item.level === entry.level);
      if (!line) lines.push(line = { change, level: entry.level, stats: [] });
      line.stats.push(entry.stat);
    }
    return lines;
  };
  const result = group(entries.filter(entry => !entry.parentId)).map(line => ({ target: 'you', ...line }));
  for (const parentId of new Set(entries.filter(entry => entry.parentId).map(entry => entry.parentId))) {
    for (const line of group(entries.filter(entry => entry.parentId === parentId))) {
      const same = result.find(item => item.target === 'parents' && item.change === line.change
        && item.level === line.level && item.stats.join() === line.stats.join());
      if (same) same.parentIds.push(parentId);
      else result.push({ target: 'parents', ...line, parentIds: [parentId] });
    }
  }
  return result;
}
