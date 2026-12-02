// Kolkata: a yellow Ambassador below Howrah Bridge, in the red and white of a lal-paar sari.
COVERS.push({ id: '17', slug: 'kolkata', name: 'Kolkata', bg: '#FFF4DD', svg() {
  const bg = '#FFF4DD', red = '#D5232E', redD = '#A3142A', cream = '#FFFBF0', navy = '#1F3A56', steel = '#3F6D85', steelL = '#6E9BAE', yel = '#FFC61A', yelL = '#FFDB5E', yelD = '#E09A08', ink = '#1A1D26', chrome = '#DDE6EA', chromeD = '#94A7B2', glass = '#BFE4EA', river = '#5FB0B5', riverD = '#3B8E98', white = '#FFFFFF', sh = '#E2DCEB', sh2 = '#BDB3CE', green = '#3B8A55', greenD = '#23633F', peach = '#FFE0B8', org = '#F28A2E';
  let s = B(0, 0, 900, 1200, bg);
  // lal paar (sari border) with alpona
  let bd = B(0, 0, 900, 92, red) + B(0, 100, 900, 5, red) + B(0, 8, 900, 3, yel) + B(0, 80, 900, 4, yel), al = '', dt = '';
  for (let i = 0; i < 8; i++) { const x = i * 120 + 30; al += `M${x} 46c0 -22 30 -26 34 -8c3 14 -18 20 -20 6M${x} 46c0 22 -30 26 -34 8c-3 -14 18 -20 20 -6`; dt += petals(x + 60, 46, 18, 8, 6) + circ(x + 60, 46, 1); dt += circ(x, 46, 4) + circ(x + 30, 66, 2.6) + circ(x - 30, 26, 2.6); }
  for (let i = 0; i < 30; i++) bd += P(`M${i * 30} 105h30l-15 14Z`, red);
  s += g('Lal paar border', bd + L(al, cream, 4) + P(dt, cream));
  // sun, like a bindi
  s += g('Bindi sun', C(450, 640, 206, peach) + C(450, 640, 166, red));
  // ---- Howrah Bridge ----
  const deck = 792, topAt = x => { const d = Math.abs(x - 450); return d > 270 ? 520 + (d - 270) * .78 : d < 105 ? 654 : 520 + Math.sin((270 - d) / 165 * Math.PI / 2) * 134; }, botAt = x => { const d = Math.abs(x - 450); return d > 270 ? 758 - Math.max(0, 1 - (d - 270) / 190) * 26 + 0 : 758 - (d / 270) ** 3 * 26; };
  let tp = '', bt = '', vt = '', dg = '', dg2 = '';
  for (let x = -30; x <= 930; x += 10) { tp += `${tp ? 'L' : 'M'}${x} ${r1(Math.min(topAt(x), 752))}`; bt += `${bt ? 'L' : 'M'}${x} ${r1(botAt(x))}`; }
  const xs = []; for (let x = 0; x <= 900; x += 45) xs.push(x);
  xs.forEach((x, i) => { const t = Math.min(topAt(x), 752), b = botAt(x); vt += `M${x} ${r1(t)}V${deck}`; if (i < xs.length - 1) { const n = xs[i + 1], t2 = Math.min(topAt(n), 752), b2 = botAt(n), m = (a, c) => r1((a + c) / 2); if (i % 2) { dg += `M${x} ${r1(t)}L${n} ${m(t2, b2)}L${x} ${r1(b)}`; } else { dg += `M${n} ${r1(t2)}L${x} ${m(t, b)}L${n} ${r1(b2)}`; } dg2 += `M${x} ${m(t, b)}H${n}`; } });
  let br = L(dg, steelL, 4) + L(dg2, steelL, 2.5) + L(vt, steel, 5) + L(tp, navy, 13) + L(bt, navy, 9);
  for (const x of [180, 720]) br += P(`M${x - 22} 506H${x + 22}L${x + 30} 900H${x - 30}Z`, navy) + P(`M${x - 12} 530H${x + 12}L${x + 18} 770H${x - 18}Z`, bg, 'opacity="0.95"') + L(`M${x - 12} 530L${x + 14} 610L${x - 15} 690L${x + 18} 770M${x + 12} 530L${x - 14} 610L${x + 15} 690L${x - 18} 770M${x - 14} 610H${x + 14}M${x - 15} 690H${x + 15}`, steel, 5) + B(x - 28, 496, 56, 14, navy, 2) + B(x - 3, 470, 6, 28, navy) + P(`M${x - 46} 900L${x - 36} 850H${x + 36}L${x + 46} 900Z`, steel);
  // ---- far bank: Victoria Memorial ----
  let fb = B(0, 838, 900, 44, green), tr = ''; for (const [x, y, r] of [[14, 836, 22], [46, 842, 16], [262, 840, 18], [290, 836, 22], [318, 844, 14], [590, 840, 18], [620, 836, 24], [650, 842, 16], [838, 838, 18], [872, 834, 24]]) tr += circ(x, y, r);
  s += g('Hooghly', B(0, 792, 900, 160, river) + B(0, 872, 900, 100, riverD));
  s += g('Howrah Bridge', br + B(0, 776, 900, 14, navy) + B(0, 790, 900, 10, steel) + (() => { let d = ''; for (let x = 10; x < 900; x += 24) d += rectP(x, 764, 3, 12); return P(d + rectP(0, 762, 900, 3), steel); })());
  s += g('Tram on the bridge', at(612, 776, B(-70, -46, 140, 40, cream, 5) + B(-70, -26, 140, 20, red, 3) + B(-64, -50, 128, 6, navy, 3) + P(Array.from({ length: 6 }, (_, i) => rectP(-60 + i * 21, -41, 14, 13)).join(''), navy) + C(-40, -4, 6, ink) + C(40, -4, 6, ink) + L('M0 -50L18 -72', navy, 2.5)));
  s += g('Trees', fb + P(tr, greenD));
  const dm = (x, b, w, h) => P(semi(x, b, w, h), white) + P(`M${x + w * .1} ${b}C${x + w * .22} ${b - h * .5} ${x + w * .14} ${b - h * .86} ${x} ${b - h * .97}C${x + w * .34} ${b - h * .97} ${x + w * .5} ${b - h * .5} ${x + w * .5} ${b}Z`, sh);
  let vm = B(20, 792, 220, 74, white) + B(200, 792, 40, 74, sh) + B(16, 786, 228, 8, sh2); let wa = ''; for (const x of [56, 82, 164, 190]) wa += parch(x, 862, 16, 46); vm += P(wa, sh2) + B(98, 766, 64, 100, white) + B(94, 760, 72, 8, sh2) + P('M112 866V806A18 18 0 0 1 148 806V866Z', sh2) + P('M118 866V810A12 12 0 0 1 142 810V866Z', '#8175A0');
  for (const x of [32, 228]) vm += B(x - 18, 772, 36, 94, white) + B(x + 6, 772, 12, 94, sh) + P(parch(x - 8, 860, 16, 40), sh2) + B(x - 20, 766, 40, 7, sh2) + B(x - 10, 748, 20, 18, sh) + dm(x, 750, 28, 20) + finial(x, 732, 14, navy);
  vm += B(106, 728, 48, 34, white) + B(136, 728, 18, 34, sh) + P(Array.from({ length: 4 }, (_, i) => parch(110 + i * 11, 758, 7, 22)).join(''), sh2) + B(102, 722, 56, 7, sh2) + dm(130, 723, 60, 44) + B(125, 668, 10, 14, sh2) + L('M130 668V646M130 654L140 648', navy, 3) + B(8, 864, 244, 8, sh2);
  s += g('Victoria Memorial', at(0, 0, vm));
  // country boat
  s += g('Boat', at(762, 912, P('M-96 -20C-60 2 60 2 110 -30C96 14 60 24 0 24C-60 24 -86 8 -96 -20Z', ink) + P('M-40 0C-40 -44 30 -46 34 0Z', '#B9803F') + L('M-30 -2C-30 -34 -24 -32 -14 -35M-10 -2V-36M10 -2V-36M28 -4C26 -30 20 -32 14 -35', '#7E4F24', 2.5) + P('M60 -4V-34a9 9 0 0 1 18 0V-8Z', cream) + C(69, -50, 9, '#7A4A2C') + L('M64 -28L120 30', '#B9803F', 4), 1));
  s += L('M300 900h60M560 890h50M40 910h70M600 930h70M240 936h40', cream, 4, 'opacity="0.6"');
  // road
  s += g('Road', B(0, 954, 900, 8, cream) + B(0, 962, 900, 250, ink) + P('M440 972h20l8 40h-36ZM428 1150h44l10 60h-64Z', yelL) + (() => { let o = ''; for (let x = 0; x < 900; x += 60) o += B(x, 954, 30, 12, red); return o; })());
  // ---- Ambassador, head-on ----
  const mir = c => both(c, 0);
  let c = E(0, 4, 268, 16, '#05070C') + mir(B(-222, -78, 62, 80, '#0B0D12', 12) + B(-216, -10, 50, 8, '#2D323E', 3));
  // greenhouse
  c += P('M-166 -236C-150 -308 -128 -336 -92 -340C-40 -346 40 -346 92 -340C128 -336 150 -308 166 -236Z', yel) + P('M92 -340C128 -336 150 -308 166 -236H136C128 -286 112 -318 92 -340Z', yelD) + P('M-142 -232C-130 -290 -112 -312 -84 -316C-36 -321 36 -321 84 -316C112 -312 130 -290 142 -232Z', ink) + P('M-134 -232C-122 -286 -106 -306 -80 -309C-36 -313 36 -313 80 -309C106 -306 122 -286 134 -232Z', glass);
  c += P('M-72 -232L-34 -311H-2L-40 -232Z', white, 'opacity="0.55"') + P('M44 -232C44 -262 52 -272 68 -272C84 -272 92 -262 92 -232Z', '#3D5B6B') + C(68, -284, 14, '#3D5B6B') + L('M-60 -232A44 20 0 0 1 24 -232', '#3D5B6B', 5) + L('M-30 -230L-96 -268M44 -230L-16 -266', ink, 3.5);
  let mg = ''; for (let i = 0; i < 9; i++) mg += marigold(-64 + i * 16, -302 + Math.sin(i / 8 * Math.PI) * 12, 9, i % 2 ? org : yelL, i % 2 ? yelL : org, red); c += g('Marigold string', mg);
  // roof sign
  c += P('M-58 -344L-50 -382H50L58 -344Z', cream) + P('M-58 -344L-50 -382H50L58 -344Z', 'none', `stroke="${ink}" stroke-width="4"`) + txt(0, -353, 'TAXI', { font: 'Bowlby One', size: 27, ls: 3, fill: ink });
  // wings and bonnet
  c += mir(P('M-246 -66C-256 -150 -244 -214 -196 -228C-160 -238 -120 -236 -100 -226L-96 -66Z', yel) + P('M-246 -66C-250 -100 -250 -130 -246 -156C-236 -120 -232 -96 -232 -66Z', yelD) + P('M-236 -180C-230 -212 -206 -222 -176 -224C-196 -214 -214 -200 -222 -176Z', yelL));
  c += B(-236, -236, 18, 0.1, ink) + mir(L('M-188 -240L-206 -256', ink, 4) + E(-216, -262, 17, 12, chromeD) + E(-216, -262, 12, 8, glass));
  c += P('M-124 -84C-136 -176 -118 -252 -64 -262C-30 -268 30 -268 64 -262C118 -252 136 -176 124 -84Z', yelL) + P('M40 -84C70 -150 64 -230 30 -265C42 -264 54 -264 64 -262C118 -252 136 -176 124 -84Z', yel) + L('M0 -264V-176', yelD, 4) + L('M-124 -84C-136 -176 -118 -252 -64 -262M124 -84C136 -176 118 -252 64 -262', yelD, 4) + E(0, -252, 8, 12, chrome) + P('M-5 -262L0 -282L5 -262Z', chromeD);
  // blue stripe
  c += P('M-66 -214Q0 -224 66 -214V-196Q0 -206 -66 -196Z', '#1F62B5') + txt(0, -201, 'NO REFUSAL', { font: 'Courier Prime', weight: 700, size: 15, ls: 2, fill: cream });
  // grille
  c += P('M-98 -92C-106 -134 -92 -164 -62 -170C-30 -176 30 -176 62 -170C92 -164 106 -134 98 -92Z', chrome) + P('M-88 -98C-94 -132 -82 -156 -58 -160C-28 -165 28 -165 58 -160C82 -156 94 -132 88 -98Z', ink); let gr = ''; for (const [y, w] of [[-150, 72], [-139, 80], [-128, 85], [-117, 87], [-106, 88]]) gr += `M${-w} ${y}H${w}`; c += L(gr, chrome, 4) + B(-3, -162, 6, 64, chrome) + C(0, -132, 13, red) + C(0, -132, 9, chrome) + star(0, -132, 7, red);
  // lamps
  c += mir(C(-176, -160, 38, chrome) + C(-176, -160, 31, chromeD) + C(-176, -160, 28, '#FFF6CF') + L('M-190 -178V-142M-176 -184V-136M-162 -178V-142', '#E6CE86', 2.5) + P('M-198 -168A26 26 0 0 1 -176 -184L-178 -176A18 18 0 0 0 -191 -165Z', white) + E(-176, -104, 19, 11, chrome) + E(-176, -104, 14, 7.5, org));
  // bumper
  c += P('M-264 -82C-264 -92 -254 -94 -244 -92C-120 -82 120 -82 244 -92C254 -94 264 -92 264 -82V-62C264 -52 254 -50 244 -52C120 -42 120 -42 0 -42C-120 -42 -120 -42 -244 -52C-254 -50 -264 -52 -264 -62Z', chrome) + P('M-264 -70C-120 -58 120 -58 264 -70V-62C264 -52 254 -50 244 -52C120 -42 -120 -42 -244 -52C-254 -50 -264 -52 -264 -62Z', chromeD) + mir(B(-112, -100, 16, 62, chrome, 7) + B(-101, -98, 5, 58, chromeD, 2));
  c += B(-64, -82, 128, 34, yelL, 3) + `<rect x="-60" y="-78" width="120" height="26" rx="2" fill="none" stroke="${ink}" stroke-width="2"/>` + txt(0, -58, 'KOLKATA', { font: 'Courier Prime', weight: 700, size: 22, ls: 2, fill: ink });
  s += g('Yellow Ambassador', at(450, 1162, c, 1.04));
  s += title(440, 344, 'Kolkata', { font: 'Galada', size: 226, fill: red, sh: yel, dx: 6, dy: 7 });
  return s + txt(716, 438, 'কী খবর?', { font: 'Galada', size: 66, fill: navy, rot: -6 }) + bird(92, 470, 1, navy) + bird(60, 498, .8, navy);
} });
