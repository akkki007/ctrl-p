// Our Wedding: a little white chapel seen through a garden arch of roses and eucalyptus.
COVERS.push({ id: '03', slug: 'our-wedding', name: 'Our Wedding', bg: '#DCE5D3', svg() {
  const sage = '#DCE5D3', sageD = '#B7C8AE', sageDD = '#7E9A79', ink = '#2F4A3A', blush = '#F4C7C0', blushD = '#E39A93', rose = '#D96B74', roseD = '#B44A58', cream = '#FFFBF2', white = '#FFFFFF', sh = '#E8E2D8', sh2 = '#C9C0B2', gold = '#D9A84E', peach = '#F9DCC4', eu = '#93AE95', euD = '#6E8F74', lav = '#B7A6D6', sky = '#EEF3EA';
  const R = rng(5);
  let s = B(0, 0, 900, 1200, sage);
  // soft hills and path
  s += g('Garden', P('M0 860C180 820 320 840 450 850C600 830 760 816 900 840V1200H0Z', sageD) + P('M0 920C200 890 360 910 900 880V1200H0Z', '#C8D6BE') + P('M380 1200C410 1080 430 960 440 880H460C470 960 490 1080 520 1200Z', '#EFE6D6') + P('M410 1200C430 1080 444 960 448 880H452C456 960 470 1080 490 1200Z', cream));
  // chapel
  let c = B(330, 690, 240, 190, white) + B(520, 690, 50, 190, sh) + P('M310 694L450 600L590 694Z', '#C7CFD6') + P('M450 600L590 694H540Z', '#AEB7C0');
  c += B(408, 470, 84, 220, white) + B(466, 470, 26, 220, sh) + P('M396 474L450 400L504 474Z', '#C7CFD6') + P('M450 400L504 474H486Z', '#AEB7C0') + L('M450 400V350M434 368H466', gold, 5);
  c += P(parch(428, 560, 44, 60), '#8FA0B5') + L('M450 528V552M440 540H460', cream, 3) + C(450, 650, 30, '#9FB0C8') + P(petals(450, 650, 26, 8, 8), lav) + C(450, 650, 8, gold) + `<circle cx="450" cy="650" r="30" fill="none" stroke="${sh2}" stroke-width="4"/>`;
  c += P(parch(410, 880, 80, 130), '#8A6A54') + L('M450 760V880', '#6B4F3E', 3) + C(442, 830, 3, gold) + C(458, 830, 3, gold);
  for (const x of [350, 510]) c += P(parch(x, 820, 36, 70), '#9FB0C8') + L(`M${x + 18} 756V820M${x} 790H${x + 36}`, cream, 2.5);
  s += g('Chapel', c);
  // bells
  const bell = (x, y, rot) => at(x, y, P('M-26 30C-26 -6 -18 -28 0 -30C18 -28 26 -6 26 30Z', gold) + B(-30, 26, 60, 8, '#C08C34', 4) + C(0, 40, 7, '#C08C34') + L('M0 -30V-48', ink, 3), 1, rot);
  s += g('Bells', bell(330, 530, -10) + bell(570, 530, 10) + L('M330 482Q450 550 570 482', blushD, 3) + P('M450 510l-26 -16q-8 16 26 16q34 0 26 -16Z', blushD));
  // doves with ribbon
  const dove = at(0, 0, P('M0 0C20 -10 46 -6 58 6C70 0 80 4 82 10L72 14C62 26 40 32 18 28C-4 34 -30 34 -52 26C-30 20 -12 12 0 0Z', white) + P('M10 4C-4 -20 -2 -48 14 -66C30 -50 40 -24 36 2Z', '#F2F2F2') + P('M80 8l12 4l-12 4Z', gold) + C(70, 8, 2.4, ink));
  s += g('Doves', at(170, 470, dove, .78, -6) + at(730, 456, mirror(dove, 0), .78, 6));
  // floral arch
  const rose1 = (x, y, r, c1, c2) => C(x, y, r, c1) + L(`M${r1(x - r * .6)} ${r1(y + r * .1)}a${r1(r * .6)} ${r1(r * .6)} 0 1 1 ${r1(r * .8)} ${r1(r * .5)}M${r1(x - r * .2)} ${r1(y)}a${r1(r * .28)} ${r1(r * .28)} 0 1 1 ${r1(r * .3)} ${r1(r * .26)}`, c2, Math.max(2, r * .09));
  const peony = (x, y, r) => P(petals(x, y, r, 10, r * .38, R() * 36), blush) + P(petals(x, y, r * .7, 8, r * .3, R() * 40), blushD) + C(x, y, r * .3, peach);
  const euc = (x, y, len, a) => { const [tx, ty] = pol(x, y, len, a); let o = L(`M${x} ${y}L${r1(tx)} ${r1(ty)}`, euD, 2.5); for (let i = 1; i < 7; i++) { const [px, py] = pol(x, y, len * i / 7, a); o += C(px + (i % 2 ? 7 : -7), py, 6 + (7 - i) * .6, eu); } return o; };
  let ar = '', fl = '';
  const arc = (t, rr) => { const a = Math.PI * (1 - t); return [450 + Math.cos(a) * 370 * rr, 900 - Math.sin(a) * 490 * rr]; };
  for (let i = 0; i <= 40; i++) { const t = i / 40, [x, y] = arc(t, 1); ar += euc(x, y, 60 + R() * 30, (t * 180) + 180 + (R() - .5) * 90) + euc(x, y, 50 + R() * 30, t * 180 + (R() - .5) * 80); }
  const ft = []; for (let i = 0; i < 26; i++) ft.push(i / 25);
  for (const t of ft) { const [x, y] = arc(t, 1), k = R(); fl += k < .35 ? peony(x, y, 30 + R() * 10) : k < .7 ? rose1(x, y, 22 + R() * 6, rose, roseD) : rose1(x, y, 20, cream, sh2); const [bx, by] = arc(t + .02, 1.04); fl += P(dots(bx, by, 12, 5, 3.5), white); }
  s += g('Floral arch', L((() => { let d = 'M80 1200'; for (let i = 0; i <= 40; i++) { const [x, y] = arc(i / 40, 1); d += `L${r1(x)} ${r1(y)}`; } return d + 'L820 1200'; })(), '#A88D6E', 10) + ar + fl + (() => { let o = ''; for (const [x, y] of [[90, 1000], [810, 1000], [78, 1110], [822, 1110]]) o += peony(x, y, 40) + rose1(x + 30, y + 40, 22, rose, roseD) + euc(x, y, 90, -100) + euc(x, y, 80, -60); return o; })());
  // confetti
  let cf = ''; for (let i = 0; i < 40; i++) { const x = 140 + R() * 620, y = 180 + R() * 280; cf += `M${r1(x)} ${r1(y)}h8v4h-8Z`; } s += P(cf, blushD, 'opacity="0.6"');
  s += title(450, 250, 'Our Wedding', { font: 'Great Vibes', size: 162, fill: ink, sh: blush, dx: 4, dy: 5 });
  return s + txt(450, 318, 'and they lived happily ever after', { font: 'Playfair Display', italic: true, weight: 500, size: 30, fill: roseD });
} });
