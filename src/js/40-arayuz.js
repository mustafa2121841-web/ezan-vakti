/* ---------- Bölümler ---------- */
const OZ=[
  {g:"İbadet",l:[["v-kible","Kıble","compass"],["v-imsakiye","İmsakiye","calendar-dots"],["v-zikir","Zikirmatik","tesbih"],["v-tesbihat","Tesbihat","list-numbers"],["v-amel","Namaz takibi","check-circle"],["v-kaza","Kaza takibi","clock-counter-clockwise"],["v-hatim","Hatim","book-bookmark"],["v-vakitler","Kerahat ve nafile vakitleri","sun-horizon"]]},
  {g:"Okuma",l:[["v-kuran","Kur'an-ı Kerim","book-open-text"],["v-sureler","Namaz sureleri","scroll"],["v-dualar","Dualar","hand-palm"],["v-esma","Esmaül Hüsna","flower-lotus"],["v-ayetler","Ayetler","bookmarks"],["v-hadis","Vaktin hadisi","quotes"],["v-rehber","Namaz rehberi","hands-praying"],["ayet","Ayet ekranı","corners-out"]]},
  {g:"Takvim ve hesap",l:[["v-gunler","Dini günler","star-and-crescent"],["v-takvim","Tarih çevirici","arrows-left-right"],["v-ajanda","Ajanda","note-pencil"],["v-zekat","Zekat hesabı","coins"]]},
  {g:"Diğer",l:[["maps","Yakın camiler","mosque"],["v-tebrik","Tebrik mesajları","gift"],["v-notif","Bildirimler","bell"],["v-ayar","Ayarlar","gear-six"]]}
];
const KISA_YOL=[["v-imsakiye","İmsakiye","calendar-dots"],["v-tesbihat","Tesbihat","list-numbers"],["v-dualar","Dualar","hand-palm"],["v-esma","Esmaül Hüsna","flower-lotus"],["v-amel","Namaz takibi","check-circle"],["v-rehber","Namaz rehberi","hands-praying"],["maps","Yakın camiler","mosque"],["v-daha","Tümü","squares-four"]];
const BASLIK={
  "v-daha":["Tüm özellikler",()=>cityLabel()],"v-kuran":["Kur'an-ı Kerim","114 sure, internetsiz"],"v-oku":["",""],"v-kible":["Kıble",()=>cityLabel()],"v-zikir":["Zikirmatik","Daireye dokunarak sayın"],
  "v-tesbihat":["Namaz tesbihatı",""],"v-imsakiye":["İmsakiye",()=>`${cityLabel()}, ${hijri(...today())}`],"v-vakitler":["Kerahat ve nafile vakitleri",()=>`${cityLabel()}, bugün`],"v-esma":["Esmaül Hüsna","Allah'ın 99 güzel ismi"],
  "v-sureler":["Namaz sureleri","Arapça, okunuş ve anlam"],"v-dualar":["Dualar","Arapça, okunuş ve anlam"],"v-ayetler":["Ayetler",()=>`${AYAT.length} ayetlik seçki`],"v-hadis":["Vaktin hadisi",""],"v-rehber":["Namaz rehberi","Abdestten selama, adım adım"],
  "v-hatim":["Hatim","30 cüz takibi"],"v-amel":["Namaz takibi","Kıldığınız vakitleri işaretleyin"],"v-kaza":["Kaza takibi","Kıldıkça azaltın"],"v-gunler":["Dini günler","Önümüzdeki bir yıl"],"v-takvim":["Tarih çevirici","Miladi ve Hicri"],
  "v-ajanda":["Ajanda","Tarihli notlarınız"],"v-zekat":["Zekat hesabı",""],"v-tebrik":["Tebrik mesajları","Kandil, bayram ve Cuma için"],"v-notif":["Bildirimler",""],"v-ayar":["Ayarlar",""]
};
const SEKME={"v-today":1,"v-kuran":1,"v-kible":1,"v-zikir":1,"v-daha":1};
const CIZ={"v-daha":renderDaha,"v-kuran":renderKuran,"v-kible":renderKible,"v-zikir":()=>Zikir.render(),"v-tesbihat":()=>Tesbihat.ac(),"v-imsakiye":renderImsakiye,"v-vakitler":renderDiger,"v-esma":renderEsma,"v-sureler":renderSureler,"v-dualar":renderDualar,"v-ayetler":renderAyetler,"v-hadis":renderHadis,"v-rehber":renderRehber,"v-hatim":renderHatim,"v-amel":()=>{takipGun=0;takipAy=0;renderTakip()},"v-kaza":renderKaza,"v-gunler":renderEvents,"v-takvim":renderTakvim,"v-ajanda":renderAjanda,"v-zekat":renderZekat,"v-tebrik":renderTebrik,"v-ayar":renderAyar,"v-today":()=>{lastKey="";renderAyah();tick()}};
const degerle=x=>typeof x==="function"?x():x;
function git(v,geri){
  if(v==="ayet")return openAyet();
  if(v==="maps")return openMaps();
  if(v===view&&!geri)return window.scrollTo(0,0);
  if(!geri){if(SEKME[v])gecmis=v==="v-today"?[]:["v-today"];else gecmis.push(view)}
  if(view==="v-kible")Compass.stop();
  view=v;if(SEKME[v])tab=v;else if(v==="v-oku")tab="v-kuran";else if(!["v-kuran","v-zikir"].includes(tab)||v!=="v-tesbihat")tab="v-daha";
  document.body.dataset.hero=v==="v-today"?"full":"alt";
  $$(".view").forEach(x=>x.classList.toggle("on",x.id===v));
  $$("nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  $("hBugun").hidden=v!=="v-today";$("hAlt").hidden=v==="v-today";$("geri").hidden=!!SEKME[v];
  if(BASLIK[v])baslik(degerle(BASLIK[v][0]),degerle(BASLIK[v][1]));
  if(CIZ[v])CIZ[v]();
  Gok.draw(true);window.scrollTo(0,0);
}
function baslik(a,b){$("subTitle").textContent=a;$("subText").textContent=b||"";$("subText").hidden=!b}
function geriGit(){const v=gecmis.pop()||"v-today";git(v,true)}
$("geri").onclick=geriGit;
$$("nav button").forEach(b=>b.onclick=()=>git(b.dataset.tab));
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)git(b.dataset.go)});
$("kisa").innerHTML=KISA_YOL.map(([v,n,i])=>`<button data-go="${v}">${ico(i)}${n}</button>`).join("");
function renderDaha(){if($("v-daha").childElementCount)return;$("v-daha").innerHTML=OZ.map(g=>`<div class="grup"><h2>${g.g}</h2><div class="oz">${g.l.map(([v,n,i])=>`<button data-go="${v}">${ico(i)}${n}</button>`).join("")}</div></div>`).join("")}
function openMaps(){if(NATIVE)return post({type:"maps",lat:city.lat,lng:city.lng});window.open(`https://www.google.com/maps/search/cami/@${city.lat},${city.lng},14z`,"_blank")}

/* ---------- Namaz takibi (ana ekran ve takip bölümü aynı kaydı kullanır) ---------- */
const BES=["sabah","ogle","ikindi","aksam","yatsi"],V2B={imsak:"sabah",ogle:"ogle",ikindi:"ikindi",aksam:"aksam",yatsi:"yatsi"};
const AMEL=[["sabah","Sabah namazı"],["ogle","Öğle namazı"],["ikindi","İkindi namazı"],["aksam","Akşam namazı"],["yatsi","Yatsı namazı"],["kuran","Kur'an okudum"],["zikir","Zikir ve tesbih"],["sadaka","Sadaka, iyilik"],["oruc","Oruç"]];
const amelKey=(y,m,d)=>`${y}-${m}-${d}`,amelOku=()=>jget("ev-amel",{});
function amelDegis(k,id){const A=amelOku(),s=new Set(A[k]||[]);const acik=!s.has(id);acik?s.add(id):s.delete(id);if(s.size)A[k]=[...s];else delete A[k];jset("ev-amel",A);buzz(15);return acik}
const sayBes=(A,k)=>BES.filter(x=>(A[k]||[]).includes(x)).length;
function seri(A){const [y,m,d]=today();let n=0;if(sayBes(A,amelKey(y,m,d))===5)n++;for(let i=1;i<3000;i++){if(sayBes(A,amelKey(...addDays(y,m,d,-i)))!==5)break;n++}return n}
function takipOzet(){
  const A=amelOku(),[y,m,d]=addDays(...today(),dayOffset),n=sayBes(A,amelKey(y,m,d)),s=seri(A);
  $("takipOzet").innerHTML=dayOffset>0?"Namaz takibi":n===5?`<b>Beş vakit tamam.</b>${s>1?` ${s} gündür aksatmadınız.`:""}`:n?`<b>5 vaktin ${n}'${["","i","si","ü","ü"][n]} kılındı.</b>${s>1?` Seri ${s} gün.`:""}`:"Kıldığınız vakti işaretleyin";
}
$("takipSerit").onclick=()=>git("v-amel");

