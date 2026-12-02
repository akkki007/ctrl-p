// Shaadi: a marigold-draped mandap with the sacred fire, saat matki and a rangoli floor.
COVERS.push({ id: '01', slug: 'shaadi', name: 'Shaadi', bg: '#A3162F', svg() {
  const red = '#A3162F', redD = '#7A0E22', redL = '#C42A44', glow = '#D9484F', gold = '#F6C343', goldD = '#C98A1C', goldL = '#FFE08A', org = '#FF8A1F', marig = '#FFB020', pink = '#F06292', pinkL = '#F8A5C2', cream = '#FFF3DC', green = '#2E8B57', greenD = '#1E6B40', mag = '#C2185B', wood = '#7A3B1E';
  const R = rng(14);
  let s = B(0, 0, 900, 1200, red);
  // mehndi paisley lace in the background
  const paisley = (x, y, k, rot) => at(x, y, L('M0 40C-40 30 -46 -20 -10 -36C20 -48 44 -20 30 6C20 26 0 22 2 6C4 -6 18 -4 16 6', goldD, 3) + L('M-14 32C-34 22 -36 -10 -14 -24M-4 18C-14 10 -12 -8 0 -14', goldD, 2) + P(dots(10, -10, 52, 10, 2.6), goldD), k, rot);
  let sp = ''; for (let i = 0; i < 60; i++) { const x = R() * 900, y = 440 + R() * 560; if (Math.abs(x - 450) > 320) sp += circ(x, y, 1.5 + R() * 2.5); }
  s += P(sp, goldL, 'opacity="0.5"');
  // glow behind the mandap
  s += g('Glow', C(450, 790, 330, redL) + C(450, 800, 240, glow, 'opacity="0.55"'));
  // ---- mandap ----
  let m = '';
  // back drape
  m += P('M190 580H710V1010H190Z', '#8C1027') + P('M190 580Q320 700 450 600Q580 700 710 580V600Q580 720 450 622Q320 720 190 600Z', pink, 'opacity="0.6"');
  // canopy dome
  m += P('M140 586C140 500 300 450 450 432C600 450 760 500 760 586Z', gold) + P('M450 432C600 450 760 500 760 586H600C590 520 530 470 450 432Z', goldD, 'opacity="0.5"');
  let sc = ''; for (let i = 0; i < 20; i++) sc += `M${140 + i * 31} 584a15.5 16 0 0 0 31 0Z`; m += P(sc, gold) + B(132, 578, 636, 12, goldL, 4);
  for (let i = 0; i < 7; i++) m += L(`M${180 + i * 90} 586Q${225 + i * 90} ${560 - Math.sin(i / 6 * Math.PI) * 70} ${270 + i * 90} 586`, red, 4, 'opacity="0.5"');
  m += P(semi(450, 440, 54, 22), gold) + C(450, 418, 7, goldD) + P('M428 440h44v6h-44Z', goldL);
  // fabric swags
  m += P('M150 600Q240 690 330 600V618Q240 712 150 618Z', org) + P('M330 600Q450 700 570 600V618Q450 724 330 618Z', pink) + P('M570 600Q660 690 750 600V618Q660 712 570 618Z', org);
  // hanging marigold strings (laris)
  let mo = '', my = '', rs = '';
  for (let i = 0; i < 15; i++) { const x = 168 + i * 40, n = 3 + ((i * 7) % 4); for (let k = 0; k < n; k++) { const c = circ(x, 614 + k * 17, 8.5); if ((k + i) % 2) mo += c; else my += c; } rs += circ(x, 614 + n * 17 + 2, 6); }
  m += P(mo, org) + P(my, marig) + P(rs, pink);
  // pillars wrapped with garlands
  const pillar = x => { let o = B(x - 22, 590, 44, 420, gold) + B(x + 6, 590, 16, 420, goldD, 0, 'opacity="0.5"') + B(x - 30, 1000, 60, 16, goldL, 3) + B(x - 28, 596, 56, 12, goldL, 3), w = ''; for (let y = 620; y < 1000; y += 46) w += `M${x - 22} ${y}Q${x} ${y + 30} ${x + 22} ${y + 22}`; let fl = ''; for (let y = 626; y < 1000; y += 23) fl += circ(x - 22 + ((y / 23) % 2) * 44 * .5 + 11, y + 10, 7); return o + L(w, green, 5) + P(fl, marig); };
  m += pillar(170) + pillar(730);
  // sacred fire
  m += g('Havan', B(370, 938, 160, 62, gold) + B(370, 938, 160, 10, goldL) + B(388, 918, 124, 22, gold) + B(388, 918, 124, 7, goldL) + B(404, 898, 92, 22, goldD) + P(petals(450, 970, 18, 8, 6), redD) + C(450, 970, 6, goldL) +
    P('M450 790C486 830 488 874 450 900C412 874 414 830 450 790Z', org) + P('M420 828C440 852 440 884 420 900C400 884 400 852 420 828ZM480 828C500 852 500 884 480 900C460 884 460 852 480 828Z', org) + P('M450 826C470 852 470 880 450 896C430 880 430 852 450 826Z', marig) + P('M450 852C460 868 460 884 450 892C440 884 440 868 450 852Z', goldL) + L('M440 780Q430 760 444 740Q458 720 446 700M462 770Q474 748 462 730', cream, 3, 'opacity="0.35"'));
  // patla seats with cushions
  for (const x of [250, 650]) m += B(x - 62, 980, 124, 18, wood, 3) + B(x - 54, 998, 10, 14, wood) + B(x + 44, 998, 10, 14, wood) + B(x - 56, 960, 112, 22, mag, 10) + L(`M${x - 46} 971h92`, gold, 3, 'stroke-dasharray="2 8"');
  // gathbandhan: knotted stole linking the seats
  m += L('M296 966C360 1000 400 940 450 960C500 980 540 1000 604 966', gold, 6) + L('M296 966C360 1000 400 940 450 960C500 980 540 1000 604 966', red, 2) + P('M440 952l10 8l10 -8l-4 16l-12 0Z', gold);
  s += g('Mandap', m);
  // stacked matkis
  const matki = (x, b) => { let o = ''; [[0, 46, 38], [-66, 40, 32], [-124, 34, 28]].forEach(([dy, rx, ry], i) => { const y = b + dy - ry; o += E(x, y, rx, ry, [gold, org, pink][i]) + E(x, y, rx, ry * .28, [mag, green, gold][i]) + P(dots(x, y - ry * .45, rx * .55, 8, 3), cream) + B(x - rx * .38, y - ry - 6, rx * .76, 10, [goldD, '#C8641A', mag][i], 3); }); return o + L(`M${x} ${b - 184}v-26`, greenD, 3) + P(leafP(x, b - 196, 30, 8, -150) + leafP(x, b - 196, 30, 8, -30) + leafP(x, b - 200, 26, 7, -90), green) + C(x, b - 186, 14, '#9C6A3C'); };
  s += g('Saat matki', matki(78, 1014) + matki(822, 1014));
  // platform + rangoli floor
  s += B(0, 1012, 900, 26, gold) + B(0, 1012, 900, 6, goldL) + B(0, 1038, 900, 162, redD);
  let dy = ''; for (let i = 0; i < 9; i++) { const x = 70 + i * 95; dy += at(x, 1024, P('M-14 -2H14C12 8 6 12 0 12C-6 12 -12 8 -14 -2Z', '#C8641A') + P('M0 -26C7 -16 6 -8 0 -4C-6 -8 -7 -16 0 -26Z', marig) + P('M0 -18C3 -13 3 -9 0 -7C-3 -9 -3 -13 0 -18Z', goldL), 1); }
  s += g('Diyas', dy);
  let rg = E(450, 1124, 340, 68, red);
  for (const [rx, ry, c, n] of [[320, 62, org, 36], [250, 48, pink, 28], [180, 35, marig, 22], [110, 22, '#2BB3A3', 14]]) { let d = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = 450 + Math.cos(a) * rx, y = 1124 + Math.sin(a) * ry; d += circ(x, y, Math.max(4, rx / 22)); } rg += P(d, c); }
  rg += E(450, 1124, 60, 12, gold) + E(450, 1124, 30, 6, cream);
  s += g('Rangoli', rg);
  // marigold toran with mango leaves
  let tr = L('M-10 18Q450 70 910 18', greenD, 4), tl = '', to = '', ty = '';
  for (let i = 0; i < 24; i++) { const x = 10 + i * 38, y = 18 + 52 * (1 - ((x - 450) / 460) ** 2) * .9; tl += leafP(x, y, 54, 13, 90 + (i % 2 ? 8 : -8)); }
  for (let i = 0; i < 13; i++) { const x = 30 + i * 70, y = 18 + 52 * (1 - ((x - 450) / 460) ** 2) * .9; for (let k = 0; k < 5; k++) { const c = circ(x, y + 8 + k * 17, 9); if (k % 2) ty += c; else to += c; } }
  s += g('Toran', tr + P(tl, green) + P(to, org) + P(ty, marig));
  s += title(450, 318, 'Shaadi', { font: 'Amita', weight: 700, size: 200, fill: gold, sh: redD, dx: 6, dy: 7 });
  return s + txt(450, 398, 'शुभ विवाह', { font: 'Kalam', weight: 700, size: 64, fill: pinkL, rot: -4 });
} });
