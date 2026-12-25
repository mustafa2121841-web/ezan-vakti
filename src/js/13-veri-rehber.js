/* ---------- Namaz rehberi (Hanefî mezhebine göre, özet) ---------- */
const REHBER=[
{n:"Abdest",i:"drop",a:"Alınışı, farzları, bozan durumlar",b:[
 {h:"Abdest nasıl alınır?",ol:["Niyet edilir, besmele çekilir.","Eller bileklere kadar üç kez yıkanır, parmak araları ovulur.","Sağ elle ağza üç kez su alınıp çalkalanır.","Sağ elle burna üç kez su çekilir, sol elle temizlenir.","Yüz, alından çene altına kadar üç kez yıkanır.","Önce sağ, sonra sol kol dirseklerle birlikte üç kez yıkanır.","Eller ıslatılıp başın en az dörtte biri mesh edilir.","Kulakların içi ve arkası, ardından boyun mesh edilir.","Önce sağ, sonra sol ayak topuklarla birlikte yıkanır, parmak araları temizlenir.","Kelime-i şehadet okunur."]},
 {h:"Farzları",ul:["Yüzü yıkamak","Kolları dirseklerle birlikte yıkamak","Başın dörtte birini mesh etmek","Ayakları topuklarla birlikte yıkamak"]},
 {h:"Abdesti bozan durumlar",ul:["Tuvalet ihtiyacı ve yellenme","Vücuttan kan ya da irin çıkıp akması","Ağız dolusu kusmak","Uyumak, bayılmak","Namazda yüksek sesle gülmek"]}]},
{n:"Gusül",i:"shower",a:"Boy abdesti",b:[
 {h:"Gusül nasıl alınır?",ol:["Niyet edilir, besmele çekilir.","Eller ve vücuttaki kirler yıkanır.","Namaz abdesti gibi abdest alınır; ağza ve burna bolca su verilir.","Üç kez başa, sonra sağ omza, sonra sol omza su dökülür.","Hiç kuru yer kalmayacak şekilde bütün vücut ovularak yıkanır."]},
 {h:"Farzları",ul:["Ağza su alıp çalkalamak","Burna su çekmek","Bütün vücudu yıkamak"]}]},
{n:"Teyemmüm",i:"mountains",a:"Su bulunmadığında",b:[
 {h:"Teyemmüm nasıl yapılır?",ol:["Hangi amaçla yapıldığına niyet edilir.","Eller temiz toprağa ya da taş gibi toprak cinsinden bir şeye vurulur, silkelenir.","İki elle bütün yüz mesh edilir.","Eller tekrar vurulup silkelenir.","Sol elle sağ kol, sağ elle sol kol dirseklerle birlikte mesh edilir."]},
 {h:"Ne zaman yapılır?",p:"Su bulunamadığında ya da suyu kullanmak sağlığa zarar verecekse yapılır. Su bulunup kullanılabildiğinde teyemmüm bozulur."}]},
{n:"Namazın kılınışı",i:"hands-praying",a:"İki rekâtlık namaz adım adım",b:[
 {h:"Birinci rekât",ol:["Kıbleye dönülür, kılınacak namaza niyet edilir.","Eller kaldırılıp \"Allâhu ekber\" denir ve bağlanır.","Sübhâneke okunur, eûzü besmele çekilir.","Fâtiha ve ardından bir sure ya da birkaç ayet okunur.","\"Allâhu ekber\" diyerek rükûa eğilinir, üç kez \"Sübhâne rabbiyel azîm\" denir.","\"Semiallâhü limen hamideh\" diyerek doğrulunur, \"Rabbenâ lekel hamd\" denir.","\"Allâhu ekber\" diyerek secdeye varılır, üç kez \"Sübhâne rabbiyel a'lâ\" denir.","Kısa bir süre oturulur ve ikinci secde yapılır."]},
 {h:"İkinci rekât",ol:["Besmele çekilip Fâtiha ve bir sure okunur.","Rükû ve iki secde birinci rekâttaki gibi yapılır.","Oturulur; Ettehiyyâtü, Salli, Bârik ve Rabbenâ duaları okunur.","Önce sağa, sonra sola \"Esselâmü aleyküm ve rahmetullâh\" diyerek selam verilir."]},
 {h:"Üç ve dört rekâtlı namazlar",p:"İkinci rekâttan sonraki oturuşta yalnızca Ettehiyyâtü okunup kalkılır. Farz namazların üçüncü ve dördüncü rekâtlarında sadece Fâtiha okunur. Son oturuşta bütün dualar okunup selam verilir."},
 {h:"Vitir namazı",p:"Üç rekâttır. Üçüncü rekâtta Fâtiha ve sureden sonra eller kaldırılıp tekbir alınır, Kunut duaları okunur ve rükûa gidilir."}]},
{n:"Rekât sayıları",i:"list-numbers",a:"Farz, sünnet ve vitir",b:[
 {tb:[["","İlk sünnet","Farz","Son sünnet"],["Sabah","2","2","–"],["Öğle","4","4","2"],["İkindi","4","4","–"],["Akşam","–","3","2"],["Yatsı","4","4","2"],["Vitir","–","3 (vacip)","–"],["Cuma","4","2","4"],["Bayram","–","2 (vacip)","–"],["Teravih","20 (sünnet)","–","–"]]},
 {h:"Yolculukta",p:"Yaklaşık 90 kilometre ve daha uzağa giden ve orada 15 günden az kalacak olan kişi, dört rekâtlı farzları iki rekât kılar."}]},
{n:"Namazı bozan durumlar",i:"x-circle",a:"Ve sehiv secdesi",b:[
 {h:"Namazı bozanlar",ul:["Konuşmak, selam almak","Kendi duyacağı kadar gülmek","Bir şey yemek ya da içmek","Göğsü kıbleden çevirmek","Namazla ilgisi olmayan çok hareket yapmak","Abdestin bozulması","Örtülmesi gereken yerin açılması"]},
 {h:"Sehiv secdesi",p:"Bir vacip unutulduğunda ya da farz geciktiğinde yapılır. Son oturuşta Ettehiyyâtü okunur, selam verilir, iki secde daha yapılır; tekrar oturulup Ettehiyyâtü, Salli, Bârik ve Rabbenâ okunarak selam verilir."}]},
{n:"Bayram namazı",i:"star-and-crescent",a:"İlave tekbirlerle iki rekât",b:[
 {h:"Birinci rekât",ol:["Niyet edilip iftitah tekbiri alınır, Sübhâneke okunur.","Üç ilave tekbir alınır; ilk ikisinde eller yana salınır, üçüncüde bağlanır.","İmam Fâtiha ve sure okur, rükû ve secdeler yapılır."]},
 {h:"İkinci rekât",ol:["İmam Fâtiha ve sure okur.","Üç ilave tekbir alınır, hepsinde eller yana salınır.","Dördüncü tekbirle rükûa gidilir, namaz tamamlanır.","Namazdan sonra hutbe okunur."]}]},
{n:"Cenaze namazı",i:"users-three",a:"Dört tekbirle, ayakta",b:[
 {h:"Kılınışı",ol:["Niyet edilir, birinci tekbirle eller bağlanır. Sübhâneke \"ve celle senâük\" ilavesiyle okunur.","İkinci tekbirden sonra Salli ve Bârik okunur. Bu ve sonraki tekbirlerde eller kaldırılmaz.","Üçüncü tekbirden sonra cenaze duası okunur; bilmeyen Rabbenâ ya da Fâtiha'yı dua niyetiyle okuyabilir.","Dördüncü tekbirden sonra iki yana selam verilir."]},
 {p:"Cenaze namazında rükû ve secde yoktur."}]}
];

