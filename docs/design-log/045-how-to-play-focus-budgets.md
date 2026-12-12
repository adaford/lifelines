# How to play focus budgets (12 December 2026)

The Each year entry in How to play now says you share 10 points as a toddler, 9 as a school student and 8 as an adult. It used to say 10 for school students, even though record 042 set school years to 9 points. The numbers now come from `focusBudget`, the function the game uses for the budget itself, so the text stays correct if a budget changes later.

Only the wording changes. The budgets, the simulation, saves, RNG and IDs are untouched, and the percentile reference is byte-identical. Cache token: school-points-help.

Validation: `npm test` ran 818 tests: 811 passed, none failed, and 7 were skipped. The skipped tests need the `.baselines/` frozen runtimes, which this fresh clone does not have. The How to play test checks the new sentence. `node scripts/verify-assets.mjs` passed: all 42 served files match their source and carry the new token. Browser and visual checks were not done, by the owner's preference.
