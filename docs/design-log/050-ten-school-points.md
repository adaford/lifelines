# Ten school focus points (20 December 2026)

**Rule.** School years (ages 5–17) share 10 focus points instead of 9 (`FOCUS_BALANCE.schoolBudget`). School, Friends, Family and Yourself at their neutral 2, plus a sport and an extracurricular at their starting 1, now add up to exactly the budget. Joining both activities therefore takes nothing from the everyday focuses. Toddlers still share 10 points and adults 8, and perks and events still add to or subtract from the total.

This replaces the 9-point budget of record 042 and the nine-point example in record 047. The placement and joining rules of 047 are unchanged:

- A child who has joined nothing has two spare points at the new year. The first goes to Family and the second to School, so an untouched school year is School 3, Friends 2, Family 3, Yourself 2.
- Joining takes those raised points back first, leaving every everyday focus at 2.

**Effect on lives.** These are averages at age 18 over 200 seeded lives on each side, without changing any focus by hand:

| | Joins both activities, 9 points | Joins both, 10 points | Joins nothing, 9 points | Joins nothing, 10 points |
| --- | --- | --- | --- | --- |
| Intelligence | 5.38 | 5.55 | 4.37 | 5.44 |
| Mental stability | 3.37 | 4.04 | 4.14 | 3.62 |
| Attractiveness | 3.78 | 4.40 | 4.51 | 4.53 |
| High school GPA | 76.7 | 77.3 | 75.5 | 82.1 |
| Final age | 43.4 | 46.0 | 44.8 | 45.3 |

A child who joins both keeps Yourself at 2, which protects Mental stability and Attractiveness. A child who joins nothing studies more by default, which raises grades and Intelligence and costs some Mental stability. Nothing else was tuned to cancel this.

**Checked, not changed.** An activity still divides its training evenly between the ratings it is graded on, height excepted (record 042). All 28 sports and 22 extracurriculars follow it: one rating gets the full unit, two get half each, three get a third each.

**What stays the same.** IDs, the save schema (20), saved ratings, effects, pending choices, history and RNG state. Loading a save never places the tenth point; it appears as unspent and is placed when the next year begins. Year reviews recorded with the 9-point budget stay valid and keep their own total (`FOCUS_BALANCE.earlierSchoolBudgets`). Because school focus changed, seeded lives play out differently, and the percentile reference was regenerated.

Cache token: ten-school-points.

Validation: `npm test` ran 830 tests: 823 passed, none failed, and 7 were skipped because this clone lacks the older `.baselines/` frozen runtimes. Tests that pinned the 9-point budget now check 10, and a new test covers saves from the 9-point releases. As a one-off check, 1,233 states played in the previous version, 688 of them with a recorded 9-point year, all loaded unchanged and stayed playable. One heir test uses a new seed, because its old seed no longer produced the household it compares. The percentile reference was regenerated twice with the same hash (fa606c890119103931e59d448ad3a78262f38934). `node scripts/verify-assets.mjs` passed for all 43 served files. Browser and visual checks were not done, by the owner's preference.
