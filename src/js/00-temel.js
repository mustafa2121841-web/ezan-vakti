const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const NATIVE=!!window.ReactNativeWebView;
if(NATIVE){document.body.classList.add("native");if(window.__EV_OS)document.body.classList.add(window.__EV_OS)}
const post=m=>{try{window.ReactNativeWebView.postMessage(JSON.stringify(m))}catch(e){}};
const store={
  get(k){const n=window.__EV_STORE;if(n&&k in n)return n[k];try{return localStorage.getItem(k)}catch(e){return null}},
  set(k,v){v=String(v);try{localStorage.setItem(k,v)}catch(e){}if(window.__EV_STORE)window.__EV_STORE[k]=v;if(NATIVE)post({type:"store",key:k,value:v})}
};
const jget=(k,d)=>{try{const v=JSON.parse(store.get(k));return v==null?d:v}catch(e){return d}},jset=(k,v)=>store.set(k,JSON.stringify(v));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ico=(n,c="")=>`<svg class="i ${c}" viewBox="0 0 256 256" aria-hidden="true">${ICON[n]||""}</svg>`;
const norm=s=>s.toLocaleLowerCase("tr").replace(/ı/g,"i").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ö/g,"o").replace(/ç/g,"c").replace(/[âàá]/g,"a").replace(/[îíì]/g,"i").replace(/[ûúù]/g,"u").replace(/['’\-\s]/g,"");
const buzz=ms=>{try{if(NATIVE)post({type:"vibrate",ms});else if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}};
const ek3=n=>n.toLocaleString("tr-TR");
let tostT=0;
function toast(t,undo){const el=$("toast"),b=el.lastElementChild;el.firstElementChild.textContent=t;b.hidden=!undo;b.onclick=()=>{el.classList.remove("on");undo&&undo()};el.classList.add("on");clearTimeout(tostT);tostT=setTimeout(()=>el.classList.remove("on"),undo?6000:2400)}
function shareText(t){
  if(NATIVE)return post({type:"share",text:t});
  if(navigator.share)return navigator.share({text:t}).catch(()=>{});
  try{navigator.clipboard.writeText(t).then(()=>toast("Panoya kopyalandı"),()=>toast("Bu tarayıcıda paylaşım kullanılamıyor"))}catch(e){toast("Bu tarayıcıda paylaşım kullanılamıyor")}
}
// Android: durum ve gezinme çubuklarının yüksekliği uygulama kabuğundan gelir
window.__evInset=(u,a)=>{const r=document.documentElement.style;r.setProperty("--sat",u+"px");r.setProperty("--sab",a+"px");try{Gok.draw(true)}catch(e){}};
