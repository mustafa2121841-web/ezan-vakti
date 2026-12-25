// src/ → src/appHtml.js (uygulamaya gömülen sayfa) ve dist/index.html (web sürümü). Çalıştırma: node build-html.js
const fs = require('fs');
const path = require('path');
const src = (...p) => path.join(__dirname, 'src', ...p);
const read = (...p) => fs.readFileSync(src(...p), 'utf8');
const b64 = (f) => fs.readFileSync(src('varlik', f)).toString('base64');

const icons = JSON.parse(read('varlik', 'simgeler.json'));
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0';
const face = (fam, f, w, range) =>
  `@font-face{font-family:"${fam}";font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${b64(f)}) format("woff2")${range ? `;unicode-range:${range}` : ''}}`;
const fonts = [
  face('Figtree', 'figtree-latin.woff2', '300 900', LATIN),
  face('Figtree', 'figtree-latin-ext.woff2', '300 900', EXT),
  face('Amiri', 'amiri-arabic.woff2', '400'),
].join('\n');

const js = fs.readdirSync(src('js')).filter((f) => f.endsWith('.js')).sort().map((f) => read('js', f)).join('\n');
const head = `const ICON=${JSON.stringify(icons)};\nconst KABE="data:image/jpeg;base64,${b64('kabe.jpg')}";\n`;
let html = read('sayfa.html')
  .replace('/*__FONT__*/', () => fonts)
  .replace('/*__CSS__*/', () => read('stil.css'))
  .replace('/*__KURAN__*/', () => read('kuran.json').replace(/</g, '\\u003c'))
  .replace('/*__JS__*/', () => head + js)
  .replace(/\{\{([a-z-]+)(?:\|([a-z ]+))?\}\}/g, (m, n, c) => {
    if (!icons[n]) throw new Error('Simge yok: ' + n);
    return `<svg class="i ${c || ''}" viewBox="0 0 256 256" aria-hidden="true">${icons[n]}</svg>`;
  });
const used = [...js.matchAll(/ico\("([a-z-]+)"/g)].map((m) => m[1]);
for (const n of used) if (!icons[n]) throw new Error('Simge yok: ' + n);

fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist', 'index.html'), html);
fs.writeFileSync(src('appHtml.js'), '// Bu dosya build-html.js ile üretildi; elle düzenlemeyin.\nexport const APP_HTML = ' + JSON.stringify(html).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + ';\n');
console.log('Hazır:', Math.round(Buffer.byteLength(html) / 1024), 'KB');
