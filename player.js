const R=Math.random;
const FONTS=["Tajawal","Cairo","Lalezar","Amiri","Aref Ruqaa","Reem Kufi","El Messiri","Almarai","Changa","Rakkas","Katibeh","Markazi Text"];
const BGS=[
{n:"غروب",css:"linear-gradient(160deg,#ff9a8b,#ff6a88,#ff99ac)",tc:"#ffffff"},
{n:"ليل",css:"linear-gradient(180deg,#0f0c29,#302b63,#24243e)",tc:"#ffffff"},
{n:"بحر",css:"linear-gradient(160deg,#2193b0,#6dd5ed)",tc:"#ffffff"},
{n:"غابة",css:"linear-gradient(160deg,#134e5e,#71b280)",tc:"#ffffff"},
{n:"مشمش",css:"linear-gradient(135deg,#f6d365,#fda085)",tc:"#3b2140"},
{n:"لافندر",css:"linear-gradient(160deg,#a18cd1,#fbc2eb)",tc:"#3b2140"},
{n:"وردي",css:"linear-gradient(160deg,#ee9ca7,#ffdde1)",tc:"#5a1f33"},
{n:"دهبي",css:"linear-gradient(135deg,#f7971e,#ffd200)",tc:"#3b2140"},
{n:"نقط",css:"radial-gradient(#ffffff33 2px,transparent 3px) 0 0/28px 28px,#3b1736",tc:"#ffffff"},
{n:"خطوط",css:"repeating-linear-gradient(45deg,#ffffff14 0 12px,transparent 12px 24px),#7b2d55",tc:"#ffffff"},
{n:"ورق",css:"linear-gradient(#f6ecd6,#eadbb8)",tc:"#4a3320"},
{n:"مجرة",css:"radial-gradient(circle at 20% 20%,#5b2a86,transparent 40%),radial-gradient(circle at 80% 70%,#1d5fa8,transparent 45%),#0b0b1a",tc:"#ffffff"},
{n:"نعناع",css:"linear-gradient(160deg,#84fab0,#8fd3f4)",tc:"#1f3b3a"},
{n:"كرز",css:"linear-gradient(160deg,#cb2d3e,#ef473a)",tc:"#ffffff"},
{n:"شطرنج",css:"repeating-conic-gradient(#ffffff1f 0 25%,transparent 0 50%) 0 0/44px 44px,#2a1630",tc:"#ffffff"}
];
const FXS={
 hearts:{n:"قلوب نازلة",e:["❤️","💖","💕"],m:"fall"},
 heartsUp:{n:"قلوب طالعة",e:["❤️","💗","💞"],m:"rise"},
 stars:{n:"نجوم بتلمع",e:["⭐","✨","🌟"],m:"twinkle"},
 snow:{n:"ثلج",e:["❄️","❅","❆"],m:"fall"},
 confetti:{n:"كونفيتي",e:["🎉","🎊","🎈"],m:"fall"},
 balloons:{n:"بالونات",e:["🎈"],m:"rise"},
 fireworks:{n:"ألعاب نارية",e:["✨","💥","🎆"],m:"burst"},
 bubbles:{n:"فقاعات",e:[""],m:"bubble"},
 fireflies:{n:"يراعات",e:[""],m:"fly"},
 rain:{n:"مطر",e:["💧"],m:"rain"},
 sakura:{n:"زهور بتتساقط",e:["🌸","🌺","🌷"],m:"sway"},
 tap:{n:"اللمس يطلّع قلوب",e:["❤️","💖","💘"],m:"tap"},
 custom:{n:"إيموجي من اختيارك",e:["✨"],m:"rise"}
};
const LAYOUTS={stories:"📱 ستوريز",book:"📖 كتاب ذكريات",polaroid:"📸 جدار بولارويد",cards:"🃏 كروت",film:"🎞 شريط فيلم",tv:"📺 تلفزيون قديم",letter:"💌 رسالة",tree:"🌳 شجرة (شخصية بتتسلق)",map:"🗺 خريطة (رحلة)",train:"🚂 قطار",climb:"🏔 تسلق جبل",sea:"⛵ رحلة بحرية",galaxy:"🌌 كوكبة نجوم",heart:"💖 قلب الصور",timeline:"🕰 خط زمني"};
const JOURNEY=["tree","map","train","climb","sea","galaxy","heart"],OVL=JOURNEY.concat("timeline");
const WDEF={tree:"🐿️",map:"🚶‍♀️",train:"🚂",climb:"🧗",sea:"⛵",galaxy:"🚀",heart:"🦋"};
const WALKERS={"":"حسب الشكل","🚶‍♀️":"بنت تمشي","🏃‍♀️":"بنت تجري","🚶":"شخص","🐈":"قطة","🐿️":"سنجاب","🦋":"فراشة","🚀":"صاروخ","🚂":"قطار","⛵":"مركب","🧗":"متسلق","🚗":"عربية","🐢":"سلحفاة"};
const INTROS={none:"زرار عادي",curtain:"ستارة مسرح",envelope:"ظرف",gift:"علبة هدية"};
const TANIMS={fade:"ظهور",rise:"طلوع",slide:"انزلاق",zoom:"تكبير",pop:"فرقعة",bounce:"نط",flip:"قلب",blur:"من الضباب",swing:"تأرجح",glow:"توهج",type:"كتابة حرف حرف",wave:"موجة كلمات"};
const IANIMS={fade:"ظهور",zoom:"تكبير",flip:"قلب",bounce:"نط",blur:"من الضباب",wipe:"مسح",rotate:"دوران",drop:"سقوط",pop:"فرقعة",swing:"تأرجح",rise:"طلوع",kenburns:"تحريك بطيء"};
const FRAMES={none:"عادي",round:"حواف مدورة",polaroid:"بولارويد",circle:"دائرة",heart:"قلب",tape:"شريط لاصق"};
const DMS={both:"عدّاد أيام + التاريخ",ymd:"سنين وشهور وأيام + التاريخ",date:"التاريخ بس",days:"عدّاد الأيام بس",none:"إخفاء"};
const FXN=Object.fromEntries(Object.entries(FXS).map(([k,v])=>[k,v.n]));
document.head.insertAdjacentHTML("beforeend",`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS.map(f=>"family="+f.replace(/ /g,"+")).join("&")}&display=swap">`);