/* ---------- Vakitler ekranı ---------- */
function renderStatic(){
  $("cityName").textContent=cityLabel();
  $("note").textContent=city.abroad?"Vakitler Diyanet'in yöntemiyle telefonda hesaplanır. Yazın kuzey ülkelerinde Diyanet takvimiyle birkaç dakika fark olabilir.":"Vakitler Diyanet'in yöntemiyle telefonda hesaplanır; resmî takvimle en çok 1 dakika fark olabilir.";
  renderAyah();renderYaklasan();if(view!=="v-today"&&view!=="v-oku"&&CIZ[view]&&["v-imsakiye","v-kible","v-vakitler","v-gunler"].includes(view)){CIZ[view]();baslik(degerle(BASLIK[view][0]),degerle(BASLIK[view][1]))}
}
function renderGrid(now){
  const T=today(),[y,m,d]=addDays(...T,dayOffset),t=getDay(y,m,d),A=amelOku(),rec=A[amelKey(y,m,d)]||[];
  const on=dayOffset===0?"Bugün, ":dayOffset===1?"Yarın, ":dayOffset===-1?"Dün, ":"";
  $("gDate").textContent=`${on}${d} ${AYLAR[m-1]} ${GUNLER[dow(y,m,d)]}`;$("hDate").textContent=hijri(y,m,d)+(dayOffset?" (bugüne dön)":"");
  let cur=-1;if(dayOffset===0)KEYS.forEach((k,i)=>{if(t[k]<=now)cur=i});
  const cuma=dow(y,m,d)===5,ram=(hParts(y,m,d)||{}).m===9;
  $("grid").innerHTML=KEYS.map((k,i)=>{
    const c=dayOffset<0||(dayOffset===0&&i<cur)?" gec":i===cur&&dayOffset===0?" simdi":"",b=V2B[k],acik=b&&(dayOffset<0||(dayOffset===0&&t[k]<=now)),kilindi=!!acik&&rec.includes(b);
    const alt=k==="imsak"?(ram?"Sahur biter":"Sabah namazı"):k==="gunes"?`Kerahat ${hhmm(t.gunes+45*DK,t._off)} saatinde biter`:k==="ogle"&&cuma?"Cuma namazı":k==="aksam"&&ram?"İftar":"";
    const sol=b?`<button class="tik" data-b="${b}" aria-pressed="${kilindi}" ${acik?"":"disabled"} aria-label="${b==="sabah"?"Sabah":NAMES[k]} namazını kıldım"><i>${ico("check-bold")}</i></button>`:`<span class="tik bos">${ico("sun-horizon")}</span>`;
    return `<div class="vakit${c}">${sol}<span class="ad">${NAMES[k]}${alt?`<small>${alt}</small>`:""}</span><span class="sa">${hhmm(t[k],t._off)}</span></div>`}).join("");
  takipOzet();
}
$("grid").addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b||b.disabled)return;const on=amelDegis(amelKey(...addDays(...today(),dayOffset)),b.dataset.b);b.setAttribute("aria-pressed",on);takipOzet()});
function renderYaklasan(){
  const [y,m,d]=today(),ev=religiousDays(y,m,d,400).filter(e=>e.i>=0),h=hParts(y,m,d);let L=[];
  const ilk=ev[0];if(ilk)L.push([ilk.n,`${ilk.c} ${AYLAR[ilk.b-1]} ${GUNLER[ilk.w]}${ilk.kandil?" akşamı":""}`,ilk.i,"v-gunler"]);
  const r=ev.find(e=>e.n==="Ramazan başlangıcı");
  if(h&&h.m===9){const b=ev.find(e=>/Bayramı 1\. gün/.test(e.n));if(b&&b!==ilk)L.unshift(["Ramazan Bayramı",`${b.c} ${AYLAR[b.b-1]} ${GUNLER[b.w]}`,b.i,"v-gunler"])}
  else if(r&&r!==ilk)L.push(["Ramazan başlangıcı",`${r.c} ${AYLAR[r.b-1]} ${GUNLER[r.w]}, ilk oruç`,r.i,"ram"]);
  $("yaklasan").innerHTML=L.map(([n,s,i,g])=>`<button class="satir" data-y="${g}"><span class="gunk"><b>${i||"Bu"}</b><small>${i?"gün":"gün"}</small></span><span class="x"><b>${n}</b><small>${s}</small></span>${ico("caret-right")}</button>`).join("");
}
$("yaklasan").addEventListener("click",e=>{const b=e.target.closest("[data-y]");if(!b)return;if(b.dataset.y==="ram"){segMode="ramazan";git("v-imsakiye")}else git(b.dataset.y)});

/* ---------- Ayet kartları ve favoriler ---------- */
const TEMA={sabir:"Sabır ve umut",dua:"Dua",namaz:"Namaz ve zikir",rahmet:"Rahmet ve af",sukur:"Şükür ve rızık",iman:"İman ve tevekkül",ahlak:"Ahlak",aile:"Aile ve kardeşlik",infak:"İyilik ve paylaşma",ilim:"İlim ve Kur'an",kainat:"Kâinat",ahiret:"Ahiret"};
const srcText=a=>a.s+(a.p?" (ayetin bir bölümü)":"");
const favOku=()=>jget("ev-fav",[]),favId=a=>a.s+"|"+a.tr.length;
const SESSION_AYAH=(()=>{const l=parseInt(store.get("ev-ayah"),10),i=isFinite(l)?(l+1)%AYAT.length:Math.floor(Math.random()*AYAT.length);store.set("ev-ayah",String(i));return i})();
const ayetKart=(a,i)=>`<p class="ar" lang="ar">${a.ar}</p><p class="tr">${a.tr}</p><div class="alt"><span class="kay">${srcText(a)}</span><span class="araclar"><button data-fav="${i}" aria-pressed="${favOku().includes(favId(a))}" aria-label="Favorilere ekle">${ico("heart-fill","dolu")}${ico("heart","bos")}</button><button data-pay="${i}" aria-label="Paylaş">${ico("share-network")}</button></span></div>`;
function renderAyah(){$("ayahCard").innerHTML=ayetKart(AYAT[SESSION_AYAH],SESSION_AYAH)}
document.addEventListener("click",e=>{
  const f=e.target.closest("[data-fav]"),p=e.target.closest("[data-pay]");
  if(f){const a=AYAT[+f.dataset.fav],F=favOku(),i=F.indexOf(favId(a));if(i>=0)F.splice(i,1);else F.push(favId(a));jset("ev-fav",F);f.setAttribute("aria-pressed",i<0);toast(i<0?"Favorilere eklendi":"Favorilerden çıkarıldı")}
  if(p){const a=AYAT[+p.dataset.pay];shareText(`${a.ar}\n\n${a.tr}\n(${a.s})`)}
});
let ayTema="hepsi",aySon=20;
function renderAyetler(){
  $("ayCip").innerHTML=[["hepsi","Hepsi"],["fav","Favoriler"],...Object.entries(TEMA)].map(([k,n])=>`<button data-t="${k}" aria-pressed="${k===ayTema}">${n}</button>`).join("");ayListe();
}
function ayListe(){
  const q=norm($("ayAra").value),F=favOku(),L=AYAT.map((a,i)=>[a,i]).filter(([a])=>(ayTema==="hepsi"||(ayTema==="fav"?F.includes(favId(a)):a.t===ayTema))&&(!q||norm(a.tr).includes(q)||norm(a.s).includes(q)));
  $("ayList").innerHTML=L.slice(0,aySon).map(([a,i])=>`<article class="kart ayet">${ayetKart(a,i)}</article>`).join("")+(L.length>aySon?`<button class="btn uzun" id="ayDaha">${L.length-aySon} ayet daha göster</button>`:"")||`<p class="bosluk">${ayTema==="fav"&&!q?"Henüz favori ayetiniz yok. Bir ayetteki kalbe dokunarak ekleyin.":"Bu aramayla eşleşen ayet yok. Başka bir kelime deneyin."}</p>`;
  const b=$("ayDaha");if(b)b.onclick=()=>{aySon+=30;ayListe()};
}
$("ayCip").onclick=e=>{const b=e.target.closest("[data-t]");if(b){ayTema=b.dataset.t;aySon=20;const s=$("ayCip").scrollLeft;renderAyetler();$("ayCip").scrollLeft=s}};
$("ayAra").oninput=()=>{aySon=20;ayListe()};

