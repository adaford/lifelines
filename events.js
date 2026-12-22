// Fictional life-sim probabilities and consequences, not real-world risk estimates.
// Each eligible event gets an independent yearly roll. The engine caps a year at five.
// Low/high factors are curved so extreme traits matter much more than small changes.
import { legacyFocusValue, focusMaxFor } from './focus-rules.js?v=activity-results';
import { APTITUDE_EVENTS } from './cross-aptitude-events.js?v=activity-results';
import { schoolActivity, activityEligible, activityResult, gradeScore } from './school.js?v=activity-results';
import { boostStatRates, statEventFactor } from './event-rates.js?v=activity-results';
import { LIFE_PERSONAL_EVENTS } from './life-events.js?v=activity-results';
import { aptitudeBounds } from './birth-conditions.js?v=activity-results';
import { SCHOOL_BALANCE } from './balance.js?v=activity-results';

const low = key => [key, 'low'];
const high = key => [key, 'high'];
const temporary = (modifiers, years = 1, lifestyle = 0) => ({ modifiers, years, ...(lifestyle ? { lifestyle } : {}) });
// Keep the timed-effect notation and runtime available for saved lives. New
// catalog outcomes merge its amounts into permanent changes; limits and point changes expire.
const change = statChanges => ({ statChanges });
const choice = (id, label, description, outcome) => ({ id, label, description, ...outcome });
function permanentOutcome(outcome) {
  const result = { ...outcome, statChanges: { ...outcome.statChanges }, modifiers: {}, years: outcome.focusCapacity || outcome.focusMinimums || outcome.focusPoints || outcome.householdLifestyle ? outcome.years || 1 : 0 };
  for (const [key, amount] of Object.entries(outcome.modifiers || {})) result.statChanges[key] = (result.statChanges[key] || 0) + amount;
  // Legacy material fields do not imply a permanent mental-stability change.
  result.statChanges = Object.fromEntries(Object.entries(result.statChanges).filter(([, amount]) => amount));
  if (!Object.keys(result.statChanges).length) delete result.statChanges;
  delete result.lifestyle;
  if (outcome.choices) result.choices = outcome.choices.map(permanentOutcome);
  return result;
}
const group = (category, defaults, entries) => entries.map(entry => permanentOutcome({ category, years: 1, modifiers: {}, ...defaults, ...entry }));
export const PERSONAL_EVENT_RATE_MULTIPLIER = 3;

