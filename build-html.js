// src/ezan-vakti.src.html + src/photos.json → src/appHtml.js (uygulamanın içine gömülen sayfa)
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'src');
let html = fs.readFileSync(path.join(dir, 'ezan-vakti.src.html'), 'utf8');
const photos = fs.readFileSync(path.join(dir, 'photos.json'), 'utf8');
html = html.replace('/*__PHOTOS__*/[]', () => photos);
// Uygulama internete bağlanmasın: uzak yazı tipi bağlantılarını kaldır.
html = html.replace(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '');
fs.writeFileSync(
  path.join(dir, 'appHtml.js'),
  '// Bu dosya build-html.js ile üretildi; elle düzenlemeyin.\nexport const APP_HTML = ' + JSON.stringify(html) + ';\n',
);
console.log('appHtml.js yazıldı:', Math.round(html.length / 1024), 'KB');
