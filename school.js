import { heightReference } from './growth.js?v=activity-results';
import { fameActivityMatches } from './fame.js?v=activity-results';
import { SCHOOL_BALANCE } from './balance.js?v=activity-results';
import { activityProspect } from './activity-prospects.js?v=activity-results';

// Fictional school activities and success rules, independent of save mutation
// and the gameplay RNG. The engine supplies effective ratings and any draw.
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;
const round = (value, places) => Math.round(value * 10 ** places) / 10 ** places;
// An activity trains the stats that grade it; height cannot be trained. A unit
// is shared between the trained stats (record 042).
export function activityTraining(weights) {
  const stats = Object.keys(weights).filter(key => key !== 'height');
  const share = stats.length ** SCHOOL_BALANCE.trainingSplit;
  return Object.fromEntries(stats.map(key => [key, round(SCHOOL_BALANCE.trainingUnits[key] / share, 6)]));
}
const activity = (id, name, weights, minLifestyle, heightPreference) => Object.freeze({
  id, name, weights: Object.freeze(weights), training: Object.freeze(activityTraining(weights)),
  ...(minLifestyle === undefined ? {} : { minLifestyle }),
  ...(heightPreference === undefined ? {} : { heightPreference }),
});
const sport = (id, name, weights = { strength: 1 }, extraTraining = {}, minLifestyle, heightPreference) =>
  activity(id, name, weights, minLifestyle, heightPreference);
const instrument = (id, name) => activity(id, name, { creativity: 1 });
// Retained only for pre-update save validation/migration.
export const SCHOOL_OFFER_COUNT = 3;
export const MAX_SCHOOL_OFFERS = 10;

export function schoolOfferRules(lifestyle) {
  const rating = clamp(finite(lifestyle), 0, 10);
  return { chance: .2 + .08 * rating, medianCount: Math.max(2, Math.round(rating)) };
}

// Each activity carries its 1-10 career prospect (record 047).
const withProspect = kind => entry => Object.freeze({ ...entry, careerProspect: activityProspect(kind, entry.id) });
export const SPORTS = Object.freeze([
  sport('basketball', 'Basketball', { strength: .7, height: .3 }),
  sport('soccer', 'Soccer'),
  sport('football', 'Football'),
  sport('tennis', 'Tennis'),
  sport('cheerleading', 'Cheerleading', { strength: .6, attractiveness: .4 }),
  sport('lacrosse', 'Lacrosse', { strength: 1 }, {}, 7),
  sport('fencing', 'Fencing', { strength: .6, intelligence: .4 }, { intelligence: .225 }),
  sport('gymnastics', 'Gymnastics', { strength: .7, creativity: .3 }, { creativity: .24 }),
  sport('swimming', 'Swimming', { strength: .7, height: .3 }),
  sport('track', 'Track and field'),
  sport('cross_country', 'Cross-country running', { strength: .6, health: .4 }),
  sport('volleyball', 'Volleyball', { strength: .7, height: .3 }),
  sport('wrestling', 'Wrestling', { strength: .7, height: .3 }, {}, undefined, 'shorter'),
  sport('martial_arts', 'Martial arts'),
  sport('badminton', 'Badminton'),
  sport('table_tennis', 'Table tennis'),
  sport('baseball', 'Baseball'),
  sport('softball', 'Softball'),
  sport('rowing', 'Rowing', { strength: .65, health: .35 }),
  sport('golf', 'Golf', { strength: .55, stability: .45 }),
  sport('cycling', 'Cycling', { strength: .6, health: .4 }),
  sport('triathlon', 'Triathlon', { strength: .55, health: .45 }),
  sport('archery', 'Archery', { strength: .55, stability: .45 }),
  sport('diving', 'Diving', { strength: .6, stability: .4 }),
  sport('orienteering', 'Orienteering', { strength: .5, intelligence: .3, health: .2 }),
  sport('sport_climbing', 'Sport climbing', { strength: .55, intelligence: .3, stability: .15 }),
  sport('figure_skating', 'Figure skating', { strength: .5, creativity: .35, stability: .15 }),
  sport('artistic_swimming', 'Artistic swimming', { strength: .5, creativity: .3, health: .2 }),
].map(withProspect('sports')));

