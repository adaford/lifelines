// Fictional birth-condition mechanics for Lifelines, not medical descriptions.
// Affinity shifts apply once at creation without changing ratings; focus effects persist.
const condition = (id, name, description, aptitudeChanges = {}, extra = {}) => ({ id, name, description, birthChance: .012, aptitudeChanges, ...extra });
export const MAX_BIRTH_CONDITIONS = 5;
export const INHERITANCE_CHANCE_BOOST_PER_PARENT = .25;
export const LEGACY_INHERITANCE_CHANCE_PER_PARENT = .003;
// Compatibility export: this is now the maximum boost with two carrying parents.
export const INHERITANCE_CHANCE_MULTIPLIER = 1 + 2 * INHERITANCE_CHANCE_BOOST_PER_PARENT;
const LEGACY_BIRTH_CONDITIONS = [
  condition('autism', 'Autism', 'Thinks deeply but finds socializing tiring.', { intelligence: 1 }, { focusLimits: { standard: { social: 1 } }, birthChance: .008 }),
  condition('high_energy', 'High energy', 'Has energy to do more each year.', {}, { focusPoints: 1, group: 'energy' }),
  condition('low_energy', 'Low energy', 'Has less energy for things each year.', {}, { focusPoints: -1, group: 'energy' }),
  condition('restless', 'Restless', 'Always on the go and finds it hard to relax.', { stability: -1 }, { focusPoints: 1 }),
  condition('unhurried', 'Easygoing', 'Does less but stays relaxed.', { stability: 1 }, { focusPoints: -1 }),
  condition('quick_learner', 'Quick learner', 'Understands new ideas right away.', { intelligence: 1 }, { group: 'learning' }),
  condition('slow_learner', 'Slow learner', 'Takes longer to understand new ideas.', { intelligence: -1 }, { group: 'learning' }),
  condition('vivid_imagination', 'Vivid imagination', 'Always dreaming up new ideas.', { creativity: 1 }, { group: 'imagination' }),
  condition('literal_thinker', 'Literal thinker', 'Good with facts but not with make-believe.', { creativity: -1, intelligence: 1 }, { group: 'imagination' }),
  condition('social_ease', 'Good with people', 'Makes friends easily.', { social: 1 }, { group: 'social_ease' }),
  condition('social_hesitancy', 'Shy', 'Finds it hard to talk to new people.', { social: -1 }, { group: 'social_ease' }),
  condition('robust_constitution', 'Rarely sick', 'Has a strong immune system.', { health: 1 }, { group: 'constitution' }),
  condition('delicate_constitution', 'Often sick', 'Catches every bug going around.', { health: -1 }, { group: 'constitution' }),
  condition('powerful_build', 'Powerful build', 'Has a naturally strong body.', { strength: 1 }, { group: 'build' }),
  condition('light_build', 'Slight build', 'Has a small frame and struggles to build muscle.', { strength: -1 }, { group: 'build' }),
  condition('striking_features', 'Good-looking', 'Has a face that turns heads.', { attractiveness: 1 }, { group: 'features' }),
  condition('unassuming_features', 'Plain looks', 'Has a face people rarely remember.', { attractiveness: -1 }, { group: 'features' }),
  condition('even_tempered', 'Even-tempered', 'Rarely gets angry or upset.', { stability: 1 }, { group: 'temperament' }),
  condition('volatile_temper', 'Short temper', 'Gets angry quickly.', { stability: -1 }, { group: 'temperament' }),
  condition('sharp_memory', 'Sharp memory', 'Remembers details others forget.', { intelligence: 1 }),
  condition('forgetful', 'Forgetful', 'Often forgets things.', { intelligence: -1 }),
  condition('musical_ear', 'Musical ear', 'Picks up songs by listening.', { creativity: 1 }),
  condition('rhythm_challenged', 'No sense of rhythm', 'Struggles to keep a beat.', { creativity: -1 }),
  condition('steady_hands', 'Steady hands', 'Good at detailed work and handling tools.', { creativity: 1, strength: 1 }),
  condition('shaky_hands', 'Shaky hands', 'Struggles with detailed work and a firm grip.', { creativity: -1, strength: -1 }),
  condition('warm_presence', 'Warm presence', 'Makes people feel welcome right away.', { social: 1, attractiveness: 1 }),
  condition('guarded_presence', 'Seems cold', 'Often comes across as unfriendly.', { social: -1, attractiveness: -1 }),
  condition('curious_mind', 'Curious', 'Asks questions about everything.', { intelligence: 1, creativity: 1 }),
  condition('narrow_interests', 'Few interests', 'Knows a lot about a few favorite subjects.', { intelligence: 1, creativity: -1 }),
  condition('adventurous', 'Adventurous', 'Loves trying new things and sometimes gets hurt.', { creativity: 1, health: -1 }),
  condition('cautious', 'Cautious', 'Stays safe but rarely tries anything new.', { health: 1, creativity: -1 }),
  condition('deep_sleeper', 'Deep sleeper', 'Sleeps through anything and wakes up refreshed.', { health: 1, stability: 1 }, { group: 'sleep' }),
  condition('light_sleeper', 'Light sleeper', 'Wakes at the slightest sound.', { health: -1, stability: -1 }, { group: 'sleep' }),
  condition('sensitive_hearing', 'Sensitive hearing', 'Notices every sound, but noise is stressful.', { creativity: 1, stability: -1 }),
  condition('sensory_resilience', 'Handles crowds well', 'Feels comfortable in busy places.', { stability: 1 }),
  condition('sensory_overload', 'Overwhelmed by noise', 'Finds loud, busy places stressful.', { stability: -1 }, { focusLimits: { standard: { social: 3 } } }),
  condition('spatial_talent', 'Good at puzzles', 'Sees how pieces fit together.', { intelligence: 1, creativity: 1 }),
  condition('spatial_difficulty', 'Bad at puzzles', 'Struggles to see how pieces fit together.', { intelligence: -1, creativity: -1 }),
  condition('verbal_fluency', 'Well-spoken', 'Always finds the right words.', { intelligence: 1, social: 1 }),
  condition('word_finding_difficulty', 'Lost for words', 'Often struggles to find the right word.', { intelligence: -1, social: -1 }),
  condition('patient', 'Patient', 'Waits calmly and listens well.', { stability: 1, social: 1 }),
  condition('impatient', 'Impatient', 'Hates waiting and snaps at people.', { stability: -1, social: -1 }),
  condition('competitive', 'Competitive', 'Trains hard but hates losing.', { strength: 1, stability: -1 }),
  condition('cooperative', 'Team player', 'Works well with others but relies on their help.', { social: 1, strength: -1 }),
  condition('expressive_face', 'Expressive face', 'Has a lively face that people warm to.', { social: 1, attractiveness: 1 }),
  condition('unreadable_face', 'Poker face', 'Stays calm and hides feelings.', { social: -1, stability: 1 }),
  condition('natural_balance', 'Great balance', 'Rarely trips or falls.', { strength: 1 }),
  condition('clumsy', 'Clumsy', 'Often trips, falls and gets bruised.', { strength: -1, health: -1 }),
  condition('flexible', 'Flexible', 'Bends easily and rarely pulls a muscle.', { strength: 1, health: 1 }),
  condition('stiff_joints', 'Stiff joints', 'Finds exercise uncomfortable.', { strength: -1, health: -1 }, { focusLimits: { toddler: { work: 3 }, standard: { self: 3 } } }),
  condition('resilient_skin', 'Glowing skin', 'Has clear, healthy skin.', { health: 1, attractiveness: 1 }),
  condition('sensitive_skin', 'Sensitive skin', 'Gets rashes easily.', { health: -1, attractiveness: -1 }),
  condition('bright_smile', 'Bright smile', 'Has a smile that wins people over.', { attractiveness: 1, social: 1 }),
  condition('dental_difficulties', 'Bad teeth', 'Has crooked teeth and frequent toothaches.', { attractiveness: -1, health: -1 }),
  condition('confident_voice', 'Confident voice', 'Speaks up, and people listen.', { social: 1 }),
  condition('quiet_voice', 'Quiet voice', 'Often gets talked over.', { social: -1 }),
  condition('strong_endurance', 'Great stamina', 'Keeps going long after others tire.', { strength: 1, health: 1 }),
  condition('low_endurance', 'Low stamina', 'Gets out of breath quickly.', { strength: -1, health: -1 }, { focusLimits: { toddler: { work: 3 }, standard: { self: 3 } } }),
  condition('focused_attention', 'Lost in thought', 'Concentrates deeply but tunes people out.', { intelligence: 1, social: -1 }),
  condition('wandering_attention', 'Daydreamer', 'Full of ideas but rarely pays attention.', { intelligence: -1, creativity: 1 }),
  condition('quick_reactions', 'Quick reactions', 'Thinks and moves fast.', { strength: 1, intelligence: 1 }),
  condition('slow_reactions', 'Slow reactions', 'Takes a moment to think and move.', { strength: -1, intelligence: -1 }),
  condition('optimistic', 'Optimistic', 'Expects the best and lifts others up.', { stability: 1, social: 1 }),
  condition('pessimistic', 'Pessimistic', 'Expects the worst and brings others down.', { stability: -1, social: -1 }),
  condition('inventive', 'Inventive', 'Comes up with clever solutions.', { creativity: 1, intelligence: 1 }),
  condition('routine_bound', 'Loves routine', 'Feels calm when every day is the same.', { creativity: -1, stability: 1 }),
  condition('empathetic', 'Empathetic', 'Understands people but takes on their worries.', { social: 1, stability: -1 }),
  condition('emotionally_distant', 'Emotionally distant', 'Stays calm but keeps people at arm’s length.', { social: -1, stability: 1 }),
  condition('vigorous', 'Vigorous', 'Strong and full of energy.', { strength: 1 }, { focusPoints: 1, group: 'stamina_points' }),
  condition('easily_drained', 'Easily drained', 'Weak and quickly out of energy.', { strength: -1 }, { focusPoints: -1, group: 'stamina_points' }),
  condition('self_starter', 'Self-starter', 'Takes on more but finds it hard to switch off.', { stability: -1 }, { focusPoints: 1, group: 'initiative' }),
  condition('slow_to_start', 'Slow to start', 'Gets less done but never feels rushed.', { stability: 1 }, { focusPoints: -1, group: 'initiative' }),
  condition('bold', 'Bold', 'Talks to anyone and takes risks.', { social: 1, health: -1 }),
  condition('timid', 'Timid', 'Avoids strangers and danger alike.', { social: -1, health: 1 }),
  condition('detail_oriented', 'Detail-oriented', 'Notices small details but rarely thinks big.', { intelligence: 1, creativity: -1 }),
  condition('big_picture_thinker', 'Big-picture thinker', 'Has big ideas but misses the details.', { creativity: 1, intelligence: -1 }),
  condition('natural_storyteller', 'Natural storyteller', 'Tells stories that people love to hear.', { creativity: 1, social: 1 }),
  condition('brief_communicator', 'Person of few words', 'Says little and rarely shares ideas.', { creativity: -1, social: -1 }),
  condition('calm_under_pressure', 'Calm under pressure', 'Keeps a cool head in a crisis.', { stability: 1 }),
  condition('easily_startled', 'Jumpy', 'Gets startled by every little thing.', { stability: -1 }),
  condition('strong_appetite', 'Big eater', 'Eats plenty and grows strong.', { health: 1, strength: 1 }),
  condition('low_appetite', 'Picky eater', 'Skips meals and lacks strength.', { health: -1, strength: -1 }),
  condition('symmetrical_features', 'Balanced features', 'Has an even, pleasant face.', { attractiveness: 1 }),
  condition('uneven_features', 'Uneven features', 'Has an uneven face.', { attractiveness: -1 }),
  condition('radiant_complexion', 'Clear skin', 'Rarely gets a pimple.', { attractiveness: 1 }),
  condition('blemish_prone', 'Prone to acne', 'Breaks out often.', { attractiveness: -1 }),
  condition('analytical', 'Analytical', 'Better with problems than with people.', { intelligence: 1, social: -1 }),
  condition('intuitive', 'Intuitive', 'Better with people than with problems.', { social: 1, intelligence: -1 }),
  condition('gentle', 'Gentle', 'Kind to everyone but not very strong.', { social: 1, strength: -1 }),
  condition('forceful', 'Forceful', 'Strong but pushy.', { strength: 1, social: -1 }),
  condition('inner_drive', 'Always busy', 'Gets more done but has little time for people.', { social: -1 }, { focusPoints: 1 }),
  condition('needs_recovery', 'Needs more rest', 'Does less each year to stay calm.', { stability: 1 }, { focusPoints: -1 }),
  condition('screen_sensitive', 'Screen fatigue', 'Tires of screens quickly and makes things instead.', { creativity: 1 }, { focusLimits: { toddler: { social: 1 } } }),
  condition('movement_sensitive', 'Uncoordinated', 'Prefers books to sports.', { intelligence: 1 }, { focusLimits: { toddler: { work: 1 }, standard: { self: 2 } } }),
  condition('socially_driven', 'Social butterfly', 'Would rather see friends than study.', { social: 1, intelligence: -1 }),
  condition('solitary_thinker', 'Solitary thinker', 'Would rather think alone than join a group.', { intelligence: 1, social: -1 }, { focusLimits: { standard: { social: 3 } } }),
  condition('crafts_drawn', 'Loves crafts', 'Would rather make things than watch screens.', { creativity: 1 }, { focusLimits: { toddler: { social: 3 } } }),
  condition('overcommitter', 'Overcommitter', 'Takes on too much and gets worn out.', { stability: -1, health: -1 }, { focusPoints: 1 }),
  condition('measured_pace', 'Slow and steady', 'Does less but stays calm and healthy.', { stability: 1, health: 1 }, { focusPoints: -1 }),
  condition('adaptable', 'Adaptable', 'Handles change well and enjoys new things.', { creativity: 1, stability: 1 }),
];

