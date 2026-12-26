/* ---------- Şehirler ---------- */
const TR="Europe/Istanbul";
const IL=[
["Adana",37.00,35.32],["Adıyaman",37.76,38.28],["Afyonkarahisar",38.76,30.54],["Ağrı",39.72,43.05],["Aksaray",38.37,34.03],
["Amasya",40.65,35.83],["Ankara",39.93,32.86],["Antalya",36.89,30.71],["Ardahan",41.11,42.70],["Artvin",41.18,41.82],
["Aydın",37.84,27.84],["Balıkesir",39.65,27.88],["Bartın",41.63,32.34],["Batman",37.88,41.13],["Bayburt",40.26,40.23],
["Bilecik",40.14,29.98],["Bingöl",38.88,40.50],["Bitlis",38.40,42.11],["Bolu",40.74,31.61],["Burdur",37.72,30.29],
["Bursa",40.19,29.06],["Çanakkale",40.15,26.41],["Çankırı",40.60,33.62],["Çorum",40.55,34.95],["Denizli",37.78,29.09],
["Diyarbakır",37.91,40.24],["Düzce",40.84,31.16],["Edirne",41.68,26.56],["Elazığ",38.67,39.22],["Erzincan",39.75,39.49],
["Erzurum",39.90,41.27],["Eskişehir",39.78,30.52],["Gaziantep",37.07,37.38],["Giresun",40.91,38.39],["Gümüşhane",40.46,39.48],
["Hakkari",37.58,43.74],["Hatay",36.20,36.16],["Iğdır",39.92,44.04],["Isparta",37.76,30.55],["İstanbul",41.01,28.98],
["İzmir",38.42,27.14],["Kahramanmaraş",37.58,36.94],["Karabük",41.20,32.62],["Karaman",37.18,33.22],["Kars",40.60,43.10],
["Kastamonu",41.38,33.78],["Kayseri",38.73,35.48],["Kırıkkale",39.85,33.51],["Kırklareli",41.73,27.22],["Kırşehir",39.15,34.16],
["Kilis",36.72,37.12],["Kocaeli",40.77,29.92],["Konya",37.87,32.48],["Kütahya",39.42,29.98],["Malatya",38.35,38.31],
["Manisa",38.61,27.43],["Mardin",37.31,40.74],["Mersin",36.81,34.64],["Muğla",37.22,28.36],["Muş",38.75,41.51],
["Nevşehir",38.62,34.71],["Niğde",37.97,34.68],["Ordu",40.98,37.88],["Osmaniye",37.07,36.25],["Rize",41.02,40.52],
["Sakarya",40.78,30.40],["Samsun",41.29,36.33],["Siirt",37.93,41.94],["Sinop",42.03,35.15],["Sivas",39.75,37.02],
["Şanlıurfa",37.16,38.80],["Şırnak",37.52,42.46],["Tekirdağ",40.98,27.51],["Tokat",40.31,36.55],["Trabzon",41.00,39.72],
["Tunceli",39.11,39.55],["Uşak",38.68,29.41],["Van",38.50,43.38],["Yalova",40.66,29.27],["Yozgat",39.82,34.81],
["Zonguldak",41.45,31.79]
].map(([n,lat,lng])=>({n,lat,lng,tz:TR,c:"Türkiye"}));
const ABROAD=[
["Lefkoşa",35.19,33.38,"Asia/Nicosia","KKTC"],["Bakü",40.41,49.87,"Asia/Baku","Azerbaycan"],["Tiflis",41.72,44.79,"Asia/Tbilisi","Gürcistan"],
["Berlin",52.52,13.40,"Europe/Berlin","Almanya"],["Hamburg",53.55,9.99,"Europe/Berlin","Almanya"],["Köln",50.94,6.96,"Europe/Berlin","Almanya"],["Düsseldorf",51.23,6.78,"Europe/Berlin","Almanya"],["Duisburg",51.43,6.76,"Europe/Berlin","Almanya"],["Dortmund",51.51,7.47,"Europe/Berlin","Almanya"],["Frankfurt",50.11,8.68,"Europe/Berlin","Almanya"],["Mannheim",49.49,8.47,"Europe/Berlin","Almanya"],["Stuttgart",48.78,9.18,"Europe/Berlin","Almanya"],["Nürnberg",49.45,11.08,"Europe/Berlin","Almanya"],["Münih",48.14,11.58,"Europe/Berlin","Almanya"],["Hannover",52.37,9.73,"Europe/Berlin","Almanya"],["Bremen",53.08,8.80,"Europe/Berlin","Almanya"],
["Amsterdam",52.37,4.90,"Europe/Amsterdam","Hollanda"],["Rotterdam",51.92,4.48,"Europe/Amsterdam","Hollanda"],["Lahey",52.08,4.30,"Europe/Amsterdam","Hollanda"],
["Brüksel",50.85,4.35,"Europe/Brussels","Belçika"],["Anvers",51.22,4.40,"Europe/Brussels","Belçika"],
["Paris",48.86,2.35,"Europe/Paris","Fransa"],["Lyon",45.76,4.84,"Europe/Paris","Fransa"],["Strazburg",48.57,7.75,"Europe/Paris","Fransa"],
["Viyana",48.21,16.37,"Europe/Vienna","Avusturya"],["Linz",48.31,14.29,"Europe/Vienna","Avusturya"],["Zürih",47.38,8.54,"Europe/Zurich","İsviçre"],["Cenevre",46.20,6.14,"Europe/Zurich","İsviçre"],
["Londra",51.51,-0.13,"Europe/London","Birleşik Krallık"],["Stockholm",59.33,18.07,"Europe/Stockholm","İsveç"],["Kopenhag",55.68,12.57,"Europe/Copenhagen","Danimarka"],["Oslo",59.91,10.75,"Europe/Oslo","Norveç"],
["Üsküp",42.00,21.43,"Europe/Skopje","Kuzey Makedonya"],["Priştine",42.66,21.17,"Europe/Belgrade","Kosova"],["Saraybosna",43.86,18.41,"Europe/Sarajevo","Bosna Hersek"],["Sofya",42.70,23.32,"Europe/Sofia","Bulgaristan"],["Filibe",42.14,24.75,"Europe/Sofia","Bulgaristan"],["Gümülcine",41.12,25.40,"Europe/Athens","Yunanistan"],
["Mekke",21.42,39.83,"Asia/Riyadh","Suudi Arabistan"],["Medine",24.47,39.61,"Asia/Riyadh","Suudi Arabistan"],["Kudüs",31.78,35.22,"Asia/Jerusalem","Filistin"],
["New York",40.71,-74.01,"America/New_York","ABD"],["Toronto",43.65,-79.38,"America/Toronto","Kanada"],["Sidney",-33.87,151.21,"Australia/Sydney","Avustralya"],["Melbourne",-37.81,144.96,"Australia/Melbourne","Avustralya"]
].map(([n,lat,lng,tz,c])=>({n,lat,lng,tz,c,abroad:true}));
const ALL=[...IL,...ABROAD];

