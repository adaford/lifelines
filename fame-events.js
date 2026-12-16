import { fameOpportunityChance, hasFame } from './fame.js?v=focus-grades-prospects';

// Fictional encounters unlocked by public recognition. Rewards describe the
// encounter itself; routine praise, inconvenience and money never imply a
// permanent mental-stability change. The engine owns rolls and the yearly cap.
const outcome = value => ({ modifiers: {}, years: 0, ...value });
const choice = (id, label, description, effects = {}) => outcome({ id, label, description, ...effects });
const event = value => outcome({ category: 'Fame', minAge: 6, maxAge: 84,
  requiresFame: true, baseChance: .01, kind: 'positive', ...value });
const invitation = (kind, name, description) => event({
  id: `fame_${kind}_offer`, name, description, requiresFame: false, fameKind: kind,
  // Cause metadata only; invitation rates use the dedicated weighted formula.
  statFactors: [['social', 'high'], ['attractiveness', 'high']],
  minAge: kind === 'personal' ? 13 : 6, maxAge: kind === 'personal' ? 84 : 17,
  choices: [
    choice('pursue', { sports: 'Pursue the sports invitation', extracurricular: 'Pursue the activity invitation', personal: 'Become a public face' }[kind],
      'You accept and start building a reputation.', { fameAction: 'start', fameKind: kind }),
    choice('decline', { sports: 'Keep sport out of the spotlight', extracurricular: 'Keep the activity private', personal: 'Keep your public profile private' }[kind],
      'You keep practicing quietly on your own terms.', { statChanges: { creativity: .2 } }),
  ],
});