const seg=s=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter().segment(s)].map(x=>x.segment):[...s];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(s){s=(Math.abs(s|0)%2147483646)+1;return()=>(s=s*16807%2147483647)/2147483647}
function sp(layer,html,css,life){const e=document.createElement("span");e.innerHTML=html;e.style.cssText=css;layer.append(e);setTimeout(()=>e.remove(),life);return e}
const days=d=>Math.floor((Date.now()-new Date(d+"T00:00"))/864e5);
function span(d){const a=new Date(d+"T00:00"),b=new Date();let y=b.getFullYear()-a.getFullYear(),m=b.getMonth()-a.getMonth(),dd=b.getDate()-a.getDate();if(dd<0){m--;dd+=new Date(b.getFullYear(),b.getMonth(),0).getDate()}if(m<0){y--;m+=12}return[y&&y+" سنة",m&&m+" شهر",dd&&dd+" يوم"].filter(Boolean).join(" و ")||"النهارده"}
function bgOf(o){
 if(o.bgt==="grad")return`linear-gradient(160deg,${o.bgA||"#3b1736"},${o.bgB||"#ff5c8a"})`;
 if(o.bgt==="preset")return(BGS[o.bgP]||BGS[0]).css;
 if(o.bgt==="image"&&o.bgI)return`${o.dim?"linear-gradient(#0005,#0005),":""}url("${o.bgI}") center/cover no-repeat`;
 return o.bgA||"#3b1736";
}
function thumb(s){const u=s.src||"";if(!u.includes("/upload/"))return u;
 if(s.type==="image")return u.replace("/upload/","/upload/w_220,h_220,c_fill/");
 if(s.type==="video")return u.replace("/upload/","/upload/so_0,w_220,h_220,c_fill/").replace(/\.[^./?]+$/,".jpg");
 return u}

function runFx(k,layer,custom,host){
 const d=FXS[k];if(!d)return()=>{};
 const em=k==="custom"?seg(custom||"✨").filter(x=>x.trim()):d.e,pick=()=>em[R()*em.length|0],m=d.m,fs=()=>16+R()*22;
 if(m==="tap"){
  const h=e=>{const r=layer.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(let i=0;i<6;i++)sp(layer,pick(),`left:${x}px;top:${y}px;font-size:${22+R()*14}px;--dx:${R()*120-60}px;--dy:${-60-R()*120}px;animation:fx-burst 1s ease-out forwards`,1000)};
  host.addEventListener("pointerdown",h);return()=>host.removeEventListener("pointerdown",h)}
 const mk={
  fall:()=>sp(layer,pick(),`left:${R()*95}%;top:-40px;font-size:${fs()}px;animation:fx-fall ${3+R()*3}s linear forwards`,6500),
  rise:()=>sp(layer,pick(),`left:${R()*95}%;bottom:-50px;font-size:${fs()+8}px;animation:fx-rise ${4+R()*3}s linear forwards`,7500),
  sway:()=>sp(layer,pick(),`left:${R()*90}%;top:-40px;font-size:${fs()}px;animation:fx-sway ${5+R()*3}s linear forwards`,8500),
  rain:()=>sp(layer,pick(),`left:${R()*98}%;top:-30px;font-size:${14+R()*10}px;animation:fx-fall ${.7+R()*.6}s linear forwards`,1500),
  twinkle:()=>sp(layer,pick(),`left:${R()*95}%;top:${R()*92}%;font-size:${fs()}px;animation:fx-twk ${1.4+R()*1.2}s ease-in-out forwards`,2600),
  bubble:()=>{const z=10+R()*36;sp(layer,"",`left:${R()*95}%;bottom:-60px;width:${z}px;height:${z}px;border-radius:50%;border:2px solid #fffa;background:radial-gradient(circle at 30% 30%,#fff9,#fff1);animation:fx-rise ${5+R()*4}s linear forwards`,9500)},
  fly:()=>sp(layer,"",`left:${R()*95}%;top:${R()*90}%;width:8px;height:8px;border-radius:50%;background:#ffe66d;box-shadow:0 0 12px 4px #ffe66d99;--dx:${R()*90-45}px;--dy:${R()*90-45}px;animation:fx-flt ${3+R()*3}s ease-in-out forwards`,6500),
  burst:()=>{const x=15+R()*70,y=15+R()*55;for(let i=0;i<12;i++){const a=i/12*6.283,r=70+R()*60;sp(layer,pick(),`left:${x}%;top:${y}%;font-size:${18+R()*14}px;--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px;animation:fx-burst 1.2s ease-out forwards`,1300)}}
 }[m];
 const ms={fall:350,rise:500,sway:450,rain:80,twinkle:260,bubble:350,fly:260,burst:1100}[m]||400;
 for(let i=0;i<4;i++)mk();
 const iv=setInterval(mk,ms);
 return()=>clearInterval(iv);
}

