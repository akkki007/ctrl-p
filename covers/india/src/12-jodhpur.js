// Jodhpur: the Blue City stacked edge to edge beneath Mehrangarh.
COVERS.push({ id: '12', slug: 'jodhpur', name: 'Jodhpur', bg: '#FF9445', svg() {
  const sky = '#FF9445', sky2 = '#FFAB5E', sunC = '#FFE29B', cream = '#FFF5E1', navy = '#12276B', b1 = '#2E6FD6', b2 = '#4F93EA', b3 = '#7DB6F5', b4 = '#1F55B5', b5 = '#A9D2FA', b6 = '#3B82DE', pink = '#F0548A', yel = '#FFC93C', red = '#C8402F', rock = '#8F4A37', rockD = '#6C3229', rockL = '#B26448', fort = '#D4785A', fortD = '#AD573F', fortL = '#EC9B78', green = '#2C8C62', ink = '#2A1C2E';
  const R = rng(57);
  let s = B(0, 0, 900, 1200, sky) + g('Sun', C(680, 520, 190, sky2) + C(680, 520, 128, sunC));
  // cliff
  s += g('Cliff', P('M-20 800L0 690L60 660L110 620L760 612L800 650L860 664L920 720V900H-20Z', rock) + P('M110 620L150 700L120 780L180 830L230 720L210 618ZM330 616L360 700L330 790L400 860L440 720L410 615ZM560 614L600 690L570 780L640 850L680 720L650 613Z', rockD) + P('M210 618L230 720L280 690L300 617ZM410 615L440 720L490 700L510 614ZM650 613L680 720L740 680L760 612ZM0 690L60 660L40 740L-10 760Z', rockL));
  // Mehrangarh
  const wall = (x, t, w, b, c = fort) => { let l = ''; for (let y = t + 20; y < b; y += 22) l += `M${x + 4} ${y}h${r1(w * .3)}M${r1(x + w * .5)} ${y + 10}h${r1(w * .28)}`; return P(`M${x} ${b}L${x + 4} ${t}H${x + w - 4}L${x + w} ${b}Z`, c) + P(`M${x + w * .78} ${b}V${t}H${x + w - 4}L${x + w} ${b}Z`, fortD) + L(l, fortD, 1.8, 'opacity="0.5"'); };
  const pal = (x, t, w, b, nx) => { let d = '', e = ''; const n = Math.floor((b - t) / 38); for (let j = 0; j < n; j++) { for (let i = 0; i < nx; i++) d += parch(x + 6 + i * (w - 8) / nx, t + 30 + j * 38, (w - 8) / nx - 6, 22); e += rectP(x - 2, t + 33 + j * 38, w + 4, 4); } return B(x, t, w, b - t, fortL) + B(x + w * .82, t, w * .18, b - t, fort) + B(x - 5, t - 7, w + 10, 9, cream, 1) + P(d, rockD) + P(e, cream); };
  const chh = (x, b, w) => { let o = ''; for (const k of [-.42, -.1, .3]) o += B(x + k * w, b - w * .46, w * .1, w * .46, fortD); return o + B(x - w * .6, b - w * .54, w * 1.2, w * .1, cream) + P(onion(x, b - w * .52, w * .92, w * .56), fortL) + P(onionShade(x, b - w * .52, w * .92, w * .56), fort) + finial(x, b - w * 1.04, w * .46, yel); };
  let f = pal(206, 500, 84, 600, 4) + pal(288, 468, 104, 600, 5) + pal(390, 438, 96, 600, 4) + pal(484, 476, 104, 600, 5) + pal(586, 508, 78, 600, 4);
  f += chh(248, 492, 40) + chh(310, 460, 30) + chh(370, 460, 30) + chh(438, 430, 50) + chh(506, 468, 30) + chh(566, 468, 30) + chh(624, 500, 38);
  f += wall(96, 590, 90, 720) + wall(180, 566, 76, 730, fortL) + wall(252, 580, 92, 716) + wall(338, 556, 80, 738, fortL) + wall(412, 574, 92, 722) + wall(498, 552, 82, 740, fortL) + wall(574, 572, 96, 720) + wall(664, 560, 70, 726, fortL) + wall(730, 596, 60, 716);
  let cr = ''; for (const [x0, x1, t] of [[102, 180, 590], [186, 250, 566], [258, 338, 580], [344, 412, 556], [418, 498, 574], [504, 574, 552], [580, 664, 572], [670, 728, 560], [736, 784, 596]]) for (let x = x0; x < x1 - 8; x += 15) cr += parch(x, t + 2, 12, 16);
  s += g('Mehrangarh Fort', f + P(cr, fort) + L('M760 596V520', ink, 4) + P('M762 520C780 510 800 532 826 518V552C800 566 780 544 762 554Z', yel));
  // Blue City
  const cols = [b1, b2, b3, b4, b5, b6, b2, b3], shade = { [b1]: b4, [b2]: b1, [b3]: b2, [b4]: '#173F91', [b5]: b3, [b6]: b1 };
  const house = (x, t, w, b, k) => {
    const c = cols[Math.floor(R() * cols.length)], d = shade[c], sw = w * .2; let o = B(x, t, w, b - t, c) + B(x + w - sw, t, sw, b - t, d);
    const tp = R(); // roofline
    if (tp < .4) { let z = ''; for (let i = 0; i < Math.floor(w / (18 * k)); i++) z += parch(x + 3 + i * 18 * k, t + 2, 13 * k, 13 * k); o += P(z, c); } else o += B(x - 3 * k, t - 6 * k, w + 6 * k, 8 * k, R() < .5 ? cream : b5);
    if (tp > .72) o += B(x + w * .12, t - 34 * k, w * .36, 29 * k, d) + P(parch(x + w * .2, t - 6 * k, w * .16, 20 * k), navy);
    const body = w - sw, ww = 20 * k, wh = 28 * k, cx = x + body / 2, dc = [yel, pink, navy, green, red][Math.floor(R() * 5)], v = R();
    const win = (wx, wy, cc = navy) => B(wx - ww / 2 - 3 * k, wy - 3 * k, ww + 6 * k, 5 * k, cream) + P(parch(wx - ww / 2, wy - 2 * k, ww, wh), cc) + B(wx - .8 * k, wy - wh * .7, 1.6 * k, wh * .66, c);
    if (v < .28) o += win(x + body * .28, t + 46 * k) + win(x + body * .74, t + 46 * k) + P(parch(cx - 15 * k, b, 30 * k, 52 * k), cream) + P(parch(cx - 11 * k, b, 22 * k, 46 * k), dc);
    else if (v < .55) o += B(cx - 24 * k, t + 18 * k, 48 * k, 40 * k, cream) + P(parch(cx - 19 * k, t + 56 * k, 16 * k, 32 * k) + parch(cx + 3 * k, t + 56 * k, 16 * k, 32 * k), dc) + P(`M${r1(cx - 28 * k)} ${r1(t + 58 * k)}h${r1(56 * k)}l${r1(-8 * k)} ${r1(10 * k)}h${r1(-40 * k)}Z`, d) + P(semi(cx, t + 19 * k, 58 * k, 14 * k), d);
    else if (v < .78) o += win(x + body * .3, t + 44 * k, dc) + win(x + body * .72, t + 44 * k) + win(x + body * .3, t + 92 * k) + win(x + body * .72, t + 92 * k, dc);
    else o += P(parch(cx - 22 * k, t + 70 * k, 44 * k, 54 * k), cream) + P(parch(cx - 17 * k, t + 70 * k, 34 * k, 47 * k), navy) + L(`M${r1(cx)} ${r1(t + 26 * k)}V${r1(t + 70 * k)}M${r1(cx - 17 * k)} ${r1(t + 50 * k)}H${r1(cx + 17 * k)}`, c, 2 * k);
    return o;
  };
  let h = '';
  for (const [base, hh, k, off] of [[810, 96, .62, -20], [880, 112, .72, -60], [964, 130, .84, -14], [1066, 152, .98, -70], [1220, 196, 1.14, -30]]) {
    let x = off; while (x < 910) { const w = (84 + R() * 46) * k * 1.15, t = base - hh * (.82 + R() * .5); h += house(x, t, w, base + 60, k); x += w - 2; }
  }
  s += g('Blue City', h);
  // rooftop washing line of bandhani
  let cl = L('M-10 1004Q220 1070 452 996', ink, 2.5) + L('M452 996V1080', ink, 5);
  const q = t => [-10 * (1 - t) ** 2 + 440 * t * (1 - t) + 452 * t * t, 1004 * (1 - t) ** 2 + 2140 * t * (1 - t) + 996 * t * t];
  [[.06, .22, pink, 86, yel], [.25, .37, yel, 62, red], [.4, .6, red, 96, cream], [.63, .74, green, 58, yel], [.77, .93, cream, 78, pink]].forEach(([a, b, c, l, dc]) => { const [x0, y0] = q(a), [x1, y1] = q(b); cl += P(`M${r1(x0)} ${r1(y0)}L${r1(x1)} ${r1(y1)}L${r1(x1 + 5)} ${r1(y1 + l)}Q${r1((x0 + x1) / 2)} ${r1((y0 + y1) / 2 + l + 12)} ${r1(x0 + 5)} ${r1(y0 + l)}Z`, c); let d = ''; for (let i = 1; i < 5; i++) for (let j = 1; j < l / 15 - .5; j++) d += circ(x0 + (x1 - x0) * (i - (j % 2) * .5 + .25) / 4.6 + 3, y0 + (y1 - y0) * i / 5 + j * 15, 2.6); cl += P(d, dc); });
  s += g('Bandhani washing line', cl);
  for (const [x, y, k] of [[130, 470, 1.2], [176, 498, .9], [96, 506, .8], [770, 452, .9]]) s += bird(x, y, k, ink);
  s += title(462, 282, 'Jodhpur', { font: 'Kumar One', size: 150, fill: cream, layers: [[8, 8, navy], [4, 4, navy]] });
  return s + hand(222, 392, 'khamma ghani!', navy, 60, -6);
} });
