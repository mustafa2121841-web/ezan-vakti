# Ezan Vakti 2.1.0 – Güvenlik ve mağaza uyumluluk kontrolü

Tarih: 26 Aralık 2026

## Yapılan düzeltmeler

| Alan | Durum | Ne yapıldı |
|---|---|---|
| Uygulama içi tarayıcı (WebView) | Düzeltildi | Yalnızca uygulamanın kendi sayfası açılabilir; başka adrese gitme, dosya erişimi, açılır pencere, karışık içerik ve konum API'si kapatıldı. |
| Sayfa ↔ uygulama köprüsü | Düzeltildi | Gelen mesajlar doğrulanıyor; yalnızca `ev-` ile başlayan ayar anahtarları ve sınırlı boyutta veri saklanıyor. Dışarı açılan tek adresler sabit: gizlilik politikası ve harita araması. |
| İnternet erişimi | Uygun | Uygulama hiçbir sunucuya bağlanmaz; uzak yazı tipleri derlemeden çıkarılıyor. |
| İzinler (Android) | Uygun | Yalnızca yaklaşık konum, bildirim, tam zamanlı alarm, açılışta çalışma ve titreşim. Kesin konum, arka plan konumu, hareket tanıma, mikrofon, depolama, ekran üstü gösterme engellendi. Pusula Android'de algılayıcıları doğrudan okur, izin istemez. |
| Tam zamanlı alarm (Android 12+) | Eklendi | Bildirim ayarlarına "Ayarları aç" düğmesi; izin kullanıcı tarafından verilir (Play beyan formu gerekmez). |
| Hedef Android sürümü | Uygun | Expo 58 varsayılanı: derleme SDK 37, hedef SDK en az 36 (Google'ın 31 Ağustos 2026 şartı). |
| iOS SDK | Uygun | EAS "latest" imajı (Xcode 26 / iOS 26 SDK). |
| iOS gizlilik bildirimi (Privacy Manifest) | Tamamlandı | İzleme yok, toplanan veri yok; UserDefaults, dosya zaman damgası, açılış süresi ve disk alanı API gerekçeleri eklendi. |
| Şifreleme beyanı | Uygun | `ITSAppUsesNonExemptEncryption = false`. |
| Gizlilik politikası | Hazır | Güncel metin `docs/gizlilik-politikasi.html`; uygulamada "Gizlilik politikasının tamamı" düğmesi var. |
| Fotoğraf lisansları | Düzeltildi | Lisansı belirsiz 7 fotoğraf çıkarıldı (Ayasofya fotoğrafı bir haber ajansı arşivinden görünüyordu). Yalnızca CC BY 2.0 lisanslı Kâbe fotoğrafı kaldı; atıf uygulamada ve politikada. |
| Ayet doğruluğu | Denetlendi | 428 ayetin Arapçası tam Kur'an metninden alınıyor; her kesit kaynakla karşılaştırıldı. |
| Vakit doğruluğu | Denetlendi | Diyanet'in yayımladığı 12 günün 68 vaktinden 66'sı birebir, 2'si 1 dakika farklı (`npm test`). |
| İçerik uyarısı | Eklendi | Ayet ve hadis çevirilerinin resmî meal olmadığı, zekat hesabının bilgilendirme amaçlı olduğu uygulamada yazıyor. |
| İmza anahtarları | Düzeltildi | Depoda anahtar yok. Test anahtarı yaklaşımı kaldırıldı; mağaza derlemeleri Expo'nun güvenli anahtar deposunu kullanacak. |
| Gizli bilgiler | Uygun | Depoda şifre, anahtar veya token yok; `.gitignore` anahtar dosyalarını engelliyor. |

## Kalan riskler (karar senin)

1. **Apple 4.2 – asgari işlevsellik:** Arayüz uygulamanın içine gömülü bir web sayfası. İçerik çevrimdışı ve yerel bildirim, konum, pusula, titreşim, paylaşım gibi yerel özellikler kullanılıyor; bu yüzden reddedilme ihtimali düşük ama sıfır değil. İnceleme notu bunu açıklıyor.
2. **Ad çakışması:** Mağazalarda "Ezan Vakti" adlı başka uygulamalar var. Listeleme adı "Ezan Vakti: Kıble ve İmsakiye" olarak ayırt edici yapıldı.
3. **Dini içerik doğruluğu:** Hadis kaynakları, dualar, namaz rehberi ve kısa anlamlar yayından önce bir ilahiyatçıya kontrol ettirilmeli.
4. **Google Play kişisel hesap şartı:** 12 test kullanıcısıyla 14 gün kapalı test, ardından üretim erişimi başvurusu.
5. **Gizlilik politikası adresi** herkese açık olmalı: sayfayı paylaşım ayarından "herkese açık" yapmayı unutma.
