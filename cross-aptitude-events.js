// Rare fictional experiences can change a different natural aptitude by one.
// Each ordered pair has both an encouraging and a discouraging experience.
export const APTITUDE_EVENT_STATS = ['health', 'stability', 'attractiveness', 'intelligence', 'strength', 'social', 'creativity'];
// Source stats shape participation, selection or response, not unrelated external incidents.
// Keep these encounters suitable from age five through adulthood unless gated below.
const experiences = {
  health: {
    stability: [
      ['Helping walkers to shelter', 'During a storm on a hike, you help a ranger guide tired walkers to shelter.'],
      ['Illness keeps coming back', 'Repeated illness keeps sending you back for treatment, and you start dreading setbacks.'],
    ],
    attractiveness: [
      ['A place in the outdoor portrait project', 'Your energy on a community walk helps you keep up with a photographer’s outdoor portrait sessions; regular coaching in posture and presentation changes how you carry yourself.'],
      ['A skin infection leaves its mark', 'An infection while you are already sick leaves lasting marks on your skin.'],
    ],
    intelligence: [
      ['A naturalist takes you along', 'You keep up on a long nature walk, and a naturalist teaches you to identify plants.'],
      ['Illness interrupts your tutoring', 'Being sick keeps you out of tutoring, and you fall behind.'],
    ],
    strength: [
      ['A circus instructor offers lessons', 'A visiting circus instructor notices your energy and teaches you balance and tumbling.'],
      ['Illness interrupts physiotherapy', 'Illness keeps you from finishing physiotherapy, and your movement never fully recovers.'],
    ],
    social: [
      ['The walking club saves you a place', 'You never miss the walking club, so its organizer has you welcome newcomers each week.'],
      ['Your group replaces you', 'After too many sick days, a club gives your place to someone else.'],
    ],
    creativity: [
      ['Sketching on an expedition', 'Healthy enough for a long outdoor trip, you learn to sketch landscapes from a visiting artist.'],
      ['Your workshop place is withdrawn', 'An art workshop gives away your place after you miss too many sessions sick.'],
    ],
  },
  stability: {
    health: [
      ['A nurse asks you to help', 'Your calm at a health event leads a nurse to make you a helper, teaching you good habits.'],
      ['Worry ruins your sleep', 'Worry keeps you awake for weeks, and the lost sleep wears down your health.'],
    ],
    attractiveness: [
      ['A costume designer needs a model', 'You stay patient through a chaotic costume fitting, and the designer offers regular help with clothes, posture, and presentation.'],
      ['A grooming appointment becomes overwhelming', 'Distress during a grooming appointment makes it hard to stay still or explain that you need a pause; an accidental scalp injury leaves lasting marks and makes future grooming harder.'],
    ],
    intelligence: [
      ['A puzzle maker becomes your mentor', 'A puzzle maker notices your patience and teaches you to break problems into steps.'],
      ['Anxiety drives you from a course', 'Anxiety after a hard lesson keeps you from going back to the course.'],
    ],
    strength: [
      ['A climbing coach takes an interest', 'You stay calm after a failed climb, and the coach offers you lessons.'],
      ['Nerves interrupt your training', 'Nerves make you quit a training course before you learn the movements.'],
    ],
    social: [
      ['Asked to help settle a dispute', 'You stay calm during an argument, and an organizer asks you to help settle future disputes.'],
      ['A secret gets out', 'Someone spreads a worry you told them in confidence, and you stop opening up to people.'],
    ],
    creativity: [
      ['The mural artist hands you a brush', 'Rain ruins part of a community mural, and the artist asks you to help redesign it.'],
      ['Criticism drives you from a workshop', 'A harsh comment at a workshop upsets you so much that you stop making art for a while.'],
    ],
  },
  attractiveness: {
    health: [
      ['A portrait project includes a health coach', 'A community portrait project chooses you for your photogenic appearance and pairs you with a health coach whose practical support improves your lasting self-care.'],
      ['A seller exploits your insecurity', 'Hurt by remarks about your looks, you buy a fake beauty remedy that makes you sick.'],
    ],
    stability: [
      ['A photographer stands up for you', 'A photographer chooses your distinctive looks for an exhibition and firmly stops onlookers commenting on them, giving you a lasting example of setting boundaries.'],
      ['Your appearance becomes a cruel joke', 'Someone shares a photo of you with cruel captions, and the ridicule goes on for weeks.'],
    ],
    intelligence: [
      ['Behind the scenes at a photo studio', 'A photographer who takes your portrait invites you back to learn how lighting and lenses work.'],
      ['A tutor judges you by your looks', 'A tutor keeps brushing off your questions with comments about your looks.'],
    ],
    strength: [
      ['A dance director spots you', 'A dance director picks you at an audition and gives you lessons in balance and movement.'],
      ['A trainer makes you the target', 'A trainer keeps mocking your looks during group exercise, so you stop going.'],
    ],
    social: [
      ['The festival host recruits you', 'A festival host asks you to work the welcome desk and teaches you to put strangers at ease.'],
      ['Turned away from the group photograph', 'A group leaves you out of its publicity photo because of your looks.'],
    ],
    creativity: [
      ['A portrait artist invites you back', 'An artist paints your portrait, then invites you to experiment with costumes and backdrops.'],
      ['A costume contest turns cruel', 'A costume judge ignores your design and mocks your looks instead.'],
    ],
  },
  intelligence: {
    health: [
      ['A nurse answers all your questions', 'Your questions at a health fair get you invited to a nurse’s practical self-care sessions.'],
      ['A misleading health demonstration', 'A seller’s confusing pitch talks you into an unsafe remedy that makes you sick.'],
    ],
    stability: [
      ['You catch a scoring mistake', 'You spot an error in a competition’s scoring, and the organizers fix it.'],
      ['A competition’s rules prove confusing', 'You struggle to understand a competition’s new rules and repeatedly make mistakes despite explanations; correction in front of the group leaves unfamiliar situations harder to face calmly.'],
    ],
    attractiveness: [
      ['A costume conservator shares their methods', 'Your questions about an old costume impress its conservator, who teaches you how fabric, fit, and careful grooming change presentation.'],
      ['A skin treatment goes wrong', 'You misread a skin treatment’s instructions, and it leaves lasting marks.'],
    ],
    strength: [
      ['A coach shows you the slow-motion footage', 'Your questions lead a coach to show you slow-motion footage of the right technique.'],
      ['A drill goes wrong', 'You mix up the steps of a new drill and injure yourself.'],
    ],
    social: [
      ['Asked to explain the exhibit', 'A museum volunteer hears you explain an exhibit and asks you to help guide visitors.'],
      ['A cruel prank', 'A group gives you fake instructions on purpose and laughs when you follow them.'],
    ],
    creativity: [
      ['An inventor opens the workshop', 'You solve a problem at an invention fair, and the organizer invites you into the workshop.'],
      ['A construction kit defeats your plans', 'You struggle to understand a construction kit’s plans and to learn from repeated failed assemblies; frustration with the project makes you reluctant to try unfamiliar designs.'],
    ],
  },
  strength: {
    health: [
      ['A swimming instructor offers a place', 'A swimming instructor notices your strength and offers you a place in a course.'],
      ['A trip leader pushes too far', 'A trip leader refuses you breaks, and the exhaustion turns into a long illness.'],
    ],
    stability: [
      ['Trusted with the rescue rope', 'At a rescue demonstration, you are trusted to hold the safety rope under pressure.'],
      ['Left behind on the group walk', 'You can’t keep up on a group walk and get left behind, frightened and alone.'],
    ],
    attractiveness: [
      ['A movement director offers coaching', 'A movement director notices your strength and coaches your posture.'],
      ['A heavy display collapses', 'A display too heavy for you falls and leaves a scar on your face.'],
    ],
    intelligence: [
      ['A craftsperson offers an apprenticeship', 'A craftsperson sees you handle heavy materials and teaches you measuring and repairs.'],
      ['Shut out of the practical workshop', 'A workshop leader thinks you can’t handle the tools and bars you from the experiments.'],
    ],
    social: [
      ['The recess captain picks you first', 'Your strong throws at recess get you picked first and asked to help welcome new players.'],
      ['A team captain keeps shutting you out', 'A team captain keeps leaving you out at recess because you can’t keep up.'],
    ],
    creativity: [
      ['A sculptor invites you into the studio', 'You handle big clay pieces easily, and a sculptor invites you into the studio.'],
      ['A sculpture is too heavy to finish', 'A sculpture’s heavy parts keep collapsing on you, and you give up on it.'],
    ],
  },
  social: {
    health: [
      ['A retired nurse becomes a regular visitor', 'Chatting with a retired nurse turns into regular visits that improve how you look after yourself.'],
      ['Symptoms you can’t explain', 'You can’t explain your symptoms clearly at a clinic, and an illness goes untreated too long.'],
    ],
    stability: [
      ['Invited to help welcome newcomers', 'An organizer sees how easily you include strangers and asks you to run a welcome group.'],
      ['A misunderstanding becomes an argument', 'You can’t explain a private concern, and it turns into a public argument.'],
    ],
    attractiveness: [
      ['A costume maker becomes a friend', 'Chatting at a show leads a costume maker to help you find clothes and a style that suit you.'],
      ['A styling request is misunderstood', 'At a styling appointment, you struggle to explain what irritates your skin or object when the plan is unclear; an unsuitable treatment leaves lasting marks and makes self-care harder.'],
    ],
    intelligence: [
      ['A chess player takes you under their wing', 'A chat at the library leads a chess player to offer you regular lessons.'],
      ['A study circle falls out', 'You can’t settle arguments in your study group, so you quit and lose its help.'],
    ],
    strength: [
      ['A dancer offers to teach you', 'You chat with a dancer after a show, and they offer you regular lessons.'],
      ['A practice warning goes unheard', 'During paired practice, you struggle to make it clear that you are not ready for the next movement; the pair moves out of step, causing an injury that makes coordination harder afterward.'],
    ],
    creativity: [
      ['A storyteller invites you backstage', 'You chat with a visiting storyteller, who invites you to invent stories together.'],
      ['Your collaborator takes all the credit', 'You can’t speak up, and a partner claims your shared project as their own.'],
    ],
  },
  creativity: {
    health: [
      ['Your poster brings a nurse to visit', 'A nurse notices your imaginative health-fair poster and invites you to help make future displays, teaching you practical self-care along the way.'],
      ['An improvised project uses unsafe materials', 'Unable to find a workable design with the supplies provided, you try an unsuitable substitute without changing your plan; a serious skin reaction leaves your health more fragile.'],
    ],
    stability: [
      ['A puppeteer offers a place in the troupe', 'A puppeteer likes your homemade puppet and teaches you to act out hard feelings through it.'],
      ['A new workshop style leaves you stuck', 'A workshop asks you to express a difficult experience in an unfamiliar style; struggling to find another way to develop your work, you leave without that outlet and find later setbacks harder to manage.'],
    ],
    attractiveness: [
      ['A designer wants to develop your costume', 'A designer spots your handmade costume and teaches you about fit and color.'],
      ['A costume design is hard to adapt', 'You struggle to adapt a costume design to softer materials and keep a rigid piece that rubs your face during rehearsals; the repeated injury leaves a lasting mark and makes skin care harder.'],
    ],
    intelligence: [
      ['A museum engineer wants your idea', 'A museum engineer likes your homemade model and invites you to test designs with them.'],
      ['A prototype keeps failing', 'At an invention workshop, you struggle to imagine alternatives to a failed prototype and repeat the same unsuccessful approach; the experience makes unfamiliar problems harder to tackle.'],
    ],
    strength: [
      ['A coach tries the game you invented', 'A coach adopts an obstacle game you invented and has you help run it.'],
      ['A routine proves difficult to adapt', 'During a performance workshop, you struggle to invent a simpler version of a demanding movement and keep attempting one that does not fit the space; an injury leaves coordination harder afterward.'],
    ],
    social: [
      ['Your puppet show draws a crowd', 'A crowd gathers at your puppet show, and you’re asked to host more.'],
      ['Your project partner moves on', 'When a shared design is rejected, you struggle to suggest another approach and the project stalls; your partner moves on, leaving you less confident about future collaboration.'],
    ],
  },
};

