# Google Play – Veri güvenliği formu cevapları

1. **Uygulamanız gerekli kullanıcı veri türlerinden herhangi birini topluyor veya paylaşıyor mu?** → **Hayır**
   - Konum yalnızca cihazda işlenir ve cihazdan çıkmaz. Google'ın tanımına göre cihazdan dışarı gönderilmeyen veri "toplanmış" sayılmaz.
2. Bu cevapla form "Veri toplanmaz / Veri paylaşılmaz" olarak tamamlanır; aktarım sırasında şifreleme ve veri silme soruları sorulmaz.

## İzin beyanları (Uygulama içeriği bölümü)
| İzin | Neden |
|---|---|
| Yaklaşık konum (ACCESS_COARSE_LOCATION) | Namaz vakitleri ve kıble yönü; yalnızca uygulama açıkken |
| Bildirim (POST_NOTIFICATIONS) | Ezan ve ayet bildirimleri |
| Tam zamanlı alarm (SCHEDULE_EXACT_ALARM) | Ezan uyarısının tam vaktinde gelmesi; kullanıcı ayarlardan açar. Bu izin için Play'de beyan formu gerekmez (beyan yalnızca USE_EXACT_ALARM için istenir). |
| Açılışta çalışma (RECEIVE_BOOT_COMPLETED) | Telefon yeniden başlayınca planlı bildirimlerin korunması |
| Titreşim (VIBRATE) | Zikirmatik ve bildirimler |

Arka planda konum, mikrofon, depolama, diğer uygulamaların üzerinde gösterme izinleri derlemeden özellikle çıkarıldı.

## Diğer beyanlar
- Reklam: Yok
- Hedef kitle: 13+
- Haber uygulaması: Hayır
- Devlet uygulaması: Hayır
- Finansal özellikler: Yok (zekat hesabı yalnızca bilgilendirme amaçlı hesap makinesidir)
- Sağlık uygulaması: Hayır