export const EVENTS = [
  ...LIFE_PERSONAL_EVENTS,
  ...APTITUDE_EVENTS,
  // Record 046: one concrete incident for each rating pool the retired
  // generated events used to fill. Each changes a different rating.
  ...group('Everyday life', { years: 0, baseChance: .006, severity: 'minor' }, [
    { id: 'everyday_baby_outdoor_play', name: 'Long afternoons in the park', description: 'Feeling well all spring, you spend long afternoons crawling and climbing in the park.', minAge: 0, maxAge: 4, kind: 'positive', statFactors: [high('health')], ...change({ strength: .15 }) },
    { id: 'everyday_hiking_trip', name: 'A summer hiking trip', description: 'You feel well enough to join a long summer hiking trip and make friends on the trail.', minAge: 5, maxAge: 59, kind: 'positive', statFactors: [high('health')], ...change({ social: .15 }) },
    { id: 'everyday_calm_checkup', name: 'Calm at the doctor’s', description: 'You stay calm through a checkup, and the nurse lets you play with the stethoscope.', minAge: 0, maxAge: 4, kind: 'positive', statFactors: [high('stability')], ...change({ intelligence: .15 }) },
    { id: 'everyday_new_sitter', name: 'Settling with a new sitter', description: 'You settle quickly with a new sitter, who teaches you clapping songs.', minAge: 1, maxAge: 4, kind: 'positive', statFactors: [high('stability')], ...change({ social: .15 }) },
    { id: 'everyday_stacking_cups', name: 'Stuck on the stacking cups', description: 'You can’t figure out the stacking cups at baby group and cry until you’re taken home.', minAge: 0, maxAge: 1, kind: 'negative', statFactors: [low('intelligence')], ...change({ social: -.15 }) },
    { id: 'everyday_baby_group_tears', name: 'Tears at baby group', description: 'You cry whenever another baby comes near, so your family stops going to baby group and you miss the sensory play.', minAge: 0, maxAge: 1, kind: 'negative', statFactors: [low('social')], ...change({ creativity: -.15 }) },
    { id: 'everyday_shape_puzzle', name: 'A frustrating puzzle', description: 'You can’t work out a shape puzzle at playgroup and throw the pieces, so you’re taken home early.', minAge: 2, maxAge: 4, kind: 'negative', statFactors: [low('intelligence')], ...change({ social: -.15 }) },
    { id: 'everyday_reading_group', name: 'Moved to another reading group', description: 'You struggle with the class reader and are moved to a separate group, away from your friends.', minAge: 5, maxAge: 12, kind: 'negative', statFactors: [low('intelligence')], ...change({ social: -.15 }) },
    { id: 'everyday_missed_trip_form', name: 'A missed sign-up deadline', description: 'You misread a sign-up form and miss the school trip your friends are going on.', minAge: 13, maxAge: 17, kind: 'negative', statFactors: [low('intelligence')], ...change({ social: -.15 }) },
    { id: 'everyday_counting_stairs', name: 'Counting the stairs', description: 'You start counting the stairs out loud, and a neighbor teaches you a counting rhyme.', minAge: 1, maxAge: 4, kind: 'positive', statFactors: [high('intelligence')], ...change({ social: .15 }) },
    { id: 'everyday_baby_gym', name: 'Sitting out at baby gym', description: 'You tire quickly at baby gym and sit out most of the games.', minAge: 0, maxAge: 4, kind: 'negative', statFactors: [low('strength')], ...change({ social: -.15 }) },
    { id: 'everyday_heavy_bag', name: 'A strained back', description: 'Your school bag is too heavy for you, and you strain your back on the walk home.', minAge: 13, maxAge: 17, kind: 'negative', statFactors: [low('strength')], ...change({ health: -.15 }) },
    { id: 'everyday_moving_day', name: 'Moving day', description: 'You can’t carry your share on a friend’s moving day, and they end up annoyed with you.', minAge: 18, maxAge: 59, kind: 'negative', statFactors: [low('strength')], ...change({ social: -.15 }) },
    { id: 'everyday_climbing_frame', name: 'Top of the climbing frame', description: 'You reach the top of the climbing frame, and the older kids invite you into their game.', minAge: 2, maxAge: 4, kind: 'positive', statFactors: [high('strength')], ...change({ social: .15 }) },
    { id: 'everyday_carrying_shopping', name: 'Carrying a neighbor’s shopping', description: 'You carry a neighbor’s shopping up four flights, and they start inviting you in for chess.', minAge: 13, kind: 'positive', statFactors: [high('strength')], ...change({ intelligence: .15 }) },
    { id: 'everyday_stranded_car', name: 'Pushing a stranded car', description: 'You help push a stranded car off the road, and the driver invites you to their running club.', minAge: 18, maxAge: 74, kind: 'positive', statFactors: [high('strength')], ...change({ health: .15 }) },
    { id: 'everyday_sitting_apart', name: 'Playing alone at playgroup', description: 'You won’t join the other toddlers at playgroup and miss out on the building games.', minAge: 2, maxAge: 4, kind: 'negative', statFactors: [low('social')], ...change({ creativity: -.15 }) },
    { id: 'everyday_no_partner', name: 'No one to pair with', description: 'Nobody picks you as a partner for the science project, so you do it alone and it falls apart.', minAge: 5, maxAge: 12, kind: 'negative', statFactors: [low('social')], ...change({ intelligence: -.15 }) },
    { id: 'everyday_lunch_alone', name: 'Eating lunch alone', description: 'You eat lunch alone for weeks and start skipping it.', minAge: 13, kind: 'negative', statFactors: [low('social')], ...change({ health: -.15 }) },
    { id: 'everyday_no_reference', name: 'No one to vouch for you', description: 'You can’t think of anyone to give you a reference, so you miss out on a course place.', minAge: 18, maxAge: 64, kind: 'negative', statFactors: [low('social')], ...change({ intelligence: -.15 }) },
    { id: 'everyday_skipped_exercise_class', name: 'Quitting the exercise class', description: 'You stop going to your exercise class because you don’t know anyone there.', minAge: 60, kind: 'negative', statFactors: [low('social')], ...change({ strength: -.15 }) },
    { id: 'everyday_bus_peekaboo', name: 'Peekaboo on the bus', description: 'You charm the passengers on a long bus ride, and an older child plays peekaboo with you the whole way.', minAge: 0, maxAge: 2, kind: 'positive', statFactors: [high('social')], ...change({ creativity: .15 }) },
    { id: 'everyday_park_playmate', name: 'Races at the park', description: 'You make friends with a toddler at the park, and you race each other around every week.', minAge: 2, maxAge: 4, kind: 'positive', statFactors: [high('social')], ...change({ strength: .15 }) },
    { id: 'everyday_mural_spot', name: 'Stuck in art class', description: 'You can’t think what to draw for the class mural, so the teacher gives your spot to someone else.', minAge: 5, maxAge: 12, kind: 'negative', statFactors: [low('creativity')], ...change({ social: -.15 }) },
    { id: 'everyday_talent_show', name: 'Left out of the talent show', description: 'Your friends enter the talent show as a group, but you can’t come up with an act and get left out.', minAge: 13, maxAge: 17, kind: 'negative', statFactors: [low('creativity')], ...change({ social: -.15 }) },
    { id: 'everyday_stale_pitch', name: 'A pitch falls flat', description: 'Your recycled idea falls flat at a meeting, and you’re left off the new project.', minAge: 18, maxAge: 64, kind: 'negative', statFactors: [low('creativity')], ...change({ intelligence: -.15 }) },
    { id: 'everyday_craft_circle', name: 'Leaving the craft circle', description: 'You can’t get the hang of the craft circle’s projects and stop going.', minAge: 60, kind: 'negative', statFactors: [low('creativity')], ...change({ social: -.15 }) },
    { id: 'everyday_baby_music', name: 'Baby music class', description: 'You bang along to the rhythm at baby music class, and the teacher hands you the drum.', minAge: 0, maxAge: 4, kind: 'positive', statFactors: [high('creativity')], ...change({ social: .15 }) },
    { id: 'everyday_photo_day', name: 'Teased about a school photo', description: 'Classmates tease you about your school photo, and you stop joining in at recess.', minAge: 5, maxAge: 12, kind: 'negative', statFactors: [low('attractiveness')], ...change({ strength: -.15 }) },
    { id: 'everyday_dating_profile', name: 'No replies', description: 'Your dating profile gets no replies for months, and you stop going out.', minAge: 18, maxAge: 64, kind: 'negative', statFactors: [low('attractiveness')], ...change({ social: -.15 }) },
    { id: 'everyday_baby_photo', name: 'A baby photo contest', description: 'Your photo wins a local baby contest, and strangers stop to chat with your family.', minAge: 0, maxAge: 4, kind: 'positive', statFactors: [high('attractiveness')], ...change({ social: .15 }) },
    { id: 'everyday_school_play', name: 'Cast as the lead', description: 'You’re cast as the lead in the school play and spend weeks learning your lines.', minAge: 5, maxAge: 12, kind: 'positive', statFactors: [high('attractiveness')], ...change({ intelligence: .15 }) },
    { id: 'everyday_modeling_job', name: 'Asked to model', description: 'A local shop asks you to model its clothes, and the stylist teaches you their tricks.', minAge: 18, maxAge: 59, kind: 'positive', statFactors: [high('attractiveness')], ...change({ creativity: .15 }) },
    { id: 'everyday_swim_lessons', name: 'Swimming lessons', description: 'Your family pays for baby swimming lessons, and you splash your way through every one.', minAge: 0, maxAge: 4, kind: 'positive', statFactors: [high('lifestyle')], ...change({ strength: .15 }) },
    { id: 'everyday_music_lessons', name: 'Private music lessons', description: 'Your family pays for private music lessons.', minAge: 5, maxAge: 17, kind: 'positive', statFactors: [high('lifestyle')], ...change({ creativity: .15 }) },
    { id: 'everyday_trip_abroad', name: 'A school trip abroad', description: 'Your family pays for a school trip abroad, and you come back with new friends.', minAge: 10, maxAge: 17, kind: 'positive', statFactors: [high('lifestyle')], ...change({ social: .15 }) },
    { id: 'everyday_study_grant', name: 'A study grant', description: 'Your strong results win a small grant that covers this year’s study costs.', minAge: 13, kind: 'positive', statFactors: [high('intelligence')], householdLifestyle: .18, years: 1 },
    { id: 'everyday_mural_commission', name: 'A paid mural', description: 'A shop owner pays you well to paint a mural on their wall.', minAge: 13, kind: 'positive', statFactors: [high('creativity')], householdLifestyle: .18, years: 1 },
    { id: 'everyday_weekend_labor', name: 'Paid weekend work', description: 'A builder sees you carry heavy loads and pays you for weekend work.', minAge: 16, maxAge: 64, kind: 'positive', statFactors: [high('strength')], householdLifestyle: .18, years: 1 },
    { id: 'everyday_medical_bills', name: 'Medical bills', description: 'A long illness brings bills that squeeze your budget this year.', minAge: 18, kind: 'negative', statFactors: [low('health')], householdLifestyle: -.18, years: 1 },
    { id: 'everyday_late_fees', name: 'Late fees', description: 'You lose track of your bills, and late fees pile up.', minAge: 18, kind: 'negative', statFactors: [low('intelligence')], householdLifestyle: -.18, years: 1 },
    { id: 'everyday_paid_movers', name: 'Paying for movers', description: 'You can’t move your furniture yourself and have to pay movers.', minAge: 18, kind: 'negative', statFactors: [low('strength')], householdLifestyle: -.18, years: 1 },
    { id: 'everyday_gym_membership', name: 'A good gym', description: 'You can afford a good gym, and a trainer sets you a program.', minAge: 18, kind: 'positive', statFactors: [high('lifestyle')], ...change({ health: .15 }) },
    { id: 'everyday_evening_course', name: 'An evening course', description: 'You can afford an evening course and pick up a new subject.', minAge: 18, kind: 'positive', statFactors: [high('lifestyle')], ...change({ intelligence: .15 }) },
  ]),
  ...group('Everyday setbacks', { minAge: 0, maxAge: 4, baseChance: .006, kind: 'negative', severity: 'minor' }, [
    { id: 'low_stat_confusing_toy', name: 'An unfamiliar toy at a visit', description: 'A visitor brings a toy with unfamiliar sounds and patterns, then changes the game too quickly for you to follow; the confusing visit leaves you unsettled.', maxStats: { intelligence: 4 }, statFactors: [low('intelligence')], ...change({}) },
    { id: 'low_stat_unfamiliar_visitor', name: 'A visitor overwhelms playtime', description: 'An unfamiliar visitor keeps trying to draw you into a noisy game; you become upset and the visit ends before you can settle into playing together.', maxAge: 1, maxStats: { social: 4 }, statFactors: [low('social')], ...change({}) },
    { id: 'low_stat_changed_play_game', name: 'A familiar game changes suddenly', description: 'A visitor plays your favorite game a new way, and you can’t join in.', maxStats: { creativity: 4 }, statFactors: [low('creativity')], ...change({ social: -.15 }) },
    { id: 'low_stat_unkind_appearance_remark', name: 'An unkind remark cuts a visit short', description: 'An adult says something unkind about your looks, and your visit is cut short.', maxStats: { attractiveness: 4 }, statFactors: [low('attractiveness')], ...change({ social: -.15 }) },
    { id: 'low_stat_missed_playgroup', name: 'A playgroup place is out of reach', description: 'Your family can’t afford the new playgroup fee, so you stop going.', maxStats: { lifestyle: 4 }, statFactors: [low('lifestyle')], ...change({ social: -.15 }) },
    { id: 'low_stat_missing_materials', name: 'Missing materials for a group project', description: 'You can’t afford the materials for a group project and miss out on the work.', minAge: 5, maxAge: 84, maxStats: { lifestyle: 4 }, statFactors: [low('lifestyle')], ...change({ creativity: -.15, social: -.1 }) },
  ]),
  ...group('Changing plans', { minAge: 2, baseChance: .018, kind: 'neutral' }, [
    { id: 'broken_bone', name: 'Broken bone', description: 'You fall during play and break a bone.', schoolFocusFactors: ['sports'], kind: 'negative', focusFactors: ['self'], toddlerFocusFactors: ['work'], ...change({ stability: -.15 }), years: 1, focusCapacity: { toddler: { work: -2 }, standard: { social: -2, self: -2, sports: -1 } } },
    { id: 'broken_tablet', name: 'Broken tablet', description: 'Your tablet stops working.', maxAge: 3, kind: 'negative', toddlerFocusFactors: ['social'], choices: [
      choice('borrow', 'Borrow a shared tablet', 'Sharing limits your screen time.', { ...temporary({}), focusCapacity: { toddler: { social: -2 } } }),
      choice('screen_break', 'Take a screen break', 'Put screen time into other activities.', { ...change({ health: .2 }), ...temporary({}), focusCapacity: { toddler: { social: -4 } } }),
    ] },
    { id: 'art_workshop', name: 'An artist visits the nursery', description: 'A visiting artist offers clay workshops during your usual playtime.', maxAge: 3, kind: 'positive', toddlerFocusFactors: ['creative'], choices: [
      choice('join', 'Join the workshop', 'Develop your art skills with less time for play.', { ...change({ creativity: .5, intelligence: .15 }), ...temporary({}), focusCapacity: { toddler: { work: -2 } } }),
      choice('skip', 'Keep your playtime', 'Spend the time playing with others.', change({ social: .2 })),
    ] },
    { id: 'extra_lessons', name: 'A teacher offers extra lessons', description: 'A teacher offers tutoring at the time you usually see friends.', minAge: 5, maxAge: 16, conditions: ['school'], focusFactors: ['work'], choices: [
      choice('study', 'Take the lessons', 'Study more with less time for friends.', { ...change({ intelligence: .5 }), ...temporary({}), focusCapacity: { standard: { social: -2 } } }),
      choice('decline', 'Keep your schedule', 'Keep your free time.', change({})),
    ] },
    { id: 'rehearsal_commitment', name: 'A place in the holiday show', description: 'The school director offers you a part in the holiday show, with rehearsals during study time.', minAge: 5, maxAge: 16, conditions: ['school'], focusFactors: ['social'], choices: [
      choice('perform', 'Commit to rehearsals', 'Practice performing with less time for schoolwork.', { ...change({ creativity: .5, social: .2 }), ...temporary({}), focusCapacity: { standard: { work: -2 } } }),
      choice('backstage', 'Help at one performance', 'Contribute without regular rehearsals.', change({ creativity: .2 })),
    ] },
    { id: 'demanding_project', name: 'Asked to lead a project', description: 'Your manager asks you to rescue a delayed project, with meetings that would cut into family time.', minAge: 18, conditions: ['employed'], focusFactors: ['work'], choices: [
      choice('lead', 'Lead the project', 'Build skills with less time for family.', { ...change({ intelligence: .4, social: .2 }), ...temporary({ stability: -.2 }), focusCapacity: { standard: { family: -2 } } }),
      choice('share', 'Share the workload', 'Develop your skills with a lighter commitment.', change({ intelligence: .2 })),
    ] },
    { id: 'disrupted_sleep', name: 'Construction outside your window', description: 'Early construction noise keeps your whole household awake.', minAge: 5, baseChance: .012, kind: 'negative', household: true, statFactors: [low('lifestyle')], ...temporary({ health: -.3 }), subjectChanges: { health: -.15 }, focusCapacity: { standard: { work: -2 } } },
    { id: 'relative_needs_help', name: 'A relative needs help after surgery', description: 'A relative recovering from surgery asks for regular help during your usual working hours.', minAge: 18, focusFactors: ['family'], choices: [
      choice('help', 'Help regularly', 'Support your relative with less time for work.', { ...change({ social: .4 }), ...temporary({}), focusCapacity: { standard: { work: -2 } } }),
      choice('arrange', 'Arrange other support', 'Find help while keeping your routine.', change({ social: .15 })),
    ] },
  ]),
  ...group('Early years', { minAge: 0, maxAge: 2, baseChance: .025, kind: 'positive' }, [
    { id: 'first_words', name: 'Word games with a relative', description: 'You pick up a visiting relative’s word games quickly, and visits become fun back-and-forth play.', statFactors: [high('intelligence')], ...change({ social: .2 }) },
    { id: 'wobbly_steps', name: 'Exploring a play tunnel', description: 'You crawl through a play tunnel and figure out how to reach the toys hidden inside.', statFactors: [high('strength')], ...change({ intelligence: .2 }) },
    { id: 'bedtime_stories', name: 'A clever relative visits', description: 'A clever relative starts visiting regularly, reading picture books and teaching you little naming games.', ...change({ intelligence: .2 }) },
    { id: 'musical_baby', name: 'A musician develops your rhythms', description: 'You invent playful rhythms during a visiting musician\'s playgroup session, and they spend extra time helping you build on your ideas with songs and rattles.', statFactors: [high('creativity')], ...change({}) },
    { id: 'gentle_playgroup', name: 'An invitation to baby group', description: 'A neighbor invites your caregiver to a small baby group, giving you new children to play beside.', ...change({ social: .2 }) },
    { id: 'baby_cold', name: 'A cold interrupts feeding and sleep', description: 'You catch a cold at a playgroup gathering, and a blocked nose makes feeding and sleep uncomfortable.', kind: 'negative', statFactors: [low('health')], ...temporary({}) },
    { id: 'teething', name: 'A noisy building repair', description: 'Weeks of drilling at home leave the whole family worn out.', statFactors: [low('lifestyle')], kind: 'negative', household: true, ...temporary({ stability: -.4 }), subjectChanges: { health: -.15 } },
    { id: 'sleepless_baby', name: 'A broken nursery fan', description: 'The nursery fan breaks in a heatwave, and you sleep badly for weeks.', kind: 'negative', statFactors: [low('lifestyle')], ...temporary({ health: -.3 }) },
    { id: 'sensory_discovery', name: 'A handmade discovery blanket', description: 'A family friend gives you a blanket full of flaps and hidden pictures to explore.', ...change({ creativity: .25, intelligence: .2 }) },
    { id: 'baby_tumble', name: 'A bump against the cot', description: 'You try to push yourself up, slip, and bump your head on the cot.', kind: 'negative', statFactors: [low('strength')], ...temporary({ health: -.15 }) },
    { id: 'soothing_routine', name: 'A trusted babysitter steps in', description: 'A familiar babysitter gives you calm, patient care during a hectic stretch at home.', ...temporary({ stability: .3 }, 2) },
    { id: 'copycat_game', name: 'A puppet show just for you', description: 'An older cousin puts on silly puppet shows for you during visits.', ...change({ social: .3, creativity: .2 }) },
  ]),
  ...group('Growing up', { minAge: 2, maxAge: 12, baseChance: .011, kind: 'positive' }, [
    { id: 'treehouse', name: 'A backyard invention', description: 'A neighbor likes your playhouse design and helps you build it from cardboard.', schoolFocusFactors: ['extracurricular'], focusFactors: ['self'], toddlerFocusFactors: ['creative'], statFactors: [high('creativity')], ...change({ intelligence: .2 }) },
    { id: 'learning_bike', name: 'Invited on a neighborhood ride', description: 'Older kids invite you on a bike ride and keep you company the whole way.', schoolFocusFactors: ['sports'], minAge: 5, focusFactors: ['self'], statFactors: [high('strength')], ...change({ social: .2 }) },
    { id: 'playground_fall', name: 'A playground fall', description: 'You lose your grip on the playground equipment and fall, leaving a small scar.', kind: 'negative', statFactors: [low('strength')], focusFactors: ['social'], toddlerFocusFactors: ['work'], ...change({ attractiveness: -.1 }), years: 1, focusCapacity: { toddler: { work: -2 }, standard: { self: -2, sports: -1 } } },
    { id: 'lost_toy', name: 'A favorite toy is lost', description: 'Your favorite toy gets lost on an outing, and no other game feels right for weeks.', kind: 'negative', statFactors: [low('stability')], ...temporary({ creativity: -.2 }) },
    { id: 'child_library', name: 'A storyteller visits the library', description: 'A visiting storyteller asks you to invent an ending and acts it out with puppets.', schoolFocusFactors: ['extracurricular'], focusFactors: ['self'], toddlerFocusFactors: ['creative'], statFactors: [high('intelligence')], ...change({ creativity: .2 }) },
    { id: 'school_play', name: 'A part in the play', description: 'You are offered a small part in a community performance.', minAge: 3, conditions: ['schoolAge'], focusFactors: ['social'], choices: [choice('perform', 'Take the part', 'The stage stretches your confidence, but rehearsals feel stressful.', { ...change({ social: .4, creativity: .3 }), ...temporary({}) }), choice('backstage', 'Help backstage', 'You find a quieter way to contribute.', change({ creativity: .3, intelligence: .2 }))] },
    { id: 'child_pet', name: 'A neighbor needs a pet sitter', description: 'A neighbor asks whether you would like to help care for their pet.', minAge: 3, conditions: ['schoolAge'], focusFactors: ['family'], choices: [choice('help', 'Help with the pet', 'The routine teaches patience and brings a new connection.', change({ social: .25 })), choice('decline', 'Keep your own time', 'You put the spare time into an imaginative hobby.', change({ creativity: .25 }))] },
    { id: 'birthday_left_out', name: 'An invitation never comes', description: 'Being left out of a birthday gathering stings.', kind: 'negative', focusFactors: ['social'], toddlerFocusFactors: ['work'], statFactors: [low('social')], ...temporary({}) },
    { id: 'child_kindness', name: 'A new child joins your game', description: 'A child who has just moved nearby asks to join your game, and the afternoon starts a friendship.', focusFactors: ['social'], toddlerFocusFactors: ['work'], ...change({ social: .2 }) },
    { id: 'child_argument', name: 'A game turns into an argument', description: 'A game’s rules feel unfair, and you lose your temper.', minAge: 3, conditions: ['schoolAge'], kind: 'negative', focusFactors: ['social'], statFactors: [low('stability')], choices: [choice('listen', 'Hear everyone out', 'It takes effort to settle down and find common ground.', change({ social: .3 })), choice('leave', 'Leave the game', 'You invent a new game on your own instead.', change({ creativity: .25 }))] },
    { id: 'family_outing', name: 'A surprise picnic', description: 'Your family packs a surprise picnic and takes you to watch boats on the river.', focusFactors: ['family'], ...change({}) },
    { id: 'child_art', name: 'Your art goes on display', description: 'The local library displays your picture, and visitors stop to ask you about it.', schoolFocusFactors: ['extracurricular'], statFactors: [high('creativity')], focusFactors: ['self'], toddlerFocusFactors: ['creative'], ...change({ social: .2 }) },
  ]),
  ...group('School', { minAge: 5, maxAge: 17, conditions: ['school'], baseChance: .009, kind: 'positive' }, [
    { id: 'good_grades', name: 'An excellent report card', description: 'Your teacher reads out your strong results, and classmates invite you to celebrate with them.', statFactors: [high('intelligence')], focusFactors: ['work'], ...change({ social: .2 }) },
    { id: 'poor_grades', name: 'A difficult report card', description: 'Your report card arrives with failed assignments and a request for a meeting with your caregiver.', kind: 'negative', statFactors: [low('intelligence')], neglectFactors: ['work'], ...temporary({}) },
    { id: 'science_prize', name: 'A prize at the science fair', description: 'Judges award your experiment a prize and ask you to demonstrate it to visiting families.', statFactors: [high('intelligence'), high('creativity')], focusFactors: ['work'], ...change({ social: .2 }) },
    { id: 'reading_award', name: 'A reading prize at assembly', description: 'Your teacher presents you with a reading prize at assembly and praises the effort you put in.', statFactors: [high('intelligence')], focusFactors: ['work'], ...change({}) },
    { id: 'school_team', name: 'A place on the school team', description: 'A coach asks you to try out for the team.', statFactors: [high('strength')], choices: [choice('join', 'Join the team', 'Regular training keeps you fit and among teammates.', change({ health: .2, social: .15 })), choice('skip', 'Keep time for studying', 'You spend the extra time on a subject you enjoy.', change({ intelligence: .3 }))] },
    { id: 'test_anxiety', name: 'Panic during a surprise test', description: 'You panic during a surprise test, and the worry keeps hurting your concentration.', kind: 'negative', statFactors: [low('stability')], focusFactors: ['work'], ...temporary({ intelligence: -.3 }) },
    { id: 'group_project', name: 'A group project needs a plan', description: 'Your group can’t agree how to split up a history project.', focusFactors: ['social'], choices: [choice('lead', 'Bring the group together', 'Organizing everyone gives your social skills a workout.', change({ social: .45 })), choice('research', 'Focus on the research', 'You learn more about the subject while others coordinate.', change({ intelligence: .35 }))] },
    { id: 'school_bullying', name: 'A classmate keeps picking on you', description: 'Repeated unkind comments make school feel harder.', kind: 'negative', choices: [choice('support', 'Tell a trusted adult', 'You get support, though the experience still takes time to process.', { ...change({ stability: .25 }), ...temporary({ social: -.2 }) }), choice('friends', 'Ask friends to stand with you', 'Leaning on friends builds connection while you work through the stress.', { ...change({ social: .35 }), ...temporary({ stability: -.2 }) })] },
    { id: 'spelling_final', name: 'A spelling final', description: 'You qualify for a school competition and discover how far practice can take you.', statFactors: [high('intelligence')], focusFactors: ['work'], ...change({ social: .1 }) },
    { id: 'school_music', name: 'Asked to join the school concert', description: 'The music teacher hears you practicing and invites you to rehearse with the concert group.', schoolFocusFactors: ['extracurricular'], statFactors: [high('creativity')], focusFactors: ['self'], ...change({ social: .2 }) },
    { id: 'missed_homework', name: 'Misread homework instructions', description: 'After leaving your homework until the last minute, you misunderstand the submission instructions and miss the deadline. Explaining the mistake in class leaves you unsettled.', kind: 'negative', neglectFactors: ['work'], statFactors: [low('intelligence')], ...temporary({}) },
    { id: 'study_buddy', name: 'A classmate offers to study together', description: 'A classmate invites you to weekly study sessions where you explain tricky problems to each other.', focusFactors: ['social', 'work'], ...change({ intelligence: .2, social: .1 }) },
    { id: 'school_speech', name: 'An unexpected speech', description: 'You are asked to say a few words in front of your class.', statFactors: [high('social')], choices: [choice('speak', 'Give it a try', 'Preparing the talk makes you organize your ideas.', change({ intelligence: .25 })), choice('written', 'Offer a written piece', 'You express your thoughts in a form that suits you.', change({ creativity: .35 }))] },
    { id: 'school_exchange', name: 'A visiting student joins your class', description: 'Your teacher pairs you with a visiting student, who shares stories and games from home.', focusFactors: ['social'], ...change({ social: .3, intelligence: .2 }) },
    { id: 'school_mistake', name: 'A wrong answer shakes your confidence', description: 'Classmates laugh at a wrong answer, and you stop speaking up in class.', kind: 'negative', statFactors: [low('stability')], ...temporary({ social: -.3 }) },
    { id: 'teacher_feedback', name: 'A teacher stays after class', description: 'A teacher stays after class to help you rework a project that went wrong.', focusFactors: ['work'], choices: [choice('revise', 'Try another draft', 'Working through the feedback develops your understanding.', change({ intelligence: .4 })), choice('newidea', 'Start a fresh idea', 'A different approach gets your imagination moving.', change({ creativity: .3 }))] },
  ]),
  ...group('Teen years', { minAge: 13, maxAge: 17, baseChance: .009, kind: 'neutral' }, [
    { id: 'peer_drinking', name: 'Pressure to drink', description: 'At a party, a friend pressures you to drink with the group.', focusFactors: ['social'], statFactors: [low('stability')], choices: [choice('drink', 'Go along with it', 'You feel included, but the decision has a cost.', change({ social: 1, intelligence: -1, health: -.3 })), choice('decline', 'Say no and stay', 'Holding your boundary feels steady, even if the moment is awkward.', change({ social: -.2 }))] },
    { id: 'skip_class', name: 'A plan to skip class', description: 'Friends suggest spending the afternoon away from school.', focusFactors: ['social'], neglectFactors: ['work'], choices: [choice('skip', 'Join them', 'You bond over the adventure and miss useful lessons.', change({ social: .5, intelligence: -.4 })), choice('attend', 'Stay for class', 'You learn something worthwhile, but miss the shared joke.', change({ intelligence: .35, social: -.15 }))] },
    { id: 'teen_crush', name: 'Your crush sits beside you', description: 'The person you like takes the empty seat beside you at a gathering, giving you a chance to talk.', focusFactors: ['social'], statFactors: [high('attractiveness')], choices: [choice('talk', 'Start a conversation', 'Making the effort builds confidence and brings some nerves.', { ...change({ social: .45 }), ...temporary({}) }), choice('private', 'Keep it to yourself', 'You channel the feeling into something creative.', change({ creativity: .3 }))] },
    { id: 'teen_rumor', name: 'A rumor spreads', description: 'Someone invents a story about who you are dating and shares it around your friend group.', kind: 'negative', focusFactors: ['social'], ...temporary({ stability: -.3 }) },
    { id: 'online_dare', name: 'A dare puts you under pressure', description: 'A group pressures you to try a risky stunt for the camera.', focusFactors: ['social'], statFactors: [low('stability')], choices: [choice('attempt', 'Attempt the dare', 'The attention comes with a painful lesson.', change({ social: .5, health: -.7, strength: -.3 })), choice('refuse', 'Suggest a safer idea', 'Your alternative wins fewer cheers but leaves you feeling more grounded.', change({ creativity: .3, social: -.1 }))] },
    { id: 'teen_style', name: 'A friend offers a makeover', description: 'A friend who customizes clothes brings a bag of outfits and offers to help you try a different look.', focusFactors: ['self'], choices: [choice('bold', 'Try something bold', 'The new look attracts attention.', change({ attractiveness: .4 })), choice('comfortable', 'Choose what feels comfortable', 'You and your friend restyle old clothes together.', change({ creativity: .25, social: .1 }))] },
    { id: 'teen_club', name: 'Invited to a costume-making club', description: 'A classmate invites you to a costume-making club where others share your unusual ideas.', focusFactors: ['social'], kind: 'positive', ...change({ social: .2, creativity: .15 }) },
    { id: 'teen_body_image', name: 'An unkind photo comparison', description: 'Someone posts your photo beside an edited image and makes fun of the difference in a group chat.', kind: 'negative', statFactors: [low('attractiveness')], focusFactors: ['social'], ...temporary({ stability: -.6, social: -.3 }) },
    { id: 'teen_volunteer', name: 'A weekend volunteering offer', description: 'A relative asks you to help at a food bank this weekend.', focusFactors: ['family'], choices: [choice('volunteer', 'Spend the weekend helping', 'Meeting people through shared work broadens your world.', change({ social: .35, strength: .15 })), choice('recharge', 'Keep a quiet weekend', 'Rest and long walks leave you healthier.', change({ health: .25 }))] },
    { id: 'teen_talent', name: 'A sound engineer offers lessons', description: 'A sound engineer notices your creative experiments and offers to teach you how recording equipment works.', schoolFocusFactors: ['extracurricular'], kind: 'positive', focusFactors: ['self'], statFactors: [high('creativity')], ...change({ intelligence: .3 }) },
  ]),
  ...group('College', { minAge: 18, conditions: ['college'], baseChance: .012, kind: 'positive' }, [
    { id: 'college_honors', name: 'Academic honors', description: 'The college invites you to an honors reception, where lecturers introduce you to other students.', statFactors: [high('intelligence')], focusFactors: ['work'], ...change({ social: .25 }) },
    { id: 'college_research', name: 'A research invitation', description: 'A lecturer invites you to help interview residents for a research project beyond the syllabus.', statFactors: [high('intelligence')], focusFactors: ['work'], choices: [choice('research', 'Join the project', 'Interviewing residents teaches you to ask better questions.', change({ creativity: .3 })), choice('balance', 'Keep your current schedule', 'You protect time for yourself and your friends.', change({ social: .15 }))] },
    { id: 'college_exam_failure', name: 'An exam goes badly', description: 'Your exam result falls below the pass mark, and the college schedules a resit.', kind: 'negative', statFactors: [low('intelligence')], neglectFactors: ['work'], ...temporary({}) },
    { id: 'college_roommate', name: 'A roommate disagreement', description: 'You have trouble explaining your need for quiet to your roommate. Unclear requests and frustrated replies turn the guest schedule into a disagreement.', kind: 'negative', statFactors: [low('social')], choices: [choice('discuss', 'Talk through the problem', 'An uncomfortable conversation improves your ability to work with others.', change({})), choice('space', 'Spend more time elsewhere', 'The distance brings relief but weakens the connection.', change({}))] },
    { id: 'college_society', name: 'A society welcomes you', description: 'A campus society invites you to its welcome meal and saves you a seat with the regulars.', focusFactors: ['social'], ...change({ social: .2 }) },
    { id: 'college_presentation', name: 'A presentation wins a showcase place', description: 'A lecturer selects your presentation for a campus showcase and helps you turn it into an exhibit.', statFactors: [high('social'), high('intelligence')], focusFactors: ['work'], ...change({ creativity: .2 }) },
    { id: 'college_all_nighter', name: 'The deadline is tomorrow', description: 'An unfinished assignment tempts you to work through the night.', kind: 'neutral', neglectFactors: ['work'], choices: [choice('push', 'Work through the night', 'You learn under pressure but pay for it physically.', change({ intelligence: .4, health: -.5 })), choice('rest', 'Rest and submit what you have', 'You protect your health while accepting a disappointing result.', change({ health: .2 }))] },
    { id: 'college_exhibition', name: 'A campus exhibition', description: 'The student gallery selects your work for an exhibition, and visitors stop to discuss it with you.', focusFactors: ['self'], statFactors: [high('creativity')], ...change({ social: .1 }) },
    { id: 'college_homesick', name: 'A trip home is cancelled', description: 'Your cheap bus home is cancelled and you can’t afford another, so you miss the visit.', kind: 'negative', statFactors: [low('lifestyle')], ...temporary({ social: -.3 }) },
    { id: 'college_peer_support', name: 'A peer mentor checks in', description: 'A student mentor invites you for a private check-in and helps you talk through a difficult term.', focusFactors: ['social'], ...temporary({ stability: .3 }, 2) },
  ]),
  ...group('Adult life', { minAge: 18, baseChance: .008, kind: 'negative' }, [
    { id: 'financial_scam', name: 'A fake rental listing', description: 'A convincing rental listing turns out to be fake, leaving you shaken after trusting the supposed owner.', statFactors: [low('intelligence')], ...temporary({ stability: -.4 }, 2, -1) },
    { id: 'investment_pitch', name: 'A too-good offer', description: 'An acquaintance pushes you to join a business scheme before you can check the details.', focusFactors: ['social'], statFactors: [low('intelligence')], kind: 'neutral', choices: [choice('accept', 'Take the chance', 'The scheme collapses, but you stay part of the group.', change({ stability: -.4, social: .2 })), choice('check', 'Ask questions and walk away', 'Your questions annoy the group, who stop inviting you.', change({ social: -.15 }))] },
    { id: 'identity_mixup', name: 'Mistaken for someone else', description: 'An official letter accuses you of someone else\'s unpaid obligation, and repeated calls are needed to correct it.', ...temporary({}, 1, -1) },
    { id: 'smart_purchase', name: 'A housing offer comes through', description: 'A housing application you carefully compared and checked is accepted, easing a long-running worry.', kind: 'positive', statFactors: [high('intelligence')], focusFactors: ['self'], ...temporary({ stability: .2 }, 2, 1) },
    { id: 'impulse_purchase', name: 'A pushy sales demonstration', description: 'A pushy salesperson talks you into equipment you don’t need, and undoing it takes weeks.', statFactors: [low('stability')], ...temporary({ intelligence: -.2 }, 2, -1) },
    { id: 'rash_move', name: 'Tempted by a sudden move', description: 'An acquaintance offers a room in another town, and you’re tempted to move right away.', statFactors: [low('stability')], kind: 'neutral', choices: [choice('rush', 'Act on the impulse', 'The change brings novelty and a costly period of upheaval.', { ...change({ creativity: .4 }), ...temporary({}, 2, -1) }), choice('pause', 'Talk it through first', 'Sharing the feeling helps you choose your next steps more calmly.', change({ social: .2 }))] },
    { id: 'public_outburst', name: 'An argument at the checkout', description: 'A dispute over your place in line ends with you shouting in front of people you know.', statFactors: [low('stability')], focusFactors: ['social'], ...temporary({ social: -.4 }, 2) },
    { id: 'reckless_night', name: 'A night gets out of hand', description: 'A night of heavy drinking with friends ends with you thrown out after an argument.', statFactors: [low('stability')], focusFactors: ['social'], ...temporary({ health: -.7, social: -.5 }) },
    { id: 'community_project', name: 'A neighborhood repair day', description: 'Neighbors are rebuilding a neglected community garden and ask you to help with construction or the layout.', kind: 'neutral', focusFactors: ['social'], choices: [choice('build', 'Help with the practical work', 'Working together strengthens you and builds local connections.', change({ strength: .3, social: .25 })), choice('design', 'Help with the ideas', 'A thoughtful contribution gives your imagination a purpose.', change({ creativity: .35, intelligence: .15 }))] },
    { id: 'adult_class', name: 'Free places at an evening class', description: 'The community center opens free places in electronics repair and pottery classes.', kind: 'neutral', focusFactors: ['self'], choices: [choice('technical', 'Choose a practical subject', 'A new set of ideas stretches your thinking.', change({ intelligence: .4 })), choice('creative', 'Choose a creative subject', 'Making things gives you a new outlet.', change({ creativity: .4 }))] },
    { id: 'lost_valuables', name: 'Your bag disappears', description: 'Your bag disappears from a busy cafe, taking a keepsake you cannot replace.', ...temporary({}, 1, -1) },
    { id: 'practical_solution', name: 'A repair cafe needs your help', description: 'A repair-cafe volunteer asks you to help fix a broken lamp, and you invent a new part.', kind: 'positive', statFactors: [high('intelligence')], focusFactors: ['self'], ...change({ creativity: .25 }) },
    { id: 'neighborhood_dispute', name: 'A dispute next door', description: 'A neighbor leaves belongings across the shared entrance. You struggle to explain the problem clearly, and frustrated exchanges turn it into an ongoing dispute.', statFactors: [low('social')], choices: [choice('talk', 'Find a compromise', 'Listening takes effort but develops your people skills.', change({})), choice('distance', 'Keep your distance', 'The immediate pressure eases, while the relationship stays cool.', { ...change({}), ...temporary({}) })] },
    { id: 'unexpected_bill', name: 'A burst pipe at home', description: 'A worn pipe that your household could not afford to replace bursts at home, leaving you to arrange repairs and worry about the damage.', statFactors: [low('lifestyle')], baseChance: .007, ...temporary({}, 1, -1) },
    { id: 'adult_good_timing', name: 'A neighbor returns your lost keys', description: 'A neighbor spots your lost keys just before you need to leave and brings them to your door.', kind: 'positive', focusFactors: ['social'], ...temporary({}, 1, 1) },
  ]),
  ...group('Working life', { minAge: 18, conditions: ['employed'], baseChance: .009, kind: 'positive' }, [
    { id: 'career_recognition', name: 'A manager reads out a thank-you', description: 'Your manager reads out a message praising your work at a team meeting.', focusFactors: ['work'], statFactors: [high('intelligence')], ...temporary({}, 2, 1) },
    { id: 'work_friend', name: 'A colleague takes you under their wing', description: 'An experienced colleague starts inviting you to lunch, sharing useful techniques and helping you settle in.', focusFactors: ['social'], statFactors: [high('social')], ...change({ intelligence: .2 }) },
    { id: 'work_error', name: 'A mistake reaches a customer', description: 'A customer spots an error in your work and sends it back, with your manager copied into the complaint.', kind: 'negative', statFactors: [low('intelligence')], neglectFactors: ['work'], ...temporary({}) },
    { id: 'work_conflict', name: 'A tense meeting', description: 'When a missed deadline comes up at a meeting, you struggle to explain your role calmly. Misunderstandings and frustrated replies turn the discussion into a personal argument.', kind: 'negative', statFactors: [low('social'), low('stability')], choices: [choice('listen', 'Ask for a calmer conversation', 'Working through it improves your ability to handle disagreement.', change({})), choice('defend', 'Push your point harder', 'You make yourself heard but strain the relationship.', change({}))] },
    { id: 'overtime_offer', name: 'Asked to cover an absent colleague', description: 'Your manager asks you to take over an absent colleague\'s duties alongside your own work.', kind: 'neutral', focusFactors: ['work'], choices: [choice('accept', 'Take it on', 'The extra responsibility develops your understanding and adds pressure.', { ...change({ intelligence: .3, stability: -.3, health: -.2 }), years: 1, focusCapacity: { standard: { self: -2, sports: -1 } } }), choice('decline', 'Protect your balance', 'Maintaining your limits helps you feel steadier.', change({}))] },
    { id: 'work_idea', name: 'A failed system needs a workaround', description: 'A system failure stalls the team until your improvised workaround gets the work moving again.', statFactors: [high('creativity')], focusFactors: ['work'], ...change({ intelligence: .2 }), ...temporary({}, 2, 1) },
    { id: 'work_training', name: 'A specialist visits your workplace', description: 'A visiting specialist gives you hands-on training with unfamiliar equipment and answers your questions.', focusFactors: ['work'], ...change({ intelligence: .25 }) },
    { id: 'professional_network', name: 'A professional introduction', description: 'A colleague introduces you to an experienced contact who reviews your work and shares practical advice.', focusFactors: ['social'], statFactors: [high('social')], ...change({ intelligence: .2 }), ...temporary({}, 2, 1) },
    { id: 'work_overlooked', name: 'Your contribution goes unheard', description: 'You struggle to explain your contribution at a team meeting. The manager credits the most visible work without recognizing your part, leaving you discouraged.', kind: 'negative', statFactors: [low('social')], ...temporary({}, 1, -1) },
    { id: 'unsafe_lift', name: 'A strain on the job', description: 'You strain your back moving a heavy load at work and have to reduce physical duties while it heals.', kind: 'negative', conditions: ['physicalJob'], statFactors: [low('strength')], focusFactors: ['work'], ...change({ stability: -.2 }), years: 2, focusCapacity: { standard: { work: -2, self: -2, sports: -1 } } },
    { id: 'client_impression', name: 'Chosen to welcome visitors', description: 'Your manager asks you to welcome visiting clients, whose friendly response helps the conversation flow.', statFactors: [high('social')], focusFactors: ['work'], ...change({}), ...temporary({}, 1, 1) },
    { id: 'work_boundaries', name: 'After-hours calls from your manager', description: 'Your manager starts calling with work requests during evenings you had set aside for yourself.', kind: 'neutral', focusFactors: ['work'], neglectFactors: ['self'], choices: [choice('boundaries', 'Set a clearer boundary', 'A difficult conversation protects your peace.', change({ stability: .4, social: .15 })), choice('continue', 'Keep pushing this year', 'The effort stretches your skills and your wellbeing.', { ...change({ intelligence: .3 }), ...temporary({ health: -.4, stability: -.5 }) })] },
  ]),
  ...group('Family', { minAge: 18, conditions: ['children'], baseChance: .01, kind: 'positive' }, [
    { id: 'family_tradition', name: 'A family gathering at your home', description: 'Relatives organize a shared meal at your home and bring food so you can enjoy time with your children.', focusFactors: ['family'], ...change({}) },
    { id: 'child_confides', name: 'Your child opens up', description: 'Your child tells you that a friend has been excluding them and asks what they should do.', conditions: ['olderChild'], focusFactors: ['family'], choices: [choice('listen', 'Make time to listen', 'Listening closely strengthens your ability to connect.', change({ social: .4 })), choice('solve', 'Help work out a plan', 'Thinking through it together brings clarity.', change({ intelligence: .3, social: .15 }))] },
    { id: 'missed_milestone', name: 'You miss a family celebration', description: 'You miss your child’s celebration, and the photos afterward make you feel left out.', kind: 'negative', neglectFactors: ['family'], focusFactors: ['work'], ...temporary({ social: -.3 }) },
    { id: 'family_argument', name: 'An argument over family plans', description: 'A disagreement over who should arrange a family visit erupts into accusations about who makes the effort.', kind: 'negative', neglectFactors: ['family'], statFactors: [low('social')], ...temporary({}, 2) },
    { id: 'family_cooking', name: 'A relative shares a family recipe', description: 'A relative visits to teach you a family recipe, helping you improvise when an ingredient is missing.', focusFactors: ['family'], ...change({ creativity: .3 }) },
    { id: 'family_adventure', name: 'A surprise day at the coast', description: 'Relatives invite you and your children on a trip to the coast, with time to talk and explore together.', focusFactors: ['family'], ...change({ social: .1 }) },
    { id: 'parenting_doubt', name: 'Criticized as a parent', description: 'A relative criticizes your parenting, and the comment keeps eating at you.', kind: 'negative', statFactors: [low('stability')], choices: [choice('support', 'Ask someone you trust', 'Advice and reassurance help you regain your footing.', change({ social: .25 })), choice('read', 'Learn more about the problem', 'Understanding the situation helps you respond more thoughtfully.', change({ intelligence: .35 }))] },
    { id: 'child_thanks', name: 'A thank-you picture from your child', description: 'Your child gives you a drawing of a day you spent together and tells you why it mattered.', conditions: ['talkingChild'], focusFactors: ['family'], ...change({}) },
  ]),
  ...group('Social life', { minAge: 6, baseChance: .008, kind: 'positive' }, [
    { id: 'friendship', name: 'A new artist next door', description: 'You befriend a new neighbor who makes art, and you start drawing together.', focusFactors: ['social'], statFactors: [high('social')], ...change({ creativity: .2 }) },
    { id: 'conflict', name: 'A friend cancels and goes without you', description: 'A friend cancels your plans, then you learn they spent the afternoon with the same group without inviting you.', kind: 'negative', focusFactors: ['social'], ...temporary({}) },
    { id: 'social_invitation', name: 'Invited to a neighborhood gathering', description: 'A neighbor invites you to a gathering where most of the guests will be strangers.', focusFactors: ['social'], kind: 'neutral', choices: [choice('join', 'Go along', 'Meeting new people stretches your confidence.', { ...change({ social: .4 }), ...temporary({}) }), choice('quiet', 'Choose a quiet evening', 'You spend the evening on a project of your own.', change({ creativity: .25 }))] },
    { id: 'friend_reunion', name: 'An old friend returns', description: 'An old friend moves back to town and invites you to an old favorite spot.', minAge: 18, focusFactors: ['social'], ...change({ social: .15 }) },
    { id: 'social_misread', name: 'A joke lands badly', description: 'A social cue passes you by, and a joke hurts someone’s feelings.', kind: 'negative', focusFactors: ['social'], statFactors: [low('social')], ...temporary({}) },
    { id: 'trusted_friend', name: 'A friend asks you to mediate', description: 'Two friends disagree over a shared project, and one asks you to help them talk it through.', focusFactors: ['social'], statFactors: [high('social')], ...change({}) },
    { id: 'gossip_choice', name: 'A rumor worth repeating?', description: 'Someone shares a private story and waits for your reaction.', minAge: 13, focusFactors: ['social'], kind: 'neutral', choices: [choice('spread', 'Pass the story along', 'Everyone wants to hear it from you.', change({ social: .25 })), choice('private', 'Keep it private', 'You think about why people share secrets.', change({ intelligence: .2 }))] },
    { id: 'welcoming_presence', name: 'Asked to welcome a new arrival', description: 'At a community gathering, the organizer asks you to show a newcomer around and introduce them to people.', statFactors: [high('social')], focusFactors: ['social'], ...change({}) },
    { id: 'social_comparison', name: 'Left out of the group photo', description: 'A group mocks your looks and leaves you out of its photo.', kind: 'negative', statFactors: [low('attractiveness')], focusFactors: ['social'], ...temporary({ social: -.3 }) },
    { id: 'friend_repair', name: 'An apology from an old friend', description: 'A friend sends an apology for an old argument and asks to meet so you can clear the air.', focusFactors: ['social'], kind: 'neutral', choices: [choice('apologize', 'Own your part', 'A sincere conversation makes connection easier.', change({ social: .4 })), choice('space', 'Ask for more time', 'You write down what happened and see it more clearly.', change({ intelligence: .2 }))] },
  ]),
  ...group('Health and movement', { minAge: 2, baseChance: .007, kind: 'negative' }, [
    { id: 'injury', name: 'A fall on a rough path', description: 'Feeling dizzy on an outing, you stumble and scrape your face.', statFactors: [low('health')], jobFactors: { athlete: 5, dance_instructor: 3, firefighter: 2 }, ...change({ attractiveness: -.1 }), years: 2, focusCapacity: { toddler: { work: -2 }, standard: { self: -2, sports: -1 } } },
    { id: 'illness', name: 'A difficult infection recovery', description: 'An infection goes through your home, and you take a long time to recover.', minAge: 0, statFactors: [low('health')], ...temporary({ strength: -.3, stability: -.2 }) },
    { id: 'sports_sprain', name: 'A training sprain', description: 'You twist awkwardly in training and sprain a joint.', minAge: 18, conditions: ['sportsJob'], focusFactors: ['work'], statFactors: [low('strength')], jobFactors: { athlete: 3 }, ...change({ stability: -.2 }), years: 2, focusCapacity: { standard: { work: -2, self: -2, sports: -1 } } },
    { id: 'overtraining', name: 'A coach pushes past your limits', description: 'A coach adds extra drills despite your fatigue, and your performance drops as exhaustion builds.', minAge: 18, conditions: ['sportsJob'], focusFactors: ['work'], neglectFactors: ['self'], statFactors: [low('health')], ...temporary({ strength: -.3 }) },
    { id: 'stamina_gain', name: 'A community activity pass', description: 'A local center gives you a free pass to supervised swim sessions.', schoolFocusFactors: ['sports'], kind: 'positive', focusFactors: ['self'], toddlerFocusFactors: ['work'], ...change({ health: .2 }) },
    { id: 'healthy_stretch', name: 'Keeping up with neighborhood games', description: 'You feel well enough to keep up with the neighborhood’s outdoor games all season.', toddlerFocusFactors: ['work'], schoolFocusFactors: ['sports'], kind: 'positive', statFactors: [high('health')], focusFactors: ['self'], ...temporary({ strength: .2 }, 2) },
    { id: 'minor_strain', name: 'A heavy door catches your arm', description: 'A heavy door swings shut on your arm, leaving it sore.', statFactors: [low('strength')], ...change({}), years: 1, focusCapacity: { toddler: { work: -1 }, standard: { self: -1, sports: -1 } } },
    { id: 'health_check', name: 'A clinician spots a useful change', description: 'At a check-up, a clinician spots a bad habit and shows you how to fix it.', minAge: 18, kind: 'positive', focusFactors: ['self'], ...change({ health: .3, intelligence: .15 }) },
    { id: 'sport_triumph', name: 'A prize at a sporting event', description: 'You win recognition at a sporting event, and other participants come over to congratulate you.', minAge: 18, conditions: ['sportsJob'], kind: 'positive', statFactors: [high('strength')], focusFactors: ['work'], ...temporary({ social: .2 }, 2, 1) },
    { id: 'low_energy', name: 'A stomach bug disrupts your plans', description: 'A stomach bug leaves you exhausted and missing the activities where you usually see people.', statFactors: [low('health')], ...temporary({ strength: -.5, social: -.3 }) },
  ]),
  ...group('Inner life', { minAge: 5, baseChance: .007, kind: 'positive' }, [
    { id: 'inspiration', name: 'An inventor opens their workshop', description: 'Your questions at a public workshop lead the inventor to show you how the machines work.', schoolFocusFactors: ['extracurricular'], focusFactors: ['self'], statFactors: [high('creativity')], ...change({ intelligence: .2 }) },
    { id: 'creative_block', name: 'Your project is rejected', description: 'An organizer rejects the creative project you submitted to a community display, shaking your confidence.', schoolFocusFactors: ['extracurricular'], kind: 'negative', focusFactors: ['self'], statFactors: [low('creativity')], ...temporary({}) },
    { id: 'mentor', name: 'A maker offers to teach you', description: 'A local maker likes your project and teaches you to plan and build your own designs.', focusFactors: ['work'], ...change({ intelligence: .25, creativity: .15 }) },
    { id: 'breakthrough', name: 'A puzzle designer shares their method', description: 'You solve a puzzle quickly, and its designer shows you how puzzles are made.', minAge: 6, focusFactors: ['work'], statFactors: [high('intelligence')], ...change({ creativity: .25 }) },
    { id: 'burnout', name: 'Overwhelmed by a group workload', description: 'Teammates drop their share of a project, and weeks of late nights wear you down.', minAge: 13, kind: 'negative', focusFactors: ['work'], neglectFactors: ['self'], statFactors: [low('stability')], ...temporary({ intelligence: -.3, health: -.3 }, 2) },
    { id: 'crisis', name: 'A secret is betrayed', description: 'A friend shares something you told them in confidence, and you start avoiding people.', minAge: 13, kind: 'negative', statFactors: [low('stability')], ...temporary({ social: -.35 }, 2) },
    { id: 'grounding_habit', name: 'A counselor visits your community group', description: 'A visiting counselor teaches your community group a calming exercise and helps you try it for yourself.', focusFactors: ['self'], ...change({ stability: .2 }) },
    { id: 'creative_share', name: 'Your work is chosen for a display', description: 'A community organizer selects something you made for a public display and invites you to meet the visitors.', schoolFocusFactors: ['extracurricular'], minAge: 13, statFactors: [high('creativity')], focusFactors: ['self'], ...change({ social: .15 }) },
    { id: 'unfiltered_message', name: 'A message sent too quickly', description: 'An emotional message leaves your phone before you have thought it through.', minAge: 13, kind: 'negative', statFactors: [low('stability')], focusFactors: ['social'], ...temporary({ social: -.3 }) },
    { id: 'quiet_confidence', name: 'Helping an activity group settle in', description: 'You help a new outdoor group settle in, getting exercise and new friends.', schoolFocusFactors: ['sports'], statFactors: [high('stability')], focusFactors: ['self'], ...change({ health: .2, social: .1 }) },
  ]),
  ...group('Later years', { minAge: 60, baseChance: .012, kind: 'positive' }, [
    { id: 'elder_story', name: 'A local historian records your story', description: 'A local historian interviews you about the neighborhood and listens closely.', focusFactors: ['family'], ...change({ social: .3 }) },
    { id: 'elder_mentor', name: 'A young neighbor asks for advice', description: 'A young neighbor asks your advice on a stuck project and comes back to show it worked.', statFactors: [high('intelligence')], focusFactors: ['social'], ...change({ social: .2 }) },
    { id: 'elder_stiffness', name: 'The lift breaks again', description: 'The lift in your run-down building breaks again, and the stairs make you dread going out.', kind: 'negative', statFactors: [low('strength'), low('lifestyle')], ...temporary({ stability: -.3 }, 2) },
    { id: 'elder_recovery', name: 'Steady progress with physiotherapy', description: 'Your good health helps you get through physiotherapy, and your strength comes back.', focusFactors: ['self'], statFactors: [high('health')], ...change({ stability: .2, strength: .2 }) },
    { id: 'elder_loneliness', name: 'A regular visitor moves away', description: 'A regular visitor moves away, and you stop reaching out to anyone.', kind: 'negative', neglectFactors: ['social', 'family'], statFactors: [low('stability')], ...temporary({ social: -.3 }) },
    { id: 'elder_reunion', name: 'An invitation to an old reunion', description: 'Former neighbors invite you to a reunion and bring photographs of the years you lived nearby.', focusFactors: ['social'], ...change({ social: .15 }) },
    { id: 'elder_hobby', name: 'A place at a community workshop', description: 'The community center offers you a place in either a woodworking workshop or a local-history class.', focusFactors: ['self'], choices: [choice('make', 'Make something with your hands', 'Learning a craft renews your imagination.', change({ creativity: .4 })), choice('learn', 'Explore a subject', 'Fresh ideas keep you curious.', change({ intelligence: .4 }))] },
    { id: 'elder_fall', name: 'A fall at home', description: 'A loss of balance means slowing down while you recover.', kind: 'negative', statFactors: [low('strength'), low('health')], ...change({ attractiveness: -.3, stability: -.2 }), years: 2, focusCapacity: { standard: { self: -2, sports: -1 } } },
    { id: 'elder_perspective', name: 'Talking through an old disagreement', description: 'An old friend wants to revisit an old disagreement, and you talk it through calmly.', statFactors: [high('stability')], ...change({ social: .2 }) },
    { id: 'elder_record', name: 'Keeping a piece of your story', description: 'Your family suggests recording some of your memories.', focusFactors: ['family'], choices: [choice('write', 'Write them down', 'Putting memories into words becomes a creative project.', change({ creativity: .4, intelligence: .15 })), choice('tell', 'Share the stories together', 'An afternoon of conversation brings everyone closer.', change({ social: .35 }))] },
  ]),
  ...group('Good fortune', { minAge: 18, baseChance: .006, kind: 'positive' }, [
    { id: 'windfall', name: 'A stranger returns your wallet', description: 'A stranger finds your lost wallet and brings it back with everything still inside.', ...temporary({}, 2, 1) },
  ]),
  ...group('Early years', { minAge: 0, maxAge: 1, baseChance: .01, kind: 'positive' }, [
    { id: 'baby_hand_coordination', name: 'A toy library delivers a play kit', description: 'A toy-library volunteer brings easy-grip toys and shows your family new games to play with you.', ...change({ strength: .2, intelligence: .15 }) },
    { id: 'baby_separation_anxiety', name: 'A new sitter', description: 'With your usual caregiver away, you can’t settle with a new sitter.', kind: 'negative', statFactors: [low('stability')], ...temporary({ social: -.2 }) },
  ]),
  ...group('Growing up', { minAge: 2, maxAge: 3, baseChance: .008, kind: 'neutral' }, [
    { id: 'toddler_swim_class', name: 'A place in swimming lessons', description: 'The local pool offers you a place in supervised swimming lessons during your usual screen time.', toddlerFocusFactors: ['work'], choices: [
      choice('swim', 'Take the lessons', 'Practice swimming instead of using electronics.', { ...change({ strength: .4, health: .15 }), ...temporary({}), focusCapacity: { toddler: { social: -3 } } }),
      choice('watch', 'Watch and meet others', 'Meet other children without joining the lessons.', change({ social: .2 })),
    ] },
    { id: 'toddler_messy_paint', name: 'Invited to paint a nursery mural', description: 'A visiting artist invites you to add a picture to the nursery mural using finger paints or shape stamps.', toddlerFocusFactors: ['creative'], choices: [
      choice('experiment', 'Experiment with finger paints', 'Try new textures despite the frustration of spills.', change({ creativity: .4 })),
      choice('patterns', 'Copy shapes and patterns', 'Practice matching shapes and colors.', change({ intelligence: .25, creativity: .15 })),
    ] },
    { id: 'toddler_new_playmate', name: 'A new playmate', description: 'Another child wants to use your favorite toys.', toddlerFocusFactors: ['work'], choices: [
      choice('share', 'Take turns', 'Practice sharing even when waiting is frustrating.', change({ social: .4 })),
      choice('separate', 'Play separately', 'You build something new with your own toys.', change({ creativity: .25 })),
    ] },
    { id: 'toddler_nursery_days', name: 'A nursery place opens up', description: 'A local nursery offers you longer days with its play group, which would reduce your time at home.', choices: [
      choice('full_days', 'Try full days', 'Spend more time playing with other children.', { ...change({ social: .4, strength: .2 }), ...temporary({}), focusCapacity: { toddler: { family: -3 } } }),
      choice('short_days', 'Keep shorter days', 'Meet other children while keeping time at home.', change({ social: .15 })),
    ] },
    { id: 'toddler_sore_fingers', name: 'Fingers caught in a drawer', description: 'You catch your fingers in a drawer, and they’re too sore for drawing for a while.', kind: 'negative', toddlerFocusFactors: ['creative'], ...temporary({ health: -.2 }), focusCapacity: { toddler: { creative: -3 } } },
    { id: 'toddler_puzzle_box', name: 'A puzzle box from a neighbor', description: 'A neighbor gives you a handmade puzzle box, but one stubborn piece refuses to fit.', toddlerFocusFactors: ['creative'], choices: [
      choice('persist', 'Keep trying alone', 'Solve more of the puzzle through frustrating trial and error.', change({ intelligence: .35 })),
      choice('ask', 'Ask someone to help', 'Solve the puzzle together.', change({ intelligence: .2, social: .15 })),
    ] },
  ]),
  ...group('School', { minAge: 5, maxAge: 12, conditions: ['school'], baseChance: .006, kind: 'neutral' }, [
    { id: 'school_garden', name: 'School garden', description: 'The school garden needs a planting crew and a design.', choices: [
      choice('plant', 'Join the planting crew', 'Work outdoors during your usual free time.', { ...change({ strength: .3, health: .2 }), ...temporary({}), focusCapacity: { standard: { self: -2, sports: -1 } } }),
      choice('design', 'Design the planting plan', 'Plan where the plants should grow.', change({ intelligence: .25, creativity: .2 })),
    ] },
    { id: 'school_friend_moves', name: 'A friend moves away', description: 'A close friend leaves your school.', kind: 'negative', focusFactors: ['social'], ...temporary({ social: -.4, stability: -.3 }, 2) },
    { id: 'school_lost_project', name: 'A lost school project', description: 'Your finished project disappears before the deadline.', kind: 'negative', focusFactors: ['work'], choices: [
      choice('rebuild', 'Rebuild it quickly', 'Repeat the work under pressure.', { ...change({ intelligence: .35 }), ...temporary({}) }),
      choice('explain', 'Explain what happened', 'Ask for help and accept an incomplete result.', change({ social: .2, intelligence: -.15 })),
    ] },
    { id: 'school_class_representative', name: 'Class representative', description: 'Your class needs someone to speak at school meetings.', focusFactors: ['social'], choices: [
      choice('stand', 'Stand for the role', 'Practice speaking while meetings reduce family time.', { ...change({ social: .45 }), ...temporary({}), focusCapacity: { standard: { family: -2 } } }),
      choice('poster', 'Design a campaign poster', 'Help a classmate communicate their ideas.', change({ creativity: .3, social: .1 })),
    ] },
  ]),
  ...group('Teen years', { minAge: 13, maxAge: 16, baseChance: .006, kind: 'neutral' }, [
    { id: 'teen_answer_leak', name: 'Leaked test answers', description: 'A classmate offers you the answers before a test.', focusFactors: ['social'], choices: [
      choice('refuse', 'Refuse the answers', 'Keep your own work, despite pressure from classmates.', change({ social: -.2 })),
      choice('copy', 'Use the answers', 'Fit in with the group while skipping the learning.', change({ social: .25, intelligence: -.4 })),
    ] },
    { id: 'teen_band_disagreement', name: 'An invitation to perform divides the band', description: 'Friends invite you to perform with their band at a school show, but disagree about which song to play.', schoolFocusFactors: ['extracurricular'], focusFactors: ['self'], statFactors: [high('creativity')], choices: [
      choice('compromise', 'Work on a compromise', 'Combine ideas through stressful rehearsals.', { ...change({ social: .2 }), ...temporary({}) }),
      choice('solo', 'Make music alone', 'Hours of solo practice sharpen your technique.', change({ intelligence: .2 })),
    ] },
    { id: 'teen_group_chat', name: 'An overwhelming group chat', description: 'Constant messages interrupt your downtime.', focusFactors: ['social'], kind: 'negative', choices: [
      choice('mute', 'Mute the chat', 'Quiet evenings let you rest properly.', change({ health: .25 })),
      choice('reply', 'Keep replying', 'Stay involved while the interruptions continue.', { ...change({ social: .3 }), ...temporary({}) }),
    ] },
    { id: 'teen_first_aid', name: 'A first-aid course at the fire station', description: 'The fire station offers a first-aid course during your free afternoons.', focusFactors: ['self'], choices: [
      choice('train', 'Take the course', 'Learn practical skills during your usual personal time.', { ...change({ intelligence: .35, health: .25 }), ...temporary({}), focusCapacity: { standard: { self: -2, sports: -1 } } }),
      choice('decline', 'Keep the afternoons free', 'Protect time to rest.', change({})),
    ] },
  ]),
  ...group('Everyday life', { minAge: 18, maxAge: 59, baseChance: .007, kind: 'neutral' }, [
    { id: 'college_noisy_housing', name: 'Noisy student housing', description: 'Noise carries through your cheap student housing, ruining your study and sleep.', statFactors: [low('lifestyle')], conditions: ['college'], kind: 'negative', ...temporary({ intelligence: -.25, stability: -.35 }) },
    { id: 'college_field_study', name: 'Field study offer', description: 'A field study placement would take you away from home.', conditions: ['college'], focusFactors: ['work'], choices: [
      choice('travel', 'Take the placement', 'Learn through fieldwork while spending less time with family.', { ...change({ intelligence: .45, strength: .2 }), ...temporary({}), focusCapacity: { standard: { family: -3 } } }),
      choice('local', 'Research locally', 'Study the same topic close to home.', change({ intelligence: .25, creativity: .1 })),
    ] },
    { id: 'work_commute_disrupted', name: 'Your usual route closes', description: 'Repairs close your route to work, and the long detour eats into your day.', statFactors: [low('lifestyle')], conditions: ['employed'], kind: 'negative', ...temporary({}), focusCapacity: { standard: { work: -1 } } },
    { id: 'community_kitchen', name: 'Community kitchen', description: 'A community kitchen needs organizers and cooks.', focusFactors: ['social'], choices: [
      choice('organize', 'Organize the shifts', 'Coordinate volunteers while giving up some family time.', { ...change({ social: .4, strength: .2 }), ...temporary({}), focusCapacity: { standard: { family: -2 } } }),
      choice('cook', 'Learn to cook there', 'Practice cooking without a regular commitment.', change({ health: .25, intelligence: .15 })),
    ] },
  ]),
  ...group('Later years', { minAge: 60, maxAge: 83, baseChance: .008, kind: 'neutral' }, [
    { id: 'elder_safer_home', name: 'Volunteers make your home safer', description: 'A volunteer team installs brighter lights and clears awkward walkways, making it easier to move around your home.', kind: 'positive', ...temporary({ health: .3, strength: .15 }, 2) },
    { id: 'elder_walking_group', name: 'Walking group', description: 'A regular walking group meets during family visiting time.', focusFactors: ['self'], choices: [
      choice('regular', 'Join the regular walks', 'Build a routine with the group.', { ...change({ strength: .3, health: .2 }), ...temporary({}), focusCapacity: { standard: { family: -2 } } }),
      choice('occasional', 'Walk when you can', 'Stay active without a fixed schedule.', change({ health: .15, social: .1 })),
    ] },
    { id: 'elder_photo_archive', name: 'A box of family photographs arrives', description: 'A relative brings you a box of old family photographs and asks for help identifying and preserving them.', focusFactors: ['family'], choices: [
      choice('digitize', 'Create a digital archive', 'Learn new tools while spending less time out with friends.', { ...change({ intelligence: .3, creativity: .35 }), ...temporary({}), focusCapacity: { standard: { social: -2 } } }),
      choice('gather', 'Invite people to identify them', 'Share the work and the memories.', change({ social: .3 })),
    ] },
    { id: 'elder_heatwave', name: 'A heatwave', description: 'A heatwave leaves you weak and unwell, and you can barely sleep or go out.', kind: 'negative', statFactors: [low('health')], ...temporary({ stability: -.2 }), focusCapacity: { standard: { social: -1 } } },
  ]),
  ...group('Time commitments', { baseChance: .006, kind: 'neutral' }, [
    { id: 'school_catch_up_sessions', name: 'Required catch-up sessions', description: 'Your teacher sets catch-up sessions after unfinished assignments, taking study time next year.', minAge: 5, maxAge: 16, conditions: ['school', 'poorSchoolGrade'], focusMinimums: { standard: { work: 2 } }, years: 1 },
    { id: 'family_recovery_visits', name: 'A relative needs recovery visits', description: 'A relative comes home from surgery, and you take turns bringing meals.', minAge: 18, maxAge: 83, focusMinimums: { standard: { family: 1 } }, years: 1 },
    { id: 'toddler_rest_schedule', name: 'A prescribed rest schedule', description: 'After an exhausting illness, a doctor asks your caregivers to protect a daily rest period while you recover.', minAge: 2, maxAge: 3, focusMinimums: { toddler: { self: 1 } }, years: 1 },
    { id: 'school_quiet_study_room', name: 'A quiet room for studying', description: 'The library gives you a regular quiet room for studying.', minAge: 5, maxAge: 16, conditions: ['school'], kind: 'positive', focusCapacity: { standard: { work: 1 } }, years: 1 },
    { id: 'family_shared_errands', name: 'A relative shares the errands', description: 'A relative offers to share your errands, freeing up family time.', minAge: 18, maxAge: 83, kind: 'positive', focusCapacity: { standard: { family: 1 } }, years: 1 },
  ]),
  ...group('School activities', { minAge: 5, maxAge: 17, conditions: ['school'], baseChance: .008, minFocus: 1, kind: 'positive' }, [
    { id: 'school_sports_injury', name: 'An accident at practice', description: 'You hit your face during sports practice and are left with a small scar.', activityFocus: 'sports', kind: 'negative', ...change({ attractiveness: -.3 }) },
    { id: 'sports_teammate_invite', name: 'An invitation after practice', description: 'A teammate invites you to hang out with the group after practice.', activityFocus: 'sports', ...change({ social: .2 }) },
    { id: 'study_headache', name: 'Headaches interrupt your studies', description: 'Long study sessions give you headaches, and you need time to recover next year.', activityFocus: 'work', minFocus: 3, baseChance: .01, kind: 'negative', focusPoints: -1, years: 1 },
    { id: 'teacher_study_feedback', name: 'A teacher reviews your extra work', description: 'A teacher notices your extra work and explains a hard topic until it clicks.', activityFocus: 'work', ...change({ intelligence: .2 }) },
    { id: 'school_activity_showcase', name: 'Invited to explain your activity', description: 'Your club asks you to present its work to visitors at a school open day.', activityFocus: 'extracurricular', ...change({ social: .2 }) },
    { id: 'club_deadline_pressure', name: 'An activity deadline moves forward', description: 'Your club moves an event forward, adding extra practice sessions next year.', activityFocus: 'extracurricular', kind: 'negative', focusPoints: -1, years: 1 },
    { id: 'school_friends_outing', name: 'Friends invite you on an outing', description: 'Friends include you in a weekend outing, and shared games and conversation bring you closer.', activityFocus: 'social', ...change({ social: .2 }) },
    { id: 'family_recipe_lesson', name: 'A relative teaches you a family recipe', description: 'A relative teaches you a family recipe and lets you invent your own twist.', activityFocus: 'family', ...change({ creativity: .2 }) },
  ]),
  // Record 053: results at either extreme. Rolled on the earned success of a
  // current school activity: 'high' needs an A- or better and at least 1 point,
  // 'low' a D+ or worse. Odds rise toward the extreme like a stat factor. An
  // outcome never changes a stat that grades the activity (record 032).
  ...group('Activity results', { minAge: 5, maxAge: 17, conditions: ['school'], baseChance: .01 }, [
    { id: 'sports_most_valuable_player', name: 'Most valuable player', description: 'Your teammates vote you most valuable player, and younger students start copying your moves.', activityGrade: ['sports', 'high'], kind: 'positive', ...change({ social: .3 }) },
    { id: 'sports_family_in_the_stands', name: 'Your family in the stands', description: 'Your family comes to watch you win the final and talks about it for weeks.', activityGrade: ['sports', 'high'], kind: 'positive', household: true, relationship: .3 },
    { id: 'sports_dropped_from_squad', name: 'Dropped from the squad', description: 'Your coach drops you from the competition squad, and teammates stop saving you a seat on the bus.', activityGrade: ['sports', 'low'], kind: 'negative', ...change({ social: -.25 }) },
    { id: 'sports_extra_drills', name: 'Extra drills ordered', description: 'Your coach orders extra drills after your poor results, taking time next year.', maxAge: 16, activityGrade: ['sports', 'low'], kind: 'negative', focusMinimums: { standard: { sports: 2 } }, years: 1 },
    { id: 'club_regional_first_place', name: 'First place at regionals', description: 'You win first place at a regional competition, and classmates crowd around to see the trophy.', activityGrade: ['extracurricular', 'high'], kind: 'positive', ...change({ social: .3 }) },
    { id: 'club_award_framed', name: 'An award on the wall', description: 'Your family frames your club award and shows it to every visitor.', activityGrade: ['extracurricular', 'high'], kind: 'positive', household: true, relationship: .3 },
    { id: 'club_left_out', name: 'Left out of the competition', description: 'Your club leaves you out of its next competition, and the others travel without you.', activityGrade: ['extracurricular', 'low'], kind: 'negative', ...change({ social: -.25 }) },
    { id: 'club_extra_practice', name: 'Extra practice required', description: 'Your club requires extra practice after your poor results, taking time next year.', maxAge: 16, activityGrade: ['extracurricular', 'low'], kind: 'negative', focusMinimums: { standard: { extracurricular: 2 } }, years: 1 },
  ]),
  // These bands describe fictional gameplay states, not diagnoses. Everyday
  // setbacks, major disruptions, and help have different sizes and odds.
  ...group('Mental stability', { minAge: 5, maxAge: 84, minStability: 7, baseChance: .008, kind: 'positive', severity: 'minor', statFactors: [high('stability')] }, [
    { id: 'mental_newcomer_welcome', name: 'A newcomer joins your table', description: 'You help a newcomer sitting alone join the conversation.', ...change({ social: .2 }) },
    { id: 'mental_friend_mediation', name: 'Friends ask you to settle a disagreement', description: 'Two friends ask you to help settle a disagreement, and you keep it calm.', minAge: 8, baseChance: .006, ...change({ social: .2 }) },
    { id: 'mental_community_host', name: 'Asked to host the community evening', description: 'An organizer sees how calmly you handle a last-minute change and asks you to host a community evening.', minAge: 13, baseChance: .005, severity: 'moderate', ...change({ social: .45, creativity: .2 }) },
    { id: 'mental_emergency_volunteer', name: 'Coordinating help after a flood', description: 'After a flood, volunteers ask you to run a temporary meeting place, and you keep neighbors informed.', minAge: 18, minStability: 8, baseChance: .003, severity: 'major', ...change({ social: .7, intelligence: .3 }) },
  ]),
  ...group('Mental stability', { minAge: 5, maxAge: 84, maxStability: 4, baseChance: .008, kind: 'negative', severity: 'minor', statFactors: [low('stability')] }, [
    { id: 'mental_leave_gathering', name: 'Leaving a gathering early', description: 'Anxiety builds at a gathering, and you leave before the games start.', baseChance: .009, ...change({ social: -.2 }) },
    { id: 'mental_missed_meetup', name: 'A missed meeting with a friend', description: 'Too overwhelmed to answer messages, you leave a friend waiting at your planned meetup.', minAge: 13, ...change({ social: -.25 }) },
    { id: 'mental_missed_deadline', name: 'A project slips out of reach', description: 'Distress keeps you from your group project, and you miss the deadline.', minAge: 13, maxStability: 3, baseChance: .006, severity: 'moderate', ...change({ intelligence: -.35 }), focusCapacity: { standard: { work: -1 } }, years: 1 },
    { id: 'mental_inpatient_admission', name: 'An involuntary psychiatric admission', description: 'During a mental-health crisis, you are admitted to a psychiatric ward against your wishes. The long stay cuts you off from friends.', minAge: 13, maxStability: 2, baseChance: .003, severity: 'major', ...change({ social: -1.1 }), focusCapacity: { standard: { work: -2, social: -2 } }, focusMinimums: { standard: { self: 2 } }, years: 1 },
    { id: 'mental_long_withdrawal', name: 'A group moves on without you', description: 'Deep distress keeps you away from your creative group for months, and they give your place away.', minAge: 13, maxStability: 2, baseChance: .004, severity: 'major', ...change({ social: -.9, creativity: -.4 }), focusCapacity: { standard: { social: -1, work: -1 } }, years: 1 },
  ]),
  ...group('Mental stability', { minAge: 8, maxAge: 84, maxStability: 4, baseChance: .008, kind: 'positive', severity: 'minor', statFactors: [low('stability')] }, [
    { id: 'mental_friend_check_in', name: 'A friend checks in after your absence', description: 'A friend visits after you’ve been away and listens without rushing you.', ...change({ social: .15 }) },
    { id: 'mental_counseling_place', name: 'A counselor offers regular support', description: 'You ask for help, and a counselor offers regular appointments for the coming year.', minAge: 13, baseChance: .006, severity: 'moderate', ...change({}), focusMinimums: { standard: { self: 1 } }, years: 1 },
    { id: 'mental_supported_return', name: 'Support for returning to a group', description: 'A support worker and a friend go with you back to your community group after a hard time.', minAge: 13, maxStability: 3, baseChance: .003, severity: 'major', ...change({ social: .45 }), focusCapacity: { standard: { social: 1 } }, years: 1 },
  ]),
  // Record 052: less common big moments, so events span a range of sizes from
  // everyday nudges to turning points. Moderate events change a rating by about
  // 0.5-0.9 and are rarer than everyday ones; major events change it by 1 or
  // more, are rarer still, and keep their own odds instead of filling a pool.
  ...group('Big moments', { years: 0, baseChance: .004, severity: 'moderate', fixedOdds: true }, [
    { id: 'big_toddler_fever', name: 'A week in hospital', description: 'A high fever puts you in hospital for a week, and you come home weak and thin.', minAge: 0, maxAge: 4, kind: 'negative', statFactors: [low('health')], ...change({ strength: -.6 }) },
    { id: 'big_bilingual_nanny', name: 'A bilingual nanny', description: 'Your new nanny speaks two languages with you every day, and you pick up both.', minAge: 1, maxAge: 4, kind: 'positive', statFactors: [high('lifestyle')], ...change({ intelligence: .75 }) },
    { id: 'big_spelling_bee', name: 'Spelling bee champion', description: 'You win the regional spelling bee, and your photo makes the local paper.', minAge: 7, maxAge: 12, kind: 'positive', statFactors: [high('intelligence')], ...change({ social: .75 }) },
    { id: 'big_advanced_class', name: 'Moved to the advanced class', description: 'You’re moved to the advanced class, away from all your friends.', minAge: 6, maxAge: 12, kind: 'negative', statFactors: [high('intelligence')], ...change({ social: -.6 }) },
    { id: 'big_sports_day', name: 'Sports day champion', description: 'You win every race at sports day, and the whole school cheers your name.', minAge: 6, maxAge: 12, kind: 'positive', statFactors: [high('strength')], ...change({ social: .6 }) },
    { id: 'big_rope_climb', name: 'Stuck on the rope', description: 'You can’t climb the rope in gym class, and the teasing follows you all year.', minAge: 7, maxAge: 12, kind: 'negative', statFactors: [low('strength')], ...change({ social: -.6 }) },
    { id: 'big_art_prize', name: 'A national art prize', description: 'Your painting wins a national children’s contest and hangs in a city gallery.', minAge: 6, maxAge: 12, kind: 'positive', statFactors: [high('creativity')], ...change({ social: .8 }) },
    { id: 'big_summer_abroad', name: 'A summer abroad', description: 'Your family spends the summer traveling abroad, and every new city sparks ideas.', minAge: 8, maxAge: 17, kind: 'positive', statFactors: [high('lifestyle')], ...change({ creativity: .8 }) },
    { id: 'big_child_hospital', name: 'Months in hospital', description: 'A serious illness keeps you in hospital for months, and you fall far behind at school.', minAge: 5, maxAge: 12, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('health')], ...change({ intelligence: -1 }) },
    { id: 'big_eviction', name: 'Evicted', description: 'Your family is evicted, and you have to start over at a new school.', minAge: 5, maxAge: 17, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('lifestyle')], ...change({ social: -1 }) },
    { id: 'big_teacher_believes', name: 'A teacher who believes in you', description: 'A teacher gives up a year of lunchtimes to help you, and school finally clicks.', minAge: 6, maxAge: 16, kind: 'positive', severity: 'major', baseChance: .003, ...change({ intelligence: 1 }) },
    { id: 'big_best_friend_moves', name: 'Your best friend moves away', description: 'Your best friend moves across the country, and recess feels empty for months.', minAge: 6, maxAge: 15, kind: 'negative', baseChance: .003, ...change({ social: -.6 }) },
    { id: 'big_dog_bite', name: 'A dog bite', description: 'A neighbor’s dog bites your face, leaving a scar across your cheek.', minAge: 3, maxAge: 12, kind: 'negative', baseChance: .002, ...change({ attractiveness: -.8 }) },
    { id: 'big_boxing_coach', name: 'A coach next door', description: 'A retired boxing coach next door trains you in their garage every week.', minAge: 8, maxAge: 17, kind: 'positive', baseChance: .003, ...change({ strength: .8 }) },
    { id: 'big_broken_leg', name: 'A broken leg', description: 'A bike crash breaks your leg, and you spend the summer in a cast.', minAge: 6, maxAge: 16, kind: 'negative', severity: 'major', baseChance: .002, ...change({ strength: -1 }) },
    { id: 'big_best_friend', name: 'A best friend', description: 'You meet your best friend, and together you fill the year with forts, films and comics.', minAge: 6, maxAge: 14, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('social')], ...change({ creativity: 1 }) },
    { id: 'big_music_scholarship', name: 'A music scholarship', description: 'You win a music scholarship, and a conservatory teaches you music theory every Saturday.', minAge: 10, maxAge: 17, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('creativity')], ...change({ intelligence: 1 }) },
    { id: 'big_bullied', name: 'A year of bullying', description: 'A group of classmates bullies you for a whole year, and you dread every school day.', minAge: 8, maxAge: 16, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('social')], ...change({ stability: -1 }) },
    { id: 'big_exchange_year', name: 'A year abroad', description: 'You win a scholarship to study abroad for a year and come home with friends worldwide.', minAge: 15, maxAge: 17, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('intelligence')], ...change({ social: 1 }) },
    { id: 'big_acne_cleared', name: 'Clear skin at last', description: 'After months of research, you find a skincare routine that finally clears your acne.', minAge: 13, maxAge: 19, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('intelligence')], ...change({ attractiveness: 1 }) },
    { id: 'big_braces_off', name: 'The braces come off', description: 'The braces your family paid for come off, revealing a straight, bright smile.', minAge: 11, maxAge: 17, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('lifestyle')], ...change({ attractiveness: 1.25 }) },
    { id: 'big_regional_team', name: 'Picked for the regional team', description: 'You’re picked for the regional team, and expert coaches train you all season.', minAge: 13, maxAge: 17, kind: 'positive', statFactors: [high('strength')], ...change({ health: .8 }) },
    { id: 'big_class_president', name: 'Class president', description: 'You win the class election and spend the year running meetings and budgets.', minAge: 14, maxAge: 17, kind: 'positive', statFactors: [high('social')], ...change({ intelligence: .6 }) },
    { id: 'big_prom_invite', name: 'Asked to prom', description: 'The most popular student in school asks you to prom, and suddenly everyone knows your name.', minAge: 15, maxAge: 17, kind: 'positive', statFactors: [high('attractiveness')], ...change({ social: .75 }) },
    { id: 'big_cruel_nickname', name: 'A cruel nickname', description: 'Classmates give you a cruel nickname about your looks, and it sticks for years.', minAge: 11, maxAge: 17, kind: 'negative', statFactors: [low('attractiveness')], ...change({ social: -.8 }) },
    { id: 'big_summer_school', name: 'Summer school', description: 'You fail your exams, and summer school keeps you away from your friends all summer.', minAge: 13, maxAge: 17, kind: 'negative', statFactors: [low('intelligence')], ...change({ social: -.75 }) },
    { id: 'big_exam_walkout', name: 'Walking out of an exam', description: 'You panic and walk out of a big exam, then avoid the subject for the rest of the year.', minAge: 14, maxAge: 19, kind: 'negative', statFactors: [low('stability')], ...change({ intelligence: -.75 }) },
    { id: 'big_gaming_alone', name: 'Gaming alone every night', description: 'With no one to hang out with, you game alone every night and stop exercising.', minAge: 13, maxAge: 30, kind: 'negative', statFactors: [low('social')], ...change({ health: -.8 }) },
    { id: 'big_song_spreads', name: 'Your song spreads', description: 'A song you wrote spreads around school, and older students invite you to play with them.', minAge: 13, maxAge: 17, kind: 'positive', statFactors: [high('creativity')], ...change({ social: .6 }) },
    { id: 'big_mono', name: 'Mono', description: 'Mono keeps you in bed for months, and you miss most of the term.', minAge: 13, maxAge: 22, kind: 'negative', statFactors: [low('health')], ...change({ intelligence: -.8 }) },
    { id: 'big_engineering_camp', name: 'Engineering camp', description: 'You win a free place at a summer engineering camp and build a working robot.', minAge: 12, maxAge: 17, kind: 'positive', statFactors: [high('intelligence')], ...change({ creativity: .75 }) },
    { id: 'big_acting_course', name: 'A free acting course', description: 'You win a free place on a summer acting course and perform on a real stage.', minAge: 10, maxAge: 25, kind: 'positive', baseChance: .003, ...change({ creativity: .6 }) },
    { id: 'big_river_rescue', name: 'A river rescue', description: 'You pull a drowning child from the river, and the whole town calls you a hero.', minAge: 18, maxAge: 64, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('strength')], ...change({ social: 1.5 }) },
    { id: 'big_marathon', name: 'Running a marathon', description: 'You train for months and finish a marathon faster than you dreamed.', minAge: 18, maxAge: 64, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('health')], ...change({ strength: 1 }) },
    { id: 'big_mentor', name: 'A mentor in your field', description: 'A friend introduces you to a respected expert, who mentors you for a whole year.', minAge: 20, maxAge: 55, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('social')], ...change({ intelligence: 1 }) },
    { id: 'big_novel_published', name: 'Your novel is published', description: 'A publisher buys the novel you wrote at night, and readers start writing to you.', minAge: 22, maxAge: 80, kind: 'positive', statFactors: [high('creativity')], ...change({ social: .8 }) },
    { id: 'big_personal_trainer', name: 'A personal trainer', description: 'You hire a personal trainer, and a year of sessions reshapes your body.', minAge: 18, maxAge: 70, kind: 'positive', statFactors: [high('lifestyle')], ...change({ strength: .6, attractiveness: .6 }) },
    { id: 'big_crisis_leader', name: 'Leading through a crisis', description: 'When a crisis hits at work, you stay calm and lead your team through it.', minAge: 22, maxAge: 64, kind: 'positive', conditions: ['employed'], statFactors: [high('stability')], ...change({ social: .75 }) },
    { id: 'big_raffle_retreat', name: 'A raffle prize', description: 'You win a raffle prize: a week at a mountain health retreat.', minAge: 18, maxAge: 84, kind: 'positive', baseChance: .003, ...change({ health: .6 }) },
    { id: 'big_quit_smoking', name: 'Kicking a bad habit', description: 'You finally quit smoking for good, and a year later you can run for the bus again.', minAge: 18, maxAge: 64, kind: 'positive', severity: 'major', baseChance: .003, statFactors: [high('stability')], ...change({ health: 1 }) },
    { id: 'big_running_club', name: 'A friend’s running club', description: 'A friend drags you along to their running club, and you keep going every week.', minAge: 18, maxAge: 64, kind: 'positive', statFactors: [high('social')], ...change({ health: .6 }) },
    { id: 'big_new_diet', name: 'A new way of eating', description: 'You read up on nutrition and change how you eat, and within months it shows.', minAge: 18, maxAge: 74, kind: 'positive', statFactors: [high('intelligence')], ...change({ health: .75 }) },
    { id: 'big_good_therapist', name: 'A good therapist', description: 'You can afford a good therapist, and a year of sessions changes how you cope.', minAge: 18, maxAge: 84, kind: 'positive', statFactors: [high('lifestyle')], ...change({ stability: .75 }) },
    { id: 'big_investment_scam', name: 'Scammed', description: 'You fall for a convincing investment scam and lose most of your savings.', minAge: 25, maxAge: 84, kind: 'negative', statFactors: [low('intelligence')], ...change({ stability: -.5 }), householdLifestyle: -.5, years: 1 },
    { id: 'big_back_injury', name: 'A back injury', description: 'You lift a heavy box the wrong way and spend months in pain.', minAge: 25, maxAge: 74, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('strength')], ...change({ health: -1 }) },
    { id: 'big_wedding_scene', name: 'A scene at a wedding', description: 'You lose your temper at a friend’s wedding, and half your friends stop calling.', minAge: 18, maxAge: 64, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('stability')], ...change({ social: -1 }) },
    { id: 'big_lost_tooth', name: 'A lost front tooth', description: 'You can’t afford a dentist, and a front tooth has to come out.', minAge: 18, maxAge: 74, kind: 'negative', baseChance: .002, statFactors: [low('lifestyle')], ...change({ attractiveness: -.8 }) },
    { id: 'big_cold_winter', name: 'A winter without heat', description: 'You can’t pay the heating bill, and a freezing winter leaves you with pneumonia.', minAge: 18, maxAge: 84, kind: 'negative', severity: 'major', baseChance: .002, statFactors: [low('lifestyle')], ...change({ health: -1 }) },
    { id: 'big_long_illness', name: 'A long illness', description: 'A serious illness keeps you in bed for months, and you lose much of your strength.', minAge: 18, maxAge: 79, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('health')], ...change({ strength: -1 }) },
    { id: 'big_car_crash', name: 'A car crash', description: 'A driver runs a red light and hits your car, leaving you with lasting injuries.', minAge: 17, maxAge: 84, kind: 'negative', severity: 'major', baseChance: .001, ...change({ health: -1.5, stability: -.5 }) },
    { id: 'big_house_fire', name: 'A house fire', description: 'A fire destroys your home, and you lose almost everything you own.', minAge: 18, maxAge: 84, kind: 'negative', severity: 'major', baseChance: .001, ...change({ stability: -1 }), householdLifestyle: -.5, years: 1 },
    { id: 'big_bad_fall', name: 'A bad fall', description: 'You slip on an icy step and break your hip, and walking never feels easy again.', minAge: 65, maxAge: 84, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('strength')], ...change({ health: -1.25 }) },
    { id: 'big_unnoticed_fall', name: 'Alone after a fall', description: 'Living alone, you fall at home and lie there for a day before anyone notices.', minAge: 70, maxAge: 84, kind: 'negative', severity: 'major', baseChance: .003, statFactors: [low('social')], ...change({ health: -1.25 }) },
    { id: 'big_walking_group', name: 'Leading the walking group', description: 'Still fit at your age, you’re asked to lead the town’s weekly walking group.', minAge: 65, maxAge: 84, kind: 'positive', statFactors: [high('health')], ...change({ social: .6 }) },
    { id: 'big_world_cruise', name: 'A world cruise', description: 'You take a cruise around the world and make friends in every port.', minAge: 65, maxAge: 84, kind: 'positive', statFactors: [high('lifestyle')], ...change({ social: .6 }) },
    { id: 'big_water_aerobics', name: 'Water aerobics', description: 'Friends talk you into a water aerobics class, and you never miss a week.', minAge: 65, maxAge: 84, kind: 'positive', statFactors: [high('social')], ...change({ health: .6 }) },
    { id: 'big_memoir', name: 'Your memoir', description: 'You write your memoir, and a local press publishes it.', minAge: 65, maxAge: 84, kind: 'positive', statFactors: [high('intelligence')], ...change({ creativity: .6 }) },
  ]),
  // Scheduled at the end of elementary and middle school, never rolled
  // (baseChance 0). An honors entry saves its three offered stats; each
  // placeholder choice resolves to one of them (pendingEventChoices).
  ...group('School milestones', { baseChance: 0, scheduled: true, severity: 'moderate' }, [
    ...['elementary', 'middle'].flatMap(stage => {
      const { name, to } = SCHOOL_BALANCE.stages.find(entry => entry.id === stage);
      return [
        { id: `school_${stage}_honors`, name: `${name} honors`, description: `You finish ${name.toLowerCase()} with top grades. Choose your reward.`, minAge: to, maxAge: to, kind: 'positive',
          choices: ['first', 'second', 'third'].map(id => choice(id, 'Reward', 'A reward for your grades.', {})) },
        { id: `school_${stage}_warning`, name: `Shouting about ${name.toLowerCase()} grades`, description: `Your poor ${name.toLowerCase()} grades start a shouting match at home. It stays with you.`, minAge: to, maxAge: to, kind: 'negative' },
      ];
    }),
  ]),
];

