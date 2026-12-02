// Srinagar: a flower-laden shikara gliding straight at you, framed by autumn chinar.
COVERS.push({ id: '09', slug: 'srinagar', name: 'Srinagar', bg: '#E3F0EE', svg() {
  const sky = '#E3F0EE', m1 = '#B9D0DF', m2 = '#8FB1C9', m3 = '#5D8AA6', snow = '#FFFFFF', hill = '#4E8D7C', hillD = '#2F6F68', lake = '#8CCBCB', lakeD = '#57AAB2', lakeL = '#C6E8E2', maroon = '#A32638', red = '#D8412F', org = '#F07F2E', amb = '#F7B23B', yel = '#FFD75A', cream = '#FFF8E8', wood = '#8B4E2E', woodD = '#5F3220', woodL = '#B9753F', pink = '#EF7FA0', pinkL = '#F9BBCB', green = '#3A8A54', plum = '#6C3A7C', teal = '#12757B';
  const R = rng(31);
  let s = B(0, 0, 900, 1200, sky);
  // Himalaya
  s += g('Snow peaks', P('M-20 720L90 540L150 600L250 470L330 570L420 500L520 590L640 440L730 560L800 500L920 640V760H-20Z', m1) + P('M250 470L330 570L290 560L262 600L236 548L196 572L178 566ZM640 440L730 560L694 548L660 590L632 540L590 566L560 560ZM90 540L150 600L118 596L96 612L60 590Z', snow) + P('M-20 760L70 640L160 690L290 590L400 690L500 630L610 700L760 580L920 700V790H-20Z', m2) + P('M760 580L806 626L776 620L752 648L730 614L706 622ZM290 590L326 622L300 618L280 640L262 614Z', snow));
  let hl = P('M-20 780C80 700 190 690 300 730C420 680 520 720 600 716C700 680 820 690 920 730V830H-20Z', hill) + P('M-20 800C120 760 240 770 380 782C520 760 700 772 920 760V840H-20Z', hillD);
  // Mughal garden pavilion + autumn trees on the far bank
  const tree = (x, y, r, c, d) => B(x - 2.5, y + r * .4, 5, r * 1.1, woodD) + P(circ(x, y, r) + circ(x - r * .7, y + r * .4, r * .7) + circ(x + r * .7, y + r * .4, r * .7), c) + P(circ(x + r * .4, y + r * .35, r * .55), d);
  for (const [x, y, r, c, d] of [[30, 782, 24, org, red], [84, 788, 18, amb, org], [132, 780, 26, red, maroon], [186, 790, 17, org, red], [716, 788, 18, amb, org], [764, 780, 26, org, red], [818, 786, 20, red, maroon], [866, 778, 26, amb, org]]) hl += tree(x, y, r, c, d);
  hl += B(0, 812, 900, 14, '#DCC79A');
  s += g('Zabarwan hills', hl);
  // Dal Lake
  let lk = B(0, 822, 900, 378, lake), w1 = '', w2 = '';
  for (let i = 0; i < 34; i++) { const y = 836 + R() * 350; w1 += `M${r1(R() * 840)} ${r1(y)}h${r1(30 + R() * 80)}`; w2 += `M${r1(R() * 840)} ${r1(836 + R() * 350)}h${r1(30 + R() * 70)}`; }
  s += g('Dal Lake', lk + L(w1, lakeL, 4) + L(w2, lakeD, 3, 'opacity="0.7"') + E(450, 1080, 270, 60, lakeD, 0, 'opacity="0.55"'));
  // lotus
  const pad = (x, y, r) => P(`M${x} ${y}L${r1(x + r)} ${r1(y - r * .1)}A${r} ${r1(r * .38)} 0 1 1 ${r1(x + r * .8)} ${r1(y - r * .23)}Z`, green) + L(`M${x} ${y}L${r1(x - r * .7)} ${y}M${x} ${y}L${r1(x - r * .2)} ${r1(y + r * .24)}`, hillD, 2);
  s += g('Lotus', pad(80, 1010, 40) + pad(150, 1052, 46) + pad(60, 1110, 56) + pad(176, 1146, 50) + pad(820, 1000, 40) + pad(748, 1150, 46) + pad(842, 1096, 56) + lotus(102, 1046, 38, pinkL, pink, cream) + lotus(130, 1136, 46, pinkL, pink, cream) + lotus(806, 1140, 48, pinkL, pink, cream) + lotus(846, 1034, 34, pinkL, pink, cream));
  // ---- shikara, bow-on ----
  let sh = '';
  // paddle + boatman behind
  sh += L('M706 596L612 900', woodL, 9) + P('M724 538C704 518 686 540 696 566C702 584 702 594 704 606C714 598 724 590 738 580C762 564 752 534 724 538Z', woodL) + L('M724 538C722 560 712 584 704 606', wood, 2.5);
  // back panel of cabin
  sh += B(284, 660, 332, 250, cream) + P('M300 830V720Q300 690 330 690H570Q600 690 600 720V830Z', '#CBE6E4') + P('M300 770L360 736L420 770L490 730L600 776V830H300Z', m2) + B(300, 800, 300, 40, lakeD) + L('M400 690V830M500 690V830', woodL, 6);
  // sofa
  sh += P('M300 908V800Q300 780 322 780H578Q600 780 600 800V908Z', maroon) + P('M312 880V806Q312 792 326 792H444V880ZM456 880V792H574Q588 792 588 806V880Z', red);
  for (const x of [378, 522]) { sh += P(petals(x, 834, 30, 8, 11), yel) + P(petals(x, 834, 20, 8, 7), teal) + C(x, 834, 6, cream); for (const [dx, dy] of [[-46, -28], [46, -28], [-46, 30], [46, 30]]) sh += C(x + dx, 834 + dy, 4, yel); }
  sh += P('M296 872H604V916H296Z', amb) + P((() => { let d = ''; for (let x = 304; x < 596; x += 24) d += `M${x} 894l12 -12l12 12l-12 12Z`; return d; })(), maroon);
  // posts + curtains
  const cur = P('M268 660H372C372 730 330 770 296 800C300 850 296 890 286 920H262Z', teal) + P('M290 660H312C312 730 296 770 284 800L276 798C286 760 292 720 290 660ZM334 660H352C350 720 318 764 290 800L286 796C312 760 334 720 334 660Z', '#2E9C9B') + P('M262 786L304 792V806L262 808Z', yel) + P('M276 806l-8 34h18Z', yel);
  sh += both(cur) + both(B(252, 640, 14, 286, woodL) + B(252, 640, 5, 286, wood) + E(259, 926, 13, 8, wood));
  // canopy
  sh += P('M206 640L270 560Q450 500 630 560L694 640Z', amb) + P('M270 560Q450 500 630 560L640 572Q450 512 260 572Z', maroon);
  let st = ''; for (let i = 0; i < 9; i += 2) { const a = 206 + i * 54.2, b = a + 54.2, c = 270 + i * 40, d = c + 40, yy = x => 560 - 45 * (1 - Math.pow((x - 450) / 180, 2)) * .66; st += `M${r1(a)} 640L${r1(c)} ${r1(yy(c))}L${r1(d)} ${r1(yy(d))}L${r1(b)} 640Z`; }
  sh += P(st, red) + P('M270 560Q450 500 630 560L640 572Q450 512 260 572Z', maroon);
  sh += B(200, 636, 500, 30, maroon, 4) + B(200, 642, 500, 3, yel) + B(200, 658, 500, 3, yel);
  let sc = '', sd = '', sk = ''; for (let i = 0; i < 20; i++) { const x = 200 + i * 25; sc += `M${x} 666h25q0 24 -12.500 24t-12.500 -24Z`; sd += circ(x + 12.5, 696, 4.5); if (i % 2) sk += circ(x, 651.5, 4); }
  sh += P(sc, yel) + P(sd, red) + P(sk, yel) + L(sc.replace(/h25q/g, 'm25 0q').replace(/Z/g, ''), org, 2);
  // hull: bow coming forward
  sh += P('M236 900C226 960 300 1080 450 1166C600 1080 674 960 664 900Z', woodD) + P('M236 900C240 950 310 1050 450 1126C590 1050 660 950 664 900Z', woodL) + P('M262 900C272 946 330 1030 450 1096C570 1030 628 946 638 900Z', wood);
  sh += P('M450 1126L440 1120L450 1172L460 1120Z', woodL) + L('M252 930C276 986 340 1068 446 1136M648 930C624 986 560 1068 454 1136', yel, 4) + (() => { let d = ''; for (let i = 0; i < 7; i++) { const t = i / 7; d += `M${r1(250 + t * 180)} ${r1(948 + t * 150 + Math.sin(t * 3) * 6)}l7 -7l7 7l-7 7Z`; } return both(P(d, red)); })();
  // flowers heaped on the bow
  const tulip = (x, y, k, c, d, rot) => at(x, y, L('M0 0V46', green, 4) + P(leafP(0, 46, 40, 8, -120) + leafP(0, 46, 40, 8, -60), green) + P('M-16 -26C-20 -2 -10 8 0 8C10 8 20 -2 16 -26L8 -14L0 -30L-8 -14Z', c) + P('M0 -30L8 -14L16 -26C20 -2 10 8 0 8C8 -6 8 -18 0 -30Z', d), k, rot);
  const rose = (x, y, r, a, b) => C(x, y, r, a) + L(`M${x - r * .5} ${y}a${r * .5} ${r * .5} 0 1 1 ${r * .6} ${r * .5}M${x - r * .15} ${y}a${r * .22} ${r * .22} 0 1 1 ${r * .25} ${r * .2}`, b, 2.5);
  let fw = ''; let lf = ''; for (let i = 0; i < 26; i++) { const x = 300 + i * 12, d = 1 - Math.abs(x - 450) / 170; lf += leafP(x, 930 + d * 50, 46, 13, 60 + R() * 60) + leafP(x, 920, 40, 12, -120 + R() * 60); } fw += P(lf, green);
  for (const [x, y, k, c, d, r] of [[306, 896, 1, red, maroon, -22], [340, 880, 1.15, yel, amb, -14], [380, 868, 1.2, pink, '#D2557F', -8], [420, 862, 1.25, plum, '#4B2460', -3], [464, 860, 1.25, red, maroon, 3], [508, 868, 1.2, yel, amb, 8], [550, 878, 1.15, pink, '#D2557F', 14], [592, 894, 1, org, red, 22]]) fw += tulip(x, y, k, c, d, r);
  for (const [x, y, r, a, b] of [[300, 940, 18, pink, maroon], [600, 940, 18, red, maroon], [336, 950, 22, red, maroon], [564, 950, 22, pinkL, pink], [378, 958, 24, yel, org], [522, 958, 24, red, maroon], [426, 954, 25, pinkL, pink], [474, 956, 25, org, red], [362, 996, 20, pinkL, pink], [402, 1000, 23, red, maroon], [450, 1002, 25, cream, amb], [498, 1000, 23, pink, maroon], [540, 994, 20, yel, org], [424, 1040, 20, yel, org], [470, 1042, 21, pinkL, pink], [448, 1072, 14, red, maroon]]) fw += rose(x, y, r, a, b);
  s += g('Shikara', sh + g('Flowers', fw));
  s += L('M250 1100C300 1140 360 1170 420 1186M650 1100C600 1140 540 1170 480 1186M200 1080C230 1110 270 1140 320 1170M700 1080C670 1110 630 1140 580 1170', lakeL, 5);
  // chinar leaves
  const chinar = (x, y, r, rot, c, v) => {
    const lobes = [[-90, 1], [-38, .92], [-142, .92], [14, .66], [166, .66]].sort((a, b) => a[0] - b[0]), pts = []; let ve = '';
    lobes.forEach(([a, l], i) => { const p = (aa, rr) => pts.push(pol(0, 0, rr * r, aa)); p(a - 13, l * .56); p(a - 15, l * .74); p(a - 6, l * .76); p(a, l); p(a + 6, l * .76); p(a + 15, l * .74); p(a + 13, l * .56); if (i < 4) p((a + lobes[i + 1][0]) / 2, .34); const [vx, vy] = pol(0, 0, l * r * .82, a); ve += `M0 0L${r1(vx)} ${r1(vy)}`; });
    pts.push([r * .1, r * .2], [-r * .1, r * .2]);
    return at(x, y, L(`M0 0Q4 ${r1(r * .4)} ${r1(r * .16)} ${r1(r * .72)}`, v, 4) + P('M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', c) + L(ve, v, 2.2, 'opacity="0.75"'), 1, rot);
  };
  s += g('Chinar', L('M-10 60C60 50 130 80 190 60M910 40C840 60 780 40 700 70M60 62C50 110 34 150 30 190', woodD, 7) + chinar(40, 120, 84, 150, org, maroon) + chinar(128, 60, 70, 200, red, maroon) + chinar(214, 58, 52, 120, amb, red) + chinar(30, 226, 42, 175, amb, red) + chinar(852, 100, 92, 205, red, maroon) + chinar(752, 64, 66, 160, amb, red) + chinar(672, 70, 48, 230, org, maroon) + chinar(866, 232, 34, 190, org, maroon) + chinar(64, 470, 30, 40, org, maroon) + chinar(836, 420, 34, 110, red, maroon) + chinar(690, 1120, 24, 70, red, maroon));
  s += title(450, 330, 'Srinagar', { font: 'Sail', size: 198, fill: maroon, sh: amb, dx: 5, dy: 6 });
  return s + hand(540, 432, 'khush aamdeed!', teal, 66, -5);
} });
