// Career prospect for each school activity, an integer from 1 to 10 (record 047).
// Fictional game ratings of how much money the activity could lead to, not
// real-world earnings data. A higher prospect pays more once you succeed and
// is harder to break into; a lower one pays less but success comes easier.
export const ACTIVITY_PROSPECTS = Object.freeze({
  sports: Object.freeze({
    basketball: 10, football: 10, baseball: 9, golf: 9, soccer: 8, tennis: 8,
    martial_arts: 5, cycling: 5, swimming: 4, track: 4, volleyball: 4, wrestling: 4,
    lacrosse: 4, figure_skating: 4, gymnastics: 3, softball: 3, triathlon: 3,
    sport_climbing: 3, cheerleading: 2, fencing: 2, cross_country: 2, badminton: 2,
    table_tennis: 2, rowing: 2, diving: 2, archery: 1, orienteering: 1, artistic_swimming: 1,
  }),
  extracurricular: Object.freeze({
    drama: 9, modeling: 8, coding: 7, guitar: 6, film_club: 6, piano: 5, drums: 5,
    robotics: 5, creative_writing: 5, violin: 4, debate: 4, art: 4, photography: 4,
    chess: 3, flute: 3, choir: 3, math_club: 3, science_club: 3, school_newspaper: 3,
    student_council: 3, language_club: 2, volunteering: 1,
  }),
});

export const NEUTRAL_PROSPECT = 5;
export function activityProspect(kind, id) {
  return ACTIVITY_PROSPECTS[kind]?.[id] ?? NEUTRAL_PROSPECT;
}
// Neutral at 5. Prospect 10 makes a breakthrough half as likely and pays 1.5
// times as much; prospect 1 makes it 1.4 times as likely and pays 0.6 times.
export const prospectChanceFactor = prospect => 1.5 - prospect / 10;
export const prospectPayFactor = prospect => .5 + prospect / 10;
