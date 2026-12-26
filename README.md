# Ezan Vakti 2.0

iPhone ve Android için namaz vakitleri uygulaması. İnternet, hesap ve reklam gerektirmez. Mağazaya yükleme adımları `YAYIN-ADIMLARI.md` dosyasında, mağaza metinleri ve görselleri `store/` klasöründedir.

## Bölümler

- **Vakitler:** Üstte o anki gerçek gökyüzü (güneşin yüksekliğine göre renk, güneşin ve ayın yolu, ayın evresi, Ramazan ve kandil gecelerinde mahya), sonraki vakte geri sayım, altı vakit, kılınan namazları işaretleme, kerahat uyarısı.
- **Kur'an:** 114 surenin tam Arapça metni, cüz ve sayfa bilgisi, kaldığın yeri kendiliğinden hatırlama, yazı boyutu.
- **Kıble, zikirmatik, namaz tesbihatı, namaz takibi, kaza takibi, hatim, kerahat ve nafile vakitleri.**
- **Okuma:** 428 ayet, 15 sure, 29 dua, 99 isim, 30 hadis, namaz rehberi, ayet ekranı.
- **Takvim ve hesap:** İmsakiye, dini günler, tarih çevirici, ajanda, zekat.
- **Bildirimler:** Vakitten 0–30 dakika önce sesli uyarı, kilit ekranında günde üç ayet, Cuma ve dini gün hatırlatmaları.

## Kod düzeni

| Yer | İçerik |
|---|---|
| `App.js` | Telefon kabuğu: bildirim, konum, pusula, titreşim, paylaşım |
| `src/sayfa.html`, `src/stil.css` | Ekranların yapısı ve görünümü |
| `src/js/` | Veriler, vakit hesabı, gökyüzü çizimi, ekranların işleyişi |
| `src/kuran.json` | Kur'an metni (quranenc.com) |
| `veri/` | Ayet ve metin listelerini üreten, Arapçayı tam metinle doğrulayan betikler |
| `test/vakit-testi.js` | Hesabı Diyanet'in yayımladığı vakitlerle karşılaştırır (`npm test`) |

`src/` içinde bir şey değişince `node build-html.js` çalıştırılır; `src/appHtml.js` (uygulama) ve `dist/index.html` (web sürümü) yeniden oluşur.

## Kaynaklar ve lisanslar

- Kur'an metni: The Noble Qur'an Encyclopedia, quranenc.com (metin değiştirilmeden, kaynak gösterilerek).
- Kâbe fotoğrafı: Nacizane, Wikimedia Commons, CC BY 2.0 (kırpılmıştır).
- Manyetik sapma: Dünya Manyetik Modeli WMM 2025, NOAA/NCEI ve BGS (kamu malı).
- Simgeler: Phosphor (MIT). Yazı tipleri: Figtree, Amiri (SIL OFL 1.1).
- Ayet ve hadislerin Türkçesi kısa anlam aktarımıdır, resmî bir meal değildir.
