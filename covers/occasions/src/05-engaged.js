// Engaged: a proposal under a tree full of fairy lights, on a starry night.
COVERS.push({ id: '05', slug: 'engaged', name: 'Engaged', bg: '#1B2246', svg() {
  const n0 = '#1B2246', n1 = '#232C5A', n2 = '#2E3A72', n3 = '#3B4A8A', moon = '#FFF2C8', bulb = '#FFE58A', pink = '#FF7FA8', pinkL = '#FFB3CB', cream = '#FFF6E6', grass = '#16324A', grassD = '#0F2436', grassL = '#1F4560', trunk = '#0E1830', leaf = '#24346A', leafL = '#2E4280', ink = '#0B1226', rose = '#E8456B', lant = '#FFB547';
  const R = rng(61);
  let s = B(0, 0, 900, 1200, n0);
  s += g('Night glow', C(640, 560, 420, n1) + C(640, 560, 300, n2) + C(640, 560, 190, n3));
  let st = ''; for (let i = 0; i < 70; i++) st += circ(R() * 900, R() * 760, .8 + R() * 1.8); s += P(st, cream, 'opacity="0.75"');
  s += g('Stars', star(110, 140, 9, cream, .35) + star(812, 190, 7, cream, .35) + star(520, 120, 6, cream, .35) + star(760, 420, 5, cream, .35));
  s += g('Moon', C(690, 520, 96, moon) + C(724, 498, 16, '#F3E0A6') + C(664, 552, 11, '#F3E0A6') + C(700, 576, 8, '#F3E0A6'));
  // hills
  s += g('Hills', P('M0 900C160 840 300 860 440 880C600 850 760 840 900 870V1200H0Z', grassL) + P('M0 960C200 920 420 950 900 920V1200H0Z', grass) + P('M0 1060C260 1030 560 1070 900 1040V1200H0Z', grassD));
  // tree with fairy lights
  let tr = P('M150 1000C160 900 150 800 120 720C100 660 60 620 0 600V560C70 576 120 620 150 670C160 600 150 520 120 460L140 450C176 520 186 600 178 680C210 620 260 590 320 580L324 600C266 612 220 650 200 720C186 800 192 900 206 1000Z', trunk);
  let cn = ''; for (const [x, y, r] of [[60, 470, 120], [180, 420, 130], [300, 470, 110], [110, 560, 110], [250, 560, 100], [-20, 560, 90], [360, 560, 70]]) cn += circ(x, y, r);
  tr += P(cn, leaf) + P((() => { let d = ''; for (const [x, y, r] of [[160, 380, 70], [40, 430, 60], [290, 420, 60]]) d += circ(x, y, r); return d; })(), leafL);
  let lb = '', lg = ''; for (let i = 0; i < 90; i++) { const a = R() * Math.PI * 2, rr = Math.sqrt(R()), x = 170 + Math.cos(a) * 210 * rr, y = 500 + Math.sin(a) * 140 * rr; lb += circ(x, y, 3.2); lg += circ(x, y, 9); }
  let dl = ''; for (const [x0, y0, x1, y1] of [[40, 560, 160, 640], [160, 640, 300, 600], [90, 470, 240, 520], [240, 520, 330, 460]]) dl += `M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 40} ${x1} ${y1}`;
  s += g('Fairy-light tree', tr + L(dl, '#2A3A66', 2) + P(lg, bulb, 'opacity="0.22"') + P(lb, bulb));
  // lantern path
  const lan = (x, y, k) => at(x, y, C(0, 0, 40, lant, 'opacity="0.18"') + B(-14, -22, 28, 40, lant, 6) + B(-18, -26, 36, 7, '#8A5A2A', 3) + B(-18, 16, 36, 6, '#8A5A2A', 3) + L('M0 -26V-38', '#8A5A2A', 3) + P('M0 -14C6 -6 6 4 0 8C-6 4 -6 -6 0 -14Z', cream), k);
  s += g('Lanterns', lan(300, 1060, 1.1) + lan(560, 1080, 1.2) + lan(770, 1040, .9) + lan(140, 1120, 1.3));
  let rp = ''; for (let i = 0; i < 30; i++) rp += leafP(250 + R() * 520, 1090 + R() * 90, 12, 5, R() * 360); s += P(rp, rose, 'opacity="0.85"');
  // ---- the proposal (silhouettes) ----
  const sil = '#0A1022';
  let pr = '';
  // standing figure: dress, hands to face
  pr += P('M590 1046L606 900C608 880 620 870 634 870H646C660 870 672 880 674 900L690 1046Z', sil) + C(640, 842, 22, sil) + P('M622 832C618 806 660 800 662 830C668 846 664 868 656 880L626 880C618 866 618 848 622 832Z', sil) + L('M618 900C604 880 612 860 628 856M662 900C676 880 668 860 652 856', sil, 11) + B(612, 1040, 16, 14, sil, 3) + B(650, 1040, 16, 14, sil, 3);
  // kneeling figure holding the ring up
  pr += C(470, 900, 21, sil) + P('M448 928C446 914 456 920 470 920C486 920 494 926 496 940L506 1000H440Z', sil) + P('M440 996H506L510 1024H470L468 1052H446L444 1024Z', sil) + P('M498 1000C520 1000 534 1010 540 1030L548 1054H526L520 1032C516 1024 508 1022 500 1022Z', sil);
  pr += L('M494 946C516 936 538 924 556 914', sil, 12) + B(552, 902, 20, 16, '#7A1638', 3) + `<circle cx="562" cy="896" r="7" fill="none" stroke="${bulb}" stroke-width="3"/>` + star(562, 886, 14, cream, .25) + C(562, 886, 26, bulb, 'opacity="0.18"');
  s += g('Proposal', pr);
  // floating hearts
  const heart = (x, y, k, c) => at(x, y, P('M0 10C-14 0 -22 -8 -22 -16C-22 -24 -12 -28 0 -18C12 -28 22 -24 22 -16C22 -8 14 0 0 10Z', c), k);
  s += g('Hearts', heart(600, 790, 1, pink) + heart(560, 740, .7, pinkL) + heart(640, 720, .55, pink) + heart(520, 690, .4, pinkL));
  s += title(450, 300, 'Engaged', { font: 'Lily Script One', size: 196, fill: cream, sh: pink, dx: 6, dy: 6 });
  return s + hand(610, 404, 'we said yes!', pinkL, 72, -7);
} });
