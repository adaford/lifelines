// Heirlooms (record 055): keepsakes a family earns once, by completing a
// challenge, and keeps for every later character. Each adds a permanent +0.1
// to one rating of whoever is being played. Like every rule here they are game
// fiction, not claims about real lives.
import { JOBS } from './jobs.js?v=steep-top';
import { lifestyleDisplayValue } from './lifestyle.js?v=steep-top';
import { gradeLetter, activityGradeLetter } from './school.js?v=steep-top';
import { SCHOOL_BALANCE } from './balance.js?v=steep-top';

export const HEIRLOOM_BONUS = .1;
export const HEIRLOOMS_PER_RATING = 10;
export const HEIRLOOM_TIERS = Object.freeze(['mild', 'moderate', 'hard', 'severe']);

// A rating as the game prints it: one decimal. Challenges compare what the
// player can see, so a rating shown as 8.0 always counts as 8.0.
const shown = value => Number(Number(value).toFixed(1));
const lifestyleShown = value => Number(lifestyleDisplayValue(Number(value)).toFixed(1));
// Career progress and Job performance as the Career tab prints them.
const percent = value => Math.round((Number(value) || 0) * 100);
const RATINGS = Object.freeze(['health', 'stability', 'attractiveness', 'intelligence', 'strength', 'social', 'creativity']);
// Each report card kept for a school stage (record 052), oldest first.
const stageScores = (state, stageId) => Object.values(state.school?.stages?.[stageId]?.grades ?? {});

const heirloom = (id, stat, tier, emoji, name, challenge, story, earned) =>
  Object.freeze({ id, stat, tier, emoji, name, challenge, story, earned });