/* ---------- Saat ---------- */
let actx=null,warnedFor=0;
addEventListener("pointerdown",()=>{if(NATIVE||actx)return;try{actx=new(window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}},{passive:true});
function chime(){if(!actx)return;try{const t0=actx.currentTime;[[523.25,0],[659.25,.45],[783.99,.9],[1046.5,1.35]].forEach(([f,st])=>[[1,1],[2,.35],[2.76,.18]].forEach(([mul,g])=>{const o=actx.createOscillator(),gn=actx.createGain();o.frequency.value=f*mul;gn.gain.setValueAtTime(0,t0+st);gn.gain.linearRampToValueAtTime(.18*g,t0+st+.01);gn.gain.exponentialRampToValueAtTime(.0001,t0+st+2.6);o.connect(gn).connect(actx.destination);o.start(t0+st);o.stop(t0+st+2.7)}))}catch(e){}}
function tick(){
  const now=Date.now(),{prev,next,y,m,d}=prevNext(now),lead=NS.lead*DK;
  if(!NATIVE&&next.k!=="gunes"&&NS.vakit[next.k]&&NS.sound&&lead&&next.at-now<=lead&&next.at-now>lead-10000&&warnedFor!==next.at){warnedFor=next.at;toast(`${NAMES[next.k]} ezanına ${NS.lead} dakika kaldı`);chime()}
  if(lastNextAt&&lastNextAt!==next.at&&now-lastNextAt<5000)toast(`${NAMES[prev.k]} vakti girdi`);
  lastNextAt=next.at;
  const s=Math.max(0,Math.ceil((next.at-now)/1000)),h=hParts(y,m,d),ram=h&&h.m===9;
  if(view==="v-today"){
    $("nextName").textContent=(ram&&next.k==="aksam"?"İftara":ram&&next.k==="imsak"?"Sahurun bitmesine":DATIF[next.k])+" kalan";
    $("count").textContent=hms(s);$("nextTime").textContent=`${NAMES[next.k]} ${hhmm(next.at,next.off)}`;
    const k=kerahat(now);$("heroKer").hidden=!k;if(k)$("heroKerT").textContent=`Kerahat vakti, bitiş ${hhmm(k.b,k.off)}`;
  }
  const key=[city.n,city.lat,y,m,d,dayOffset,prev.k].join();if(key!==lastKey){lastKey=key;renderGrid(now);temaUygula()}
  const dk=[city.n,city.lat,y,m,d].join();if(dk!==lastDay){lastDay=dk;renderStatic();if(NATIVE)scheduleSoon()}
  if(view==="v-imsakiye"&&ramLive)ramLive(now);
  Gok.draw();
  if(document.body.classList.contains("ayet-modu")){const p=zoneParts(new Date(now),city.tz);$("asClock").textContent=pad(p.hour)+":"+pad(p.minute);const hh=Math.floor(s/3600),mm=Math.floor(s%3600/60);$("asNext").textContent=`${DATIF[next.k]} ${hh?hh+" sa ":""}${mm} dk`}
}
$("prevDay").onclick=()=>{dayOffset--;tick()};$("nextDay").onclick=()=>{dayOffset++;tick()};$("backToday").onclick=()=>{dayOffset=0;tick()};

/* ---------- Diğer vakitler ---------- */
function renderDiger(){const now=Date.now(),D=digerVakitler(...today());
  $("dvListe").innerHTML=D.liste.map(x=>{const on=now>=x.a&&x.b&&now<x.b;return `<div class="satir${on?" vurgu":""}">${ico(x.ker?"prohibit":x.n==="Gece yarısı"?"moon":"hands-praying","f")}<span class="x"><b>${x.n}</b><small>${x.s}</small></span><b class="num">${hhmm(x.a,D.off)}${x.b?`–${hhmm(x.b,D.off)}`:""}</b></div>`}).join("")}

/* ---------- İmsakiye ---------- */
let segMode="month",ramLive=null;
$$("[data-seg]").forEach(b=>b.onclick=()=>{segMode=b.dataset.seg;renderImsakiye()});
function ramadanDays(){
  const [y,m,d]=today(),h0=hParts(y,m,d);let start=null;
  if(h0&&h0.m===9)start=-(h0.d-1);else for(let i=1;i<400;i++){const h=hParts(...addDays(y,m,d,i));if(h&&h.m===9&&h.d===1){start=i;break}}
  if(start===null)return[];
  const out=[];for(let i=start;i<start+31;i++){const [a,b,c]=addDays(y,m,d,i),h=hParts(a,b,c);if(!h||h.m!==9)break;out.push({a,b,c,h,i})}return out;
}
function renderImsakiye(){
  const month=segMode==="month";$$("[data-seg]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.seg===segMode));$("imsMonth").hidden=!month;$("imsRam").hidden=month;
  const [y,m,d]=today(),R=ramadanDays();if(R.length)$("segRam").textContent=`Ramazan ${R[0].h.y}`;
  if(month){ramLive=null;let r="";for(let i=0;i<30;i++){const [a,b,c]=addDays(y,m,d,i),t=getDay(a,b,c),w=dow(a,b,c);r+=`<tr class="${i?"":"bugun"} ${w===5?"cuma":""}"><td>${c} ${AYLAR[b-1].slice(0,3)}</td>${KEYS.map(k=>`<td>${hhmm(t[k],t._off)}</td>`).join("")}</tr>`}$("monthBody").innerHTML=r;return}
  if(!R.length){$("ramHead").innerHTML="Ramazan tarihi bu telefonda hesaplanamadı.";return}
  $("ramBody").innerHTML=R.map(r=>{const t=getDay(r.a,r.b,r.c);return `<tr class="${r.i===0?"bugun":""}"><td>${r.h.d}</td><td>${r.c} ${AYLAR[r.b-1]} ${KISA[dow(r.a,r.b,r.c)]}</td><td>${hhmm(t.imsak,t._off)}</td><td>${hhmm(t.aksam,t._off)}</td></tr>`}).join("");
  const first=R[0],last=R[R.length-1];
  ramLive=now=>{let html;
    if(first.i>0){const [ba,bb,bc]=addDays(last.a,last.b,last.c,1);html=`<span class="kucuk">Ramazan ${first.h.y} başlangıcına</span><span class="buyuk">${first.i} gün</span><span class="kucuk">İlk oruç ${first.c} ${AYLAR[first.b-1]} ${GUNLER[dow(first.a,first.b,first.c)]}, bayram ${bc} ${AYLAR[bb-1]} ${GUNLER[dow(ba,bb,bc)]}.</span>`}
    else{const t=getDay(...today()),g=now<t.imsak?["Sahurun bitmesine",t.imsak]:now<t.aksam?["İftara",t.aksam]:null;html=g?`<span class="kucuk">${g[0]} kalan</span><span class="buyuk">${hms(Math.max(0,Math.ceil((g[1]-now)/1000)))}</span><span class="kucuk">Ramazan'ın ${hParts(...today()).d}. günü</span>`:`<span class="buyuk" style="font-size:1.6rem">Hayırlı iftarlar</span><span class="kucuk">Yarın imsak ${hhmm(getDay(...addDays(...today(),1)).imsak,t._off)}</span>`}
    if($("ramHead").innerHTML!==html)$("ramHead").innerHTML=html};
  ramLive(Date.now());
}

/* ---------- Kıble ---------- */
(()=>{let g="";for(let a=0;a<360;a+=6){const big=a%30===0,r1=big?118:124,r2=130,S=a*D2R;g+=`<line x1="${(160+r1*Math.sin(S)).toFixed(1)}" y1="${(160-r1*Math.cos(S)).toFixed(1)}" x2="${(160+r2*Math.sin(S)).toFixed(1)}" y2="${(160-r2*Math.cos(S)).toFixed(1)}" stroke="var(--soft)" opacity="${big?.9:.4}" stroke-width="${big?2:1.2}" stroke-linecap="round"/>`}$("ticks").innerHTML=g})();
if(typeof KABE==="string"&&KABE)$("kabeImg").src=KABE;
/* heading: telefonun baktığı yön, gerçek kuzeyden derece (yumuşatılmış). null → pusula kapalı.
   pusMod: "" kapalı, "ac" açılıyor, "acik" çalışıyor, "gunes" algılayıcı yok ama güneş var, "yok" ikisi de yok */
let heading=null,hizali=false,donus=0,pusMod="",pusNeden="",zayif=false;
const yaz=(id,t)=>{const e=$(id);if(e.textContent!==t)e.textContent=t};
const kisaYol=(a,b)=>fix(a-b+180,360)-180; // b'den a'ya en kısa dönüş, -180..180
function renderKible(){
  const q=qibla(city.lat,city.lng),t=getDay(...today()),k=kibleSaati(city.lat,city.lng,t.gunes,t.aksam);
  $("needle").setAttribute("transform",`rotate(${q.toFixed(2)} 160 160)`);
  yaz("qDist",`${ek3(Math.round(distKm(city.lat,city.lng)))} km`);yaz("qAci",`${Math.round(q)}° ${yon(q).toLocaleLowerCase("tr")}`);
  $("qSaatS").hidden=!k;if(k)yaz("qSaat",hhmm(k,t._off));
  gunesCiz();applyHeading();
}
function gunesCiz(){const g=gunesKonum(city.lat,city.lng,Date.now()),v=g.alt>2;$("gunesYon").toggleAttribute("hidden",!v);if(v)$("gunesYon").setAttribute("transform",`rotate(${g.az.toFixed(1)} 160 160)`);
  if(pusMod==="gunes"&&!v)pusMod="yok";return v}
setInterval(()=>{if(view==="v-kible"&&!document.hidden){gunesCiz();if(pusMod!=="acik")applyHeading()}},20000);
function applyHeading(){
  const q=qibla(city.lat,city.lng),acik=pusMod==="acik"&&heading!==null,hedef=acik?-heading:pusMod==="gunes"?-q:0,P=$("compass");
  donus+=kisaYol(hedef,donus); // kadran en kısa yönden döner
  $("dial").classList.toggle("yumusak",!acik);$("dial").style.transform=`rotate(${donus.toFixed(2)}deg)`;
  P.classList.toggle("gunesle",pusMod==="gunes");$("yay").toggleAttribute("hidden",!acik);
  $("qAyar").hidden=!(NATIVE&&pusMod!=="acik"&&pusNeden==="izin");
  yaz2($("compassBtn").lastElementChild,acik||pusMod==="ac"?"Pusulayı durdur":pusMod?"Yeniden dene":"Pusulayı başlat");
  if(!acik){
    hizali=false;P.classList.remove("hiza");derece("",Math.round(q)+"°");
    yaz("qStatus",pusMod==="ac"?"Pusula açılıyor…":pusMod==="gunes"?"Güneş simgesi gökteki güneşe bakana kadar dönün. O anda telefonun üst kenarı kıbleyi gösterir.":pusMod==="yok"?NEDEN[pusNeden]:`Kıble yönü ${yon(q).toLocaleLowerCase("tr")}`);
    yaz("qIpucu",pusMod==="gunes"?NEDEN[pusNeden]:pusMod==="yok"?`Başka bir pusulanız varsa ${Math.round(q)}° yönüne dönün.`:"Pusulayı başlatınca telefon sizi kıbleye yönlendirir.");
    return;
  }
  const fark=kisaYol(q,heading),a=Math.abs(fark),ok=a<(hizali?9:5); // 5°'de girer, 9°'de çıkar: fotoğraf titremez
  if(ok&&!hizali)buzz(60);hizali=ok;P.classList.toggle("hiza",ok);
  const y=$("yay");y.setAttribute("stroke-dasharray",`${ok?0:a.toFixed(1)} 360`);y.setAttribute("transform",fark>0?"rotate(-90 160 160)":"matrix(-1 0 0 1 320 0) rotate(-90 160 160)");if(ok)y.setAttribute("hidden","");
  if(ok)derece("","Kıble");else derece(fark>0?"saga":"sola",Math.round(a)+"°");
  yaz("qStatus",ok?"Telefonun üst kenarı Kâbe'yi gösteriyor.":fark>0?"Sağa dönün":"Sola dönün");
  yaz("qIpucu",zayif?"Pusula kararsız. Telefonu havada 8 çizerek çevirin; metalden ve mıknatıslı kılıftan uzaklaştırın.":$("gunesYon").hasAttribute("hidden")?"Telefonu yere paralel tutun; metalden ve mıknatıslı kılıftan uzak durun.":"Telefonu yere paralel tutun. Pusula doğruysa güneş simgesi gökteki güneşle aynı yöndedir.");
}
const yaz2=(e,t)=>{if(e.textContent!==t)e.textContent=t};
let dereceK="";function derece(i,t){const k=i+t;if(k===dereceK)return;dereceK=k;$("qDeg").innerHTML=(i==="saga"?ico("saga"):i==="sola"?ico("sola"):"")+`<span>${esc(t)}</span>`}
const NEDEN={
  izin:NATIVE?"Pusula için konum izni gerekiyor. Ayarlardan konum iznini açın, sonra yeniden deneyin.":"Hareket ve yön izni verilmedi. Sayfayı kapatıp yeniden açın, sorulduğunda izin verin.",
  onizleme:"Bu önizleme, telefonun pusulasını kullanamıyor. Sayfayı Safari veya Chrome'da açın.",
  yok:"Bu cihazda pusula algılayıcısı yok.",
  ses:"Pusuladan veri gelmedi. Telefonu biraz hareket ettirip yeniden deneyin."
};
const Compass=(()=>{
  let on=false,timer=0,raf=0,hedef=null,son=0,izinler=null,izinD="";
  const cerceve=(()=>{try{return window.top!==window}catch(e){return true}})();
  // claude.ai önizlemesinde yön algılayıcısı ayrıca izin ister; varsa önceden hazırla
  async function hazirla(){try{if(!izinler&&window.claude&&window.claude.use)izinler=await window.claude.use("permissions");if(izinler)izinD=String(await izinler.state("motion"))}catch(e){}}
  const hazir=NATIVE?null:hazirla();
  function kare(t){
    raf=0;if(!on||hedef===null)return;
    const dt=Math.min(100,Math.max(1,t-son));son=t;const f=kisaYol(hedef,heading);
    heading=fix(Math.abs(f)<.1?hedef:heading+f*(1-Math.exp(-dt/140)),360);applyHeading();
    if(heading!==hedef)raf=requestAnimationFrame(kare);
  }
  function veri(h,manyetik,z){
    if(!on||!isFinite(h))return;clearTimeout(timer);zayif=!!z;
    hedef=fix(h+(manyetik?sapma(city.lat,city.lng):0),360);
    if(heading===null){heading=hedef;pusMod="acik";applyHeading()}
    else if(!raf){son=performance.now();raf=requestAnimationFrame(kare)}
  }
  function onOri(e){
    const ek=(screen.orientation&&screen.orientation.angle)||0;
    if(typeof e.webkitCompassHeading==="number"&&e.webkitCompassHeading>=0){const a=e.webkitCompassAccuracy;veri(e.webkitCompassHeading+ek,true,typeof a==="number"&&(a<0||a>30))}
    else if(e.absolute&&typeof e.alpha==="number")veri(360-e.alpha+ek,true,false);
  }
  function kapat(){on=false;clearTimeout(timer);cancelAnimationFrame(raf);raf=0;hedef=null;heading=null;zayif=false;
    if(NATIVE){post({type:"heading",on:false});post({type:"keepAwake",on:false})}
    removeEventListener("deviceorientationabsolute",onOri);removeEventListener("deviceorientation",onOri)}
  function hata(neden){try{sessionStorage.removeItem("ev-don")}catch(e){}kapat();pusNeden=NEDEN[neden]?neden:"ses";pusMod=gunesCiz()?"gunes":"yok";applyHeading()}
  async function start(){
    if(on)return;on=true;pusMod="ac";pusNeden="";applyHeading();
    if(NATIVE){post({type:"heading",on:true});post({type:"keepAwake",on:true});return}
    if(typeof DeviceOrientationEvent==="undefined")return hata("yok");
    if(!izinler&&window.claude)await Promise.race([hazir,new Promise(r=>setTimeout(r,1500))]);
    if(!on)return;
    if(izinler&&izinD!=="granted"){
      if(izinD==="unavailable")return hata("onizleme");
      try{sessionStorage.setItem("ev-don","v-kible")}catch(e){} // izin verilince sayfa yeniden yüklenir; Kıble'ye dönülür
      try{await izinler.request(["motion"])}catch(e){}
      try{izinD=String(await izinler.state("motion"))}catch(e){}
      if(!on)return;
      if(izinD==="unavailable")return hata("onizleme");
      if(izinD==="denied"||izinD==="prompt")return hata("izin");
    }
    if(DeviceOrientationEvent.requestPermission){
      let r="";try{r=await DeviceOrientationEvent.requestPermission()}catch(e){r="engel"}
      if(!on)return;if(r!=="granted")return hata(r==="engel"&&cerceve?"onizleme":"izin");
    }
    addEventListener("deviceorientationabsolute",onOri);addEventListener("deviceorientation",onOri);
    timer=setTimeout(()=>hata(cerceve?"onizleme":"yok"),2500);
  }
  function stop(){if(!on&&!pusMod)return;if(on)kapat();pusMod="";pusNeden="";applyHeading()}
  return{start,stop,hata,veri,toggle(){on?stop():start()}};
})();
$("compassBtn").onclick=()=>Compass.toggle();
$("qAyar").onclick=()=>post({type:"appSettings"});
// Uygulama kabuğundan: yön (derece), gerçek kuzey mi, doğruluk 0-3 | neden: izin, yok, ses
window.__evHeading=(h,gercek=1,dogruluk=3)=>Compass.veri(h,!gercek,dogruluk<2);
window.__evHeadingFailed=neden=>Compass.hata(neden);

/* ---------- Zikirmatik ---------- */
const CEVRE=2*Math.PI*140,halka=(el,o)=>{el.setAttribute("stroke-dasharray",CEVRE.toFixed(1));el.setAttribute("stroke-dashoffset",(CEVRE*(1-Math.min(1,o))).toFixed(1));el.style.opacity=o>0?1:0};
const Zikir=(()=>{
  const st=Object.assign({sel:"subhan",c:{},tur:{},tg:{},all:{},ozel:[]},jget("ev-zikir",{}));
  const list=()=>[...ZIKIR,...st.ozel],z=()=>list().find(x=>x.id===st.sel)||ZIKIR[0],hedef=()=>{const t=st.tg[z().id];return t===undefined?z().t:t},save=()=>jset("ev-zikir",st);
  function render(){
    const id=z().id,c=st.c[id]||0,t=hedef();
    $("zChips").innerHTML=list().map(x=>`<button aria-pressed="${x.id===id}" data-z="${x.id}">${esc(x.n)}</button>`).join("");
    $("zAr").textContent=z().ar||"";$("zAr").hidden=!z().ar;$("zAd").textContent=z().n;$("zCount").textContent=c;$("zOf").textContent=t?`hedef ${t}`:"hedefsiz";
    halka($("zRing"),t?c/t:0);$("zTur").textContent=st.tur[id]||0;$("zToday").textContent=ek3(st.day===todayKey()?st.total||0:0);$("zAll").textContent=ek3(st.all[id]||0);
    $("zTarget").textContent=`Hedef: ${t||"yok"}`;$("zDel").hidden=!st.ozel.some(x=>x.id===id);
  }
  $("zBtn").onclick=()=>{const id=z().id;if(st.day!==todayKey()){st.day=todayKey();st.total=0}st.total=(st.total||0)+1;st.all[id]=(st.all[id]||0)+1;st.c[id]=(st.c[id]||0)+1;const t=hedef();if(t&&st.c[id]>=t){st.c[id]=0;st.tur[id]=(st.tur[id]||0)+1;buzz(300);toast(`${t} tamamlandı`)}else buzz(15);save();render()};
  $("zChips").onclick=e=>{const b=e.target.closest("[data-z]");if(b){st.sel=b.dataset.z;save();const s=$("zChips").scrollLeft;render();$("zChips").scrollLeft=s}};
  $("zReset").onclick=()=>{const id=z().id,o=[st.c[id],st.tur[id]];st.c[id]=0;st.tur[id]=0;save();render();toast("Sayaç sıfırlandı",()=>{[st.c[id],st.tur[id]]=o;save();render()})};
  $("zTarget").onclick=()=>{const id=z().id,o=[...new Set([z().t,33,99,100,500,1000,0])],i=o.indexOf(hedef());st.tg[id]=o[(i+1)%o.length];st.c[id]=0;save();render()};
  $("zAdd").onclick=()=>{const n=$("zNew").value.trim();if(!n)return $("zNew").focus();const id="o"+Date.now();st.ozel.push({id,n,t:Math.max(0,Math.round(+$("zNewT").value||33))});st.sel=id;save();$("zNew").value="";$("zNewT").value="";render();$("zChips").scrollLeft=1e5;window.scrollTo({top:0,behavior:"smooth"});toast("Zikir eklendi")};
  $("zDel").onclick=()=>{const id=z().id,i=st.ozel.findIndex(x=>x.id===id),o=st.ozel[i];st.ozel.splice(i,1);st.sel="subhan";save();render();toast("Zikir silindi",()=>{st.ozel.splice(i,0,o);st.sel=id;save();render()})};
  return{render};
})();
const Tesbihat=(()=>{
  let i=0,c=0;const kursi=()=>DUALAR.find(d=>/Kürsî/.test(d.n));
  function render(){const s=TESBIHAT[i],bitti=i>=TESBIHAT.length;
    $("tsAdim").innerHTML=TESBIHAT.map((_,k)=>`<i class="${k<i?"bit":k===i?"on":""}"></i>`).join("");
    if(bitti){$("tsAd").textContent="Allah kabul etsin";$("tsAr").hidden=true;$("tsOk").hidden=false;$("tsOk").textContent="Tesbihat tamamlandı. Şimdi duanızı edebilirsiniz.";$("tsTr").textContent="";$("tsC").textContent="✓";$("tsO").textContent="";halka($("tsRing"),1);return}
    const k=s.kursi?kursi():s;$("tsAd").textContent=s.n;$("tsAr").hidden=false;$("tsAr").textContent=k.ar;$("tsOk").textContent=k.ok;$("tsOk").hidden=k.ok===s.n+".";$("tsTr").textContent=s.tr;$("tsC").textContent=s.t===1?"":s.t-c;$("tsC").hidden=s.t===1;$("tsO").textContent=s.t===1?"Okudum":"kaldı";halka($("tsRing"),c/s.t)}
  $("tsBtn").onclick=()=>{if(i>=TESBIHAT.length)return;c++;if(c>=TESBIHAT[i].t){i++;c=0;buzz(i>=TESBIHAT.length?400:180)}else buzz(15);render()};
  $("tsGeri").onclick=()=>{if(c)c=0;else if(i)i--;render()};$("tsBas").onclick=()=>{i=0;c=0;render()};
  return{ac(){i=0;c=0;render()}};
})();

/* ---------- Kur'an ---------- */
let KU=null,kListe="sure",okS=0,okT=0;
const Kur=()=>KU||(KU=JSON.parse($("kuran").textContent)),arNo=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const once=(a,b)=>a[0]<b[0]||(a[0]===b[0]&&a[1]<=b[1]);
const bul=(L,s,a)=>{let r=1;for(let i=0;i<L.length;i++)if(once(L[i],[s,a]))r=i+1;else break;return r};
const kalanYer=()=>jget("ev-oku",null);
function renderKuran(){
  const K=Kur(),y=kalanYer();
  $("kaldigim").innerHTML=ico("bookmark-simple","f")+(y?`<span class="x"><b>${K.n[y.s-1]} suresi, ${y.a}. ayet</b><small>Kaldığınız yer, ${bul(K.j,y.s,y.a)}. cüz ${bul(K.p,y.s,y.a)}. sayfa</small></span>`:`<span class="x"><b>Okumaya başlayın</b><small>Fâtiha suresinden</small></span>`)+ico("caret-right");
  $$("[data-kl]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.kl===kListe));$("kAra").hidden=kListe!=="sure";kCiz();
}
function kCiz(){const K=Kur();
  if(kListe==="cuz"){const H=jget("ev-hatim",{done:[]}).done||[];$("kListe").innerHTML=K.j.map(([s,a],i)=>`<button class="satir" data-s="${s}" data-a="${a}"><span class="sno">${i+1}</span><span class="x"><b>${i+1}. cüz</b><small>${K.n[s-1]} ${a}. ayetten${H.includes(i+1)?", okundu":""}</small></span>${ico("caret-right")}</button>`).join("");return}
  const q=norm($("kAra").value.replace(/suresi/i,"")),L=K.n.map((n,i)=>i).filter(i=>!q||norm(K.n[i]).includes(q)||String(i+1)===q);
  $("kListe").innerHTML=L.map(i=>`<button class="satir" data-s="${i+1}" data-a="1"><span class="sno">${i+1}</span><span class="x"><b>${K.n[i]}</b><small>${K.t[i].split("\n").length} ayet, ${K.m[i]?"Medine":"Mekke"} dönemi</small></span><span class="sar" lang="ar">${K.a[i]}</span></button>`).join("")||`<p class="bosluk">Bu adla bir sure yok. Sure adını ya da numarasını yazın.</p>`;
}
$$("[data-kl]").forEach(b=>b.onclick=()=>{kListe=b.dataset.kl;renderKuran()});$("kAra").oninput=kCiz;
$("kListe").onclick=e=>{const b=e.target.closest("[data-s]");if(b)okuAc(+b.dataset.s,+b.dataset.a)};
$("kaldigim").onclick=()=>{const y=kalanYer()||{s:1,a:1};okuAc(y.s,y.a)};
function okuAc(s,a,yerinde){
  const K=Kur();okS=s;const V=K.t[s-1].split("\n");
  $("okAr").textContent="سورة "+K.a[s-1];$("okBilgi").textContent=`${V.length} ayet, ${K.m[s-1]?"Medine":"Mekke"} dönemi`;
  $("okMetin").innerHTML=(s!==1&&s!==9?`<span class="be">${K.t[0].split("\n")[0]}</span>`:"")+V.map((v,i)=>`<span data-a="${i+1}">${v} <span class="no">۝${arNo(i+1)}</span></span> `).join("");
  const o=$("okOnce"),n=$("okSonra");o.style.visibility=s>1?"":"hidden";n.style.visibility=s<114?"":"hidden";o.lastElementChild.textContent=K.n[s-2]||"";n.firstElementChild.textContent=K.n[s]||"";
  if(!yerinde&&view!=="v-oku")git("v-oku");baslik(K.n[s-1],`${s}. sure, ${bul(K.j,s,a||1)}. cüz`);
  if(a>1)requestAnimationFrame(()=>{const el=document.querySelector(`#okMetin [data-a="${a}"]`);if(el){window.scrollTo(0,el.getBoundingClientRect().top+scrollY-110);isaret(a)}});else window.scrollTo(0,0);
  yerKaydet(a||1);
}
function isaret(a){$$("#okMetin .son").forEach(x=>x.classList.remove("son"));const e=document.querySelector(`#okMetin [data-a="${a}"]`);if(e)e.classList.add("son")}
function yerKaydet(a){jset("ev-oku",{s:okS,a});baslik(Kur().n[okS-1],`${okS}. sure, ${bul(Kur().j,okS,a)}. cüz, ${bul(Kur().p,okS,a)}. sayfa`)}
$("okMetin").onclick=e=>{const b=e.target.closest("[data-a]");if(b){isaret(+b.dataset.a);yerKaydet(+b.dataset.a);toast(`Kaldığınız yer: ${b.dataset.a}. ayet`)}};
$("okOnce").onclick=()=>okuAc(okS-1,1,true);$("okSonra").onclick=()=>okuAc(okS+1,1,true);
addEventListener("scroll",()=>{if(view!=="v-oku")return;clearTimeout(okT);okT=setTimeout(()=>{const V=$$("#okMetin [data-a]"),e=V.find(x=>{const r=x.getBoundingClientRect();return r.top>=70&&r.top<innerHeight-120})||V.find(x=>x.getBoundingClientRect().bottom>90);if(e)yerKaydet(+e.dataset.a)},400)},{passive:true});
const ARZ=[1.35,1.5,1.7,1.95,2.25,2.6];let arz=Math.min(5,Math.max(0,parseInt(store.get("ev-arz")??"2",10)||0));
function arzUygula(){document.documentElement.style.setProperty("--arz",ARZ[arz]+"rem");$("arzV").textContent=Math.round(ARZ[arz]/1.7*100)+"%";$("arzE").disabled=arz===0;$("arzA").disabled=arz===5}
$("arzE").onclick=()=>{arz--;store.set("ev-arz",arz);arzUygula()};$("arzA").onclick=()=>{arz++;store.set("ev-arz",arz);arzUygula()};arzUygula();

/* ---------- Sureler, dualar, esma, hadis, rehber ---------- */
const metinKart=(s,alt,ac)=>`<details class="kart"${ac?" open":""}><summary><span class="x"><b>${s.n}</b>${alt?`<small>${alt}</small>`:""}</span>${ico("caret-down")}</summary><div class="govde"><p class="ar" lang="ar">${s.ar}</p><p class="okunus">${s.ok}</p><p class="anlam">${s.tr}</p></div></details>`;
function renderSureler(){if(!$("sureList").childElementCount)$("sureList").innerHTML=SURELER.map((s,k)=>metinKart(s,`${s.no}. sure`,!k)).join("")}
let duaK="Hepsi";
function renderDualar(){const K=["Hepsi",...new Set(DUALAR.map(d=>d.k))];$("duaCip").innerHTML=K.map(k=>`<button data-k="${k}" aria-pressed="${k===duaK}">${k}</button>`).join("");$("duaList").innerHTML=DUALAR.filter(d=>duaK==="Hepsi"||d.k===duaK).map((d,i)=>metinKart(d,duaK==="Hepsi"?d.k:"",!i)).join("")}
$("duaCip").onclick=e=>{const b=e.target.closest("[data-k]");if(b){duaK=b.dataset.k;const s=$("duaCip").scrollLeft;renderDualar();$("duaCip").scrollLeft=s}};
function renderEsma(){if(!$("esmaList").childElementCount)$("esmaList").innerHTML=ESMA.map(e=>`<div><p class="ar" lang="ar">${e[0]}</p><b>${e[1]}</b><small>${e[2]}</small></div>`).join("")}
let hadisShift=0;
function hadisIndex(){const t=getDay(...today()),n=Date.now();let s=0;KEYS.forEach((k,i)=>{if(n>=t[k])s=i});return((dayNo()*6+s+hadisShift)%HADIS.length+HADIS.length)%HADIS.length}
function renderHadis(){const h=HADIS[hadisIndex()];$("hadisT").textContent=h.t;$("hadisS").textContent=h.s}
$("hadisPrev").onclick=()=>{hadisShift--;renderHadis()};$("hadisNext").onclick=()=>{hadisShift++;renderHadis()};$("hadisShare").onclick=()=>{const h=HADIS[hadisIndex()];shareText(`${h.t}\n(${h.s})`)};
function renderRehber(){if($("rehList").childElementCount)return;
  const blok=b=>(b.h?`<h3>${b.h}</h3>`:"")+(b.ol?`<ol>${b.ol.map(x=>`<li>${x}</li>`).join("")}</ol>`:"")+(b.ul?`<ul>${b.ul.map(x=>`<li>${x}</li>`).join("")}</ul>`:"")+(b.p?`<p class="okunus">${b.p}</p>`:"")+(b.tb?`<table class="rek"><thead><tr>${b.tb[0].map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${b.tb.slice(1).map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`:"");
  $("rehList").innerHTML=REHBER.map(r=>`<details class="kart"><summary>${ico(r.i,"f aks")}<span class="x"><b>${r.n}</b><small>${r.a}</small></span>${ico("caret-down")}</summary><div class="govde">${r.b.map(blok).join("")}</div></details>`).join("")}
function renderEvents(){const [y,m,d]=today(),ev=religiousDays(y,m,d,380).filter(e=>e.i>=0);
  $("evList").innerHTML=ev.map((e,k)=>`<div class="satir${k?"":" vurgu"}"><span class="gunk"><b>${e.c}</b><small>${AYLAR[e.b-1]}</small></span><span class="x"><b>${e.n}</b><small>${GUNLER[e.w]}${e.kandil?" akşamı":""}, ${e.h.d} ${HICRI[e.h.m-1]} ${e.h.y}</small></span><span class="sag">${e.i===0?"Bugün":e.i===1?"Yarın":e.i+" gün"}</span></div>`).join("")}

/* ---------- Hatim ---------- */
const hatimOku=()=>Object.assign({done:[],count:0},jget("ev-hatim",{}));
function renderHatim(){
  const H=hatimOku();$("hatimGrid").innerHTML=Array.from({length:30},(_,k)=>`<button data-c="${k+1}" aria-pressed="${H.done.includes(k+1)}" aria-label="${k+1}. cüz">${k+1}</button>`).join("");
  $("hatimPct").textContent=`${H.done.length} / 30 cüz`;$("hatimBar").style.width=H.done.length/30*100+"%";$("hatimCount").textContent=H.count?`${H.count} hatim tamamlandı`:"";
  $("hatimHedef").value=H.hedef||"";$("hatimHedef").min=todayKey();
  const kal=30-H.done.length,g=H.hedef?Math.round((Date.parse(H.hedef)-Date.parse(todayKey()))/864e5)+1:0;
  $("hatimPlan").innerHTML=!H.hedef?"Bir gün seçin, günde kaç sayfa okumanız gerektiğini gösterelim.":g<1?"Seçtiğiniz gün geçti. Yeni bir gün seçin.":`${g} günde bitirmek için günde yaklaşık <b class="aks">${Math.ceil(kal*20/g)} sayfa</b> okuyun.`;
}
$("hatimGrid").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;const H=hatimOku(),c=+b.dataset.c,i=H.done.indexOf(c);if(i>=0)H.done.splice(i,1);else H.done.push(c);buzz(15);if(H.done.length===30){H.count++;H.done=[];H.hedef="";buzz(400);toast("Hatminiz kabul olsun")}jset("ev-hatim",H);renderHatim()};
$("hatimHedef").onchange=e=>{const H=hatimOku();H.hedef=e.target.value;jset("ev-hatim",H);renderHatim()};
$("hatimReset").onclick=()=>{const H=hatimOku(),o=JSON.stringify(H);H.done=[];jset("ev-hatim",H);renderHatim();toast("Cüzler sıfırlandı",()=>{store.set("ev-hatim",o);renderHatim()})};
$("hatimOku").onclick=()=>{const y=kalanYer()||{s:1,a:1};okuAc(y.s,y.a)};

/* ---------- Namaz takibi bölümü ---------- */
let takipGun=0,takipAy=0;
function renderTakip(){
  const A=amelOku(),T=today(),[y,m,d]=addDays(...T,takipGun),kz=jget("ev-kazaek",{});
  $("tkSeri").textContent=seri(A);
  const ay0=new Date(Date.UTC(T[0],T[1]-1+takipAy,1)),ay=ay0.getUTCFullYear(),am=ay0.getUTCMonth()+1,gs=new Date(Date.UTC(ay,am,0)).getUTCDate();
  let buAy=0,top=0;for(let g=1;g<=T[2];g++)buAy+=sayBes(A,amelKey(T[0],T[1],g));for(let i=0;i<30;i++)top+=sayBes(A,amelKey(...addDays(...T,-i)));
  $("tkAy").textContent=buAy;$("tkYuz").textContent="%"+Math.round(top/150*100);
  $("tkAyAd").textContent=`${AYLAR[am-1]} ${ay}`;$("tkSonra").disabled=takipAy>=0;
  const bos=(dow(ay,am,1)+6)%7,C=2*Math.PI*17;
  $("tkGrid").innerHTML=["Pt","Sa","Ça","Pe","Cu","Ct","Pz"].map(x=>`<span>${x}</span>`).join("")+"<i></i>".repeat(bos)+Array.from({length:gs},(_,i)=>{const g=i+1,off=dayNum(ay,am,g)-dayNum(...T),n=sayBes(A,amelKey(ay,am,g));return `<button data-o="${off}" ${off>0?"disabled":""} class="${off===takipGun?"sec1":""}" aria-label="${g} ${AYLAR[am-1]}, ${n} vakit"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="${off===takipGun?"var(--firuze-bg)":"none"}" stroke="var(--panel2)" stroke-width="3"/>${n?`<circle cx="20" cy="20" r="17" fill="none" stroke="var(--firuze)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-n/5)}" transform="rotate(-90 20 20)"/>`:""}</svg><span style="position:relative;font-size:inherit;color:inherit;padding:0">${g}</span></button>`}).join("");
  $("amelDate").textContent=takipGun===0?"Bugün":takipGun===-1?"Dün":`${d} ${AYLAR[m-1]} ${GUNLER[dow(y,m,d)]}`;
  const k=amelKey(y,m,d),rec=A[k]||[],t=getDay(y,m,d),now=Date.now(),V={sabah:"imsak",ogle:"ogle",ikindi:"ikindi",aksam:"aksam",yatsi:"yatsi"};
  $("amelList").innerHTML=AMEL.map(([id,n])=>{const kapali=takipGun===0&&V[id]&&t[V[id]]>now;return `<label class="ayar"${kapali?' style="opacity:.45"':""}><span>${n}</span><input type="checkbox" data-a="${id}"${rec.includes(id)?" checked":""}${kapali?" disabled":""}></label>`}).join("");
  const eksik=BES.filter(b=>!rec.includes(b)),b=$("amelKaza");b.hidden=takipGun>=0||!eksik.length||!!kz[k];b.textContent=`Kılınmayan ${eksik.length} vakti kazaya ekle`;
  b.onclick=()=>{const K=jget("ev-kaza",{}),e0=JSON.stringify(K);eksik.forEach(x=>K[x]=(K[x]||0)+1);jset("ev-kaza",K);kz[k]=1;jset("ev-kazaek",kz);renderTakip();toast(`${eksik.length} vakit kazaya eklendi`,()=>{store.set("ev-kaza",e0);delete kz[k];jset("ev-kazaek",kz);renderTakip()})};
}
$("tkGrid").onclick=e=>{const b=e.target.closest("[data-o]");if(b&&!b.disabled){takipGun=+b.dataset.o;renderTakip()}};
$("amelList").onchange=e=>{amelDegis(amelKey(...addDays(...today(),takipGun)),e.target.dataset.a);renderTakip()};
$("tkOnce").onclick=()=>{takipAy--;renderTakip()};$("tkSonra").onclick=()=>{takipAy++;renderTakip()};

/* ---------- Kaza ---------- */
const KAZA=[["sabah","Sabah"],["ogle","Öğle"],["ikindi","İkindi"],["aksam","Akşam"],["yatsi","Yatsı"],["vitir","Vitir"],["oruc","Oruç (gün)"]];
function renderKaza(){const K=jget("ev-kaza",{});let t=0;
  $("kazaList").innerHTML=KAZA.map(([k,n])=>{const v=K[k]||0;if(k!=="oruc")t+=v;return `<div class="kz"><span>${n}</span><button data-k="${k}" data-d="-1" aria-label="${n}, bir azalt">${ico("minus")}</button><b>${ek3(v)}</b><button data-k="${k}" data-d="1" aria-label="${n}, bir artır">${ico("plus")}</button></div>`}).join("");
  $("kazaTot").textContent=t?`Toplam ${ek3(t)} vakit kaza namazı. Her gün birer vakit kılarsanız ${ek3(Math.ceil(Math.max(...KAZA.slice(0,6).map(([k])=>K[k]||0))))} günde biter.`:"Kayıtlı kaza namazı yok."}
$("kazaList").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;const K=jget("ev-kaza",{});K[b.dataset.k]=Math.max(0,(K[b.dataset.k]||0)+ +b.dataset.d);jset("ev-kaza",K);buzz(15);renderKaza()};
$("kazaAdd").onclick=()=>{const g=Math.round((+$("kazaYil").value||0)*365+(+$("kazaGun").value||0));if(g<=0)return toast("Yıl ya da gün yazın");const K=jget("ev-kaza",{}),o=JSON.stringify(K);["sabah","ogle","ikindi","aksam","yatsi","vitir"].forEach(k=>K[k]=(K[k]||0)+g);jset("ev-kaza",K);$("kazaYil").value=$("kazaGun").value="";renderKaza();toast(`Her vakte ${ek3(g)} eklendi`,()=>{store.set("ev-kaza",o);renderKaza()})};
$("kazaClear").onclick=()=>{const o=store.get("ev-kaza")||"{}";jset("ev-kaza",{});renderKaza();toast("Kaza kayıtları sıfırlandı",()=>{store.set("ev-kaza",o);renderKaza()})};

/* ---------- Ajanda ---------- */
function renderAjanda(){
  const T=todayKey(),L=jget("ev-ajanda",[]).sort((a,b)=>(a.d<T)-(b.d<T)||(a.d||"").localeCompare(b.d||""));if(!$("ajDate").value)$("ajDate").value=T;
  $("ajList").innerHTML=L.length?L.map(x=>{const p=(x.d||T).split("-").map(Number);return `<div class="satir"${x.d<T?' style="opacity:.5"':""}><span class="gunk"><b>${p[2]}</b><small>${AYLAR[p[1]-1]}</small></span><span class="x">${esc(x.t)}</span><button class="ok" data-i="${x.id}" aria-label="Notu sil">${ico("trash")}</button></div>`}).join(""):`<p class="bosluk">Henüz not yok. İlk notunuzu yukarıya yazın.</p>`}
$("ajList").onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;const o=store.get("ev-ajanda");jset("ev-ajanda",jget("ev-ajanda",[]).filter(x=>String(x.id)!==b.dataset.i));renderAjanda();toast("Not silindi",()=>{store.set("ev-ajanda",o);renderAjanda()})};
$("ajAdd").onclick=()=>{const t=$("ajText").value.trim();if(!t)return $("ajText").focus();const L=jget("ev-ajanda",[]);L.push({id:Date.now(),d:$("ajDate").value||todayKey(),t:t.slice(0,300)});jset("ev-ajanda",L);$("ajText").value="";renderAjanda()};