export const EXTRACURRICULARS = Object.freeze([
  activity('chess', 'Chess club', { intelligence: 1 }),
  instrument('piano', 'Piano'),
  instrument('violin', 'Violin'),
  instrument('guitar', 'Guitar'),
  instrument('drums', 'Drums'),
  instrument('flute', 'Flute'),
  instrument('choir', 'Choir'),
  activity('modeling', 'Modeling', { attractiveness: 1 }),
  activity('debate', 'Debate club', { intelligence: .6, social: .4 }),
  activity('drama', 'Drama club', { creativity: .6, social: .4 }),
  activity('robotics', 'Robotics club', { intelligence: .7, creativity: .3 }),
  activity('coding', 'Coding club', { intelligence: 1 }),
  activity('math_club', 'Math club', { intelligence: 1 }),
  activity('science_club', 'Science club', { intelligence: 1 }),
  activity('art', 'Art club', { creativity: 1 }),
  activity('creative_writing', 'Creative writing', { creativity: 1 }),
  activity('photography', 'Photography club', { creativity: 1 }),
  activity('school_newspaper', 'School newspaper', { intelligence: .5, creativity: .5 }),
  activity('student_council', 'Student council', { social: .7, intelligence: .3 }),
  activity('volunteering', 'Volunteering', { social: 1 }),
  activity('language_club', 'Language club', { intelligence: .6, social: .4 }),
  activity('film_club', 'Film club', { creativity: .7, social: .3 }),
].map(withProspect('extracurricular')));

const catalog = kind => kind === 'sports' ? SPORTS : kind === 'extracurricular' ? EXTRACURRICULARS : [];
export const schoolActivity = (kind, id) => catalog(kind).find(entry => entry.id === id) || null;

// College seasons have their own report. Retain the high-school record as the
// evidence used for recruitment and scholarships rather than overwriting it.
export const currentSchoolEnrollment = (person, kind) => kind === 'sports'
  && ['college', 'graduate'].includes(person?.education?.status) && person.education.sport
  ? person.education.sport : person?.school?.[kind];
export const currentSchoolActivity = (person, kind) => schoolActivity(kind, currentSchoolEnrollment(person, kind)?.id);

// Record 047: grades are harder to earn. Intelligence 3.7 with 3 study points
// is a B-, and with 4 an A-.
const STUDY_GRADE_BASELINES = [50, 64, 76, 84, 94];
export function gradeScore(study, intelligence) {
  const points = clamp(finite(study), 0, 4);
  const lower = Math.floor(points), upper = Math.ceil(points);
  const baseline = STUDY_GRADE_BASELINES[lower]
    + (STUDY_GRADE_BASELINES[upper] - STUDY_GRADE_BASELINES[lower]) * (points - lower);
  // Effort sets the main grade; Intelligence moves it by at most ten points
  // in either direction. Even the lowest Intelligence benefits from studying.
  const intelligenceAdjustment = 2 * (clamp(finite(intelligence), 0, 10) - 5);
  return round(clamp(baseline + intelligenceAdjustment, 50, 100), 1);
}

const GRADE_BANDS = [[97, 'A+'], [93, 'A'], [90, 'A-'], [87, 'B+'], [83, 'B'], [80, 'B-'],
  [77, 'C+'], [73, 'C'], [70, 'C-'], [67, 'D+'], [63, 'D'], [60, 'D-'],
  [57, 'F+'], [53, 'F'], [50, 'F-']];
export function gradeLetter(score) {
  const bounded = clamp(finite(score, 50), 50, 100);
  return GRADE_BANDS.find(([minimum]) => bounded >= minimum)[1];
}

// Display the complete 0-10 activity range with the same 50-100 GPA bands.
// Keep earned success numeric in saves and leave unreported results unrated.
export function activityGradeLetter(success) {
  return Number.isFinite(success) ? gradeLetter(50 + 5 * clamp(success, 0, 10)) : 'N/A';
}

function heightRating(person) {
  const reference = heightReference(finite(person?.age), person?.growthSex);
  if (!Number.isFinite(person?.height) || person.height <= 0) return 5;
  // Saved height is inches; references are centimeters. Same-age comparisons
  // remain meaningful after early maturity and do not use an adult target.
  return clamp(5 + 2 * (person.height * 2.54 - reference.median) / reference.sd, 0, 10);
}

