// Agra: the Taj at dawn, framed by a cusped sandstone arch with pietra dura inlay.
COVERS.push({ id: '01', slug: 'agra', name: 'Agra', bg: '#B4452C', svg() {
  const red = '#B4452C', redD = '#8E3020', cream = '#FBF1E2', marble = '#FFFDF8', sh = '#E3D9E6', sh2 = '#C9BBD3', teal = '#1F6F6B', tealL = '#4B9A88', gold = '#E9AE45', rose = '#E8846F',
    sky = '#FADCCB', sky2 = '#F8CDB8', sky3 = '#F5BBA4', sun = '#FDF0D2', water = '#7FB5B5';
  let s = B(0, 0, 900, 1200, red);
  // sandstone courses
  let m = ''; for (let y = 60; y < 1200; y += 60) { m += `M0 ${y}H900`; for (let x = (y / 60 % 2) * 75; x < 900; x += 150) m += `M${x} ${y}v60`; }
  s += L(m, redD, 1.5, 'opacity="0.28"');
  // marble inlay frame
  let a = '', b = ''; const el = (x, y) => { a += `M${x - 7} ${y}l7 -7l7 7l-7 7Z`; b += circ(x, y, 2.4); };
  for (let x = 74; x < 850; x += 28.9) el(r1(x), 48); for (let y = 76; y < 1200; y += 28) { el(48, y); el(852, y); }
  s += g('Inlay frame', `<rect x="34" y="34" width="832" height="1200" fill="none" stroke="${cream}" stroke-width="5"/><rect x="62" y="62" width="776" height="1200" fill="none" stroke="${cream}" stroke-width="2"/>` + P(a, gold) + P(b, redD));
  // pietra dura spandrels
  let sp = L('M196 560C150 540 118 500 128 452C136 420 170 408 196 426C216 442 206 470 184 466M128 452C112 430 100 418 104 396M150 526C128 530 112 548 110 572', cream, 4);
  for (const [x, y, l, d] of [[150, 526, 30, 130], [134, 490, 28, 200], [130, 440, 26, -150], [142, 508, 24, 10], [118, 544, 24, 190], [160, 412, 22, -100]]) sp += P(leafP(x, y, l, 9, d), tealL);
  const fl = (x, y, r, c) => P(petals(x, y, r, 8, r * .34), cream) + P(petals(x, y, r * .72, 8, r * .24), c) + C(x, y, r * .2, gold);
  sp += fl(184, 450, 30, rose) + fl(104, 392, 20, gold) + fl(110, 578, 17, gold);
  s += g('Pietra dura', both(sp));
  s += title(450, 300, 'Agra', { font: 'Elsie Swash Caps', weight: 900, size: 264, fill: cream, sh: redD, dx: 7, dy: 8 });
  // cusped arch
  s += g('Arch', P(cusped(450, 1210, 664, 800, 420, 5), cream) + P(cusped(450, 1210, 630, 806, 440, 5), redD) + P(cusped(450, 1210, 596, 812, 462, 5), gold));
  let v = B(140, 440, 620, 780, sky) + B(140, 700, 620, 520, sky2) + B(140, 850, 620, 360, sky3) + C(450, 706, 206, sun, 'opacity="0.35"') + C(450, 706, 170, sun, 'opacity="0.95"');
  v += P('M140 962C200 936 250 950 300 944C360 936 420 948 470 942C540 934 620 950 680 940C720 934 750 944 770 950V1010H140Z', '#D99C8C');
  const min = (x, b, h, w, c, cs) => {
    let o = P(`M${x - w / 2} ${b}L${x - w * .36} ${b - h}H${x + w * .36}L${x + w / 2} ${b}Z`, c) + P(`M${x + w * .08} ${b}L${x + w * .08} ${b - h}H${x + w * .36}L${x + w / 2} ${b}Z`, cs);
    for (const k of [.36, .68, 1]) o += B(x - w * .66, b - h * k - 3, w * 1.32, 6, c, 1) + B(x - w * .5, b - h * k + 3, w, 3, cs);
    for (const k of [-.3, 0, .24]) o += B(x + k * w - 1, b - h - 20, 3, 18, cs);
    return o + B(x - w * .5, b - h - 23, w, 4, c) + P(onion(x, b - h - 22, w * .84, w * .95), c) + P(onionShade(x, b - h - 22, w * .84, w * .95), cs) + finial(x, b - h - 22 - w * .88, 16, gold);
  };
  let t = min(268, 958, 214, 18, sh, sh2) + min(632, 958, 214, 18, sh, sh2);
  const chh = (x, b, w) => { let o = ''; for (const k of [-.42, -.16, .12, .38]) o += B(x + k * w, b - w * .42, w * .05, w * .42, sh2); return o + B(x - w * .56, b - w * .48, w * 1.12, w * .08, marble) + P(onion(x, b - w * .46, w * .94, w * .74), marble) + P(onionShade(x, b - w * .46, w * .94, w * .74), sh) + finial(x, b - w * 1.14, 18, gold); };
  t += chh(366, 822, 48) + chh(534, 822, 48);
  t += B(396, 776, 108, 48, marble) + B(464, 776, 40, 48, sh) + B(392, 772, 116, 7, marble, 2) + B(396, 784, 108, 3, sh2);
  t += P(onion(450, 774, 152, 168), marble) + P(onionShade(450, 774, 152, 168), sh);
  t += L('M386 754Q450 770 514 754', sh2, 2.5) + finial(450, 612, 58, gold);
  // body: chamfered corners + central pishtaq
  t += P('M316 960V830L334 818H566L584 830V960Z', marble) + P('M548 818H566L584 830V960H548Z', sh) + P('M316 830L334 818V960H316Z', sh);
  t += B(398, 804, 104, 156, marble) + B(394, 798, 112, 8, marble, 1) + B(398, 808, 104, 2.5, sh2);
  t += `<rect x="408" y="820" width="84" height="140" fill="none" stroke="${sh2}" stroke-width="3"/>` + P(parch(418, 960, 64, 124), sh2) + P(parch(428, 960, 44, 98), '#8D7FA3') + P(parch(438, 960, 24, 40), '#5E5279');
  for (const x of [345, 521]) t += P(parch(x, 884, 34, 48), sh2) + P(parch(x + 6, 884, 22, 36), '#8D7FA3') + P(parch(x, 952, 34, 50), sh2) + P(parch(x + 6, 952, 22, 38), '#8D7FA3') + B(x - 5, 892, 44, 2, sh2);
  for (const x of [320, 570]) t += P(parch(x, 884, 10, 40), sh2) + P(parch(x, 952, 10, 42), sh2);
  for (const x of [334, 398, 502, 566]) t += B(x - 1.5, 790, 3, 26, marble) + C(x, 789, 3.5, gold);
  t += B(196, 958, 508, 24, marble) + B(196, 968, 508, 3, sh2) + B(196, 978, 508, 6, sh);
  t += min(222, 962, 262, 24, marble, sh) + min(678, 962, 262, 24, marble, sh);
  v += g('Taj Mahal', t);
  // gardens and reflecting pool
  let gd = B(140, 984, 620, 230, tealL) + P('M140 984H380L150 1210H140Z', teal, 'opacity="0.35"') + P('M760 984H520L750 1210H760Z', teal, 'opacity="0.35"');
  gd += P('M404 984H496L668 1210H232Z', '#EDC59F') + P('M424 984H476L606 1210H294Z', cream) + P('M428 988H472L594 1210H306Z', water);
  gd += clip('ag-pool', 'M428 988H472L594 1210H306Z', B(395, 986, 110, 42, sh) + `<g transform="translate(0 2056) scale(1 -1)">` + P(onion(450, 1028, 100, 130), marble, 'opacity="0.85"') + `</g>` + L('M395 1092h70M440 1124h90M372 1150h60M460 1172h70M350 1190h50', '#fff', 3, 'opacity="0.7"'));
  const cyp = (x, b, h) => P(`M${x} ${b - h}C${x + h * .2} ${b - h * .5} ${x + h * .17} ${b - h * .1} ${x + h * .06} ${b - 4}H${x - h * .06}C${x - h * .17} ${b - h * .1} ${x - h * .2} ${b - h * .5} ${x} ${b - h}Z`, teal) + P(`M${x} ${b - h}C${x + h * .2} ${b - h * .5} ${x + h * .17} ${b - h * .1} ${x + h * .06} ${b - 4}C${x + h * .08} ${b - h * .3} ${x + h * .08} ${b - h * .6} ${x} ${b - h}Z`, '#124E4B') + B(x - 2.5, b - 6, 5, 10, '#6B3A22');
  for (const [x, y, h] of [[392, 1012, 46], [358, 1046, 66], [308, 1094, 94], [236, 1166, 136]]) gd += both(cyp(x, y, h));
  v += g('Charbagh garden', gd);
  // parakeets
  const par = P('M0 0C14 -12 34 -12 46 -4C54 -8 62 -4 62 2L54 4C46 12 30 16 16 12C0 20 -26 24 -54 22C-34 16 -14 10 0 0Z', '#3E9B4F') + P('M24 2C10 -12 4 -34 8 -52C24 -42 38 -22 40 0Z', '#2B7A3E') + P('M58 -3l10 5l-11 4Z', '#D8433A') + L('M44 -7Q40 2 45 9', '#D8433A', 2.5) + C(54, -1, 1.8, '#1C2A2A');
  v += g('Parakeets', at(238, 690, par, .8, -10) + at(306, 640, par, .6, -16));
  s += g('View', clip('ag-in', cusped(450, 1210, 580, 814, 474, 5), v));
  return s + hand(612, 394, 'wah, Taj!', gold, 72, -8);
} });