/* ---------- Zekat ---------- */
const NISAP_GR=80.18,num=v=>parseFloat(String(v).replace(/[^\d.,]/g,"").replace(/\./g,"").replace(",","."))||0,zIn=$$("[data-z]");
function renderZekat(){const Z=jget("ev-zekat",{});zIn.forEach(i=>{if(i.value===""&&Z[i.dataset.z])i.value=Z[i.dataset.z]});calcZekat()}
function calcZekat(){
  const Z={};zIn.forEach(i=>Z[i.dataset.z]=i.value);jset("ev-zekat",Z);const g=num(Z.fiyat),f=n=>n.toLocaleString("tr-TR",{maximumFractionDigits:0})+" ₺";
  const v=num(Z.nakit)+num(Z.doviz)+num(Z.altin)*g+num(Z.gumus)+num(Z.ticari)+num(Z.alacak)-num(Z.borc),n=NISAP_GR*g;
  $("zekatOut").innerHTML=!g?`<p class="kucuk">Nisabı hesaplamak için önce gram altın fiyatını yazın.</p>`:v>=n?`<span class="kucuk">Verilecek zekat</span><span class="buyuk aks">${f(v/40)}</span><p class="kucuk">Net varlığınız ${f(v)}, nisap ${f(n)}.</p>`:`<span class="kucuk">Zekat gerekmiyor</span><p>Net varlığınız ${f(v)}, nisabın (${f(n)}) altında.</p>`}