const SPORTS_JOBS = new Set(['athlete', 'personal_trainer', 'sports_coach', 'yoga_instructor', 'lifeguard', 'dance_instructor', 'outdoor_guide']);
const PHYSICAL_JOBS = new Set(['builder', 'electrician', 'plumber', 'carpenter', 'mechanic', 'welder', 'warehouse_associate', 'firefighter', 'park_ranger', 'athlete', 'personal_trainer', 'lifeguard', 'dance_instructor', 'outdoor_guide', 'housekeeper']);

function activityFocusPoints(event, state) {
  const points = state.focus?.[event.activityFocus];
  return Number.isFinite(points) ? Math.max(0, Math.min(focusMaxFor(state, event.activityFocus), points)) : 0;
}

// Record 053: an activity result event needs a current, participating school
// activity whose earned success is at the event's extreme. Excellence also
// needs at least 1 point this year. An outcome that would change a stat
// grading this activity cannot occur for it (record 032).
function activityGradeReached(event, state) {
  const [kind, direction] = event.activityGrade;
  const result = state.age >= 5 && state.age < 18 ? activityResult(state, kind) : null;
  if (!result) return false;
  if (direction === 'high' ? !(result.success >= SCHOOL_BALANCE.activityExcellentSuccess && (state.focus?.[kind] ?? 0) >= 1)
    : !(result.success < SCHOOL_BALANCE.activityPoorSuccess)) return false;
  return !Object.keys(event.statChanges || {}).some(key => Object.hasOwn(result.activity.weights, key));
}

