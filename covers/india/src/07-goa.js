// North Goa: retro striped sunset, Fort Aguada lighthouse, palms and a scooter with a surfboard.
COVERS.push({ id: '07', slug: 'north-goa', name: 'North Goa', bg: '#F5447A', svg() {
  const p1 = '#F5447A', p2 = '#FB6670', p3 = '#FF8A62', p4 = '#FFB05C', p5 = '#FFD26B', sunC = '#FFF0B8', cream = '#FFF6E0', teal = '#0F8C94', tealD = '#0B5A6B', tealL = '#4CC4C0', ink = '#17324D', sand = '#FBD9A0', sandD = '#EDBE7C', lat = '#B8492F', latD = '#8E3324', yel = '#FFC928', white = '#FFFDF6';
  let s = B(0, 0, 900, 1200, p1);
  s += g('Sky', [[470, p2], [570, p3], [670, p4], [760, p5]].map(([y, c]) => P(`M0 ${y}C150 ${y - 26} 300 ${y + 22} 450 ${y}S750 ${y - 24} 900 ${y}V900H0Z`, c)).join(''));
  // sliced sun
  let sl = ''; for (const [y, h] of [[648, 5], [682, 8], [718, 11], [756, 14], [796, 18]]) sl += rectP(180, y, 540, h);
  s += g('Sun', clip('ga-sun', 'M218 700A232 232 0 0 1 682 700A232 232 0 0 1 618 860H282A232 232 0 0 1 218 700Z', B(210, 460, 480, 410, sunC) + P(sl, p4)));
  // Arabian sea
  let sea = B(0, 840, 900, 220, teal) + B(0, 840, 900, 8, tealL), gl = '';
  for (const [x, y, w] of [[330, 862, 240], [370, 880, 170], [300, 900, 260], [390, 920, 130], [340, 940, 200], [420, 958, 90]]) gl += `M${x} ${y}h${w}`;
  sea += L(gl, sunC, 6, 'opacity="0.9"') + L('M60 890h50M130 930h70M690 880h60M760 926h80M620 956h40M220 958h40', tealL, 4);
  s += g('Arabian Sea', sea);
  // headland, laterite bastion, lighthouse
  let hd = P('M540 852C580 832 600 800 650 790C720 776 800 760 910 752V880H520Z', tealD) + P('M590 852C640 830 690 826 760 820C820 816 870 806 910 804V880H570Z', '#14707A');
  hd += P('M636 806L644 742H910V806Z', lat) + B(640, 736, 270, 10, '#D8693F'); let cr = ''; for (let x = 646; x < 900; x += 30) cr += rectP(x, 720, 18, 18);
  let br = ''; for (let y = 756; y < 806; y += 12) for (let x = 650 + (y / 12 % 2) * 16; x < 900; x += 38) br += `M${x} ${y}h14`;
  hd += P(cr, lat) + L(br, latD, 2.5) + P('M636 806L640 774H910V806Z', latD, 'opacity="0.35"');
  hd += P('M736 742L744 590H808L816 742Z', white) + P('M784 742V590H808L816 742Z', '#E7D8D2') + P('M741.500 640L742.800 614H809.200L810.500 640ZM739 690L740.300 664H811.700L813 690Z', p1) + B(732, 580, 88, 12, ink, 2);
  hd += B(750, 536, 52, 44, sunC) + L('M750 538V580M767 536V580M785 536V580M802 538V580M750 558H802', ink, 3) + P('M742 538Q776 492 810 538Z', p1) + finial(776, 512, 30, ink) + P(parch(764, 742, 24, 40), ink);
  s += g('Fort Aguada and lighthouse', hd);
  s += g('Fishing boat', at(150, 890, P('M-70 -14C-40 2 40 2 78 -24C70 12 46 20 0 20C-46 20 -64 8 -70 -14Z', ink) + P('M-70 -14C-40 2 40 2 78 -24L75 -14C44 10 -42 10 -67 -6Z', yel) + L('M-10 -2V-66', ink, 4) + P('M-6 -64L34 -14H-6Z', cream), .9));
  // beach
  s += g('Beach', P('M0 1000C140 970 260 1010 420 996C580 980 720 1016 900 984V1200H0Z', cream) + P('M0 1014C140 986 260 1026 420 1010C580 996 720 1030 900 1000V1200H0Z', sand) + P('M0 1150C200 1120 420 1160 900 1126V1200H0Z', sandD));
  // palms
  const frond = (x, y, len, a, c) => { // feathered leaf
    const [tx, ty] = pol(x, y, len, a), dir = Math.cos(a * Math.PI / 180) >= 0 ? 1 : -1, cx = (x + tx) / 2, cy = (y + ty) / 2 - len * .3, n = 13, up = [], dn = [];
    const q = t => [(1 - t) * (1 - t) * x + 2 * t * (1 - t) * cx + t * t * tx, (1 - t) * (1 - t) * y + 2 * t * (1 - t) * cy + t * t * ty];
    for (let i = 0; i <= n; i++) up.push(q(i / n));
    let d = `M${r1(x)} ${r1(y)}`; up.forEach(p => d += `L${r1(p[0])} ${r1(p[1])}`);
    for (let i = n - 1; i > 0; i--) { const p = up[i], l = len * .24 * Math.sin(Math.PI * Math.min(1, i / n + .12)) + 8; d += `L${r1(p[0] + dir * l * .42)} ${r1(p[1] + l)}L${r1(up[i][0] - dir * 1)} ${r1(up[i][1] + 5)}`; }
    return P(d + 'Z', c);
  };
  const palm = (bx, by, tx, ty, k, c, hi) => {
    const w0 = 20 * k, w1 = 9 * k, mx = bx + (tx - bx) * .18, my = (by + ty) / 2;
    let o = P(`M${bx - w0} ${by}Q${mx - w1} ${my} ${tx - w1} ${ty}H${tx + w1}Q${mx + w0} ${my} ${bx + w0} ${by}Z`, c), rg = '';
    for (let i = 1; i < 16; i++) { const t = i / 16, u = 1 - t, X = u * u * bx + 2 * u * t * mx + t * t * tx, Y = u * u * by + 2 * u * t * my + t * t * ty, ww = (w0 + (w1 - w0) * t) * .8; rg += `M${r1(X - ww * .7)} ${r1(Y)}q${r1(ww * .7)} 6 ${r1(ww * 1.4)} 0`; }
    o += L(rg, hi, 2.5, 'opacity="0.7"');
    for (const [a, l] of [[-168, 200], [-20, 190], [158, 170], [24, 170]]) o += frond(tx, ty, l * k, a, tealD);
    for (const [a, l] of [[-142, 190], [-104, 130], [-58, 170], [186, 180], [-2, 180]]) o += frond(tx, ty, l * k, a, c);
    return o + C(tx - 10 * k, ty + 12 * k, 11 * k, '#8A4A2A') + C(tx + 12 * k, ty + 12 * k, 11 * k, '#A35C34') + C(tx, ty + 22 * k, 11 * k, '#8A4A2A');
  };
  s += g('Palms', palm(36, 1230, 160, 566, .94, ink, tealL) + palm(-16, 1240, 44, 720, .82, ink, tealL));
  // beach umbrella + lounger
  let um = E(40, 22, 130, 8, '#CF9B58') + L('M0 0L-34 -150', ink, 6) + P('M-130 -96C-120 -170 -40 -214 24 -176C64 -152 76 -110 62 -88C44 -104 20 -108 0 -102C-16 -114 -40 -116 -58 -108C-80 -118 -110 -114 -130 -96Z', cream) + P('M-58 -108C-60 -150 -54 -176 -38 -188C-84 -184 -124 -150 -130 -96C-110 -114 -80 -118 -58 -108ZM0 -102C2 -140 -10 -174 -38 -188C6 -190 70 -150 62 -88C44 -104 20 -108 0 -102Z', p1) + C(-38, -190, 6, yel);
  um += P('M-30 -8L96 -8L136 -62L146 -56L106 6H-30Z', tealL) + L('M-16 4V22M90 4V22', ink, 5);
  s += g('Beach umbrella', at(706, 1080, um, .92));
  // scooter with surfboard
  const wh = x => C(x, -28, 29, ink) + C(x, -28, 16, cream) + C(x, -28, 6, ink);
  let sc = E(134, 4, 160, 8, '#CF9B58') + at(96, -138, E(0, 0, 178, 22, p1) + P('M-76 -18H-46V18H-76ZM-34 -20H-24V20H-34Z', yel) + L('M-168 0H168', cream, 3), 1, -7);
  sc += wh(52) + wh(222) + P('M186 -160L200 -164L230 -30H216Z', ink);
  sc += P('M12 -46C6 -94 44 -114 92 -114C116 -114 124 -96 126 -66C127 -54 134 -48 144 -48H168C182 -48 188 -60 184 -78L172 -148Q172 -160 184 -160Q196 -160 199 -150L214 -80C220 -54 206 -28 184 -28H92C92 -78 30 -78 12 -46Z', yel) + P('M182 -36C186 -74 246 -76 256 -30C232 -48 206 -48 182 -36Z', yel) + P('M30 -86C44 -102 84 -104 104 -96C106 -84 106 -78 104 -72C84 -80 50 -84 30 -86Z', white) + B(128, -52, 54, 6, ink, 3);
  sc += P('M30 -112C40 -130 120 -130 134 -112L128 -104H38Z', '#8A4A2A') + L('M186 -158L176 -184L158 -180', ink, 6) + L('M176 -184L170 -206', ink, 3) + C(169, -210, 9, tealL) + C(200, -152, 13, ink) + C(203, -152, 9, sunC) + B(4, -78, 12, 9, p1, 3);
  s += g('Scooter', at(268, 1152, sc, 1.12));
  s += g('Starfish and shell', at(96, 1168, star(0, 0, 20, p2, .5), 1, 20) + C(800, 1160, 5, cream) + C(824, 1150, 4, cream) + C(640, 1172, 4, cream));
  s += txt(450, 138, 'NORTH', { font: 'Chango', size: 56, ls: 16, fill: yel });
  s += title(446, 384, 'Goa', { font: 'Chango', size: 292, fill: cream, layers: [[12, 12, tealD], [8, 8, tealD], [4, 4, teal]] });
  return s + hand(592, 482, 'susegad!', ink, 80, -7) + bird(404, 566, 1, p2) + bird(450, 594, .8, p2) + bird(362, 600, .7, p2);
} });