zIn.forEach(i=>i.oninput=calcZekat);

/* ---------- Tarih çevirici ---------- */
function renderTakvim(){if(!$("tkM").value)$("tkM").value=todayKey();
  if(!$("tkHy").childElementCount){const h=hParts(...today())||{y:1448,m:1,d:1},o=(n,s,f)=>Array.from({length:n},(_,k)=>f(k)).join("");
    $("tkHy").innerHTML=o(121,0,k=>`<option${h.y-100+k===h.y?" selected":""}>${h.y-100+k}</option>`);$("tkHm").innerHTML=HICRI.map((n,k)=>`<option value="${k+1}"${k+1===h.m?" selected":""}>${n}</option>`).join("");$("tkHd").innerHTML=o(30,0,k=>`<option${k+1===h.d?" selected":""}>${k+1}</option>`)}
  m2h();h2m()}
function m2h(){const v=$("tkM").value;if(!v)return;const [y,m,d]=v.split("-").map(Number),h=hParts(y,m,d);$("tkMout").textContent=h?`${h.d} ${HICRI[h.m-1]} ${h.y} ${GUNLER[dow(y,m,d)]}`:"Bu telefon Hicri takvimi desteklemiyor"}
function h2m(){const hy=+$("tkHy").value,hm=+$("tkHm").value,hd=+$("tkHd").value,base=Date.UTC(622,6,16)+(Math.round((hy-1)*354.367+(hm-1)*29.53+hd)-1)*864e5;
  for(let o=-40;o<=40;o++){const t=new Date(base+o*864e5),y=t.getUTCFullYear(),m=t.getUTCMonth()+1,d=t.getUTCDate(),h=hParts(y,m,d);if(h&&h.y===hy&&h.m===hm&&h.d===hd){$("tkHout").textContent=`${d} ${AYLAR[m-1]} ${y} ${GUNLER[dow(y,m,d)]}`;return}}
  $("tkHout").textContent="Bu ay 29 gün çekiyor, 30. günü yok"}
