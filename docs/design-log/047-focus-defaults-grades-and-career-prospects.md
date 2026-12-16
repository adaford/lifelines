# Focus defaults, harder grades and career prospects (16 December 2026)

Four changes the owner asked for after starting school in a new life.

**Spare focus points are placed every year.** At the end of each year, and when an heir takes over, any unspent focus points are placed automatically (`placeSpareFocus`). First, any focus below its neutral amount is raised to it: 2 for an everyday focus, 1 for a joined activity. The rest goes to the lowest everyday focus, Family first on ties and then the usual order. For example, a child turning five now starts school with all nine points placed instead of eight, the ninth in Family.

Family is the default because it keeps untouched lives close to their old outcome, when the spare point rested. Over 100 seeded lives on default choices, Mental stability at 18 averaged 4.22 (was 4.40), 90 lives were alive at 30 (was 89), and the mean final age was 44.7 (was 44.9). Placing it in School instead gave 3.68, 82 and 41.4, because School focus costs Mental stability. Yourself gave 4.71, 95 and 46.9. You can still lower any focus during the year to rest, but the point is placed again the next year. This replaces the rule from records 015, 016 and 033 that a point returned when a timed effect expires stays unspent.

**Joining needs no free point.** Joining a school activity or a college sport now takes the points it needs from your largest other focus (`focusMakingRoom`), in the order Yourself, Family, Friends, then School or Work, and never below a required minimum. Leaving an activity places its point again straight away. The "Free one focus point" messages are gone.

**Grades are harder.** The study baselines for 0–4 points are now 50, 64, 76, 84 and 94, down from 50, 65, 80, 90 and 97. Intelligence still moves a grade by up to ten points either way. Intelligence 3.7 with 3 study points is now a B− (81.4, was B+) and with 4 an A− (91.4, was A). An average student (Intelligence 5) gets C, B and A at 2, 3 and 4 points. College grades use the same curve, so they are harder too.

**Career prospect.** Each sport and extracurricular has an integer career prospect from 1 to 10 (activity-prospects.js), shown on its card as "Career prospect: N/10" with a `?` help popup. It is a fictional rating of how much money the activity could lead to:

| Prospect | Activities |
| --- | --- |
| 10 | Basketball, football |
| 9 | Baseball, golf, drama |
| 8 | Soccer, tennis, modeling |
| 7 | Coding |
| 6 | Guitar, film club |
| 5 | Martial arts, cycling, piano, drums, robotics, creative writing |
| 4 | Swimming, track and field, volleyball, wrestling, lacrosse, figure skating, violin, debate, art, photography |
| 3 | Gymnastics, softball, triathlon, sport climbing, chess, flute, choir, math, science, school newspaper, student council |
| 2 | Cheerleading, fencing, cross-country, badminton, table tennis, rowing, diving, language club |
| 1 | Archery, orienteering, artistic swimming, volunteering |

A higher prospect pays more if you succeed but is harder to break into. Prospect 5 is neutral.

- **Chance:** a school fame invitation, a college-sport fame invitation and a professional athlete offer are multiplied by 1.5 − prospect/10. That gives 0.5 at 10 and 1.4 at 1.
- **Pay:** the Lifestyle that activity fame earns from its rating, and its cap of 3, are multiplied by 0.5 + prospect/10. That gives 1.5 at 10 and 0.6 at 1. Personal fame is unchanged.
- **Athletes:** a professional athlete's pay ceiling is multiplied by the same pay factor for their sport (`careerJob`), and the job card and help show the adjusted ceiling.

**Performance only.** Activity cards no longer show a Training line. Since record 042 an activity trains exactly the ratings it is graded on, so Training always repeated Performance.

**What stays the same.** IDs, the save schema (20), saved ratings, effects, pending choices and history are untouched. Loading a save never places points; placement happens only when a year advances, an heir takes over, or you join or leave an activity. Because grades, focus and fame odds changed, seeded lives play out differently, and the percentile reference was regenerated.

Cache token: focus-grades-prospects.

Validation: `npm test` ran 822 tests: 815 passed, none failed, and 7 were skipped. The skipped tests need the `.baselines/` frozen runtimes, which this clone does not have. Tests that pinned the old rules now check the new ones, using `test/helpers/spare-focus.js`, which restates the placement rule independently of the engine:

- spare points are placed and can still be lowered to rest;
- joining takes a point from one other focus;
- Intelligence 3.7 earns a B− at 3 points and an A− at 4;
- prospect scales fame and professional chances, and high-prospect sports are harder to go pro in;
- cards show Career prospect and no Training line.

Seeded fixtures that now roll differently resolve their pending choices. Pre-20 save fixtures keep one point unspent, as real old saves did. The percentile reference was regenerated twice with `node scripts/calibrate-percentiles.mjs --samples 2000 --seed 200001`, and both runs produced hash 6cd574ac43ef7fb13fc46606931322d1f2ea984b. `node scripts/verify-assets.mjs` passed: all 43 served files match their source and carry the new token. Browser and visual checks were not done, by the owner's preference.
