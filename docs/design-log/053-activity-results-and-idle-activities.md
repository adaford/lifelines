# Activity results and idle activities (22 December 2026)

The owner found it too easy to do well enough in an activity without effort: Intelligence 7 with 0 points held science club at C+ for years. They asked for three changes. Idle activities should slip unless the player's ability is extremely high. Very good and very poor results should bring good and bad events. A note at the top of Sports and Extracurriculars should say that these activities matter for college, just like grades, and that scholarships need A- to A+ and are never guaranteed.

**Idle activities slip.** An activity's success still changes each year by 0.35 × (performance − 5), plus 0.6 for each focus point above 1, plus up to ±0.36 of chance. At 0 points the step is now −1.4 instead of the −0.6 of record 007's formula. An idle activity therefore falls every year unless the abilities it is graded on average 9 or more: 9 holds and 10 still gains 0.35.

- In the owner's example, science club at Intelligence 7 and 0 points now loses 0.7 a year: C+ becomes C, C-, D+ and D over four years. It used to gain 0.1.
- An average performer loses 1.4 a year instead of 0.6.
- 1 and 2 points, a famous activity's third point and chance are unchanged. A famous activity after school follows the same 0-point rule, because it uses the same formula.
- Paused activities still do not change. College sports have their own formula and are unchanged.
- The constants are in `SCHOOL_BALANCE` in balance.js: `activityPerformanceStep`, `activityPointStep`, `activityIdleStep` and `activityNoiseStep`.

**Activity result events.** Eight new automatic events (category "Activity results"), two good and two bad for each kind of activity:

| Event | When | Outcome |
| --- | --- | --- |
| Most valuable player (`sports_most_valuable_player`) | Sport at A- or better | Social +0.3 |
| Your family in the stands (`sports_family_in_the_stands`) | Sport at A- or better | Relationship +0.3 with each caregiver at home |
| Dropped from the squad (`sports_dropped_from_squad`) | Sport at D+ or worse | Social −0.25 |
| Extra drills ordered (`sports_extra_drills`) | Sport at D+ or worse, ages 5–16 | Sports needs 2 points next year |
| First place at regionals (`club_regional_first_place`) | Extracurricular at A- or better | Social +0.3 |
| An award on the wall (`club_award_framed`) | Extracurricular at A- or better | Relationship +0.3 with each caregiver at home |
| Left out of the competition (`club_left_out`) | Extracurricular at D+ or worse | Social −0.25 |
| Extra practice required (`club_extra_practice`) | Extracurricular at D+ or worse, ages 5–16 | Extracurriculars needs 2 points next year |

- **Trigger.** An event reads the earned success of a current school activity at the start of the year: the grade shown as Success, at ages 5–17. A paused activity, or one still at N/A, causes nothing.
- **Thresholds.** Good events need success 8 or more (A-, the same bar as an activity scholarship) and at least 1 point in the activity that year. Bad events need success below 4 (D+ or worse), whatever the points. These mirror the report card events at GPA 90 and 70.
- **Odds.** Each event starts at base chance 0.01, with the usual personal multiplier of 3. The success then passes through the stat-factor curve of record 042, with 5 as neutral. One event has about 5% a year at A- (success 8), 8% at 9 and 12% at A+ (10). A bad event has about 1.6% just below 4, 5% at 2 and 12% at 0.
- **How they roll.** They count as stat-driven events, as report card events do, so the random-event split and ratio of record 042 do not thin them. Repeat suppression and the five-event limit apply. They belong to no rating pool.
- **Required practice.** The extra-practice events set a one-year minimum of 2 points, the usual maximum. They stop at age 16, so the required year falls in school. As with every minimum, the activity cannot be left while it applies.
- **Standing rules.**
  - None changes a stat that grades the activity (032). Eligibility enforces this: an outcome that would change a stat grading the current activity cannot occur for it. Debate, drama, student council, volunteering, language club and film club are graded partly or wholly on Social, so they never get the two Social events. No sport is graded on Social.
  - Mental stability is untouched (029).
  - Each event has a real consequence (039).
  - Rating and relationship changes are permanent; the only timed effect is the one-year focus minimum (003, 016, 034).
  - Stories are one sentence of at most 25 words (041, 046).
