// Mysuru: the palace drawn in light bulbs on Dasara night, with the golden-howdah elephant.
COVERS.push({ id: '16', slug: 'mysuru', name: 'Mysuru', bg: '#2C0F3F', svg() {
  const bg = '#2C0F3F', b2 = '#431754', b3 = '#642262', b4 = '#8F2F63', wall = '#A8453F', wallD = '#7F2C3C', wallL = '#CC6846', dome = '#C22E56', domeD = '#8E1D49', glow = '#FFB53D', bulb = '#FFEBA8', gold = '#F6B62F', goldD = '#C07A1B', goldL = '#FFDC7A', win = '#FFD466', cream = '#FFF4D8', white = '#FFFDF2', org = '#FF8426', el = '#5D5A7B', elD = '#454264', elL = '#7C7898', red = '#D92F3E', redD = '#A01D38', grn = '#1E9A6A', pink = '#F0558F', ink = '#1D1230', leaf = '#2E8B57';
  let s = B(0, 0, 900, 1200, bg) + g('Night glow', C(450, 760, 470, b2) + C(450, 760, 370, b3) + C(450, 760, 260, b4));
  // points at even spacing along a polyline
  let bl = ''; const bulbs = (pts, gap = 12, r = 2.7) => { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / gap)); for (let k = 0; k <= n; k++) bl += circ(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, r); } };
  const bz = (p, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(j => u * u * u * p[0][j] + 3 * u * u * t * p[1][j] + 3 * u * t * t * p[2][j] + t * t * t * p[3][j]); });
  const domeB = (cx, b, w, h, c = dome, d = domeD) => { const X = k => cx + k * w, Y = k => b - k * h; bulbs(bz([[X(-.4), b], [X(-.56), Y(.2)], [X(-.53), Y(.5)], [X(-.22), Y(.74)]], Math.round(h / 12)), 99); bulbs(bz([[X(.4), b], [X(.56), Y(.2)], [X(.53), Y(.5)], [X(.22), Y(.74)]], Math.round(h / 12)), 99); bulbs(bz([[X(-.22), Y(.74)], [X(-.1), Y(.83)], [X(-.03), Y(.9)], [cx, Y(1)]], Math.round(h / 32) + 1), 99); bulbs(bz([[X(.22), Y(.74)], [X(.1), Y(.83)], [X(.03), Y(.9)], [cx, Y(1)]], Math.round(h / 32) + 1), 99); return P(onion(cx, b, w, h), c) + P(onionShade(cx, b, w, h), d) + finial(cx, b - h + 2, h * .42, goldL); };
  const arc = (x, b, w, h, lit = win) => P(parch(x, b, w, h), goldD) + P(parch(x + w * .1, b, w * .8, h * .9), lit);
  // ---- palace ----
  let p = '';
  p += B(40, 700, 820, 300, wall) + B(30, 690, 840, 12, goldL) + B(40, 792, 820, 8, gold);
  for (let i = 0; i < 12; i++) { const x = 56 + i * 67; if (x > 350 && x < 520) continue; p += arc(x, 788, 48, 74) + arc(x, 924, 48, 112) + P(circ(x + 24, 742, 5), wallL); }
  bulbs([[32, 696], [868, 696]], 13); bulbs([[40, 796], [868, 796]], 13); bulbs([[40, 696], [40, 930]], 13); bulbs([[860, 696], [860, 930]], 13);
  // end + mid towers
  for (const sgn of [-1, 1]) {
    for (const [dx, w, t, dh] of [[378, 76, 640, 76], [226, 66, 654, 64]]) {
      const x = 450 + sgn * dx; p += B(x - w / 2, t, w, 360, wallL) + B(x + w * .22, t, w * .28, 360, wall) + B(x - w / 2 - 6, t - 8, w + 12, 10, goldL) + B(x - w / 2 - 3, 792, w + 6, 8, gold);
      p += arc(x - 18, t + 62, 36, 52) + arc(x - 18, 786, 36, 66) + arc(x - 18, 924, 36, 104); bulbs([[x - w / 2, 930], [x - w / 2, t], [x + w / 2, t], [x + w / 2, 930]], 12);
      p += B(x - w * .36, t - 30, w * .72, 24, wallD) + B(x - w * .42, t - 35, w * .84, 7, goldL); for (let k = 0; k < 4; k++) p += P(parch(x - w * .3 + k * w * .16, t - 8, w * .11, 18), win);
      p += domeB(x, t - 34, w * .84, dh);
    }
    const x = 450 + sgn * 302; p += domeB(x, 692, 40, 40, gold, goldD);
  }
  // central block with grand arch
  p += B(330, 636, 240, 364, wallL) + B(520, 636, 50, 364, wall) + B(320, 626, 260, 12, goldL); bulbs([[330, 930], [330, 632], [570, 632], [570, 930]], 12);
  p += P('M356 930V742Q450 630 544 742V930Z', goldD) + P('M366 930V748Q450 646 534 748V930Z', '#6B1A45') + P('M384 930V764Q450 680 516 764V930Z', '#4A1038'); bulbs(bz([[356, 742], [390, 690], [510, 690], [544, 742]], 16), 99); bulbs([[356, 742], [356, 930]], 12); bulbs([[544, 742], [544, 930]], 12);
  for (const x of [338, 538]) p += arc(x, 688, 24, 36);
  // five-storey tower and golden dome
  p += B(372, 560, 156, 70, wall) + B(364, 552, 172, 10, goldL) + B(396, 498, 108, 56, wallL) + B(480, 498, 24, 56, wall) + B(388, 490, 124, 10, goldL);
  for (let k = 0; k < 4; k++) p += arc(380 + k * 37, 622, 28, 46); for (let k = 0; k < 3; k++) p += arc(404 + k * 33, 548, 26, 40);
  for (const x of [384, 516]) p += domeB(x, 554, 26, 28); for (const x of [346, 554]) p += domeB(x, 628, 34, 36);
  bulbs([[364, 556], [536, 556]], 12); bulbs([[388, 494], [512, 494]], 12); bulbs([[372, 626], [372, 560]], 12); bulbs([[528, 626], [528, 560]], 12);
  p += domeB(450, 490, 92, 84, gold, goldD);
  s += g('Mysore Palace', p);
  s += g('Bulbs', P(bl.replace(/a2\.7 2\.7/g, 'a5.5 5.5').replace(/M(-?[\d.]+) /g, (m, x) => `M${r1(+x - 2.8)} `).replace(/5\.4 0/g, '11 0'), glow, 'opacity="0.28"') + P(bl, bulb));
  // ceremonial ground
  let gr = P('M0 930H900V1200H0Z', '#6E2258') + B(0, 930, 900, 8, gold) + P('M300 938H600L820 1200H80Z', redD) + P('M320 938H580L780 1200H120Z', red), cp = '';
  for (let i = 0; i < 6; i++) { const y = 958 + i * 44, w = 130 + (y - 938) * .76; cp += `M${r1(450 - w)} ${y}H${r1(450 + w)}`; } s += g('Carpet', gr + L(cp, gold, 3, 'opacity="0.55"'));
  for (const x of [56, 150, 750, 844]) s += L(`M${x} 1110V960`, goldD, 6) + P(`M${x - 18} 962h36l-10 18h-16Z`, gold) + P(`M${x} 914C${x + 18} 936 ${x + 14} 954 ${x} 962C${x - 14} 954 ${x - 18} 936 ${x} 914Z`, org) + P(`M${x} 930C${x + 9} 944 ${x + 7} 954 ${x} 960C${x - 7} 954 ${x - 9} 944 ${x} 930Z`, goldL) + E(x, 1112, 18, 6, ink, 0, 'opacity="0.4"');
  // ---- elephant, head-on ----
  let e = E(0, 190, 170, 18, ink, 0, 'opacity="0.4"');
  const half = P('M0 -120C-70 -124 -128 -96 -136 -20C-142 50 -130 110 -126 186H-72V110H0Z', elD) + P('M0 -116C-74 -122 -134 -90 -142 -10L-146 62C-120 74 -60 78 0 76Z', red) + P('M-145 46C-118 58 -60 62 0 60V76C-60 78 -120 74 -146 62Z', gold) + L('M-140 14C-100 26 -60 30 -40 30', goldL, 4);
  e += both(half, 0);
  let tas = ''; for (let i = 0; i < 7; i++) tas += `M${-140 + i * 12} ${r1(70 + i * .9)}v14M${140 - i * 12} ${r1(70 + i * .9)}v14`; e += L(tas, goldL, 4);
  // howdah
  let hw = P('M-74 -118L-84 -176H84L74 -118Z', gold) + P('M30 -118L36 -176H84L74 -118Z', goldD) + B(-92, -184, 184, 12, goldL, 2) + P('M-60 -128l12 -30l12 30ZM-12 -128l12 -30l12 30ZM36 -128l12 -30l12 30Z', red);
  for (const x of [-78, -32, 24, 70]) hw += B(x, -258, 8, 76, x > 0 ? goldD : goldL); hw += P(parch(-20, -184, 40, 58), goldL) + P('M-11 -184V-204Q-11 -218 0 -218Q11 -218 11 -204V-184Z', red) + C(0, -224, 8, goldD) + P('M-8 -230L0 -246L8 -230Z', gold);
  hw += P('M-102 -256Q0 -282 102 -256L94 -244Q0 -266 -94 -244Z', goldD) + P('M-94 -256C-80 -310 -30 -316 0 -340C30 -316 80 -310 94 -256Q0 -280 -94 -256Z', gold) + P('M10 -276C40 -290 26 -318 0 -340C30 -316 80 -310 94 -256Q50 -268 10 -271Z', goldD) + finial(0, -336, 44, goldL) + L('M-60 -264C-54 -296 -24 -312 -4 -332M0 -274V-330', goldL, 3);
  for (let i = 0; i < 9; i++) hw += C(-80 + i * 20, -243 - (1 - Math.pow((i - 4) / 4, 2)) * 12, 4.5, pink);
  e += g('Golden howdah', hw);
  // ears
  const ear = P('M-52 -70C-96 -104 -164 -84 -166 -30C-168 18 -126 52 -96 42C-72 34 -56 8 -50 -14Z', el) + P('M-64 -60C-98 -84 -148 -70 -150 -28C-152 8 -122 34 -100 28C-80 20 -68 -2 -62 -20Z', pink, 'opacity="0.45"') + P(dots(-112, -24, 22, 8, 3.2) + circ(-112, -24, 5) + dots(-112, -24, 34, 12, 2.2), cream);
  e += both(ear, 0);
  // head + trunk
  e += P('M0 -108C-30 -124 -74 -96 -74 -40C-74 6 -52 34 -40 50C-32 66 -30 110 -26 146C-22 176 20 180 34 162C42 150 32 142 24 150C14 156 8 148 10 136C14 106 32 64 40 50C52 34 74 6 74 -40C74 -96 30 -124 0 -108Z', el) + P('M40 50C52 34 74 6 74 -40C74 -90 40 -118 12 -112C50 -90 54 -20 30 20C14 50 8 100 10 136C14 106 32 64 40 50Z', elD);
  e += L('M-24 70Q0 78 24 70M-22 86Q0 94 20 86M-20 102Q0 110 16 102M-19 118Q-4 125 12 118M-19 134Q-6 140 10 134', elD, 3);
  // nettipattam
  e += P('M-50 -86C-34 -112 34 -112 50 -86C48 -40 26 -10 0 34C-26 -10 -48 -40 -50 -86Z', gold) + P('M-38 -82C-26 -100 26 -100 38 -82C36 -44 20 -20 0 14C-20 -20 -36 -44 -38 -82Z', red) + P(petals(0, -62, 24, 8, 8), goldL) + C(0, -62, 7, grn) + P(dots(0, -62, 31, 14, 3), goldL) + C(0, -20, 9, goldL) + C(0, -20, 5, grn) + C(0, 0, 4, goldL);
  for (const sx of [-1, 1]) e += P(`M${sx * 64} -22q${-sx * 10} -8 ${-sx * 20} 2q${sx * 10} 8 ${sx * 20} -2Z`, white) + C(sx * 54, -21, 4.2, ink) + P(`M${sx * 46} 42C${sx * 58} 70 ${sx * 74} 92 ${sx * 98} 96C${sx * 82} 76 ${sx * 70} 54 ${sx * 64} 28Z`, white) + P(`M${sx * 46} 42l${sx * 18} -14l${sx * 5} 14l${-sx * 16} 12Z`, gold) + P(dots(sx * 58, -54, 8, 6, 2) + circ(sx * 58, -54, 3), cream);
  // bells, legs
  e += B(-126, 162, 54, 14, gold) + B(72, 162, 54, 14, gold) + P('M-120 188a8 8 0 0 1 14 0ZM-104 188a8 8 0 0 1 14 0ZM-88 188a8 8 0 0 1 14 0ZM76 188a8 8 0 0 1 14 0ZM92 188a8 8 0 0 1 14 0ZM108 188a8 8 0 0 1 14 0Z', elL);
  s += g('Dasara elephant', at(450, 976, e, 1));
  // jasmine garlands
  let gl = '', jw = '', jo = ''; const swag = (x0, x1, y, sag) => { const n = Math.round((x1 - x0) / 13); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, yy = y + 4 * sag * t * (1 - t); jw += petals(x, yy, 9, 5, 4, i * 25); if (i % 4 === 2) jo += circ(x, yy, 4.5); } };
  swag(-20, 225, 14, 66); swag(225, 450, 14, 66); swag(450, 675, 14, 66); swag(675, 920, 14, 66);
  gl += P(jw, white) + P(jo, org);
  for (const x of [225, 450, 675]) { let d = ''; for (let i = 0; i < 6; i++) d += petals(x, 30 + i * 13, 9, 5, 4, i * 30); gl += P(d, white) + marigold(x, 16, 24, org, gold, red) + marigold(x, 116, 17, red, org, gold); }
  s += g('Mysuru mallige garlands', gl + marigold(2, 14, 24, org, gold, red) + marigold(898, 14, 24, org, gold, red));
  s += title(450, 306, 'Mysuru', { font: 'Yeseva One', size: 186, fill: goldL, sh: dome, dx: 6, dy: 7 });
  return s + txt(690, 428, 'ಸ್ವಾಗತ', { font: 'Baloo Tamma 2', weight: 700, size: 62, fill: cream, rot: -5 });
} });
