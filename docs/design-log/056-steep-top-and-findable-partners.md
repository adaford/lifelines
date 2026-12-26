# A steep top, and partners worth finding (27 December 2026)

The owner noticed that heirlooms asking for a 10/10, such as Fame 10.0, sat among the easier ones, when a 10 of anything should be incredibly difficult because the scale is logarithmic: there is a big difference between 9.8 and 9.9 of any stat, Fame, Lifestyle and relationships included. They also asked why it is so hard to date someone with 8.0+ Attractiveness, when a moderately good dating value should not make that rare.

Both were right. The ratings only slowed to 35% speed near 10, Fame and relationships did not slow at all, and family support was added at full size on top. A player who cared for themself saw 10.0 in most ratings by 40. And nobody with a dating potential of 6.0 or less could meet anyone at 8.0+, however long they waited.

**The rule.** Every 0–10 scale is steep from 8.0 to 10. A gain counts in full up to 8.0. Above it, a gain slows with the distance left, at `((10 - value) / 2) ** 2.5` of its ordinary size. `climb` in `rating-changes.js` applies it, and the two numbers are `SCALE_BALANCE` in `balance.js`.

| Step | Ordinary gain it takes | Fame at full focus (+0.6 a year) |
| --- | --- | --- |
| 8.0 to 9.0 | 2.4 | 4 years |
| 9.0 to 9.5 | 6.9 | 12 more |
| 9.5 to 9.8 | 31.5 | about 50 more |
| 9.8 to 9.9 | 77 | longer than a life |

So 9.8 to 9.9 costs about twice the whole climb from 8.0 to 9.8. The slowdown is worked out over the whole gain, so one large gain goes as far as many small ones and none can jump to 10.

- **It covers** the seven ratings of everyone (after the directional response of 003), Fame, every relationship, a new parent bond, starting Fame, the support a partner and children give Social and Mental stability, and inherited ratings above the parents' mean, so two outstanding parents do not simply have children born at 10.
- **It leaves alone** every loss, everything up to 8.0, timed modifiers, grades and activity results, and Lifestyle, which already worked this way: from 9.9 to 10.0 it needs ten times the resources. No life in these runs passed 9.6, before or after.
- **Heirlooms still add a flat +0.1** (055), after everything else and past 10. They are now the usual way to see a 10.
- **Rounding.** Ratings are still stored to two decimals, so a yearly gain under 0.005 is lost. In these runs training levelled off at about 9.5, relationships at about 9.4 and Fame at about 9.7, so a 10.0 in Fame or a relationship is out of reach for now.
- **Fame is stored to two decimals**, no longer one, so that a slow year still counts. "Your year in the spotlight" is written only when the printed tenth moves.
- **Previews agree.** A focus row shows no plus sign for a gain too small to be kept, as it already did at 10. Fame's sign now follows the same rule.
- How to play says it in one sentence: "Above 8, each step toward 10 takes longer than the last."

**How often a life now sees a printed 10.0** (60 scripted lives per style, the same seeds before and after, heirlooms included; the median age is in brackets):

| Style and scale | Before | Now | Now, for 9.5 |
| --- | --- | --- | --- |
| Study first: Intelligence | 93% (29) | 13% (45) | 72% (32) |
| Study first: Creativity | 83% (42) | 0% | 25% (60) |
| Self-care first: Health | 75% (62) | 3% (85) | 53% (84) |
| Self-care first: Mental stability | 97% (35) | 0% | 88% (65) |
| Self-care first: Social | 92% (31) | 0% | 73% (50) |
| Sport first: Strength | 98% (37) | 22% (65) | 92% (47) |
| Extracurricular first: Creativity | 100% (43) | 7% (83) | 62% (61) |
| Self-care first: Fame | 22% (37) | 0% (highest 9.7) | 10% (47) |
| Family first: partner, parent and child bond | 53%, 67% and 90% | 0% (highest 9.4) | 0% |

Without heirlooms or family support, the highest rating in 144 single-minded lives was 9.57. Nothing else was tuned to offset the slower top (020).

**Lives already begun.** Loading changes nothing. Every rating, relationship and Fame value stays where it is, and only later gains are slower.

Family support is worked out from the current rating rather than stored, so the new rule could have lowered a rating the moment a save loaded. It does not: a life saved before this record keeps its flat support, and takes the new rule in the first year in which both give exactly the same ratings. `familyScale: 1` marks a life that uses it. The field is optional, may only be 1, and is set for new lives, heirs and new families. Schema 20 stays. An unrelated heir, who exists only as a preview until chosen, is previewed under the new rule: in 10 of 4,000 lives a rating of theirs reads a few hundredths differently.

