// Munnar: an entire tea valley rising out of a cup of chai.
COVERS.push({ id: '13', slug: 'munnar', name: 'Munnar', bg: '#F9EFC7', svg() {
  const bg = '#F9EFC7', sunC = '#FFC968', sunL = '#FFDF96', g1 = '#A9CF86', g2 = '#6FB061', g3 = '#3F8F52', g4 = '#1F6B45', g5 = '#124D38', gl = '#C5E08F', m1 = '#9CC7BC', m2 = '#6FA9A2', white = '#FFFDF4', sh = '#E5E2D3', sh2 = '#CBC7B2', gold = '#E0A332', chai = '#C27A3E', pink = '#E85C73', pur = '#7B62C4', purL = '#A793E3', brown = '#6E4227', red = '#D94F36', cream = '#FFF8E2';
  const R = rng(77);
  let s = B(0, 0, 900, 1200, bg);
  // clip everything that "grows" out of the cup to a soft dome
  let v = B(130, 440, 640, 400, sunL) + C(560, 620, 96, sunC) + C(560, 620, 66, '#FFB04A');
  v += P('M130 730L230 610L290 650L390 510L450 570L500 540L600 660L660 620L780 740V840H130Z', m1) + P('M390 510L450 570L500 540L600 660L560 640L510 600L470 660L430 590L400 620Z', m2);
  v += P('M120 760C190 700 260 680 330 700C420 650 520 660 600 700C670 680 730 700 780 740V850H120Z', m2);
  const mist = (x, y, w) => B(x, y, w, 16, white, 8, 'opacity="0.85"') + B(x + w * .2, y - 13, w * .5, 16, white, 8, 'opacity="0.85"');
  v += mist(160, 676, 170) + mist(560, 700, 190);
  // tea terraces: rows of bushes follow each hill's contour
  const hill = (fn, x0, x1, base, rows, gap, r, c, cL, path) => {
    let o = P(`M${x0} ${base}` + (() => { let d = ''; for (let x = x0; x <= x1; x += 10) d += `L${x} ${r1(fn(x))}`; return d; })() + `L${x1} ${base}Z`, path);
    for (let k = 0; k < rows; k++) { let a = '', b = ''; const rr = r * (1 + k * .13); for (let x = x0 + (k % 2) * rr * .7; x <= x1; x += rr * 1.45) { const y = fn(x) + 7 + k * gap * (1 + k * .07); a += circ(x, y, rr); b += circ(x - rr * .25, y - rr * .35, rr * .5); } o += P(a, c) + P(b, cL); }
    return o;
  };
  v += hill(x => 742 - 50 * Math.exp(-((x - 300) ** 2) / 12000) + (x - 300) * .05, 110, 790, 900, 5, 14, 7, g2, g1, g3);
  v += hill(x => 776 - 92 * Math.exp(-((x - 640) ** 2) / 15000), 110, 790, 900, 8, 15, 8, g3, g2, g4);
  // planter's bungalow + silver oaks
  v += g('Bungalow', B(268, 678, 78, 34, white) + P('M258 680L276 652H338L356 680Z', red) + B(300, 688, 14, 24, brown) + B(278, 686, 14, 14, m2) + B(322, 686, 14, 14, m2) + B(324, 644, 9, 18, red));
  for (const [x, y, k] of [[232, 712, 1], [252, 716, .8], [374, 720, .9], [706, 728, 1.1], [684, 712, .9]]) v += B(x - 1.5, y - 52 * k, 3, 54 * k, brown) + P(`M${x} ${y - 78 * k}C${x + 16 * k} ${y - 60 * k} ${x + 14 * k} ${y - 36 * k} ${x} ${y - 26 * k}C${x - 14 * k} ${y - 36 * k} ${x - 16 * k} ${y - 60 * k} ${x} ${y - 78 * k}Z`, g5);
  v += hill(x => 806 - 70 * Math.exp(-((x - 260) ** 2) / 22000) - 14 * Math.exp(-((x - 560) ** 2) / 9000), 110, 790, 920, 9, 17, 10, g4, g3, g5);
  // tea pluckers
  const pl = (saree, blouse) => P('M-16 40C-20 4 -14 -18 0 -18C14 -18 20 4 18 40Z', saree) + P('M-4 -18C12 -16 18 4 18 40H6C10 14 6 -4 -4 -18Z', blouse) + C(2, -28, 10, '#7A4A2C') + P('M-10 -26C-12 -44 16 -44 13 -26C8 -34 -4 -34 -10 -26Z', cream) + L('M8 -8L30 6', '#7A4A2C', 5) + P('M-40 -10H-12L-16 28H-36Z', '#C98B45') + L('M-39 0H-14M-38 10H-15M-37 19H-16', brown, 2) + P(circ(-34, -12, 6) + circ(-26, -15, 7) + circ(-18, -12, 6), gl) + L('M-24 -14Q-10 -42 2 -38', brown, 3);
  v += g('Tea pluckers', at(398, 792, pl(pink, '#B93A55'), 1.02) + at(560, 812, pl('#F2A52E', red), .86));
  v += hill(x => 838 - 18 * Math.exp(-((x - 470) ** 2) / 20000), 110, 790, 930, 4, 18, 12, g3, g2, g5);
  const dome = 'M166 838C150 700 190 470 450 462C710 470 750 700 734 838C734 880 600 894 450 894C300 894 166 880 166 838Z';
  // cup
  let cup = E(450, 1120, 372, 46, sh2) + E(450, 1108, 372, 46, white) + E(450, 1104, 300, 32, sh) + `<ellipse cx="450" cy="1108" rx="358" ry="41" fill="none" stroke="${gold}" stroke-width="4"/>`;
  cup += L('M716 890C800 860 846 900 826 958C808 1008 748 1030 676 1018', white, 30) + L('M724 902C790 880 820 908 806 950C790 990 740 1008 690 1004', sh, 7);
  cup += P('M156 838C160 960 230 1066 340 1098H560C670 1066 740 960 744 838Z', white) + P('M620 838C616 960 580 1060 500 1098H560C670 1066 740 960 744 838Z', sh) + P('M340 1092H560L570 1110Q450 1124 330 1110Z', sh2);
  s += g('Cup', cup);
  s += g('Cup rim back', E(450, 838, 296, 56, sh) + E(450, 842, 280, 47, chai));
  s += g('Tea valley', clip('mn-dome', dome, v));
  s += g('Cup front', clip('mn-front', 'M140 838H760V1130H140Z', P('M154 838A296 56 0 0 0 746 838L744 862C700 912 560 922 450 922C340 922 200 912 156 862Z', white) + P('M620 884C680 874 732 858 746 838L744 862C728 886 676 906 619 914Z', sh) + P('M154 838A296 56 0 0 0 746 838L745.500 850A296 56 0 0 1 154.500 850Z', gold)));
  // kasavu band and leaf motif on the porcelain
  let mot = L('M164 896C250 946 360 958 450 958S650 946 736 896', gold, 8) + L('M168 914C252 964 360 975 450 975S648 964 732 914', gold, 2.5), lf = '', bd = '';
  for (const [x, y, a] of [[250, 988, 14], [350, 1012, 6], [450, 1018, 0], [550, 1012, -6], [650, 988, -14]]) { lf += leafP(x, y + 34, 44, 15, -132 + a) + leafP(x, y + 34, 44, 15, -48 + a); bd += leafP(x, y + 32, 52, 10, -90 + a); }
  s += g('Porcelain motif', mot + P(lf, g3) + P(bd, g2));
  // steam
  s += g('Steam', L('M196 560C150 520 214 486 176 440C150 408 176 380 190 366', white, 13) + L('M700 566C756 528 692 492 726 446C748 416 726 396 712 380', white, 13) + L('M754 620C792 594 750 570 776 536', white, 9) + L('M142 628C108 600 148 574 122 540', white, 9));
  // two leaves and a bud, neelakurinji
  const sprig = L('M0 0C-6 -40 -4 -80 6 -118', g4, 5) + P(leafP(0, -44, 104, 34, -148), g3) + P(leafP(2, -62, 108, 34, -28), g2) + L('M0 -44L-74 -90M2 -62L82 -104', gl, 2.5) + P(leafP(5, -100, 62, 17, -84), gl) + P(leafP(-2, -14, 60, 20, -10), g4);
  s += g('Two leaves and a bud', at(106, 1150, sprig, 1.1, -12));
  const kur = (x, y, k) => { const bell = a => P('M0 0C-8 -8 -15 -18 -17 -32L-8 -28L0 -36L8 -28L17 -32C15 -18 8 -8 0 0Z', purL) + P('M0 0C-5 -8 -7 -18 -6 -28L0 -32L6 -28C7 -18 5 -8 0 0Z', pur); let o = L('M0 60V-40', g4, 5) + P(leafP(0, 40, 52, 16, -160) + leafP(0, 30, 52, 16, -20) + leafP(0, 56, 44, 14, 170), g3); for (const [bx, by, a] of [[0, 6, -80], [0, 6, 80], [0, -10, -48], [0, -10, 48], [0, -26, 0], [0, 12, -110], [0, 12, 110]]) o += at(bx, by, bell(), 1, a); return at(x, y, o, k); };
  s += g('Neelakurinji', kur(812, 1120, 1.1) + kur(872, 1150, .85) + kur(36, 1140, .8));
  s += title(450, 300, 'Munnar', { font: 'Caprasimo', size: 182, fill: g4, sh: sunC, dx: 6, dy: 7 });
  return s + txt(450, 412, 'നമസ്കാരം', { font: 'Baloo Chettan 2', weight: 700, size: 58, fill: pink, rot: -4 });
} });