export function activityPerformance(person, selected) {
  if (!selected?.weights) return 0;
  let score = 0, total = 0;
  for (const [stat, rawWeight] of Object.entries(selected.weights)) {
    const weight = Math.max(0, finite(rawWeight));
    const rating = stat === 'height' ? heightRating(person) : clamp(finite(person?.stats?.[stat], 5), 0, 10);
    const value = stat === 'height' && selected.heightPreference === 'shorter' ? 10 - rating : rating;
    score += weight * value;
    total += weight;
  }
  return total ? clamp(score / total, 0, 10) : 0;
}

export function activitySuccessChange(person, selected, points, randomDraw = 0) {
  if (!selected) return 0;
  const maximum = ['sports', 'extracurricular'].some(kind => fameActivityMatches(person, kind, selected.id)) ? 3 : 2;
  const effort = clamp(finite(points, 1), 0, maximum) - 1;
  const { activityPerformanceStep, activityPointStep, activityIdleStep, activityNoiseStep } = SCHOOL_BALANCE;
  // Record 053: an idle activity (0 points) slips unless performance is extremely high.
  return round(activityPerformanceStep * (activityPerformance(person, selected) - 5)
    + (effort < 0 ? activityIdleStep : activityPointStep) * effort
    + clamp(finite(randomDraw), -3, 3) * activityNoiseStep, 2);
}

// Record 053: the earned success of a current, participating school activity,
// or null when there is none yet (unreported, paused or not enrolled).
export function activityResult(person, kind) {
  const enrollment = person?.school?.[kind];
  const selected = schoolActivity(kind, enrollment?.id);
  if (!selected || !activityEligible(person, selected) || !Number.isFinite(enrollment.success)) return null;
  return { activity: selected, success: enrollment.success, letter: activityGradeLetter(enrollment.success) };
}

export function activityEligible(person, selected) {
  const collegeSport = person?.age >= 18 && person.education?.status === 'college'
    && person.education.sport?.id === selected?.id && Boolean(schoolActivity('sports', selected?.id));
  return Boolean(selected && person?.age >= 5
    && (person.age < 18 || collegeSport || ['sports', 'extracurricular'].some(kind => fameActivityMatches(person, kind, selected.id)))
    // A funded college team provides its facilities and equipment.
    && (collegeSport || finite(person.lifestyle) >= (selected.minLifestyle ?? 0)));
}

// Previews use zero noise; completed reports supply their existing annual draw.
export function activitySuccessAfterYear(person, selected, previousSuccess, points, randomDraw = 0) {
  if (!activityEligible(person, selected)) return previousSuccess;
  const delta = activitySuccessChange(person, selected, points, randomDraw);
  return round(clamp((previousSuccess ?? 5) + delta, 0, 10), 2);
}

function hash(value) {
  let result = 2166136261;
  for (const character of String(value)) result = Math.imul(result ^ character.charCodeAt(0), 16777619) >>> 0;
  return result;
}

export function annualSchoolOffers(person, kind, previousIds = []) {
  if (!(person?.age >= 5 && person.age < 18)) return [];
  const { chance, medianCount } = schoolOfferRules(person.lifestyle);
  const excluded = new Set([...previousIds, person?.school?.[kind]?.id]);
  const candidates = catalog(kind).filter(entry => !excluded.has(entry.id));
  let seed = hash(`${person?.seed ?? 0}:${person?.id ?? ''}:${person?.generation ?? 1}:${person?.age ?? 0}:${kind}`);
  // Separate, reproducible rolls per category. Mix the seed before the first
  // draw so similar identities/years do not produce clustered invitations.
  const draw = () => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let value = seed;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
  // The first school year always brings offers; the draw is still taken.
  if (draw() >= chance && person.age !== SCHOOL_BALANCE.guaranteedOfferAge) return [];
  // Lifestyle centers the distribution; each invitation gets its own size.
  // Symmetric offsets preserve the median, including at the 1/10 bounds.
  const sizeRoll = draw();
  const offset = sizeRoll < .1 ? -2 : sizeRoll < .3 ? -1 : sizeRoll < .7 ? 0 : sizeRoll < .9 ? 1 : 2;
  const count = clamp(medianCount + offset, 1, MAX_SCHOOL_OFFERS);
  // A local seeded shuffle keeps annual offers repeatable without touching
  // person.rng, Math.random, saved selections, or the previous offer list.
  for (let index = candidates.length - 1; index > 0; index--) {
    const other = Math.floor(draw() * (index + 1));
    [candidates[index], candidates[other]] = [candidates[other], candidates[index]];
  }
  return candidates.slice(0, count).map(entry => entry.id);
}