// New lives use specific profiles rather than fixed stereotypes or arbitrary opposites.
// Gameplay affinities and probabilities are abstractions, not IQ, prevalence or
// Mendelian inheritance. Predispositions do not guarantee a later diagnosis.
// Clinical framing reviewed against:
// https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder
// https://www.nichd.nih.gov/health/topics/learning/conditioninfo
// https://www.nimh.nih.gov/health/publications/bipolar-disorder
const profile = (id, name, description, kind, aptitudeChanges = {}, extra = {}) =>
  condition(id, name, description, aptitudeChanges, { birthChance: .025, kind, ...extra });
export const ACTIVE_BIRTH_CONDITIONS = [
  profile('rapid_processing', 'Fast learner', 'Picks up new ideas quickly.', 'positive', { intelligence: 1 }, { group: 'processing' }),
  profile('strong_working_memory', 'Strong memory', 'Keeps many details in mind at once.', 'positive', { intelligence: 1 }, { group: 'working_memory' }),
  profile('verbal_aptitude', 'Way with words', 'Learns language easily and explains things well.', 'positive', { intelligence: 1, social: 1 }, { group: 'language' }),
  profile('spatial_reasoning', 'Spatial thinker', 'Easily pictures how shapes and spaces fit together.', 'positive', { intelligence: 1, creativity: 1 }, { group: 'spatial' }),
  profile('number_sense', 'Good with numbers', 'Spots number patterns easily.', 'positive', { intelligence: 1 }, { group: 'numeracy_support' }),
  profile('pitch_memory', 'Good ear for music', 'Remembers tunes after hearing them once or twice.', 'positive', { creativity: 1 }, { group: 'pitch' }),
  profile('visual_imagination', 'Strong imagination', 'Pictures ideas vividly.', 'positive', { creativity: 1 }),
  profile('motor_coordination', 'Well coordinated', 'Picks up physical skills quickly.', 'positive', { strength: 1 }, { group: 'coordination' }),
  profile('aerobic_capacity', 'Natural endurance', 'Stays active for a long time without tiring.', 'positive', { strength: 1, health: 1 }, { group: 'endurance' }),
  profile('muscle_response', 'Builds muscle easily', 'Gains strength quickly from exercise.', 'positive', { strength: 1 }),
  profile('physical_resilience', 'Quick healer', 'Bounces back fast from illness and injury.', 'positive', { health: 1 }, { group: 'recovery' }),
  profile('settled_sleep', 'Sound sleeper', 'Sleeps well and wakes up rested.', 'positive', { health: 1, stability: 1 }, { group: 'sleep_profile' }),
  profile('emotion_regulation', 'Level-headed', 'Calms down quickly after getting upset.', 'positive', { stability: 1 }, { group: 'regulation' }),
  profile('social_approach', 'Outgoing', 'Enjoys meeting new people.', 'positive', { social: 1 }, { group: 'social_approach' }),
  profile('expressive_communication', 'Expressive', 'Shows feelings openly, which draws people in.', 'positive', { social: 1 }, { group: 'speech' }),
  profile('steady_appetite', 'Healthy appetite', 'Eats well and rarely skips a meal.', 'positive', { health: 1 }, { group: 'appetite' }),
  profile('attention_flexibility', 'Good concentration', 'Stays on task without getting distracted.', 'positive', { intelligence: 1 }, { group: 'attention' }),
  profile('task_initiative', 'Go-getter', 'Gets started right away, leaving time to do more.', 'positive', {}, { focusPoints: 1, group: 'initiation' }),
  profile('exceptional_reasoning', 'Gifted', 'Solves hard problems unusually well.', 'positive', { intelligence: 1 }, { birthChance: .005 }),
  profile('sensory_tolerance', 'Unbothered by noise', 'Stays calm in loud, busy places.', 'positive', { stability: 1 }, { group: 'sensory' }),
  profile('deliberate_processing', 'Slower learner', 'Needs more time to learn new things.', 'negative', { intelligence: -1 }, { group: 'processing' }),
  profile('working_memory_difficulty', 'Loses track easily', 'Often forgets instructions and details.', 'negative', { intelligence: -1 }, { group: 'working_memory' }),
  profile('language_processing_difficulty', 'Slow in conversation', 'Finds fast conversations hard to follow.', 'negative', { social: -1 }, { group: 'language' }),
  profile('spatial_processing_difficulty', 'Poor eye for design', 'Has trouble picturing shapes and layouts.', 'negative', { creativity: -1 }, { group: 'spatial' }),
  profile('dyscalculia', 'Dyscalculia', 'Numbers and math take extra time.', 'negative', {}, { focusPoints: -1, group: 'numeracy_support' }),
  profile('pitch_discrimination_difficulty', 'Tone deaf', 'Has trouble telling musical notes apart.', 'negative', { creativity: -1 }, { group: 'pitch' }),
  profile('developmental_coordination', 'Poor coordination', 'Takes longer to learn physical skills.', 'negative', { strength: -1 }, { group: 'coordination' }),
  profile('limited_endurance', 'Tires easily', 'Gets worn out quickly by physical activity.', 'negative', { strength: -1, health: -1 }, { group: 'endurance' }),
  profile('connective_tissue_vulnerability', 'Weak joints', 'Gets sprains and sore joints easily.', 'negative', { health: -1, strength: -1 }),
  profile('slow_recovery', 'Slow healer', 'Takes longer to get over illness and injury.', 'negative', { health: -1 }, { group: 'recovery' }),
  profile('interrupted_sleep', 'Restless sleeper', 'Wakes often and feels tired the next day.', 'negative', { health: -1, stability: -1 }, { group: 'sleep_profile' }),
  profile('stress_reactivity', 'Easily stressed', 'Gets stressed quickly and takes longer to calm down.', 'negative', { stability: -1 }, { group: 'regulation' }),
  profile('inhibited_temperament', 'Slow to warm up', 'Feels shy around new people.', 'negative', { social: -1 }, { group: 'social_approach' }),
  profile('speech_motor_difficulty', 'Speech difficulty', 'Finds it hard to speak clearly.', 'negative', { social: -1 }, { group: 'speech' }),
  profile('low_appetite_signals', 'Small appetite', 'Often eats too little.', 'negative', { health: -1 }, { group: 'appetite' }),
  profile('distractible_attention', 'Easily distracted', 'Loses time to distractions.', 'negative', {}, { focusPoints: -1, group: 'attention' }),
  profile('initiation_difficulty', 'Procrastinator', 'Puts off getting started and loses time.', 'negative', {}, { focusPoints: -1, group: 'initiation' }),
  profile('dyslexia', 'Dyslexia', 'Reading and spelling take extra time.', 'negative', {}, { focusPoints: -1, group: 'reading_support' }),
  profile('bipolar_predisposition', 'Bipolar risk', 'Has a higher risk of strong mood swings.', 'negative', { stability: -1 }, { birthChance: .008 }),
  profile('autism_individual', 'Autism: easily overwhelmed', 'Finds noisy, crowded places overwhelming.', 'negative', { social: -1 }, { birthChance: .008, group: 'autism_profile', inheritanceIds: ['autism', 'autism_individual', 'autism_pattern_profile'] }),
  profile('autism_pattern_profile', 'Autism: strong pattern sense', 'Spots patterns quickly but needs extra time to recharge.', 'mixed', { intelligence: 1 }, { focusPoints: -1, birthChance: .008, group: 'autism_profile', inheritanceIds: ['autism', 'autism_individual', 'autism_pattern_profile'] }),
  profile('gifted_dyslexic_profile', 'Gifted with dyslexia', 'Solves problems well, but reading takes extra time.', 'mixed', { intelligence: 1 }, { focusPoints: -1, group: 'reading_support', birthChance: .008 }),
  profile('musical_sensory_profile', 'Musical but noise-sensitive', 'Has a great ear for music, but noise is tiring.', 'mixed', { creativity: 1 }, { focusPoints: -1, group: 'sensory' }),
  profile('energetic_sensitive_profile', 'Energetic but easily stressed', 'Has energy to do more, but gets stressed quickly.', 'mixed', { stability: -1 }, { focusPoints: 1, group: 'regulation' }),
];
// Record 049: perks retired because they say nothing useful or repeat another.
// People who already have one keep it and its effects, but it is never drawn or
// inherited again.
const RETIRED_PROFILES = [
  profile('skin_barrier', 'Healthy skin', 'Skin rarely gets irritated.', 'positive', { health: 1 }, { group: 'skin' }),
  profile('enamel_resilience', 'Strong teeth', 'Rarely has dental problems.', 'positive', { health: 1 }, { group: 'dental' }),
  profile('eczema_predisposition', 'Prone to eczema', 'Gets itchy, irritated skin.', 'negative', { health: -1 }, { group: 'skin' }),
  profile('enamel_vulnerability', 'Weak teeth', 'Gets cavities easily.', 'negative', { health: -1 }, { group: 'dental' }),
].map(entry => ({ ...entry, birthChance: 0, retired: true }));
const RETIRED_LEGACY_IDS = new Set(['cooperative', 'needs_recovery', 'screen_sensitive', 'symmetrical_features', 'uneven_features',
  'resilient_skin', 'sensitive_skin', 'dental_difficulties']);
