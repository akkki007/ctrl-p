// Sagaai: the ring-ceremony thaal under jaali arches and strings of lights.
COVERS.push({ id: '04', slug: 'sagaai', name: 'Sagaai', bg: '#0B6466', svg() {
  const teal = '#0B6466', tealD = '#074748', tealL = '#18807F', tealLL = '#2E9A95', gold = '#F4BE3E', goldD = '#B9821C', goldL = '#FFE08A', pink = '#E8457A', pinkL = '#F7A2BD', red = '#C81E3A', cream = '#FFF5E0', org = '#FF8A1F', marig = '#FFB020', silver = '#E6E8F0', velvet = '#7A1638', green = '#3E9B5A', bulb = '#FFF0B0';
  const R = rng(8);
  let s = B(0, 0, 900, 1200, teal);
  // jaali arcade
  const archP = (x, w, top, b) => parch(x, b, w, b - top);
  let jl = '', jd = '';
  for (const [x, w, t] of [[-90, 220, 470], [160, 200, 450], [380, 140, 430], [540, 200, 450], [770, 220, 470]]) { jl += archP(x, w, t, 1010); }
  s += g('Jaali arches', P(jl, tealL) + clip('sg-jaali', jl, (() => { let d = ''; for (let y = 430; y < 1010; y += 36) for (let x = -90; x < 990; x += 36) d += `M${x} ${y - 13}l13 13l-13 13l-13 -13Z`; return P(d, tealLL); })()));
  s += L('M-90 470H990', 'none', 0);
  // strings of lights
  let wl = '', bl = '', bg = '';
  for (const [y0, sag] of [[470, 40], [520, 34]]) { wl += `M-20 ${y0}Q450 ${y0 + sag * 2} 920 ${y0}`; for (let i = 0; i <= 30; i++) { const t = i / 30, x = -20 + 940 * t, y = y0 + 2 * sag * 2 * t * (1 - t); bl += circ(x, y + 8, 5.5); bg += circ(x, y + 8, 13); } }
  s += g('Fairy lights', L(wl, tealD, 2.5) + P(bg, bulb, 'opacity="0.25"') + P(bl, bulb));
  // hanging marigold strands
  let mo = '', my = '';
  for (let i = 0; i < 12; i++) { const x = 30 + i * 76, len = 2 + (i % 3); for (let k = 0; k < len; k++) { const c = circ(x, 8 + k * 15, 8); if (k % 2) my += c; else mo += c; } }
  s += g('Marigold strands', P(mo, org) + P(my, marig));
  // ---- the thaal ----
  let t = E(450, 1010, 330, 70, tealD, 0, 'opacity="0.6"');
  t += E(450, 960, 330, 96, goldD) + E(450, 950, 330, 96, gold) + E(450, 950, 300, 84, goldL) + E(450, 950, 280, 76, gold);
  let rim = ''; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; rim += circ(450 + Math.cos(a) * 314, 950 + Math.sin(a) * 90, 4); } t += P(rim, goldD);
  t += E(450, 950, 250, 64, red) + E(450, 950, 250, 64, 'none', 0, `stroke="${goldL}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"`);
  // rose petals
  let pt = ''; for (let i = 0; i < 40; i++) { const a = R() * Math.PI * 2, rr = Math.sqrt(R()), x = 450 + Math.cos(a) * 230 * rr, y = 950 + Math.sin(a) * 56 * rr; pt += leafP(x, y, 14, 6, R() * 360); } t += P(pt, pinkL);
  // coconut wrapped in red with mango leaves
  t += P(leafP(300, 900, 70, 14, -150) + leafP(300, 900, 70, 14, -110) + leafP(300, 900, 66, 14, -70), green) + E(300, 900, 52, 44, red) + P('M254 892Q300 856 346 892Q300 878 254 892Z', gold) + L('M264 920Q300 940 336 920', gold, 4) + E(300, 860, 26, 16, '#8A5A34');
  // kumkum & haldi bowls
  t += E(372, 968, 34, 14, goldD) + E(372, 962, 34, 12, '#D81B3A') + E(528, 972, 34, 14, goldD) + E(528, 966, 34, 12, '#FFC107');
  // mithai
  for (const [x, y] of [[590, 924], [622, 930], [606, 910], [640, 914]]) t += P(`M${x - 14} ${y}l14 -9l14 9l-14 9Z`, silver) + P(`M${x - 14} ${y}l14 9v6l-14 -9Z`, '#C9CCD8');
  // diya
  t += at(450, 988, P('M-30 -4H30C28 14 14 20 0 20C-14 20 -28 14 -30 -4Z', '#C8641A') + E(0, -4, 30, 7, '#E98B55') + P('M0 -52C16 -30 14 -12 0 -6C-14 -12 -16 -30 0 -52Z', org) + P('M0 -38C8 -26 7 -14 0 -10C-7 -14 -8 -26 0 -38Z', bulb), 1);
  // ring boxes
  const box = (x, y, rot, stone) => at(x, y, P('M-44 0H44V40Q44 50 34 50H-34Q-44 50 -44 40Z', velvet) + P('M-44 0H44V10H-44Z', '#5E0F2A') + P('M-44 -2C-44 -56 44 -56 44 -2Z', velvet) + P('M-38 -6C-38 -46 38 -46 38 -6Z', '#F3E6EA') + E(0, 2, 30, 8, '#5E0F2A') +
    `<ellipse cx="0" cy="-8" rx="18" ry="20" fill="none" stroke="${gold}" stroke-width="7"/>` + P('M-12 -32L0 -48L12 -32L0 -24Z', stone) + P('M-12 -32L0 -40L12 -32Z', '#FFFFFF', 'opacity="0.7"') + B(-44, 36, 88, 4, gold, 2), 1, rot);
  t += box(388, 880, -8, silver) + box(512, 878, 8, '#BFE6FF');
  // sparkles
  for (const [x, y, k] of [[372, 812, 9], [528, 806, 11], [450, 780, 7], [610, 840, 6]]) t += star(x, y, k, goldL, .25);
  s += g('Ring ceremony thaal', at(450, 940, `<g transform="translate(-450 -950)">${t}</g>`, 1.32));
  // floor
  s += P('M0 1100H900V1200H0Z', tealD) + B(0, 1096, 900, 6, gold);
  let fl = ''; for (let i = 0; i < 12; i++) fl += P(petals(40 + i * 76, 1150, 20, 8, 7), i % 2 ? pinkL : marig) + C(40 + i * 76, 1150, 6, gold);
  s += g('Floor petals', fl);
  s += title(450, 330, 'Sagaai', { font: 'Tillana', weight: 800, size: 178, fill: gold, sh: tealD, dx: 6, dy: 7 });
  return s + hand(612, 420, "it's official!", pinkL, 72, -7);
} });