// School stages and their running GPAs. A stage record is { gpa, years }.
export const SCHOOL_STAGES = SCHOOL_BALANCE.stages;
export const schoolStage = age => SCHOOL_STAGES.find(stage => age >= stage.from && age <= stage.to) || null;
// Pure read: a stage's GPA, or for saves made before stage records, the latest
// report when it belongs to that stage. Null when the stage has no report yet.
export function stageGpa(school, stageId) {
  if (!school) return null;
  if (school.stages?.[stageId]) return school.stages[stageId].gpa;
  return school.reportedAge !== null && !school.stages && schoolStage(school.reportedAge - 1)?.id === stageId ? school.gpa : null;
}
// Pure read: the yearly grades recorded for a stage, keyed by the age each
// school year started at (record 052). Years graded before the yearly record
// existed are absent; a save from before stage records shows its latest report
// when it belongs to that stage.
export function stageGrades(school, stageId) {
  if (!school) return {};
  if (school.stages) return { ...school.stages[stageId]?.grades };
  const age = school.reportedAge === null ? null : school.reportedAge - 1;
  return age !== null && schoolStage(age)?.id === stageId ? { [age]: school.gpa } : {};
}
// The US grade a school year is named after: the year that starts at 5 is
// kindergarten, at 6 first grade, and at 17 twelfth grade.
export function schoolYearName(age) {
  const grade = age - 5;
  if (grade === 0) return 'Kindergarten';
  const suffix = grade % 10 === 1 && grade !== 11 ? 'st' : grade % 10 === 2 && grade !== 12 ? 'nd' : grade % 10 === 3 && grade !== 13 ? 'rd' : 'th';
  return `${grade}${suffix} grade`;
}
// Add one completed year's grade to its stage. Old saves seed the stage with
// their latest report when it belongs to the same stage. Each year's own grade
// is kept under the age it was earned at (record 052).
export function recordStageGrade(school, age, gpa) {
  const stage = schoolStage(age);
  if (!stage) return null;
  const legacy = !school.stages && school.reportedAge !== null && schoolStage(school.reportedAge - 1)?.id === stage.id;
  school.stages ??= {};
  const entry = school.stages[stage.id] ??= legacy ? { gpa: school.gpa, years: 1, grades: { [school.reportedAge - 1]: school.gpa } } : { gpa, years: 0 };
  entry.gpa = round((entry.gpa * entry.years + gpa) / (entry.years + 1), 2);
  entry.years += 1;
  (entry.grades ??= {})[age] = gpa;
  return { stage: stage.id, stageGpa: entry.gpa };
}

