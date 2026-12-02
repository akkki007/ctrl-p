// Manali: a Solang paraglider trailing retro stripes; Atal Tunnel road and a Kullu shawl border.
COVERS.push({ id: '18', slug: 'manali', name: 'Manali', bg: '#BFE6F4', svg() {
  const sky = '#BFE6F4', sky2 = '#DDF3F8', navy = '#173A63', m1 = '#8DB8D8', m2 = '#5B8FC0', m3 = '#35689E', white = '#FFFFFF', sh = '#CFE2F1', red = '#E2403A', org = '#F58A35', yel = '#FFC83D', teal = '#1FA39A', cream = '#FFF5DF', g1 = '#6DB36B', g2 = '#3F8E5A', g3 = '#226B4C', g4 = '#134B3C', wood = '#7B4429', woodD = '#54301F', stone = '#B5AFA9', stoneD = '#8B8680', road = '#465063', mag = '#C92C6D', ink = '#15213B';
  const R = rng(19);
  let s = B(0, 0, 900, 1200, sky) + g('Haze', C(250, 700, 330, sky2));
  // retro stripes tapering up to the glider
  const bzr = (u, k) => { const v = 1 - u, q = [[-60, 596], [250, 600], [440, 850], [634, 650]]; return v * v * v * q[0][k] + 3 * v * v * u * q[1][k] + 3 * v * u * u * q[2][k] + u * u * u * q[3][k]; };
  const edge = f => Array.from({ length: 41 }, (_, i) => { const u = i / 40, e = .001, dx = bzr(u + e, 0) - bzr(u - e, 0), dy = bzr(u + e, 1) - bzr(u - e, 1), l = Math.hypot(dx, dy), h = 66 * (1 - Math.pow(u, 1.9)) + 1; return [r1(bzr(u, 0) - dy / l * f * h), r1(bzr(u, 1) + dx / l * f * h)]; });
  let st = ''; [red, org, yel, cream, teal].forEach((c, i) => { st += P('M' + [...edge(-1 + i * .4), ...edge(-1 + (i + 1) * .4 + (i < 4 ? .03 : 0)).reverse()].map(p => p.join(' ')).join('L') + 'Z', c); });
  // Pir Panjal
  let mt = P('M-20 830L70 660L120 710L230 530L300 640L350 590L470 760L560 640L610 690L720 500L800 630L850 580L920 690V880H-20Z', m1) + P('M230 530L300 640L350 590L392 650L362 640L336 676L306 664L276 700L248 640L214 672L180 620L150 664ZM720 500L800 630L850 580L920 690V712L876 672L846 694L812 668L782 712L744 650L716 690L684 622L640 668L628 660ZM70 660L120 710L96 712L78 740L50 700Z', white) + P('M230 530L300 640L306 664L276 700L248 640ZM720 500L800 630L812 668L782 712L744 650ZM350 590L392 650L362 640Z', sh);
  mt += P('M-20 860L110 740L190 800L330 690L450 800L560 720L700 820L820 720L920 800V900H-20Z', m2) + P('M330 690L390 745L360 738L334 766L306 730L280 744ZM820 720L868 758L840 756L818 780L796 752L774 764ZM560 720L606 752L580 752L558 774L534 748Z', white) + P('M-20 880C120 800 260 830 400 850C540 800 720 830 920 810V940H-20Z', m3);
  s += g('Pir Panjal', mt) + g('Retro trail', st);
  // Sissu waterfall
  s += g('Sissu falls', at(304, -6, P('M60 830C100 780 160 776 206 812L236 930H30Z', '#2F5F8F') + P('M120 796C128 790 138 790 146 796L152 850L148 918H112L118 850Z', white) + L('M126 806V910M138 812V906', sh, 3)));
  // meadows
  s += g('Solang meadows', P('M-20 910C140 860 300 872 460 896C620 872 780 856 920 880V1130H-20Z', g1) + P('M-20 960C120 930 240 950 340 990C480 1040 700 960 920 940V1130H-20Z', g2));
  // Atal Tunnel portal + road
  let tn = P('M520 902C540 800 600 752 690 752C784 752 850 800 874 902Z', g3) + P('M556 906V850Q556 806 600 802H776Q820 806 820 850V906Z', stone) + B(548, 796, 280, 16, cream, 3) + P('M596 906V872A92 66 0 0 1 780 872V906Z', stoneD) + P('M608 906V876A80 56 0 0 1 768 876V906Z', ink);
  tn += P(circ(640, 852, 4) + circ(664, 842, 4) + circ(688, 839, 4) + circ(712, 842, 4) + circ(736, 852, 4), yel) + P('M556 850h26v10h-26ZM794 850h26v10h-26Z', teal) + txt(688, 809, 'ATAL TUNNEL', { font: 'Righteous', size: 15, ls: 3, fill: navy });
  s += g('Atal Tunnel', tn);
  s += g('Road', P('M622 904H754C742 960 560 962 470 1000C404 1030 520 1060 700 1100L760 1130H300L262 1090C210 1020 330 980 450 958C560 938 620 930 622 904Z', cream) + P('M630 904H746C730 952 552 958 460 996C390 1030 500 1066 690 1106L730 1130H322L276 1086C230 1024 340 986 456 964C570 942 626 934 630 904Z', road) + L('M688 910C680 944 560 952 458 980C340 1014 330 1060 480 1112', yel, 4, 'stroke-dasharray="18 16"'));
  // red jeep
  s += g('Jeep', at(414, 1012, P('M-44 -10V-30Q-44 -38 -36 -38H-18L-8 -60H36Q42 -60 43 -52L46 -10Z', red) + P('M-12 -38L-4 -54H12V-38ZM17 -38V-54H34L37 -38Z', sky2) + B(-44, -18, 90, 5, cream) + C(-24, -8, 11, ink) + C(-24, -8, 5, cream) + C(28, -8, 11, ink) + C(28, -8, 5, cream) + B(-6, -70, 44, 10, org, 3) + B(2, -78, 24, 9, teal, 2) + B(-48, -28, 6, 7, yel, 2), 1.05));
  // deodars
  const deo = (x, b, h, c, d) => { let o = B(x - h * .025, b - h * .12, h * .05, h * .14, woodD), a = '', e = ''; for (let i = 0; i < 5; i++) { const t = b - h + i * h * .165, w = h * (.1 + i * .05), y = t + h * .25; a += `M${x} ${r1(t)}L${r1(x + w)} ${r1(y)}Q${r1(x + w * .5)} ${r1(y - h * .03)} ${x} ${r1(y + 1)}Q${r1(x - w * .5)} ${r1(y - h * .03)} ${r1(x - w)} ${r1(y)}Z`; e += `M${x} ${r1(t)}L${r1(x + w)} ${r1(y)}Q${r1(x + w * .5)} ${r1(y - h * .03)} ${x} ${r1(y + 1)}Z`; } return o + P(a, c) + P(e, d); };
  let df = ''; for (const [x, b, h] of [[262, 930, 100], [298, 938, 120], [334, 934, 96], [372, 936, 110], [502, 922, 110], [534, 930, 90], [862, 910, 130], [894, 918, 110]]) df += deo(x, b, h, g3, g4); s += g('Deodars', df);
  // kath-kuni house
  let kk = B(104, 968, 170, 92, stone); let ky = ''; for (let y = 974; y < 1056; y += 20) ky += rectP(104, y, 170, 8); kk += P(ky, wood) + P(parch(170, 1060, 38, 60), woodD) + B(84, 902, 210, 68, wood) + B(84, 962, 210, 9, woodD) + B(84, 902, 210, 7, woodD); let kb = '', kc = ''; for (let i = 0; i < 6; i++) { kb += parch(94 + i * 33, 944, 24, 34); } for (let x = 88; x < 292; x += 12) kc += rectP(x, 946, 5, 17); kk += P(kb, yel) + P(kc, '#A5633C') + P('M56 908L112 838H266L322 908Z', '#4D5C70') + P('M266 838L322 908H220L206 838Z', '#3A4759') + L('M100 856H278M86 874H292M70 892H308', '#6F8096', 3) + B(52, 904, 274, 8, woodD, 2) + P('M162 838L188 806L214 838Z', '#4D5C70') + B(184, 792, 8, 18, red);
  s += g('Kath-kuni house', kk);
  let df2 = ''; for (const [x, b, h] of [[22, 1110, 270], [84, 1126, 190], [846, 1120, 300], [778, 1130, 190], [900, 1130, 220]]) df2 += deo(x, b, h, g3, g4);
  let ap = ''; for (let i = 0; i < 16; i++) ap += P(petals(130 + R() * 160, 1076 + R() * 44, 7, 5, 3), i % 2 ? white : '#F7A9C4'); s += g('Deodars front', df2) + g('Wildflowers', ap);
  // ---- paraglider ----
  let pg = '', ln = ''; const cell = 11, P0 = t => { const a = (202 + t * 136) * Math.PI / 180; return [Math.cos(a) * 190, Math.sin(a) * 118 + 60]; }, P1 = t => { const a = (206 + t * 128) * Math.PI / 180; return [Math.cos(a) * 172, Math.sin(a) * 84 + 56]; };
  for (let i = 0; i < cell; i++) { const [a, b] = P0(i / cell), [c, d] = P0((i + 1) / cell), [e, f] = P1((i + 1) / cell), [h, j] = P1(i / cell); pg += P(`M${r1(a)} ${r1(b)}L${r1(c)} ${r1(d)}L${r1(e)} ${r1(f)}Q${r1((e + h) / 2)} ${r1((f + j) / 2 + 5)} ${r1(h)} ${r1(j)}Z`, [red, org, yel, cream, teal, navy, teal, cream, yel, org, red][i]); ln += `M${r1(h)} ${r1(j)}L0 168`; }
  const [ea, eb] = P1(1); ln += `M${r1(ea)} ${r1(eb)}L0 168`;
  pg = L(ln, navy, 1.6, 'opacity="0.7"') + pg + P('M-22 168C-26 190 -10 206 14 204L40 210L42 202L20 190L18 168Z', navy) + P('M-12 180C-14 160 -8 148 2 148C12 148 18 160 16 182Z', mag) + L('M-6 158L-16 140M10 158L18 140', mag, 7) + C(3, 138, 11, '#B5754A') + P('M-10 138C-10 120 16 120 16 136L10 134Z', yel) + L('M20 196L46 200', ink, 7) + P('M42 194h14v10h-14Z', red);
  s += g('Paraglider', at(654, 474, pg, .92, 8));
  s += g('Paraglider far', at(176, 470, pg, .3, -6));
  // Kullu shawl band
  let kb2 = B(0, 1122, 900, 80, ink) + B(0, 1122, 900, 7, red) + B(0, 1131, 900, 4, yel) + B(0, 1192, 900, 8, red), k1 = '', k2 = '', k3 = '', k4 = '';
  for (let i = 0; i <= 10; i++) { const x = i * 90, y = 1164, D = (r, cx = x) => { let d = ''; for (let q = -r; q <= r; q++) { const w = (r - Math.abs(q)) * 2 + 1; d += rectP(cx - w * 3, y + q * 6 - 3, w * 6, 6.2); } return d; }; (i % 2 ? (k1 += D(3)) : (k2 += D(3))); k3 += D(1); k4 += D(1, x + 45); k4 += rectP(x + 42, y - 24, 6, 8) + rectP(x + 42, y + 16, 6, 8); }
  s += g('Kullu shawl band', kb2 + P(k1, mag) + P(k2, org) + P(k3, yel) + P(k4, teal));
  s += title(450, 300, 'Manali', { font: 'Righteous', size: 222, fill: navy, layers: [[12, 12, yel], [8, 8, org], [4, 4, red]] });
  return s + hand(300, 410, 'pahaad calling!', red, 68, -6);
} });