// Ids are permanent: saved collections refer to them. A challenge reads only
// the context built by challengeContext() and must never throw on a valid save.
// Each case runs from easiest to hardest. A 10.0 is the hardest thing in the
// game (record 056), so a challenge may ask for one only as severe, and a
// target may later be lowered but never raised: families already hold these.
export const HEIRLOOMS = Object.freeze([
  // ---- Health ----
  heirloom('birthday_cake_stand', 'health', 'mild', '\u{1F382}', 'Birthday Cake Stand',
    'Reach age 50.',
    'It has carried a candle-crowded cake to every fiftieth birthday since.',
    ({ state }) => state.age >= 50),
  heirloom('retirement_watch', 'health', 'mild', '\u231A', 'Retirement Watch',
    'Reach age 65.',
    'Engraved on the back: time well spent.',
    ({ state }) => state.age >= 65),
  heirloom('garden_oak', 'health', 'moderate', '\u{1F333}', 'Garden Oak',
    'Reach age 75.',
    'Planted as a sapling, and finally tall enough to sit under.',
    ({ state }) => state.age >= 75),
  heirloom('hand_knit_scarf', 'health', 'moderate', '\u{1F9E3}', 'Hand-Knit Scarf',
    'Have a parent reach age 90.',
    'Ninety winters went into the pattern, and it still keeps the cold out.',
    ({ state }) => state.parents.some(parent => parent.alive !== false && parent.abandonedAt === undefined && parent.age >= 90)),
  heirloom('sunday_bicycle', 'health', 'moderate', '\u{1F6B2}', 'Sunday Bicycle',
    'Reach Health 9.0.',
    'Ridden every Sunday, rain or shine, and oiled by each new owner.',
    ({ stats }) => shown(stats.health) >= 9),
  heirloom('patient_hourglass', 'health', 'hard', '\u23F3', 'Patient Hourglass',
    'Reach age 85.',
    'Eighty-five years of sand, and not one grain in a hurry.',
    ({ state }) => state.age >= 85),
  heirloom('anniversary_glasses', 'health', 'hard', '\u{1F942}', 'Anniversary Glasses',
    'Reach age 85 beside your living spouse.',
    'Two glasses, raised together once a year for a lifetime.',
    ({ state, partner }) => state.age >= 85 && partner?.married === true),
  heirloom('porcelain_teacup', 'health', 'hard', '\u{1F375}', 'Porcelain Teacup',
    'Reach age 85 with Health at 9.0 or better.',
    'Still steady in the hand at eighty-five, and never once chipped.',
    ({ state, stats }) => state.age >= 85 && shown(stats.health) >= 9),
  heirloom('marathon_medal', 'health', 'severe', '\u{1F3C5}', 'Marathon Medal',
    'Run a marathon.',
    'Twenty-six miles, one ribbon, and a photograph nobody is allowed to see.',
    ({ happened }) => happened('big_marathon')),
  heirloom('family_album', 'health', 'severe', '\u{1F4D4}', 'Family Album',
    'Reach age 85 with three different characters.',
    'Three long lives fill its pages, with room left for a fourth.',
    ({ state }) => [...state.lineage, state].filter(person => person.alive !== false && person.age >= 85).length >= 3),

  // ---- Mental stability ----
  heirloom('well_worn_toolbox', 'stability', 'mild', '\u{1F9F0}', 'Well-Worn Toolbox',
    'Spend 25 years in one role.',
    'Every dent has a story, and every tool is where it belongs.',
    ({ state }) => Boolean(state.jobId) && state.jobYears >= 25),
  heirloom('worn_briefcase', 'stability', 'mild', '\u{1F4BC}', 'Worn Briefcase',
    'Reach 50% Career progress.',
    'The handle was replaced twice on the way up.',
    ({ state }) => Boolean(state.jobId) && percent(state.careerProgress) >= 50),
  heirloom('silver_anniversary_spoon', 'stability', 'moderate', '\u{1F944}', 'Silver Anniversary Spoon',
    'Reach 25 years together with your spouse.',
    'Polished every year on the same date.',
    ({ partner }) => partner?.married === true && partner.yearsTogether >= 25),
  heirloom('harbor_anchor', 'stability', 'moderate', '\u2693', 'Harbor Anchor',
    'Reach Mental stability 8.0 as an adult.',
    'It held through every storm the family can remember.',
    ({ state, stats }) => state.age >= 18 && shown(stats.stability) >= 8),
  heirloom('front_door_key', 'stability', 'moderate', '\u{1F511}', 'Front Door Key',
    'Retire while living and continue as your own child.',
    'Handed over in person, with a hug and no instructions.',
    ({ state }) => state.lineage.at(-1)?.alive === true && state.lineage.at(-1).successor?.route === 'children'),
  heirloom('silk_top_hat', 'stability', 'hard', '\u{1F3A9}', 'Silk Top Hat',
    'Reach 100% Career progress.',
    'Worn only once, on the day there was nowhere higher to climb.',
    ({ state }) => Boolean(state.jobId) && percent(state.careerProgress) >= 100),
  heirloom('golden_anniversary_clock', 'stability', 'hard', '\u23F0', 'Golden Anniversary Clock',
    'Reach 50 years together with your spouse.',
    'It has never needed winding by one person alone.',
    ({ partner }) => partner?.married === true && partner.yearsTogether >= 50),
  heirloom('gold_star_pin', 'stability', 'hard', '\u{1F31F}', 'Gold Star Pin',
    'Reach 95% Job performance.',
    'Awarded for a year with hardly a thing out of place.',
    ({ state }) => Boolean(state.jobId) && percent(state.performance) >= 95),
  heirloom('snow_globe_castle', 'stability', 'severe', '\u{1F3F0}', 'Snow-Globe Castle',
    'Reach Lifestyle 8.0 while employed.',
    'A grand house under glass, earned one working year at a time.',
    ({ state }) => Boolean(state.jobId) && lifestyleShown(state.lifestyle) >= 8),
  heirloom('seven_point_crown', 'stability', 'severe', '\u{1F451}', 'Seven-Point Crown',
    'Have all seven ratings at 8.0 or better at once.',
    'One point for every part of a life in balance.',
    ({ stats }) => RATINGS.every(key => shown(stats[key]) >= 8)),

  // ---- Attractiveness ----
  heirloom('first_love_letter', 'attractiveness', 'mild', '\u{1F48C}', 'First Love Letter',
    'Begin a relationship.',
    'Folded small, read often, and never shown to anyone.',
    ({ partner }) => Boolean(partner)),
  heirloom('pressed_rose', 'attractiveness', 'mild', '\u{1F339}', 'Pressed Rose',
    'Date someone with 6.0+ Attractiveness.',
    'Kept flat between the pages of a favorite book.',
    ({ partner }) => Boolean(partner) && shown(partner.stats.attractiveness) >= 6),
  heirloom('three_bouquets', 'attractiveness', 'moderate', '\u{1F490}', 'Three Bouquets',
    'Meet three new people in a single year.',
    'They arrived the same spring, each with a different card.',
    ({ state }) => state.encounterYear === state.age && state.encounters.length >= 3),
  heirloom('ribboned_heart_box', 'attractiveness', 'moderate', '\u{1F49D}', 'Ribboned Heart Box',
    'Date someone with 7.0+ Attractiveness.',
    'The chocolates are long gone; the box was too pretty to throw away.',
    ({ partner }) => Boolean(partner) && shown(partner.stats.attractiveness) >= 7),
  heirloom('cupids_arrow', 'attractiveness', 'moderate', '\u{1F498}', 'Cupid’s Arrow',
    'Date someone with 8.0+ Attractiveness.',
    'It only ever needed to land once.',
    ({ partner }) => Boolean(partner) && shown(partner.stats.attractiveness) >= 8),
  heirloom('tailored_coat', 'attractiveness', 'hard', '\u{1F9E5}', 'Tailored Coat',
    'Reach Attractiveness 7.0 as an adult.',
    'Cut to fit one person, and somehow it flatters everyone since.',
    ({ state, stats }) => state.age >= 18 && shown(stats.attractiveness) >= 7),
  heirloom('cut_glass_gem', 'attractiveness', 'hard', '\u{1F48E}', 'Cut-Glass Gem',
    'Reach Attractiveness 8.0 as an adult.',
    'It catches every light in the room, like its first owner did.',
    ({ state, stats }) => state.age >= 18 && shown(stats.attractiveness) >= 8),
  heirloom('studio_clapperboard', 'attractiveness', 'hard', '\u{1F3AC}', 'Studio Clapperboard',
    'Become famous.',
    'Take one of a life lived in public.',
    ({ state }) => Boolean(state.fame)),
  heirloom('shooting_star_plaque', 'attractiveness', 'severe', '\u{1F320}', 'Shooting Star Plaque',
    'Reach Fame 9.5.',
    'Set in the pavement where the crowds still stop.',
    ({ state }) => Boolean(state.fame) && shown(state.fame.rating) >= 9.5),
  heirloom('old_television_set', 'attractiveness', 'severe', '\u{1F4FA}', 'Old Television Set',
    'Become a public face.',
    'The whole street came round to watch one of their own.',
    ({ state }) => state.fame?.kind === 'personal'),

  // ---- Intelligence ----
  heirloom('honor_roll_card', 'intelligence', 'mild', '\u{1F4DD}', 'Honor Roll Card',
    'Finish elementary school with honors.',
    'Stuck to the refrigerator for so long it left a mark.',
    ({ state }) => state.age >= 11 && state.school?.stages?.elementary?.gpa >= SCHOOL_BALANCE.honorsGpa),
  heirloom('dog_eared_textbook', 'intelligence', 'mild', '\u{1F4D7}', 'Dog-Eared Textbook',
    'Earn an A+ in a high school year.',
    'Every margin is full, and every answer is right.',
    ({ state }) => stageScores(state, 'high').some(score => gradeLetter(score) === 'A+')),
  heirloom('tasseled_cap', 'intelligence', 'moderate', '\u{1F393}', 'Tasseled Cap',
    'Graduate from college.',
    'Thrown in the air once, and caught by the right person.',
    ({ state }) => state.education?.status === 'graduate'),
  heirloom('schoolroom_abacus', 'intelligence', 'moderate', '\u{1F9EE}', 'Schoolroom Abacus',
    'Reach Intelligence 8.0 during your school years.',
    'Too clever for the classroom, and never bored for a minute.',
    ({ state, stats }) => state.age >= 5 && state.age < 18 && shown(stats.intelligence) >= 8),
  heirloom('valedictorian_scroll', 'intelligence', 'moderate', '\u{1F4DC}', 'Valedictorian Scroll',
    'Finish high school with an A+ GPA.',
    'Tied with a ribbon nobody has dared to untie.',
    ({ state }) => state.age >= 18 && state.school?.stages?.high?.years >= 1 && gradeLetter(state.school.stages.high.gpa) === 'A+'),
  heirloom('model_rocket', 'intelligence', 'hard', '\u{1F680}', 'Model Rocket',
    'Reach 100% Career progress by age 45.',
    'It went straight up and never once wobbled.',
    ({ state }) => Boolean(state.jobId) && percent(state.careerProgress) >= 100 && state.age <= 45),
  heirloom('stone_owl', 'intelligence', 'hard', '\u{1F989}', 'Stone Owl',
    'Graduate from the highly selective university.',
    'It watched from the library roof for four hard years.',
    ({ state }) => state.education?.status === 'graduate' && state.education.collegeId === 'selective_university'),
  heirloom('brass_microscope', 'intelligence', 'hard', '\u{1F52C}', 'Brass Microscope',
    'Graduate from college with an A+ GPA.',
    'Everything looks clearer through it, even the hard questions.',
    ({ state }) => state.education?.status === 'graduate' && gradeLetter(state.education.gpa) === 'A+'),
  heirloom('thirteen_year_medal', 'intelligence', 'severe', '\u{1F947}', 'Thirteen-Year Medal',
    'Earn an A+ in every school year from kindergarten to 12th grade.',
    'Thirteen years, thirteen report cards, and not one disappointing dinner.',
    ({ state }) => SCHOOL_BALANCE.stages.every(stage => {
      const scores = stageScores(state, stage.id);
      return scores.length === stage.to - stage.from + 1 && scores.every(score => gradeLetter(score) === 'A+');
    })),
  heirloom('reading_lamp', 'intelligence', 'severe', '\u{1F4A1}', 'Reading Lamp',
    'Reach Intelligence 10.0.',
    'It has been left on past midnight for generations.',
    ({ stats }) => shown(stats.intelligence) >= 10),

  // ---- Strength ----
  heirloom('first_team_sneakers', 'strength', 'mild', '\u{1F45F}', 'First Team Sneakers',
    'Join a school sports team.',
    'Two sizes too big on the first day of practice.',
    ({ state }) => Boolean(state.school?.sports)),
  heirloom('work_gloves', 'strength', 'mild', '\u{1F9E4}', 'Work Gloves',
    'Take a job that rates Strength +3.',
    'Stiff on the first morning, and soft by the end of the week.',
    ({ job }) => job?.affinities?.strength === 3),
  heirloom('school_trophy', 'strength', 'moderate', '\u{1F3C6}', 'School Trophy',
    'Earn an A+ in a school sport.',
    'It still smells faintly of the gym.',
    ({ state }) => activityGradeLetter(state.school?.sports?.success) === 'A+'),
  heirloom('varsity_cap', 'strength', 'moderate', '\u{1F9E2}', 'Varsity Cap',
    'Play four seasons on a college team.',
    'Four seasons of sun have faded it to the right color.',
    ({ state }) => state.education?.sport?.seasons >= 4),
  heirloom('old_boxing_gloves', 'strength', 'moderate', '\u{1F94A}', 'Old Boxing Gloves',
    'Reach age 65 with Strength at 7.0 or better.',
    'Hung up at sixty-five, and not a day before.',
    ({ state, stats }) => state.age >= 65 && shown(stats.strength) >= 7),
  heirloom('signed_baseball', 'strength', 'hard', '\u26BE', 'Signed Baseball',
    'Reach Strength 8.0 during your school years.',
    'Hit over the school fence, and signed by the whole team.',
    ({ state, stats }) => state.age >= 5 && state.age < 18 && shown(stats.strength) >= 8),
  heirloom('two_letter_jersey', 'strength', 'hard', '\u{1F3BD}', 'Two-Letter Jersey',
    'Hold an A+ in a school sport and an extracurricular at once.',
    'One letter for the field and one for the stage.',
    ({ state }) => activityGradeLetter(state.school?.sports?.success) === 'A+' && activityGradeLetter(state.school?.extracurricular?.success) === 'A+'),
  heirloom('stadium_megaphone', 'strength', 'hard', '\u{1F4E3}', 'Stadium Megaphone',
    'Become famous for a sport.',
    'It once called a single name to forty thousand people.',
    ({ state }) => state.fame?.kind === 'sports'),
  heirloom('conference_pennant', 'strength', 'severe', '\u{1F6A9}', 'Conference Pennant',
    'Earn a B or better in a college sport.',
    'Won against the best players in the country.',
    ({ state }) => ['A+', 'A', 'A-', 'B+', 'B'].includes(activityGradeLetter(state.education?.sport?.success))),
  heirloom('match_ball', 'strength', 'severe', '\u26BD', 'Match Ball',
    'Work as a professional athlete.',
    'Kept from the first professional game, scuffs and all.',
    ({ state }) => state.jobId === 'athlete'),

  // ---- Social ----
  heirloom('wedding_band', 'social', 'mild', '\u{1F48D}', 'Wedding Band',
    'Get married.',
    'Worn thin on one side from a lifetime of holding hands.',
    ({ partner }) => partner?.married === true),
  heirloom('threadbare_teddy', 'social', 'mild', '\u{1F9F8}', 'Threadbare Teddy',
    'Have four children.',
    'Loved by four children in a row, and it shows.',
    ({ state }) => state.children.length >= 4),
  heirloom('guest_book', 'social', 'moderate', '\u{1F4D2}', 'Guest Book',
    'Reach Social 9.0.',
    'Every page is full, and people still ask to sign it.',
    ({ stats }) => shown(stats.social) >= 9),
  heirloom('hallway_backpack', 'social', 'moderate', '\u{1F392}', 'Hallway Backpack',
    'Raise four children to age 18.',
    'It hung by the front door through four graduations.',
    ({ state }) => state.children.filter(child => child.alive !== false && child.age >= 18).length >= 4),
  heirloom('sunday_telephone', 'social', 'moderate', '\u{1F4DE}', 'Sunday Telephone',
    'Have a 9.0 relationship with a living parent as an adult.',
    'It rang every Sunday at six, and somebody always answered.',
    ({ state }) => state.age >= 18 && state.parents.some(parent => parent.alive !== false && parent.abandonedAt === undefined && shown(parent.relationship) >= 9)),
  heirloom('shared_fishing_rod', 'social', 'hard', '\u{1F3A3}', 'Shared Fishing Rod',
    'Have a 9.0 relationship with a grown child.',
    'Two people, one rod, and no need to talk.',
    ({ state }) => state.children.some(child => child.alive !== false && child.age >= 18 && shown(child.relationship) >= 9)),
  heirloom('twin_lockets', 'social', 'hard', '\u{1F49E}', 'Twin Lockets',
    'Reach a 9.0 relationship with your partner.',
    'Each one holds a picture of the other.',
    ({ partner }) => Boolean(partner) && shown(partner.relationship) >= 9),
  heirloom('notched_door_frame', 'social', 'hard', '\u{1F6AA}', 'Notched Door Frame',
    'Continue the story into a fifth generation.',
    'Five generations have carved their heights into it.',
    ({ state }) => state.generation >= 5),
  heirloom('holiday_pie_tin', 'social', 'severe', '\u{1F967}', 'Holiday Pie Tin',
    'Reach age 85 with six living children.',
    'It feeds six grown children and whoever they bring home.',
    ({ state }) => state.age >= 85 && state.children.filter(child => child.alive !== false).length >= 6),
  heirloom('founders_bell', 'social', 'severe', '\u{1F514}', 'Founder’s Bell',
    'Continue the story into a tenth generation.',
    'Rung once for every generation, and ten times so far.',
    ({ state }) => state.generation >= 10),

  // ---- Creativity ----
  heirloom('recital_violin', 'creativity', 'mild', '\u{1F3BB}', 'Recital Violin',
    'Earn an A+ in a school extracurricular.',
    'Played once without a single wrong note.',
    ({ state }) => activityGradeLetter(state.school?.extracurricular?.success) === 'A+'),
  heirloom('lopsided_vase', 'creativity', 'mild', '\u{1F3FA}', 'Lopsided Vase',
    'Choose a creative subject at an evening class.',
    'Proudly glazed, and never once used for flowers.',
    ({ chose }) => chose('adult_class', 'creative')),
  heirloom('first_edition', 'creativity', 'moderate', '\u{1F4DA}', 'First Edition',
    'Have your novel published.',
    'Signed on the title page, to whoever reads it next.',
    ({ happened }) => happened('big_novel_published')),
  heirloom('childhood_sketchbook', 'creativity', 'moderate', '\u{1F4D3}', 'Childhood Sketchbook',
    'Reach Creativity 8.0 during your school years.',
    'Dragons in the margins, and a teacher’s note saying keep going.',
    ({ state, stats }) => state.age >= 5 && state.age < 18 && shown(stats.creativity) >= 8),
  heirloom('handwritten_score', 'creativity', 'moderate', '\u{1F3BC}', 'Handwritten Score',
    'Spend 20 years in a job that rates Creativity +3.',
    'Twenty years of work, and the ink is still being added.',
    ({ state, job }) => job?.affinities?.creativity === 3 && state.jobYears >= 20),
  heirloom('studio_microphone', 'creativity', 'hard', '\u{1F3A4}', 'Studio Microphone',
    'Reach 100% Career progress in a job that rates Creativity +3.',
    'It recorded the best work of a long career.',
    ({ state, job }) => job?.affinities?.creativity === 3 && percent(state.careerProgress) >= 100),
  heirloom('stage_masks', 'creativity', 'hard', '\u{1F3AD}', 'Stage Masks',
    'Become famous for an extracurricular.',
    'They took a bow in front of the whole country.',
    ({ state }) => state.fame?.kind === 'extracurricular'),
  heirloom('opening_night_ticket', 'creativity', 'hard', '\u{1F3AB}', 'Opening Night Ticket',
    'Reach Fame 9.0 for an extracurricular.',
    'Front row on opening night, and kept ever since.',
    ({ state }) => state.fame?.kind === 'extracurricular' && shown(state.fame.rating) >= 9),
  heirloom('kitchen_radio', 'creativity', 'severe', '\u{1F4FB}', 'Kitchen Radio',
    'Write a song that spreads around school.',
    'It played the song three times that summer, and everyone sang along.',
    ({ happened }) => happened('big_song_spreads')),
  heirloom('parlor_piano', 'creativity', 'severe', '\u{1F3B9}', 'Parlor Piano',
    'Reach Creativity 10.0.',
    'Never quite in tune, and never quiet for long.',
    ({ stats }) => shown(stats.creativity) >= 10),
]);