- **Cause notes.** A result event saves a cause such as "Your Soccer success (A) contributed to this event.", captured before the year's routine like every other cause (022).

**The college note.** During school the Focus panel shows one line above the Sports and Extracurriculars rows: "Sports and extracurriculars matter for getting into college, just like grades: a stronger result opens better colleges. Only A- to A+ can earn a scholarship, and it is never guaranteed."

- The owner asked for this visible note. It is a deliberate exception to keeping explanations in `?` popups.
- It describes rules that already existed. Admission counts the better of the two activity results alongside the high-school GPA. Activity scholarships (record 036) need success 8 and are rolled for each college. `collegeAdmissionChance` and `scholarshipFor` in college.js are unchanged.

**Help text.**

- Sports and Extracurriculars help each gain two paragraphs: the 0-point rule, the result events, and colleges and scholarships.
- College help now says that the better activity result counts and that an A- or better in grades or an activity can earn a scholarship that is never guaranteed.
- A famous activity's help mentions the 0-point rule.

**Effect on play.** 400 seeded lives (seeds from 900001, first life, to age 18) under three activity plans. "First offer" joins the first activity offered in each category, and "best fit" joins the offer the player performs best at. The last row keeps the new events but restores the old 0-point step, which isolates the decline:

| Plan | Good result events per life (lives with one) | Bad result events per life (lives with one) | Results at 18: A- or better / D+ or worse |
| --- | --- | --- | --- |
| First offer, 1 point each | 0.32 (20%) | 0.65 (39%) | 27% / 42% |
| Best fit, 2 points each | 2.38 (87%) | 0.01 (1%) | 94% / 1% |
| First offer, 0 points each | 0 | 3.79 (97%) | 0% / 100% |
| The same with the old 0-point step | 0 | 2.73 (91%) | 1% / 95% |

At 1 point, an activity graded on below-average abilities already declined before this change. That decline is unchanged, but it can now bring setbacks. Choosing activities that fit and giving them 2 points makes the good events common.

**What stays the same.** The schema stays at 20 and saved lives load unchanged.

- No field is added. The new minimums use the existing validated `focusMinimums` effect field.
- No stored text is rewritten. Every existing ID is kept, and the eight new event IDs are permanent from now on.
- Existing routines keep their number and order of random draws. A result event adds the usual shuffle and roll draws only in a year when it can occur, so seeded lives with an extreme activity result play out differently.
- The percentile reference did not change. Its calibration lives never join activities, so neither rule reaches them. Two runs of `node scripts/calibrate-percentiles.mjs --samples 2000 --seed 200001` both reproduced the committed file byte for byte (hash 47d41b1976cdd86016afa517dd3bdc0112332ab4, the same as record 052).

Cache token: activity-results.

Validation: `npm test` ran 852 tests: 845 passed, none failed, and 7 were skipped because this clone lacks the older `.baselines/` frozen runtimes. New tests (`test/activity-results.test.js` and one DOM test) cover: the 0-point step at each ability level and the owner's C+ example; 1 and 2 points and a famous activity's third point matching, exactly, the runtime frozen before this change (`.baselines/big-events`, local only); the eight events' grades, ages, signs and stat-driven class; their gates and odds (N/A, paused, idle excellence, the other activity, ages); no outcome changing a stat that grades any of the 50 activities; rolled rewards, setbacks, family relationship changes, the required-practice minimum and their saved causes, each surviving reload; and the note's position and wording, the help paragraphs, and the note appearing only during school. Eight existing tests were updated for the intended changes: five that expected the old 0-point step or its previews, and three that count the catalog. `node scripts/verify-assets.mjs` passed: all 43 served files match their source and carry the new token. Browser and visual checks were not done, by the owner's preference.