/* ---------- Namaz sonrası tesbihat ---------- */
const TESBIHAT=[
{n:"İstiğfar",ar:"أَسْتَغْفِرُ اللَّهَ",ok:"Estağfirullâh.",tr:"Allah'tan bağışlanma dilerim.",t:3},
{n:"Selam duası",ar:"اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",ok:"Allâhümme entes-selâmü ve minkes-selâm, tebârekte yâ zel-celâli vel-ikrâm.",tr:"Allah'ım! Esenlik sensin, esenlik sendendir. Ey celal ve ikram sahibi, sen ne yücesin.",t:1},
{n:"Âyete'l-Kürsî",kursi:1,tr:"Farz namazların ardından okunur.",t:1},
{n:"Sübhânallah",ar:"سُبْحَانَ اللَّهِ",ok:"Sübhânallah.",tr:"Allah her türlü eksiklikten uzaktır.",t:33},
{n:"Elhamdülillâh",ar:"الْحَمْدُ لِلَّهِ",ok:"Elhamdülillâh.",tr:"Hamd Allah'adır.",t:33},
{n:"Allâhu ekber",ar:"اللَّهُ أَكْبَرُ",ok:"Allâhu ekber.",tr:"Allah en büyüktür.",t:33},
{n:"Tevhid",ar:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",ok:"Lâ ilâhe illallâhü vahdehû lâ şerîke leh, lehül-mülkü ve lehül-hamdü ve hüve alâ külli şey'in kadîr.",tr:"Allah'tan başka ilah yoktur; O birdir, ortağı yoktur. Mülk O'nundur, hamd O'nadır. O'nun her şeye gücü yeter.",t:1}
];