const GLS={grid:"شبكة",scatter:"صور مبعثرة (بولارويد)",show:"عرض متتابع",marq:"شريط متحرك"};
function fillGallery(w,list,s,host){
 const kind=s.gl||"grid",n=list.length,fr=kind==="scatter"?"":(s.frame&&s.frame!=="none"?s.frame:"");
 let a=n*977+5;const rd=()=>(a=a*16807%2147483647)/2147483647;
 const item=(u,cls)=>{const d=document.createElement("div"),im=document.createElement("img");d.className="gi "+(cls||"")+(fr?" fr-"+fr:"");im.src=u;im.alt="";d.append(im);return d};
 if(kind==="grid"){
  const portrait=(host.clientHeight||1)>(host.clientWidth||1),cols=n===2?(portrait?1:2):n<=4?2:n<=9?3:4,rows=Math.ceil(n/cols);
  w.style.gridTemplateColumns=`repeat(${cols},1fr)`;w.style.gridTemplateRows=`repeat(${rows},1fr)`;
  list.forEach(u=>w.append(item(u)));
 }else if(kind==="scatter"){
  const cols=2,rows=Math.ceil(n/cols);
  list.forEach((u,k)=>{const d=item(u,"sc2"),cx=(n%2&&k===n-1)?50:(k%cols+.5)/cols*100,cy=(Math.floor(k/cols)+.5)/rows*100;
   d.style.cssText=`left:${(cx+rd()*8-4).toFixed(1)}%;top:${(cy+rd()*6-3).toFixed(1)}%;width:${100/cols-4}%;height:${Math.min(58,100/rows+6)}%;--r:${(rd()*16-8).toFixed(1)}deg;animation-delay:${(k*.15).toFixed(2)}s`;w.append(d)});
 }else if(kind==="show"){
  const its=list.map(u=>{const d=item(u,"sh");w.append(d);return d});its[0].classList.add("on");
  let k=0;return setInterval(()=>{its[k].classList.remove("on");k=(k+1)%n;its[k].classList.add("on")},2200);
 }else{
  const tr=document.createElement("div");tr.className="mtr";tr.style.setProperty("--d",Math.max(6,n*3)+"s");
  list.concat(list).forEach(u=>tr.append(item(u)));w.append(tr);
 }
 return 0;
}