export const FAME_EVENTS = [
  invitation('sports', 'A scout wants to introduce you', 'A scout who has watched your games offers to introduce you to a wider audience.'),
  invitation('extracurricular', 'Your activity catches a producer\'s eye', 'A local producer offers to feature your activity work to a wider audience.'),
  invitation('personal', 'An invitation to become a public face', 'A community campaign invites you to be one of its public faces.'),

  event({ id: 'fame_local_profile', name: 'A reporter follows your preparations',
    description: 'A local reporter profiles you, and the story brings a paid invitation.',
    statChanges: { social: .25 }, fameSupport: .2 }),
  event({ id: 'fame_school_assembly', name: 'Questions at a school assembly', maxAge: 17,
    description: 'Your school asks you to answer pupils’ questions at assembly.',
    statChanges: { social: .3 } }),
  event({ id: 'fame_youth_clinic', name: 'A coach asks you to demonstrate', minAge: 10, fameKinds: ['sports'],
    description: 'A coach pays you to demonstrate drills at a youth sports clinic.',
    statChanges: { strength: .2, social: .2 }, fameSupport: .25 }),
  event({ id: 'fame_sports_equipment', name: 'Free training equipment', minAge: 8, fameKinds: ['sports'],
    description: 'A sports shop fits you with equipment in return for using your photo.',
    statChanges: { strength: .15 }, fameSupport: .35 }),
  event({ id: 'fame_technique_mentor', name: 'A specialist reviews your technique', minAge: 8, fameKinds: ['sports'],
    description: 'A retired competitor reviews slow-motion video of your technique with you.',
    statChanges: { strength: .3, intelligence: .1 } }),
  event({ id: 'fame_regional_showcase', name: 'A place in a regional sports showcase', minAge: 8, fameKinds: ['sports'],
    description: 'You perform at a regional showcase and answer questions from the crowd.',
    statChanges: { social: .2 } }),
  event({ id: 'fame_activity_collaboration', name: 'A joint showcase', minAge: 8, fameKinds: ['extracurricular'],
    description: 'A showcase pairs you with another star to create a demonstration together.',
    statChanges: { creativity: .3, social: .15 }, fameSupport: .2 }),
  event({ id: 'fame_activity_feature', name: 'An editor commissions a demonstration', fameKinds: ['extracurricular'],
    description: 'A youth magazine asks you to create an illustrated feature about your activity.',
    statChanges: { creativity: .2 } }),
  event({ id: 'fame_training_bursary', name: 'A foundation funds advanced coaching', minAge: 13, fameKinds: ['sports', 'extracurricular'], baseChance: .008,
    description: 'A foundation pays for advanced coaching after seeing your public work.',
    statChanges: { intelligence: .25 }, fameSupport: .35 }),
  event({ id: 'fame_equipment_loan', name: 'Equipment on loan', fameKinds: ['extracurricular'],
    description: 'An event organizer lends you the equipment you usually rent.',
    fameSupport: .4 }),
  event({ id: 'fame_campaign_host', name: 'A campaign asks you to greet visitors', minAge: 13, fameKinds: ['personal'],
    description: 'A campaign hires you to greet visitors at its public launch.',
    statChanges: { social: .35 }, fameSupport: .2 }),
  event({ id: 'fame_portrait_session', name: 'A campaign photo shoot', minAge: 13, fameKinds: ['personal'],
    description: 'A photographer coaches your posture and expression for campaign portraits.',
    statChanges: { attractiveness: .2, social: .15 } }),
  event({ id: 'fame_radio_questions', name: 'A producer rehearses a radio interview', minAge: 13,
    description: 'A radio producer rehearses an interview with you before you go on air.',
    statChanges: { intelligence: .15, social: .3 } }),
  event({ id: 'fame_panel_moderator', name: 'A host lets you lead the questions', minAge: 13,
    description: 'At a public discussion, the host lets you lead the questions.',
    statChanges: { social: .25 } }),
  event({ id: 'fame_charity_appearance', name: 'A fundraiser invites you to welcome supporters', minAge: 10,
    description: 'A fundraiser asks you to welcome supporters, and a business offers to cover your costs.',
    statChanges: { social: .25 }, fameSupport: .2 }),
  event({ id: 'fame_community_film', name: 'A film crew invites your ideas', minAge: 13,
    description: 'A community film crew asks you to act in a short film and help write a scene.',
    statChanges: { creativity: .25, social: .15 } }),
  event({ id: 'fame_overseas_exchange', name: 'An overseas audience sends questions', minAge: 13,
    description: 'A youth group abroad sets up a video call to ask you questions.',
    statChanges: { intelligence: .15, social: .2 } }),
  event({ id: 'fame_hosted_visit', name: 'A festival covers your visit', minAge: 18,
    description: 'A festival pays for your trip to speak on stage.',
    statChanges: { social: .15 }, fameSupport: .4 }),
  event({ id: 'fame_meal_support', name: 'Meals covered on tour', minAge: 13,
    description: 'During a busy run of appearances, an organizer covers your meals and keeps them regular.',
    statChanges: { health: .2 }, fameSupport: .3 }),
  event({ id: 'fame_sports_recovery', name: 'Physiotherapy from your program', minAge: 8, fameKinds: ['sports'],
    description: 'A sports program gives you regular physiotherapy sessions.',
    statChanges: { health: .25, strength: .15 }, fameSupport: .2 }),
  event({ id: 'fame_boundary_coaching', name: 'Coaching on polite goodbyes', minAge: 13,
    description: 'An experienced guest teaches you to end long conversations politely and recommends you for a paid event.',
    statChanges: { social: .2 }, fameSupport: .3 }),
  event({ id: 'fame_peer_support', name: 'A support group for public figures', minAge: 13, baseChance: .008,
    description: 'Feeling isolated by fame, you join a support group for public figures.',
    statChanges: { stability: .25, social: .15 } }),

  event({ id: 'fame_persistent_harassment', name: 'Repeated threats reach your home', minAge: 13, minFame: 6, baseChance: .005, kind: 'negative',
    description: 'Someone sends you threats and turns up near your home for weeks.',
    statChanges: { stability: -.4, social: -.15 } }),
  event({ id: 'fame_sponsor_withdrawal', name: 'A sponsor ends its local program', baseChance: .008, kind: 'negative',
    description: 'A sponsor ends the payments that covered your appearance costs.',
    fameSupport: -.4 }),
  event({ id: 'fame_misquoted_interview', name: 'A misleading interview edit', minAge: 13, baseChance: .007, kind: 'negative',
    description: 'A published interview cuts your answer out of context, and invitations are withdrawn.',
    statChanges: { social: -.2 } }),
  event({ id: 'fame_overbooked_appearances', name: 'An exhausting schedule', minAge: 10, baseChance: .008, kind: 'negative',
    description: 'A packed schedule of appearances wrecks your sleep and meals.',
    statChanges: { health: -.25 } }),
  event({ id: 'fame_damaged_equipment', name: 'Equipment is damaged in transit', fameKinds: ['sports', 'extracurricular'], baseChance: .007, kind: 'negative',
    description: 'Your equipment arrives damaged for a demonstration, and replacing it costs money.',
    fameSupport: -.3 }),

  event({ id: 'fame_campaign_contract', name: 'A national campaign offers a contract', minAge: 13, minFame: 4, baseChance: .007, kind: 'neutral',
    description: 'A campaign offers you a traveling tour or a smaller local deal.', choices: [
      choice('travel', 'Accept the traveling campaign', 'You meet new audiences, but the travel wears you down.',
        { statChanges: { social: .2, health: -.2 }, fameSupport: .6 }),
      choice('local', 'Choose the local agreement', 'You make a few local appearances and keep your routine.',
        { statChanges: { social: .1 }, fameSupport: .2 }),
    ] }),
  event({ id: 'fame_documentary_request', name: 'A documentary team requests access', minAge: 10, baseChance: .007, kind: 'neutral',
    description: 'A documentary team wants to film you preparing for an appearance.', choices: [
      choice('interview', 'Take part in the interviews', 'The interviews reach a big audience and pay a fee.',
        { statChanges: { social: .3 }, fameSupport: .3 }),
      choice('demonstration', 'Make a focused demonstration', 'You help make a short demonstration and keep your life private.',
        { statChanges: { creativity: .25 } }),
    ] }),
  event({ id: 'fame_publicist_offer', name: 'A publicist offers to manage requests', minAge: 13, minFame: 3, baseChance: .007, kind: 'neutral',
    description: 'A publicist offers to handle your interview requests for a fee.', choices: [
      choice('hire', 'Hire the publicist', 'Coached interviews widen your reach, but the fee costs your household.',
        { statChanges: { social: .2 }, fameSupport: -.2 }),
      choice('manage', 'Manage a smaller list yourself', 'You learn to sort requests and deal with organizers yourself.',
        { statChanges: { intelligence: .25, social: .15 } }),
    ] }),
];

export function fameEventChances(state, stats = state?.stats) {
  const inactive = !state || state.alive === false || state.ended || state.needsSuccession;
  return FAME_EVENTS.map(entry => {
    let chance = 0;
    if (!inactive && state.age >= entry.minAge && state.age <= entry.maxAge) {
      if (!entry.requiresFame) chance = fameOpportunityChance(state, entry.fameKind, stats);
      else if (hasFame(state) && (!entry.fameKinds || entry.fameKinds.includes(state.fame.kind))
          && state.fame.rating >= (entry.minFame ?? 0) && state.fame.rating <= (entry.maxFame ?? 10)) {
        chance = Math.min(.12, entry.baseChance * 3 * (.5 + Math.max(0, Math.min(10, state.fame.rating)) / 10));
      }
    }
    return { id: entry.id, name: entry.name, chance };
  });
}
