import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Linking, Platform, Share, StyleSheet, Vibration, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, initialWindowMetrics, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import * as Notifications from 'expo-notifications';
import * as Location from 'expo-location';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP_HTML } from './src/appHtml';
import { yonHesapla, alanDogal, yumusat } from './src/yon';

const PRIVACY_URL = 'https://claude.ai/artifact/EM7ZAazbNcWadAa5etWPrW';

const BG = '#0c1428';
const STORE_PREFIX = 'ev-';

// Uygulama açıkken gelen bildirimler de banner olarak görünsün.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, // eski SDK'lar için
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Android: kilit ekranında içeriğin tamamen görünmesi için PUBLIC görünürlük.
const ALERT_SOUND = 'ezan_uyari.wav'; // assets/ezan_uyari.wav, app.json'da expo-notifications "sounds" ile pakete eklenir

// Android: kanal sesi sonradan değiştirilemez; bu yüzden sesli ve sessiz ezan için ayrı kanallar var.
// Kilit ekranında içeriğin tamamen görünmesi için PUBLIC görünürlük.
async function setupAndroidChannels() {
  if (Platform.OS !== 'android') return;
  await Notifications.deleteNotificationChannelAsync('ezan').catch(() => {});
  await Notifications.setNotificationChannelAsync('ezan_ses', {
    name: 'Ezan uyarısı (sesli)',
    importance: Notifications.AndroidImportance.MAX,
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    sound: ALERT_SOUND,
    vibrationPattern: [0, 400, 250, 400],
    bypassDnd: false,
  });
  await Notifications.setNotificationChannelAsync('ezan_sessiz', {
    name: 'Ezan uyarısı (sessiz)',
    importance: Notifications.AndroidImportance.HIGH,
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    sound: null,
    vibrationPattern: [0, 250],
  });
  await Notifications.setNotificationChannelAsync('ayet', {
    name: 'Ayetler',
    importance: Notifications.AndroidImportance.DEFAULT,
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    sound: 'default',
  });
}

async function ensurePermission() {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowSound: true, allowBadge: false },
  });
  return asked.granted;
}

const dateTrigger = (ms, channelId) => ({
  type: Notifications.SchedulableTriggerInputTypes.DATE,
  date: new Date(ms),
  channelId,
});

