// node build.js [id ...] [--png] [--cols=5] [--scale=.72]
// -> out/<id>-<slug>.svg (and .png with --png), out/sheet.png, out/manifest.json
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe', out = path.join(__dirname, 'out'), src = path.join(__dirname, 'src');
fs.mkdirSync(out, { recursive: true });
const COVERS = [];
eval(['../lib.js', '../india/lib.js'].map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n') + '\n' + fs.readdirSync(src).sort().map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n'));
const FONTS = ['Amita:wght@700', 'Kalam:wght@700', 'Arima:wght@700', 'Baloo Thambi 2:wght@700', 'Great Vibes', 'Playfair Display:ital,wght@1,500', 'Tillana:wght@800', 'Lily Script One', 'Lilita One', 'Caveat Brush'];
const links = FONTS.map(f => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${f.replace(/ /g, '+')}&display=block">`).join('');
const shot = (png, w, h, html) => {
  const f = png.replace(/\.png$/, '.html');
  fs.writeFileSync(f, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--screenshot=${png}`, `--window-size=${w},${h}`, '--virtual-time-budget=30000', 'file:///' + f.split(path.sep).join('/')], { stdio: 'ignore' });
  fs.unlinkSync(f);
};
const opt = (k, d) => +(process.argv.find(a => a.startsWith(`--${k}=`))?.split('=')[1] || d);
const ids = process.argv.slice(2).filter(a => !a.startsWith('--'));
const list = COVERS.filter(c => !ids.length || ids.includes(c.id));
const svgs = list.map(c => {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">${c.svg()}</svg>`;
  const bad = s.match(/.{0,80}(NaN|undefined).{0,40}/); if (bad) console.log('!! bad value in', c.slug, bad[0]);
  fs.writeFileSync(path.join(out, `${c.id}-${c.slug}.svg`), s);
  return s;
});
const head = `<!doctype html><meta charset="utf8">${links}<style>body{margin:0;background:#888}svg{display:block}</style>`;
if (process.argv.includes('--png')) list.forEach((c, i) => shot(path.join(out, `${c.id}-${c.slug}.png`), 900, 1200, head + svgs[i]));
const n = Math.min(opt('cols', 5), svgs.length), k = opt('scale', .72), cw = Math.round(900 * k), ch = Math.round(1200 * k), rows = Math.ceil(svgs.length / n);
shot(path.join(out, 'sheet.png'), n * (cw + 16), rows * (ch + 16), head + `<div style="display:grid;grid-template-columns:repeat(${n},${cw}px);gap:16px">` + svgs.map(s => s.replace('width="900" height="1200"', `width="${cw}" height="${ch}"`)).join('') + '</div>');
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(COVERS.map(c => ({ id: c.id, slug: c.slug, name: c.name, bg: c.bg })), null, 1));
console.log(list.map((c, i) => `${c.slug} ${(svgs[i].length / 1024).toFixed(0)}KB`).join(', '));
