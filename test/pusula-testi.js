// Pusula hesabı: manyetik sapma (WMM2025), kıble açısı, güneş yönü ve kıble saati. Çalıştırma: node test/pusula-testi.js
const fs = require('fs'), path = require('path');
const oku = (f) => fs.readFileSync(path.join(__dirname, '..', 'src', 'js', f), 'utf8');
const { sapma, qibla, gunesKonum, kibleSaati, dayTimes, ALL } = eval(`(function(){${oku('20-sehir-hesap.js')}\n${oku('21-manyetik.js')};return{sapma,qibla,gunesKonum,kibleSaati,dayTimes,ALL}})()`);
let hata = 0;
const ok = (ad, x, y, t) => { const kotu = !(Math.abs(x - y) <= t); if (kotu) hata++; console.log(kotu ? 'HATA ' : 'tamam', ad, x.toFixed(2), '| beklenen', y); };
const T = Date.UTC(2026, 11, 26);
for (const [ad, a, b, d] of [['İstanbul', 41, 29, 6.09], ['Ankara', 39.9, 32.8, 6.17], ['Van', 38.5, 43.4, 6.06], ['Berlin', 52.5, 13.4, 5.21], ['New York', 40.7, -74, -12.46]]) ok('manyetik sapma ' + ad, sapma(a, b, T), d, 0.02);
const i = ALL.find((c) => c.n === 'İstanbul'), t = dayTimes(i, 2026, 12, 26), k = kibleSaati(i.lat, i.lng, t.gunes, t.aksam);
ok('kıble İstanbul', qibla(i.lat, i.lng), 151.6, 0.3);
ok('öğlen güneşin yönü (güney)', gunesKonum(i.lat, i.lng, t.ogle - 5 * 60000).az, 180, 1);
ok('kıble saatinde güneş kıblede', gunesKonum(i.lat, i.lng, k).az, qibla(i.lat, i.lng), 0.05);
console.log('İstanbul kıble saati', new Date(k + 3 * 3600000).toISOString().slice(11, 16));
// Güneş 28 Mayıs ve 16 Temmuz'da Kâbe'nin tam tepesindedir (27/28 Mayıs 12:18, 15/16 Temmuz 12:27, Mekke saati): o anda her yerde güneşin yönü kıbledir.
for (const [ad, ms] of [['28 Mayıs', Date.UTC(2026, 4, 28, 9, 18)], ['16 Temmuz', Date.UTC(2026, 6, 16, 9, 27)]]) ok('güneş Kâbe üstünde ' + ad, gunesKonum(i.lat, i.lng, ms).az, qibla(i.lat, i.lng), 0.6);
if (hata) process.exit(1);
