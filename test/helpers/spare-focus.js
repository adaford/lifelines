// Independent statement of the record 047 placement rule for tests: spare
// points first raise any focus below its neutral amount (in key order), then go
// one at a time to the lowest everyday focus, Family first on ties, then key
// order. Event
// limits and activity enrollment cap each focus.
import { focusLimits } from '../../engine.js';
import { focusKeysForAge, focusNeutralFor, focusBudget } from '../../focus-rules.js';

export function expectedSpareFocus(state, allocation = state.focus) {
  const focus = { ...allocation };
  const keys = focusKeysForAge(state), limits = focusLimits(state);
  const room = key => (focus[key] || 0) < limits[key];
  let spare = focusBudget(state) - keys.reduce((sum, key) => sum + (focus[key] || 0), 0);
  for (const key of keys) while (spare > 0 && (focus[key] || 0) < focusNeutralFor(state, key) && room(key)) { focus[key] = (focus[key] || 0) + 1; spare--; }
  const everyday = keys.filter(key => !['sports', 'extracurricular'].includes(key));
  everyday.sort((a, b) => (b === 'family') - (a === 'family'));
  while (spare > 0) {
    const open = everyday.filter(room);
    if (!open.length) break;
    const key = open.reduce((lowest, next) => focus[next] < focus[lowest] ? next : lowest);
    focus[key]++; spare--;
  }
  return focus;
}