// Retired in record 046: their cause does not plausibly lead to their effect.
// They stay defined for saved history but can no longer occur.
const RETIRED = new Set([
  'health_attractiveness_gain', 'stability_attractiveness_gain', 'stability_attractiveness_loss',
  'attractiveness_health_gain', 'attractiveness_stability_gain', 'intelligence_stability_loss',
  'intelligence_attractiveness_gain', 'intelligence_creativity_loss', 'social_attractiveness_loss',
  'social_strength_loss', 'creativity_health_gain', 'creativity_health_loss',
  'creativity_stability_loss', 'creativity_attractiveness_loss', 'creativity_intelligence_loss',
  'creativity_strength_loss', 'creativity_social_loss',
]);

export const APTITUDE_EVENTS = APTITUDE_EVENT_STATS.flatMap(source =>
  APTITUDE_EVENT_STATS.filter(target => target !== source).flatMap(target => [1, -1].map(direction => ({
    id: `aptitude_${source}_${target}_${direction > 0 ? 'gain' : 'loss'}`,
    ...(RETIRED.has(`${source}_${target}_${direction > 0 ? 'gain' : 'loss'}`) ? { retired: true } : {}),
    name: experiences[source][target][direction > 0 ? 0 : 1][0],
    description: experiences[source][target][direction > 0 ? 0 : 1][1],
    category: 'Rare turning points', minAge: 5,
    ...(source === 'strength' && target === 'social' ? { maxAge: 17 } : {}),
    baseChance: .00015, rare: true, kind: direction > 0 ? 'positive' : 'negative',
    statFactors: [[source, direction > 0 ? 'high' : 'low']],
    aptitudeChanges: { [target]: direction }, statChanges: { [target]: direction * .3 },
    modifiers: {}, years: 0,
  }))),
);