// Explicit successor profiles keep old parental traits relevant without drawing
// both the retired perk and its replacement. These are fictional trait-family
// links, not claims that one named clinical condition causes another.
export const LEGACY_INHERITANCE_SUCCESSORS = Object.freeze(Object.fromEntries(Object.entries({
  autism: ['autism_individual', 'autism_pattern_profile'],
  quick_learner: ['rapid_processing'],
  slow_learner: ['deliberate_processing'],
  vivid_imagination: ['visual_imagination'],
  social_ease: ['social_approach'],
  social_hesitancy: ['inhibited_temperament'],
  robust_constitution: ['physical_resilience'],
  delicate_constitution: ['slow_recovery'],
  even_tempered: ['emotion_regulation'],
  volatile_temper: ['stress_reactivity'],
  sharp_memory: ['strong_working_memory'],
  forgetful: ['working_memory_difficulty'],
  musical_ear: ['pitch_memory'],
  steady_hands: ['motor_coordination'],
  deep_sleeper: ['settled_sleep'],
  light_sleeper: ['interrupted_sleep'],
  sensitive_hearing: ['musical_sensory_profile'],
  sensory_resilience: ['sensory_tolerance'],
  spatial_talent: ['spatial_reasoning'],
  spatial_difficulty: ['spatial_processing_difficulty'],
  verbal_fluency: ['verbal_aptitude'],
  word_finding_difficulty: ['language_processing_difficulty'],
  expressive_face: ['expressive_communication'],
  natural_balance: ['motor_coordination'],
  clumsy: ['developmental_coordination'],
  stiff_joints: ['connective_tissue_vulnerability'],
  strong_endurance: ['aerobic_capacity'],
  low_endurance: ['limited_endurance'],
  wandering_attention: ['distractible_attention'],
  self_starter: ['task_initiative'],
  slow_to_start: ['initiation_difficulty'],
  bold: ['social_approach'],
  timid: ['inhibited_temperament'],
  calm_under_pressure: ['emotion_regulation'],
  easily_startled: ['stress_reactivity'],
  strong_appetite: ['steady_appetite'],
  low_appetite: ['low_appetite_signals'],
  movement_sensitive: ['developmental_coordination'],
  restless: ['energetic_sensitive_profile'],
  overcommitter: ['energetic_sensitive_profile'],
}).map(([id, successors]) => [id, Object.freeze(successors)])));

