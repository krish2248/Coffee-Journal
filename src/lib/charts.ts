// Build-time SVG charts (no chart library, no client JS).
const AXES = ['acidity', 'sweetness', 'body', 'bitterness', 'aftertaste'] as const;
export type Profile = Record<(typeof AXES)[number], number>;

/** Pentagon radar chart of a 0–10 flavour profile. */
export function radar(p: Profile, size = 160, label = true): string {
  const c = size / 2;
  const R = size / 2 - (label ? 28 : 6);
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length;
    return [c + Math.cos(a) * R * (v / 10), c + Math.sin(a) * R * (v / 10)];
  };
  const ring = (v: number) => AXES.map((_, i) => pt(i, v).map((x) => x.toFixed(1)).join(',')).join(' ');
  const shape = AXES.map((k, i) => pt(i, Math.max(0, Math.min(10, p[k]))).map((x) => x.toFixed(1)).join(',')).join(' ');
  const labels = label
    ? AXES.map((k, i) => {
        const [x, y] = pt(i, 12.6);
        return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${k[0].toUpperCase() + k.slice(1, 5)}</text>`;
      }).join('')
    : '';
  const summary = AXES.map((k) => `${k} ${p[k]}`).join(', ');
  return `<svg class="radar" viewBox="0 0 ${size} ${size}" role="img" aria-label="Flavour profile: ${summary} out of 10"><polygon class="ring" points="${ring(10)}"/><polygon class="ring" points="${ring(5)}"/><polygon class="shape" points="${shape}"/>${labels}</svg>`;
}

export interface Bar {
  label: string;
  value: number;
  n: number;
}

export function bars(data: Bar[], max: number, unit = ''): string {
  return `<div class="bars">${data
    .map((d) => `<div class="bar-row"><span>${d.label}</span><div class="bar"><i style="width:${(100 * d.value) / max}%"></i></div><b class="tabular">${d.value.toFixed(1)}${unit}</b><small class="tabular">n=${d.n}</small></div>`)
    .join('')}</div>`;
}

export function scatter(points: { x: number; y: number; label: string }[], xLabel: string, yLabel: string): string {
  if (!points.length) return '';
  const W = 520, H = 260, P = 40;
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const [x0, x1] = [Math.min(...xs) * 0.9, Math.max(...xs) * 1.1];
  const [y0, y1] = [0, 5];
  const X = (v: number) => P + ((v - x0) / (x1 - x0 || 1)) * (W - 2 * P);
  const Y = (v: number) => H - P - ((v - y0) / (y1 - y0)) * (H - 2 * P);
  return `<svg class="scatter" viewBox="0 0 ${W} ${H}" role="img" aria-label="${yLabel} against ${xLabel}, ${points.length} points">
    <line x1="${P}" y1="${H - P}" x2="${W - P}" y2="${H - P}"/><line x1="${P}" y1="${P}" x2="${P}" y2="${H - P}"/>
    <text x="${W / 2}" y="${H - 8}" text-anchor="middle">${xLabel}</text><text x="12" y="${H / 2}" transform="rotate(-90 12 ${H / 2})" text-anchor="middle">${yLabel}</text>
    ${points.map((p) => `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6"><title>${p.label}: ${p.x}, ${p.y}/5</title></circle>`).join('')}</svg>`;
}

export const mean = (xs: number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);
