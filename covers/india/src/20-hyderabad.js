// Hyderabad: Charminar inside concentric lac bangles, with strings of pearls and Laad Bazaar awnings.
COVERS.push({ id: '20', slug: 'hyderabad', name: 'Hyderabad', bg: '#0B6A57', svg() {
  const bg = '#0B6A57', bgD = '#07503F', pink = '#E92E7C', pinkD = '#B4155C', gold = '#F7BD3B', goldL = '#FFE08A', goldD = '#C4831F', cream = '#FFF3D9', org = '#FF7E36', teal = '#13A08F', purple = '#6C2C86', peach = '#FFD6A3', peachL = '#FFE8C4', st = '#F2D9AC', stD = '#D3AE78', stDD = '#A0774A', stL = '#FFF0CF', ink = '#4A2A2E', white = '#FFFFFF', pearl = '#FBF3EA', pearlD = '#D5C6C4', red = '#D9343A';
  let s = B(0, 0, 900, 1200, bg);
  // jaali-like ground pattern
  let pt = ''; for (let y = 0; y < 14; y++) for (let x = 0; x < 11; x++) pt += petals(x * 90 + (y % 2) * 45, y * 90, 26, 4, 8, 45); s += g('Ground pattern', P(pt, bgD, 'opacity="0.55"'));
  // ---- bangles ----
  const cx = 450, cy = 800, ring = (r, w, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  let b = C(cx, cy, 436, bgD) + ring(424, 22, pink) + ring(436, 3, gold) + ring(412, 3, gold) + P(dots(cx, cy, 424, 72, 4.5), goldL);
  b += ring(394, 12, gold) + P(dots(cx, cy, 394, 90, 3), pinkD);
  b += ring(370, 26, purple) + ring(384, 3, gold) + ring(356, 3, gold); let dm = '', dc = ''; for (let i = 0; i < 48; i++) { const a = i * 7.5, [x, y] = pol(cx, cy, 370, a), [x1, y1] = pol(cx, cy, 380, a), [x2, y2] = pol(cx, cy, 370, a + 1.5), [x3, y3] = pol(cx, cy, 360, a), [x4, y4] = pol(cx, cy, 370, a - 1.5); dm += `M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}L${r1(x3)} ${r1(y3)}L${r1(x4)} ${r1(y4)}Z`; const [u, v] = pol(cx, cy, 370, a + 3.75); dc += circ(u, v, 3); } b += P(dm, org) + P(dc, goldL);
  b += ring(342, 10, org) + P(dots(cx, cy, 342, 100, 2.2), cream);
  b += ring(322, 20, teal) + ring(333, 3, gold) + ring(311, 3, gold); let wv = ''; for (let i = 0; i < 60; i++) { const [x1, y1] = pol(cx, cy, 316, i * 6), [x2, y2] = pol(cx, cy, 328, i * 6 + 3), [x3, y3] = pol(cx, cy, 316, i * 6 + 6); wv += `${i ? '' : `M${r1(x1)} ${r1(y1)}`}L${r1(x2)} ${r1(y2)}L${r1(x3)} ${r1(y3)}`; } b += L(wv, cream, 3);
  b += ring(300, 10, pink) + P(dots(cx, cy, 300, 80, 2.6), goldL);
  s += g('Lac bangles', b);
  s += g('Evening sky', C(cx, cy, 292, peach) + C(cx, cy - 20, 206, peachL));
  // Golconda on the skyline
  const disc = 'M158 800A292 292 0 0 1 742 800A292 292 0 0 1 158 800Z';
  let gk = P('M150 960L176 890L220 876L246 830L300 806L330 820L360 880H560L590 840L640 824L672 850L700 890L760 930V1100H150Z', '#F0A77B'), gc = ''; for (const [x, y] of [[262, 822], [282, 812], [302, 806], [604, 836], [624, 828], [644, 826], [190, 884], [206, 878]]) gc += parch(x, y + 4, 12, 18); gk += P(gc, '#F0A77B') + P(parch(282, 838, 16, 22) + parch(632, 856, 16, 22), '#D98560') + L('M190 900L300 840M600 856L690 900', '#D98560', 3);
  s += g('Golconda Fort', clip('hy-disc', disc, gk));
  s += bird(222, 700, 1, pinkD) + bird(254, 672, .8, pinkD) + bird(668, 690, .9, pinkD);
  // ---- Charminar ----
  let c = '';
  const minar = (x, w, top, base, back) => {
    const a = back ? stD : st, d = back ? stDD : stD, l = back ? st : stL; let o = B(x - w / 2, top, w, base - top, a) + B(x + w * .12, top, w * .38, base - top, d) + B(x - w * .38, top, w * .1, base - top, l);
    const lv = back ? [top, top + 74] : [top, top + 70, top + 142, 872];
    for (const y of lv) { let cr = ''; for (let k = 0; k < 4; k++) cr += parch(x - w * .7 + k * w * .36, y + 1, w * .3, 15); o += P(`M${x - w / 2} ${y + 16}L${x - w * .78} ${y + 4}H${x + w * .78}L${x + w / 2} ${y + 16}Z`, d) + P(cr, l) + B(x - w * .8, y, w * 1.6, 5, l, 1); }
    if (!back) for (const y of [top + 62, top + 132]) o += P(parch(x - w * .2, y, w * .34, 34), stDD);
    o += B(x - w * .36, top - 40, w * .72, 40, a) + B(x + w * .08, top - 40, w * .28, 40, d) + P(parch(x - w * .13, top - 6, w * .26, 26), back ? ink : stDD) + B(x - w * .5, top - 46, w, 7, l, 1) + P(petals(x, top - 46, w * .52, 5, w * .16, 198).replace(/Z/g, 'Z'), 'none');
    return o + P(onion(x, top - 45, w * .86, w * 1.02), l) + P(onionShade(x, top - 45, w * .86, w * 1.02), a) + finial(x, top - 45 - w * .98, w * .8, goldD);
  };
  c += minar(378, 30, 660, 800, true) + minar(522, 30, 660, 800, true);
  // upper mosque storey
  c += B(318, 752, 264, 84, st) + B(530, 752, 52, 84, stD) + B(310, 744, 280, 10, stL) + B(318, 754, 264, 4, stDD); let cr = ''; for (let x = 322; x < 576; x += 16) cr += parch(x, 746, 13, 18); c += P(cr, stL); let ar = ''; for (let k = 0; k < 7; k++) ar += parch(336 + k * 33.5, 826, 24, 52); c += P(ar, stDD) + (() => { let d = ''; for (let k = 0; k < 7; k++) d += parch(340 + k * 33.5, 826, 16, 42); return P(d, ink); })();
  c += B(306, 834, 288, 10, stL) + B(318, 844, 264, 5, stDD) + B(318, 848, 264, 46, st) + B(530, 848, 52, 46, stD); let sa = ''; for (let k = 0; k < 12; k++) sa += parch(326 + k * 21, 886, 14, 28); c += P(sa, stDD) + B(306, 892, 288, 10, stL) + B(318, 902, 264, 5, stDD);
  // grand arch
  c += B(318, 904, 264, 246, st) + B(530, 904, 52, 246, stD) + B(340, 916, 220, 234, stL) + `<rect x="349" y="925" width="202" height="240" fill="none" stroke="${stD}" stroke-width="3"/>` + P(parch(362, 1150, 176, 214), stD) + P(parch(372, 1150, 156, 200), stDD) + P(parch(384, 1150, 132, 182), peachL) + P(parch(420, 1150, 60, 110), '#F0A77B') + P(petals(366, 946, 13, 8, 4) + petals(534, 946, 13, 8, 4), stDD);
  c += C(450, 1000, 22, stD) + C(450, 1000, 17, cream) + L('M450 1000V988M450 1000L458 1005', ink, 2.5) + L('M450 968V978', stDD, 3);
  c += minar(308, 46, 566, 1150) + minar(592, 46, 566, 1150);
  c += B(272, 1150, 356, 16, stL) + B(272, 1160, 356, 6, stD) + B(256, 1166, 388, 36, st) + B(256, 1172, 388, 4, stD);
  s += g('Charminar', c);
  // ---- Laad Bazaar ----
  const stall = (x, w, c1, c2) => { const n = 6, u = w / n; let o = B(x + 6, 1064, w - 12, 140, '#5A2230') + B(x + 8, 1064, 5, 140, goldD) + B(x + w - 13, 1064, 5, 140, goldD), a = '', d = '';
    for (let i = 0; i < n; i++) { const q = `M${r1(x + 14 + i * (w - 28) / n)} 1014H${r1(x + 14 + (i + 1) * (w - 28) / n)}L${r1(x + (i + 1) * u)} 1066V1074a${r1(u / 2)} ${r1(u / 2)} 0 0 1 ${r1(-u)} 0V1066Z`; i % 2 ? a += q : d += q; }
    o += P(a, c1) + P(d, c2) + B(x + 12, 1008, w - 24, 8, gold, 3);
    const cl = [pink, gold, teal, org, purple, red]; for (let r = 0; r < 2; r++) { const y = 1122 + r * 42; o += B(x + 16, y + 18, w - 32, 4, goldD); for (let i = 0; i < Math.floor((w - 40) / 34); i++) { const X = x + 36 + i * 34; for (let k = 0; k < 3; k++) o += `<ellipse cx="${X}" cy="${y + 12 - k * 7}" rx="13" ry="5.500" fill="none" stroke="${cl[(i + k + r * 2) % 6]}" stroke-width="4"/>`; } }
    return o; };
  s += g('Laad Bazaar', stall(-34, 186, pink, cream) + stall(146, 150, gold, red) + stall(604, 150, teal, cream) + stall(748, 186, org, cream));
  s += B(0, 1188, 900, 12, pinkD) + B(0, 1184, 900, 4, gold);
  // ---- pearls ----
  let pr = '', ph = '', ps = ''; const str = (x0, y0, x1, y1, sag, r) => { const L0 = Math.hypot(x1 - x0, y1 - y0) + sag * .9, n = Math.round(L0 / (r * 1.95)); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 4 * sag * t * (1 - t); ps += circ(x + 1.5, y + 2, r); pr += circ(x, y, r); ph += circ(x - r * .3, y - r * .3, r * .28); } };
  str(-10, 30, 450, 8, 66, 8.5); str(450, 8, 910, 30, 66, 8.5); str(-10, 4, 450, -14, 44, 6); str(450, -14, 910, 4, 44, 6);
  let pe = g('Pearl strands', P(ps, bgD) + P(pr, pearl) + P(ph, white));
  const pend = (x, y, k) => at(x, y, P(petals(0, 0, 26, 8, 9), gold) + C(0, 0, 13, pink) + C(0, 0, 13, 'none', `stroke="${goldL}" stroke-width="3"`) + P('M0 24C14 42 14 58 0 62C-14 58 -14 42 0 24Z', teal) + L('M0 24C14 42 14 58 0 62C-14 58 -14 42 0 24Z', gold, 3) + C(0, 72, 7, pearl) + C(-2, 70, 2, white), k);
  s += pe + g('Jewels', pend(450, 22, 1));
  s += title(450, 290, 'Hyderabad', { font: 'Rakkas', size: 166, fill: goldL, sh: pink, dx: 6, dy: 7 });
  return s + hand(142, 446, 'aadaab!', cream, 68, -24);
} });
