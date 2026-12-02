// Hampi: the Stone Chariot among boulders, with Virupaksha's gopuram rising behind.
COVERS.push({ id: '15', slug: 'hampi', name: 'Hampi', bg: '#86D0C5', svg() {
  const sky = '#86D0C5', sky2 = '#A8DFD2', sunC = '#FFF0C4', st = '#E6A36B', stL = '#F8C795', stD = '#BC7446', stDD = '#8A4C31', ink = '#5B2A24', b1 = '#D9825A', b2 = '#E99C70', b3 = '#B8623F', b4 = '#F4B88C', gop = '#FBE3AE', gopD = '#E3BB77', gopDD = '#BE8B4C', maroon = '#7A2436', green = '#2F8659', greenL = '#62AE5E', greenD = '#17603F', ground = '#C9683F', groundL = '#DD8252', cream = '#FFF6E0', yel = '#FFC845';
  let s = B(0, 0, 900, 1200, sky) + g('Sun', C(450, 640, 310, sky2) + C(450, 640, 220, sunC));
  // Virupaksha gopuram
  let gp = B(640, 820, 170, 130, gopD) + B(700, 860, 50, 90, ink), tier = '';
  const T = 9; for (let i = 0; i < T; i++) { const y = 820 - i * 34, w0 = 170 - i * 13, w1 = w0 - 9, x = 725; gp += P(`M${x - w0 / 2} ${y}L${x - w1 / 2} ${y - 30}H${x + w1 / 2}L${x + w0 / 2} ${y}Z`, gop) + P(`M${x + w0 * .2} ${y}L${x + w1 * .2} ${y - 30}H${x + w1 / 2}L${x + w0 / 2} ${y}Z`, gopD) + B(x - w1 / 2 - 5, y - 34, w1 + 10, 6, cream, 1); const n = Math.max(3, 7 - Math.floor(i / 2)); for (let k = 0; k < n; k++) if (Math.abs(k - (n - 1) / 2) > .6) tier += parch(x - w1 * .42 + k * w1 * .84 / (n - 1) - 4, y - 5, 8, 17); tier += parch(x - 8, y - 2, 16, 25); }
  gp += P(tier, gopDD) + P('M690 514C688 490 704 478 725 478C746 478 762 490 760 514Z', gop) + P('M730 514V478C750 480 762 492 760 514Z', gopD); for (const x of [702, 717, 733, 748]) gp += finial(x, 484, 24, maroon); gp += C(725, 498, 8, gopDD) + B(632, 816, 186, 8, cream);
  s += g('Virupaksha gopuram', gp);
  // carved frieze
  let fz = B(0, 0, 900, 78, maroon) + B(0, 70, 900, 8, yel) + B(0, 12, 900, 3, yel), fa = '', fb = '', fc = '';
  for (let i = 0; i <= 10; i++) { const x = i * 90; fa += petals(x, 42, 24, 8, 7, 22.5); fb += circ(x, 42, 6); fc += `M${x + 45} 22l10 20l-10 20l-10 -20Z`; }
  for (let i = 0; i < 30; i++) fz += P(`M${i * 30} 78h30l-15 18Z`, i % 2 ? b1 : maroon);
  s += g('Frieze', fz + P(fa, b4) + P(fb, yel) + P(fc, b1));
  // boulder hills
  const bo = (x, y, rx, ry, rot, c = b2, d = b3, l = b4) => at(x, y, P(`M${-rx} ${r1(ry * .3)}C${r1(-rx * 1.04)} ${r1(-ry * .5)} ${r1(-rx * .55)} ${-ry} ${r1(rx * .05)} ${-ry}C${r1(rx * .7)} ${-ry} ${r1(rx * 1.05)} ${r1(-ry * .4)} ${rx} ${r1(ry * .35)}C${r1(rx * .9)} ${ry} ${r1(-rx * .9)} ${ry} ${-rx} ${r1(ry * .3)}Z`, c) + P(`M${r1(rx * .2)} ${r1(-ry * .98)}C${r1(rx * .75)} ${r1(-ry * .9)} ${r1(rx * 1.05)} ${r1(-ry * .4)} ${rx} ${r1(ry * .35)}C${r1(rx * .9)} ${r1(ry * .95)} ${r1(rx * .1)} ${r1(ry * .9)} ${r1(-rx * .3)} ${r1(ry * .8)}C${r1(rx * .5)} ${r1(ry * .4)} ${r1(rx * .6)} ${r1(-ry * .3)} ${r1(rx * .2)} ${r1(-ry * .98)}Z`, d, 'opacity="0.55"') + P(`M${r1(-rx * .8)} ${r1(-ry * .1)}C${r1(-rx * .7)} ${r1(-ry * .6)} ${r1(-rx * .3)} ${r1(-ry * .86)} ${r1(rx * .05)} ${r1(-ry * .86)}C${r1(-rx * .3)} ${r1(-ry * .6)} ${r1(-rx * .6)} ${r1(-ry * .4)} ${r1(-rx * .8)} ${r1(-ry * .1)}Z`, l), 1, rot);
  let bh = P('M-10 940V740C60 720 120 760 200 800C260 830 300 870 340 940Z', b3) + P('M910 940V800C860 790 820 830 780 870L760 940Z', b3);
  for (const a of [[60, 690, 52, 40, -8], [150, 742, 48, 38, 6], [22, 752, 60, 46, 4, b1], [104, 800, 72, 48, -4], [206, 806, 50, 38, 8, b1], [10, 848, 74, 56, 0], [162, 872, 80, 52, 4], [264, 872, 54, 42, -6], [60, 920, 84, 50, 2, b1], [846, 792, 52, 40, 6], [892, 846, 60, 48, 0, b1], [812, 858, 52, 40, -6], [862, 916, 78, 50, 2]]) bh += bo(...a);
  bh += bo(78, 628, 34, 25, 12, b1);
  // little mandapa on the hill
  bh += `<g transform="translate(-46 8)">` + B(160, 698, 90, 12, gop) + B(162, 652, 86, 8, gop) + B(168, 660, 74, 5, gopDD); for (const x of [172, 192, 212, 232]) bh += B(x - 2, 662, 7, 40, gopD); bh += B(176, 640, 58, 12, gop) + '</g>';
  s += g('Boulders', bh);
  let pf = ''; for (const [x, y, r] of [[330, 922, 20], [300, 928, 16], [588, 924, 18], [620, 920, 24], [652, 928, 18], [760, 926, 20]]) pf += circ(x, y, r); s += P(pf, green);
  // ground paving
  let gr = P('M0 930H900V1200H0Z', ground) + P('M0 930H900V944H0Z', groundL), pv = ''; for (const y of [966, 1006, 1060, 1130]) pv += `M0 ${y}H900`; for (let i = -6; i <= 6; i++) pv += `M${450 + i * 70} 944L${450 + i * 190} 1200`;
  s += g('Paving', gr + L(pv, stDD, 2.5, 'opacity="0.35"') + E(440, 1082, 360, 26, stDD, 0, 'opacity="0.4"'));
  // ---- stone chariot ----
  let c = '';
  // plinth mouldings
  const band = (x0, x1, y, h, f) => B(x0, y, x1 - x0, h, f, 1) + B(x1 - 46, y, 46, h, stDD, 0, 'opacity="0.18"');
  c += band(236, 664, 1030, 42, stD) + band(224, 676, 1018, 14, stL) + band(244, 656, 960, 58, st) + band(228, 672, 944, 18, stL) + band(250, 650, 906, 40, st) + band(234, 666, 892, 16, stL) + band(262, 638, 876, 18, stD);
  let fr = ''; for (let x = 262; x < 640; x += 27) fr += `M${x} 932l9 -14l9 14ZM${x + 9} 936v0` ; c += P(fr, stDD, 'opacity="0.75"');
  let el = ''; for (let i = 0; i < 12; i++) { const x = 262 + i * 32; el += `M${x} 1010v-18q0 -12 12 -12q10 0 12 9q4 10 -1 19h-5v-8h-9v10Z`; } c += P(el, stDD, 'opacity="0.6"');
  // sanctum with pillars
  c += B(296, 700, 308, 178, stD) + B(396, 716, 108, 162, stDD) + B(404, 724, 92, 154, stL) + B(414, 736, 72, 142, ink) + P('M414 752Q450 722 486 752V736H414Z', stL);
  const pil = (x, w = 34) => { let o = B(x - w / 2, 700, w, 178, st) + B(x + w * .2, 700, w * .3, 178, stD); for (const y of [706, 748, 800, 852]) o += B(x - w * .64, y, w * 1.28, 10, stL, 2); return o + P(`M${x} 762l10 15l-10 15l-10 -15Z` + circ(x, 830, 8), stDD, 'opacity="0.7"'); };
  c += pil(308) + pil(366, 30) + pil(534, 30) + pil(592);
  for (const x of [337, 563]) c += P(parch(x - 8, 868, 16, 96), stDD);
  // great eave (kapota)
  c += B(286, 682, 328, 20, stL) + P('M226 690C250 686 276 664 292 634H608C624 664 650 686 674 690L668 702C560 682 340 682 232 702Z', st) + P('M560 634H608C624 664 650 686 674 690L668 702C630 694 600 690 570 688C580 672 572 650 560 634Z', stD) + L('M226 692C340 674 560 674 674 692', stL, 5);
  let nb = ''; for (const x of [330, 390, 450, 510, 570]) nb += `M${x - 15} 664a15 17 0 0 1 30 0Z`; c += P(nb, stL) + P(nb.replace(/M(\d+) 664a15 17 0 0 1 30 0Z/g, (m, x) => `M${+x + 6} 663a9 10 0 0 1 18 0Z`), stDD);
  // parapet tiers
  c += band(302, 598, 618, 18, stL) + band(318, 582, 576, 44, st) + band(304, 596, 564, 14, stL);
  for (let i = 0; i < 6; i++) { const x = 332 + i * 41; c += P(parch(x, 614, 28, 34), stL) + P(parch(x + 6, 614, 16, 24), stDD); }
  c += band(336, 564, 536, 30, st) + band(326, 574, 526, 12, stL); for (let i = 0; i < 5; i++) c += P(semi(364 + i * 43, 527, 34, 24), st) + P(semi(364 + i * 43, 527, 18, 13), stDD) + finial(364 + i * 43, 506, 14, stD);
  // wheels
  const wh = (x, y, r) => { let o = C(x + 7, y + 4, r, stDD) + C(x, y, r, st) + `<circle cx="${x}" cy="${y}" r="${r - 7}" fill="none" stroke="${stL}" stroke-width="6"/>` + C(x, y, r - 14, stD) + P(dots(x, y, r - 7, 24, 2.4), stDD); o += P(petals(x, y, r - 18, 16, 8), stL) + P(petals(x, y, r - 36, 8, 10, 11), st) + C(x, y, 20, stDD) + C(x, y, 15, stL) + P(petals(x, y, 13, 8, 4), stD) + C(x, y, 4, stDD); return o; };
  c += wh(326, 1004, 76) + wh(574, 1004, 76);
  c += B(232, 1072, 436, 14, stDD);
  // elephants drawing the chariot
  const ele = P('M-60 86V30C-64 -6 -40 -30 -2 -30C28 -32 42 -22 54 -10C72 -14 84 4 82 28C82 50 78 62 88 70C92 76 84 84 76 80C62 74 62 50 60 34C54 40 46 42 40 40L42 86H16V56H-14L-12 86H-34L-36 60L-40 86Z', st) + P('M-60 86V30C-64 -6 -40 -30 -2 -30C-34 -14 -44 14 -40 86ZM18 -14C36 -20 46 -4 42 14C40 26 30 32 20 28C10 18 8 -4 18 -14Z', stD) + C(58, 6, 3, ink) + P('M66 30C74 40 88 40 96 32C88 34 76 30 70 22Z', cream) + P('M-44 -18C-20 -32 2 -32 16 -24L14 30Q-16 36 -46 28Z', stL) + P('M-45 18Q-16 26 14 20L14 28Q-16 34 -46 27Z', stDD, 'opacity="0.6"') + P(petals(-16, -2, 14, 8, 5), stDD) + L('M44 -14Q54 -22 62 -10', stL, 5);
  c += at(740, 1000, ele, 1) + at(160, 1000, mirror(ele, 0), 1) + B(96, 1084, 136, 12, stDD, 2) + B(668, 1084, 146, 12, stDD, 2);
  s += g('Stone Chariot', c);
  // banana plants
  const leafB = (x, y, len, w, a, cc) => { const [tx, ty] = pol(x, y, len, a); return P(leafP(x, y, len, w, a), cc) + L(`M${r1(x)} ${r1(y)}L${r1(x + (tx - x) * .92)} ${r1(y + (ty - y) * .92)}`, '#BFE08A', 3); };
  const ban = leafB(0, 0, 230, 62, -118, greenD) + leafB(0, 0, 220, 60, -20, greenD) + leafB(0, 0, 250, 64, -92, green) + leafB(0, 0, 236, 62, -50, greenL) + leafB(0, 0, 200, 56, -150, greenL) + leafB(0, 0, 150, 46, -5, green);
  s += g('Banana plants', at(-6, 1220, ban, .92) + at(906, 1226, mirror(ban, 0), 1));
  s += title(450, 304, 'Hampi', { font: 'Ultra', size: 186, fill: maroon, sh: yel, dx: 7, dy: 7 });
  return s + txt(306, 412, 'ನಮಸ್ಕಾರ', { font: 'Baloo Tamma 2', weight: 700, size: 64, fill: greenD, rot: -5 }) + bird(196, 500, 1, maroon) + bird(238, 526, .8, maroon);
} });
