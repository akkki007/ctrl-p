// Mumbai: Marine Drive Art Deco, the Gateway of India and the Queen's Necklace.
COVERS.push({ id: '05', slug: 'mumbai', name: 'Mumbai', bg: '#F26B4E', svg() {
  const coral = '#F26B4E', coralL = '#FF8B68', peach = '#FFC79A', cream = '#FFF2DA', navy = '#12284C', navyL = '#1E4370', teal = '#12807F', tealL = '#5FC0B4', gold = '#F5B841', stone = '#F0C27B', stoneD = '#CC8F4C', stoneDD = '#95602F', pink = '#F8A9A0';
  let s = B(0, 0, 900, 1200, coral), rays = '';
  for (let i = 0; i < 18; i += 2) { const [a, b] = pol(450, 930, 1100, 180 + i * 10), [c, d] = pol(450, 930, 1100, 190 + i * 10); rays += `M450 930L${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}Z`; }
  s += g('Sunburst', P(rays, coralL) + C(450, 820, 300, peach) + C(450, 820, 240, cream) + `<circle cx="450" cy="820" r="322" fill="none" stroke="${peach}" stroke-width="4"/>`);
  // Marine Drive apartment blocks
  const tower = (x, t, w, c, d, tr, n) => {
    let o = P(`M${x} 940V${t + 26}Q${x} ${t} ${x + 26} ${t}H${x + w}V940Z`, c) + B(x + w * .66, t - 52, w * .34, 992 - t, c) + B(x + w * .78, t - 86, w * .1, 60, tr);
    for (const k of [.71, .81, .91]) o += B(x + w * k, t - 34, w * .05, 940 - t, tr);
    for (let i = 0; i < n; i++) { const y = t + 28 + i * 52; o += B(x + 12, y, w * .5, 22, d, 2) + B(x + 12 + w * .16, y, 3, 22, c) + B(x + 12 + w * .33, y, 3, 22, c) + P(`M${x - 10} ${y + 22}h${r1(w * .7)}v14h${r1(-w * .7 + 10)}q-10 -2 -10 -14Z`, tr) + B(x - 2, y + 29, w * .62, 2.5, d); }
    return o;
  };
  s += g('Marine Drive deco', tower(88, 700, 108, pink, navy, teal, 4) + tower(-20, 600, 124, cream, navy, tealL, 6) + mirror(tower(88, 720, 108, gold, navy, navy, 4) + tower(-20, 620, 124, tealL, navy, cream, 6)));
  // sea
  let sea = B(0, 936, 900, 264, navy);
  for (let r = 0; r < 4; r++) { let a = '', b = ''; for (let x = -40 + (r % 2) * 40; x < 940; x += 80) { const y = 988 + r * 26; a += `M${x} ${y}a40 40 0 0 1 80 0Z`; b += `M${x + 12} ${y}a28 28 0 0 1 56 0M${x + 25} ${y}a15 15 0 0 1 30 0`; } sea += P(a, r % 2 ? navyL : teal) + L(b, r % 2 ? tealL : cream, 3, 'opacity="0.75"'); }
  s += g('Arabian Sea', sea);
  // Gateway of India
  let gw = P('M236 962V950L250 936H650L664 950V962Z', stoneDD) + B(252, 740, 396, 200, stone) + B(244, 730, 412, 12, cream) + B(252, 742, 396, 5, stoneDD);
  gw += B(330, 690, 240, 250, stone) + B(322, 680, 256, 12, cream) + B(330, 692, 240, 5, stoneDD);
  let cren = ''; for (let x = 354; x < 540; x += 18) cren += `M${x} 680v-10l6 -7l6 7v10Z`; for (const x0 of [272, 584]) for (let k = 0; k < 3; k++) cren += `M${x0 + k * 16} 730v-9l6 -7l6 7v9Z`;
  gw += P(cren, stone) + B(384, 704, 132, 24, stoneD);
  let dm = ''; for (let x = 390; x < 506; x += 12) dm += `M${x} 716l6 -8l6 8l-6 8Z`; gw += P(dm, cream);
  gw += P(parch(384, 940, 132, 196), cream) + P(parch(394, 940, 112, 180), stoneDD) + clip('mb-arch', parch(404, 940, 92, 160), B(400, 770, 100, 180, peach) + C(450, 884, 26, coral) + B(400, 898, 100, 50, teal) + L('M412 912h24M446 922h34', cream, 2.5));
  for (const x of [268, 572]) { let d = ''; for (let k = 0; k < 5; k++) d += parch(x + 2 + k * 11.5, 790, 8, 26); gw += P(parch(x, 940, 60, 124), cream) + P(parch(x + 7, 940, 46, 110), stoneDD) + B(x - 2, 760, 64, 32, stoneD) + P(d, stoneDD); }
  for (const x of [354, 526]) for (const y of [800, 866, 930]) gw += P(parch(x, y, 20, 46), stoneDD);
  const tur = (x, t, w) => {
    let o = B(x - w / 2, t, w, 940 - t, stone) + B(x + w * .14, t, w * .36, 940 - t, stoneD) + B(x - w * .66, t - 8, w * 1.32, 10, cream, 1);
    for (const k of [-.4, -.08, .24]) o += B(x + k * w, t - 38, w * .16, 30, stoneDD);
    return o + B(x - w * .58, t - 44, w * 1.16, 8, cream, 1) + P(onion(x, t - 43, w * .92, w * .92), stone) + P(onionShade(x, t - 43, w * .92, w * .92), stoneD) + finial(x, t - 40 - w * .9, 30, navy) + B(x - w * .6, 742, w * 1.2, 6, cream) + B(x - w * .6, 846, w * 1.2, 6, cream);
  };
  s += g('Gateway of India', gw + tur(332, 664, 34) + tur(568, 664, 34) + tur(252, 716, 24) + tur(648, 716, 24) + B(230, 936, 440, 10, cream));
  const sail = (x, y, k, c) => at(x, y, P('M-4 -8V-96C28 -74 46 -40 50 -8Z', cream) + P('M-10 -8V-78C-30 -56 -44 -30 -48 -8Z', c) + L('M-7 -4V-104', navy, 4) + P('M-60 -2H62C56 18 44 24 28 24H-30C-48 24 -56 14 -60 -2Z', coral) + B(-57, 6, 114, 4, cream), k);
  s += g('Sailing boats', sail(150, 1014, .95, gold) + sail(752, 1026, 1.15, pink));
  // Queen's Necklace promenade
  const bez = t => { const u = 1 - t; return [u * u * u * -10 + 3 * u * u * t * 200 + 3 * u * t * t * 700 + t * t * t * 910, u * u * u * 1120 + 3 * u * u * t * 1186 + 3 * u * t * t * 1186 + t * t * t * 1120]; };
  let lg = '', lm = ''; for (let i = 0; i <= 16; i++) { const [x, y] = bez(i / 16); lg += circ(x, y, 17); lm += circ(x, y, 9); }
  s += g("Queen's Necklace", P('M-10 1084C200 1150 700 1150 910 1084V1210H-10Z', gold) + P('M-10 1096C200 1162 700 1162 910 1096V1210H-10Z', navy) + L('M-10 1120C200 1186 700 1186 910 1120', tealL, 3) + P(lg, gold, 'opacity="0.4"') + P(lm, cream));
  // deco header
  let fr = P('M0 0H900V120H868V90H838V60H62V90H32V120H0Z', navy) + L('M22 112V80H52V50H848V80H878V112', gold, 3.5) + L('M12 112V70H42V40H858V70H888V112', tealL, 2);
  fr += P('M372 60A78 78 0 0 0 528 60Z', navy) + L('M362 62A88 88 0 0 0 538 62', gold, 3.5);
  for (let k = 0; k < 7; k++) { const a = 18 + k * 24, [x1, y1] = pol(450, 52, 26, a), [x2, y2] = pol(450, 52, 66, a); fr += L(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, k % 2 ? tealL : gold, 5); }
  s += g('Deco header', fr + P('M432 52a18 18 0 0 0 36 0Z', cream));
  s += title(450, 318, 'MUMBAI', { font: 'Limelight', size: 178, ls: 2, fill: cream, layers: [[10, 10, navy], [5, 5, navy]] });
  s += hand(620, 430, 'aamchi Mumbai!', navy, 70, -7);
  return s + bird(230, 480, 1.1, cream) + bird(276, 510, .8, cream) + bird(190, 522, .7, cream);
} });