function eligible(event, state, job, stats) {
  if (state.age < event.minAge || state.age > (event.maxAge ?? Infinity)) return false;
  for (const [key, maximum] of Object.entries(event.maxStats || {})) {
    const value = key === 'lifestyle' ? state.lifestyle : stats?.[key];
    if (!Number.isFinite(value) || value > maximum) return false;
  }
  // Grade gates must precede low-stat pool adjustment so unavailable outcomes
  // cannot take probability away from events that can actually occur.
  if (event.id === 'good_grades' || event.id === 'poor_grades') {
    const score = state.age >= 5 && state.age < 18 ? gradeScore(state.focus.work, stats.intelligence) : null;
    if (event.id === 'good_grades' ? !(score >= 90) : !(score !== null && score < 70)) return false;
  }
  if ((event.minStability !== undefined || event.maxStability !== undefined)
      && (!Number.isFinite(stats?.stability) || stats.stability < (event.minStability ?? -Infinity) || stats.stability > (event.maxStability ?? Infinity))) return false;
  if (Object.entries(event.aptitudeChanges || {}).some(([key, amount]) => {
    const { min, max } = aptitudeBounds(state, key);
    return amount > 0 ? (state.aptitudes?.[key] || 0) >= max : (state.aptitudes?.[key] || 0) <= min;
  })) return false;
  if (event.activityFocus) {
    if (activityFocusPoints(event, state) < (event.minFocus || 1)) return false;
    if (['sports', 'extracurricular'].includes(event.activityFocus)
        && !activityEligible(state, schoolActivity(event.activityFocus, state.school?.[event.activityFocus]?.id))) return false;
  }
  if (event.activityGrade && !activityGradeReached(event, state)) return false;
  return (event.conditions || []).every(condition => {
    if (condition === 'school') return state.age >= 5 && state.age < 18;
    if (condition === 'poorSchoolGrade') return Boolean(state.school) && gradeScore(state.focus.work, stats.intelligence) < 70;
    // Keep old minAge metadata valid for choices already queued in saved lives.
    if (condition === 'schoolAge') return state.age >= 5;
    if (condition === 'college') return state.education?.status === 'college';
    if (condition === 'employed') return Boolean(job);
    if (condition === 'children') return state.children?.some(child => child.alive !== false);
    if (condition === 'talkingChild') return state.children?.some(child => child.alive !== false && child.age >= 3);
    if (condition === 'olderChild') return state.children?.some(child => child.alive !== false && child.age >= 6);
    if (condition === 'sportsJob') return SPORTS_JOBS.has(job?.id);
    if (condition === 'physicalJob') return PHYSICAL_JOBS.has(job?.id);
    return false;
  });
}

