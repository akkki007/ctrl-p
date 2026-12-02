// Darjeeling: the blue toy train puffing past tea slopes, Kanchenjunga catching first light.
COVERS.push({ id: '19', slug: 'darjeeling', name: 'Darjeeling', bg: '#F9D3CF', svg() {
  const s1 = '#F9D3CF', s2 = '#FCE0C8', s3 = '#FEEBC4', rose = '#F29A96', gold = '#FFC86B', snow = '#FFF9F0', k1 = '#A48BC4', k2 = '#7E6BB0', h1 = '#8FA6CE', h2 = '#5F86A8', h3 = '#3C6F7E', blue = '#1E5FAE', blueD = '#15427F', blueL = '#4D8FDB', red = '#D93A36', redD = '#A22530', cream = '#FFF6E2', yel = '#FFC53A', ink = '#1D2238', g1 = '#8CC070', g2 = '#4F9D5B', g3 = '#2A7650', g4 = '#175242', plum = '#5B2A63', pink = '#E6457E', pinkL = '#F78BB0', brown = '#6B4030', steel = '#A9B4C2', steam = '#FFFFFF', steamD = '#E9E3F0';
  const R = rng(29);
  let s = B(0, 0, 900, 1200, s1) + g('Dawn sky', P('M0 470C200 440 420 500 620 466S820 450 900 470V900H0Z', s2) + P('M0 590C200 566 420 610 620 584S820 570 900 590V900H0Z', s3));
  // Kanchenjunga
  s += g('Kanchenjunga', P('M-20 770L90 640L150 668L262 520L310 566L372 474L420 530L470 500L590 630L660 590L760 680L920 760V820H-20Z', k1) + P('M372 474L420 530L470 500L590 630L548 616L520 642L474 590L446 622L410 574L380 640L350 590L316 650L288 602L240 640L214 612L178 650L150 668L262 520L310 566Z', snow) + P('M372 474L420 530L410 574L380 640L350 590ZM470 500L590 630L548 616L520 642L474 590ZM262 520L310 566L316 650L288 602Z', rose) + P('M372 474L350 590L316 650L310 566ZM262 520L288 602L240 640L214 612L186 620ZM470 500L474 590L446 622L410 574L420 530Z', gold, 'opacity="0.9"') + P('M660 590L760 680L726 672L700 694L668 650L640 662L622 610Z', snow) + P('M660 590L760 680L726 672L700 694L668 650Z', rose));
  // ridges with mist
  s += g('Ridges', P('M-20 800C80 730 160 720 260 750C380 690 480 720 580 740C700 690 820 720 920 750V880H-20Z', h1) + B(40, 762, 260, 14, cream, 7, 'opacity="0.75"') + B(110, 750, 120, 14, cream, 7, 'opacity="0.75"') + B(520, 776, 300, 14, cream, 7, 'opacity="0.75"') + B(620, 764, 120, 14, cream, 7, 'opacity="0.75"') + P('M-20 850C100 780 240 800 360 820C500 770 700 800 920 776V930H-20Z', h2) + P('M-20 880C160 820 320 860 470 866C640 830 780 846 920 826V1010H-20Z', h3));
  // hill town
  let tw = ''; const hs = (x, y, w, h, c, r) => { let d = ''; for (let yy = 8; yy + 12 < h; yy += 18) for (let xx = 6; xx + 8 < w; xx += 14) d += rectP(x + xx, y + yy, 8, 10); return B(x, y, w, h, c) + B(x + w * .76, y, w * .24, h, ink, 0, 'opacity="0.14"') + P(`M${x - 5} ${y}L${x + 8} ${y - 17}H${x + w - 8}L${x + w + 5} ${y}Z`, r) + P(d, plum, 'opacity="0.75"'); };
  for (const a of [[700, 800, 48, 40, cream, red], [754, 786, 42, 52, gold, g3], [800, 798, 52, 44, cream, blue], [856, 780, 52, 56, pinkL, red], [664, 832, 50, 40, gold, blue], [720, 836, 56, 40, cream, red], [782, 838, 48, 38, pinkL, g3], [836, 834, 60, 42, cream, red]]) tw += hs(...a);
  s += g('Hill town', at(0, -62, tw));
  const pine = (x, b, h, c) => { let a = ''; for (let i = 0; i < 4; i++) { const t = b - h + i * h * .2, w = h * (.12 + i * .05); a += `M${x} ${r1(t)}L${r1(x + w)} ${r1(t + h * .3)}H${r1(x - w)}Z`; } return B(x - 2, b - h * .1, 4, h * .12, brown) + P(a, c); };
  let pn = ''; for (const [x, b, h, c] of [[30, 890, 120, g3], [72, 896, 150, g4], [116, 892, 110, g3], [642, 876, 90, g4], [618, 884, 70, g3]]) pn += pine(x, b, h, c); s += g('Pines', pn);
  // ---- steam: rolls back over the train and up behind the lettering ----
  const puff = [[138, 752, 17], [158, 728, 26], [194, 704, 34], [238, 690, 40], [226, 728, 26], [286, 668, 46], [282, 712, 32], [338, 640, 50], [340, 690, 38], [396, 666, 44], [398, 616, 48], [452, 642, 44], [458, 592, 46], [510, 618, 38], [514, 570, 38], [560, 592, 30], [566, 552, 28], [602, 566, 22], [632, 546, 16], [660, 532, 10]];
  let p1 = '', p2 = ''; for (const [x, y, r] of puff) { p1 += circ(x, y, r); p2 += circ(x + 4, y + 11, r); }
  const curl = [3, 5, 7, 10, 12, 14].map(i => puff[i]).map(([x, y, r]) => `M${r1(x - r * .5)} ${r1(y + r * .2)}a${r1(r * .5)} ${r1(r * .5)} 0 1 1 ${r1(r * .8)} ${r1(r * .22)}a${r1(r * .25)} ${r1(r * .25)} 0 1 1 ${r1(-r * .42)} ${r1(-r * .12)}`).join('');
  s += g('Steam', P(p2, '#DCD2EA') + P(p1, steam) + L(curl, '#CFC4E2', 4));
  // trackbed and stone wall
  let tb = P('M-10 1014H910V1210H-10Z', g4) + B(-10, 1000, 920, 18, '#8A6A58') + B(-10, 1014, 920, 46, '#B79A86'), sw = ''; for (let r = 0; r < 3; r++) for (let x = -10 + (r % 2) * 22; x < 910; x += 46) sw += `M${x + 3} ${1018 + r * 14}h38v9h-38Z`; let sl = ''; for (let x = 0; x < 900; x += 30) sl += rectP(x, 994, 18, 9);
  s += g('Track', tb + P(sw, '#9A7B69') + P(sl, brown) + B(-10, 988, 920, 7, steel) + B(-10, 993, 920, 2.5, ink));
  // ---- locomotive, facing left ----
  const wheel = (x, y, r, c = red) => { let d = ''; for (let i = 0; i < 8; i++) { const [a, b] = pol(x, y, r - 5, i * 45); d += `M${x} ${y}L${r1(a)} ${r1(b)}`; } return C(x, y, r, ink) + C(x, y, r - 4, c) + C(x, y, r - 9, ink, 'opacity="0.35"') + L(d, c, 3.5) + C(x, y, 6, steel); };
  let lo = B(-176, -62, 352, 22, ink) + B(-186, -64, 14, 40, red, 2) + B(-200, -56, 16, 10, steel, 2) + B(-204, -62, 6, 22, ink, 2);
  lo += B(-146, -150, 214, 78, blueD, 10) + P('M-112 -86V-150Q-112 -176 -86 -176H34Q58 -176 58 -152V-86Z', blue) + P('M-112 -150Q-112 -176 -86 -176H34Q58 -176 58 -152V-144H-112Z', blueL) + `<rect x="-102" y="-138" width="150" height="44" rx="6" fill="none" stroke="${yel}" stroke-width="3"/>` + txt(-27, -108, 'DHR 1881', { font: 'Courier Prime', weight: 700, size: 22, ls: 2, fill: yel });
  lo += B(-168, -154, 26, 84, ink, 6) + C(-155, -112, 5, steel) + B(-146, -154, 6, 84, yel) + P('M-144 -154L-138 -206H-112L-106 -154Z', ink) + B(-146, -216, 42, 12, red, 3) + B(-140, -200, 30, 4, yel) + P('M-66 -174V-190Q-66 -206 -50 -206Q-34 -206 -34 -190V-174Z', yel) + P('M-46 -174V-206Q-34 -204 -34 -190V-174Z', '#DE9A22') + P('M6 -174l3 -18h14l3 18Z', yel) + C(16, -196, 7, yel);
  lo += C(-162, -172, 13, steel) + C(-165, -172, 9, '#FFF3B0');
  // cab
  lo += B(62, -212, 112, 152, blue) + B(150, -212, 24, 152, blueD) + P('M48 -212Q118 -244 188 -212V-202H48Z', red) + P('M48 -206H188V-200H48Z', redD) + B(78, -192, 62, 50, ink, 4) + P('M96 -142V-158Q96 -172 109 -172Q122 -172 122 -158V-142Z', '#C9793F') + C(109, -178, 10, '#8A5434') + P('M97 -179Q109 -198 122 -179Z', red) + B(74, -144, 70, 6, yel, 2) + `<rect x="74" y="-128" width="66" height="56" rx="4" fill="none" stroke="${yel}" stroke-width="3"/>`;
  lo += P('M66 -62H174V-40H66Z', blueD) + wheel(-96, -30, 33) + wheel(14, -30, 33) + wheel(128, -24, 26) + B(-152, -44, 40, 18, steel, 4) + L('M-116 -35H-96M-96 -18L14 -18', steel, 7) + C(-96, -18, 5, ink) + C(14, -18, 5, ink);
  lo += P('M-196 -14L-176 -40V-14Z', red) + L('M-60 -70V-62M-10 -70V-62', steel, 4);
  // coaches
  const coach = (x, c, cd) => { let o = B(x, -186, 264, 128, c, 8) + B(x, -126, 264, 8, yel) + B(x, -186, 264, 128, 'none', 8, '') + P(`M${x - 10} -186Q${x + 132} -216 ${x + 274} -186V-176H${x - 10}Z`, cream) + B(x - 10, -180, 284, 6, cd) + B(x + 4, -58, 256, 16, ink); for (let i = 0; i < 4; i++) { const wx = x + 16 + i * 60; o += B(wx, -168, 50, 38, ink, 4) + B(wx + 4, -164, 42, 30, '#CFE9F2', 3); if (i !== 2) o += P(`M${wx + 14} -134V-142Q${wx + 14} -150 ${wx + 25} -150Q${wx + 36} -150 ${wx + 36} -142V-134Z`, [pink, yel, g2, red][i]) + C(wx + 25, -154, 7, '#9A6240'); } return o + wheel(x + 54, -22, 22, steel) + wheel(x + 210, -22, 22, steel); };
  s += g('Toy train', at(262, 990, coach(196, blue, blueD) + coach(474, red, redD) + B(172, -56, 28, 8, ink) + B(458, -56, 20, 8, ink) + lo, 1));
  // ---- tea slope in front ----
  const fr = x => 1076 + 18 * Math.sin(x / 150) + (x - 450) * .02; let tea = P('M-10 1210' + (() => { let d = ''; for (let x = -10; x <= 910; x += 15) d += `L${x} ${r1(fr(x) - 4)}`; return d; })() + 'L910 1210Z', g4);
  for (let k = 0; k < 5; k++) { let a = '', b = ''; const r = 15 + k * 2; for (let x = -10 + (k % 2) * 14; x < 915; x += r * 1.55) { const y = fr(x) + 12 + k * 29; a += circ(x, y, r); b += circ(x - r * .25, y - r * .35, r * .5); } tea += P(a, k % 2 ? g3 : g2) + P(b, k % 2 ? g2 : g1); }
  s += g('Tea garden', tea);
  // rhododendrons
  const rh = (x, y, k) => { let o = P(petals(0, 8, 74, 9, 15, 10), g4) + P(petals(0, 8, 62, 7, 13, 34), g3); for (const [dx, dy] of [[-22, 6], [22, 6], [-13, -16], [13, -16], [0, 14], [0, -4]]) o += P(petals(dx, dy, 19, 5, 11, -90), dx === 0 ? pinkL : pink) + P(petals(dx, dy, 10, 5, 4, -90), redD) + C(dx, dy, 2.6, yel); return at(x, y, o, k); };
  s += g('Rhododendrons', rh(70, 1136, 1.15) + rh(176, 1180, .85) + rh(836, 1140, 1.2) + rh(730, 1186, .85));
  s += title(450, 286, 'Darjeeling', { font: 'Sansita Swashed', weight: 800, size: 146, fill: plum, sh: rose, dx: 6, dy: 6 });
  return s + txt(236, 398, 'चिया खाने?', { font: 'Kalam', weight: 700, size: 64, fill: blue, rot: -5 });
} });