function build(g,s,host,o){
 const sl=document.createElement("div"),c=document.createElement("div");
 sl.className="slide";c.className="c";sl.append(c);
 sl.style.background=s.bg||"#3b1736";sl.style.color=s.color||"#fff";sl.style.fontFamily=`'${s.font||"Tajawal"}',sans-serif`;
 sl.style.setProperty("--r",(R()*6-3).toFixed(1)+"deg");
 if(o.n)sl.dataset.n="صفحة "+o.n;
 host.innerHTML="";host.append(sl);
 let t,tt,el=null,stopFx=()=>{};
 const fin=()=>{if(o.auto!==false&&o.done)o.done()};
 const vid=s.type==="video"&&s.src,txt=s.text||"";
 const gal=vid?[]:[...(s.type==="image"&&s.src?[s.src]:[]),...(s.imgs||[])].filter(Boolean);
 let gi=0,galMin=0;
 c.classList.toggle("has-t",!!txt);c.classList.toggle("has-d",!!(s.date&&(s.dm||"both")!=="none"));
 if(gal.length>=2){
  const k=s.gl||"grid",w=document.createElement("div");
  w.className="mw gal gl-"+k+" an-"+(s.ianim||"fade");
  gi=fillGallery(w,gal,s,host);galMin=k==="show"?gal.length*2.2:k==="marq"?Math.max(6,gal.length*3):0;
  c.append(w);
 }else if(gal.length===1||vid){
  const w=document.createElement("div"),m=document.createElement("div");
  w.className="mw an-"+(s.ianim||"fade");m.className="med fr-"+(s.frame||"none");
  if(!vid){el=document.createElement("img");el.src=gal[0]}
  else{
   el=document.createElement("video");el.src=s.src;el.poster=s.src.replace(/\.[^./?]+$/,".jpg");
   el.playsInline=true;el.controls=true;el.preload="auto";
   el.onended=fin;
   el.ontimeupdate=()=>{if(el.duration&&o.pct)o.pct(el.currentTime/el.duration*100)};
   o.duck&&o.duck(true);
   el.play().catch(()=>{el.muted=true;el.play().catch(()=>{if(o.auto!==false)t=setTimeout(fin,(s.dur||5)*1000)})});
  }
  m.append(el);w.append(m);c.append(w);
 }
 if(s.date&&(s.dm||"both")!=="none"){
  const dm=s.dm||"both",k=days(s.date);
  if(dm==="both"||dm==="days"){const h=document.createElement("h2");h.textContent=k>0?k+" يوم":k===0?"النهارده":"باقي "+(-k)+" يوم";c.append(h)}
  if(dm==="ymd"){const h=document.createElement("h2");h.textContent=k>=0?span(s.date):"باقي "+(-k)+" يوم";h.style.fontSize="clamp(28px,6vw,52px)";c.append(h)}
  if(dm!=="days"){const d=document.createElement("small");d.textContent=new Date(s.date+"T00:00").toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long",year:"numeric"});c.append(d)}
 }
 if(txt){
  const p=document.createElement("p"),a=s.anim||"fade";
  if(a==="type"){let k=0;(function f(){p.textContent=txt.slice(0,k++);if(k<=txt.length)tt=setTimeout(f,60)})()}
  else if(a==="wave"){txt.split(/(\s+)/).forEach((w,k)=>{if(/^\s+$/.test(w)){p.append(w);return}const e=document.createElement("span");e.className="wv";e.textContent=w;e.style.animationDelay=k*.08+"s";p.append(e)})}
  else{p.className="an-"+a;p.textContent=txt}
  c.append(p);
 }
 const fk=s.fx==="none"?"":(s.fx||g.fx||"");
 if(fk&&o.fxl)stopFx=runFx(fk,o.fxl,s.fxE||g.fxE,o.pl);
 if(!vid&&o.auto!==false){const ms=Math.max(s.dur||5,galMin)*1000;o.prog&&o.prog(ms);t=setTimeout(fin,ms)}
 return{stop(){clearTimeout(t);clearTimeout(tt);clearInterval(gi);stopFx();if(o.fxl)o.fxl.innerHTML="";if(el&&el.pause)el.pause();o.duck&&o.duck(false)}};
}

function burst(el){const em=["🎉","🎊","✨","💖","🎈"];for(let i=0;i<26;i++){const a=R()*6.283,r=90+R()*200;sp(el,em[i%5],`left:50%;top:42%;font-size:${20+R()*18}px;--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px;animation:fx-burst 1.3s ease-out forwards`,1400)}}
function intro(pl,g,prime,start){
 const k=g.intro||"none",el=document.createElement("div");
 el.className="intro in-"+k;
 const H={none:"<h2>🎁</h2>",curtain:'<div class="cl"></div><div class="cr"></div>',envelope:'<div class="env"><div class="lt">💌</div><div class="pk"></div><div class="fp"></div></div>',gift:'<div class="gb">🎁</div>'}[k]||"<h2>🎁</h2>";
 const B={none:"🎁 افتح الهدية",curtain:"🎭 افتح الستارة",envelope:"💌 افتح الظرف",gift:"🎁 افتحها"}[k]||"🎁 افتح";
 el.innerHTML=`${H}<div class="ib"><div class="it"></div><button class="pri big">${B}</button></div>`;
 el.querySelector(".it").textContent=g.title||"";
 pl.append(el);
 el.querySelector("button").onclick=e=>{
  e.stopPropagation();prime();el.classList.add("open");if(k==="gift")burst(el);start();
  setTimeout(()=>el.classList.add("fade"),k==="none"?0:1100);
  setTimeout(()=>el.remove(),k==="none"?500:1700);
 };
}

/* ====== الرحلات: خريطة / شجرة / ... ====== */
function spl(P,n){
 const o=[];
 for(let i=0;i<P.length-1;i++){
  const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
  for(let t=0;t<n;t++){const s=t/n,s2=s*s,s3=s2*s;
   o.push([0,1].map(a=>.5*((2*p1[a])+(-p0[a]+p2[a])*s+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*s2+(-p0[a]+3*p1[a]-3*p2[a]+p3[a])*s3)))}
 }
 o.push(P[P.length-1].slice());return o}
const pts2=a=>a.map(p=>p[0].toFixed(2)+","+p[1].toFixed(2)).join(" ");
function taper(P,w0,w1,col){let s="";const n=P.length-1;for(let i=0;i<n;i++){const w=w0+(w1-w0)*i/n;s+=`<line x1="${P[i][0].toFixed(2)}" y1="${P[i][1].toFixed(2)}" x2="${P[i+1][0].toFixed(2)}" y2="${P[i+1][1].toFixed(2)}" stroke="${col}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`}return s}
function nodePts(L,N){
 const o=[];
 for(let k=0;k<N;k++){
  const u=N>1?k/(N-1):.5;
  if(L==="galaxy"){const a=k*2.39996,r=.28+.72*Math.sqrt((k+.5)/N);o.push([50+Math.cos(a)*r*38,50+Math.sin(a)*r*36])}
  else if(L==="heart"){const t=Math.PI+k/N*6.2832,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);o.push([50+x*2.55,46-y*2.45])}
  else if(L==="climb"){const w=27*(1-u*.62);o.push([50+(k%2?1:-1)*w,N>1?83-u*66:50])}
  else if(L==="sea")o.push([50+29*Math.sin(k*1.3+.3),N>1?83-u*68:48]);
  else o.push([50+28*Math.sin(k*1.15+.6),N>1?84-u*70:46]);
 }
 return o}
function placer(S,r){const used=[];return(xr,yr,minP=13,minD=9)=>{for(let t=0;t<300;t++){const x=xr[0]+r()*(xr[1]-xr[0]),y=yr[0]+r()*(yr[1]-yr[0]);
 if(S.some((q,i)=>i%2===0&&Math.hypot((q[0]-x)*.7,q[1]-y)<minP))continue;
 if(used.some(u=>Math.hypot((u[0]-x)*.7,u[1]-y)<minD))continue;used.push([x,y]);return[x,y]}return null}}
