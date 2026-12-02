// Jaipur: the latticed pyramid of Hawa Mahal filling the cover, under Makar Sankranti kites.
COVERS.push({ id: '02', slug: 'jaipur', name: 'Jaipur', bg: '#BFE6DD', svg() {
  const sky = '#BFE6DD', sky2 = '#D8F0E4', pink = '#E8735F', pinkL = '#F6A085', pinkM = '#EE8570', pinkD = '#C9523F', deep = '#8C2F35', cream = '#FFF3E0', gold = '#F2B33D', teal = '#0E6B6B', mag = '#C4246B', sunC = '#FFE3A8';
  let s = B(0, 0, 900, 1200, sky) + g('Sun', C(450, 720, 330, sky2) + C(450, 720, 250, sunC));
  const kite = (x, y, k, rot, a, b, c) => at(x, y, P('M0 -60L50 0L0 64L-50 0Z', a) + P('M0 -60L50 0H0Z', b) + P('M0 64L-50 0H0Z', b) + C(0, 0, 13, c) + L('M0 -60V64M-50 0Q0 -34 50 0', cream, 2.5) + P('M0 60l-16 26h32Z', c) + L('M0 86q-14 18 2 36t-4 36', c, 3), k, rot);
  s += g('Kite strings', L('M136 104C30 260 -10 640 168 786M772 92C900 260 910 640 732 786M812 490C800 600 720 660 624 676M96 530C120 640 200 690 276 676', teal, 1.6, 'opacity="0.5"'));
  s += g('Kites', kite(136, 104, .86, 24, mag, gold, cream) + kite(772, 92, .74, -24, teal, pink, gold) + kite(812, 490, .7, 14, gold, mag, cream) + kite(96, 530, .58, -24, pink, cream, teal));
  // Rows of projecting jharokhas, merged into one path per colour
  const row = (n, base, w, h, wall = pink) => {
    const x0 = 450 - n * w / 2; let wl = '', hi = '', lo = '', mid = '', cr = '', dk = '', rf = '', lat = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + i * w, cx = x + w / 2, bw = w * .86, l = cx - bw / 2, t = base - h, ry = t + h * .36, wy = base - h * .2;
      wl += rectP(x, t + 6, w, h - 6);
      hi += `M${r1(l)} ${r1(ry)}l${r1(bw * .24)} 6V${r1(base - 8)}l${r1(-bw * .24)} -6Z`;
      lo += `M${r1(l + bw)} ${r1(ry)}l${r1(-bw * .24)} 6V${r1(base - 8)}l${r1(bw * .24)} -6Z`;
      mid += rectP(l + bw * .24, ry, bw * .52, h * .64 - 8);
      dk += parch(cx - bw * .18, wy, bw * .36, h * .34) + parch(l + bw * .05, wy - 4, bw * .13, h * .27) + parch(l + bw * .82, wy - 4, bw * .13, h * .27);
      cr += rectP(cx - bw * .25, wy + 2, bw * .5, 3) + rectP(cx - bw * .25, base - 13, bw * .5, 2.5);
      for (let k = 0; k < 4; k++) lat += circ(cx - bw * .18 + k * bw * .12, wy + (h * .2 - 12) / 2 + 2, 2);
      lat += rectP(cx - 1, wy - h * .31, 2, h * .31) + rectP(cx - bw * .18, wy - h * .12, bw * .36, 2);
      cr += `M${r1(l - 4)} ${r1(ry + 2)}Q${r1(cx)} ${r1(ry + 12)} ${r1(l + bw + 4)} ${r1(ry + 2)}V${r1(ry - 5)}Q${r1(cx)} ${r1(ry + 5)} ${r1(l - 4)} ${r1(ry - 5)}Z`;
      rf += semi(cx, ry + 2, bw * .9, h * .28);
      lat += `M${r1(cx - 1.6)} ${r1(t + h * .12)}L${r1(cx)} ${r1(t - h * .04)}L${r1(cx + 1.6)} ${r1(t + h * .12)}Z` + circ(cx, t + h * .05, 2.6);
    }
    return P(wl, wall) + P(hi, pinkL) + P(lo, pinkD) + P(mid, pinkM) + P(rf, pinkL) + P(dk, deep) + P(cr, cream) + P(lat, cream) + B(x0 - 8, base - 6, n * w + 16, 8, cream, 1) + B(x0 - 8, base + 2, n * w + 16, 4, pinkD);
  };
  const turret = (x, b, k) => B(x - 13 * k, b - 46 * k, 26 * k, 46 * k, pink) + B(x - 17 * k, b - 50 * k, 34 * k, 6 * k, cream) + P(parch(x - 6 * k, b - 6 * k, 12 * k, 30 * k), deep) + P(semi(x, b - 49 * k, 30 * k, 24 * k), pinkL) + finial(x, b - 70 * k, 26 * k, gold);
  let h = turret(378, 644, 1) + turret(522, 644, 1) + B(396, 604, 108, 40, pink);
  h += P('M372 610Q450 496 528 610Q450 590 372 610Z', pinkL) + P('M450 553Q500 562 528 610Q490 600 450 600Z', pink) + L('M372 610Q450 590 528 610', cream, 6) + finial(450, 558, 54, gold) + finial(404, 584, 26, gold) + finial(496, 584, 26, gold);
  h += B(340, 640, 220, 84, pink) + row(1, 722, 124, 108);
  for (const x of [350, 524]) h += P(parch(x, 706, 26, 50), deep) + B(x - 8, 644, 42, 5, cream);
  h += B(332, 714, 236, 9, cream, 1) + turret(276, 730, 1.05) + turret(624, 730, 1.05) + B(252, 726, 396, 106, pink) + row(3, 832, 98, 108);
  for (const x of [264, 610]) h += P(parch(x, 816, 26, 56), deep) + B(x - 10, 736, 46, 5, cream);
  h += B(242, 824, 416, 9, cream, 1) + turret(168, 840, 1.1) + turret(732, 840, 1.1) + B(128, 834, 644, 118, pink) + row(7, 950, 92, 114);
  h += turret(52, 958, 1.2) + turret(848, 958, 1.2) + B(0, 952, 900, 120, pink) + row(9, 1074, 102, 120) + row(9, 1204, 102, 128, pinkD);
  s += g('Hawa Mahal', h);
  s += title(450, 344, 'Jaipur', { font: 'Rozha One', size: 240, fill: mag, sh: gold, dx: 7, dy: 7 });
  s += hand(478, 464, 'padharo mhare des!', teal, 62, -5);
  return s + bird(250, 610, 1, teal) + bird(212, 640, .8, teal) + bird(700, 590, .9, teal);
} });
