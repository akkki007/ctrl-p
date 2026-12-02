// Jaisalmer: a camel caravan crossing the Sam dunes below the Golden Fort.
COVERS.push({ id: '11', slug: 'jaisalmer', name: 'Jaisalmer', bg: '#FFD05A', svg() {
  const sky = '#FFD05A', sky2 = '#FFDF85', sunC = '#FFF6DA', maroon = '#7C1F3A', mar2 = '#A32F4A', hon = '#E9A044', honD = '#C5742A', honL = '#F7BF66', dk = '#7E421C', d1 = '#F6B24D', d2 = '#E98F36', d3 = '#D87429', d4 = '#FFC869', d5 = '#B9571F', d6 = '#F9BD5C', camel = '#A9622E', camD = '#834721', camL = '#C47E42', teal = '#0E7C7B', pink = '#E8447F', cream = '#FFF4DC', ink = '#4A1E1B';
  let s = B(0, 0, 900, 1200, sky);
  s += g('Sun', C(450, 560, 330, sky2) + C(450, 560, 236, sunC));
  // Sonar Quila
  let f = P('M-20 800C70 770 110 712 170 690H730C790 712 830 770 920 800V860H-20Z', honD) + P('M-20 800C70 770 110 712 170 690H420C340 740 300 800 280 860H-20Z', hon);
  const bas = (x, w, t, b) => { // rounded bastion
    let o = P(`M${x - w / 2} ${b}L${x - w * .42} ${t}H${x + w * .42}L${x + w / 2} ${b}Z`, hon) + P(`M${x + w * .12} ${b}V${t}H${x + w * .42}L${x + w / 2} ${b}Z`, honD) + P(`M${x - w / 2} ${b}L${x - w * .42} ${t}H${x - w * .26}L${x - w * .3} ${b}Z`, honL), c = '', l = '';
    for (let k = 0; k < 5; k++) c += parch(x - w * .42 + k * w * .168, t + 2, w * .15, 18);
    for (let y = t + 18; y < b - 8; y += 16) l += `M${r1(x - w * .42)} ${y}Q${x} ${y + 7} ${r1(x + w * .42)} ${y}`;
    return o + P(c, hon) + L(l, dk, 1.6, 'opacity="0.3"');
  };
  const hav = (x, t, w, b, n) => { // carved haveli block
    let o = B(x, t, w, b - t, honL) + B(x + w * .8, t, w * .2, b - t, hon) + B(x - 4, t - 6, w + 8, 8, d4), d = '', e = '';
    for (let y = t + 14; y < b - 26; y += 40) { for (let i = 0; i < n; i++) d += parch(x + 8 + i * (w - 12) / n, y + 24, (w - 12) / n - 8, 22); e += rectP(x, y + 28, w, 3); }
    return o + P(d, dk) + P(e, honD);
  };
  const chh = (x, b, w) => { let o = ''; for (const k of [-.42, -.1, .3]) o += B(x + k * w, b - w * .46, w * .1, w * .46, honD); return o + B(x - w * .6, b - w * .54, w * 1.2, w * .1, d4) + P(semi(x, b - w * .52, w * .96, w * .46), hon) + finial(x, b - w * .96, w * .46, dk); };
  f += hav(262, 560, 74, 700, 2) + hav(330, 520, 90, 700, 3) + hav(414, 480, 84, 700, 3) + hav(492, 530, 92, 700, 3) + hav(578, 566, 64, 700, 2);
  // Jain temple shikharas
  const shik = (x, b, w, h) => P(`M${x - w / 2} ${b}V${b - h * .2}C${x - w * .46} ${b - h * .6} ${x - w * .2} ${b - h * .85} ${x} ${b - h}C${x + w * .2} ${b - h * .85} ${x + w * .46} ${b - h * .6} ${x + w / 2} ${b - h * .2}V${b}Z`, honL) + P(`M${x + w * .1} ${b}C${x + w * .16} ${b - h * .5} ${x + w * .1} ${b - h * .8} ${x} ${b - h}C${x + w * .2} ${b - h * .85} ${x + w * .46} ${b - h * .6} ${x + w / 2} ${b - h * .2}V${b}Z`, honD) + finial(x, b - h + 2, 24, dk) + P(`M${x} ${b - h - 22}l22 7l-22 7Z`, mar2);
  f += shik(228, 700, 62, 120) + shik(674, 700, 56, 108) + chh(299, 554, 34) + chh(375, 514, 40) + chh(436, 474, 26) + chh(476, 474, 26) + chh(538, 524, 40) + chh(610, 560, 32);
  for (const x of [358, 526]) f += P(`M${x - 4} 602h40v6l-8 10h-24l-8 -10Z`, honD) + B(x, 572, 32, 32, d4) + P(parch(x + 8, 602, 16, 24), maroon) + P(semi(x + 16, 574, 42, 16), hon);
  f += B(140, 690, 620, 70, hon); for (const [x, w] of [[160, 78], [246, 84], [336, 80], [424, 88], [516, 82], [604, 84], [692, 80], [764, 70]]) f += bas(x, w, 682 + Math.abs(x - 450) * .03, 786 + Math.abs(x - 450) * .05);
  s += g('Sonar Quila', f);
  // dunes
  s += g('Dunes', P('M-10 800C160 760 300 790 470 806C640 820 780 780 910 790V1210H-10Z', d4) + P('M-10 800C160 760 300 790 470 806C360 830 200 850 -10 880Z', d6) +
    P('M-10 900C150 850 300 800 470 806C600 812 720 860 910 830V1210H-10Z', d1) + P('M470 806C600 812 720 860 910 830V960C760 960 640 900 560 858C530 838 500 820 470 806Z', d2) +
    P('M-10 960C180 960 330 1000 520 960C660 930 760 930 910 900V1210H-10Z', d6) + P('M520 960C660 930 760 930 910 900V1210H780C760 1120 660 1040 520 960Z', d2) +
    P('M-10 1080C160 1050 330 1060 470 1110C560 1142 660 1170 760 1210H-10Z', d3) + P('M-10 1080C160 1050 330 1060 470 1110C380 1120 260 1150 180 1210H-10Z', d1));
  s += L('M40 932C150 918 250 926 340 944M90 958C170 950 240 960 300 972M620 870C690 890 760 900 850 894M640 1010C700 1060 740 1110 752 1160M690 990C760 1040 800 1100 816 1170M60 1130C120 1112 180 1108 250 1112M300 1150C380 1140 460 1150 540 1176', d5, 3, 'opacity="0.35"');
  // camel (feet at y = 0)
  const cam = (cloth, band, turban, kurta) => {
    let o = P('M30 -90L48 -86L40 -48L52 -6L60 0H40L28 -48ZM-72 -96L-50 -88L-40 -46L-50 -4L-44 0H-62L-56 -46Z', camD);
    o += L('M-76 -112C-90 -100 -90 -84 -86 -70', camD, 5) + P('M-92 -74h12l-5 22Z', ink);
    o += P('M-78 -112C-72 -132 -52 -136 -42 -140C-34 -170 -4 -172 8 -140C24 -136 40 -134 52 -126C70 -114 82 -116 88 -134C94 -152 90 -174 100 -186C108 -194 120 -196 130 -192L152 -182C158 -178 156 -169 148 -167L126 -163C118 -158 120 -140 115 -122C108 -92 84 -76 56 -76C30 -66 -30 -66 -58 -80C-74 -86 -82 -98 -78 -112Z', camel);
    o += P('M56 -76C84 -76 108 -92 115 -122C118 -134 118 -150 122 -160C112 -156 108 -140 104 -124C96 -104 76 -90 46 -88C10 -80 -40 -82 -70 -92C-66 -84 -62 -82 -58 -80C-30 -66 30 -66 56 -76Z', camD) + P('M44 -90L66 -88L60 -48L66 -4L74 0H54L48 -48ZM-76 -102L-48 -84L-56 -46L-66 -4L-58 0H-78L-72 -46Z', camel);
    o += P('M104 -190l-6 -12l14 6Z', camD) + C(124, -183, 2.6, ink) + L('M146 -172L134 -172', ink, 2) + L('M140 -190L132 -164M128 -192L120 -164', cloth, 4) + L('M134 -166C120 -140 60 -150 22 -164', band, 2.5);
    // decorated saddle
    o += P('M-54 -136C-40 -178 8 -180 22 -136L30 -92Q-16 -76 -64 -92Z', cloth) + P('M-57 -122Q-16 -108 25 -122L27 -112Q-16 -96 -60 -112Z', band) + P((() => { let d = ''; for (let k = 0; k < 6; k++) d += `M${-52 + k * 14} -101l5 -6l5 6l-5 6Z`; return d; })(), cream);
    let ts = ''; for (let k = 0; k < 8; k++) ts += `M${-60 + k * 12.5} ${r1(-90 + Math.sin(k / 7 * Math.PI) * 7)}v12`; o += L(ts, band, 4);
    o += C(98, -118, 6, pink) + C(108, -132, 6, band) + C(86, -106, 6, teal) + L('M112 -144Q108 -112 74 -100', cream, 2.5) + P('M108 -120l7 16h-14Z', band);
    // rider
    o += P('M-34 -152C-34 -186 -26 -206 -12 -206C2 -206 10 -186 12 -152Q-10 -142 -34 -152Z', kurta) + P('M0 -158L26 -130L34 -134L14 -166Z', kurta) + L('M-4 -190L24 -162', kurta, 9) + C(27, -160, 5, '#8A4F2B') + C(-10, -218, 12, '#8A4F2B') + P('M-28 -222C-30 -244 6 -248 8 -224C10 -218 -2 -224 -10 -224C-18 -224 -24 -216 -28 -222Z', turban) + P('M-26 -224C-38 -216 -40 -200 -36 -188C-30 -198 -24 -208 -18 -216Z', turban) + L('M-24 -230Q-8 -238 6 -228', cream, 2, 'opacity="0.7"');
    return o;
  };
  const shadow = k => P('M-70 0L70 0L-120 44L-330 40Z', d5, 'opacity="0.32"');
  s += g('Caravan', at(716, 922, shadow() + cam(teal, '#FFC93C', pink, cream), .62) + at(512, 1010, shadow() + cam(pink, '#FFC93C', '#FFD23F', cream), .88) + at(236, 1122, shadow() + cam(maroon, '#FFC93C', '#E5352B', cream), 1.28));
  // mirror-work toran
  let to = B(0, 0, 900, 34, maroon) + B(0, 34, 900, 6, cream), mr = '', mi = '', tg = '';
  for (let i = 0; i < 13; i++) { const x = i * 75, c = [pink, teal, mar2][i % 3]; mr += circ(x + 37.5, 17, 9); mi += circ(x + 37.5, 17, 5); to += P(`M${x - 34} 40H${x + 34}V66L${x} 108L${x - 34} 66Z`, c) + P(`M${x - 22} 40H${x + 22}V62L${x} 90L${x - 22} 62Z`, '#FFC93C') + P(petals(x, 58, 14, 8, 5), c) + C(x, 58, 4.5, cream); tg += `M${x} 108v20`; to += C(x, 112, 7, '#E5352B'); }
  s += g('Toran', to + P(mr, '#FFC93C') + P(mi, cream) + L(tg, '#E5352B', 5));
  s += title(450, 284, 'Jaisalmer', { font: 'Ribeye', size: 148, fill: maroon, sh: cream, dx: 6, dy: 6 });
  return s + hand(640, 386, 'ram ram sa!', teal, 70, -6) + bird(196, 440, 1.1, maroon) + bird(240, 466, .8, maroon) + bird(158, 474, .7, maroon);
} });
