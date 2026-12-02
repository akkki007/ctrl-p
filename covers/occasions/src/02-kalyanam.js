// Kalyanam: interlinked jasmine-and-rose garlands between banana trees, on Kanjivaram silk.
COVERS.push({ id: '02', slug: 'kalyanam', name: 'Kalyanam', bg: '#B0124F', svg() {
  const mag = '#B0124F', magD = '#860A3A', magL = '#C9286A', gold = '#F2B632', goldD = '#B9801A', goldL = '#FFDA7A', jas = '#FFFDF5', jasD = '#E8E3D2', rose = '#E0263F', roseD = '#A3122B', green = '#3E9B48', greenD = '#25703A', greenL = '#7CC26A', mango = '#2F7D3A', cream = '#FFF4DE', yel = '#FFC93C', kolam = '#FFF8E6';
  let s = B(0, 0, 900, 1200, mag);
  // woven silk butta motifs
  let bt = ''; for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) { const x = 56 + c * 112 + (r % 2) * 56, y = 160 + r * 96; bt += `M${x} ${y - 10}l7 10l-7 10l-7 -10Z`; }
  s += g('Silk butta', P(bt, magL));
  // banana trees
  const banana = (x, flip) => { const f = flip ? -1 : 1; let o = P(`M${x - 34} 1012C${x - 36} 860 ${x - 20} 720 ${x - 8} 600H${x + 20}C${x + 32} 720 ${x + 40} 860 ${x + 40} 1012Z`, '#8DBF5A') + L(`M${x - 8 * f} 1000C${x - 10 * f} 860 ${x - 4 * f} 720 ${x + 4 * f} 620M${x + 12 * f} 1000C${x + 14 * f} 860 ${x + 12 * f} 720 ${x + 12 * f} 640`, '#6EA445', 3);
    const leaf = (a, l, c) => { const [tx, ty] = pol(x + 6 * f, 610, l, a), [mx, my] = pol(x + 6 * f, 610, l * .55, a - 18 * Math.sign(Math.cos(a * Math.PI / 180) || 1)), n = (a + 90) * Math.PI / 180, w = l * .17; let d = `M${x + 6 * f} 610Q${r1(mx + Math.cos(n) * w * 2)} ${r1(my + Math.sin(n) * w * 2)} ${r1(tx)} ${r1(ty)}Q${r1(mx - Math.cos(n) * w * 2)} ${r1(my - Math.sin(n) * w * 2)} ${x + 6 * f} 610Z`; let v = ''; for (let i = 1; i < 9; i++) { const [px, py] = pol(x + 6 * f, 610, l * i / 9, a); v += `M${r1(px)} ${r1(py)}l${r1(Math.cos(n) * w * 1.6)} ${r1(Math.sin(n) * w * 1.6)}M${r1(px)} ${r1(py)}l${r1(-Math.cos(n) * w * 1.6)} ${r1(-Math.sin(n) * w * 1.6)}`; } return P(d, c) + L(v, greenD, 1.6, 'opacity="0.5"') + L(`M${x + 6 * f} 610L${r1(tx)} ${r1(ty)}`, '#CDE59A', 3); };
    for (const [a, l, c] of [[-168, 220, greenD], [-12, 220, greenD], [-142, 270, green], [-38, 270, green], [-114, 290, greenL], [-66, 290, greenL], [-90, 250, green]]) o += leaf(flip ? 180 - a : a, l, c);
    return o; };
  s += g('Banana trees', banana(70, false) + banana(830, true));
  // interlinked garlands
  const garland = (cx, cy, r, id) => { let j = '', jd = '', rs = '', rd = ''; const n = 96; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i % 12 === 0) { rs += circ(x, y, 21); rd += `M${r1(x - 11)} ${r1(y + 2)}a11 11 0 1 1 11 10M${r1(x - 4)} ${r1(y)}a5 5 0 1 1 5 5`; } else if (i % 12 === 1 || i % 12 === 11) { /* gap around each rose */ } else { j += circ(x, y, 9.5); jd += circ(x + 2, y + 3, 9.5); } } return { back: P(jd, jasD) + P(j, jas) + P(rs, rose) + L(rd, roseD, 2.5) }; };
  const g1 = garland(370, 760, 156), g2 = garland(530, 760, 156);
  // draw ring 1, then ring 2, then ring 1's crossing arc again on top so they interlock
  s += g('Garland 1', g1.back) + g('Garland 2', g2.back);
  s += g('Garland 1 over', clip('kl-over', 'M440 580H560V700H440Z', g1.back));
  // kuthuvilakku pair
  const lamp = x => P(`M${x - 6} 1010V900h12V1010Z`, goldD) + E(x, 1012, 34, 8, gold) + E(x, 900, 34, 9, gold) + P(`M${x - 34} 900Q${x} 920 ${x + 34} 900Z`, goldD) + P(`M${x} 860C${x + 10} 874 ${x + 9} 888 ${x} 894C${x - 9} 888 ${x - 10} 874 ${x} 860Z`, '#FF8A1F') + P(`M${x - 34} 868C${x - 26} 878 ${x - 27} 888 ${x - 34} 894C${x - 41} 888 ${x - 42} 878 ${x - 34} 868ZM${x + 34} 868C${x + 42} 878 ${x + 41} 888 ${x + 34} 894C${x + 27} 888 ${x + 26} 878 ${x + 34} 868Z`, yel) + P(semi(x, 850, 24, 18), gold) + finial(x, 834, 40, goldD);
  s += g('Kuthuvilakku', lamp(250) + lamp(650));
  // kolam floor
  let kd = '', kl = ''; for (let r = 0; r < 3; r++) for (let c = -4; c <= 4; c++) { const x = 450 + c * 52 + (r % 2) * 26, y = 1040 + r * 22; if (Math.abs(c) < 4 || r === 1) kd += circ(x, y, 3.2); }
  for (let c = -4; c < 4; c++) { const x = 450 + c * 52; kl += `M${x} 1040C${x + 26} 1020 ${x + 52} 1060 ${x + 78} 1040M${x} 1084C${x + 26} 1104 ${x + 52} 1064 ${x + 78} 1084`; }
  // Kanjivaram border
  let bd = B(0, 1010, 900, 190, gold) + B(0, 1010, 900, 6, goldL) + B(0, 1112, 900, 88, magD), tri = '', tri2 = '', mn = '';
  for (let i = 0; i < 30; i++) { const x = i * 30; tri += `M${x} 1112l15 -30l15 30Z`; tri2 += `M${x + 7} 1112l8 -16l8 16Z`; }
  for (let i = 0; i < 9; i++) { const x = 50 + i * 100; mn += `M${x} 1176c-20 0 -26 -30 -8 -40c14 -8 28 6 20 18c-6 8 -16 4 -14 -2`; }
  bd += P(tri, goldD) + P(tri2, goldL) + L(mn, gold, 4) + P((() => { let d = ''; for (let i = 0; i < 9; i++) d += circ(76 + i * 100, 1146, 6); return d; })(), gold) + B(0, 1018, 900, 3, goldD) + B(0, 1106, 900, 4, goldL);
  s += g('Silk border', bd + L(kl, kolam, 3) + P(kd, kolam));
  // mango-leaf thoranam
  let th = L('M-10 22H910', '#7A2C4A', 5), tl = '', fl = '';
  for (let i = 0; i < 26; i++) { const x = 8 + i * 35; tl += leafP(x, 24, 74, 15, 90 + (i % 2 ? 6 : -6)); fl += circ(x + 17, 30, 8); }
  s += g('Thoranam', th + P(tl, mango) + L((() => { let d = ''; for (let i = 0; i < 26; i++) d += `M${8 + i * 35} 28V90`; return d; })(), '#9BD07E', 2, 'opacity="0.6"') + P(fl, yel));
  s += title(450, 298, 'Kalyanam', { font: 'Arima', weight: 700, size: 168, fill: goldL, sh: magD, dx: 6, dy: 7 });
  return s + txt(450, 392, 'திருமணம்', { font: 'Baloo Thambi 2', weight: 700, size: 58, fill: jas, rot: -3 });
} });
