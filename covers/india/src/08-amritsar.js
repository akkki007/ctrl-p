// Amritsar: Harmandir Sahib mirrored in the sarovar, between bands of Phulkari embroidery.
COVERS.push({ id: '08', slug: 'amritsar', name: 'Amritsar', bg: '#152C6B', svg() {
  const navy = '#152C6B', n2 = '#1E3D88', n3 = '#2B539F', n4 = '#4672B8', gold = '#F5B52E', goldL = '#FFDB78', goldD = '#C97F1A', goldDD = '#8F5312', white = '#FFF8E7', whD = '#D9D3E4', mag = '#D4246E', magD = '#A01357', org = '#FF7A2F', yel = '#FFCB3D', grn = '#1F9A62', cream = '#FFF1D0';
  const R = rng(9);
  let s = B(0, 0, 900, 1200, navy);
  s += g('Moonlit sky', C(450, 650, 400, n2) + C(450, 650, 300, n3) + C(450, 650, 205, n4));
  let st = ''; for (let i = 0; i < 40; i++) st += circ(R() * 900, 150 + R() * 400, .8 + R() * 1.8); s += P(st, cream, 'opacity="0.8"');
  // ---- temple (drawn once, reflected once) ----
  const chh = (x, b, w) => { let o = ''; for (const k of [-.42, -.14, .1, .36]) o += B(x + k * w, b - w * .46, w * .07, w * .46, goldD); return o + B(x - w * .6, b - w * .54, w * 1.2, w * .1, goldL) + P(onion(x, b - w * .52, w * .92, w * .66), gold) + P(onionShade(x, b - w * .52, w * .92, w * .66), goldD) + finial(x, b - w * 1.15, w * .5, goldL); };
  const temple = () => {
    let t = '';
    // parikrama arcade behind
    let ar = B(-10, 752, 920, 92, whD) + B(-10, 744, 920, 10, white), d = ''; for (let x = 8; x < 900; x += 36) d += parch(x, 838, 24, 62); ar += P(d, navy, 'opacity="0.75"');
    const bung = (x, h) => B(x - 20, 752 - h, 40, h, whD) + B(x - 26, 752 - h - 6, 52, 8, white) + B(x - 26, 752 - h * .5, 52, 6, white) + P(parch(x - 9, 752 - h * .58, 18, h * .26), navy, 'opacity="0.7"') + P(parch(x - 9, 748, 18, h * .3), navy, 'opacity="0.7"') + P(semi(x, 752 - h - 6, 44, 32), white) + finial(x, 752 - h - 36, 26, gold);
    ar += bung(92, 130) + bung(808, 130) + P(semi(184, 745, 40, 26), white) + P(semi(716, 745, 40, 26), white) + P(semi(24, 745, 40, 26), white) + P(semi(876, 745, 40, 26), white);
    t += g('Parikrama', ar, 'opacity="0.92"');
    // marble plinth and lower storey
    t += B(236, 826, 428, 18, white) + B(236, 838, 428, 6, whD) + B(262, 728, 376, 100, white) + B(600, 728, 38, 100, whD);
    for (const x of [276, 338, 516, 578]) t += P(parch(x, 822, 46, 76), goldD) + P(parch(x + 5, 822, 36, 66), goldDD) + L(`M${x + 23} 762V822`, gold, 2);
    t += P(parch(400, 828, 100, 110), gold) + P(parch(408, 828, 84, 100), white) + P(parch(416, 828, 68, 90), goldDD) + P(parch(430, 828, 40, 60), goldL);
    // gilded upper storey
    t += B(250, 716, 400, 14, goldL) + B(250, 728, 400, 5, goldD) + B(262, 634, 376, 84, gold) + B(600, 634, 38, 84, goldD);
    let pan = '', fr = ''; for (let i = 0; i < 9; i++) { const x = 272 + i * 40.6; if (i === 4) continue; pan += parch(x, 708, 28, 56); fr += parch(x + 5, 708, 18, 44); } t += P(pan, goldL) + P(fr, goldDD);
    t += P('M400 716V640Q450 596 500 640V716Z', goldL) + P('M408 716V646Q450 610 492 646V716Z', goldD) + P(parch(420, 716, 60, 70), goldL) + P(parch(427, 716, 46, 60), goldDD) + L('M450 660V716', gold, 2) + L('M396 642Q450 590 504 642', goldD, 4);
    t += B(250, 622, 400, 12, goldL) + B(250, 633, 400, 4, goldDD);
    let cr = ''; for (let x = 262; x < 640; x += 15) cr += `M${x} 622v-8l6 -7l6 7v8Z`; t += P(cr, gold);
    for (let k = 0; k < 4; k++) t += chh(336 + k * 22 - (k > 1 ? 0 : 22), 616, 15) ;
    for (let k = 0; k < 3; k++) t += chh(524 + k * 22, 616, 15);
    // attic pavilion and ribbed lotus dome
    t += B(376, 572, 148, 50, gold) + B(496, 572, 28, 50, goldD) + B(368, 564, 164, 10, goldL); let aw = ''; for (let k = 0; k < 5; k++) aw += parch(384 + k * 27.5, 616, 20, 34); t += P(aw, goldDD);
    t += P('M386 566C360 528 388 486 428 470C440 464 446 456 450 444C454 456 460 464 472 470C512 486 540 528 514 566Z', gold) + P('M480 566C500 520 486 482 450 444C454 456 460 464 472 470C512 486 540 528 514 566Z', goldD);
    t += L('M404 566C384 530 404 490 444 466M428 566C416 530 426 492 448 464M450 566V464M472 566C484 530 474 492 452 464M496 566C516 530 496 490 456 466', goldL, 2.5, 'opacity="0.9"') + P('M384 568q8 -16 16.600 0q8 -16 16.600 0q8 -16 16.600 0q8 -16 16.600 0q8 -16 16.600 0q8 -16 16.600 0q8 -16 16.600 0q8 -16 16.600 0Z', goldL) + E(450, 450, 16, 5, goldL) + finial(450, 450, 62, goldL) + P('M432 412Q450 402 468 412Q450 408 432 412Z', goldL);
    return t + chh(286, 618, 46) + chh(614, 618, 46);
  };
  const tp = temple();
  s += g('Sarovar', B(0, 844, 900, 260, '#0F2459'));
  s += g('Reflection', clip('am-ref', 'M0 846H900V1100H0Z', `<g transform="translate(0 1469) scale(1 -.74)" opacity="0.62">${tp}</g>`));
  let rp = ''; for (let i = 0; i < 17; i++) { const y = 862 + i * 14; rp += rectP(120 + R() * 120, y, 260 + R() * 360, 2.5 + i * .16); } for (let i = 0; i < 22; i++) rp += rectP(R() * 820, 856 + R() * 230, 40 + R() * 70, 2.5);
  s += g('Ripples', P(rp, '#0F2459', 'opacity="0.85"'));
  s += g('Harmandir Sahib', tp);
  let lm = '', lg = ''; for (let x = 20; x < 900; x += 43) { if (x > 225 && x < 675) continue; lm += circ(x, 846, 3.6); lg += circ(x, 846, 9); } s += g('Lamps', P(lg, goldL, 'opacity="0.35"') + P(lm, cream));
  // Phulkari bands
  const phul = (y, h, id) => {
    const n = 10, w = 90; let a = B(0, y, 900, h, magD), o1 = '', o2 = '', o3 = '', o4 = '', stt = '';
    const cy = y + h / 2, hh = h / 2 - 12, di = (cx, c, rx, ry) => `M${r1(cx)} ${r1(c - ry)}L${r1(cx + rx)} ${r1(c)}L${r1(cx)} ${r1(c + ry)}L${r1(cx - rx)} ${r1(c)}Z`;
    for (let i = 0; i <= n; i++) {
      const cx = i * w; const odd = i % 2;
      (odd) ? o1 += di(cx, cy, 43, hh) : o2 += di(cx, cy, 43, hh);
      o3 += di(cx, cy - hh * .5, 14, hh * .32) + di(cx, cy + hh * .5, 14, hh * .32) + di(cx - 21, cy, 14, hh * .32) + di(cx + 21, cy, 14, hh * .32);
      o4 += di(cx, cy, 8, hh * .2);
      for (let k = -3; k <= 3; k++) stt += `M${r1(cx + 45 + k * 5)} ${r1(cy - hh)}v${r1((hh * (1 - Math.abs(k) / 4.2)) * .62)}M${r1(cx + 45 + k * 5)} ${r1(cy + hh)}v${r1(-(hh * (1 - Math.abs(k) / 4.2)) * .62)}`;
    }
    return g(id, a + P(o1, org) + P(o2, yel) + L(stt, '#FF9FC2', 2.4) + P(o3, mag) + P(o4, grn) + P(o3.replace(/Z/g, 'Z'), 'none', `stroke="${cream}" stroke-width="1.6" stroke-dasharray="3 3"`) + B(0, y, 900, 6, yel) + B(0, y + h - 6, 900, 6, yel) + B(0, y + 8, 900, 2.5, cream) + B(0, y + h - 10.500, 900, 2.5, cream));
  };
  s += phul(-4, 124, 'Phulkari top') + phul(1086, 124, 'Phulkari bottom');
  s += title(450, 284, 'Amritsar', { font: 'Mogra', size: 168, fill: yel, sh: mag, dx: 6, dy: 7 });
  return s + txt(640, 384, 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', { font: 'Baloo Paaji 2', weight: 700, size: 56, fill: cream, rot: -5 });
} });
