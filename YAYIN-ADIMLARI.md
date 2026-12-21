# Ezan Vakti: App Store ve Google Play'e yükleme

Bu proje Aralık 2026 şartlarına göre hazırlandı: Expo SDK 58, Google Play için Android 16 (API 36) hedefi, App Store için iOS 26 SDK'sı (Xcode 26). Derlemeyi Expo'nun bulut servisi EAS yapar; Mac ya da Android Studio gerekmez. Windows bilgisayar yeterli.

## 0. Yüklemeden önce son kontroller

- [ ] **Paket kimliği:** `app.json` içinde iOS ve Android için `com.mustafa.ezanvakti`. İlk yüklemeden sonra değiştirilemez; değiştireceksen şimdi değiştir.
- [ ] **Gizlilik politikası:** `store/gizlilik-politikasi.html` içine iletişim e-postanı yaz, dosyayı herkese açık bir adrese koy. Netlify'da Ezan Vakti sitenin yanına koyabilirsin (aşağıda).
- [ ] **Fotoğraflar:** Uygulamadaki her fotoğrafın kullanım hakkı sende olmalı. Kâbe fotoğrafı CC BY 2.0 lisanslı ve adı uygulamada yazıyor; diğerlerinin kaynağını doğrula. Değiştirmek için `src/photos.json` dosyasını düzenleyip `node build-html.js` çalıştır.
- [ ] **Ayet mealleri:** Türkçe karşılıkları Diyanet mealiyle karşılaştır (`src/ezan-vakti.src.html` içinde `AYAT` ve `SURELER` listeleri; değişiklikten sonra `node build-html.js`).

## 1. Bilgisayarda projeyi kur (bir kerelik)

1. **Node.js LTS** kur: nodejs.org
2. Masaüstünde **EzanVakti** adında bir klasör aç ve gönderdiğim dosyaları bu düzende yerleştir:

```
EzanVakti/
  App.js  app.json  eas.json  index.js  package.json  build-html.js
  assets/  icon.png  adaptive-icon.png  splash.png  notification-icon.png  ezan_uyari.wav
  src/     appHtml.js  ezan-vakti.src.html  photos.json
```

3. Klasörün içinde komut penceresini aç (klasörde adres çubuğuna `cmd` yazıp Enter) ve sırayla çalıştır:

```
npm install
npx expo install react react-native expo-status-bar expo-notifications expo-location expo-keep-awake react-native-webview react-native-safe-area-context @react-native-async-storage/async-storage
npx expo-doctor
```

`expo-doctor` sorun bulmazsa proje hazır. Bulursa çıktısını bana yapıştır.

4. Expo araçlarını kur ve giriş yap (expo.dev'de ücretsiz hesap):

```
npm install -g eas-cli
eas login
eas init
```

## 2. Google Play

**Hesap:** play.google.com/console, tek seferlik 25 $.

```
eas build -p android --profile production
```

Bitince `.aab` dosyasını indir. İmzalama anahtarını EAS oluşturur ve saklar.

Play Console'da:
1. **Uygulama oluştur:** Türkçe, Uygulama, Ücretsiz.
2. **Uygulama içeriği:** gizlilik politikası adresi; reklam yok; içerik derecelendirmesi; hedef kitle 13+; veri güvenliği (`store/veri-guvenligi-formu.md`). "Tam zamanlı alarm" izni sorulursa: *Kullanıcının seçtiği namaz vakitlerinde, tam vaktinde bildirim göstermek.*
3. **Mağaza girişi:** `store/magaza-metni.md`, `play-simge-512.png`, `one-cikan-gorsel-1024x500.png`, `android-` ile başlayan 5 ekran görüntüsü.
4. **Test → Kapalı test:** `.aab` dosyasını yükle, en az 12 test kullanıcısının Gmail adresini ekle, katılım bağlantısını onlara gönder.
5. Hesabın 13 Kasım 2023'ten sonra açılmış kişisel bir hesapsa: 12 kullanıcı 14 gün kesintisiz kayıtlı kaldıktan sonra **Üretim erişimi için başvur**. Onay gelince sürümü **Üretim**'e yükselt.

Gerçek telefonda önce denemek istersen: `eas build -p android --profile preview` sana telefona doğrudan kurulabilen bir APK bağlantısı verir.

## 3. App Store

**Hesap:** developer.apple.com/programs, yıllık 99 $. Onay birkaç gün sürebilir.

1. appstoreconnect.apple.com → **Uygulamalar** → **+** → **Yeni Uygulama**. Platform iOS; ad `store/app-store-metni.md` içinden; dil Türkçe; paket kimliği `com.mustafa.ezanvakti`; SKU `ezanvakti001`.
2. Derle ve gönder:

```
eas build -p ios --profile production
eas submit -p ios --latest
```

İlk derlemede Apple hesabınla giriş ister; sertifikaları kendisi oluşturur. "Push Notifications" yeteneği sorulursa **evet** de.

3. 10–30 dakika sonra derleme **TestFlight**'ta görünür. iPhone'a TestFlight uygulamasını indirip kendini dahili testçi olarak ekle ve dene.
4. App Store Connect'te `store/app-store-metni.md` içindeki metinleri, `iphone-` ile başlayan 6 ekran görüntüsünü, App Privacy cevabını ("veri toplanmaz"), yaş derecelendirmesi anketini ve inceleme notunu gir. Derlemeyi seç → **İncelemeye Gönder**.

İnceleme genellikle 1–3 gün sürer. Ret gelirse Apple'ın mesajını bana yapıştır.

## 4. Telefonda denenecekler (iki platformda da)

> Android'de bildirim sesi kanala bağlıdır. Uygulamanın eski bir sürümünü telefona kurduysan sesin değişmesi için uygulamayı silip yeniden kur.


- [ ] İlk açılışta konum izni isteniyor; izin verince üstte bulunduğun şehrin adı çıkıyor
- [ ] İlk açılışta bildirim izni isteniyor, **İzin Ver** sonrası Bildirimler ekranında "… bildirim planlandı" yazıyor
- [ ] **Deneme bildirimi gönder** → ekran kilitliyken çan sesiyle ayet bildirimi geliyor
- [ ] Bir sonraki ezan vaktinden **1 dakika önce** çan sesiyle bildirim geliyor (telefon sessizde değilken)
- [ ] Sabah / öğleden sonra / akşam ayetleri kilit ekranına kendiliğinden düşüyor
- [ ] Kıble → **Canlı pusulayı başlat**: telefon dönünce kadran dönüyor, Kâbe yönünde yeşil oluyor
- [ ] Zikirmatik titreşiyor
- [ ] Android geri tuşu: önce pencereyi kapatıyor, sonra Vakitler'e dönüyor, sonra çıkıyor
- [ ] Telefonu yeniden başlattıktan sonra bildirimler hâlâ geliyor

## Gizlilik politikasını Netlify'a koymak

Masaüstünde bir klasör aç; içine Ezan Vakti'nin `index.html` dosyasını ve `gizlilik-politikasi.html` dosyasını koy. Netlify'da sitenin **Deploys** sayfasına bu klasörü sürükle. Gizlilik adresin `https://SİTE-ADIN.netlify.app/gizlilik-politikasi.html` olur.

## Güncelleme yayınlamak

`app.json` içinde `"version"` değerini artır (şu an `1.1.0`), sonra:

```
eas build -p all --profile production
eas submit -p ios --latest
```

Android `.aab` dosyasını Play Console'da yeni sürüm olarak yükle.
