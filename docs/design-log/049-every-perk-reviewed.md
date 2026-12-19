# Every perk reviewed (20 December 2026)

The owner asked for every inherited perk to make sense in words, for the wording to be tighter, and for bad perks to be removed. All 148 perks were read together with their effects: the 48 a new life could be born with, and the 100 older ones that can still pass down in families that carry them.

**Every perk now explains itself.** Each has its own name and one sentence of at most 12 words, in the style of record 048. The 100 older perks used to show no sentence on their cards; now they do. Names that were vague or clinical changed, for example "Wandering attention" to **Daydreamer** ("Full of ideas but rarely pays attention") and "Low appetite" to **Picky eater**. Eight of the 48 from record 048 were tightened again where the words did not match the effect. "Flexible attention", for example, is now **Good concentration**, the opposite of Easily distracted.

**Twelve perks are retired.** They are never drawn or inherited again:

| Retired | Why |
| --- | --- |
| Healthy skin, Prone to eczema, Strong teeth, Weak teeth | Skin and teeth do not explain a change in how well someone builds Health |
| Glowing skin, Sensitive skin, Bad teeth | Older versions that led only to the four above |
| Team player | Working well with others does not explain a loss of Strength |
| Balanced features, Uneven features | Repeat Good-looking and Plain looks |
| Needs more rest | Repeats Easygoing |
| Screen fatigue | Repeats Loves crafts |

Anyone who already has a retired perk keeps it, with its effects and a readable card. This leaves 44 perks for new lives: 20 helpful, 20 challenging and four mixed, so the balance of record 034 holds. New lives carry slightly fewer perks, because each remaining perk keeps its own chance.

**What stays the same.** Every perk's ID, effects and group, and the chance of every perk that remains. The save schema (20) is unchanged, and loading a save changes nothing. People born from now on can get different perks from the same seed, because fewer perks are rolled, so the percentile reference was regenerated. Over 3,000 seeded lives on each side, the mean final age was 44.7 before and 44.9 after, which is within random noise.

This replaces the hidden descriptions of the older perks and the count of 48 in records 034 and 048.

Cache token: every-perk-reviewed.

Validation: `npm test` ran 829 tests: 822 passed, none failed, and 7 were skipped because this clone has no `.baselines/` frozen runtimes. The wording test now covers all 148 perks, and a new test proves that retired perks survive a reload but are never drawn or passed on. A comparison with the previous version found no change to any perk's effects or group. Seeded fixtures whose people now get different perks use new seeds, and the parent-death check in `yearly-systems.test.js` now allows for the normal spread between seeds. The percentile reference was regenerated twice with the same hash (454798835a6fd33783faef9e1b29b527947ce90e). `node scripts/verify-assets.mjs` passed for all 43 served files. Browser and visual checks were not done, by the owner's preference.
