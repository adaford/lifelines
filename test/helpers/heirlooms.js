// Record 055: any successful action hands a life the heirlooms it has earned,
// and each one adds +0.1 to a rating. A fixture built by hand often meets a
// challenge no action recorded, so the test's own action awards it. Tests of
// other rules set heirlooms aside with these helpers, so that their numbers
// describe the rule they are about. Heirlooms have their own tests in
// heirlooms.test.js, heirloom-save.test.js and heirloom-app.test.js.
import { heirloomById, HEIRLOOM_BONUS } from '../../engine.js';

const round = value => Math.round(value * 100) / 100;

// The same life without its collection, for reading ratings as the rule under
// test left them. The life itself is not changed.
export function withoutHeirlooms(state) {
  const { heirlooms, ...rest } = state;
  return rest;
}

// Clears the collection from a fixture, as fixtures clear conditions and
// effects that are not what they test. Returns the fixture.
export function dropHeirlooms(state) {
  delete state.heirlooms;
  if (state.yearSummary) delete state.yearSummary.heirlooms;
  return state;
}

// A finished year's reviewed ratings without the +0.1 of each heirloom that
// year earned. The forecast previews no heirloom, so this is what it predicts.
export function ratingsBeforeHeirlooms(summary) {
  const bonus = {};
  for (const id of summary.heirlooms || []) {
    const { stat } = heirloomById(id);
    bonus[stat] = (bonus[stat] || 0) + HEIRLOOM_BONUS;
  }
  return Object.fromEntries(Object.entries(summary.stats).map(([key, { before, after }]) => {
    const plain = round(after - (bonus[key] || 0));
    return [key, { before, after: plain, change: round(plain - before) || 0 }];
  }));
}