// Kayıtlı ayarlar sayfanın içine, ilk satırlara yazılır; böylece sayfa açılır açılmaz hazırdır.
const safeJson = (v) =>
  JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const insets = useSafeAreaInsets();
  const webRef = useRef(null);
  const headingSub = useRef(null);
  const lastHeading = useRef(0);
  const headingNo = useRef(0);
  const headingTimer = useRef(0);

  // Uygulama kapanırken pusula aboneliğini bırak.
  useEffect(() => () => {
    clearTimeout(headingTimer.current);
    headingSub.current?.remove();
  }, []);
  const [initialStore, setInitialStore] = useState(null);

  // Ayarları (şehir, bildirim tercihleri) WebView açılmadan önce yükle.
  useEffect(() => {
    (async () => {
      try {
        const keys = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(STORE_PREFIX));
        const pairs = await AsyncStorage.multiGet(keys);
        setInitialStore(Object.fromEntries(pairs));
      } catch {
        setInitialStore({});
      }
      setupAndroidChannels().catch(() => {});
    })();
  }, []);

  const callWeb = useCallback((js) => {
    webRef.current?.injectJavaScript(`${js};true;`);
  }, []);

  // Android geri tuşu: kararı sayfa verir (pencereyi kapat / ana sekmeye dön / çık).
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!webRef.current) return false;
      callWeb('window.__evBack && window.__evBack()');
      return true;
    });
    return () => sub.remove();
  }, [callWeb]);

  const onMessage = useCallback(
    async (event) => {
      let msg;
      try {
        msg = JSON.parse(event.nativeEvent.data);
      } catch {
        return;
      }

      if (!msg || typeof msg.type !== 'string') return;

      switch (msg.type) {
        case 'store':
          // Yalnızca uygulamanın kendi ayar anahtarları (ev-…) ve makul boyutta değerler saklanır.
          if (typeof msg.key !== 'string' || !/^ev-[a-z0-9-]{1,40}$/.test(msg.key)) break;
          AsyncStorage.setItem(msg.key, String(msg.value).slice(0, 200000)).catch(() => {});
          break;

        case 'openPolicy':
          // Yalnızca sabit gizlilik politikası adresi açılır; sayfa başka bir adres veremez.
          Linking.openURL(PRIVACY_URL).catch(() => {});
          break;

        case 'appSettings':
          // Android 12+: "Alarmlar ve hatırlatıcılar" izni uygulama ayarlarından açılır (bildirimlerin tam vaktinde gelmesi için).
          Linking.openSettings().catch(() => {});
          break;

        case 'schedule': {
          // Web tarafı önümüzdeki 7 günün ezan + ayet bildirimlerini hesaplayıp gönderir (en fazla 60; iOS sınırı 64).
          try {
            if (!(await ensurePermission())) {
              callWeb(`window.__evScheduleFailed(${JSON.stringify('Telefon ayarlarından Ezan Vakti için bildirimlere izin verin.')})`);
              return;
            }
            await Notifications.cancelAllScheduledNotificationsAsync();
            const now = Date.now();
            let count = 0;
            let until = now;
            for (const it of msg.items || []) {
              if (it.at <= now) continue;
              // iOS sesi bildirimin içinden, Android sesi kanaldan alır.
              const sound = it.ch === 'ezan_ses' ? ALERT_SOUND : it.ch === 'ezan_sessiz' ? false : 'default';
              await Notifications.scheduleNotificationAsync({
                content: {
                  title: it.title,
                  body: it.body,
                  sound,
                  interruptionLevel: it.ch === 'ezan_ses' ? 'timeSensitive' : 'active',
                },
                trigger: dateTrigger(it.at, it.ch),
              });
              count += 1;
              until = Math.max(until, it.at);
            }
            callWeb(`window.__evScheduled(${count}, ${until})`);
          } catch (e) {
            callWeb(`window.__evScheduleFailed(${JSON.stringify(String(e?.message || e))})`);
          }
          break;
        }

        case 'test': {
          if (!(await ensurePermission())) {
            callWeb(`window.__evScheduleFailed()`);
            return;
          }
          await Notifications.scheduleNotificationAsync({
            content: { title: msg.title, body: msg.body, sound: ALERT_SOUND },
            trigger: {
              type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
              seconds: 5,
              channelId: 'ezan_ses',
            },
          });
          break;
        }

        case 'locate': {
          try {
            // Otomatik konum: ilk açılışta izin istenir; sonraki açılışlarda sessizce güncellenir.
            const perm = await Location.getForegroundPermissionsAsync();
            let granted = perm.granted;
            if (!granted && (perm.canAskAgain || !msg.silent)) {
              granted = (await Location.requestForegroundPermissionsAsync()).granted;
            }
            if (!granted) {
              if (!msg.silent) callWeb(`window.__evLocateFailed(${JSON.stringify('Konum izni verilmedi. Telefon ayarlarından izin verebilir ya da listeden şehir seçebilirsiniz.')})`);
              return;
            }
            const pos =
              (await Location.getLastKnownPositionAsync({ maxAge: 30 * 60 * 1000, requiredAccuracy: 5000 })) ||
              (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
            const lat = Math.round(pos.coords.latitude * 1000) / 1000;
            const lng = Math.round(pos.coords.longitude * 1000) / 1000;
            callWeb(`window.__evLocated(${lat}, ${lng})`);
          } catch {
            if (!msg.silent) callWeb(`window.__evLocateFailed(${JSON.stringify('Konum alınamadı. Konum servislerinin açık olduğundan emin olun.')})`);
          }
          break;
        }

        case 'heading': {
          // Kıble pusulası: telefonun baktığı yönü (derece) sayfaya gönder. Her açılış/kapanış yeni bir numara alır;
          // izin penceresi açıkken sayfadan çıkılırsa geç kalan dinleyici hemen kapatılır.
          const no = ++headingNo.current;
          clearTimeout(headingTimer.current);
          headingSub.current?.remove();
          headingSub.current = null;
          if (!msg.on) break;
          const olmadi = (neden) => {
            if (no !== headingNo.current) return;
            clearTimeout(headingTimer.current);
            headingSub.current?.remove();
            headingSub.current = null;
            callWeb(`window.__evHeadingFailed('${neden}')`);
          };
          try {
            if (Platform.OS === 'android') {
              // Android: algılayıcıları doğrudan oku. expo-location'ın pusulası Android 11 ve altında kesin konum izni ister; uygulama onu istemez.
              const { Accelerometer, Magnetometer } = require('expo-sensors');
              const mevcut = (await Magnetometer.isAvailableAsync()) && (await Accelerometer.isAvailableAsync());
              if (no !== headingNo.current) break;
              if (!mevcut) {
                olmadi('yok');
                break;
              }
              headingTimer.current = setTimeout(() => olmadi('ses'), 5000);
              Accelerometer.setUpdateInterval(60);
              Magnetometer.setUpdateInterval(60);
              let ivme = null, alan = null;
              const abone = [
                Accelerometer.addListener((v) => {
                  ivme = yumusat(ivme, v, 0.35);
                }),
                Magnetometer.addListener((v) => {
                  if (no !== headingNo.current) return;
                  alan = yumusat(alan, v, 0.35);
                  const deg = ivme && yonHesapla(ivme, alan);
                  if (deg === null) return;
                  clearTimeout(headingTimer.current);
                  callWeb(`window.__evHeading(${deg.toFixed(1)},0,${alanDogal(alan) ? 3 : 0})`);
                }),
              ];
              headingSub.current = { remove: () => abone.forEach((x) => x.remove()) };
              break;
            }
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (no !== headingNo.current) break;
            if (status !== 'granted') {
              olmadi('izin');
              break;
            }
            headingTimer.current = setTimeout(() => olmadi('ses'), 5000);
            const sub = await Location.watchHeadingAsync(
              (h) => {
                if (no !== headingNo.current) return;
                clearTimeout(headingTimer.current);
                const now = Date.now();
                if (now - lastHeading.current < 50) return;
                lastHeading.current = now;
                // trueHeading: gerçek kuzey; konum henüz yoksa -1 gelir, o zaman manyetik yön gönderilir ve sapmayı sayfa düzeltir.
                const gercek = h.trueHeading >= 0;
                const deg = Number(gercek ? h.trueHeading : h.magHeading);
                if (Number.isFinite(deg)) callWeb(`window.__evHeading(${deg.toFixed(1)},${gercek ? 1 : 0},${Number(h.accuracy) || 0})`);
              },
              () => olmadi('yok')
            );
            if (no !== headingNo.current) sub.remove();
            else headingSub.current = sub;
          } catch {
            olmadi('yok');
          }
          break;
        }

        case 'exit':
          BackHandler.exitApp();
          break;

        case 'vibrate':
          Vibration.vibrate(Math.min(Number(msg.ms) || 20, 600));
          break;

        case 'keepAwake':
          // Ayet ekranı ve pusula açıkken telefonun ekranı kararmasın.
          if (msg.on) activateKeepAwakeAsync('ayet').catch(() => {});
          else Promise.resolve(deactivateKeepAwake('ayet')).catch(() => {});
          break;

        case 'share':
          // Tebrik mesajını telefonun paylaşım menüsüyle gönder (WhatsApp, SMS vb.).
          Share.share({ message: String(msg.text || '').slice(0, 2000) }).catch(() => {});
          break;

        case 'maps': {
          // Yakın camiler: telefonun harita uygulamasında "cami" araması açılır.
          const lat = Number(msg.lat), lng = Number(msg.lng);
          if (!isFinite(lat) || !isFinite(lng)) break;
          const q = encodeURIComponent('cami');
          const url = Platform.OS === 'ios'
            ? `http://maps.apple.com/?q=${q}&sll=${lat},${lng}&z=14`
            : `geo:${lat},${lng}?q=${q}`;
          Linking.openURL(url).catch(() =>
            Linking.openURL(`https://www.google.com/maps/search/${q}/@${lat},${lng},14z`).catch(() => {}),
          );
          break;
        }

        default:
          break;
      }
    },
    [callWeb],
  );

  const html = useMemo(() => {
    if (!initialStore) return null;
    const head = `<script>window.__EV_STORE=${safeJson(initialStore)};window.__EV_OS=${safeJson(Platform.OS)};</script>`;
    return APP_HTML.replace('<title>', () => `${head}<title>`);
  }, [initialStore]);

  // Gökyüzü durum çubuğunun altına kadar uzanır. iOS boşluğu sayfaya kendisi bildirir; Android'de biz bildiriyoruz.
  const insetJs = Platform.OS === 'android' ? `window.__evInset&&window.__evInset(${insets.top},${insets.bottom})` : '';
  useEffect(() => {
    if (insetJs) callWeb(insetJs);
  }, [insetJs, callWeb]);

  if (!html) return <View style={styles.root} />;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <WebView
        ref={webRef}
        style={styles.web}
        source={{ html }}
        originWhitelist={['about:*']}
        onShouldStartLoadWithRequest={(req) => {
          // Sayfa yalnızca uygulamanın içindeki HTML'i gösterir; başka bir adrese gidilmesine izin verilmez.
          const u = req.url || '';
          return u === 'about:blank' || u.startsWith('about:blank') || u.startsWith('data:');
        }}
        allowFileAccess={false}
        allowFileAccessFromFileURLs={false}
        allowUniversalAccessFromFileURLs={false}
        javaScriptCanOpenWindowsAutomatically={false}
        mixedContentMode="never"
        dataDetectorTypes="none"
        geolocationEnabled={false}
        mediaPlaybackRequiresUserAction
        textInteractionEnabled
        onLoadEnd={() => insetJs && callWeb(insetJs)}
        onMessage={onMessage}
        javaScriptEnabled
        domStorageEnabled
        allowsFullscreenVideo={false}
        setSupportMultipleWindows={false}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        bounces={false}
        overScrollMode="never"
        allowsBackForwardNavigationGestures={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  web: { flex: 1, backgroundColor: BG },
});
