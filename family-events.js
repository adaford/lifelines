import { legacyFocusValue } from './focus-rules.js?v=activity-results';
import { gradeScore } from './school.js?v=activity-results';
import { boostStatRates, statEventFactor } from './event-rates.js?v=activity-results';
import { EVENT_BALANCE } from './balance.js?v=activity-results';
import { LIFE_FAMILY_EVENTS } from './life-events.js?v=activity-results';
// Fictional household events. Subject changes affect the named person; player
// changes affect you. Relationship changes affect your bond with that person.
// Individual rolls join the ordinary event pool and share its five-event cap.
const low = key => [key, 'low'];
const high = key => [key, 'high'];
export const FAMILY_EVENT_RATE_MULTIPLIER = 2.5;
const option = (id, label, description, outcome) => ({ id, label, description, ...outcome });
function permanentOutcome(outcome) {
  const result = { ...outcome, playerChanges: { ...outcome.playerChanges }, modifiers: {}, years: outcome.focusCapacity || outcome.focusMinimums || outcome.focusPoints || outcome.householdLifestyle ? outcome.years || 1 : 0 };
  for (const [key, amount] of Object.entries(outcome.modifiers || {})) result.playerChanges[key] = (result.playerChanges[key] || 0) + amount;
  result.playerChanges = Object.fromEntries(Object.entries(result.playerChanges).filter(([, amount]) => amount));
  if (!Object.keys(result.playerChanges).length) delete result.playerChanges;
  delete result.lifestyle;
  if (outcome.choices) result.choices = outcome.choices.map(permanentOutcome);
  return result;
}
const group = (subjectType, defaults, entries) => entries.map(event => permanentOutcome({
  subjectType, category: subjectType === 'parent' ? 'Growing up at home' : subjectType === 'partner' ? 'Your relationship' : 'Your children',
  years: 0, modifiers: {}, kind: 'positive', ...defaults, ...event,
}));

