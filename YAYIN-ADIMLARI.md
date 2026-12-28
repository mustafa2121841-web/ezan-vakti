# Ezan Vakti: App Store ve Google Play'e yükleme

Derlemeyi Expo'nun bulut servisi yapar; Mac ya da Android Studio gerekmez. Proje GitHub'daki `ezan-vakti` deposundan derlenir.

## 0. Önce

- [ ] **Gizlilik politikası** sayfası herkese açık olmalı. Sayfayı açıp paylaşım ayarından herkese açık yap; mağazalar bu adresi açabilmeli.
- [ ] Hadis kaynaklarını, dua ve ayetlerin Türkçesini ve namaz rehberini bir din görevlisine okut.

## 1. Derleme

1. expo.dev → **aslan202s-team** → **ezan-vakti** → **Build from GitHub**.
2. Platform: Android. Git ref: `main`. Build profile: `production`. **Confirm**.
3. Bitince **Build artifact → Download** ile `.aab` dosyasını indir.

Kendi Android telefonunda denemek için profile alanına `preview` yaz; doğrudan kurulabilen bir APK çıkar.

## 2. Google Play

Hesap: play.google.com/console, bir kerelik 25 $. Yeni kişisel hesapta Google kimlik belgesi ve gerçek bir Android telefon (Android 10+, root'suz) ister: telefona **Play Console** uygulaması kurulup hesap sahibinin Google hesabıyla doğrulama yapılır.

1. **Uygulama oluştur:** ad `Ezan Vakti: Kıble ve İmsakiye`, Türkçe, Uygulama, Ücretsiz.
2. **Uygulama içeriği:** cevaplar `store/veri-guvenligi-formu.md` dosyasında.
3. **Mağaza girişi:** metinler `store/magaza-metni.md`; görseller `play-simge-512.png`, `one-cikan-gorsel-1024x500.png` ve `ekran-goruntuleri-android/` (8 adet).
4. **Test → Kapalı test → Yeni sürüm:** Play Uygulama İmzalama'yı kabul et, `.aab` dosyasını yükle, en az 12 test kullanıcısı ekle.
5. Kişisel hesapta 12 kullanıcı 14 gün **kesintisiz** kayıtlı kaldıktan sonra **Üretim erişimi için başvur**. Ayrılan olursa sayı düşer; 15-20 kişi eklemek güvenlidir. Google'ın cevabı genellikle 7 gün içinde gelir.

## 3. App Store

Hesap: developer.apple.com/programs, yıllık 99 $.

1. appstoreconnect.apple.com → **Uygulamalar → + → Yeni Uygulama:** iOS, Türkçe, paket kimliği `com.mustafa.ezanvakti`, SKU `ezanvakti001`.
2. Bilgisayarda proje klasöründe bir kez `eas build -p ios --profile production` çalıştır. Apple hesabınla girişi sen yaparsın; sertifikaları Expo oluşturur. Bildirim yeteneği sorulursa evet de.
3. `eas submit -p ios --latest` derlemeyi TestFlight'a gönderir. iPhone'unda TestFlight ile dene.
4. `store/app-store-metni.md` içindeki metinleri, `ekran-goruntuleri-ios/` içindeki 8 görseli, gizlilik cevabını ve inceleme notunu gir → **İncelemeye Gönder**.

## 4. Telefonda denenecekler

- [ ] İlk açılışta konum ve bildirim izni isteniyor; üstte şehrin adı çıkıyor
- [ ] Gökyüzü ekranın en üstüne, saatin arkasına kadar uzanıyor
- [ ] Bildirimler → **Deneme bildirimi gönder**: ekran kilitliyken ses ve ayet geliyor
- [ ] Bir sonraki vakitten önce, seçilen dakikada sesli bildirim geliyor
- [ ] Sabah, öğleden sonra ve akşam ayetleri kendiliğinden geliyor
- [ ] Kıble → **Pusulayı başlat**: "sağa / sola dönün" yönlendirmesi çalışıyor; kıble hizasında telefon titriyor ve Kâbe fotoğrafı beliriyor
- [ ] Kur'an'da bir sure açılıyor; uygulama kapanıp açılınca kaldığın yer duruyor
- [ ] Namaz işaretleri, zikir ve hatim kayıtları uygulama kapanınca kaybolmuyor
- [ ] Android geri tuşu bir önceki ekrana dönüyor, ana ekranda uygulamadan çıkıyor
- [ ] Telefon yeniden başlatılınca bildirimler gelmeye devam ediyor

## Güncelleme yayınlamak

`app.json` içindeki `version` değerini artır, yeniden derle ve mağazaya yeni sürüm olarak yükle.