$("tkM").oninput=m2h;["tkHy","tkHm","tkHd"].forEach(i=>$(i).onchange=h2m);

/* ---------- Tebrik ---------- */
let tebrikKind="Cuma";
function renderTebrik(){$("tbChips").innerHTML=Object.keys(TEBRIK).map(k=>`<button aria-pressed="${k===tebrikKind}" data-t="${k}">${k}</button>`).join("");$("tbList").innerHTML=TEBRIK[tebrikKind].map((t,i)=>`<div class="kart ic"><p>${t}</p><button class="btn" data-i="${i}" style="align-self:flex-start">${ico("share-network")}Paylaş</button></div>`).join("")}
$("tbChips").onclick=e=>{const b=e.target.closest("[data-t]");if(b){tebrikKind=b.dataset.t;renderTebrik()}};$("tbList").onclick=e=>{const b=e.target.closest("[data-i]");if(b)shareText(TEBRIK[tebrikKind][+b.dataset.i])};

/* ---------- Ayet ekranı ---------- */
let asTimer=0,asIdx=0;
function showVerse(i){const a=AYAT[i];$("asAr").textContent=a.ar;$("asTr").textContent=a.tr;$("asSrc").textContent=srcText(a)}
const kisaAyet=i=>{for(let k=0;k<AYAT.length;k++){const j=(i+k)%AYAT.length;if(AYAT[j].tr.length<190)return j}return i};
function openAyet(){asIdx=kisaAyet(SESSION_AYAH);showVerse(asIdx);document.body.classList.add("ayet-modu");tick();clearInterval(asTimer);asTimer=setInterval(()=>{$("ekran").classList.add("gecis");setTimeout(()=>{asIdx=kisaAyet(asIdx+1);showVerse(asIdx);$("ekran").classList.remove("gecis")},700)},20000);post({type:"keepAwake",on:true})}
function closeAyet(){if(!document.body.classList.contains("ayet-modu"))return;document.body.classList.remove("ayet-modu");clearInterval(asTimer);post({type:"keepAwake",on:false});Gok.draw(true)}
$("topAyet").onclick=openAyet;$("closeAyet").onclick=closeAyet;

