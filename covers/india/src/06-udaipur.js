// Udaipur: Lake Pichola painted like a Mewar miniature, peacock stepping out of its border.
COVERS.push({ id: '06', slug: 'udaipur', name: 'Udaipur', bg: '#B93A32', svg() {
  const red = '#B93A32', redD = '#8C2530', cream = '#FFF4DC', ivory = '#FFFBEF', sh = '#E6DCCB', sh2 = '#C7B59C', green = '#1F5E4B', greenL = '#4E9468', greenP = '#8CBB7F', gold = '#E8B04A', goldL = '#F7D584', lake = '#1C5C78', lakeL = '#3F8AA0', pink = '#EC7D92', pinkL = '#F8B4BC', sky = '#F8E3B0', sky2 = '#F6CF92', blue = '#2266A8', teal = '#13877F', plum = '#5A2547', cpC = '#F0B873', cpL = '#F6C98A';
  let s = B(0, 0, 900, 1200, red);
  // border: flowering vine on deep green
  let bd = B(26, 26, 848, 1148, goldL) + B(31, 31, 838, 1138, green) + B(89, 89, 722, 1022, goldL);
  const pt = []; for (let i = 0; i < 12; i++) pt.push([84 + i * 66.5, 60, 0]); for (let i = 0; i < 16; i++) pt.push([840, 106 + i * 66, 90]); for (let i = 0; i < 12; i++) pt.push([816 - i * 66.5, 1140, 180]); for (let i = 0; i < 16; i++) pt.push([60, 1096 - i * 66, 270]);
  let vn = '', lf = '', f1 = '', f2 = '', ct = '';
  pt.forEach(([x, y, a], i) => { const k = i % 2 ? 1 : -1, v = a % 180 === 0;
    if (v) { vn += `M${r1(x - 33)} ${y}Q${r1(x)} ${y + k * 26} ${r1(x + 33)} ${y}`; lf += leafP(x - 20, y + k * 8, 22, 8, -k * 60) + leafP(x + 20, y + k * 8, 22, 8, 180 + k * 60); f1 += petals(x, y - k * 6, 15, 6, 8, 30); f2 += petals(x, y - k * 6, 9, 6, 5, 30); ct += circ(x, y - k * 6, 3); }
    else { vn += `M${x} ${r1(y - 33)}Q${x + k * 26} ${r1(y)} ${x} ${r1(y + 33)}`; lf += leafP(x + k * 8, y - 20, 22, 8, 90 + k * 30) + leafP(x + k * 8, y + 20, 22, 8, -90 - k * 30); f1 += petals(x - k * 6, y, 15, 6, 8); f2 += petals(x - k * 6, y, 9, 6, 5); ct += circ(x - k * 6, y, 3); } });
  s += g('Miniature border', bd + L(vn, gold, 2.5) + P(lf, greenP) + P(f1, pinkL) + P(f2, red) + P(ct, goldL));
  // ---- painting ----
  let v = B(94, 94, 712, 1012, sky) + P('M94 94H806V150C780 176 752 150 726 166C700 186 668 152 640 164C612 178 590 150 560 160C520 176 500 146 466 158C430 172 404 146 372 160C340 176 316 148 284 162C250 178 226 148 196 164C164 182 130 150 94 172Z', '#7FB2C4') + L('M94 172C130 150 164 182 196 164C226 148 250 178 284 162C316 148 340 176 372 160C404 146 430 172 466 158C500 146 520 176 560 160C590 150 612 178 640 164C668 152 700 186 726 166C752 150 780 176 806 150', ivory, 6);
  v += C(230, 560, 96, sky2) + C(230, 560, 72, '#F08A4B');
  // Aravallis
  v += P('M94 620C140 560 190 580 230 590C290 540 350 520 410 560C470 500 560 470 620 520C680 470 760 480 806 520V760H94Z', '#A9C59A') + P('M94 660C160 610 220 640 280 626C350 590 420 610 480 600C560 560 640 590 806 560V780H94Z', greenL);
  let tf = '', tk = ''; for (const [x, y, r] of [[120, 640, 13], [160, 628, 10], [204, 632, 12], [256, 622, 10], [300, 612, 12], [346, 600, 10], [392, 600, 13]]) { tf += circ(x, y, r) + circ(x - r * .7, y + r * .6, r * .7) + circ(x + r * .7, y + r * .6, r * .7); tk += rectP(x - 1.5, y + r, 3, 12); }
  v += P(tk, plum) + P(tf, green);
  // City Palace
  const chh = (x, b, w, c = ivory, d = sh) => { let o = ''; for (const k of [-.44, -.16, .1, .38]) o += B(x + k * w, b - w * .5, w * .07, w * .5, sh2); return o + B(x - w * .6, b - w * .57, w * 1.2, w * .09, c) + P(onion(x, b - w * .55, w * .9, w * .62), c) + P(onionShade(x, b - w * .55, w * .9, w * .62), d) + finial(x, b - w * 1.13, w * .44, gold); };
  const wall = (x, t, w, b, nx, ny, c = ivory) => { let o = B(x, t, w, b - t, c) + B(x + w - w * .14, t, w * .14, b - t, '#7A3A2A', 0, 'opacity="0.13"') + B(x - 3, t - 5, w + 6, 7, sh2), d = '', e = ''; const sx = w * .86 / nx, sy = (b - t) / ny; for (let j = 0; j < ny; j++) { for (let i = 0; i < nx; i++) d += parch(x + i * sx + sx * .26, t + j * sy + sy * .78, sx * .5, sy * .52); e += rectP(x, t + j * sy + sy * .86, w, 2.5); } return o + P(d, plum, 'opacity="0.85"') + P(e, sh2); };
  let cp = wall(440, 606, 70, 760, 3, 3, cpC) + wall(500, 560, 90, 760, 3, 4, cpC) + wall(582, 520, 110, 760, 4, 5, cpL) + wall(684, 552, 70, 760, 3, 4, cpC) + wall(744, 600, 70, 760, 3, 3, cpL);
  cp += chh(475, 602, 38) + chh(522, 556, 34) + chh(568, 556, 34) + chh(606, 516, 34) + chh(670, 516, 34) + chh(638, 516, 46) + chh(718, 548, 42) + chh(776, 596, 38);
  for (const [x, y] of [[610, 610], [524, 640]]) cp += P(`M${x - 4} ${y + 36}h48v8l-8 10h-32l-8 -10Z`, sh2) + B(x, y, 40, 38, goldL) + P(parch(x + 8, y + 36, 24, 30), redD) + P(semi(x + 20, y + 2, 50, 20), red);
  v += g('City Palace', cp);
  // lake in basket-weave brushwork
  v += B(94, 742, 712, 366, lake);
  let wv = ''; for (let r = 0; r < 18; r++) for (let x = 94 + (r % 2) * 22; x < 810; x += 44) wv += `M${x} ${752 + r * 21}q11 -10 22 0M${x + 4} ${757 + r * 21}q7 -6 14 0`;
  v += L(wv, lakeL, 2.2);
  // Lake Palace on its island
  let lp = P('M236 884C300 900 700 900 764 884L748 866H252Z', sh2) + wall(262, 800, 476, 870, 16, 1) + wall(318, 762, 120, 800, 4, 1) + wall(560, 756, 130, 800, 5, 1) + wall(440, 738, 124, 870, 4, 2);
  lp += chh(280, 796, 30) + chh(336, 758, 30) + chh(420, 758, 30) + chh(502, 734, 50) + chh(456, 734, 24) + chh(548, 734, 24) + chh(580, 752, 30) + chh(672, 752, 30) + chh(720, 796, 30);
  for (const x of [304, 388, 618, 704]) lp += P(`M${x} 800V784`, plum) + C(x, 782, 12, greenL) + C(x - 9, 789, 8, green) + C(x + 9, 789, 8, green);
  for (let k = 0; k < 4; k++) lp += L(`M${300 + k * 22} ${898 + k * 9}H${700 - k * 26}`, ivory, 3, `opacity="${(.8 - k * .17).toFixed(2)}"`);
  v += g('Lake Palace', lp);
  // royal boat
  let bt = P('M-104 -18C-70 8 70 8 112 -30C102 14 70 30 0 30C-66 30 -92 12 -104 -18Z', red) + P('M-104 -18C-70 8 70 8 112 -30L108 -20C70 18 -68 18 -100 -10Z', gold);
  bt += B(-34, -64, 4, 66, gold) + B(44, -64, 4, 64, gold) + P('M-46 -62Q7 -112 60 -62Z', plum) + L('M-46 -62Q7 -78 60 -62', goldL, 4) + finial(7, -86, 26, gold);
  bt += P('M-16 4C-18 -22 -10 -32 -2 -32C6 -32 12 -22 12 4Z', teal) + C(-2, -40, 9, '#B8754A') + P('M-12 -42Q-2 -58 8 -42Z', red) + P('M14 4C14 -18 20 -28 27 -28C34 -28 40 -18 40 4Z', pink) + C(27, -35, 8, '#B8754A') + P('M19 -34Q27 -50 36 -32L38 -14L33 -32Q27 -42 19 -34Z', gold);
  bt += P('M72 -6C72 -30 78 -38 84 -38C90 -38 96 -30 96 -14Z', ivory) + C(84, -46, 8, '#B8754A') + P('M75 -48Q84 -62 93 -48Z', gold) + L('M78 -22L118 40', goldL, 4);
  v += g('Royal boat', at(560, 984, bt, .94));
  // lotus pads
  const pad = (x, y, r) => P(`M${x} ${y}L${x + r} ${y - r * .1}A${r} ${r * .4} 0 1 1 ${x + r * .8} ${y - r * .24}Z`, greenL) + L(`M${x} ${y}L${x - r * .7} ${y}M${x} ${y}L${x - r * .2} ${y + r * .26}`, green, 2);
  v += g('Lotus pond', pad(460, 1076, 40) + pad(548, 1090, 34) + pad(650, 1068, 44) + pad(738, 1086, 46) + pad(770, 1040, 30) + lotus(500, 1076, 34, pinkL, pink, ivory) + lotus(700, 1064, 42, pinkL, pink, ivory) + lotus(606, 1092, 28, pinkL, pink, ivory) + lotus(774, 1086, 28, pinkL, pink, ivory));
  s += g('Painting', clip('ud-in', 'M94 94H806V1106H94Z', v));
  // marble parapet + peacock (breaks the frame)
  let pr = B(-10, 944, 404, 16, ivory) + B(-10, 960, 404, 6, sh2) + B(-10, 966, 396, 240, ivory) + B(-10, 1184, 400, 16, sh);
  for (let i = 0; i < 3; i++) { const x = 16 + i * 124; pr += B(x, 984, 104, 188, sh, 4) + B(x + 6, 990, 92, 176, '#D9CDB8', 3); let j = ''; for (let yy = 0; yy < 7; yy++) for (let xx = 0; xx < 4; xx++) { const X = x + 18 + xx * 22.6, Y = 1004 + yy * 24.6; j += `M${r1(X)} ${r1(Y - 9)}L${r1(X + 8)} ${r1(Y)}L${r1(X)} ${r1(Y + 9)}L${r1(X - 8)} ${r1(Y)}Z`; } pr += P(j, plum, 'opacity="0.75"'); }
  s += g('Marble parapet', pr);
  let pk = P('M-34 -16C-96 4 -150 70 -196 170C-214 210 -210 244 -190 262C-150 270 -90 236 -58 190C-20 136 14 70 18 10Z', green) + P('M-34 -16C-90 10 -140 80 -180 176C-196 214 -198 238 -190 256C-160 250 -120 210 -92 160C-60 104 -30 50 -10 0Z', teal);
  for (const [x, y, r, a] of [[-176, 228, 17, 25], [-150, 196, 16, 30], [-116, 208, 15, 35], [-166, 168, 14, 30], [-126, 158, 15, 34], [-88, 168, 14, 38], [-140, 124, 13, 34], [-98, 118, 13, 36], [-62, 124, 12, 40], [-108, 82, 11, 38], [-66, 78, 11, 40], [-30, 78, 10, 42], [-78, 46, 9, 42], [-40, 40, 9, 42]]) pk += E(x, y, r * .78, r, gold, a) + E(x, y, r * .56, r * .72, blue, a) + E(x, y, r * .28, r * .38, plum, a);
  pk += L('M-2 22L-6 84M22 18L24 84', gold, 5) + L('M-6 84l-12 0M-6 84l14 0M24 84l-12 0M24 84l16 0', gold, 4);
  pk += P('M14 -156C30 -156 38 -142 34 -124C28 -100 26 -84 40 -58C58 -26 44 18 6 28C-34 36 -64 12 -62 -18C-60 -48 -20 -56 -6 -88C0 -106 -8 -120 -2 -138C0 -150 6 -156 14 -156Z', blue) + P('M34 -124C28 -100 26 -84 40 -58C58 -26 44 18 6 28C32 -2 22 -40 12 -66C6 -88 20 -104 34 -124Z', '#174B86');
  pk += P('M-56 -2C-40 -38 0 -40 14 -14C0 14 -30 22 -56 -2Z', gold) + L('M-44 -4Q-20 -24 6 -14M-36 4Q-16 -10 2 -4', redD, 2.5) + P('M34 -142L56 -132L33 -128Z', gold) + P('M14 -146q10 -6 18 2q-8 8 -18 -2Z', ivory) + C(23, -143, 3.4, '#1B1B2E');
  for (const [dx, dy] of [[-16, -36], [-2, -42], [14, -42], [28, -36]]) pk += L(`M14 -154L${14 + dx * .7} ${-154 + dy * .8}`, blue, 2) + C(14 + dx * .7, -154 + dy * .85, 4.5, teal);
  let sc = ''; for (const [x, y] of [[10, -108], [20, -108], [8, -92], [18, -92], [12, -76], [22, -74], [14, -58], [26, -56], [22, -40], [34, -38]]) sc += `M${x - 5} ${y}q5 7 10 0`;
  s += g('Peacock', at(262, 862, pk + L(sc, '#6CB9E0', 2), 1));
  s += title(450, 324, 'Udaipur', { font: 'Berkshire Swash', size: 176, fill: redD, sh: gold, dx: 5, dy: 6 });
  return s + hand(586, 428, 'padharo sa!', green, 70, -6);
} });