const HEIRLOOM_BY_ID = new Map(HEIRLOOMS.map(item => [item.id, item]));
export const heirloomById = id => HEIRLOOM_BY_ID.get(id) || null;

// What a challenge may read. `summary` and `events` describe the year that has
// just ended and exist only at the end of that year; `choice` exists only
// right after an event choice. Everything else is the saved state as it stands.
export function challengeContext(state, stats, moment = {}) {
  const events = Array.isArray(moment.events) ? moment.events : [];
  const choice = moment.choice || null;
  return {
    state, stats,
    summary: moment.summary || null,
    events, choice,
    partner: state.partner && state.partner.alive !== false ? state.partner : null,
    job: JOBS.find(job => job.id === state.jobId) || null,
    // Family events are recorded as 'eventId:subjectId'.
    happened: id => events.some(key => key === id || String(key).startsWith(`${id}:`)),
    chose: (eventId, choiceId) => Boolean(choice) && choice.eventId === eventId && choice.choiceId === choiceId,
  };
}

// Pure: the ids, in catalog order, of the heirlooms this state has earned and
// the family does not hold yet. A challenge that fails to evaluate counts as
// not earned, so one bad rule can never stop a year from ending.
export function newlyEarnedHeirlooms(state, stats, moment) {
  const held = new Set((state.heirlooms || []).map(record => record.id));
  const context = challengeContext(state, stats, moment);
  return HEIRLOOMS.filter(item => {
    if (held.has(item.id)) return false;
    try { return Boolean(item.earned(context)); } catch { return false; }
  }).map(item => item.id);
}

