// Alappuzha: a kettuvallam at sundown, coconut palms leaning over the backwaters.
COVERS.push({ id: '14', slug: 'alappuzha', name: 'Alappuzha', bg: '#0D5C52', svg() {
  const bg = '#0D5C52', b2 = '#15705F', b3 = '#25876B', deep = '#07403D', dk = '#052F31', sunC = '#FF9A4D', sunL = '#FFC36B', cream = '#FFF3D4', yel = '#FFD35C', thatch = '#E0A850', thD = '#B97B33', thL = '#F4C878', wood = '#5A2C1F', woodL = '#8A4A2C', lime = '#8CC152', limeD = '#4F9A48', water = '#0B5654', wl = '#2C9A86', pink = '#E86A8D', pur = '#9A7BE0', purL = '#C9B6F5', orange = '#F5762E', blue = '#1E86C8', white = '#FFFDF6';
  const R = rng(41);
  let s = B(0, 0, 900, 1200, bg);
  s += g('Sun', C(450, 640, 330, b2) + C(450, 640, 262, b3) + C(450, 640, 196, sunL) + C(450, 640, 158, sunC));
  // far bank with palms
  let far = P('M-10 776C120 744 240 758 360 766C520 752 700 742 910 770V830H-10Z', deep), ft = '';
  const mini = (x, y, h, l) => { ft += `M${x - 2.5} ${y}Q${x + l * .4} ${y - h * .5} ${x + l} ${y - h}h4Q${x + l * .4 + 5} ${y - h * .5} ${x + 3.500} ${y}Z`; for (const a of [-170, -140, -105, -70, -35, -8, 20, 160]) ft += leafP(x + l + 2, y - h, h * .34, 6, a).replace(/Q/, 'Q'); };
  for (const [x, h, l] of [[40, 130, 14], [84, 100, -10], [136, 150, 12], [186, 110, -14], [700, 116, 14], [748, 158, -12], [800, 112, 12], [850, 140, -14], [260, 84, 10], [640, 84, -10]]) mini(x, 776, h, l);
  s += g('Far bank', P(ft, deep) + far + B(566, 742, 70, 28, sunL) + P('M554 744L572 718H630L648 744Z', '#A8452F') + B(594, 750, 12, 20, wood));
  // backwater
  let wt = B(0, 796, 900, 404, water), sr = '', rp = '';
  for (let i = 0; i < 13; i++) { const w = 300 - i * 8 + R() * 50; sr += `M${r1(450 - w / 2 + (R() - .5) * 40)} ${808 + i * 25}h${r1(w)}`; }
  for (let i = 0; i < 34; i++) rp += `M${r1(R() * 850)} ${r1(812 + R() * 340)}h${r1(26 + R() * 70)}`;
  wt += L(sr, sunC, 8, 'opacity="0.85"') + L(rp, wl, 3.5, 'opacity="0.7"');
  s += g('Backwater', wt);
  // ---- kettuvallam ----
  let k = E(0, 64, 330, 16, dk, 0, 'opacity="0.55"');
  k += P('M-196 14V-96H196V14Z', '#3A1B18');
  // lounge glow + people + windows
  k += B(96, -100, 110, 114, sunL) + P('M120 14V-18C120 -40 146 -40 146 -18V14Z', orange) + C(133, -44, 11, '#6E3F27') + P('M164 14V-14C164 -36 190 -36 190 -14V14Z', white) + C(177, -40, 11, '#6E3F27') + P('M166 -42Q177 -58 189 -42Z', '#1A1A1A') + B(112, -2, 88, 8, woodL);
  // thatched hull covers
  const arch1 = 'M-236 14C-246 -70 -226 -136 -160 -144H30C76 -138 92 -110 96 -70V14Z';
  k += P(arch1, thatch) + P('M-236 14C-246 -70 -226 -136 -160 -144H30C62 -140 80 -126 88 -104C40 -116 -120 -116 -176 -104C-210 -94 -220 -50 -218 14Z', thL);
  let wv = ''; for (let x = -220; x < 96; x += 22) wv += `M${x} 10L${x + 40} -140M${x + 40} 10L${x} -140`;
  k += clip('al-th', arch1, L(wv, thD, 2, 'opacity="0.65"') + L('M-250 -100H100M-250 -20H100', thD, 5));
  for (const x of [-190, -104, -18]) k += P(`M${x} -4V-56Q${x} -84 ${x + 32} -84Q${x + 64} -84 ${x + 64} -56V-4Z`, thL) + P(`M${x + 7} -10V-54Q${x + 7} -76 ${x + 32} -76Q${x + 57} -76 ${x + 57} -54V-10Z`, '#3A1B18') + P(`M${x + 12} -10V-54Q${x + 12} -71 ${x + 30} -71V-10Z`, sunL) + P(`M${x + 34} -71Q${x + 52} -71 ${x + 52} -54V-10H${x + 34}Z`, '#FFE4A8') + L(`M${x + 8} -38H${x + 56}`, woodL, 3) + B(x - 3, -8, 70, 7, woodL, 2);
  k += L('M-236 14C-246 -70 -226 -136 -160 -144H30C76 -138 92 -110 96 -70V14', wood, 6);
  // raised front canopy
  k += B(92, -110, 6, 124, woodL) + B(148, -116, 5, 130, woodL) + B(204, -106, 6, 120, woodL) + L('M96 -20H208', woodL, 4) + P('M66 -118C90 -186 190 -196 252 -128C256 -118 250 -112 240 -114C180 -140 120 -134 76 -108C66 -104 62 -110 66 -118Z', thatch) + P('M66 -118C90 -186 190 -196 252 -128C190 -166 120 -160 66 -118Z', thL);
  let w2 = ''; for (let i = 0; i < 9; i++) w2 += `M${86 + i * 18} ${r1(-118 - Math.sin(i / 8 * Math.PI) * 14)}l12 ${r1(-18 - Math.sin(i / 8 * Math.PI) * 14)}`; k += L(w2, thD, 2.5) + L('M66 -118C90 -186 190 -196 252 -128', wood, 5);
  for (let i = 0; i < 5; i++) k += L(`M${98 + i * 27} -122v12`, wood, 1.5) + P(`M${92 + i * 27} -110h12l-2 12h-8Z`, i % 2 ? yel : orange);
  // rear awning
  k += P('M-236 -40C-262 -60 -292 -56 -306 -36L-300 -30C-284 -42 -262 -40 -238 -20Z', thatch) + L('M-296 -34V-24M-268 -44V4', woodL, 5);
  // hull
  k += P('M-346 -62C-318 -18 -240 8 0 10C230 8 320 -22 372 -104C378 -90 372 -74 362 -56C326 18 250 60 0 60C-240 60 -320 18 -346 -62Z', wood) + P('M-346 -62C-318 -18 -240 8 0 10C230 8 320 -22 372 -104L370 -86C322 -6 230 24 0 26C-230 24 -312 0 -342 -50Z', woodL);
  let st = ''; for (let i = 0; i < 22; i++) { const x = -250 + i * 23.8; st += circ(x, 36 - Math.pow(Math.abs(x) / 250, 3) * 16, 3); } k += P(st, yel) + P('M372 -104C366 -118 372 -130 384 -132C380 -122 380 -114 378 -100Z', yel) + P('M-346 -62C-350 -72 -348 -80 -340 -84C-340 -76 -340 -70 -342 -58Z', yel);
  // boatman with punt pole
  k += L('M276 -150L330 84', thL, 5) + P('M268 -26C266 -58 272 -78 284 -78C296 -78 302 -58 302 -32L300 -18L270 -12Z', white) + P('M268 -26L302 -34L300 4L270 8Z', cream) + B(268, -34, 34, 4, yel) + L('M282 -66L292 -84', '#6E3F27', 7) + C(284, -90, 11, '#6E3F27') + P('M272 -92C272 -108 296 -108 296 -94Z', orange);
  s += g('Kettuvallam', at(432, 906, k, 1.04));
  // reflection bars
  s += L('M180 990h160M380 1000h200M240 1018h110M420 1026h130M300 1046h60', thL, 5, 'opacity="0.55"');
  // palms leaning in
  const frond = (x, y, len, a, c, v) => {
    const [tx, ty] = pol(x, y, len, a), dir = tx >= x ? 1 : -1, cx = (x + tx) / 2, cy = (y + ty) / 2 - len * .34, n = 15, q = t => [(1 - t) ** 2 * x + 2 * t * (1 - t) * cx + t * t * tx, (1 - t) ** 2 * y + 2 * t * (1 - t) * cy + t * t * ty];
    let d = `M${r1(x)} ${r1(y)}`, up = []; for (let i = 0; i <= n; i++) { up.push(q(i / n)); d += `L${r1(up[i][0])} ${r1(up[i][1])}`; }
    for (let i = n - 1; i > 0; i--) { const p = up[i], l = len * .27 * Math.sin(Math.PI * Math.min(1, i / n + .1)) + 9; d += `L${r1(p[0] + dir * l * .45)} ${r1(p[1] + l)}L${r1(p[0] - dir)} ${r1(p[1] + 5)}`; }
    return P(d + 'Z', c) + L(`M${r1(x)} ${r1(y)}Q${r1(cx)} ${r1(cy)} ${r1(tx)} ${r1(ty)}`, v, 2.5);
  };
  const palm = (bx, by, mx, my, tx, ty, kk) => {
    const w0 = 19 * kk, w1 = 10 * kk; let o = P(`M${bx - w0} ${by}Q${mx - w1} ${my} ${tx - w1} ${ty}L${tx + w1} ${ty}Q${mx + w0} ${my} ${bx + w0} ${by}Z`, dk), rg = '';
    for (let i = 1; i < 20; i++) { const t = i / 20, u = 1 - t, X = u * u * bx + 2 * u * t * mx + t * t * tx, Y = u * u * by + 2 * u * t * my + t * t * ty, ww = w0 + (w1 - w0) * t; rg += `M${r1(X - ww * .6)} ${r1(Y)}q${r1(ww * .6)} 6 ${r1(ww * 1.2)} 0`; }
    o += L(rg, wl, 2.5, 'opacity="0.6"');
    for (const [a, l] of [[-172, 190], [-12, 190], [152, 160], [32, 160], [-120, 130]]) o += frond(tx, ty, l * kk, a, limeD, b3);
    for (const [a, l] of [[-148, 180], [-66, 140], [-34, 180], [176, 190], [8, 190]]) o += frond(tx, ty, l * kk, a, lime, limeD);
    return o + P(circ(tx - 14 * kk, ty + 10 * kk, 12 * kk) + circ(tx + 14 * kk, ty + 12 * kk, 12 * kk) + circ(tx, ty + 22 * kk, 12 * kk), orange) + P(circ(tx - 17 * kk, ty + 7 * kk, 4 * kk) + circ(tx + 11 * kk, ty + 9 * kk, 4 * kk) + circ(tx - 3 * kk, ty + 19 * kk, 4 * kk), yel);
  };
  s += g('Palms', palm(-10, 1210, 10, 820, 122, 566, 1) + palm(916, 1210, 900, 860, 790, 620, .9) + palm(-30, 1210, -20, 1000, 30, 780, .72));
  // water hyacinth + lotus leaves in front
  let hy = ''; const leafy = (x, y, r) => P(`M${x} ${y + r * .3}C${r1(x - r)} ${y} ${r1(x - r)} ${r1(y - r)} ${x} ${r1(y - r * 1.1)}C${r1(x + r)} ${r1(y - r)} ${r1(x + r)} ${y} ${x} ${r1(y + r * .3)}Z`, R() > .5 ? lime : limeD) + L(`M${x} ${r1(y + r * .2)}V${r1(y - r * .7)}`, b2, 2.5);
  for (let i = 0; i < 17; i++) hy += leafy(Math.round(20 + i * 54 + R() * 20), Math.round(1168 + R() * 20 - (Math.abs(i - 8) > 4 ? 24 : 0)), 28 + R() * 10);
  for (let i = 0; i < 18; i++) hy += leafy(Math.round(-6 + i * 54 + R() * 16), Math.round(1204 + R() * 10), 32);
  const fl = (x, y, kk) => { let o = L(`M0 60V-40`, limeD, 6); for (const [dx, dy, rr] of [[-14, 10, 15], [14, 4, 15], [-12, -16, 14], [13, -20, 13], [0, -38, 12], [0, -4, 13]]) o += P(petals(dx, dy, rr * 1.25, 6, rr * .5, 30), purL) + P(petals(dx, dy, rr * .8, 6, rr * .34, 30), pur) + C(dx, dy, rr * .2, yel); return at(x, y, o, kk); };
  s += g('Water hyacinth', hy + fl(168, 1130, 1) + fl(262, 1150, .8) + fl(716, 1126, 1) + fl(620, 1152, .78) + fl(822, 1146, .86));
  // kingfisher on a pole
  let kf = P('M-7 0h14v190h-14Z', thD) + B(-9, -4, 18, 9, thL, 2) + P('M-40 58L-18 2L-2 10Z', blue) + P('M-34 -6C-40 -44 -20 -78 8 -80C30 -80 42 -64 38 -46C34 -18 14 2 -10 4Z', orange) + P('M-38 22C-46 -20 -36 -52 -8 -62C-2 -40 -8 -10 -28 10Z', blue) + P('M-8 -62C-14 -82 10 -100 32 -88C44 -82 46 -66 40 -60C28 -70 8 -70 -8 -62Z', blue) + P('M14 -60C22 -56 34 -56 38 -50C34 -38 22 -40 14 -60Z', white) + P('M42 -76L98 -66L40 -60Z', '#D8432E') + C(28, -74, 4.5, dk) + C(29.5, -75.500, 1.5, white) + L('M-30 -30Q-22 -22 -14 -32M-32 -14Q-26 -8 -18 -16', '#7FD0F5', 2.5);
  s += g('Kingfisher', at(448, 1096, kf, .62));
  s += title(452, 284, 'Alappuzha', { font: 'Oleo Script Swash Caps', weight: 700, size: 158, fill: cream, sh: orange, dx: 6, dy: 6 });
  return s + txt(600, 396, 'സ്വാഗതം', { font: 'Baloo Chettan 2', weight: 700, size: 60, fill: yel, rot: -5 });
} });