**Meeting someone with 8.0+ Attractiveness.** A prospect's ratings were spread evenly within 2.2 of a middle set by dating potential, about 5.7 at a potential of 6.0, and looks then faded with age. The best possible match was therefore 7.9. Now looks have a long upper tail (`DATING_BALANCE.looksSpread`): the lower half of the pool, the typical person and every other rating are as before, one random draw still decides, and the last points follow the steep top, so nobody is met at 10.0.

Share of new people with 8.0+ Attractiveness, at ages 20 / 30 / 40:

| Dating potential | Before | Now | Finds one who says yes within 5 years of turning 20 |
| --- | --- | --- | --- |
| 5.0 | 0 / 0 / 0% | 6 / 4 / 2% | 25% |
| 6.0 | 0 / 0 / 0% | 11 / 7 / 4% | 45% |
| 6.5 | 4 / 0 / 0% | 14 / 9 / 5% | 67% |
| 7.0 | 11 / 2 / 0% | 17 / 12 / 6% | 79% |
| 8.0 | 24 / 14 / 1% | 26 / 19 / 10% | 95% |

People already met and saved do not change.

**Heirlooms.** Thirteen challenges move. Ids stay, families keep what they hold, and every case still has two mild, three moderate, three hard and two severe places, easiest first.

| Heirloom | Before | Now |
| --- | --- | --- |
| Shooting Star Plaque | Fame 10.0, hard | Fame 9.5, severe |
| Opening Night Ticket | Fame 10.0 for an extracurricular, severe | Fame 9.0 for one, hard |
| Twin Lockets | 10.0 with your partner, hard | 9.0, hard |
| Reading Lamp | Intelligence 10.0, moderate | the same, severe |
| Parlor Piano | Creativity 10.0, moderate | the same, severe |
| Schoolroom Abacus | Intelligence 9.0 at school, hard | 8.0, moderate |
| Childhood Sketchbook | Creativity 9.0 at school, hard | 8.0, moderate |
| Gold Star Pin | 100% Job performance, hard | 95%, hard |
| Model Rocket | 100% Career progress by 40, severe | by 45, hard |
| Cupid’s Arrow | partner with 8.0+ Attractiveness, severe | the same, moderate |
| Pressed Rose | partner with 6.0+, moderate | the same, mild |
| Three Bouquets | three new people in a year, mild | the same, moderate |
| Tailored Coat | Attractiveness 7.0 as an adult, moderate | the same, hard |

From now on a challenge may ask for a 10.0 only as a severe one, and only of a rating, which heirlooms themselves can lift. A target may be lowered later but not raised, because families already hold these.

In 80 first lives per style, the best style earned the plaque in 23%, the ticket in 8%, the lockets in 46%, the lamp in 6%, the piano in 10%, the abacus in 54%, the sketchbook in 46%, the pin in 40%, the rocket in 41% and the arrow in 90% (a player who waits for an 8.0+).

**What it replaces.** In 003, that the directional response is the only slowdown near 10 and that relationships have none. In 030, that Fame is kept to one decimal after its start. In 038, the even spread of a prospect's Attractiveness and the straight addition of inherited variation. In 055, the challenges and tiers in the table above.

**Unchanged.** The number and order of random draws, all ids, saved text, odds, focus rules and Lifestyle.

**Validation.**

- `npm test`: 893 tests, 886 passed, 0 failed and 7 skipped. The skips are the absent optional baselines listed in record 052.
- New `test/steep-top.test.js` (9 tests) covers the curve, ratings, Fame, relationships, inheritance, family support, saves from before this record, the `familyScale` field and the dating pool. Fourteen existing test files that expected one gain to finish the climb to 10, Fame in tenths, flat family support or the old heirloom targets now expect the new rule.
- Against the runtime frozen before this change (`.baselines/heirlooms`, local only): 988 saves from 120 played lives, 681 of them with a partner or children, loaded byte for byte and showed the same ratings, event and mortality odds and job offers in both builds. Percentiles follow the regenerated reference.
- `node scripts/verify-assets.mjs` passed: 44 local assets match source, all on token `steep-top`.
- `percentile-reference.js` was regenerated twice, and both runs gave git hash `5d4d5f6feebb04ac466cbd423699d5ca04e1a731`.
- No browser or visual checks were done, per the owner's preference.
