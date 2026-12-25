/* ---------- Gökyüzü ----------
   Üst alan o anki gerçek gökyüzüdür: renk güneşin ufka göre yüksekliğinden, güneş ve ay konumu saatten,
   ayın evresi Hicri günden gelir. Alttaki siluet sayfanın zemin rengiyle çizilir. */
const Gok=(()=>{
  const cv=$("sky"),cx=cv.getContext("2d");
  // [güneş yüksekliği, üst, orta, alt]
  const STOPS=[
    [-18,[7,12,31],[14,24,56],[27,42,86]],
    [-12,[10,19,48],[24,38,84],[58,66,120]],
    [-6,[22,38,86],[74,72,124],[196,120,112]],
    [0,[36,72,128],[138,112,142],[245,170,110]],
    [8,[34,92,158],[96,146,188],[240,206,160]],
    [24,[30,96,170],[74,146,200],[160,206,222]],
    [60,[26,92,170],[66,144,204],[146,202,226]]
  ];
  const lerp=(a,b,t)=>a+(b-a)*t,mix=(a,b,t)=>a.map((v,i)=>Math.round(lerp(v,b[i],t))),rgb=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
  function colors(alt){
    if(alt<=STOPS[0][0])return STOPS[0].slice(1);
    for(let i=1;i<STOPS.length;i++)if(alt<=STOPS[i][0]){const p=STOPS[i-1],q=STOPS[i],t=(alt-p[0])/(q[0]-p[0]);return[1,2,3].map(k=>mix(p[k],q[k],t))}
    return STOPS[STOPS.length-1].slice(1);
  }
  function altitude(ms){
    const d=new Date(ms),jd=ms/86400000+2440587.5,s=sunPos(jd),ut=d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600;
    const ha=15*(ut+city.lng/15+s.eqt-12);
    return asin(sin(city.lat)*sin(s.decl)+cos(city.lat)*cos(s.decl)*cos(ha));
  }
  const hex=h=>{h=h.trim().replace("#","");return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const STARS=Array.from({length:90},()=>[rnd(),rnd()*.78,.5+rnd()*1.1,.35+rnd()*.65]);

  /* Siluet: bütün ölçüler s birimine göre; (x,y) zemindeki orta nokta */
  function minare(x,y,h,w,serefe){
    cx.beginPath();
    cx.moveTo(x-w*.75,y);cx.lineTo(x-w*.62,y-h*.2);cx.lineTo(x-w*.5,y-h*.22);cx.lineTo(x-w*.42,y-h*.8);
    cx.lineTo(x+w*.42,y-h*.8);cx.lineTo(x+w*.5,y-h*.22);cx.lineTo(x+w*.62,y-h*.2);cx.lineTo(x+w*.75,y);cx.closePath();cx.fill();
    cx.beginPath();cx.moveTo(x-w*.56,y-h*.795);cx.quadraticCurveTo(x-w*.16,y-h*.87,x,y-h*.965);cx.quadraticCurveTo(x+w*.16,y-h*.87,x+w*.56,y-h*.795);cx.closePath();cx.fill();
    cx.fillRect(x-.45,y-h,.9,h*.05);cx.beginPath();cx.arc(x,y-h*.972,w*.13,0,7);cx.fill();
    for(let i=0;i<serefe;i++){const sy=y-h*(.7-i*.17);cx.beginPath();cx.moveTo(x-w*.42,sy+w*.7);cx.lineTo(x-w*.86,sy);cx.lineTo(x-w*.86,sy-w*.32);cx.lineTo(x+w*.86,sy-w*.32);cx.lineTo(x+w*.86,sy);cx.lineTo(x+w*.42,sy+w*.7);cx.closePath();cx.fill()}
  }
  function kubbe(x,y,r,k=.9){
    cx.beginPath();cx.moveTo(x-r,y);cx.bezierCurveTo(x-r,y-r*k*.72,x-r*.56,y-r*k,x,y-r*k*1.02);cx.bezierCurveTo(x+r*.56,y-r*k,x+r,y-r*k*.72,x+r,y);cx.closePath();cx.fill();
  }
  function alem(x,y,h){cx.fillRect(x-.5,y-h,1,h);cx.beginPath();cx.arc(x,y-h*.45,1.3,0,7);cx.fill();cx.beginPath();cx.arc(x,y-h-1.8,2,.9,5.4);cx.arc(x+.9,y-h-1.8,1.5,5,1.3,true);cx.fill()}
  function cami(x,y,s){
    const u=s;cx.fillRect(x-64*u,y-26*u,128*u,27*u);
    cx.fillRect(x-46*u,y-40*u,92*u,16*u);
    // ağırlık kuleleri ve kademeli kubbeler
    for(const k of [-1,1]){
      kubbe(x+k*55*u,y-26*u,8*u,.95);kubbe(x+k*38*u,y-40*u,9*u,.95);
      kubbe(x+k*24*u,y-46*u,15*u,.86);cx.fillRect(x+k*24*u-15*u,y-47*u,30*u,8*u);
      cx.fillRect(x+k*31*u-2.4*u,y-60*u,4.8*u,22*u);kubbe(x+k*31*u,y-60*u,2.8*u,1.3);
    }
    cx.fillRect(x-27*u,y-58*u,54*u,20*u);
    cx.fillRect(x-25*u,y-63*u,50*u,7*u);
    kubbe(x,y-62*u,26*u,.88);alem(x,y-84*u,8*u);
    minare(x-74*u,y,138*u,6*u,3);minare(x+74*u,y,138*u,6*u,3);
    minare(x-106*u,y,104*u,5*u,2);minare(x+106*u,y,104*u,5*u,2);
    // avlu revakları
    for(let i=0;i<4;i++){for(const k of [-1,1]){kubbe(x+k*(70+i*10)*u,y-13*u,4.6*u,.9)}}
    cx.fillRect(x-106*u,y-13.5*u,212*u,15*u);
  }
  function pencereler(x,y,s,a){ // gece ışıkları
    cx.fillStyle=`rgba(255,203,120,${a})`;
    for(let i=-6;i<=6;i++)cx.fillRect(x+i*3.6*s-.6*s,y-61.5*s,1.2*s,3*s);
    for(let i=-5;i<=5;i++){if(Math.abs(i)<1)continue;cx.fillRect(x+i*8.4*s-1*s,y-34*s,2*s,5*s);cx.fillRect(x+i*10.6*s-1.2*s,y-20*s,2.4*s,7*s)}
    cx.beginPath();cx.moveTo(x-3.4*s,y);cx.lineTo(x-3.4*s,y-11*s);cx.quadraticCurveTo(x,y-17*s,x+3.4*s,y-11*s);cx.lineTo(x+3.4*s,y);cx.fill();
  }
  function uzak(W,y){ // uzaktaki şehir
    seed=23;cx.beginPath();cx.moveTo(0,y+40);let x=-4;cx.lineTo(x,y-12);
    while(x<W+10){const w=9+rnd()*17,h=9+rnd()*13+10*Math.sin((x/W)*3.4+.4);cx.lineTo(x,y-h);cx.lineTo(x+w*.5,y-h-(rnd()>.55?4:0));cx.lineTo(x+w,y-h);x+=w}
    cx.lineTo(W+10,y+40);cx.closePath();cx.fill();
    kubbe(W*.17,y-22,12,.86);cx.fillRect(W*.17-15,y-23,30,20);minare(W*.17-19,y,62,3,2);minare(W*.17+19,y,62,3,2);
  }
  // Mahya: Ramazan ve kandil gecelerinde minareler arasına asılan ışıklı yazı (5x7 nokta harf)
  const F={A:"01110100011000111111100011000110001",B:"11110100011000111110100011000111110",D:"11110100011000110001100011000111110",E:"11111100001000011110100001000011111",G:"01110100011000010111100011000101111",H:"10001100011000111111100011000110001",I:"11111001000010000100001000010011111",İ:"11111001000010000100001000010011111",K:"10001100101010011000101001001010001",L:"10000100001000010000100001000011111",M:"10001110111010110101100011000110001",N:"10001110011010110011100011000110001",O:"01110100011000110001100011000101110",R:"11110100011000111110101001001010001",Ş:"01111100001000001110000010000111110",Y:"10001100010101000100001000010000100",Z:"11111000010001000100010001000011111"," ":""};
  function mahya(x,y,lines,d){
    cx.save();cx.shadowColor="rgba(255,190,90,.9)";cx.shadowBlur=4;cx.fillStyle="#ffe2a6";
    lines.forEach((t,li)=>{const w=t.length*6-1;for(let i=0;i<t.length;i++){const g=F[t[i]];if(!g)continue;const nokta=(col,row)=>{const px=i*6+col-w/2,sag=4*(1-Math.pow(px/(w/2+4),2));cx.beginPath();cx.arc(x+px*d,y+li*11*d+row*d+sag,d*.4,0,7);cx.fill()};
      for(let p=0;p<35;p++)if(g[p]==="1")nokta(p%5,(p/5)|0);if(t[i]==="İ")nokta(2,-1.7);if(t[i]==="Ş")nokta(2,7.8)}});
    cx.restore();
  }
  function ay(x,y,r,gun,a){
    const p=((gun-1)/29.53)%1,k=Math.cos(2*Math.PI*p),wax=p<.5;
    cx.save();cx.globalAlpha=a;
    const gl=cx.createRadialGradient(x,y,r*.8,x,y,r*4);gl.addColorStop(0,"rgba(214,226,255,.28)");gl.addColorStop(1,"rgba(214,226,255,0)");cx.fillStyle=gl;cx.fillRect(x-r*4,y-r*4,r*8,r*8);
    cx.fillStyle="#26355f";cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
    cx.translate(x,y);if(!wax)cx.scale(-1,1);cx.fillStyle="#f3efe0";cx.beginPath();cx.arc(0,0,r,-Math.PI/2,Math.PI/2);cx.ellipse(0,0,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,k>0);cx.fill();cx.restore();
  }
  let last="";
  function draw(force){
    const r=cv.getBoundingClientRect(),W=r.width,H=r.height;if(!W||!H)return;
    const now=Date.now(),full=document.body.dataset.hero==="full",sig=[Math.floor(now/30000),W|0,H|0,city.lat,city.lng,document.body.dataset.theme,full].join();
    if(!force&&sig===last)return;last=sig;
    const dpr=Math.min(3,devicePixelRatio||1);if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    cx.setTransform(dpr,0,0,dpr,0,0);
    const alt=altitude(now),[c1,c2,c3]=colors(alt),bg=hex(getComputedStyle(document.body).getPropertyValue("--bg"));
    const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,rgb(c1));g.addColorStop(full?.52:1,rgb(c2));if(full)g.addColorStop(1,rgb(c3));cx.fillStyle=g;cx.fillRect(0,0,W,H);
    document.querySelector('meta[name="theme-color"]').content=rgb(c1).replace(/,1\)$/,")").replace("rgba","rgb");
    const dark=Math.min(1,Math.max(0,(-alt-4)/10));
    if(dark>0){for(const [sx,sy,sr,sa] of STARS){cx.fillStyle=`rgba(255,255,255,${(sa*dark*.9).toFixed(2)})`;cx.beginPath();cx.arc(sx*W,sy*H,sr*.62,0,7);cx.fill()}}
    if(!full)return;
    const [y,m,d]=today(),t=getDay(y,m,d),ground=H-22,hor=H-64,amp=Math.min(104,H*.27),pad=26;
    const h0=hParts(y,m,d),night=now<t.gunes||now>=t.aksam;
    const yay=(X,Y,a,b,son,ticks)=>{const path=(u,v)=>{cx.beginPath();for(let i=0;i<=60;i++){const ms=u+(v-u)*i/60;i?cx.lineTo(X(ms),Y(ms)):cx.moveTo(X(ms),Y(ms))}cx.stroke()};
      cx.save();cx.lineWidth=1.4;cx.lineCap="round";cx.strokeStyle="rgba(255,255,255,.28)";cx.setLineDash([1.5,5]);path(a,b);cx.setLineDash([]);if(son>a){cx.strokeStyle="rgba(255,255,255,.6)";path(a,Math.min(son,b))}cx.restore();
      const nx=ticks.find(v=>v>son);for(const v of ticks){cx.fillStyle=v<=son?"#fff":"rgba(255,255,255,.55)";cx.beginPath();cx.arc(X(v),Y(v),v===nx?4:2.8,0,7);cx.fill();if(v===nx){cx.strokeStyle="rgba(255,255,255,.75)";cx.lineWidth=1.4;cx.beginPath();cx.arc(X(v),Y(v),7.5,0,7);cx.stroke()}}};
    if(!night||!h0){
      // Gündüz: yatay eksen saat, dikey eksen güneşin gerçek yüksekliği
      const t0=t.imsak,t1=t.yatsi,X=ms=>pad+(ms-t0)/(t1-t0)*(W-2*pad),aMax=Math.max(20,altitude((t.gunes+t.aksam)/2)),Y=ms=>hor-altitude(ms)/aMax*amp;
      yay(X,Y,t0,t1,now,KEYS.map(k=>t[k]));
      const a=X(now),b=Y(now),low=Math.max(0,1-alt/14),sun=mix([255,247,222],[255,190,110],low),gl=cx.createRadialGradient(a,b,4,a,b,74);
      gl.addColorStop(0,rgb(sun,.75));gl.addColorStop(.25,rgb(sun,.28));gl.addColorStop(1,rgb(sun,0));cx.fillStyle=gl;cx.fillRect(a-80,b-80,160,160);cx.fillStyle=rgb(sun);cx.beginPath();cx.arc(a,b,11,0,7);cx.fill();
    }else{
      // Gece: akşamdan güneşe kadar ayın yolu; evre Hicri günden (Hicri gün akşamla başlar)
      const pt=getDay(...addDays(y,m,d,-1)),nt=getDay(...addDays(y,m,d,1)),on=now<t.gunes,a=on?pt.aksam:t.aksam,b=on?t.gunes:nt.gunes,X=ms=>pad+(ms-a)/(b-a)*(W-2*pad),Y=ms=>hor-Math.sin(Math.PI*(ms-a)/(b-a))*amp*1.08+8;
      yay(X,Y,a,b,now,on?[pt.aksam,pt.yatsi,t.imsak,t.gunes]:[t.aksam,t.yatsi,nt.imsak,nt.gunes]);
      ay(X(now),Y(now),13,now>=t.aksam?(hParts(...addDays(y,m,d,1))||h0).d:h0.d,1);
    }
    cx.fillStyle=rgb(mix(c3,bg,.34));uzak(W,ground);
    const mx=W*.655,s=Math.min(1,W/400);cx.fillStyle=rgb(bg);cami(mx,ground,s);cx.fillRect(0,ground-.5,W,H-ground+2);
    if(alt<2)pencereler(mx,ground,s,Math.min(.95,(2-alt)/8));
    // Ramazan'da ve kandil gecelerinde minareler ışıklanır
    if(alt<-3){
      const nxt=hParts(...addDays(y,m,d,now>=t.aksam?1:0)),ram=nxt&&nxt.m===9,eve=now>=t.aksam?[y,m,d]:addDays(y,m,d,-1);
      const kandil=religiousDays(...eve,1).some(e=>e.i===0&&e.kandil);
      if(ram||kandil){
        cx.save();cx.shadowColor="rgba(255,190,90,1)";cx.shadowBlur=6;cx.fillStyle="#ffdf9e";
        for(const [dx,h,n] of [[-74,138,3],[74,138,3],[-106,104,2],[106,104,2]])for(let i=0;i<n;i++)for(let j=-2;j<=2;j++){cx.beginPath();cx.arc(mx+dx*s+j*2.2*s,ground-h*s*(.7-i*.17)-2*s,.9,0,7);cx.fill()}
        cx.restore();mahya(mx,ground-128*s,kandil?["HAYIRLI","KANDİLLER"]:["HOŞ GELDİN","RAMAZAN"],1.95*s);
      }
    }
  }
  addEventListener("resize",()=>draw(true));
  return{draw,altitude};
})();