/* ---------- Şehir ---------- */
function renderCities(){
  const q=norm($("search").value.trim()),match=c=>!q||norm(c.n).includes(q)||norm(c.c).includes(q),Y=jget("ev-sehirler",[]);
  const row=c=>`<div class="seh ${c.n===city.n?"sel":""}"><button class="s" data-city="${c.n}">${c.n}${c.abroad?`<small>${c.c}</small>`:""}</button><button class="y" data-yil="${c.n}" aria-pressed="${Y.includes(c.n)}" aria-label="${c.n} sık kullanılanlara">${ico("star-fill")}</button></div>`;
  const f=ALL.filter(c=>Y.includes(c.n)&&match(c)),a=IL.filter(match),b=ABROAD.filter(match);
  $("cities").innerHTML=(f.length?`<h3>Sık kullanılanlar</h3>${f.map(row).join("")}`:"")+(a.length?`<h3>Türkiye</h3>${a.map(row).join("")}`:"")+(b.length?`<h3>Yurt dışı</h3>${b.map(row).join("")}`:"")||`<p class="bosluk">Bu adla bir şehir yok. İlçe için il adını yazın ya da konumunuzu kullanın.</p>`;
}
function openSheet(){$("search").value="";renderCities();$("sheet").classList.add("on");$("cities").scrollTop=0}
function closeSheet(){$("sheet").classList.remove("on")}
function setCity(c,manual){city=c;cache={};store.set("ev-city",c.n);if(manual)store.set("ev-autoloc","0");dayOffset=0;lastKey=lastDay="";lastNextAt=0;closeSheet();tick();Gok.draw(true)}
$("cityBtn").onclick=openSheet;$("closeSheet").onclick=closeSheet;$("sheet").onclick=e=>{if(e.target.id==="sheet")closeSheet()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSheet();closeAyet()}});$("search").oninput=renderCities;
$("cities").onclick=e=>{const y=e.target.closest("[data-yil]"),b=e.target.closest("[data-city]");if(y){const Y=jget("ev-sehirler",[]),i=Y.indexOf(y.dataset.yil);if(i>=0)Y.splice(i,1);else Y.push(y.dataset.yil);jset("ev-sehirler",Y);const s=$("cities").scrollTop;renderCities();$("cities").scrollTop=s}else if(b)setCity(ALL.find(c=>c.n===b.dataset.city),true)};
// Konum yalnızca telefonda kullanılır; şehir adı internetsiz, listedeki en yakın şehirden bulunur.
function nearestCity(lat,lng){let best=null,bd=1e9;for(const c of ALL){const p1=lat*D2R,p2=c.lat*D2R,dl=(c.lng-lng)*D2R,dd=Math.acos(Math.min(1,Math.sin(p1)*Math.sin(p2)+Math.cos(p1)*Math.cos(p2)*Math.cos(dl)))*6371;if(dd<bd){bd=dd;best=c}}return bd<150?best:null}
function locate(silent){
  if(!silent)$("locateTxt").textContent="Konum alınıyor…";if(NATIVE)return post({type:"locate",silent:!!silent});
  if(!navigator.geolocation){if(!silent)__evLocateFailed("Bu tarayıcı konum vermiyor. Listeden şehir seçin.");return}
  try{navigator.geolocation.getCurrentPosition(p=>__evLocated(Math.round(p.coords.latitude*1000)/1000,Math.round(p.coords.longitude*1000)/1000),()=>{if(!silent)__evLocateFailed("Konum izni yok. Listeden şehir seçin.")},{timeout:15000,maximumAge:600000})}catch(e){if(!silent)__evLocateFailed()}
}
$("locateBtn").onclick=()=>{store.set("ev-autoloc","1");locate(false)};
window.__evLocated=(lat,lng)=>{let tz=TR;try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||TR}catch(e){}const near=nearestCity(lat,lng),c={n:"Konumum",label:near?near.n:"Konumum",lat,lng,tz,c:"",abroad:tz!==TR};$("locateTxt").textContent="Konumumu bul";const same=city.n==="Konumum"&&Math.abs(city.lat-lat)<.01&&Math.abs(city.lng-lng)<.01;jset("ev-loc",c);if(!same)setCity(c);else closeSheet()};
window.__evLocateFailed=msg=>{$("locateTxt").textContent=msg||"Konum alınamadı. İzinleri kontrol edin."};

