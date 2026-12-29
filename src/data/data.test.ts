import { describe, expect, it } from 'vitest';
import { coffees, roasters } from './coffees';
import { METHODS, RECIPES } from './brew';

describe('coffee data', () => {
  it('has unique ids', () => {
    expect(new Set(coffees.map((c) => c.id)).size).toBe(coffees.length);
    expect(new Set(roasters.map((r) => r.id)).size).toBe(roasters.length);
  });
  it('links every coffee to a known roaster', () => {
    const ids = new Set(roasters.map((r) => r.id));
    expect(coffees.filter((c) => !ids.has(c.roasterId)).map((c) => c.id)).toEqual([]);
  });
  it('keeps ratings within 0–5 and dates readable', () => {
    expect(coffees.filter((c) => !(c.rating >= 0 && c.rating <= 5)).map((c) => c.id)).toEqual([]);
    expect(coffees.filter((c) => Number.isNaN(Date.parse(c.date))).map((c) => c.id)).toEqual([]);
  });
});

describe('brew schedules', () => {
  const rising = (xs: number[]) => xs.every((x, i) => i === 0 || x >= xs[i - 1]);
  it.each(METHODS.map((m) => [m.id, m] as const))('%s: time and water only go up and end at the full amount', (_, m) => {
    const water = Math.round(m.dose * m.ratio);
    const steps = m.schedule(m.dose, water);
    const poured = steps.flatMap((s) => (s.water === undefined ? [] : [s.water]));
    expect(rising(steps.map((s) => s.at))).toBe(true);
    expect(rising(poured)).toBe(true);
    expect(poured.at(-1)).toBe(water);
    expect(steps.at(-1)!.at).toBeLessThanOrEqual(m.total);
  });
  it.each(RECIPES.map((r) => [r.id, r] as const))('%s: recipe pours its stated water', (_, r) => {
    const poured = r.schedule.flatMap((s) => (s.water === undefined ? [] : [s.water]));
    expect(rising(poured)).toBe(true);
    expect(poured.at(-1)).toBe(r.water);
  });
});
