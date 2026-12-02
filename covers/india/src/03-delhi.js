// Delhi: truck-art poster with Qutub Minar, India Gate, Red Fort and an auto.
COVERS.push({ id: '03', slug: 'delhi', name: 'Delhi', bg: '#F9BE2E', svg() {
  const yel = '#F9BE2E', yelL = '#FFD15C', cream = '#FFF5DF', red = '#D6352B', redD = '#A8231F', teal = '#0B6E72', tealD = '#06484F', pink = '#E83E7C', green = '#1E9A54', navy = '#16284F', sand = '#F6DDB0', sandD = '#DDB67C', sandDD = '#B98B55', terra = '#CF6A3E', terraD = '#A94C2B', sky = '#BFE3E6', blk = '#15181F';
  let s = B(0, 0, 900, 1200, yel);
  let rays = ''; for (let i = 0; i < 40; i += 2) { const [a, b] = pol(450, 760, 1000, i * 9), [c, d] = pol(450, 760, 1000, i * 9 + 9); rays += `M450 760L${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}Z`; }
  s += g('Rays', P(rays, yelL));
  let tr = B(0, 0, 900, 46, red) + B(0, 46, 900, 8, cream) + B(0, 54, 900, 6, teal);
  for (let i = 0; i < 12; i++) { const x = i * 75 + 37.5; tr += P(petals(x, 23, 18, 8, 6), i % 2 ? cream : yel) + C(x, 23, 5, i % 2 ? pink : teal) + P(`M${x - 37.5} 60H${x + 37.5}L${x} 104Z`, [teal, pink, green][i % 3]) + P(`M${x - 22} 60H${x + 22}L${x} 86Z`, cream) + C(x, 69, 5, red) + C(x, 108, 6, red); }
  s += g('Truck-art valance', tr);
  // Qutub Minar
  let q = '';
  [[1012, 820, 128, 100], [806, 700, 96, 80], [688, 606, 76, 64], [594, 540, 58, 50], [528, 484, 46, 38]].forEach(([b, t, wb, wt], i) => {
    const c = i === 3 ? sand : terra, d = i === 3 ? sandD : terraD;
    q += P(`M${150 - wb / 2} ${b}L${150 - wt / 2} ${t}H${150 + wt / 2}L${150 + wb / 2} ${b}Z`, c);
    let f = ''; for (let k = 0; k < 7; k++) { const a = -1 + (2 * k + 1.1) / 7, e = a + .13; f += `M${r1(150 + a * wb / 2)} ${b}L${r1(150 + a * wt / 2)} ${t}H${r1(150 + e * wt / 2)}L${r1(150 + e * wb / 2)} ${b}Z`; }
    q += P(f, d);
    for (const k of [.3, .62]) q += B(150 - (wb + (wt - wb) * k) / 2, b - (b - t) * k, wb + (wt - wb) * k, 7, i === 3 ? terra : sand);
    q += P(`M${150 - wt / 2} ${t}L${150 - wt / 2 - 10} ${t - 8}H${150 + wt / 2 + 10}L${150 + wt / 2} ${t}Z`, sandDD) + B(150 - wt / 2 - 11, t - 15, wt + 22, 8, sand);
  });
  s += g('Qutub Minar', q + P(semi(150, 470, 30, 18), terra) + P(parch(138, 1012, 24, 56), tealD));
  // Red Fort, Lahori Gate
  let f = B(612, 866, 300, 150, red), cr = ''; for (let x = 612; x < 900; x += 26) cr += `M${x} 868v-14a9 9 0 0 1 18 0v14Z`;
  f += P(cr, red) + B(612, 884, 300, 6, cream);
  const tw = (x, w, t) => {
    let o = P(`M${x - w / 2} 1014L${x - w * .44} ${t}H${x + w * .44}L${x + w / 2} 1014Z`, red) + P(`M${x + w * .16} 1014V${t}H${x + w * .44}L${x + w / 2} 1014Z`, redD) + B(x - w * .5, t - 8, w, 10, cream, 1);
    for (const k of [-.36, -.08, .2]) o += B(x + k * w, t - 34, w * .1, 28, redD);
    o += B(x - w * .46, t - 40, w * .92, 7, cream, 1) + P(onion(x, t - 39, w * .72, w * .56), cream) + P(onionShade(x, t - 39, w * .72, w * .56), sand) + finial(x, t - 37 - w * .56, 26, teal);
    for (const y of [t + 34, t + 86]) o += P(parch(x - w * .16, y + 34, w * .3, 36), redD) + B(x - w * .46, y + 42, w * .92, 4, cream);
    return o;
  };
  f += B(700, 800, 120, 216, red) + B(696, 794, 128, 8, cream, 1);
  for (let k = 0; k < 6; k++) f += P(semi(714 + k * 18.4, 795, 16, 16), cream) + B(713 + k * 18.4, 774, 2, 8, teal);
  f += P(parch(722, 1014, 76, 180), cream) + P(parch(730, 1014, 60, 162), redD) + P(parch(744, 1014, 32, 90), tealD) + tw(680, 62, 800) + tw(840, 62, 800);
  s += g('Red Fort', f);
  // India Gate
  let ig = P('M336 1014V650H564V1014H506V806A56 56 0 0 0 394 806V1014Z', sand) + P('M534 650H564V1014H534Z', sandD) + P('M506 1014V806A56 56 0 0 0 394 806L404 812A46 46 0 0 1 494 812V1014Z', sandDD);
  ig += B(322, 644, 256, 14, cream) + B(330, 658, 240, 6, sandDD) + B(340, 586, 220, 58, sand) + B(530, 586, 30, 58, sandD) + B(332, 578, 236, 10, cream) + B(364, 552, 172, 26, sand) + B(510, 552, 26, 26, sandD) + B(392, 534, 116, 18, sand) + B(490, 534, 18, 18, sandD) + P('M408 534Q450 506 492 534Z', cream);
  ig += txt(446, 628, 'INDIA', { font: 'Limelight', size: 36, ls: 6, fill: sandDD });
  for (let k = 0; k < 8; k++) ig += C(350 + k * 28.5, 694, 8, cream) + C(350 + k * 28.5, 694, 3.5, sandDD);
  ig += B(336, 712, 228, 5, sandDD) + B(328, 776, 66, 10, cream) + B(506, 776, 66, 10, cream) + B(328, 786, 66, 4, sandDD) + B(506, 786, 66, 4, sandDD);
  for (const x of [346, 516]) ig += B(x, 828, 36, 120, 'none', 0, `stroke="${sandDD}" stroke-width="3"`) + P(petals(x + 18, 888, 16, 8, 4), sandDD);
  ig += B(318, 984, 78, 32, cream) + B(504, 984, 78, 32, cream) + B(318, 1006, 78, 10, sandDD) + B(504, 1006, 78, 10, sandDD);
  s += g('India Gate', ig);
  let tl = ''; for (const [x, y, r] of [[250, 990, 34], [286, 1000, 26], [222, 1002, 24], [612, 998, 26], [590, 1006, 18]]) tl += circ(x, y, r);
  s += P(tl, green) + B(0, 1012, 900, 30, green) + B(0, 1012, 900, 6, '#4FBF6B');
  s += B(0, 1042, 900, 92, navy); for (let x = 20; x < 900; x += 110) s += B(x, 1086, 62, 7, cream, 3);
  let sl = B(0, 1128, 900, 72, red) + B(0, 1128, 900, 7, cream) + txt(450, 1183, 'HORN · OK · PLEASE', { font: 'Bowlby One', size: 42, ls: 6, fill: yel });
  for (const x of [72, 828]) sl += P(petals(x, 1168, 27, 10, 7), cream) + P(petals(x, 1168, 18, 10, 5), pink) + C(x, 1168, 6, yel);
  s += g('Slogan strip', sl);
  // auto-rickshaw
  const wheel = (x, y) => C(x, y, 27, blk) + C(x, y, 15, '#D7DEE3') + C(x, y, 6, blk);
  let au = E(160, 6, 176, 9, '#0B1633') + P('M84 -122L108 -196H274V-104H158L150 -50H92Z', tealD) + P('M188 -104V-160Q188 -170 200 -170H262V-104Z', red) + B(188, -118, 84, 14, redD, 3);
  au += L('M98 -120L118 -132L128 -126', blk, 6) + wheel(52, -22) + wheel(240, -22);
  au += P('M14 -48C14 -92 34 -120 66 -124H86L94 -52H150L158 -108H284C293 -108 297 -98 296 -86L292 -42Q290 -30 280 -30H272A32 32 0 0 0 208 -30H84A32 32 0 0 0 22 -30Q14 -34 14 -48Z', green) + B(160, -78, 132, 8, yel) + P('M158 -108H284Q292 -108 295 -96H156Z', '#3CC072');
  au += P('M60 -124L86 -206Q91 -222 108 -222H262Q288 -222 291 -192L297 -108H274V-190H114L88 -124Z', yel) + P('M86 -206Q91 -222 108 -222H262Q286 -222 291 -198Z', '#FFE08A') + B(83, -204, 209, 5, red) + P('M70 -124L94 -190H108L86 -124Z', sky) + L('M232 -190V-108', yel, 5);
  au += C(24, -86, 12, navy) + C(24, -86, 8, cream) + B(10, -58, 10, 8, red, 2) + L('M20 -32A34 34 0 0 1 84 -32', blk, 5);
  for (let k = 0; k < 9; k++) au += C(124 + k * 17.5, -186, 4.5, k % 2 ? pink : cream);
  s += g('Auto-rickshaw', at(150, 1116, au, 1.02));
  s += title(446, 352, 'DELHI', { font: 'Bowlby One', size: 204, ls: 2, fill: cream, layers: [[15, 15, navy], [12, 12, navy], [9, 9, pink], [6, 6, pink], [3, 3, red]] });
  return s + hand(640, 468, 'dilwalon ki!', red, 78, -8);
} });
