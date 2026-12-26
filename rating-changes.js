import { SCALE_BALANCE } from './balance.js?v=steep-top';
const clamp = value => Math.max(0, Math.min(10, value));

// Record 056: every 0-10 scale is logarithmic at its top. This moves a value by
// an ordinary-sized amount. A loss counts in full, and so does a gain up to
// steepFrom; above that a gain slows with the distance left to 10, so each step
// takes much more than the one before. The slowdown is integrated over the
// whole gain: one large gain climbs exactly as far as the same gain in small
// steps, and none reaches 10. Fame, relationships, inherited ratings and family
// support use this directly; personal rating changes use changedRating.
export function climb(value, amount) {
  const start = clamp(value);
  if (!(amount > 0)) return clamp(start + (amount || 0));
  const { steepFrom, steepness } = SCALE_BALANCE;
  const free = Math.max(0, steepFrom - start);
  if (amount <= free) return start + amount;
  const width = 10 - steepFrom, left = 10 - Math.max(start, steepFrom), power = steepness - 1;
  if (!left) return 10;
  return 10 - width / ((width / left) ** power + power * (amount - free) / width) ** (1 / power);
}

// The ordinary size of a personal rating change. Distance is measured in the
// direction of travel. Midscale changes retain their full amount; movement
// toward a nearby edge slows, while recovery away from it is modestly quicker.
export function ratingChange(current, amount) {
  if (!amount) return 0;
  const distance = amount > 0 ? 10 - clamp(current) : clamp(current);
  return amount * (.35 + .65 * Math.log1p(distance) / Math.log(6));
}

export function changedRating(current, amount) {
  return Math.round(climb(current, ratingChange(current, amount)) * 100) / 100;
}
