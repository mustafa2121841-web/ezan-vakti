// Android pusulası: ivmeölçer ve manyetik algılayıcıdan telefonun üst kenarının baktığı yön (manyetik kuzeyden derece).
// Android'in SensorManager.getRotationMatrix + getOrientation hesabıyla aynıdır; telefon eğik tutulsa da çalışır. Konum izni gerekmez.
function yonHesapla(a, m) {
  // doğu = manyetik × yukarı, kuzey = yukarı × doğu
  let ex = m.y * a.z - m.z * a.y, ey = m.z * a.x - m.x * a.z, ez = m.x * a.y - m.y * a.x;
  const e = Math.hypot(ex, ey, ez), g = Math.hypot(a.x, a.y, a.z);
  if (!(e > 1e-6) || !(g > 0.1)) return null; // serbest düşüş ya da manyetik kutup
  ex /= e; ey /= e; ez /= e;
  const ny = (a.z * ex - a.x * ez) / g;
  return ((Math.atan2(ey, ny) * 180) / Math.PI + 360) % 360;
}
// Yerin manyetik alanı 25-65 µT'dır; dışındaysa yakında metal ya da mıknatıs vardır.
function alanDogal(m) {
  const b = Math.hypot(m.x, m.y, m.z);
  return b > 20 && b < 75;
}
// Titremeyi azaltmak için ölçümleri yumuşat
function yumusat(once, yeni, k) {
  return once ? { x: once.x + k * (yeni.x - once.x), y: once.y + k * (yeni.y - once.y), z: once.z + k * (yeni.z - once.z) } : { x: yeni.x, y: yeni.y, z: yeni.z };
}
module.exports = { yonHesapla, alanDogal, yumusat };
