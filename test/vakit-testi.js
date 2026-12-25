// Hesaplanan vakitleri Diyanet İşleri Başkanlığı'nın yayımladığı vakitlerle karşılaştırır. Çalıştırma: node test/vakit-testi.js
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', '20-sehir-hesap.js'), 'utf8');
const { dayTimes, ALL, KEYS, hhmm } = eval(`(function(){${src};return{dayTimes,ALL,KEYS,hhmm}})()`);
const RESMI = [
  ['İstanbul', 2026, 3, 1, '06:08 07:32 13:22 16:28 19:01 20:20'], ['İstanbul', 2026, 3, 19, '05:38 07:03 13:17 16:40 19:21 20:41'],
  ['İstanbul', 2026, 5, 22, '03:43 05:34 13:06 17:03 20:28 22:10'], ['İstanbul', 2026, 6, 21, '03:24 05:25 - - - -'],
  ['İstanbul', 2026, 9, 14, '05:09 06:36 13:05 16:36 19:23 20:45'], ['İstanbul', 2026, 10, 3, '05:31 06:55 12:58 16:14 18:51 20:10'],
  ['İstanbul', 2026, 11, 5, '06:06 07:32 12:53 15:37 18:03 19:24'], ['İstanbul', 2026, 12, 9, '06:38 08:10 13:01 15:22 17:43 19:09'],
  ['İstanbul', 2026, 12, 15, '06:42 08:15 13:04 15:23 17:43 19:10'], ['İstanbul', 2026, 12, 25, '06:48 08:20 13:09 15:27 17:48 19:14'],
  ['Ankara', 2026, 12, 25, '06:31 08:01 12:53 15:15 17:36 19:01'], ['Ardahan', 2026, 12, 20, '05:51 07:23 12:12 14:29 16:50 18:17'],
];
let ok = 0, n = 0, max = 0;
for (const [s, y, m, d, r] of RESMI) {
  const t = dayTimes(ALL.find((c) => c.n === s), y, m, d);
  r.split(' ').forEach((x, i) => {
    if (x === '-') return;
    const v = hhmm(t[KEYS[i]], t._off), dk = (h) => +h.slice(0, 2) * 60 + +h.slice(3), f = Math.abs(dk(v) - dk(x));
    n++; if (!f) ok++; else console.log(`${s} ${d}.${m}.${y} ${KEYS[i]}: hesap ${v}, resmî ${x}`); max = Math.max(max, f);
  });
}
console.log(`${n} vaktin ${ok} tanesi birebir, en büyük fark ${max} dakika`);
process.exit(max > 1 ? 1 : 0);