export const FAMILY_EVENTS = [
  ...LIFE_FAMILY_EVENTS,
  // Mental-stability bands are fictional gameplay gates, not diagnoses. Major
  // disruptions are uncommon, and practical support can also have a large effect.
  ...group('parent', { category: 'Parent mental stability', minAge: 18, maxAge: 200, minPlayerAge: 0, maxPlayerAge: 17, minStability: 7, statFactors: [high('stability')], severity: 'minor', baseChance: .008 }, [
    { id: 'household_parent_reassuring_visit', name: 'A reassuring visit after a fright', description: 'After a frightening storm, {name} stays beside you until you settle.', playerChanges: { stability: .2 }, relationship: .2 },
    { id: 'household_parent_friend_mediation', name: 'Help after a friendship dispute', description: '{name} helps you and a friend talk through a fight and make up.', minPlayerAge: 5, severity: 'moderate', playerChanges: { social: .4 }, relationship: .35 },
    { id: 'household_parent_school_advocate', name: 'A parent speaks up at school', description: '{name} talks to your teacher about a problem you were afraid to raise, and things improve.', minPlayerAge: 5, severity: 'moderate', baseChance: .006, playerChanges: { intelligence: .35 }, relationship: .4 },
    { id: 'household_parent_support_network', name: 'A dependable circle of adults', description: '{name} gets relatives and neighbors to share regular meals and outings with you.', minStability: 8, severity: 'major', baseChance: .004, playerChanges: { stability: .65, social: .45, health: .2 }, relationship: .55 },
  ]),
  ...group('parent', { category: 'Parent mental stability', minAge: 18, maxAge: 200, minPlayerAge: 0, maxPlayerAge: 17, maxStability: 4, statFactors: [low('stability')], severity: 'minor', kind: 'negative', baseChance: .008 }, [
    { id: 'household_parent_cancelled_outing', name: 'An outing canceled at the door', description: '{name} is too overwhelmed to leave the house, and your outing is canceled.', minPlayerAge: 3, playerChanges: { social: -.1 }, relationship: -.1 },
    { id: 'household_parent_missed_meeting', name: 'An empty chair at your school meeting', description: '{name} is too overwhelmed to come to a school event you prepared for.', minPlayerAge: 5, baseChance: .007, relationship: -.2 },
    { id: 'household_parent_withdrawn_months', name: 'Family visits keep being canceled', description: '{name} withdraws and keeps canceling family plans, leaving you isolated for months.', minPlayerAge: 3, maxStability: 3, severity: 'moderate', baseChance: .007, playerChanges: { stability: -.5, social: -.35 }, relationship: -.3 },
    { id: 'household_parent_psychiatric_admission', name: 'A parent is admitted for psychiatric care', description: 'During a mental-health crisis, {name} is admitted to a psychiatric unit for weeks.', minPlayerAge: 5, maxStability: 2, severity: 'major', baseChance: .004, subjectChanges: { social: -.4 }, playerChanges: { stability: -1, social: -.65 }, years: 1, focusCapacity: { standard: { work: -1, social: -1 } } },
    { id: 'household_parent_care_disruption', name: 'A relative takes over the daily routine', description: '{name} can’t manage at home during a crisis, so a relative steps in and you barely see them.', maxStability: 2, severity: 'major', baseChance: .0035, playerChanges: { stability: -1.1, social: -.7, health: -.25 }, relationship: -.4 },
  ]),
  ...group('parent', { category: 'Parent mental stability', minAge: 18, maxAge: 200, minPlayerAge: 0, maxPlayerAge: 17, maxStability: 4, statFactors: [low('stability')], severity: 'moderate', baseChance: .007 }, [
    { id: 'household_parent_counselling_place', name: 'A parent starts regular counseling', description: '{name} starts counseling, and it helps them reconnect with you.', playerChanges: { stability: .25 }, relationship: .2 },
    { id: 'household_parent_respite_help', name: 'Practical help through a difficult spell', description: 'A support worker arranges meals and breaks for {name}, and home calms down.', baseChance: .008, subjectChanges: { health: .2 }, playerChanges: { stability: .35, health: .15 }, relationship: .15 },
    { id: 'household_parent_family_care_plan', name: 'A family care plan takes shape', description: 'A care team sets up home help and protected time for you and {name}.', minPlayerAge: 3, maxStability: 3, severity: 'major', baseChance: .004, playerChanges: { stability: .65, social: .35 }, relationship: .5 },
  ]),
  ...group('parent', { minAge: 18, maxAge: 200, minPlayerAge: 5, maxPlayerAge: 17, baseChance: .009 }, [
    { id: 'household_school_proud_parent', name: 'Your report goes on the fridge', description: '{name} pins up your excellent school report and tells relatives about your work, giving you both a lift.', conditions: ['excellentSchoolGrade'], playerChanges: { social: .15 }, relationship: .25 },
    { id: 'household_school_celebration', name: 'A report-card celebration', description: '{name} celebrates your excellent report with a homemade meal and an afternoon at the park together.', conditions: ['excellentSchoolGrade'], playerChanges: { health: .15 }, relationship: .2 },
    { id: 'household_school_disappointment', name: 'A difficult report-card conversation', description: '{name} reacts angrily to your poor report, and an evening of criticism leaves you both upset.', conditions: ['poorSchoolGrade'], kind: 'negative', playerChanges: { health: -.1 }, relationship: -.25 },
    { id: 'household_school_grounding', name: 'Grounded after a poor report', description: '{name} grounds you after a poor school report, cutting back your time with friends for the coming year.', conditions: ['poorSchoolGrade'], kind: 'negative', playerChanges: { social: -.15 }, relationship: -.2, years: 1, focusCapacity: { standard: { social: -3 } } },
  ]),
  ...group('parent', { minAge: 18, maxAge: 200, minPlayerAge: 0, maxPlayerAge: 17, baseChance: .00005 }, [
    { id: 'household_parent_abandonment', name: 'Abandons you', description: '{name} leaves the family. Your remaining parent takes over; otherwise an adult relative adopts you.', kind: 'negative', years: 3, modifiers: { stability: -3, social: -1.5, health: -1 } },
  ]),
  // These are experiences of the child, not responsibilities placed on them.
  // Stability represents the caregiver's current stress and capacity; support
  // can help an overwhelmed parent recover, and no outcome is inevitable.
  ...group('parent', { minAge: 0, maxAge: 120, minPlayerAge: 0, maxPlayerAge: 17, baseChance: .012 }, [
    { id: 'household_parent_sleepless', name: 'Night works outside your window', description: 'Overnight road works keep the whole family awake for weeks.', maxPlayerAge: 2, kind: 'negative', household: true, statFactors: [low('lifestyle')], subjectChanges: { stability: -.3, health: -.1 }, playerChanges: { stability: -.2 } },
    { id: 'household_parent_soothing', name: 'A noisy reunion, a quiet corner', description: 'When a family reunion overwhelms you, {name} takes you somewhere quiet.', maxPlayerAge: 2, statFactors: [high('stability')], playerChanges: { social: .15 }, relationship: .3 },
    { id: 'household_parent_overloaded', name: 'An argument on the way home', description: '{name} snaps at you after you both miss the bus, and the argument continues all the way home.', minPlayerAge: 3, kind: 'negative', statFactors: [low('stability')], relationshipFactor: 'low' },
    { id: 'household_parent_routine', name: 'A family nurse visits', description: '{name} has a family nurse visit to help with your meals and bedtime.', statFactors: [high('stability')], playerChanges: { health: .1 }, relationship: .2 },
    { id: 'household_parent_illness', name: 'A parent catches the flu', description: '{name} catches the flu and has to stay in bed; you worry and miss spending time together.', kind: 'negative', statFactors: [low('health')] },
    { id: 'household_parent_support', name: 'A neighbor brings meals', description: '{name} falls behind on meals and laundry, so a neighbor helps out for a few weeks.', statFactors: [low('stability')], subjectChanges: { health: .1 }, playerChanges: { stability: .2 }, relationship: .15 },
    { id: 'household_parent_stories', name: 'A museum lends you a discovery box', description: '{name} borrows a museum box of fossils and explores it with you.', minPlayerAge: 3, statFactors: [high('creativity')], relationshipFactor: 'high', playerChanges: { intelligence: .2, creativity: .2 } },
    { id: 'household_parent_listening', name: 'A snack after a falling-out', description: 'After you fight with a friend, {name} takes you for a snack and helps you work out what to say.', minPlayerAge: 3, statFactors: [high('social')], relationshipFactor: 'high', playerChanges: { social: .2 } },
  ]),
  ...group('partner', { minAge: 18, maxAge: 84, baseChance: .008 }, [
    { id: 'household_partner_learning', name: 'A tutor offers extra sessions', description: 'After {name} works through a difficult problem at an open class, a volunteer tutor invites them to a small study group with more challenging material.', statFactors: [high('intelligence')] },
    { id: 'household_partner_illness', name: 'A chest infection', description: '{name} develops a chest infection and needs treatment and rest; canceled plans and worry wear on you.', kind: 'negative', statFactors: [low('health')] },
    { id: 'household_partner_friend', name: 'Helping a friend move out', description: '{name} rounds up friends to help someone move, and you get to know the group.', statFactors: [high('social')], playerChanges: { social: .15 } },
    { id: 'household_partner_creative', name: 'A stall at the makers market', description: 'A market organizer offers {name} a stall and advice on their handmade work; seeing people enjoy it lifts your spirits too.', statFactors: [high('creativity')], lifestyle: 1, years: 1 },
    { id: 'household_partner_fitness', name: 'A trainer offers a guest pass', description: 'A trainer spots {name}’s strength at a class and offers free coaching.', statFactors: [high('strength')], subjectChanges: { health: .2 } },
    { id: 'household_partner_confidence', name: 'An invitation to a portrait exhibition', description: '{name} is invited to appear in a portrait exhibition, and you go together.', statFactors: [high('attractiveness')], subjectChanges: { social: .15 }, relationship: .15 },
    { id: 'household_partner_insecurity', name: 'An unkind comment in a group photo', description: 'Someone posts a cruel comment about {name} beneath a group photo, and they ask how you see them.', kind: 'neutral', statFactors: [low('attractiveness')], choices: [
      option('reassure', 'Make time for reassurance', 'You remind {name} of the things you value about them.', { relationship: .4 }),
      option('space', 'Respect a little space', '{name} spends the time with friends who cheer them up.', { subjectChanges: { social: .2 }, relationship: .1 }),
    ] },
    { id: 'household_partner_argument', name: 'Two invitations, one argument', description: 'You and {name} double-book an evening, and the clash turns into an argument.', kind: 'negative', statFactors: [low('stability')], relationshipFactor: 'low', choices: [
      option('listen', 'Slow down and listen', 'You and {name} make room to explain what is really wrong.', { subjectChanges: { social: .2 }, playerChanges: { social: .2 } }),
      option('dismiss', 'Insist on your own view', 'You go to your event and enjoy a creative evening.', { playerChanges: { creativity: .25 } }),
    ] },
    { id: 'household_partner_offer', name: 'A suspicious business seminar', description: '{name} wants to join an easy-money scheme without understanding it.', kind: 'neutral', statFactors: [low('intelligence')], choices: [
      option('review', 'Look through it together', 'Your questions expose the scheme, though {name} feels doubted.', { playerChanges: { intelligence: .15 }, relationship: -.1 }),
      option('back', 'Back the plan', 'It falls through, but {name} feels trusted.', { relationship: .3 }),
    ] },
    { id: 'household_partner_overwhelmed', name: 'Hospital visits become overwhelming', description: 'Hospital visits for a relative overwhelm {name}, and the strain wears on you both.', kind: 'negative', statFactors: [low('stability')], neglectFactors: ['family'], subjectChanges: { health: -.3 }, playerChanges: { stability: -.2 }, relationship: -.2 },
    { id: 'household_partner_forgotten', name: 'A missed dinner reservation', description: 'You forget a dinner reservation with {name}, leaving them waiting alone and both of you upset.', kind: 'negative', neglectFactors: ['family'], relationship: -.6 },
    { id: 'household_partner_weekend', name: 'A weekend together at a lakeside cabin', description: 'A friend offers you and {name} a weekend at their lakeside cabin.', focusFactors: ['family'], choices: [
      option('outdoors', 'Go somewhere active', 'A shared outing gives you and {name} a chance to move and reconnect.', { subjectChanges: { strength: .2 }, playerChanges: { strength: .2 }, relationship: .4 }),
      option('quiet', 'Enjoy a quiet day', 'You and {name} paint by the lake all afternoon.', { subjectChanges: { creativity: .2 }, playerChanges: { creativity: .2 }, relationship: .3 }),
    ] },
    { id: 'household_partner_open', name: 'A letter in an old box', description: 'An old letter prompts {name} to share a painful memory, bringing you closer.', focusFactors: ['family'], statFactors: [high('social')], subjectChanges: { stability: .2 }, relationship: .5 },
    { id: 'household_partner_hobby', name: 'Two places in a pottery class', description: 'A pottery teacher offers {name} two places in a beginners class, and {name} invites you.', statFactors: [high('creativity')], choices: [
      option('join', 'Try it together', 'Learning alongside {name} brings a little shared excitement.', { playerChanges: { creativity: .2 }, relationship: .5 }),
      option('encourage', 'Encourage their own interest', '{name} enjoys having room to explore, while you pursue a subject of your own.', { playerChanges: { intelligence: .2 }, relationship: .1 }),
    ] },
    { id: 'household_partner_shared_load', name: 'Housework piles up before a visit', description: 'Chores pile up before guests arrive, and {name} asks you to share them differently.', kind: 'neutral', conditions: ['married'], neglectFactors: ['family'], choices: [
      option('share', 'Take on more together', 'The extra effort tires you, but {name} feels supported.', { playerChanges: { health: -.2 }, relationship: .5 }),
      option('help', 'Arrange some outside help', 'A simpler routine gives you and {name} room to breathe.', { relationship: .2, lifestyle: -1, years: 1 }),
    ] },
    { id: 'household_partner_anniversary', name: 'A surprise anniversary picnic', description: '{name} packs a picnic with photos from your time together, and you spend the afternoon revisiting those memories.', conditions: ['togetherYear'], focusFactors: ['family'], relationshipFactor: 'high' },
  ]),
  ...group('child', { minAge: 0, maxAge: 84, baseChance: .009 }, [
    { id: 'household_child_sleep', name: 'A barking dog next door', description: 'A neighbor’s dog barks through the thin walls, and {name} keeps waking you both.', maxAge: 2, kind: 'negative', statFactors: [low('lifestyle')], subjectChanges: { health: -.2 }, playerChanges: { stability: -.25 } },
    { id: 'household_child_words', name: 'A relative brings harder picture games', description: '{name} picks up picture games fast, and a relative starts bringing harder ones.', minAge: 1, maxAge: 2, statFactors: [high('intelligence')], subjectChanges: { social: .2 } },
    { id: 'household_child_curiosity', name: 'Imaginative play at a nature exhibit', description: 'At a nature exhibit, {name} turns the animal models into make-believe games.', minAge: 1, maxAge: 5, statFactors: [high('creativity')], choices: [
      option('explore', 'Join the hands-on sessions', 'You help {name} explore the displays, though the busy visits are tiring.', { subjectChanges: { intelligence: .3 }, relationship: .3 }),
      option('routine', 'Visit during a quiet hour', 'A calm walk around the exhibit tires {name} out happily.', { subjectChanges: { health: .2 }, relationship: .2 }),
    ] },
    { id: 'household_child_tumble', name: 'A playground tumble', description: '{name} loses their grip on the climbing bars and falls.', minAge: 3, maxAge: 12, kind: 'negative', statFactors: [low('strength')], subjectChanges: { health: -.4 } },
    { id: 'household_child_friend', name: 'A new neighbor becomes a playmate', description: '{name} greets a new child next door and draws them into a game. They begin inviting each other over, and a friendship takes shape.', minAge: 3, maxAge: 17, statFactors: [high('social')] },
    { id: 'household_child_left_out', name: 'Left off the party invitations', description: '{name} finds out they weren’t invited to a classmate’s party and comes home upset.', minAge: 5, maxAge: 17, kind: 'negative', statFactors: [low('social')], choices: [
      option('listen', 'Listen without rushing', 'Feeling heard helps {name} recover some confidence.', { relationship: .5 }),
      option('activity', 'Find a welcoming activity', '{name} joins an art group and enjoys it.', { subjectChanges: { creativity: .25 }, relationship: .2 }),
    ] },
    { id: 'household_child_grades', name: 'Invited to lead a class demonstration', description: 'A teacher asks {name} to demonstrate an experiment to the class.', minAge: 6, maxAge: 17, statFactors: [high('intelligence')], focusFactors: ['family'], subjectChanges: { social: .2 } },
    { id: 'household_child_school', name: 'A teacher calls about missed work', description: '{name} leaves several assignments unfinished, and a teacher calls you about a plan.', minAge: 6, maxAge: 17, kind: 'neutral', statFactors: [low('intelligence')], neglectFactors: ['family'], choices: [
      option('home', 'Work through it together', 'Patient practice helps {name} understand, even if the evenings become demanding.', { relationship: .4 }),
      option('teacher', 'Ask the teacher for support', '{name} joins a study group and makes friends there.', { subjectChanges: { social: .2 }, relationship: .1 }),
    ] },
    { id: 'household_child_art', name: 'The library exhibits their artwork', description: 'The library selects a picture by {name} for its exhibition and invites them to an artist-led workshop.', minAge: 6, maxAge: 17, statFactors: [high('creativity')] },
    { id: 'household_child_team', name: 'A chance to join the team', description: 'A coach invites {name} to try out for the team.', minAge: 6, maxAge: 17, statFactors: [high('strength')], choices: [
      option('support', 'Support the extra practice', '{name} gets stronger while you juggle the busier schedule.', { subjectChanges: { health: .1 }, relationship: .3 }),
      option('balance', 'Keep the schedule lighter', '{name} finds more room to study and unwind.', { subjectChanges: { intelligence: .2 }, relationship: .15 }),
    ] },
    { id: 'household_child_peer', name: 'A dare to sneak in', description: 'Friends dare {name} to sneak into an abandoned building, and they ask you what to do.', minAge: 13, maxAge: 17, kind: 'neutral', statFactors: [low('stability')], choices: [
      option('talk', 'Talk through the pressure', '{name} practices making a decision without losing their own voice.', { subjectChanges: { social: .1 }, relationship: .4 }),
      option('strict', 'Set a firm boundary', 'The immediate risk passes, but {name} feels shut out of the conversation.', { subjectChanges: { health: .2, social: -.3 }, relationship: -.4 }),
    ] },
    { id: 'household_child_image', name: 'Classmates mock a school photo', description: 'Classmates make fun of a school photo of {name}, leaving them reluctant to be photographed again.', minAge: 10, maxAge: 17, kind: 'neutral', statFactors: [low('attractiveness')], choices: [
      option('confidence', 'Talk about self-worth', '{name} begins to separate their worth from an unfair comparison.', { subjectChanges: { stability: .35 }, relationship: .3 }),
      option('expression', 'Explore their own style', '{name} finds a way to express themselves that feels more comfortable.', { playerChanges: { creativity: .15 }, relationship: .2 }),
    ] },
    { id: 'household_child_illness', name: 'A stomach bug strikes', description: '{name} catches a stomach bug, and arranging care while they recover leaves you worried.', kind: 'negative', statFactors: [low('health')] },
    { id: 'household_child_gratitude', name: 'A handmade thank-you card', description: '{name} surprises you with a handmade card about time you spent together.', minAge: 3, focusFactors: ['family'], relationshipFactor: 'high', playerChanges: { social: .2 } },
    { id: 'household_child_direction', name: 'Unsure about a new course', description: '{name} is losing sleep over whether to take a new course and asks for your help.', minAge: 18, kind: 'neutral', statFactors: [low('stability')], choices: [
      option('explore', 'Explore possibilities together', 'You and {name} talk through the options for hours.', { subjectChanges: { intelligence: .35, creativity: .2 }, relationship: .4 }),
      option('listen', 'Let them talk it through', '{name} feels steadier after being heard without pressure.', { subjectChanges: { social: .2 }, relationship: .35 }),
    ] },
    { id: 'household_child_milestone', name: 'Invited to teach a community class', description: 'A community center asks {name} to teach a beginner class.', minAge: 18, statFactors: [high('intelligence')], subjectChanges: { social: .2 }, relationship: .2 },
  ]),
  ...group('parent', { minAge: 0, maxAge: 120, minPlayerAge: 0, maxPlayerAge: 17, baseChance: .006 }, [
    { id: 'household_parent_park_walks', name: 'A family activity group opens', description: 'A new park group invites you and {name} to walks and games.', maxPlayerAge: 4, subjectChanges: { health: .15 }, playerChanges: { health: .2, strength: .15 }, relationship: .15 },
    { id: 'household_parent_cooking', name: 'A family cooking workshop', description: '{name} takes you to a cooking workshop, where you invent a recipe together.', minPlayerAge: 3, focusFactors: ['family'], playerChanges: { intelligence: .15, creativity: .2 }, relationship: .2 },
    { id: 'household_parent_shift_change', name: 'A relative needs evening help', description: '{name} helps an injured relative every evening, leaving less time for you.', minPlayerAge: 2, kind: 'negative', subjectChanges: { stability: -.15 }, playerChanges: { stability: -.2 }, relationship: -.2 },
    { id: 'household_parent_missed_pickup', name: 'A missed school pickup', description: 'Overwhelmed by a hard day, {name} is late picking you up from school.', minPlayerAge: 5, kind: 'negative', statFactors: [low('stability')], relationship: -.2 },
  ]),
  ...group('partner', { minAge: 18, maxAge: 84, minPlayerAge: 18, baseChance: .006 }, [
    { id: 'household_partner_language_course', name: 'A language course', description: '{name} invites you to evening language classes.', focusFactors: ['family'], choices: [
      option('join', 'Attend together', 'Classes replace some evenings with friends.', { subjectChanges: { intelligence: .35 }, playerChanges: { intelligence: .35 }, relationship: .3, years: 1, focusCapacity: { standard: { social: -2 } } }),
      option('separate', 'Keep separate schedules', '{name} takes the course while you keep your plans.', { subjectChanges: { intelligence: .35 }, playerChanges: { social: .15 }, relationship: .1 }),
    ] },
    { id: 'household_partner_roof_leak', name: 'A leaking roof', description: 'A roof leak disrupts your home with {name}.', kind: 'negative', baseChance: .005, choices: [
      option('repair', 'Handle the repairs together', 'Repair work uses your spare evenings.', { subjectChanges: { strength: .2 }, playerChanges: { strength: .25, health: -.15 }, relationship: .25, years: 1, focusCapacity: { standard: { social: -3 } } }),
      option('hire', 'Hire repair help', 'The bill strains your budget, but your evenings stay free.', { householdLifestyle: -.18, years: 1 }),
    ] },
    { id: 'household_partner_travel_plans', name: 'Two trips on the same dates', description: '{name} is invited on an art retreat during your planned history tour.', kind: 'neutral', choices: [
      option('together', 'Plan a shared trip', 'A longer trip leaves less time for work.', { playerChanges: { creativity: .25 }, relationship: .4, years: 1, focusCapacity: { standard: { work: -1 } } }),
      option('apart', 'Travel separately', 'You pursue different interests and spend less time together.', { subjectChanges: { creativity: .3 }, playerChanges: { intelligence: .3 }, relationship: -.2 }),
    ] },
    { id: 'household_partner_lost_keys', name: 'Lost house keys', description: '{name} loses the house keys during a busy day.', kind: 'negative', relationship: -.1 },
  ]),
  ...group('child', { minAge: 0, maxAge: 17, minPlayerAge: 18, baseChance: .007 }, [
    { id: 'household_child_care_closure', name: 'Childcare closes', description: "{name}'s childcare provider closes unexpectedly.", maxAge: 4, kind: 'negative', choices: [
      option('home', 'Provide care yourself', 'Caregiving leaves less time for work.', { playerChanges: { stability: -.15 }, relationship: .3, years: 1, focusCapacity: { standard: { work: -2 } } }),
      option('replace', 'Arrange replacement care', 'New care protects your schedule, though the transition brings worry.', { subjectChanges: { social: .2 }, relationship: .1, lifestyle: -1, years: 1 }),
    ] },
    { id: 'household_child_science_fair', name: 'A science fair', description: '{name} asks for help building a science exhibit.', minAge: 6, maxAge: 16, choices: [
      option('build', 'Build it together', 'The project takes time from your own activities.', { subjectChanges: { intelligence: .35, creativity: .25 }, playerChanges: { intelligence: .15 }, relationship: .3, years: 1, focusCapacity: { standard: { self: -2, sports: -1 } } }),
      option('advise', 'Offer occasional advice', '{name} builds independently with a little guidance.', { subjectChanges: { intelligence: .2 }, relationship: .15 }),
    ] },
    { id: 'household_child_driving', name: 'Driving practice', description: '{name} wants help learning to drive.', minAge: 16, maxAge: 17, kind: 'neutral', choices: [
      option('teach', 'Practice together', 'Driving sessions replace some time with friends.', { subjectChanges: { intelligence: .3 }, relationship: .35, years: 1, focusCapacity: { standard: { social: -2 } } }),
      option('instructor', 'Arrange driving lessons', 'Lessons protect your time, though arranging them is stressful.', { subjectChanges: { intelligence: .35 }, relationship: .1, lifestyle: -1, years: 1 }),
    ] },
    { id: 'household_child_rescued_stray', name: 'A rescued stray', description: '{name} helps a lost animal reach its owner.', minAge: 6, subjectChanges: { social: .25 }, relationship: .15 },
  ]),
  // Record 046: one concrete incident for each relative's rating pool the
  // retired generated events used to fill. None changes its own cause.
  ...group('parent', { minAge: 18, maxAge: 120, minPlayerAge: 3, maxPlayerAge: 17, baseChance: .006, severity: 'minor' }, [
    { id: 'household_parent_unwell_months', name: 'Too unwell to come', description: '{name} is too unwell to come to your school events for months.', minPlayerAge: 5, kind: 'negative', statFactors: [low('health')], relationship: -.2 },
    { id: 'household_parent_fun_run', name: 'A family fun run', description: '{name} signs you both up for a fun run and trains with you.', minPlayerAge: 5, statFactors: [high('health')], playerChanges: { strength: .15 }, relationship: .1 },
    { id: 'household_parent_school_letter', name: 'A misread school letter', description: '{name} misreads a school letter, and you miss the class trip.', minPlayerAge: 5, kind: 'negative', statFactors: [low('intelligence')], playerChanges: { social: -.15 } },
    { id: 'household_parent_homework_help', name: 'Homework help that clicks', description: '{name} explains your math homework in a way that finally clicks.', minPlayerAge: 6, statFactors: [high('intelligence')], playerChanges: { intelligence: .2 } },
    { id: 'household_parent_heavy_chores', name: 'A hurt back', description: '{name} hurts their back, and you take over the heavy chores for weeks.', minPlayerAge: 8, kind: 'neutral', statFactors: [low('strength')], subjectChanges: { health: -.15 }, relationship: .1 },
    { id: 'household_parent_shoulder_rides', name: 'Shoulder rides on a long walk', description: '{name} carries you on their shoulders the whole way on a long hike.', maxPlayerAge: 6, statFactors: [high('strength')], playerChanges: { health: .1 }, relationship: .2 },
    { id: 'household_parent_no_visitors', name: 'No friends allowed over', description: '{name} avoids having people over, so your friends never come round.', minPlayerAge: 5, kind: 'negative', statFactors: [low('social')], playerChanges: { social: -.15 } },
    { id: 'household_parent_no_costume', name: 'No costume for the parade', description: '{name} can’t come up with a costume for the school parade, so you sit it out.', minPlayerAge: 4, maxPlayerAge: 12, kind: 'negative', statFactors: [low('creativity')], relationship: -.15 },
    { id: 'household_parent_advert', name: 'Picked for an advert', description: '{name} is picked for a local advert, and you get to watch the filming.', statFactors: [high('attractiveness')], playerChanges: { creativity: .15 }, relationship: .1 },
    { id: 'household_parent_mocked_at_gate', name: 'Mocked at the school gate', description: 'Kids mock {name}’s looks at the school gate, and you stop wanting them to pick you up.', minPlayerAge: 6, kind: 'negative', statFactors: [low('attractiveness')], relationship: -.2 },
    { id: 'household_parent_no_homework_help', name: 'Barely speaking', description: 'Barely speaking to {name}, you stop asking for help with homework.', minPlayerAge: 6, kind: 'negative', relationshipFactor: 'low', playerChanges: { intelligence: -.15 } },
    { id: 'household_parent_seaside_holiday', name: 'A seaside holiday', description: '{name} takes you on a seaside holiday, and you learn to swim.', minPlayerAge: 4, statFactors: [high('lifestyle')], playerChanges: { strength: .15 }, relationship: .1 },
  ]),
  ...group('partner', { minAge: 18, maxAge: 84, minPlayerAge: 18, baseChance: .006, severity: 'minor' }, [
    { id: 'household_partner_surgery', name: 'Weeks of recovery', description: '{name} needs surgery, and you run the household alone for weeks.', kind: 'neutral', statFactors: [low('health')], playerChanges: { health: -.1 }, relationship: .2 },
    { id: 'household_partner_marathon', name: 'Training for a marathon', description: '{name} trains for a marathon and gets you running too.', statFactors: [high('health')], playerChanges: { strength: .15 }, relationship: .1 },
    { id: 'household_partner_steady', name: 'Steady through a bad week', description: '{name} stays calm through your rough week and takes over the chores.', statFactors: [high('stability')], playerChanges: { health: .1 }, relationship: .2 },
    { id: 'household_partner_paperwork', name: 'Sorting the paperwork', description: '{name} sorts out your tangled paperwork and shows you how to keep on top of it.', statFactors: [high('intelligence')], playerChanges: { intelligence: .15 } },
    { id: 'household_partner_strained_back', name: 'Laid up with a bad back', description: '{name} strains their back moving furniture and is laid up for weeks.', kind: 'negative', statFactors: [low('strength')], subjectChanges: { health: -.15 } },
    { id: 'household_partner_party_exit', name: 'Leaving a party early', description: '{name} wants to leave your friend’s party early, and you argue about it.', kind: 'negative', statFactors: [low('social')], relationship: -.15 },
    { id: 'household_partner_rut', name: 'Stuck in a rut', description: '{name} won’t try anything new, and your weekends fall into a dull routine.', kind: 'negative', statFactors: [low('creativity')], relationship: -.15 },
    { id: 'household_partner_money_worries', name: 'Arguing about bills', description: 'Unpaid bills pile up, and you and {name} argue about money.', kind: 'negative', statFactors: [low('lifestyle')], relationship: -.2 },
    { id: 'household_partner_trip_abroad', name: 'A trip abroad', description: 'You and {name} can afford a trip abroad and come home closer.', statFactors: [high('lifestyle')], relationship: .2 },
    { id: 'household_partner_dance_class', name: 'Dance classes together', description: 'You and {name} take dance classes and practice in the kitchen.', relationshipFactor: 'high', playerChanges: { strength: .15 }, subjectChanges: { strength: .1 } },
  ]),
  ...group('child', { minAge: 0, maxAge: 17, minPlayerAge: 18, baseChance: .006, severity: 'minor' }, [
    { id: 'household_child_hospital_night', name: 'A night in hospital', description: '{name} spends a night in hospital with a bad fever, and you don’t leave their side.', kind: 'neutral', statFactors: [low('health')], playerChanges: { health: -.1 }, relationship: .2 },
    { id: 'household_child_sports_day', name: 'Winning on sports day', description: '{name} wins a race at sports day and wants to train with you.', minAge: 5, statFactors: [high('health')], subjectChanges: { strength: .15 }, relationship: .1 },
    { id: 'household_child_new_school', name: 'Settling in at a new school', description: '{name} settles into a new school quickly and brings friends home.', minAge: 5, statFactors: [high('stability')], subjectChanges: { social: .15 } },
    { id: 'household_child_class_party', name: 'A party for the whole class', description: '{name} invites the whole class to their party, and you get to know the other parents.', minAge: 4, maxAge: 12, statFactors: [high('social')], playerChanges: { social: .15 } },
    { id: 'household_child_late_project', name: 'A project due tomorrow', description: '{name} has no idea for a school project due tomorrow, and you stay up late helping.', minAge: 6, kind: 'neutral', statFactors: [low('creativity')], playerChanges: { health: -.1 }, relationship: .1 },
    { id: 'household_child_catalog_shoot', name: 'Picked for a catalog shoot', description: '{name} is picked for a children’s catalog shoot and loves the attention.', minAge: 3, statFactors: [high('attractiveness')], subjectChanges: { social: .15 } },
    { id: 'household_child_slammed_door', name: 'A slammed door', description: '{name} stops talking to you after an argument, and their schoolwork slips.', minAge: 12, kind: 'negative', relationshipFactor: 'low', subjectChanges: { intelligence: -.15 } },
    { id: 'household_child_piano_lessons', name: 'Piano lessons', description: 'You pay for {name} to take piano lessons.', minAge: 5, statFactors: [high('lifestyle')], subjectChanges: { creativity: .2 } },
  ]),
  ...group('sibling', { category: 'Life with family', minAge: 3, maxAge: 120, minPlayerAge: 3, baseChance: .006, severity: 'minor' }, [
    { id: 'household_sibling_bike_rides', name: 'Weekend bike rides', description: '{name} takes you on long bike rides every weekend.', minAge: 8, minPlayerAge: 5, statFactors: [high('health')], playerChanges: { strength: .15 }, relationship: .1 },
    { id: 'household_sibling_hospital', name: 'A week in hospital', description: '{name} is in hospital for a week, and you visit every day.', kind: 'neutral', statFactors: [low('health')], relationship: .15 },
    { id: 'household_sibling_calms_you', name: 'Talked down after a bad day', description: '{name} calms you down after a bad day and helps you see it differently.', minAge: 8, minPlayerAge: 5, statFactors: [high('stability')], relationship: .2 },
    { id: 'household_sibling_outbursts', name: 'Angry outbursts', description: '{name}’s angry outbursts keep the house tense for weeks.', maxPlayerAge: 17, kind: 'negative', statFactors: [low('stability')], relationship: -.15 },
    { id: 'household_sibling_homework', name: 'Homework help', description: '{name} helps you with homework you’re stuck on.', minAge: 10, minPlayerAge: 6, maxPlayerAge: 17, statFactors: [high('intelligence')], playerChanges: { intelligence: .15 }, relationship: .1 },
    { id: 'household_sibling_failing_tests', name: 'Failing tests', description: '{name} keeps failing tests, and you spend evenings helping them study.', minAge: 6, maxAge: 17, minPlayerAge: 8, kind: 'neutral', statFactors: [low('intelligence')], playerChanges: { intelligence: .1 }, relationship: .15 },
    { id: 'household_sibling_kickabout', name: 'An evening kickabout', description: '{name} drags you out to kick a ball around every evening.', minAge: 6, minPlayerAge: 4, statFactors: [high('strength')], playerChanges: { strength: .15 } },
    { id: 'household_sibling_sprained_ankle', name: 'A sprained ankle', description: '{name} sprains an ankle, and you fetch and carry for them for weeks.', minPlayerAge: 5, kind: 'neutral', statFactors: [low('strength')], subjectChanges: { health: -.1 }, relationship: .1 },
    { id: 'household_sibling_tag_along', name: 'Tagging along', description: '{name} lets you tag along with their friends.', minAge: 6, minPlayerAge: 4, statFactors: [high('social')], playerChanges: { social: .15 } },
    { id: 'household_sibling_joins_friends', name: 'Always joining in', description: '{name} has no friends of their own and keeps joining yours, which leads to fights.', minAge: 5, maxAge: 17, minPlayerAge: 5, kind: 'negative', statFactors: [low('social')], relationship: -.15 },
    { id: 'household_sibling_guitar', name: 'Guitar chords', description: '{name} teaches you guitar chords for their band.', minAge: 10, minPlayerAge: 6, statFactors: [high('creativity')], playerChanges: { creativity: .15 }, relationship: .1 },
    { id: 'household_sibling_copies_you', name: 'Copying your ideas', description: '{name} keeps copying your ideas and passing them off as their own.', minAge: 5, minPlayerAge: 5, kind: 'negative', statFactors: [low('creativity')], relationship: -.15 },
    { id: 'household_sibling_new_look', name: 'A new look', description: '{name} lends you clothes and helps you pick a new look.', minAge: 12, minPlayerAge: 10, statFactors: [high('attractiveness')], playerChanges: { social: .15 } },
    { id: 'household_sibling_teased', name: 'Teased at school', description: 'Kids tease {name} about their looks, and you stand up for them.', minAge: 6, maxAge: 17, minPlayerAge: 6, maxPlayerAge: 17, kind: 'neutral', statFactors: [low('attractiveness')], playerChanges: { social: -.1 }, relationship: .2 },
    { id: 'household_sibling_secret_den', name: 'A secret den', description: 'You and {name} build a secret den and spend the summer in it.', minAge: 4, maxAge: 14, minPlayerAge: 4, maxPlayerAge: 14, relationshipFactor: 'high', playerChanges: { creativity: .15 } },
    { id: 'household_sibling_weekly_call', name: 'A weekly call', description: 'You and {name} start a weekly call and talk through everything.', minAge: 18, minPlayerAge: 18, relationshipFactor: 'high', playerChanges: { social: .1 } },
    { id: 'household_sibling_room_fights', name: 'Fights over a shared room', description: 'You and {name} fight constantly over your shared room, and you sleep badly.', maxAge: 17, maxPlayerAge: 17, kind: 'negative', relationshipFactor: 'low', playerChanges: { health: -.1 } },
    { id: 'household_sibling_concert', name: 'Concert tickets', description: 'Your family buys you and {name} tickets to a big concert.', minAge: 8, minPlayerAge: 8, maxPlayerAge: 17, statFactors: [high('lifestyle')], relationship: .15 },
    { id: 'household_sibling_cramped_room', name: 'A cramped shared room', description: 'With money tight, you and {name} share a cramped room.', maxAge: 17, maxPlayerAge: 17, kind: 'negative', statFactors: [low('lifestyle')], relationship: -.15 },
  ]),
  // Record 052: less common big moments with the people closest to you.
  // Moderate events move a relationship or rating by about 0.5-0.9; major ones
  // by 1 or more, and they keep their own odds instead of filling a pool.
  ...group('parent', { category: 'Big family moments', minAge: 18, maxAge: 120, maxPlayerAge: 17, baseChance: .004, severity: 'moderate', fixedOdds: true }, [
    { id: 'household_parent_blowup', name: 'A screaming fight', description: 'You and {name} scream at each other over your curfew, then barely speak for weeks.', minPlayerAge: 12, kind: 'negative', severity: 'major', statFactors: [low('stability')], relationship: -1.5 },
    { id: 'household_parent_road_trip', name: 'A road trip, just you two', description: '{name} takes you on a two-week road trip, just the two of you.', minPlayerAge: 8, kind: 'positive', severity: 'major', statFactors: [high('lifestyle')], relationship: 1.25 },
    { id: 'household_parent_read_diary', name: 'A read diary', description: '{name} reads your diary and confronts you about what’s in it.', minPlayerAge: 10, kind: 'negative', severity: 'major', relationship: -1 },
    { id: 'household_parent_intensive_care', name: 'A parent in intensive care', description: '{name} collapses and spends a week in intensive care, and you fear the worst.', minPlayerAge: 6, kind: 'negative', statFactors: [low('health')], playerChanges: { stability: -.75 } },
    { id: 'household_parent_teaches_trade', name: 'A summer learning their trade', description: '{name} spends the summer teaching you their trade, side by side every day.', minPlayerAge: 12, kind: 'positive', statFactors: [high('intelligence')], playerChanges: { intelligence: .6 }, relationship: .5 },
    { id: 'household_parent_surprise_party', name: 'A surprise party', description: '{name} throws you a surprise party and invites your whole class.', minPlayerAge: 6, kind: 'positive', relationship: .8 },
    { id: 'household_parent_coaches_team', name: 'A parent coaches your team', description: '{name} volunteers to coach your team and drives you to every game.', minPlayerAge: 7, maxPlayerAge: 15, kind: 'positive', statFactors: [high('strength')], playerChanges: { strength: .5 }, relationship: .5 },
  ]),
  ...group('partner', { category: 'Big family moments', minAge: 18, maxAge: 84, minPlayerAge: 18, baseChance: .004, severity: 'major', fixedOdds: true }, [
    { id: 'household_partner_blowup', name: 'A fight about the future', description: 'You and {name} fight about where to live, and it nearly ends things.', kind: 'negative', statFactors: [low('stability')], relationship: -1.5 },
    { id: 'household_partner_surprise_trip', name: 'A surprise trip', description: '{name} surprises you with a week in Paris for your anniversary.', kind: 'positive', conditions: ['togetherYear'], statFactors: [high('lifestyle')], relationship: 1.25 },
    { id: 'household_partner_old_messages', name: 'Old messages', description: '{name} finds old messages from your ex and doesn’t believe they mean nothing.', kind: 'negative', relationship: -1 },
    { id: 'household_partner_nursed', name: 'Nursed through an illness', description: 'When you’re bedridden for weeks, {name} takes care of everything.', kind: 'positive', statFactors: [high('stability')], relationship: 1 },
  ]),
  ...group('child', { category: 'Big family moments', minAge: 0, maxAge: 84, minPlayerAge: 18, baseChance: .004, severity: 'moderate', fixedOdds: true }, [
    { id: 'household_child_door_slam', name: 'A screaming match', description: '{name} screams that they hate you and slams their door, then won’t speak to you for a week.', minAge: 12, maxAge: 19, kind: 'negative', severity: 'major', statFactors: [low('stability')], relationship: -1.25 },
    { id: 'household_child_graduation_speech', name: 'Thanked in a speech', description: '{name} thanks you by name in their graduation speech, and the hall applauds.', minAge: 17, maxAge: 23, kind: 'positive', severity: 'major', statFactors: [high('intelligence')], relationship: 1 },
    { id: 'household_child_shoplifting', name: 'A call from the police', description: '{name} is caught shoplifting, and you have to collect them from the police station.', minAge: 13, maxAge: 19, kind: 'negative', statFactors: [low('stability')], relationship: -.8 },
    { id: 'household_child_first_paycheck', name: 'A first paycheck gift', description: '{name} spends their first paycheck on a gift for you.', minAge: 16, maxAge: 25, kind: 'positive', relationship: .8 },
  ]),
  ...group('sibling', { category: 'Big family moments', minAge: 16, maxAge: 120, minPlayerAge: 16, baseChance: .004, severity: 'major', fixedOdds: true }, [
    { id: 'household_sibling_feud', name: 'A bitter falling-out', description: 'You and {name} fall out over a borrowed car and stop speaking for months.', kind: 'negative', statFactors: [low('stability')], relationship: -1.25 },
    { id: 'household_sibling_night_drive', name: 'A drive through the night', description: 'When you’re stranded far from home, {name} drives all night to get you.', minAge: 18, kind: 'positive', statFactors: [high('stability')], relationship: 1 },
  ]),
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const traitFactor = (value, direction) => statEventFactor(clamp(value, 0, 10), direction);
function eligible(event, state, subject, playerStats = state.stats) {
  if (subject.alive === false || subject.age < event.minAge || subject.age > event.maxAge) return false;
  if (event.subjectType === 'parent' && subject.abandonedAt !== undefined) return false;
  if (event.id === 'household_parent_abandonment' && !(state.parents || []).includes(subject)) return false;
  if (state.age < (event.minPlayerAge ?? 0) || state.age > (event.maxPlayerAge ?? Infinity)) return false;
  if (event.subjectType === 'partner' && state.age < 18) return false;
  if (event.minStability !== undefined || event.maxStability !== undefined) {
    const stability = subject.stats.stability;
    if (!Number.isFinite(stability) || stability < (event.minStability ?? -Infinity) || stability > (event.maxStability ?? Infinity)) return false;
  }
  return (event.conditions || []).every(condition => {
    if (condition === 'married') return subject.married === true;
    if (condition === 'dating') return subject.married === false;
    if (condition === 'togetherYear') return subject.yearsTogether >= 1;
    if (condition === 'excellentSchoolGrade') return Boolean(state.school) && gradeScore(state.focus.work, playerStats.intelligence) >= 90;
    if (condition === 'poorSchoolGrade') return Boolean(state.school) && gradeScore(state.focus.work, playerStats.intelligence) < 70;
    return false;
  });
}

// Fictional rarity curve, independent of the ordinary event multiplier. Both
// low stability and a weak relationship increase risk; even the maximum is 2%.
export function abandonmentChance(state, parent) {
  if (!parent || state.age >= 18 || state.ended || state.needsSuccession || parent.alive === false || parent.abandonedAt !== undefined || !(state.parents || []).includes(parent)) return 0;
  const strain = (10 - clamp(parent.stats.stability, 0, 10)) / 10;
  const distance = (10 - clamp(parent.relationship, 0, 10)) / 10;
  return .00005 + .01995 * strain ** 2 * distance ** 2;
}

export function familyEventChances(state, playerStats = state.stats) {
  if (state.ended || state.needsSuccession) return [];
  const actors = [
    ...(state.parents || []).map(person => ({ subjectType: 'parent', person })),
    ...(state.guardian && !(state.parents || []).some(person => person.alive !== false && person.abandonedAt === undefined) ? [{ subjectType: 'parent', person: state.guardian }] : []),
    ...(state.partner ? [{ subjectType: 'partner', person: state.partner }] : []),
    ...(state.children || []).map(person => ({ subjectType: 'child', person })),
    ...(state.siblings || []).map(person => ({ subjectType: 'sibling', person })),
  ];
  const focus = Object.fromEntries(['work', 'social', 'family', 'self'].map(key => [key, legacyFocusValue(state.focus?.[key], state.age >= 2 && state.age < 5 && !['work', 'self'].includes(key) ? 2 : 3)]));
  const result = [];
  // A household event (noise outside, a burst pipe) reaches every caregiver at
  // once, so it rolls once, for the first caregiver still at home.
  const householdActor = actors.find(({ subjectType, person }) => subjectType === 'parent' && person.alive !== false && person.abandonedAt === undefined)?.person;
  for (const { subjectType, person } of actors) {
    // Housing and access describe the player's household, not a relative's
    // individual earnings or a child's personal rating.
    const eventStats = { ...person.stats, lifestyle: state.lifestyle };
    const catalog = FAMILY_EVENTS.filter(event => event.subjectType === subjectType);
    const rates = [];
    for (const event of catalog) {
      let chance = event.household && person !== householdActor || !eligible(event, state, person, playerStats) ? 0 : event.id === 'household_parent_abandonment' ? abandonmentChance(state, person) : event.baseChance * FAMILY_EVENT_RATE_MULTIPLIER;
      for (const [key, direction] of chance > 0 ? event.statFactors || [] : []) chance *= traitFactor(eventStats[key], direction);
      for (const key of event.focusFactors || []) chance *= .4 + focus[key] * .25;
      for (const key of event.neglectFactors || []) chance *= .25 + (5 - focus[key]) * .35;
      if (event.relationshipFactor) chance *= traitFactor(person.relationship ?? 5, event.relationshipFactor);
      rates.push({ id: `${event.id}:${person.id}`, eventId: event.id, name: event.household ? event.name : `${person.name}: ${event.name}`, chance: clamp(chance, 0, .12), subjectType, subjectId: person.id });
    }
    result.push(...boostStatRates(catalog, rates, eventStats, EVENT_BALANCE.relativePoolScale));
  }
  return result;
}