// The +0.1 per heirloom, summed for each rating the collection covers.
export function heirloomBonuses(collection) {
  const bonuses = {};
  if (Array.isArray(collection)) for (const record of collection) {
    const stat = HEIRLOOM_BY_ID.get(record?.id)?.stat;
    if (stat) bonuses[stat] = (bonuses[stat] || 0) + HEIRLOOM_BONUS;
  }
  return bonuses;
}

// A saved collection lists each heirloom once, in the order it was earned,
// with who earned it. "No heirlooms yet" is always an absent field, never [].
const RECORD_KEYS = ['id', 'name', 'age', 'generation'];
export function validHeirloomCollection(value) {
  if (!Array.isArray(value) || !value.length || value.length > HEIRLOOMS.length) return false;
  const seen = new Set();
  return value.every(record => {
    if (!record || typeof record !== 'object' || Array.isArray(record)
      || Object.keys(record).length !== RECORD_KEYS.length || !RECORD_KEYS.every(key => Object.hasOwn(record, key))
      || !HEIRLOOM_BY_ID.has(record.id) || seen.has(record.id)) return false;
    seen.add(record.id);
    return typeof record.name === 'string' && record.name.length > 0 && record.name.length <= 50
      && Number.isInteger(record.age) && record.age >= 0 && record.age <= 85
      && Number.isInteger(record.generation) && record.generation >= 1 && record.generation <= 100000;
  });
}

// The heirlooms a finished year earned, as its review lists them: ids from
// the catalog, each once, and each one held by the family.
export function validYearHeirlooms(value, collection) {
  if (!Array.isArray(value) || !value.length || value.length > HEIRLOOMS.length || !Array.isArray(collection)) return false;
  const held = new Set(collection.map(record => record?.id));
  return new Set(value).size === value.length && value.every(id => HEIRLOOM_BY_ID.has(id) && held.has(id));
}
