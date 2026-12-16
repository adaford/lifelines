# Concise events (16 December 2026)

Every event that can still happen now tells one short, concrete incident: one sentence, two at most, and no more than 25 words (a new test enforces this). The owner asked for this after meeting "Appearance and a healthier routine: an interrupted place", whose story did not say what had happened.

**Retired.** Retired events keep their definitions, so saved history, effects and pending choices still resolve, but they never roll again. The new `retired` flag and `eventCanOccur` (event-rates.js) exclude them from the odds and from the stat pools.

- All 688 generated life-stage events from record 034 (`life_*`). Their titles and stories were assembled from parts and rarely described a real incident.
- 17 rare cross-aptitude events (`aptitude_*`) whose cause did not plausibly lead to their effect, such as a rigid costume piece scarring your face because you have low Creativity.

**Shortened.** About 225 live handwritten events got a shorter story, often a clearer title, and sometimes shorter choice text. This covers rare turning points, toddler and school incidents, adult and elder life, mental stability, household and fame events. IDs, choice IDs, effects and odds are unchanged.

**Added.** Retiring the generated set left many rating pools empty. For example, nothing was caused by low Social, by low Creativity after age three, or by any of a sibling's ratings. Record 042's rating-driven odds need a pool to act on, so 93 new handwritten events fill each pool that had become empty:

- 44 personal `everyday_*` events across all ages, six of which carry record 034's one-year household support (grants and costs).
- 12 parent events for players aged 3 to 17, kept as childhood experiences like the other parent events.
- 10 partner, 8 child and 19 sibling events.

Each follows the standing rules. It changes a different rating from the one that caused it (032), it never changes Mental stability, it has a real consequence (039), and its changes are permanent, apart from one-year household support (003, 016, 034).

**Effect on play.** Over 150 seeded lives, the share of years with no event rose from 20% to 25%. Events per year:

| Ages | Before | After |
| --- | --- | --- |
| 0–4 | 0.95 | 0.85 |
| 5–17 | 1.28 | 1.20 |
| 18–64 | 2.97 | 1.94 |
| 65+ | 2.75 | 2.76 |

Repeats within five years rose from 21% to 30%, and distinct events per life fell from 58 to 38. Retiring events also changes the number of yearly random draws, so seeded lives play out differently, and the percentile reference was regenerated.

**Old saves.** Stored text is never rewritten. Every changed event's previous title, story and choices were added to `LEGACY_EVENT_COPY` (event-copy-history.js) with a `shortDescription`. A saved story that matches the old text exactly now displays today's short wording under its saved title, and `recordedEventImpact` finds a renamed event's severity through its old title. Unknown or custom prose is shown unchanged. The save schema (20), saved ratings, effects, pending choices and RNG are untouched.

Cache token: concise-events.

Validation: `npm test` ran 821 tests: 814 passed, none failed, and 7 were skipped. The skipped tests need the `.baselines/` frozen runtimes, which this clone does not have. New tests check three things: live copy length, that retired events never get odds while their definitions remain, and that an old saved personal story and an old family story show today's wording without changing the save. Some seeded fixtures were adjusted because the lives now roll differently. A pre-20 fixture is capped to ±3 affinity, as real old saves were. Three fixtures clear effects they do not test: a broken-bone limit, household support, and focus limits that v9 could not store. The broken-bone search skips seeds whose hand-built fixture is not a valid save. The percentile reference was regenerated twice with `node scripts/calibrate-percentiles.mjs --samples 2000 --seed 200001`, and both runs produced hash 78d5b621ad43e6a034cbc614a3285aa2bb18f792. `node scripts/verify-assets.mjs` passed: all 42 served files match their source and carry the new token. Browser and visual checks were not done, by the owner's preference.
