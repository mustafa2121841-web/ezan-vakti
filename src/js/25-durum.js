/* ---------- Durum ---------- */
const AL_VAR={imsak:0,gunes:0,ogle:0,ikindi:0,aksam:0,yatsi:0};
ADJ=Object.assign({},AL_VAR,jget("ev-ayar",{}));
function loadCity(){
  const n=store.get("ev-city");
  if(n==="Konumum"){const c=jget("ev-loc",null);if(c&&isFinite(c.lat))return c}
  return ALL.find(c=>c.n===n)||ALL.find(c=>c.n==="İstanbul");
}
let city=loadCity(),dayOffset=0,cache={},lastKey="",lastDay="",lastNextAt=0,view="v-today",tab="v-today",gecmis=[];
function today(){const p=zoneParts(new Date(),city.tz);return[p.year,p.month,p.day]}
function getDay(y,m,d){const k=city.n+city.lat+"|"+y+"-"+m+"-"+d;return cache[k]||(cache[k]=dayTimes(city,y,m,d))}
const cityLabel=()=>city.n==="Konumum"?(city.label||"Konumum"):city.n;
const isoGun=(y,m,d)=>`${y}-${pad(m)}-${pad(d)}`,todayKey=()=>isoGun(...today()),dayNo=()=>dayNum(...today());
const DATIF={imsak:"İmsaka",gunes:"Güneşe",ogle:"Öğleye",ikindi:"İkindiye",aksam:"Akşama",yatsi:"Yatsıya"};
function prevNext(now){
  const [y,m,d]=today(),t=getDay(y,m,d);let prev=null,next=null;
  for(const k of KEYS){if(t[k]<=now)prev={k,at:t[k],off:t._off};else if(!next)next={k,at:t[k],off:t._off}}
  if(!prev){const [a,b,c]=addDays(y,m,d,-1),pt=getDay(a,b,c);prev={k:"yatsi",at:pt.yatsi,off:pt._off}}
  if(!next){const [a,b,c]=addDays(y,m,d,1),nt=getDay(a,b,c);next={k:"imsak",at:nt.imsak,off:nt._off}}
  return{prev,next,y,m,d,t};
}
// Kerahat vakitleri ve nafile namaz vakitleri (süreler yaklaşık)
const DK=60000;
function digerVakitler(y,m,d){
  const t=getDay(y,m,d),n=getDay(...addDays(y,m,d,1)),gece=n.imsak-t.aksam;
  return{t,off:t._off,liste:[
    {n:"Kerahat vakti",s:"Güneş doğarken",a:t.gunes,b:t.gunes+45*DK,ker:1},
    {n:"İşrak ve kuşluk namazı",s:"Kerahat çıkınca başlar",a:t.gunes+45*DK,b:t.ogle-10*DK},
    {n:"Kerahat vakti",s:"Güneş tam tepedeyken",a:t.ogle-10*DK,b:t.ogle,ker:1},
    {n:"Kerahat vakti",s:"Güneş batarken; o günün ikindisi kılınabilir",a:t.aksam-45*DK,b:t.aksam,ker:1},
    {n:"Evvâbin namazı",s:"Akşam namazından sonra",a:t.aksam,b:t.yatsi},
    {n:"Gece yarısı",s:"Akşam ile imsakın ortası",a:t.aksam+gece/2},
    {n:"Teheccüd namazı",s:"Gecenin son üçte biri",a:t.aksam+gece*2/3,b:n.imsak}
  ]};
}
function kerahat(now){const [y,m,d]=today(),D=digerVakitler(y,m,d);const k=D.liste.find(x=>x.ker&&x.a<=now&&now<x.b);return k?{b:k.b,off:D.off}:null}
