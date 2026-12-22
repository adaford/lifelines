# Big moments and graded rewards (22 December 2026)

The owner asked for rarer, bigger events alongside the small ones, for school rewards that follow the grades, and for clearer GPA displays.

**Big moments.** 74 new events, rarer and larger than the everyday events of record 046. Each changes a rating, or a relationship, by 0.5 to 1.5. Two examples the owner named: a major fight with a parent costs 1.5 relationship points (`household_parent_blowup`), and finding a routine that clears your acne raises Attractiveness by 1 (`big_acne_cleared`).

- 57 personal events (`big_*`, category "Big moments") cover every age from toddler to 84: a spelling bee, braces coming off, mono, a year abroad, a marathon, a mentor, a car crash, a house fire, a bad fall in old age.
- 17 family events (`household_parent_*`, `household_partner_*`, `household_child_*` and `household_sibling_*`, category "Big family moments"). Fourteen change only a relationship, by 0.8 to 1.5. Three change one of your ratings: a parent who teaches you their trade (Intelligence +0.6, relationship +0.5), one who coaches your team (Strength +0.5, relationship +0.5), and a parent in intensive care (Mental stability −0.75).
- Largest change in each: 2 at 0.5, 16 at 0.6, 10 at 0.75, 13 at 0.8, 22 at 1, 7 at 1.25 and 4 at 1.5. Two personal events change two ratings: a personal trainer (Strength and Attractiveness, +0.6 each) and a car crash (Health −1.5, Mental stability −0.5). 42 are good and 32 bad. 13 have no rating cause and count as random events under record 042.
- They follow the standing rules. None changes the rating that causes it (032). Mental stability changes only for serious or sustained causes (029): a year of bullying, a car crash, a house fire, losing your savings to a scam, a parent in intensive care, and a year with a good therapist. Every one has a real consequence (039). Changes are permanent, except the one-year household support of the scam and the fire (003, 016, 034). Stories are one or two sentences of at most 25 words (041, 046).

**Their odds.** Most start at a base chance of 0.004 a year, major ones at 0.003, and a few at 0.001 or 0.002, through record 042's odds. A personal moment at 0.004 that a rating causes has about a 1 in 200 chance a year when that rating is neutral, and up to ten times that when it is extreme; family moments run a little lower. A new flag, `fixedOdds`, keeps their odds fixed (`keepsOwnOdds` in event-rates.js). Like major crises, they still count toward a rating's pool, but the pool floors of records 018 and 042 scale up only the everyday events. Without this, a thin pool, such as low Lifestyle in adulthood, turned "A lost front tooth" into a yearly event.

**Effect on play.** Over 300 seeded lives (first life only, seeds from 900001), before and after:

| | Before | After |
| --- | --- | --- |
| Events per year, ages 0–4 / 5–17 / 18–64 / 65+ | 0.79 / 1.12 / 1.70 / 2.17 | 0.81 / 1.28 / 1.87 / 2.29 |
| Years with no event | 23% | 21% |
| Changes of 1 or more, per life (before 18) | 0.16 (0.11) | 3.5 (0.7) |
| Changes of 0.5 to 1, per life (before 18) | 5.6 (1.1) | 9.1 (2.2) |
| Lives with no change of 1 or more | 255 | 14 |
| Mean age at the end of the first life | 69.1 | 68.1 |

The lifespan difference is within the sample's noise. The two sibling moments never appear in this sample, because a first life has no siblings. Adding events changes the number of yearly random draws, so seeded lives play out differently, and the percentile reference was regenerated.

**School rewards.** Finishing elementary or middle school with B+ (87) or better still offers three rewards to choose from, outside the five-event limit and without gameplay random draws. What changed (replacing the fixed +0.75 and the one reward per rating of record 042):

- The size follows the school's cumulative GPA: 0.5 at 87, plus 0.05 for each point above, so B+ 0.5, A- 0.65, A 0.8, A+ (97) 1.0 and 100 gives 1.15.
- Each offer varies by up to 0.1 either way, from the milestone's own seeded stream, and is saved in hundredths.
- There are 30 rewards: five for each of Strength, Attractiveness, Social, Creativity and Health, and five that raise two of them at half the amount each (a ski trip, a team sports camp, theater camp, a fashion design course and yoga classes). Each of the three offers starts from a different rating that can still rise.
- The choice shows the school's GPA at the top, with "Better grades bring bigger rewards".

**GPA displays.** The year review's report card shows "This year’s GPA", then "Cumulative GPA (middle school)" for the school that year belonged to. It no longer shows last year's grade with an arrow, which replaces the last bullet of record 051. On the Career tab, "School grades" lists each school started, one row per school year ("Kindergarten", "1st grade" through "12th grade") and the school's cumulative GPA, with the current school marked.

**Smaller changes.** The age at the top right no longer says "YEARS OLD"; screen readers still hear "Age". The year review no longer lists each parent's Lifestyle, which repeated your own Lifestyle.

**What stays the same.** The schema stays at 20 and saved lives load unchanged.

- A stage record can now keep `grades`, each year's grade keyed by the age the year started. The field is optional and validated: 1 to `years` entries, ages inside the stage and below the current age, grades from 50 to 100. Years graded before this release have no row; a save from before stage records shows its latest report under its year.
- Honors offered before this release were saved as rating names. They keep their old wording and +0.75. New offers are saved as `{ id, amount }`, validated against the reward list and the 0.4–1.25 range.
- Saved parent Lifestyle in year reviews stays in the save. No stored text is rewritten, and every existing ID is kept. The 74 event IDs and 30 reward IDs are permanent from now on.

Cache token: big-moments.

Validation: `npm test` ran 843 tests: 836 passed, none failed, and 7 were skipped because this clone lacks the older `.baselines/` frozen runtimes. New tests cover the 74 moments' sizes and odds flags, a parent blowup and an acne cure played through a year, big moments keeping their own odds inside a pool, graded and varied honors amounts, two-rating rewards, older +0.75 offers, forged reward offers and grade records, the report card wording, the Career-tab grade lists, the honors GPA and the age label. A compatibility test plays an honors year on the runtime frozen before this change (`.baselines/big-events`, local only) and checks that the new runtime loads that save byte for byte and resolves every reward exactly as before. Two seeded fixtures were adjusted because lives now roll differently: an old-schema doctor now gains fame, which version 2 saves could not store, so the fixture drops it, and an heir fixture clears a one-year household effect it does not test. The percentile reference was regenerated twice with `node scripts/calibrate-percentiles.mjs --samples 2000 --seed 200001`, and both runs produced hash 47d41b1976cdd86016afa517dd3bdc0112332ab4. `node scripts/verify-assets.mjs` passed: all 43 served files match their source and carry the new token. Browser and visual checks were not done, by the owner's preference.
