// Varanasi: the brass Ganga aarti lamp glowing over the ghats, diyas on the river.
COVERS.push({ id: '04', slug: 'varanasi', name: 'Varanasi', bg: '#1D1B4C', svg() {
  const n0 = '#1D1B4C', n1 = '#2B2464', n2 = '#48307C', n3 = '#74397F', n4 = '#B14C6E', n5 = '#E9744F', n6 = '#F9A94A', flame = '#FFD257', hot = '#FFF6D6', brass = '#E0A13A', brassD = '#A96B22', brassL = '#F7CF77', cream = '#FFF1D6', orange = '#FF8A3C';
  const R = rng(23);
  let s = B(0, 0, 900, 1200, n0);
  s += g('Glow', clip('vn-sky', 'M0 0H900V1000H0Z', C(450, 740, 560, n1) + C(450, 740, 440, n2) + C(450, 740, 330, n3) + C(450, 740, 235, n4) + C(450, 740, 150, n5)));
  let st = ''; for (let i = 0; i < 46; i++) st += circ(R() * 900, R() * 470, .8 + R() * 1.8); s += P(st, cream, 'opacity="0.8"');
  // nagara shikharas
  const shik = (x, b, w, h, c, d, f) => {
    const X = k => r1(x + k * w), Y = k => r1(b - k * h);
    let o = P(`M${X(-.5)} ${b}V${Y(.18)}C${X(-.46)} ${Y(.55)} ${X(-.26)} ${Y(.8)} ${X(-.13)} ${Y(.9)}H${X(.13)}C${X(.26)} ${Y(.8)} ${X(.46)} ${Y(.55)} ${X(.5)} ${Y(.18)}V${b}Z`, c) + P(`M${X(.1)} ${b}V${Y(.9)}H${X(.13)}C${X(.26)} ${Y(.8)} ${X(.46)} ${Y(.55)} ${X(.5)} ${Y(.18)}V${b}Z`, d);
    let ln = ''; for (const k of [.28, .4, .52, .63, .73, .82]) { const hw = .5 - Math.pow((k - .18) / .72, 1.9) * .36; ln += `M${X(-hw)} ${Y(k)}H${X(hw)}`; }
    o += L(ln + `M${X(-.18)} ${Y(.2)}C${X(-.16)} ${Y(.55)} ${X(-.1)} ${Y(.8)} ${X(-.05)} ${Y(.9)}M${X(.18)} ${Y(.2)}C${X(.16)} ${Y(.55)} ${X(.1)} ${Y(.8)} ${X(.05)} ${Y(.9)}`, f, 2, 'opacity="0.35"');
    return o + E(x, b - h * .92, w * .19, h * .028, f) + P(`M${X(-.05)} ${Y(.94)}L${x} ${Y(1.28)}L${X(.05)} ${Y(.94)}Z`, f) + P(`M${x} ${Y(1.12)}V${Y(1.28)}l${r1(w * .42)} ${r1(h * .07)}Z`, orange);
  };
  const bl = (x, t, w, b, c, win) => { let d = ''; for (let yy = t + 22; yy < b - 24; yy += 44) for (let xx = x + 12; xx + 16 < x + w; xx += 29) d += parch(xx, yy + 20, 14, 22); return B(x, t, w, b - t, c) + B(x - 3, t - 6, w + 6, 8, c) + P(d, win, 'opacity="0.9"'); };
  const p1 = '#54307A', p2 = '#3A2468', p3 = '#2A1C56';
  let gh = shik(230, 820, 74, 190, p1, p2, n5) + shik(670, 820, 74, 180, p1, p2, n5) + shik(306, 850, 50, 130, p1, p2, n5) + shik(594, 850, 48, 120, p1, p2, n5);
  gh += bl(150, 740, 96, 900, p1, n6) + bl(674, 730, 90, 900, p1, n6) + bl(262, 806, 70, 900, p1, n6) + bl(566, 806, 92, 900, p1, n6);
  gh += shik(78, 800, 118, 250, p2, p3, n6) + shik(826, 800, 108, 226, p2, p3, n6) + bl(-10, 764, 150, 930, p2, flame) + bl(762, 764, 150, 930, p2, flame) + bl(132, 820, 80, 930, p2, flame) + bl(700, 826, 70, 930, p2, flame);
  for (let i = 0; i < 8; i++) gh += B(0, 884 + i * 15, 900, 16, ['#6B3A80', '#5B337A'][i % 2]) + B(0, 884 + i * 15, 900, 3, n4, 0, 'opacity="0.55"');
  const para = (x, y, k, c) => L(`M${x} ${y}V${r1(y - 66 * k)}`, brassD, r1(4 * k)) + at(x, y, P('M-50 -46Q0 -102 50 -46Q33 -56 17 -46Q0 -56 -17 -46Q-33 -56 -50 -46Z', c) + L('M0 -74Q-14 -64 -17 -47M0 -74Q14 -64 17 -47', cream, 2, 'opacity="0.7"'), k);
  gh += para(88, 962, 1.05, orange) + para(196, 984, .8, n4) + para(812, 968, 1.1, n4) + para(706, 990, .8, orange);
  s += g('Ghats', gh);
  // river with light path
  let rv = B(0, 1000, 900, 200, '#15143C'), rp = '';
  for (let i = 0; i < 26; i++) rp += `M${r1(R() * 860)} ${r1(1014 + R() * 176)}h${r1(22 + R() * 50)}`;
  rv += L(rp, n2, 3);
  for (let i = 0; i < 15; i++) { const w = 120 + i * 14 + R() * 60; rv += B(450 - w / 2 + (R() - .5) * 30, 1010 + i * 13, w, 5, [n5, n6, n4][i % 3], 2.5, `opacity="${(.95 - i * .035).toFixed(2)}"`); }
  s += g('Ganga', rv);
  const boat = P('M-18 -2V-34a12 12 0 0 1 24 0V4Z', n3) + C(-6, -56, 11, n3) + P('M34 4V-28a11 11 0 0 1 22 0V0Z', n4) + C(45, -49, 10, n4) + P('M-96 -16C-60 6 60 6 104 -24C90 18 60 26 0 26C-56 26 -82 14 -96 -16Z', '#8A4A30') + P('M-96 -16C-60 6 60 6 104 -24L101 -16C62 14 -58 14 -92 -9Z', orange) + L('M-18 -20L-74 34', brassL, 4) + P('M-84 34l16 -6l-4 22Z', brassL);
  s += g('Rowing boat', at(178, 1086, boat, 1));
  const diya = (x, y, k) => at(x, y, E(0, 13, 48, 8, n6, 0, 'opacity="0.35"') + P(leafP(0, 12, 46, 12, 190) + leafP(0, 12, 46, 12, -10) + leafP(0, 12, 42, 12, 215) + leafP(0, 12, 42, 12, -35), '#3F7A4C') + P('M-22 -2H22C20 12 10 16 0 16C-10 16 -20 12 -22 -2Z', '#C75A3C') + E(0, -2, 22, 5, '#E98B55') + P('M0 -38C12 -22 10 -8 0 -4C-10 -8 -12 -22 0 -38Z', n6) + P('M0 -26C6 -17 5 -9 0 -7C-5 -9 -6 -17 0 -26Z', hot), k);
  s += g('Floating diyas', diya(846, 1034, .55) + diya(640, 1036, .55) + diya(40, 1036, .5) + diya(708, 1070, .8) + diya(810, 1112, 1.1) + diya(84, 1168, 1.15) + diya(690, 1170, 1.2) + diya(246, 1164, .85));
  // aarti lamp
  const fl = (x, y, k) => at(x, y, P('M0 -46C15 -26 13 -6 0 0C-13 -6 -15 -26 0 -46Z', orange) + P('M0 -36C10 -22 9 -6 0 -2C-9 -6 -10 -22 0 -36Z', flame) + P('M0 -22C5 -13 4 -6 0 -3C-4 -6 -5 -13 0 -22Z', hot), k);
  let lp = B(440, 600, 20, 520, brass) + B(452, 600, 8, 520, brassD);
  for (const [y, w, n, k] of [[640, 56, 3, .8], [724, 92, 5, .86], [812, 128, 7, .92], [906, 166, 9, 1]]) {
    for (let i = 0; i < n; i++) { const a = -1 + 2 * i / (n - 1); lp += fl(450 + a * (w - 8), y + 4 - Math.abs(a) * 10, r1(k * 10 * (1 - Math.abs(a) * .12)) / 10); }
    lp += P(`M${442 - w} ${y - 10}Q450 ${y + 12} ${458 + w} ${y - 10}Q${444 + w} ${y + 14} ${r1(450 + w * .3)} ${y + 22}Q450 ${y + 30} ${r1(450 - w * .3)} ${y + 22}Q${456 - w} ${y + 14} ${442 - w} ${y - 10}Z`, brass) + P(`M${r1(450 + w * .3)} ${y + 1}Q${r1(450 + w * .7)} ${y - 2} ${458 + w} ${y - 10}Q${444 + w} ${y + 14} ${r1(450 + w * .3)} ${y + 22}Q${r1(450 + w * .24)} ${y + 24} ${r1(450 + w * .1)} ${y + 26}Z`, brassD) + L(`M${446 - w} ${y - 8}Q450 ${y + 13} ${454 + w} ${y - 8}`, brassL, 3) + E(450, y + 38, 18, 8, brassL) + E(450, y + 52, 13, 6, brass);
  }
  lp += fl(450, 600, 1.3) + E(450, 602, 22, 6, brassL) + E(450, 612, 14, 8, brass) + E(450, 1000, 24, 12, brassL) + E(450, 1026, 18, 9, brass);
  lp += P('M424 1046H476C478 1076 520 1092 548 1104H352C380 1092 422 1076 424 1046Z', brass) + P('M456 1046H476C478 1076 520 1092 548 1104H470Z', brassD) + P('M336 1104H564L576 1128H324Z', brassL) + B(324, 1128, 252, 10, brassD);
  s += g('Aarti lamp', lp);
  s += title(450, 284, 'Varanasi', { font: 'Yatra One', size: 186, fill: cream, sh: n5, dx: 7, dy: 7 });
  return s + txt(452, 412, 'हर हर गंगे', { font: 'Kalam', weight: 700, size: 72, fill: flame, rot: -4 });
} });
