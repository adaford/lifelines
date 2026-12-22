# Short help everywhere (22 December 2026)

The owner asked to remove the explanation from the Sports and Extracurriculars rows and to make every `?` popup and explanation spot about ten times simpler: one or two sentences each, with no long paragraphs.

**The activity note is gone.** The line that record 053 placed above the Sports and Extracurriculars rows is removed, along with its `.focus-note` style. Explanations live only in `?` popups again, with no exception in the Focus panel. The rule the note described is now one sentence of the Sports, Extracurriculars and College help.

**Every popup is one or two sentences.** Each `?` popup now shows one paragraph of at most two short sentences and 45 words. Some examples:

| Popup | Now reads |
| --- | --- |
| Sports focus | Your sport trains the stats it is graded on; skipping it lowers Strength and Social, and at 0 points your success can slip. Strong results help with college and can earn a scholarship at A- or better. |
| Your focus, at school | Share 10 points; School, Friends, Family and Yourself take 0–4, and 2 is neutral. Sports and Extracurriculars take 0–2 once you join. |
| Health | Self-care raises it, illness and aging lower it, and low Health raises disease risk. |
| College or career | Colleges judge your high school GPA and your best sport or activity, and an A- or better may earn a scholarship. Harder colleges need more study but lead to better jobs. |
| Fame | More Sports focus builds fame and less lowers it, with a 2% chance this year that it ends. Fame boosts your Social growth and household Lifestyle. |

- **Stats.** Each stat gets one sentence. Your own stat adds a second sentence only when its pill shows an aptitude badge, such as "Your +2 natural aptitude makes its yearly gains bigger and losses smaller." Fame's +5 Social bonus joins that sentence ("Fame and your +1 natural aptitude make…"), because it feeds the same response formula. Popups opened from other people's cards carry no id and cannot tell whose stat it is, so they add one general sentence about plus and minus badges.
- **Careers and colleges.** A job's popup is its description, because the card already shows Base Lifestyle, the stat weights and skill fit. Advancement potential is the role's advancement description plus one line on the Lifestyle ceiling shown beneath it. A college's popup is its own description, because the card shows difficulty and career potential.
- **Variants.** College focus, college sports, famous activities and personal fame each still get their own text, also within two sentences.
- **Lists that stay.** A toddler activity's popup still lists its effects ("+Strength", "+Social"). A stat's timed effects still list beneath its sentences, such as "Household support: +0.50 Lifestyle (1 year remaining)". These lines show current values rather than explain a rule.
- **Dropped details.** Offer frequency, sign-scale tables, focus capacity and minimum notes, event chance notes, aptitude ranges and perk accounting, the logarithmic Lifestyle scale, the height percentile line and the saved-offers note are gone from help. The rules themselves are unchanged.
- **Dead entries.** The `stats` and `affinity` entries are deleted. No button opened them, and tests already required that none does.

**Other explanation spots.**

- How to play keeps its seven headings, and each item is at most two sentences. School now says that sports and extracurriculars help you get into college. Stats still names natural aptitude. Each year says most focuses take 0–4 points, with budgets still from `focusBudget` (045).
- This year's odds: "Each event rolls on its own, and at most five happen in a year. Your age, focus and ratings shift these odds."
- Choose a college sport: "Your team shares your focus points. Switching sports resets your college success and ends fame from the old sport."
- Short status lines (such as "No sports offered this year.") and perk, job, college and activity descriptions were already one or two sentences and are unchanged.

**What it replaces.** This record replaces the help wording of earlier records. Examples are 053's note and activity paragraphs, 052's School GPA help, 047's sentence that joining takes a point from your largest other focus, 044's crying help and 038's dating potential help. The rules those records describe are unchanged.

**Unchanged.** Only text changed: no rule, rating, odds, random draw, save field or ID. Saves load exactly as before, and opening help still never writes the save. The percentile reference is byte-identical.

Cache token: `short-help`.

**Validation.**

- `npm test`: 853 tests, 846 passed, 0 failed and 7 skipped. The skips are the absent optional baselines listed in record 052.
- Two new DOM tests:
  - A sweep opens every help button on the Year, Career and Family tabs across eleven lives. Each popup must be one or two sentences and at most 45 words, and the sweep must reach 41 named topics. The lives are a baby, a toddler, a school child, famous sports and personal-fame teens, a famous adult, a college choice, a college athlete, a working adult, a new partner and an adult meeting people. The sweep also checks the college sport note and career prospect help.
  - The activity rows carry no note, and their help reads exactly as above.
- Existing DOM assertions in `test/app.test.js` and `test/dating-save.test.js` that quoted the old wording now check the new wording. The record 053 note test is replaced by the activity-row test above.
- `node scripts/verify-assets.mjs` passed: 43 local assets match source, all on token `short-help`.
- `git diff --stat percentile-reference.js` is empty.
- A clean checkout of the commit passed its suite, with only baseline-dependent skips.
- No browser or visual checks were done, per the owner's preference.