/* ---------- Ayarlar ---------- */
function temaUygula(){const s=store.get("ev-tema")||"dark",k=prevNext(Date.now()).prev.k,t=s==="auto"?(["gunes","ogle","ikindi"].includes(k)?"light":"dark"):s;if(document.body.dataset.theme!==t){document.body.dataset.theme=t;Gok.draw(true)}}
function yaziUygula(){document.documentElement.dataset.yazi=store.get("ev-yazi")||"0"}yaziUygula();
function renderAyar(){
  const t=store.get("ev-tema")||"dark",y=store.get("ev-yazi")||"0";
  $$("#sTema button").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.v===t);b.onclick=()=>{store.set("ev-tema",b.dataset.v);temaUygula();renderAyar()}});
  $$("#sYazi button").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.v===y);b.onclick=()=>{store.set("ev-yazi",b.dataset.v);yaziUygula();renderAyar()}});
  $("adjList").innerHTML=KEYS.map(k=>{const v=ADJ[k]||0;return `<div class="ayar"><span>${NAMES[k]}<small>${hhmm(getDay(...today())[k],getDay(...today())._off)}</small></span><span class="art"><button data-j="${k}" data-d="-1" aria-label="${NAMES[k]}, 1 dakika geri">${ico("minus")}</button><b>${v>0?"+":""}${v} dk</b><button data-j="${k}" data-d="1" aria-label="${NAMES[k]}, 1 dakika ileri">${ico("plus")}</button></span></div>`}).join("");
}
$("adjList").onclick=e=>{const b=e.target.closest("[data-j]");if(!b)return;const k=b.dataset.j;ADJ[k]=Math.max(-30,Math.min(30,(ADJ[k]||0)+ +b.dataset.d));jset("ev-ayar",ADJ);cache={};lastKey="";renderAyar();tick();if(NATIVE)scheduleSoon()};
$("policyBtn").onclick=()=>{if(NATIVE)post({type:"openPolicy"});else window.open("https://claude.ai/artifact/EM7ZAazbNcWadAa5etWPrW","_blank")};

/* ---------- Bildirimler ---------- */
var NS=Object.assign({lead:1,sound:true,withAyah:true,ayah:true,cuma:true,gun:true,t1:"08:00",t3:"14:30",t2:"21:30"},jget("ev-notif",{}));
NS.vakit=Object.assign({imsak:true,gunes:false,ogle:true,ikindi:true,aksam:true,yatsi:true},NS.vakit);if(NS.early===false)NS.lead=0;delete NS.early;
function saveNS(){jset("ev-notif",NS);scheduleSoon()}
$$("#v-notif [data-k]").forEach(i=>{i.checked=!!NS.vakit[i.dataset.k];i.onchange=()=>{NS.vakit[i.dataset.k]=i.checked;saveNS()}});
for(const k of ["sound","withAyah","ayah","cuma","gun"]){$("n-"+k).checked=!!NS[k];$("n-"+k).onchange=e=>{NS[k]=e.target.checked;saveNS()}}
for(const k of ["t1","t2","t3"]){$("n-"+k).value=NS[k];$("n-"+k).onchange=e=>{if(e.target.value)NS[k]=e.target.value;saveNS()}}
$("n-lead").value=String(NS.lead);$("n-lead").onchange=e=>{NS.lead=+e.target.value;saveNS()};
$("exactBtn").onclick=()=>post({type:"appSettings"});if(NATIVE)$("lockNote").hidden=true;
let schedT=0;function scheduleSoon(){clearTimeout(schedT);schedT=setTimeout(buildSchedule,600)}
function planla(now){
  const [y,m,d]=today(),items=[],E=religiousDays(y,m,d,9);
  for(let i=0;i<7;i++){
    const [a,b,c]=addDays(y,m,d,i),t=getDay(a,b,c),w=dow(a,b,c),h=hParts(a,b,c),ram=h&&h.m===9,yerel=hm=>{const [H,M]=String(hm).split(":").map(Number);return Date.UTC(a,b-1,c,H,M)-t._off*3600000},ekle=o=>{if(o.at>now)items.push(o)};
    KEYS.forEach(k=>{if(!NS.vakit[k])return;const ezan=k!=="gunes",L=ezan?NS.lead:0,tm=hhmm(t[k],t._off),ad=ram&&k==="aksam"?"İftar":ram&&k==="imsak"?"Sahur (imsak)":NAMES[k];
      ekle({at:t[k]-L*DK,ch:ezan&&NS.sound?"ezan_ses":"ezan_sessiz",title:!ezan?`Güneş doğdu, ${tm}`:L?`${ad} vaktine ${L} dakika, ${tm}`:`${ad} vakti girdi, ${tm}`,body:NS.withAyah?null:`${cityLabel()} için ${NAMES[k].toLocaleLowerCase("tr")} vakti ${tm}.`})});
    if(NS.ayah)for(const [hm,ttl] of [[NS.t1,"Sabah ayeti"],[NS.t3,"Günün ayeti"],[NS.t2,"Akşam ayeti"]])ekle({at:yerel(hm),ch:"ayet",title:ttl,body:null});
    if(NS.cuma&&w===5)ekle({at:t.ogle-60*DK,ch:"ayet",title:"Hayırlı cumalar",body:`Cuma namazı vakti ${hhmm(t.ogle,t._off)}. Bugün Kehf suresini okumayı ve salavatı unutmayın.`});
    if(NS.gun)for(const e of E.filter(e=>e.i===i&&(e.kandil||/Bayramı 1\. gün|Ramazan başlangıcı|arefesi|Aşure/.test(e.n))))ekle({at:yerel("10:00"),ch:"ayet",title:e.kandil?`Bu akşam ${e.n}`:`Bugün ${e.n.replace(" 1. gün","")}`,body:e.kandil?"Kandiliniz mübarek olsun.":/Bayramı 1/.test(e.n)?"Bayramınız mübarek olsun.":"Hayırlara vesile olsun."});
  }
  items.sort((p,q)=>p.at-q.at);const keep=items.slice(0,60); // iOS aynı anda en fazla 64 bildirim tutar
  let ai=(dayNum(y,m,d)*9)%AYAT.length;for(const it of keep)if(it.body===null){const x=AYAT[ai++%AYAT.length];it.body=`${x.tr} (${x.s})`}
  const son=keep.length?keep[keep.length-1].at:now+6*864e5;keep.push({at:son+60000,ch:"ayet",title:"Ezan Vakti",body:"Bildirimlerin sürmesi için uygulamayı bir kez açın."});
  return keep;
}
function buildSchedule(){if(!NATIVE)return;post({type:"schedule",items:planla(Date.now())});$("schedStatus").textContent="Bildirimler planlanıyor…"}
window.__evScheduled=(n,u)=>{const p=zoneParts(new Date(u),city.tz);$("schedStatus").innerHTML=`<b>${n} bildirim</b> planlandı, ${p.day} ${AYLAR[p.month-1]} gününe kadar.`};
window.__evScheduleFailed=msg=>{$("schedStatus").innerHTML=`<b>Bildirim izni yok.</b> ${esc(msg||"Telefon ayarlarından Ezan Vakti için bildirimlere izin verin.")}`};
$("testNotif").onclick=()=>{const a=AYAT[SESSION_AYAH];post({type:"test",title:"Günün ayeti",body:`${a.tr} (${a.s})`});$("schedStatus").textContent="Deneme bildirimi 5 saniye içinde gelecek. Ekranı şimdi kilitleyebilirsiniz."};

// Android geri tuşu
window.__evBack=()=>{if(document.body.classList.contains("ayet-modu"))return closeAyet();if($("sheet").classList.contains("on"))return closeSheet();if(view!=="v-today")return geriGit();post({type:"exit"})};

$$("nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
temaUygula();tick();Gok.draw(true);setInterval(tick,1000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){lastKey="";tick()}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>Gok.draw(true));
if(store.get("ev-autoloc")!=="0")setTimeout(()=>locate(true),400);
try{if(sessionStorage.getItem("ev-don")==="v-kible"){sessionStorage.removeItem("ev-don");git("v-kible");toast("İzin verildi. Pusulayı başlat düğmesine dokunun.")}}catch(e){}
