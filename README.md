# Ezan Vakti: telefon uygulaması

**Google Play ve App Store'da yayınlamak için `YAYIN-ADIMLARI.md` dosyasını izle.** Mağaza metinleri, görseller, gizlilik politikası ve form cevapları `store/` klasöründe.

Bu klasörde Ezan Vakti'nin iPhone ve Android sürümünün kodu var. Arayüz web sürümüyle aynı:

- **Vakitler:** Mekke ve dünyadan camilerin fotoğrafları arkada sırayla geçer; sonraki vakit, kalan süre, 6 vakit kutusu, yaklaşan dini gün ve günün ayeti.
- **İmsakiye:** 30 günlük vakit tablosu ve Ramazan imsakiyesi (sahur/iftar geri sayımı).
- **Kıble:** Kıble açısı, Kâbe'ye uzaklık ve canlı pusula.
- **Zikirmatik:** 7 zikir, hedef (33/99/100/sınırsız), tur sayısı, titreşim.
- **Daha:** Dini günler (kandiller, Ramazan, bayramlar), namaz sureleri (Arapça, okunuş, anlam), ayet ekranı, bildirimler, şehir, görünüm.

Telefon sürümünde bunlara ek olarak şunlar var:

- **Ezandan 1 dakika önce sesli uyarı.** Uygulamaya özel çan sesiyle (`assets/ezan_uyari.wav`); istersen bildirimin altında bir ayet de görünür.
- **Kilit ekranında ayet.** Günde üç kez (sabah, öğleden sonra, akşam) kendiliğinden gelir; 138 ayetlik koleksiyondan her seferinde farklı biri.
- **Canlı kıble pusulası.** Telefonu çevirdikçe ok döner; Kâbe yönüne gelince yeşil olur.
- **Otomatik konum.** İlk açılışta izin ister, sonra her açılışta konumu kendisi günceller. Listeden elle şehir seçilirse otomatik konum kapanır; Şehir → Konumumu otomatik bul ile yeniden açılır.
- **Zikirmatik titreşimi** ve **ayet ekranı açıkken ekranın kararmaması.**

## Kurulum ve mağazaya yükleme

Adım adım anlatım `YAYIN-ADIMLARI.md` dosyasında. Kısaca: dosyaları klasör düzenine yerleştir, `npm install` ve `npx expo install …` çalıştır, `eas build` ile derle.

## Bildirimleri denemek

1. **Daha → Bildirimler** ekranına gir. İlk açılışta telefon bildirim izni ister, **İzin Ver** de.
2. **Deneme bildirimi gönder**'e bas ve 5 saniye içinde ekranı kilitle. Ayet kilit ekranında görünür.
3. Hangi vakitlerde bildirim geleceğini ve sabah/akşam ayet saatlerini aynı sekmeden seç.

Bildirimler 7 gün ileriye planlanır; iPhone aynı anda en fazla 64 bildirim tuttuğu için sınır bu. Uygulamayı haftada bir açman yeterli. Unutursan son gün "uygulamayı bir kez açın" diye bir hatırlatma gelir.

## Bilmen gerekenler

- **Android'de bildirimin dakikasında gelmesi:** Android 12 ve sonrasında bildirimlerin tam dakikasında gelmesi için *Ayarlar → Uygulamalar → Ezan Vakti → Alarmlar ve hatırlatıcılar* iznini açman gerekebilir. Pil tasarrufu modu da bildirimleri birkaç dakika geciktirebilir.
- **Ezan sesi:** Bildirimler şimdilik telefonun varsayılan bildirim sesini çalar. Ezan sesi eklemek için kullanım hakkına sahip olduğun kısa bir ses dosyası gerekir (iPhone'da en fazla 30 saniye). Dosya `assets/ezan.wav` olarak eklenir ve `app.json`'daki `expo-notifications` eklentisine `"sounds": ["./assets/ezan.wav"]` satırı yazılır; istersen bunu birlikte yaparız.
- **Uygulama mağazası:** Mağazada yayınlamak için Apple Developer (yıllık 99 $) ya da Google Play Console (tek seferlik 25 $) hesabı gerekir. Ayrıntılar `YAYIN-ADIMLARI.md` dosyasında.
- **İnternet:** Uygulama tamamen internetsiz çalışır ve hiçbir sunucuya bağlanmaz; telefonun kendi yazı tipleri kullanılır.

## Arayüzü değiştirmek

Bütün arayüz `src/ezan-vakti.src.html` dosyasında, arka plan fotoğrafları da `src/photos.json` içinde. Birini değiştirdikten sonra şunu çalıştır:

```bash
node build-html.js
```

Bu komut ikisini birleştirip `src/appHtml.js` dosyasını yeniden üretir; uygulama bu dosyayı kullanır.

## Fotoğraflar hakkında

Kâbe fotoğrafı (Beyt-i Haram) Wikimedia Commons'tan, Nacizane'ye ait ve CC BY 2.0 lisanslı; uygulamada adı belirtiliyor. Diğer fotoğrafları sen ekledin. Uygulamayı mağazada yayınlayacaksan her fotoğrafın kullanım hakkına sahip olduğundan emin ol. Örneğin Ayasofya fotoğrafının dosya adı Anadolu Ajansı'nın görsel arşivini gösteriyor; bu tür fotoğraflar genellikle ücretli lisans ister.

## Ayetler hakkında

Ayetlerin Arapça metinleri Mushaf'tan alındı. Türkçe karşılıkları kısa anlam aktarımlarıdır, resmî bir meal değildir. Birebir Diyanet meali kullanmak istersen `src/ezan-vakti.src.html` içindeki `AYAT` listesinde `tr` alanlarını değiştirebilirsin. Listede şu an 30 ayet var; yenilerini aynı biçimde ekleyebilirsin.
