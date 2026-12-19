# Plain perk wording and good work news (19 December 2026)

Two changes the owner asked for.

**Perks use plain words.** All 48 perks a new life can be born with have a new description, and all but a few have a new name. Each description is one short sentence that says what the person is like. Disclaimers such as "this does not determine your eventual achievements" are gone, and so are clinical names. For example, "Deliberate processing" is now **Slower learner**: "Needs more time to learn new things." The card still lists the exact effects below the sentence. The wording avoids "you" and "this person" because the same cards appear for parents, partners and children.

This replaces the perk names and descriptions of record 034. Its rules stand: autism, dyslexia and dyscalculia carry no Intelligence penalty, and Bipolar risk is a risk and not a diagnosis. Perks remain fictional game rules. The 100 retired perks keep their names and stay undescribed on cards.

**Good work news always raises Lifestyle by at least 0.1.** A promotion used to add nothing once a parent had reached their job's pay ceiling, and near the top of the scale the raise was too small to see ("8.0 → 8.0"). Now:

- A parent's promotion or new job raises the household by at least 0.1, both as stored and as shown. When the normal raise falls short, that parent's career progress is increased until it does, past the job's ceiling if needed. Ordinary yearly growth still stops at the ceiling.
- The story counts up from last year's rating. If the other parent lost their job or died in the same period, the loss is shown first and the good news counts up from what is left.
- When the household has no room left (it already shows 9.9 or 10), no promotion is reported. The random draws are still taken. A new job is still reported, without numbers.
- Paid events (a study grant, a paid mural, paid weekend work) follow the same minimum. The support strength saved with the effect grows from 0.18 until the rise shows, up to the existing limit of 2. Support that already shows is unchanged.

Job losses and costs are unchanged.

Over 600 seeded lives to age 40, 265 of 1,023 promotions showed no increase before this change, and none do now. Mean household Lifestyle at 18 moved from 5.400 to 5.421.

**What stays the same.** Perk IDs, chances, effects and groups, the save schema (20) and the order of random draws are untouched. Loading a save changes nothing, and journal entries already written keep their numbers.

Cache token: plain-perks-good-news.

Validation: `npm test` ran 828 tests: 821 passed, none failed, and 7 were skipped because this clone has no `.baselines/` frozen runtimes. New tests cover promotions at nine Lifestyle levels, the top of the scale, a promotion beside a job loss, a new job, paid events, and the length and wording of every perk. The percentile reference was regenerated twice with the same hash (8fdc94b533cfe6fc4299a3919889c873a7da2848). `node scripts/verify-assets.mjs` passed for all 43 served files. Browser and visual checks were not done, by the owner's preference.