// Record 052: rewards for finishing elementary or middle school with honors.
// Each of the five reward ratings has five rewards of its own, and five more
// rewards raise two ratings at half the amount each. IDs are saved in pending
// choices, so they are permanent.
const reward = (id, stats, label, description) => Object.freeze({ id, stats: Object.freeze(stats), label, description });
export const HONORS_REWARDS = Object.freeze([
  reward('sports_camp', ['strength'], 'Summer sports camp', 'A sports camp leaves you stronger.'),
  reward('climbing_pass', ['strength'], 'A climbing gym pass', 'A year of climbing builds your grip and arms.'),
  reward('new_bike', ['strength'], 'A new bike', 'You ride it everywhere, all summer long.'),
  reward('martial_arts', ['strength'], 'Martial arts lessons', 'Weekly classes make you stronger and quicker.'),
  reward('rowing_course', ['strength'], 'A rowing course', 'Early mornings on the river build your back and shoulders.'),
  reward('new_wardrobe', ['attractiveness'], 'A new wardrobe', 'New clothes and a haircut suit you.'),
  reward('salon_makeover', ['attractiveness'], 'A salon makeover', 'A stylist finds the cut that suits you best.'),
  reward('skincare_kit', ['attractiveness'], 'A skincare kit', 'A simple daily routine leaves your skin clearer.'),
  reward('photo_shoot', ['attractiveness'], 'A portrait photo shoot', 'A photographer shows you how to stand and smile.'),
  reward('personal_shopper', ['attractiveness'], 'A day with a personal shopper', 'A personal shopper helps you find your own style.'),
  reward('big_party', ['social'], 'A big party', 'A celebration with friends brings you closer.'),
  reward('sleepover', ['social'], 'A sleepover weekend', 'Your friends stay over, and you talk until dawn.'),
  reward('theme_park', ['social'], 'A theme park day', 'You take three friends to a theme park for the day.'),
  reward('first_phone', ['social'], 'Your first phone', 'Group chats keep you in on every plan.'),
  reward('sleepaway_camp', ['social'], 'Sleepaway camp', 'A month at camp brings friends from all over.'),
  reward('art_music_kit', ['creativity'], 'An art and music kit', 'Hours of making things follow.'),
  reward('guitar', ['creativity'], 'A secondhand guitar', 'You teach yourself songs from online videos.'),
  reward('camera', ['creativity'], 'A camera', 'You spend the summer photographing your town.'),
  reward('pottery_class', ['creativity'], 'A pottery class', 'You learn to throw bowls on the wheel.'),
  reward('writing_workshop', ['creativity'], 'A writing workshop', 'A real author helps you finish your first story.'),
  reward('hiking_trip', ['health'], 'A family hiking trip', 'Long hikes leave you fitter.'),
  reward('cooking_class', ['health'], 'A cooking class', 'You learn to cook healthy meals for the family.'),
  reward('puppy', ['health'], 'A puppy', 'Daily walks with your new dog keep you active.'),
  reward('vegetable_garden', ['health'], 'A vegetable garden', 'You grow and eat your own vegetables.'),
  reward('trampoline', ['health'], 'A trampoline', 'You bounce in the yard every day after school.'),
  reward('ski_trip', ['strength', 'health'], 'A ski trip', 'A week on the slopes leaves you fitter and stronger.'),
  reward('team_camp', ['strength', 'social'], 'A team sports camp', 'You train hard all week and make new teammates.'),
  reward('theater_camp', ['social', 'creativity'], 'Theater camp', 'You put on a summer show with new friends.'),
  reward('fashion_course', ['creativity', 'attractiveness'], 'A fashion design course', 'You learn to design and sew your own outfits.'),
  reward('yoga_classes', ['attractiveness', 'health'], 'Yoga classes', 'Yoga improves your posture and keeps you healthy.'),
]);
export const honorsReward = id => HONORS_REWARDS.find(entry => entry.id === id) || null;
// The reward a stage GPA earns before its small random variation.
export function honorsRewardSize(gpa) {
  const { honorsGpa, honorsRewardAtThreshold, honorsRewardPerPoint } = SCHOOL_BALANCE;
  return round(honorsRewardAtThreshold + honorsRewardPerPoint * Math.max(0, clamp(finite(gpa), 0, 100) - honorsGpa), 2);
}
// Every saved reward amount lies within these bounds.
export const HONORS_REWARD_RANGE = Object.freeze({
  min: round(SCHOOL_BALANCE.honorsRewardAtThreshold - SCHOOL_BALANCE.honorsRewardSpread, 2),
  max: round(honorsRewardSize(100) + SCHOOL_BALANCE.honorsRewardSpread, 2),
});
// A reward's rating changes: the whole amount to one rating, or half to each of two.
export const honorsRewardChanges = (entry, amount) =>
  Object.fromEntries(entry.stats.map(stat => [stat, round(amount / entry.stats.length, 2)]));

export function createSchoolRecord(person) {
  return {
    gpa: gradeScore(person?.focus?.work ?? 2, person?.stats?.intelligence ?? 5),
    reportedAge: null,
    offersAge: person.age,
    offers: { sports: annualSchoolOffers(person, 'sports'), extracurricular: annualSchoolOffers(person, 'extracurricular') },
    sports: null,
    extracurricular: null,
  };
}