function terrain(L,S,r,N){
 const P=placer(S,r),D=[];let svg="";
 const put=(list,n,xr,yr,sz,minP,minD)=>{for(let i=0;i<n;i++){const p=P(xr,yr,minP,minD);if(p)D.push(`<span class="dc" style="left:${p[0].toFixed(1)}%;top:${p[1].toFixed(1)}%;font-size:${sz[0]+R()*(sz[1]-sz[0])|0}px">${list[r()*list.length|0]}</span>`)}};
 const fix=(e,x,y,sz)=>D.push(`<span class="dc" style="left:${x}%;top:${y}%;font-size:${sz}px">${e}</span>`);
 const blob=(c,col,op,x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}" opacity="${op}"/>`;
 if(L==="map"){
  svg+='<path d="M0 0H12Q7 14 13 28T10 54T14 78T9 100H0Z" fill="#8ecae6"/><path d="M100 0H88Q93 16 87 32T91 58T86 82T92 100H100Z" fill="#8ecae6"/><path d="M12 0Q7 14 13 28T10 54T14 78T9 100M88 0Q93 16 87 32T91 58T86 82T92 100" fill="none" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke" opacity=".85"/>';
  for(let i=0;i<5;i++){const p=P([20,80],[8,92],11,16);if(p)svg+=blob(0,"#a9cf8a",.55,p[0],p[1],9+r()*5,5+r()*3)}
  for(let i=0;i<2;i++){const p=P([24,76],[12,90],14,18);if(p)svg+=blob(0,"#8ecae6",.95,p[0],p[1],8,4.5)+blob(0,"none",1,p[0],p[1],8,4.5).replace('fill="none"','fill="none" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"')}
  put(["🏔️","⛰️","🌋"],3,[24,76],[11,19],[38,50],10,14);
  put(["🌲","🌳","🌲"],9,[18,82],[10,92],[24,34],12,8);
  put(["🏕️","🏠","🌴","🏰","🛖","🌾"],4,[20,80],[18,90],[28,40],13,12);
  put(["🦌","🐑","🐪","🐘"],2,[20,80],[20,88],[22,28],12,12);
  fix("⛵",5,28,30);fix("🐋",95,58,34);fix("🌊",6,76,26);fix("🧭",15,92,36);fix("🚩",S[0][0],S[0][1]+2,28);
 }
 if(L==="train"){
  svg+=blob(0,"#9ad46b",.9,50,86,70,22)+blob(0,"#b6e08a",.8,15,60,22,16)+blob(0,"#b6e08a",.8,88,40,22,16)+blob(0,"#8fcf5a",.7,70,76,22,10);
  put(["🏔️","⛰️"],2,[20,80],[10,17],[38,50],10,16);
  put(["🌳","🌲","🌻","🌾","🐄","🐑","🚜"],14,[8,92],[14,94],[22,34],12,8);
  put(["🏠","⛪","🏭","🛖"],3,[12,88],[20,90],[30,40],14,14);
  fix("☁️",18,12,38);fix("☁️",80,14,32);fix("🚉",S[0][0],S[0][1]+2,30);
 }
 if(L==="sea"){
  for(let i=0;i<14;i++){const x=r()*100,y=6+r()*88,w=6+r()*8;svg+=`<path d="M${x} ${y}q${w/4} -2 ${w/2} 0t${w/2} 0" fill="none" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke" opacity=".55"/>`}
  put(["🐬","🐟","🐙","🦀","🐳","🦈","🐠"],8,[8,92],[8,92],[24,34],13,10);
  put(["🏝️","🌴","⛴️","🪸"],3,[10,90],[10,90],[28,40],14,14);
  fix("☁️",20,12,38);fix("☁️",82,14,34);fix("🧭",90,93,34);fix("⚓",S[0][0],S[0][1]+2,28);
 }
 if(L==="climb"){
  svg+='<polygon points="50,10 3,97 97,97" fill="#8c8196"/><polygon points="50,10 97,97 62,97 54,52" fill="#6f647a"/><polygon points="50,10 37,30 44,27 50,32 57,27 63,30" fill="#fff"/><rect y="94" width="100" height="6" fill="#6aa84f"/>';
  put(["🌲","🌲","🌳"],8,[3,97],[88,97],[26,38],6,6);
  put(["☁️"],3,[4,96],[14,42],[34,48],16,18);
  put(["🦅","🐐","🏔️"],3,[10,90],[30,80],[24,32],18,16);
  fix("🚩",51,9,34);fix("⛺",S[0][0],S[0][1]+1,30);
 }
 if(L==="galaxy"){
  put(["🪐","🌙","☄️","🛸","🌍"],5,[8,92],[6,94],[28,44],13,18);
  fix("🌠",90,13,28);
 }
 if(L==="heart"){
  const H=spl(nodePts("heart",Math.max(N,12)).concat([nodePts("heart",Math.max(N,12))[0]]),6);
  svg+=`<polygon points="${pts2(H)}" fill="#ffffff22" stroke="#fff8" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  put(["💗","💕","✨","🌸"],8,[6,94],[6,94],[18,28],14,10);
 }
 return{svg,decor:D.join("")}
}
function mkWalker(sc,g,def){
 const w=document.createElement("div"),inner=document.createElement("span");w.className="wk";
 if(g.walkerImg){const im=document.createElement("img");im.src=g.walkerImg;inner.append(im)}else inner.textContent=g.walker||def;
 w.append(inner);sc.append(w);let raf=0;
 const H={el:w,
  at(p){w.style.left=p[0]+"%";w.style.top=p[1]+"%"},
  go(P,cb,trail){
   cancelAnimationFrame(raf);
   const W=sc.clientWidth||360,Hh=sc.clientHeight||640,Ls=[0];
   for(let i=1;i<P.length;i++)Ls.push(Ls[i-1]+Math.hypot((P[i][0]-P[i-1][0])*W/100,(P[i][1]-P[i-1][1])*Hh/100));
   const tot=Ls[Ls.length-1];
   if(tot<3){H.at(P[P.length-1]);cb&&cb();return}
   const dur=cl(tot/.2,900,3600);w.classList.add("walk");const t0=performance.now();
   (function f(now){
    const k=Math.min(1,(now-t0)/dur),d=k*tot;let j=1;while(j<Ls.length-1&&Ls[j]<d)j++;
    const a=P[j-1],b=P[j],s=(d-Ls[j-1])/((Ls[j]-Ls[j-1])||1),x=a[0]+(b[0]-a[0])*s,y=a[1]+(b[1]-a[1])*s;
    H.at([x,y]);trail&&trail(x,y);
    if(k<1)raf=requestAnimationFrame(f);else{w.classList.remove("walk");cb&&cb()}
   })(t0);
  },
  stop(){cancelAnimationFrame(raf)}};
 return H}

function play(g,root,close){
 const L=g.layout||"stories",OV=OVL.includes(L),BK=L==="book",slides=g.slides||[],auto=g.auto!==false,N=slides.length;
 root.innerHTML=`<div class="pl L-${L}"><div class="bars"></div><div class="stg"></div><div class="fxl"></div></div>`;
 const pl=root.firstChild,stg=pl.querySelector(".stg"),bars=pl.querySelector(".bars"),fxl=pl.querySelector(".fxl");
 if(g.bg)pl.style.background=g.bg;
 let au=null,cur=null,i=-1,sub=null,sfx=null,jw=null,bp=-2;
 if(g.music){au=new Audio(g.music);au.loop=true}
 const duck=on=>{if(au)au.volume=on?.15:1};
 const stop=()=>{cur&&cur.stop();jw&&jw.stop();sfx&&sfx();au&&au.pause();root.innerHTML="";close&&close()};
 if(close){const x=document.createElement("button");x.className="x";x.textContent="✕";x.onclick=e=>{e.stopPropagation();stop()};pl.append(x)}
 if(OV||BK)bars.remove();else bars.innerHTML=slides.map(()=>"<i><u></u></i>").join("");
 const restart=()=>{if(BK)bookScene();else if(OV)scene();else go(0)};

 function end(){
  cur&&cur.stop();cur=null;fxl.innerHTML="";
  stg.innerHTML='<div class="slide" style="background:#2a1630"><div class="c"><h2>💖</h2><button class="pri big">من الأول</button></div></div>';
  stg.querySelector("button").onclick=e=>{e.stopPropagation();restart()};
 }
 function go(n){
  cur&&cur.stop();cur=null;n=Math.max(0,n);
  if(n>=N)return end();
  i=n;
  [...bars.children].forEach((b,k)=>{b.firstChild.style.transition="none";b.firstChild.style.width=k<n?"100%":"0"});
  const u=bars.children[n].firstChild;
  cur=build(g,slides[n],stg,{n:n+1,auto,fxl,pl,duck,done:()=>go(i+1),
   prog:ms=>requestAnimationFrame(()=>requestAnimationFrame(()=>{u.style.transition=`width ${ms}ms linear`;u.style.width="100%"})),
   pct:p=>{u.style.width=p+"%"}});
 }
 if(!OV&&!BK)pl.onclick=e=>{if(i<0||e.target.closest("button,video"))return;const r=pl.getBoundingClientRect();go(e.clientX-r.left<r.width/2?i+1:i-1)};

 /* ===== الكتاب ===== */
 function bookScene(){
  cur&&cur.stop();cur=null;sfx&&sfx();sfx=null;fxl.innerHTML="";
  stg.innerHTML="";
  if(g.fx)sfx=runFx(g.fx,fxl,g.fxE,pl);
  const bk=document.createElement("div");bk.className="bk";bk.style.setProperty("--cv",g.cover||"#7a1f2e");stg.append(bk);
  const T=N+3,lv=[];
  for(let k=0;k<T;k++){
   const l=document.createElement("div"),f=document.createElement("div"),b=document.createElement("div");
   l.className="lf";l.style.zIndex=T-k;f.className="fc";b.className="bc"+(k===0?" ins":" pb");l.append(f,b);bk.append(l);lv.push({l,f,b});
  }
  lv[0].f.className="fc cvf";
  lv[0].f.innerHTML='<div class="cvt"><div class="cvo">✦ ❦ ✦</div><div class="cvn"></div><div class="cvs">كتاب الذكريات</div><div class="cvo">📖</div></div><i class="rb"></i>';
  lv[0].f.querySelector(".cvn").textContent=g.title||"ذكرياتنا";
  lv[0].b.innerHTML='<div class="c" style="height:100%;justify-content:center"><h2>✦</h2></div>';
  lv[1].f.innerHTML='<div class="slide" style="background:#f4ecd8;color:#4a3320"><div class="c"><h2>📖</h2><p class="tt an-fade"></p><small>هدية بكل حب 💖</small></div></div>';
  lv[1].f.querySelector(".tt").textContent=g.title||"ذكرياتنا";
  lv[T-1].f.innerHTML='<div class="slide" style="background:#f4ecd8;color:#4a3320"><div class="c"><h2>💖</h2><p>النهاية... وفضل الباقي كتير</p><button class="pri big">نقلب من الأول</button></div></div>';
  lv[T-1].f.querySelector("button").onclick=e=>{e.stopPropagation();show(-1);setTimeout(()=>show(0),1300)};
  bp=-1;
  function show(n){
   n=cl(n,-1,N+1);if(n===bp)return;
   cur&&cur.stop();cur=null;
   if(n>=1&&n<=N)cur=build(g,slides[n-1],lv[n+1].f,{n:n,auto,fxl,pl,duck,done:()=>show(bp+1),prog:()=>{},pct:()=>{}});
   lv.forEach((x,j)=>x.l.classList.toggle("t",j<=n));
   bp=n;
   if(n===0&&auto)setTimeout(()=>{if(bp===0)show(1)},3200);
  }
  pl.onclick=e=>{
   if(e.target.closest("button,video"))return;
   if(bp===-1)return show(0);
   const r=pl.getBoundingClientRect();show(e.clientX-r.left<r.width/2?bp+1:bp-1);
  };
  setTimeout(()=>{if(bp===-1)show(0)},1500);
 }

 /* ===== الرحلات ===== */
 function openMem(k,cb){
  const o=document.createElement("div");o.className="sub L-cards";
  o.innerHTML='<div class="stg"></div><div class="fxl"></div><button class="x2"></button>';
  pl.append(o);sub=o;
  const x2=o.querySelector(".x2");x2.textContent=auto?"⏭ كمّل":"✕ رجوع";
  let fin=false;
  const c2=build(g,slides[k],o.querySelector(".stg"),{n:k+1,auto,fxl:o.querySelector(".fxl"),pl:o,duck,done:shut,prog:()=>{},pct:()=>{}});
  function shut(){if(fin)return;fin=true;c2.stop();o.remove();sub=null;cb&&cb()}
  x2.onclick=e=>{e.stopPropagation();shut()};
 }
 function scene(){
  jw&&jw.stop();sfx&&sfx();sfx=null;fxl.innerHTML="";
  pl.querySelectorAll(".ttl").forEach(e=>e.remove());
  stg.innerHTML="";
  const sc=document.createElement("div");sc.className="sc";stg.append(sc);
  if(g.title){const h=document.createElement("div");h.className="ttl";h.textContent=g.title;pl.append(h)}
  if(g.fx)sfx=runFx(g.fx,fxl,g.fxE,pl);
  if(!N)return end();
  const nodes=[],Z=Math.round(cl(72-N*1.6,38,64)),ico=s=>({text:"💌",date:"📅",video:"🎬",image:"🖼"})[s.type]||"💌";
  const shortD=d=>new Date(d+"T00:00").toLocaleDateString("ar-EG",{day:"numeric",month:"short"});
  function mk(s,k,x,y,cls){
   const b=document.createElement("button"),th=thumb(s);
   b.className="nd "+cls;b.style.cssText=`left:${x}%;top:${y}%;width:${Z}px;height:${Z}px;animation-delay:${k*.07}s`;
   if(th)b.style.backgroundImage=`url("${th}")`;else b.textContent=ico(s);
   const lab=s.title||(s.date?shortD(s.date):"");
   if(lab){const l=document.createElement("span");l.className="nl";l.textContent=lab;b.append(l)}
   const nn=document.createElement("i");nn.className="nn";nn.textContent=k+1;b.append(nn);
   nodes[k]=b;sc.append(b);return b}
  const finale=()=>{burst(fxl);jw&&jw.el.classList.add("cheer");setTimeout(end,1900)};

  if(L==="timeline"){
   sc.classList.add("tl");
   slides.forEach((s,k)=>{
    const b=document.createElement("button"),dot=document.createElement("span"),im=document.createElement("span"),tx=document.createElement("span"),t1=document.createElement("b"),th=thumb(s);
    b.className="ti";dot.className="td";im.className="tm";tx.className="tx";
    if(th)im.style.backgroundImage=`url("${th}")`;else im.textContent=ico(s);
    t1.textContent=s.title||(s.text||"").slice(0,40)||"ذكرى "+(k+1);tx.append(t1);
    if(s.date){const d=document.createElement("small");d.textContent=new Date(s.date+"T00:00").toLocaleDateString("ar-EG",{day:"numeric",month:"long",year:"numeric"});tx.append(d)}
    b.append(dot,im,tx);
    b.onclick=e=>{e.stopPropagation();if(!sub)openMem(k,()=>b.classList.add("seen"))};
    nodes[k]=b;sc.append(b);
   });
   if(auto){let k=0;const step=()=>{if(k>=N)return finale();nodes[k].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(()=>openMem(k,()=>{nodes[k].classList.add("seen");k++;step()}),700)};setTimeout(step,700)}
   return;
  }

  const r=rng(N*7+L.length*13+(g.title||"").length);
  const H=Math.max(300,sc.clientHeight||stg.clientHeight||600),off=(Z/2+4)/H*100;
  let rt,start,pos,svg,decor="",hasTrail=true,tone={dot:"#8b5a2b",tr:"#c1121f"};
  if(L==="tree"){
   hasTrail=false;
   const LS=spl([[50,96],[47,86],[53,76],[46,66],[54,56],[47,46],[53,36],[49,26],[51,14]],14),J=[],tw=[];pos=[];
   for(let k=0;k<N;k++){
    const f=N>1?.12+.8*k/(N-1):.5,ji=Math.round(f*(LS.length-1)),j=LS[ji],side=k%2?1:-1,len=(14+r()*6)*((k>>1)%2?1.55:1),dy=-(3+r()*5),ex=cl(j[0]+side*len,14,86),ey=j[1]+dy;
    tw.push(spl([j,[j[0]+side*5,j[1]-1.5],[j[0]+(ex-j[0])*.65,j[1]+dy*.35-2.5],[ex,ey]],10));J.push(ji);pos.push([ex,ey]);
   }
   svg='<ellipse cx="50" cy="101" rx="75" ry="11" fill="#6aa84f"/><ellipse cx="20" cy="99" rx="28" ry="6" fill="#7bbd5e"/><ellipse cx="82" cy="98" rx="24" ry="5" fill="#7bbd5e"/>';
   const gr=["#3f9b4a","#56b45a","#2e7d32","#6fcf62"];
   pos.forEach(p=>{for(let q=0;q<4;q++)svg+=`<ellipse cx="${(p[0]+r()*14-7).toFixed(1)}" cy="${(p[1]+r()*9-4).toFixed(1)}" rx="${8+r()*6|0}" ry="${5+r()*4|0}" fill="${gr[r()*4|0]}" opacity=".95"/>`});
   for(let q=0;q<9;q++)svg+=`<ellipse cx="${(50+r()*34-17).toFixed(1)}" cy="${(11+r()*12).toFixed(1)}" rx="${13+r()*8|0}" ry="${7+r()*5|0}" fill="${gr[r()*4|0]}"/>`;
   svg+=taper(LS,38,8,"#7a4a28");
   tw.forEach(T=>svg+=taper(T,9,3,"#7a4a28"));
   tw.forEach((T,k)=>{const q=T[Math.floor(T.length*.55)];decor+=`<span class="dc" style="left:${q[0]}%;top:${q[1]-2}%;font-size:20px">🍃</span>`});
   decor+='<span class="dc" style="left:86%;top:9%;font-size:32px">☀️</span><span class="dc" style="left:14%;top:92%;font-size:26px">🌼</span><span class="dc" style="left:86%;top:93%;font-size:26px">🍄</span><span class="dc" style="left:16%;top:13%;font-size:34px">☁️</span><span class="dc" style="left:64%;top:11%;font-size:28px">☁️</span>';
   start=LS[0];
   rt=(a,b)=>{let o=a>=0?tw[a].slice().reverse():[];const i0=a>=0?J[a]:0,i1=J[b];return o.concat(i0<=i1?LS.slice(i0,i1+1):LS.slice(i1,i0+1).reverse(),tw[b])};
  }else{
   pos=nodePts(L,N);
   start=({galaxy:[10,92],heart:[50,96]})[L]||[50,96];
   const S=spl([start].concat(pos),14);
   const T=terrain(L,S,r,N);svg=T.svg;decor=T.decor;
   tone=({galaxy:{dot:"#ffffff88",tr:"#ffe66d"},heart:{dot:"#ffffffaa",tr:"#fff"},climb:{dot:"#ffffffcc",tr:"#ff5c8a"},sea:{dot:"#ffffffcc",tr:"#ff5c8a"},train:{dot:"#ffffff",tr:"#ff5c8a"}})[L]||tone;
   if(L==="train")svg+=`<polyline points="${pts2(S)}" fill="none" stroke="#6b4a2b" stroke-width="11" stroke-dasharray="2 9" vector-effect="non-scaling-stroke"/><polyline points="${pts2(S)}" fill="none" stroke="#444" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
   else svg+=`<polyline points="${pts2(S)}" fill="none" stroke="${tone.dot}" stroke-width="5" stroke-linecap="round" stroke-dasharray="0.1 13" vector-effect="non-scaling-stroke"/>`;
   if(L==="galaxy"){for(let q=0;q<45;q++)decor+=`<i class="tw" style="left:${R()*100}%;top:${R()*100}%;animation-delay:${R()*2.5}s"></i>`}
   rt=(a,b)=>{const i=a<0?0:(a+1)*14,j=(b+1)*14;return i<=j?S.slice(i,j+1):S.slice(j,i+1).reverse()};
  }
  sc.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 100 100" preserveAspectRatio="none">${svg}${hasTrail?`<polyline class="trl" points="" fill="none" stroke="${tone.tr}" stroke-width="6" stroke-linecap="round" stroke-dasharray="0.1 13" vector-effect="non-scaling-stroke"/>`:""}</svg>${decor}`);
  const ncls=({tree:"nd-t",map:"nd-m",galaxy:"nd-g",heart:"nd-h",train:"nd-tr",climb:"nd-c",sea:"nd-s"})[L];
  pos.forEach((p,k)=>mk(slides[k],k,p[0].toFixed(2),p[1].toFixed(2),ncls));
  const stand=k=>k<0?start:[pos[k][0],pos[k][1]+off];
  const W=mkWalker(sc,g,WDEF[L]);jw=W;W.at(start);
  const trl=sc.querySelector(".trl"),tp=[];
  const trail=trl?(x,y)=>{tp.push([x,y]);trl.setAttribute("points",pts2(tp))}:null;
  let at=-1,busy=false;
  function goTo(k){
   if(busy||sub||k<0||k>=N)return;busy=true;
   const P=rt(at,k).slice();P[0]=stand(at);P[P.length-1]=stand(k);
   W.go(P,()=>{at=k;busy=false;nodes[k].classList.add("on");
    setTimeout(()=>openMem(k,()=>{nodes[k].classList.remove("on");nodes[k].classList.add("seen");
     if(nodes.every(n=>n.classList.contains("seen")))setTimeout(finale,500);
     else if(auto)setTimeout(()=>goTo(k+1),350)}),350)},trail);
  }
  nodes.forEach((b,k)=>b.onclick=e=>{e.stopPropagation();goTo(k)});
  if(auto)setTimeout(()=>goTo(0),900);
 }

 intro(pl,g,()=>{au&&au.play().catch(()=>{})},()=>BK?bookScene():OV?scene():go(0));
}