export function eventChances(state, stats, job) {
  const inactive = state.ended || state.needsSuccession;
  const focus = state.age < 2 ? { work: 0, social: 0, family: 0, self: 0 } : Object.fromEntries(Object.entries(state.focus || {}).map(([key, value]) => [key,
    legacyFocusValue(state.age >= 5 && state.age < 18 && ['sports', 'extracurricular'].includes(key) ? value * 2 : value,
      state.age < 5 && !['work', 'self'].includes(key) ? 2 : 3)]));
  const rates = EVENTS.map(event => {
    let chance = inactive || !eligible(event, state, job, stats) ? 0 : event.baseChance * (event.rare ? 1 : PERSONAL_EVENT_RATE_MULTIPLIER);
    if (!chance) return { id: event.id, name: event.name, chance: 0 };
    if (event.activityFocus) chance *= activityFocusPoints(event, state);
    if (event.activityGrade) chance *= statEventFactor(activityResult(state, event.activityGrade[0]).success, event.activityGrade[1]);
    const focusFactors = state.age < 5 && event.toddlerFocusFactors
      || state.age >= 5 && state.age < 18 && event.schoolFocusFactors || event.focusFactors || [];
    for (const key of focusFactors) chance *= .4 + (focus[key] ?? 0) * .25;
    for (const key of event.neglectFactors || []) chance *= .25 + (5 - focus[key]) * .35;
    for (const [key, direction] of event.statFactors || []) chance *= statEventFactor(Math.max(0, Math.min(10, key === 'lifestyle' ? state.lifestyle : stats[key])), direction);
    if (job && event.jobFactors?.[job.id]) chance *= event.jobFactors[job.id];
    return { id: event.id, name: event.name, chance: Math.min(event.rare ? .0006 : .18, chance) };
  });
  return boostStatRates(EVENTS, rates, { ...stats, lifestyle: state.lifestyle });
}
