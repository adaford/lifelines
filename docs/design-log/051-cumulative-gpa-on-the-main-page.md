# Cumulative GPA on the main page (20 December 2026)

**Rule.** During school years the Focus panel on the Year tab names the school you are in (Elementary, Middle or High school) under its title, and shows that school's cumulative GPA. It used to show the latest yearly grade, whichever school it came from.

- The GPA line reads "Cumulative GPA", with "So far in middle school" beneath it.
- In the first year at each school there is no GPA yet, so it shows N/A and "No middle school report card yet". The old school's GPA is never shown there.
- The year review still reports the yearly grade and the school's cumulative GPA. The first report at a new school no longer shows the old school's grade before the arrow.

The Career tab still lists each school's GPA, finished schools included. "Expected GPA" under School still previews the next yearly grade.

This replaces the "Latest report card" line. The cumulative GPAs themselves come from record 042 and are unchanged.

**What stays the same.** This is display only: no save field, rating, grade or RNG draw changes, and `percentile-reference.js` is untouched. A save from before stage records shows its latest report only when that report belongs to the current school.

Cache token: cumulative-gpa.

Validation: `npm test` ran 832 tests: 825 passed, none failed, and 7 were skipped because this clone lacks the older `.baselines/` frozen runtimes. New tests cover every school stage, the first year at each school, old saves without stage records, and the first report at a new school. `node scripts/verify-assets.mjs` passed for all 43 served files. Browser and visual checks were not done, by the owner's preference.