/* ---------- Astronomik hesap, takvim, dini günler, kıble ---------- */
const D2R=Math.PI/180,R2D=180/Math.PI;
const sin=d=>Math.sin(d*D2R),cos=d=>Math.cos(d*D2R),tan=d=>Math.tan(d*D2R);
const asin=x=>Math.asin(x)*R2D,acos=x=>Math.acos(x)*R2D,atan2=(y,x)=>Math.atan2(y,x)*R2D,acot=x=>Math.atan(1/x)*R2D;
const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function julian(y,m,d){if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){const D=jd-2451545,g=fix(357.529+0.98560028*D,360),q=fix(280.459+0.98564736*D,360),L=fix(q+1.915*sin(g)+0.020*sin(2*g),360),e=23.439-0.00000036*D;const RA=atan2(cos(e)*sin(L),cos(L))/15;return{decl:asin(sin(e)*sin(L)),eqt:q/15-fix(RA,24)}}
function calcUTC(y,m,d,lat,lng){
  // Diyanet takvimiyle karşılaştırma: güneşin konumu günün başında (0h UT) bir kez alınır.
  const P0=sunPos(julian(y,m,d)),P=()=>P0;
  const noon=t=>fix(12-P(t).eqt,24);
  const angT=(ang,t,ccw)=>{const s=P(t),n=noon(t);const c=(-sin(ang)-sin(s.decl)*sin(lat))/(cos(s.decl)*cos(lat));if(c<-1||c>1)return NaN;const T=acos(c)/15;return n+(ccw?-T:T)};
  const asrT=(f,t)=>{const s=P(t);return angT(-acot(f+tan(Math.abs(lat-s.decl))),t)};
  let t={imsak:5,gunes:6,ogle:12,ikindi:13,aksam:18,yatsi:18};
  for(let i=0;i<2;i++){t={imsak:angT(18,t.imsak,true),gunes:angT(0.833,t.gunes,true),ogle:noon(t.ogle),ikindi:asrT(1,t.ikindi),aksam:angT(0.833,t.aksam),yatsi:angT(17,t.yatsi)}}
  const night=24-(t.aksam-t.gunes);
  if(isNaN(t.imsak)||t.gunes-t.imsak>night*18/60)t.imsak=t.gunes-night*18/60;
  if(isNaN(t.yatsi)||t.yatsi-t.aksam>night*17/60)t.yatsi=t.aksam+night*17/60;
  const o={};for(const k in t)o[k]=t[k]-lng/15;return o;
}
const TEMKIN={imsak:0,gunes:-7,ogle:5,ikindi:4,aksam:7,yatsi:0};
// Kullanıcının kendi eklediği ince ayar (dakika)
let ADJ={};
const KEYS=["imsak","gunes","ogle","ikindi","aksam","yatsi"];
const NAMES={imsak:"İmsak",gunes:"Güneş",ogle:"Öğle",ikindi:"İkindi",aksam:"Akşam",yatsi:"Yatsı"};
const ARABIC={imsak:"الفجر",gunes:"الشروق",ogle:"الظهر",ikindi:"العصر",aksam:"المغرب",yatsi:"العشاء"};

