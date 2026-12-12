# Simple crying (12 December 2026)

Crying at ages 0–1 is now one rule, and the game describes it that way. Each cry level above 3 raises all seven of your ratings (Intelligence, Strength, Attractiveness, Social, Creativity, Health and Mental stability) by 0.1 a year and lowers each parent's or guardian's Health, Mental stability and Relationship by 0.1. Each level below 3 does the opposite, and level 3 changes nothing. So level 5 gives you +0.2 and your parents −0.2, and level 1 gives the reverse. Lifestyle and Height are not affected, and the default cry level stays 1. This is a game rule, not advice about real babies.

- **Constants.** The amounts are `CRY_BALANCE` in `balance.js`: `neutralLevel` 3, `playerStep` 0.1 and `parentStep` 0.1. Natural aptitude still scales the size of a rating change, as it does for focus. Rating limits, yearly variation and rounding apply as usual. None of these changes the direction of a change.
- **Separate from care.** The engine applies crying once a year, apart from family care and natural development. Infant skill practice now comes from care alone. A baby's Health and Mental stability change only through crying and events.
- **Other babies.** Babies the game develops on its own, such as your children, count as level 3. They no longer get the boost the old curve gave at that level.
- **Preview and help.** The Expected changes box now shows two lines: "++ All your stats" for you and "-- Health, Mental stability and Relationship (Dad, Mom)" for your parents. The signs follow the level: one sign at levels 2 and 4, two at levels 1 and 5. A rating already at its limit drops out of its line, and level 3 shows "Cry level 3 changes nothing." The Cry level help and the Babies entry in How to play describe the rule in a sentence.
- **Year review.** Parents' Health now appears in the year review, above Mental stability and Relationship. Record 042 already said Health was shown there, but the code showed only Mental stability and Relationship. This record brings the code into line with 042.

Supersedes:

- the crying rules of 005: Intelligence about −0.28 at level 1 and +0.41 at level 5, doubled infant Mental stability, and caregiver crying strain;
- the sentence of 042 on caregivers' Health;
- the crying rules in the original spec: the Ages 0–1 bullet and crying paragraphs of game-rules.md, the Ages 0–1 row and crying paragraph of handoff.md, and the crying bullet of agent-rules.md.

The old rule mainly trained Intelligence and never trained Strength or Attractiveness. It cost parents up to 0.9 Mental stability and 0.15 Health, and louder crying raised parent relationships. Louder crying now lowers them.

Saves keep `cryLevel` and `babyChoice` with the same meaning and range. The schema stays at 20, and no IDs or stored text change. A baby saved mid-infancy follows the new rule from its next year. The yearly routine takes the same random draws in the same order. Seeded lives still differ from earlier releases, because babies' ratings differ and events depend on ratings. The percentile reference was regenerated, and its metadata now records `cryBalance` in place of `infantStabilityMultiplier`. Cache token: simple-crying.

Validation: `npm test` ran 818 tests: 811 passed, none failed, and 7 were skipped. The skipped tests need the `.baselines/` frozen runtimes, which this fresh clone does not have.

- The crying tests check the rule itself: one step per level for every rating, parents moving the opposite way, previews that match the year, and forecasts that change nothing.
- Two long seeded fixtures had depended on chance household-support effects: a version-5 childless life and a young heir's household. They now clear those effects themselves.
- A second run of the percentile reference matched the first byte for byte.
- `node scripts/verify-assets.mjs` passed: all 42 served files match their source and carry the new token.

Browser and visual checks were not done, by the owner's preference.
