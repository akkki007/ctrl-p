// Malaysia: the Petronas Towers and KL Tower above the rainforest, with hibiscus and a hornbill.
COVERS.push({ id: '06', slug: 'malaysia', name: 'Malaysia', bg: '#2AAFBE', svg() {
  const sky = '#2AAFBE', sky2 = '#5CC6CF', sky3 = '#9ADBD8', sunC = '#FFF1B8', navy = '#14305E', silver = '#E3E6F2', silverD = '#AAB0CE', silverDD = '#7C83A8', glass = '#9DC9E8', red = '#E0263A', redD = '#A8172B', yel = '#FFCB2E', green = '#1F8A4C', greenD = '#12603A', greenL = '#4CB46A', cream = '#FFF6E0', city = '#5E8FB4', cityD = '#4A7A9E', ink = '#16202E', batik = '#F2A33A';
  const R = rng(33);
  let s = B(0, 0, 900, 1200, sky) + g('Sky', P('M0 560C200 540 360 580 520 560S800 540 900 560V1200H0Z', sky2) + P('M0 720C200 700 420 740 600 716S820 706 900 720V1200H0Z', sky3) + C(700, 640, 110, sunC));
  // batik border at the top
  let bk = B(0, 0, 900, 70, navy), bd = '', bf = '';
  for (let i = 0; i < 12; i++) { const x = 37.5 + i * 75; bf += petals(x, 35, 22, 8, 7, 22.5); bd += circ(x, 35, 6) + `M${x + 37.5} 20l10 15l-10 15l-10 -15Z`; }
  s += g('Batik border', bk + P(bf, batik) + P(bd, cream) + B(0, 70, 900, 6, yel));
  // distant skyline
  let sk = ''; for (let x = -10; x < 900; x += 36 + R() * 30) { const h = 80 + R() * 170, w = 30 + R() * 34; sk += rectP(x, 900 - h, w, h + 10); }
  s += g('Skyline', P(sk, city) + P((() => { let d = ''; for (let x = 0; x < 900; x += 60 + R() * 40) { const h = 60 + R() * 110; d += rectP(x, 930 - h, 40, h); } return d; })(), cityD));
  // KL Tower
  s += g('KL Tower', B(138, 560, 24, 400, silverD) + P('M120 960L138 760V960ZM180 960L162 760V960Z', silverDD) + E(150, 560, 44, 16, silver) + P('M112 560Q150 504 188 560Z', silver) + B(110, 556, 80, 8, glass) + E(150, 520, 22, 10, silverD) + L('M150 510V420', silverDD, 4) + C(150, 418, 4, red));
  // Petronas Twin Towers
  const tower = (x, shade) => {
    const tiers = [[1000, 560, 124], [560, 520, 108], [520, 486, 92], [486, 456, 76], [456, 432, 60], [432, 414, 44], [414, 400, 30]];
    let o = '', rib = '';
    tiers.forEach(([b, t, w], i) => { o += P(`M${x - w / 2} ${b}V${t + 6}L${x - w / 2 + 6} ${t}H${x + w / 2 - 6}L${x + w / 2} ${t + 6}V${b}Z`, i % 2 ? silver : '#EEF0F8') + B(x + w * .12, t, w * .38, b - t, shade, 0, 'opacity="0.55"') + B(x - w / 2 - 3, t - 2, w + 6, 4, silverDD); for (let k = -3; k <= 3; k++) rib += `M${r1(x + k * w / 8)} ${t + 4}V${b}`; });
    let fl = ''; for (let y = 576; y < 1000; y += 14) fl += `M${x - 62} ${y}H${x + 62}`;
    return o + L(rib, silverDD, 1.4, 'opacity="0.7"') + L(fl, glass, 2, 'opacity="0.55"') + P(`M${x - 4} 400L${x} 300L${x + 4} 400Z`, silverD) + C(x, 386, 7, silverD) + C(x, 362, 4, silverD);
  };
  s += g('Petronas Towers', tower(352, silverD) + tower(548, silverD) + B(414, 700, 72, 16, silver) + B(414, 714, 72, 4, silverDD) + L('M414 716L432 790M486 716L468 790', silverDD, 5) + B(406, 696, 88, 6, glass));
  // rainforest canopy
  let rf = ''; for (let i = 0; i < 16; i++) { const x = -20 + i * 62 + R() * 20, y = 960 + R() * 30, r = 46 + R() * 26; rf += circ(x, y, r) + circ(x + r * .7, y + 10, r * .7); }
  s += g('Rainforest', P(rf, greenD) + P('M0 990H900V1200H0Z', greenD));
  // monstera + palm leaves in front
  const monstera = (x, y, k, rot) => at(x, y, P('M0 0C-70 -40 -110 -120 -80 -200C-50 -270 40 -280 90 -230C140 -180 130 -80 70 -30C50 -14 24 -4 0 0Z', '#3DBA6A') + P('M0 0C-70 -40 -110 -120 -80 -200C-66 -232 -40 -252 -10 -258C-40 -200 -30 -100 0 0Z', '#2FA35A') + P('M-60 -150C-40 -150 -36 -120 -50 -110ZM-20 -220C0 -210 -4 -180 -20 -176ZM60 -210C70 -190 56 -170 46 -176ZM90 -130C84 -110 64 -110 66 -124ZM30 -70C38 -60 26 -46 18 -56Z', greenD) + L('M0 0C20 -80 20 -170 0 -240', greenL, 4) + L('M8 -60L-60 -110M14 -110L-70 -170M14 -160L-40 -230M10 -60L80 -90M14 -120L104 -150M10 -180L70 -224', greenD, 6), k, rot);
  s += g('Monstera', monstera(60, 1190, 1.25, 24) + monstera(850, 1200, 1.3, -30) + monstera(250, 1250, .95, 40) + monstera(640, 1260, .9, -40));
  // hibiscus (bunga raya)
  const hib = (x, y, r, rot) => at(x, y, P((() => { let d = ''; for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180, b1 = a - .45, b2 = a + .45; d += `M0 0C${r1(Math.cos(b1) * r * 1.2)} ${r1(Math.sin(b1) * r * 1.2)} ${r1(Math.cos(a) * r * 1.3 - Math.sin(a) * r * .2)} ${r1(Math.sin(a) * r * 1.3 + Math.cos(a) * r * .2)} ${r1(Math.cos(a) * r)} ${r1(Math.sin(a) * r)}C${r1(Math.cos(a) * r * 1.3 + Math.sin(a) * r * .2)} ${r1(Math.sin(a) * r * 1.3 - Math.cos(a) * r * .2)} ${r1(Math.cos(b2) * r * 1.2)} ${r1(Math.sin(b2) * r * 1.2)} 0 0Z`; } return d; })(), red) + C(0, 0, r * .28, redD) + L(`M0 0L${r1(r * .9)} ${r1(-r * .9)}`, yel, 4) + P(dots(r * .9, -r * .9, 6, 5, 3), yel), 1, rot);
  s += g('Hibiscus', hib(190, 1080, 58, -20) + hib(700, 1110, 64, 10) + hib(800, 1010, 40, 30) + hib(90, 1000, 38, 0));
  // rhinoceros hornbill
  let hb = P('M-48 -8L-150 -26L-146 14L-48 12Z', cream) + P('M-112 -20L-90 -16L-90 12L-112 13Z', ink) + E(0, 0, 62, 22, ink) + P('M-20 18C-10 30 20 32 40 20', 'none') + C(64, -8, 21, ink);
  hb += P('M-30 -12C-14 -80 34 -116 92 -128C64 -86 46 -46 34 -12Z', ink) + L('M-26 -16C-8 -74 36 -106 84 -120', cream, 5) + P('M-20 10C0 50 40 70 80 76C56 52 40 30 30 10Z', ink) + L('M-14 16C6 48 40 64 72 70', cream, 4);
  hb += P('M80 -12C112 -14 140 -2 162 22C132 16 104 8 82 6Z', yel) + P('M74 -24C94 -44 132 -40 144 -16C122 -24 98 -24 84 -14Z', red) + C(70, -12, 3.5, cream) + P('M112 -4C126 0 140 8 150 18', 'none');
  s += g('Hornbill', at(690, 474, hb, .66, -6));
  s += title(450, 296, 'Malaysia', { font: 'Lilita One', size: 196, fill: yel, layers: [[10, 10, navy], [5, 5, redD]] });
  return s + hand(310, 392, 'selamat datang!', navy, 66, -6);
} });
