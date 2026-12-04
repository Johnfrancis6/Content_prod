// Geometry helpers shared by every component.
// Deterministic "hand" irregularity: shapes are sampled and nudged by a seeded noise,
// never by an SVG displacement filter (measured ≈5× render cost, STATE 2026-12-04).

export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// smooth 1D noise in [-1, 1]
const noise = (t: number, seed: number) => {
  const i = Math.floor(t);
  const f = t - i;
  const a = rand(i + seed * 101) * 2 - 1;
  const b = rand(i + 1 + seed * 101) * 2 - 1;
  const u = f * f * (3 - 2 * f);
  return a + (b - a) * u;
};

// Closed ellipse as a path; wobble = max radial deviation in px (0 = perfect ellipse)
export const ellipsePath = (cx: number, cy: number, rx: number, ry: number, wobble = 0, seed = 1) => {
  const n = 48;
  const pts: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const d = wobble ? noise((k / n) * 7, seed) * wobble : 0;
    pts.push([cx + (rx + d) * Math.cos(a), cy + (ry + d) * Math.sin(a)]);
  }
  return smoothClosed(pts);
};

// Catmull-Rom → cubic Bézier, closed
export const smoothClosed = (p: [number, number][]) => {
  const n = p.length;
  let d = `M ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n];
    const p1 = p[i];
    const p2 = p[(i + 1) % n];
    const p3 = p[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + ' Z';
};

// Open smooth curve through points; wobble nudges the inner points
export const smoothOpen = (p: [number, number][], wobble = 0, seed = 1) => {
  const q = p.map(([x, y], i) =>
    i === 0 || i === p.length - 1 || !wobble ? ([x, y] as [number, number]) : ([x + noise(i * 1.7, seed) * wobble, y + noise(i * 1.3, seed + 7) * wobble] as [number, number]),
  );
  let d = `M ${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
  for (let i = 0; i < q.length - 1; i++) {
    const p0 = q[Math.max(i - 1, 0)];
    const p1 = q[i];
    const p2 = q[i + 1];
    const p3 = q[Math.min(i + 2, q.length - 1)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};

// Straight segment drawn as a slightly bent hand line
export const handLine = (x1: number, y1: number, x2: number, y2: number, wobble = 0, seed = 1) => {
  if (!wobble) return `M ${x1} ${y1} L ${x2} ${y2}`;
  const pts: [number, number][] = [0, 0.33, 0.66, 1].map((t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
  return smoothOpen(pts, wobble, seed);
};

// Rectangle as hand path
export const handRect = (x: number, y: number, w: number, h: number, wobble = 0, seed = 1) => {
  if (!wobble) return `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  const j = (k: number) => (rand(seed + k) * 2 - 1) * wobble;
  return `M ${x + j(1)} ${y + j(2)} L ${x + w + j(3)} ${y + j(4)} L ${x + w + j(5)} ${y + h + j(6)} L ${x + j(7)} ${y + h + j(8)} Z`;
};