/* ---------- Saat dilimi ---------- */
const partsCache={};
function zoneParts(date,tz){
  let f=partsCache[tz];
  if(!f){const o={hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"};try{f=new Intl.DateTimeFormat("en-US",{...o,timeZone:tz})}catch(e){f=new Intl.DateTimeFormat("en-US",o)}partsCache[tz]=f}
  const p={};for(const x of f.formatToParts(date))if(x.type!=="literal")p[x.type]=+x.value;
  if(p.hour===24)p.hour=0;return p;
}
function tzOffset(tz,y,m,d){const dt=new Date(Date.UTC(y,m-1,d,12));const p=zoneParts(dt,tz);return(Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-dt.getTime())/3600000}
function dayTimes(c,y,m,d){const u=calcUTC(y,m,d,c.lat,c.lng),base=Date.UTC(y,m-1,d),r={};for(const k of KEYS)r[k]=base+Math.round((u[k]+(TEMKIN[k]+(ADJ[k]||0))/60)*60)*60000;r._off=tzOffset(c.tz,y,m,d);return r}
const addDays=(y,m,d,n)=>{const t=new Date(Date.UTC(y,m-1,d+n));return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
function hhmm(ms,off){const t=new Date(ms+off*3600000);return String(t.getUTCHours()).padStart(2,"0")+":"+String(t.getUTCMinutes()).padStart(2,"0")}
const pad=v=>String(v).padStart(2,"0");
const hms=s=>[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(pad).join(":");

/* ---------- Takvim ---------- */
const AYLAR=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
const GUNLER=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
const KISA=["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];
const HICRI=["Muharrem","Safer","Rebiülevvel","Rebiülahir","Cemaziyelevvel","Cemaziyelahir","Recep","Şaban","Ramazan","Şevval","Zilkade","Zilhicce"];
let hijriFmt=null;try{hijriFmt=new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura",{timeZone:"UTC",day:"numeric",month:"numeric",year:"numeric"})}catch(e){}
const hCache={};
function hParts(y,m,d){const k=y*400+m*32+d;if(k in hCache)return hCache[k];let r=null;
  if(hijriFmt)try{const p={};for(const x of hijriFmt.formatToParts(new Date(Date.UTC(y,m-1,d,12))))p[x.type]=x.value;const mo=parseInt(p.month,10);if(mo>=1&&mo<=12)r={d:parseInt(p.day,10),m:mo,y:parseInt(p.year||p.relatedYear,10)}}catch(e){}
  return hCache[k]=r}
const hijri=(y,m,d)=>{const h=hParts(y,m,d);return h?`${h.d} ${HICRI[h.m-1]} ${h.y}`:""};
const dow=(y,m,d)=>new Date(Date.UTC(y,m-1,d)).getUTCDay();
const dayNum=(y,m,d)=>Math.floor(Date.UTC(y,m-1,d)/86400000);

/* ---------- Dini günler ---------- */
function religiousDays(y,m,d,span=400){
  const out=[];
  const days=[];for(let i=-1;i<=span;i++){const [a,b,c]=addDays(y,m,d,i);days.push({a,b,c,h:hParts(a,b,c),w:dow(a,b,c),i})}
  for(let k=1;k<days.length-1;k++){
    const x=days[k],h=x.h,nx=days[k+1].h;if(!h)continue;
    const add=(n,kandil)=>out.push({n,kandil,a:x.a,b:x.b,c:x.c,h,w:x.w,i:x.i});
    if(h.m===7&&h.d===1)add("Üç ayların başlangıcı");
    if(x.w===4&&nx&&nx.m===7&&nx.d<=7)add("Regaib Kandili",1); // Recep'in ilk Cuma'sından önceki Perşembe
    if(h.m===7&&h.d===26)add("Miraç Kandili",1);
    if(h.m===8&&h.d===14)add("Berat Kandili",1);
    if(nx&&nx.m===9&&nx.d===1)add("İlk teravih namazı");
    if(h.m===9&&h.d===1)add("Ramazan başlangıcı");
    if(h.m===9&&h.d===26)add("Kadir Gecesi",1);
    if(h.m===9&&nx&&nx.m===10)add("Ramazan Bayramı arefesi");
    if(h.m===10&&h.d<=3)add(`Ramazan Bayramı ${h.d}. gün`);
    if(h.m===12&&h.d===9)add("Kurban Bayramı arefesi");
    if(h.m===12&&h.d>=10&&h.d<=13)add(`Kurban Bayramı ${h.d-9}. gün`);
    if(h.m===1&&h.d===1)add(`Hicri yılbaşı (${h.y})`);
    if(h.m===1&&h.d===10)add("Aşure günü");
    if(h.m===3&&h.d===11)add("Mevlid Kandili",1);
  }
  return out;
}

/* ---------- Kıble ---------- */
const KAABA=[21.4225,39.8262];
function qibla(lat,lng){const dl=KAABA[1]-lng;return fix(atan2(sin(dl),cos(lat)*tan(KAABA[0])-sin(lat)*cos(dl)),360)}
function distKm(lat,lng){const p1=lat*D2R,p2=KAABA[0]*D2R,dp=p2-p1,dl=(KAABA[1]-lng)*D2R;const a=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)**2;return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))}
/* Güneşin yüksekliği ve yönü (kuzeyden saat yönünde derece) */
function gunesKonum(lat,lng,ms){
  const d=new Date(ms),s=sunPos(ms/86400000+2440587.5),ha=15*(d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600+lng/15+s.eqt-12);
  return{alt:asin(sin(lat)*sin(s.decl)+cos(lat)*cos(s.decl)*cos(ha)),az:fix(180+atan2(sin(ha),cos(ha)*sin(lat)-tan(s.decl)*cos(lat)),360)};
}
/* Kıble saati: o gün güneşin tam kıble yönünde olduğu an (ms); güneş ufkun üstünde o yöne gelmiyorsa null */
function kibleSaati(lat,lng,bas,son){
  const q=qibla(lat,lng),f=ms=>{const g=gunesKonum(lat,lng,ms);return fix(g.az-q+180,360)-180};
  let a=bas,fa=f(a);
  for(let b=bas+300000;b<=son;b+=300000){const fb=f(b);
    if(Math.abs(fa)<60&&Math.abs(fb)<60&&(fa<0)!==(fb<0)){let x=a,y=b;while(y-x>1000){const o=(x+y)/2;if((f(o)<0)===(fa<0))x=o;else y=o}return y}
    a=b;fa=fb}
  return null;
}
const yon=a=>["Kuzey","Kuzeydoğu","Doğu","Güneydoğu","Güney","Güneybatı","Batı","Kuzeybatı"][Math.round(a/45)%8];

