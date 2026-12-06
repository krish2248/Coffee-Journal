import { coffees, roasters } from '../data/coffees';

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => `${BASE}/${p.replace(/^\//, '')}`;

export const counts = {
  coffees: coffees.length,
  roasters: roasters.length,
  countries: new Set(roasters.map((r) => r.country)).size,
  fiveStar: coffees.filter((c) => c.rating >= 5).length,
};

/** Group rare processes into families so groups aren't all n=1. */
export function processFamily(p: string): string {
  const s = p.toLowerCase();
  if (s.includes('washed') || s.includes('pulp')) return 'Washed';
  if (s.includes('honey')) return 'Honey';
  if (s.includes('anaerobic') || s.includes('bacteria') || s.includes('barrel') || s.includes('carbonic') || s.includes('experimental') || s.includes('fermentation')) return 'Experimental';
  if (s.includes('natural')) return 'Natural';
  return 'Other / unknown';
}

export const roastOrder = ['Light', 'Medium-Light', 'Medium', 'Medium-Dark', 'Dark'];

export function roasterStats() {
  return roasters
    .map((r) => {
      const cs = coffees.filter((c) => c.roasterId === r.id);
      return { ...r, n: cs.length, avg: cs.length ? cs.reduce((a, c) => a + c.rating, 0) / cs.length : NaN };
    })
    .sort((a, b) => (b.n >= 2 ? 1 : 0) - (a.n >= 2 ? 1 : 0) || b.avg - a.avg);
}

/** Honest one-liner for a comparison of group means. */
export function takeaway(groups: { label: string; value: number; n: number }[], what: string): string {
  const big = groups.filter((g) => g.n >= 5);
  if (big.length < 2) return `Too few coffees per group (most have fewer than 5) to say anything about ${what} yet.`;
  const [hi] = [...big].sort((a, b) => b.value - a.value);
  const [lo] = [...big].sort((a, b) => a.value - b.value);
  const diff = hi.value - lo.value;
  if (diff < 0.5) return `No meaningful difference in ${what} between the larger groups (${big.map((g) => g.label).join(', ')}) — gap ${diff.toFixed(1)}.`;
  return `${hi.label} scores ${diff.toFixed(1)} higher than ${lo.label} on ${what} — but with n = ${hi.n} and ${lo.n} this is a personal pattern, not proof.`;
}
