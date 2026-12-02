// Extra helpers for the India city covers (on top of ../lib.js).
const g = (id, c, a = '') => `<g id="${id}" ${a}>${c}</g>`;
const P = (d, f, a = '') => `<path d="${d}" fill="${f}" ${a}/>`;
const L = (d, s, w, a = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const B = (x, y, w, h, f, rx = 0, a = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${f}"${rx ? ` rx="${rx}"` : ''} ${a}/>`;
const C = (x, y, r, f, a = '') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${f}" ${a}/>`;
const E = (x, y, rx, ry, f, rot = 0, a = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${f}" ${rot ? `transform="rotate(${r1(rot)} ${r1(x)} ${r1(y)})"` : ''} ${a}/>`;
const circ = (cx, cy, r) => `M${r1(cx - r)} ${r1(cy)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0Z`;
const rectP = (x, y, w, h) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`;
const clip = (id, d, c) => `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${c}</g>`;
const at = (x, y, c, k = 1, rot = 0, ky = k) => `<g transform="translate(${r1(x)} ${r1(y)})${rot ? ` rotate(${rot})` : ''}${k !== 1 || ky !== 1 ? ` scale(${k} ${ky})` : ''}">${c}</g>`;
const mirror = (c, cx = 450) => `<g transform="translate(${2 * cx} 0) scale(-1 1)">${c}</g>`;
const both = (c, cx = 450) => c + mirror(c, cx);
const pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
// Lettered title with an offset drop colour, as on the country covers. Extra layers via o.layers = [[dx, dy, fill], ...]
const title = (x, y, s, o) => g('Title', (o.layers || [[o.dx ?? 6, o.dy ?? 6, o.sh]]).map(([dx, dy, f]) => txt(x + dx, y + dy, s, { ...o, fill: f })).join('') + txt(x, y, s, o));
const hand = (x, y, s, fill, size = 70, rot = -7, o = {}) => txt(x, y, s, { font: 'Caveat Brush', size, fill, rot, ...o });
// Onion dome (+ right-hand shade), hemispherical dome, pointed arch, finial
const onion = (cx, b, w, h) => { const X = k => r1(cx + k * w), Y = k => r1(b - k * h); return `M${X(-.4)} ${r1(b)}C${X(-.56)} ${Y(.2)} ${X(-.53)} ${Y(.5)} ${X(-.22)} ${Y(.74)}C${X(-.1)} ${Y(.83)} ${X(-.03)} ${Y(.9)} ${X(0)} ${Y(1)}C${X(.03)} ${Y(.9)} ${X(.1)} ${Y(.83)} ${X(.22)} ${Y(.74)}C${X(.53)} ${Y(.5)} ${X(.56)} ${Y(.2)} ${X(.4)} ${r1(b)}Z`; };
const onionShade = (cx, b, w, h) => { const X = k => r1(cx + k * w), Y = k => r1(b - k * h); return `M${X(.12)} ${r1(b)}C${X(.34)} ${Y(.35)} ${X(.22)} ${Y(.62)} ${X(0)} ${Y(1)}C${X(.03)} ${Y(.9)} ${X(.1)} ${Y(.83)} ${X(.22)} ${Y(.74)}C${X(.53)} ${Y(.5)} ${X(.56)} ${Y(.2)} ${X(.4)} ${r1(b)}Z`; };
const semi = (cx, b, w, h) => `M${r1(cx - w / 2)} ${r1(b)}C${r1(cx - w / 2)} ${r1(b - h * 1.3)} ${r1(cx + w / 2)} ${r1(b - h * 1.3)} ${r1(cx + w / 2)} ${r1(b)}Z`;
const parch = (x, b, w, h) => { const t = b - h, k = Math.min(h, w * .75); return `M${r1(x)} ${r1(b)}V${r1(t + k)}C${r1(x)} ${r1(t + k * .45)} ${r1(x + w * .3)} ${r1(t + k * .22)} ${r1(x + w / 2)} ${r1(t)}C${r1(x + w * .7)} ${r1(t + k * .22)} ${r1(x + w)} ${r1(t + k * .45)} ${r1(x + w)} ${r1(t + k)}V${r1(b)}Z`; };
const finial = (cx, b, h, c) => P(`M${r1(cx - h * .035)} ${r1(b)}L${r1(cx)} ${r1(b - h)}L${r1(cx + h * .035)} ${r1(b)}Z` + circ(cx, b - h * .2, h * .1) + circ(cx, b - h * .45, h * .075) + circ(cx, b - h * .64, h * .05), c);
// Multifoil (cusped) Mughal arch: n scallops per side
const cusped = (cx, b, w, spring, top, n) => {
  const hw = w / 2, pts = [], q = t => { const x1 = -hw, y1 = spring - (spring - top) * .72, x2 = -hw * .36, y2 = top + (spring - top) * .16, u = 1 - t; return [u * u * u * -hw + 3 * u * u * t * x1 + 3 * u * t * t * x2, u * u * u * spring + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * top]; };
  for (let i = 0; i <= n; i++) pts.push(q(i / n));
  let d = `M${r1(cx - hw)} ${b}V${spring}`;
  const seg = (a, c) => r1(Math.hypot(a[0] - c[0], a[1] - c[1]) * .56);
  for (let i = 1; i <= n; i++) { const r = seg(pts[i - 1], pts[i]); d += `A${r} ${r} 0 0 1 ${r1(cx + pts[i][0])} ${r1(pts[i][1])}`; }
  for (let i = n - 1; i >= 0; i--) { const r = seg(pts[i + 1], pts[i]); d += `A${r} ${r} 0 0 1 ${r1(cx - pts[i][0])} ${r1(pts[i][1])}`; }
  return d + `V${b}Z`;
};
const leafP = (x, y, len, w, deg) => { const [tx, ty] = pol(x, y, len, deg), [mx, my] = pol(x, y, len * .45, deg), n = (deg + 90) * Math.PI / 180, nx = Math.cos(n) * w, ny = Math.sin(n) * w; return `M${r1(x)} ${r1(y)}Q${r1(mx + nx)} ${r1(my + ny)} ${r1(tx)} ${r1(ty)}Q${r1(mx - nx)} ${r1(my - ny)} ${r1(x)} ${r1(y)}Z`; };
const petals = (x, y, r, n, w, off = 0) => { let d = ''; for (let i = 0; i < n; i++) d += leafP(x, y, r, w, off + i * 360 / n); return d; };
const dots = (x, y, r, n, s, off = 0) => { let d = ''; for (let i = 0; i < n; i++) { const [a, b] = pol(x, y, r, off + i * 360 / n); d += circ(a, b, s); } return d; };
const marigold = (x, y, r, c1, c2, c3) => P(dots(x, y, r * .6, 10, r * .4) + circ(x, y, r * .6), c1) + P(dots(x, y, r * .38, 8, r * .28, 20) + circ(x, y, r * .4), c2) + P(dots(x, y, r * .16, 5, r * .15), c3);
const lotus = (x, y, r, c1, c2, c3) => P(leafP(x, y, r, r * .3, 188) + leafP(x, y, r, r * .3, -8), c1) + P(leafP(x, y, r * 1.05, r * .34, 212) + leafP(x, y, r * 1.05, r * .34, -32), c2) + P(leafP(x, y, r * 1.08, r * .38, 238) + leafP(x, y, r * 1.08, r * .38, -58), c1) + P(leafP(x, y, r * 1.12, r * .42, -90), c3);
const bird = (x, y, k, c, w = 3) => L(`M${r1(x - 14 * k)} ${r1(y - 6 * k)}Q${r1(x - 6 * k)} ${r1(y - 10 * k)} ${r1(x)} ${r1(y)}Q${r1(x + 6 * k)} ${r1(y - 10 * k)} ${r1(x + 14 * k)} ${r1(y - 6 * k)}`, c, w);