// Retain every legacy ID and its mechanics for historical saves, including old
// schema affinity migration and lifelong focus caps. Unmapped legacy traits have
// only a rare parental-inheritance route, never an independent birth chance.
export const BIRTH_CONDITIONS = [
  ...ACTIVE_BIRTH_CONDITIONS,
  ...RETIRED_PROFILES,
  ...LEGACY_BIRTH_CONDITIONS.map(entry => ({ ...entry, legacy: true, birthChance: 0, ...(RETIRED_LEGACY_IDS.has(entry.id) ? { retired: true } : {}) })),
];

const byId = new Map(BIRTH_CONDITIONS.map(entry => [entry.id, entry]));
export const getBirthConditions = person => (person?.conditions || []).map(id => byId.get(id)).filter(Boolean);
// Stored affinity includes the birth perks already applied once at creation.
// Sum opposing perks before deriving bounds; old saved values in -3..3 remain
// valid even when a perk would now allow a larger positive or negative total.
export const perkAffinityBonus = (person, key) => getBirthConditions(person).reduce((sum, entry) => sum + (entry.aptitudeChanges[key] || 0), 0);
export function aptitudeBounds(person, key) {
  const bonus = perkAffinityBonus(person, key);
  return { min: -3 + Math.min(0, bonus), max: 3 + Math.max(0, bonus) };
}
export const validateBirthConditions = ids => Array.isArray(ids) && ids.length <= MAX_BIRTH_CONDITIONS && new Set(ids).size === ids.length && ids.every(id => byId.has(id));
export const conditionFocusPoints = person => getBirthConditions(person).reduce((sum, entry) => sum + (entry.focusPoints || 0), 0);
export function conditionFocusLimits(person, stage) {
  const limits = {};
  for (const entry of getBirthConditions(person)) for (const [key, cap] of Object.entries(entry.focusLimits?.[stage] || {})) limits[key] = Math.min(limits[key] ?? 4, cap);
  return limits;
}
export function generateBirthConditions(random, parentConditions = []) {
  const parents = parentConditions.slice(0, 2).map(ids => new Set(ids.flatMap(id =>
    [id, ...(LEGACY_INHERITANCE_SUCCESSORS[id] || [])])));
  const carryingParents = ids => parents.filter(parent => ids.some(id => parent.has(id))).length;
  const candidates = ACTIVE_BIRTH_CONDITIONS.filter(entry => random() < entry.birthChance
    * (1 + INHERITANCE_CHANCE_BOOST_PER_PARENT * carryingParents([entry.id, ...(entry.inheritanceIds || [])])));
  for (const entry of LEGACY_BIRTH_CONDITIONS) {
    if (LEGACY_INHERITANCE_SUCCESSORS[entry.id] || RETIRED_LEGACY_IDS.has(entry.id)) continue;
    const parentCount = carryingParents([entry.id]);
    if (parentCount && random() < LEGACY_INHERITANCE_CHANCE_PER_PARENT * parentCount) candidates.push(entry);
  }
  // Shuffle before truncating so the five-condition cap never favors catalog order.
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(random() * (i + 1)));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const groups = new Set();
  return candidates.filter(entry => {
    if (!entry.group) return true;
    if (groups.has(entry.group)) return false;
    groups.add(entry.group);
    return true;
  }).slice(0, MAX_BIRTH_CONDITIONS).map(entry => entry.id);
}
export function applyBirthConditions(person) {
  const changes = {};
  for (const entry of getBirthConditions(person)) for (const [key, amount] of Object.entries(entry.aptitudeChanges)) changes[key] = (changes[key] || 0) + amount;
  person.aptitudes ??= {};
  for (const [key, amount] of Object.entries(changes)) person.aptitudes[key] = (person.aptitudes[key] ?? 0) + amount;
  return person;
}
export function assignBirthConditions(person, seed = 0, parents = []) {
  if (Array.isArray(person.conditions)) return person;
  let value = 2166136261;
  for (const char of `${seed}:${person.id}:birth-conditions`) value = Math.imul(value ^ char.charCodeAt(0), 16777619) >>> 0;
  const random = () => { value = (Math.imul(value, 1664525) + 1013904223) >>> 0; return value / 4294967296; };
  person.conditions = generateBirthConditions(random, parents.map(parent => parent.conditions || []));
  return applyBirthConditions(person);
}
