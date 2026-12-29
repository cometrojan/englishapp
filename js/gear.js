/* ================= 🛠️ 로봇 강화: 메달 목걸이 · 장비 상점 · 능력치 =================
   레벨·메달·로봇 친구는 '모은 코인'(S.total) 기준 그대로. 상점에서 쓰는 건 '지갑' = 모은 코인 − 쓴 코인(S.spent) */
const wallet=()=>Math.max(0,(S.total||0)-(S.spent||0)+Math.max(0,+(()=>{try{return JSON.parse(localStorage.getItem("voki_bonus_coins")||"0")}catch(e){return 0}})()||0));
const GEAR=[ // slot: sword(손) · blaster(어깨) · shield(팔) · boots(발). lv = 필요한 레벨(메달 등급)
 {id:"sw1",slot:"sword",n:"Steel Blade",ko:"강철 검",t:1,lv:2,price:120,st:{power:10},c:["#f4f7fb","#9aa7b8","#4b5565"],glow:""},
 {id:"sw2",slot:"sword",n:"Plasma Saber",ko:"플라스마 세이버",t:2,lv:5,price:300,st:{power:20},c:["#e9fdff","#3fd8ff","#0a6d8f"],glow:"#3fd8ff"},
 {id:"sw3",slot:"sword",n:"Thunder Blade",ko:"썬더 블레이드",t:3,lv:8,price:600,st:{power:30},c:["#fff7c2","#ffc21a","#8a5a00"],glow:"#ffd54a"},
 {id:"sw4",slot:"sword",n:"Nova Edge",ko:"노바 엣지",t:4,lv:11,price:1000,st:{power:40},c:["#ffe3f6","#ff4fd8","#6a0b8f"],glow:"#ff6be6"},
 {id:"bl1",slot:"blaster",n:"Ion Blaster",ko:"이온 블래스터",t:1,lv:3,price:150,st:{power:8,speed:2},c:["#dfe6f0","#6b7a90","#2a3346"],glow:"#3fd8ff"},
 {id:"bl2",slot:"blaster",n:"Pulse Cannon",ko:"펄스 캐논",t:2,lv:6,price:350,st:{power:18,speed:2},c:["#e8ecf5","#59657d","#1d2436"],glow:"#ff9a3c"},
 {id:"bl3",slot:"blaster",n:"Star Railgun",ko:"스타 레일건",t:3,lv:9,price:700,st:{power:28,speed:2},c:["#fff4d6","#c9a24a","#4a3410"],glow:"#ffe14a"},
 {id:"sh1",slot:"shield",n:"Guard Shield",ko:"가드 실드",t:1,lv:2,price:120,st:{defense:10},c:["#f4f7fb","#9aa7b8","#4b5565"],glow:""},
 {id:"sh2",slot:"shield",n:"Energy Shield",ko:"에너지 실드",t:2,lv:5,price:300,st:{defense:20},c:["#e9fdff","#3fd8ff","#0a6d8f"],glow:"#3fd8ff"},
 {id:"sh3",slot:"shield",n:"Hex Barrier",ko:"헥스 배리어",t:3,lv:8,price:600,st:{defense:30},c:["#fff7c2","#ffc21a","#8a5a00"],glow:"#ffd54a"},
 {id:"bt1",slot:"boots",n:"Turbo Boots",ko:"터보 부츠",t:1,lv:2,price:120,st:{speed:10},c:["#dfe6f0","#6b7a90","#2a3346"],glow:"#3fd8ff"},
 {id:"bt2",slot:"boots",n:"Rocket Boots",ko:"로켓 부츠",t:2,lv:5,price:300,st:{speed:20},c:["#ffe9d6","#ff7a2f","#7a2a00"],glow:"#ff9a3c"},
 {id:"bt3",slot:"boots",n:"Hyper Jets",ko:"하이퍼 제트",t:3,lv:8,price:600,st:{speed:30},c:["#e9fdff","#7b8cff","#2a2f7a"],glow:"#8fa2ff"}];
const SLOTS=[["sword","⚔️ 검"],["blaster","🔫 블래스터"],["shield","🛡️ 방패"],["boots","👢 강화 신발"]];
const STATS=[["power","POWER","#ff5a5f"],["speed","SPEED","#3fd8ff"],["defense","DEFENSE","#ffc21a"],["skill","SKILL","#12b76a"]];
const UPG_MAX=10,upgCost=lv=>40+30*lv,upgCap=()=>Math.min(UPG_MAX,1+level(S.total||0)); // 공부해서 레벨이 오를수록 더 강화할 수 있어요
const gearOf=id=>GEAR.find(g=>g.id===id);
function gearState(){S.owned=S.owned||{};S.equip=S.equip||{};S.upg=S.upg||{};return S}
function skillPts(){const goods=Object.values(S.items||{}).filter(r=>r&&r.st==="good").length;return Math.min(100,goods*3+Object.keys(S.stamps||{}).length*2)} // 잘 말한 문장·도장이 많을수록
function robotStats(){gearState();const o={power:0,speed:0,defense:0,skill:skillPts()};
  for(const k of ["power","speed","defense"])o[k]+=(S.upg[k]||0)*5;
  for(const slot in S.equip){const g=gearOf(S.equip[slot]);if(g)for(const k in g.st)o[k]+=g.st[k]}
  for(const k in o)o[k]=Math.min(100,o[k]);return o}
const robotPower=()=>{const s=robotStats();return s.power+s.speed+s.defense+s.skill};
/* 장비 그림 (SVG). 나중에 Gemini 그림이 생기면 GEAR_IMG[id]에 넣으면 그걸 써요 */
const GEAR_IMG={sw1:RES("img/sw1.007e8e7a.webp"),sw2:RES("img/sw2.edcafc18.webp"),sw3:RES("img/sw3.e0206829.webp"),sw4:RES("img/sw4.eb2e55b0.webp"),bl1:RES("img/bl1.28d4377b.webp"),bl2:RES("img/bl2.253b7190.webp"),bl3:RES("img/bl3.e7f190e2.webp"),sh1:RES("img/sh1.747e5cff.webp"),sh2:RES("img/sh2.b22a0290.webp"),sh3:RES("img/sh3.fbc5b332.webp"),bt1:RES("img/bt1.56072016.webp"),bt2:RES("img/bt2.4515b2d9.webp"),bt3:RES("img/bt3.9c9e3af5.webp"),bt1L:RES("img/bt1L.fb4f373c.webp"),bt1R:RES("img/bt1R.44e632e2.webp"),bt2L:RES("img/bt2L.b218b4f9.webp"),bt2R:RES("img/bt2R.874f986b.webp"),bt3L:RES("img/bt3L.9f454b19.webp"),bt3R:RES("img/bt3R.e7a143c8.webp")};
const GEAR_ASP={"sw1":0.247,"sw2":0.183,"sw3":0.247,"sw4":0.219,"bl1":2.222,"bl2":2.687,"bl3":2.59,"sh1":0.642,"sh2":0.75,"sh3":0.747,"bt1":1.348,"bt2":0.931,"bt3":0.872,"bt1L":0.678,"bt1R":0.647,"bt2L":0.469,"bt2R":0.461,"bt3L":0.422,"bt3R":0.419}; // 가로/세로
function gearSvg(g,uid,jet){const [hi,mid,dk]=g.c,id="g"+uid+g.id,glow=g.glow;
  const gl=glow?`<filter id="${id}f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`:"";
  const grad=`<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${dk}"/></linearGradient>`;
  if(GEAR_IMG[g.id])return `<img src="${GEAR_IMG[g.id]}" alt="">`;
  if(g.slot==="sword")return `<svg viewBox="0 0 40 130"><defs>${grad}${gl}</defs>
   <g ${glow?`filter="url(#${id}f)"`:""}><path d="M20 2 L27 14 L26 88 L20 94 L14 88 L13 14Z" fill="url(#${id}m)" stroke="${dk}" stroke-width="1"/><path d="M20 6 L20 90" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/>
   ${g.t>=3?`<path d="M17 30 l6 10 -5 0 6 12" stroke="#fff" stroke-width="1.6" fill="none"/>`:""}</g>
   <path d="M4 94 h32 l-4 7 h-24z" fill="#2a3142" stroke="${mid}" stroke-width="1.5"/><circle cx="20" cy="97" r="3" fill="${glow||mid}"/>
   <rect x="16.5" y="101" width="7" height="20" rx="2" fill="#1b2233"/><path d="M16.5 106h7M16.5 111h7M16.5 116h7" stroke="${mid}" stroke-width="1"/><circle cx="20" cy="124" r="4" fill="url(#${id}m)"/></svg>`;
  if(g.slot==="blaster")return `<svg viewBox="0 0 130 60"><defs>${grad}${gl}</defs>
   <rect x="8" y="18" width="78" height="22" rx="7" fill="url(#${id}m)" stroke="${dk}" stroke-width="1.2"/>
   <rect x="84" y="22" width="${g.t>=2?36:28}" height="${g.t>=3?8:12}" rx="3" fill="#2a3142" stroke="${mid}" stroke-width="1"/>
   ${g.t>=3?`<rect x="84" y="33" width="36" height="5" rx="2" fill="#2a3142" stroke="${mid}"/>`:""}
   <rect x="20" y="38" width="16" height="16" rx="4" fill="#2a3142" transform="skewX(-12)"/>
   <circle cx="46" cy="29" r="7" fill="${glow}" ${`filter="url(#${id}f)"`}/><circle cx="46" cy="29" r="3" fill="#fff"/>
   <path d="M14 23h26" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
   <circle cx="${g.t>=2?122:114}" cy="${g.t>=3?26:28}" r="4" fill="${glow}" filter="url(#${id}f)"/></svg>`;
  if(g.slot==="shield")return `<svg viewBox="0 0 80 100"><defs>${grad}${gl}</defs>
   <g ${glow?`filter="url(#${id}f)"`:""}><path d="M40 3 L74 15 V48 C74 72 58 88 40 97 C22 88 6 72 6 48 V15Z" fill="url(#${id}m)" stroke="${dk}" stroke-width="2"/></g>
   <path d="M40 12 L66 21 V48 C66 67 54 80 40 87 C26 80 14 67 14 48 V21Z" fill="${dk}" fill-opacity=".35" stroke="${hi}" stroke-opacity=".8" stroke-width="1.5"/>
   ${g.t>=3?`<path d="M40 30 l12 7 v14 l-12 7 -12 -7 v-14z" fill="none" stroke="#fff" stroke-width="2"/>`:""}
   <path d="M44 28 l-10 17 h7 l-4 16 12 -19 h-7z" fill="#fff" fill-opacity=".9"/><path d="M14 20 L30 14" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  const fl=`<linearGradient id="${id}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${glow}"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></linearGradient>`,L=g.t>=3?30:g.t>=2?24:16;
  if(jet)return `<svg viewBox="0 0 60 50"><defs>${fl}${gl}</defs><ellipse cx="30" cy="6" rx="26" ry="5" fill="${glow}" fill-opacity=".55" filter="url(#${id}f)"/>
   <path class="flame" d="M10 6 h16 l-8 ${L}z M34 6 h16 l-8 ${L}z" fill="url(#${id}fl)" filter="url(#${id}f)"/></svg>`;
  return `<svg viewBox="0 0 80 84"><defs>${grad}${fl}${gl}</defs>
   <path d="M18 4 h24 l2 30 l22 9 c7 3 10 8 10 13 v6 h-62 z" fill="url(#${id}m)" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/>
   <path d="M22 10h18M22 18h18" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/><path d="M44 36 l14 6" stroke="${dk}" stroke-width="2"/>
   <circle cx="31" cy="27" r="4" fill="${glow}" filter="url(#${id}f)"/><rect x="12" y="62" width="66" height="7" rx="3" fill="#2a3142"/>
   <path class="flame" d="M22 69 h14 l-7 ${L/1.6+4}z M52 69 h14 l-7 ${L/1.6+4}z" fill="url(#${id}fl)" filter="url(#${id}f)"/></svg>`}
let gearUid=0;
// 홈·상점 로봇 위에 메달과 장비를 얹어요 (로봇 그림 비율 308:560 기준 위치)
/* 로봇 그림마다 손·목·어깨·발 위치 (그림 가로·세로 % 기준). 칼과 블래스터는 로봇 뒤에 두어 주먹이 손잡이를 쥔 것처럼 보여요 */
const RB_ASP={toki:308/560,red:384/560,purple:308/560,green:327/560,aurora:348/560,king:451/560,frost:306/560,titan:330/560,ninja:266/560,volt:290/560,wave:300/560,galaxy:287/560};
/* 체형별 보정 (사용자 요청): sc=장비 크기 배율, blF=블래스터를 날개 앞에, blY=블래스터 높이(%), shX=방패 가로 이동(%) */
const RB_FIT={aurora:{blF:1,blY:-3},king:{blF:1,blY:-3,sc:1.05},titan:{sc:1.18,blY:-2},ninja:{sc:.9,shX:-3},frost:{blF:1,blY:-2},galaxy:{blF:1,blY:-1}};
const RB_ANCH={toki:{rh:[10,55],lh:[81,55],neck:[45,23],sh:[77,22],lf:[23,95],rf:[76,95]},
 red:{rh:[17,57],lh:[89,57],neck:[50,22],sh:[84,21],lf:[24,96],rf:[81,96]},
 purple:{rh:[9,56],lh:[82,56],neck:[50,22],sh:[80,22],lf:[16,95],rf:[74,95]},
 green:{rh:[11,54],lh:[83,54],neck:[46,20],sh:[80,20],lf:[21,94],rf:[76,95]},
 aurora:{rh:[7,56],lh:[74,56],neck:[40,22],sh:[72,21],lf:[12,95],rf:[67,95]},
 king:{rh:[14,56],lh:[64,57],neck:[37,22],sh:[62,22],lf:[25,95],rf:[60,95]},
 frost:{rh:[10,52],lh:[74,52],neck:[41,20],sh:[77,18],lf:[23,95],rf:[70,95]},
 titan:{rh:[9,50],lh:[86,50],neck:[48,17],sh:[81,15],lf:[19,95],rf:[75,95]},
 ninja:{rh:[11,50],lh:[79,50],neck:[45,21],sh:[80,20],lf:[17,95],rf:[77,95]},
 volt:{rh:[10,53],lh:[83,53],neck:[45,19],sh:[79,19],lf:[24,95],rf:[79,95]},
 wave:{rh:[10,47],lh:[82,47],neck:[43,19],sh:[82,18],lf:[18,95],rf:[77,95]},
 galaxy:{rh:[7,50],lh:[84,50],neck:[45,20],sh:[84,20],lf:[17,95],rf:[77,95]}};
/* 새 그림의 폭이 옛 그림과 다르면 장비 자리도 그 그림에 맞춰요 (js/art.js 가 그림을 바꿀 때 불러요) */
const RB_ART={"img/king-v2.webp":["king",698/960,{rh:[15.5,56],lh:[71,57],neck:[41,22],sh:[68.6,22],lf:[27.7,95],rf:[66.4,95]}]};
function gearArt(f){const a=RB_ART[f];if(a){RB_ASP[a[0]]=a[1];RB_ANCH[a[0]]=a[2]}}
function gearLayer(kind){gearState();const lv=level(S.total||0),u=++gearUid,eq=S.equip,back=[],front=[];
  const A=RB_ANCH[kind]||RB_ANCH.toki,asp=RB_ASP[kind]||RB_ASP.toki,X=h=>h/asp,F=RB_FIT[kind]||{},sc=F.sc||1; // 세로(H) 비율 크기를 가로(W) % 로
  const box=(x,y,wH,extra="")=>`left:${x}%;top:${y}%;width:${X(wH)}%;${extra}`;
  const im=(id,k)=>`<img src="${GEAR_IMG[k||id]}" alt="">`;
  const sw=gearOf(eq.sword);if(sw&&GEAR_IMG[sw.id]){const h=46*sc,w=h*GEAR_ASP[sw.id]; // Gemini 그림: 손잡이(위에서 86%)를 주먹 뒤에
    back.push(`<div class="gx gx-sword" style="${box(A.rh[0]-X(w)/2,A.rh[1]-h*.86,w,"transform:rotate(-16deg);transform-origin:50% 86%")}">${im(sw.id)}</div>`)}
  else if(sw){const h=42,w=h*40/130; // 손잡이(위에서 85%)가 주먹에
    back.push(`<div class="gx" style="${box(A.rh[0]-X(w)/2,A.rh[1]-h*.85,w,"transform:rotate(-16deg);transform-origin:50% 85%")}">${gearSvg(sw,u+"sw")}</div>`)}
  const bl=gearOf(eq.blaster);if(bl&&GEAR_IMG[bl.id]){const w=40*sc,h=w/GEAR_ASP[bl.id]; // 어깨 뒤에서 앞으로 겨눠요 (날개 로봇은 날개 앞에)
    (F.blF?front:back).push(`<div class="gx" style="${box(A.sh[0]-X(w)*.3,A.sh[1]-h*.55+(F.blY||0),w,"transform:rotate(-12deg);transform-origin:30% 55%")}">${im(bl.id)}</div>`)}
  else if(bl){const w=40,h=w*60/130; // 뒤쪽(30,29)이 어깨 뒤에
    back.push(`<div class="gx" style="${box(A.sh[0]-X(w)*30/130,A.sh[1]-h*29/60,w,"transform:rotate(-14deg);transform-origin:23% 48%")}">${gearSvg(bl,u+"bl")}</div>`)}
  const bt=gearOf(eq.boots);if(bt&&GEAR_IMG[bt.id+"L"])for(const [k,f] of [["L",A.lf],["R",A.rf]]){const w=10,id=bt.id+k,h=w/GEAR_ASP[id]; // 발목 추진기, 불꽃은 아래로
    front.push(`<div class="gx" style="${box(f[0]-X(w)/2,f[1]-h*.3,w)}">${im(id)}</div>`)}
  else if(bt)for(const [k,f] of [["l",A.lf],["r",A.rf]]){const w=17;
    front.push(`<div class="gx" style="${box(f[0]-X(w)/2,f[1]-1.5,w)}">${gearSvg(bt,u+"bt"+k,1)}</div>`)}
  const sh=gearOf(eq.shield);if(sh&&GEAR_IMG[sh.id]){const w=19*sc,h=w/GEAR_ASP[sh.id];
    front.push(`<div class="gx gx-shield" style="${box(A.lh[0]+(F.shX||0)-X(w)/2,A.lh[1]-h*.72,w)}">${im(sh.id)}</div>`)}
  else if(sh){const w=19,h=w*100/80; // 팔뚝에 차요
    front.push(`<div class="gx gx-shield" style="${box(A.lh[0]-X(w)/2,A.lh[1]-h*.78,w)}">${gearSvg(sh,u+"sh")}</div>`)}
  if(false){const w=12; // 메달은 로봇에 걸지 않아요 (사용자 요청, 18.0.2)
    front.push(`<div class="gx gx-medal" style="${box(A.neck[0]-X(w)/2,A.neck[1]-1,w)}">${medalSvg(lv,40)}</div>`)}
  return [`<div class="gearlayer gearback">${back.join("")}</div>`,`<div class="gearlayer">${front.join("")}</div>`]}
function gearMount(sel){document.querySelectorAll(sel||"#homeRobot .robot,#playRobot .robot").forEach(r=>{r.querySelectorAll(".gearlayer").forEach(x=>x.remove());
    const b=r.querySelector(".bot"),kind=(r.className.match(/k-(\w+)/)||[])[1]||"toki",[bk,fr]=gearLayer(kind);
    if(b)b.insertAdjacentHTML("beforebegin",bk);else r.insertAdjacentHTML("afterbegin",bk);r.insertAdjacentHTML("beforeend",fr);
    const ls=r.querySelectorAll(".gearlayer"),asp=RB_ASP[kind]||RB_ASP.toki; // 로봇 그림이 실제로 그려진 크기에 딱 맞춰요 (옛 웹뷰 대비)
    const fit=()=>{const h=(b&&b.clientHeight)||r.clientHeight,w=Math.min(r.clientWidth||1e9,h*asp);if(h)ls.forEach(gl=>{gl.style.width=w+"px";gl.style.height=(w/asp)+"px";gl.style.top=((h-w/asp)/2)+"px";gl.style.aspectRatio="auto"})};
    fit();requestAnimationFrame(fit)})}
/* 상점 화면 */
let shopTab="gear";
function openShop(){show("shop");renderGearShop()}
function renderGearShop(){gearState();const lv=level(S.total||0),st=robotStats();
  $("#shWallet").textContent=wallet();$("#shPower").textContent=robotPower();
  const slot=$("#shRobot");if(!slot.querySelector(".robot")){slot.innerHTML="";slot.appendChild(robotNode())}gearMount("#shRobot .robot");
  $("#shStats").innerHTML=STATS.map(([k,n,c])=>`<div class="gauge"><b>${n}</b><div class="gbar"><i style="width:${st[k]}%;background:${c}"></i></div><span>${st[k]}</span></div>`).join("");
  document.querySelectorAll("#shop .stab").forEach(b=>b.classList.toggle("on",b.dataset.t===shopTab));
  const tierName=l=>medalInfo(l).name.split(" ")[0];
  if(shopTab==="gear")$("#shBody").innerHTML=SLOTS.map(([slot,label])=>`<h3 class="shh">${label}</h3><div class="shgrid">`+GEAR.filter(g=>g.slot===slot).map(g=>{
      const own=S.owned[g.id],on=S.equip[slot]===g.id,lock=lv<g.lv;
      const btn=lock?`<button class="btn small" disabled>🔒 ${tierName(g.lv)} 메달</button>`:on?`<button class="btn ghost small" data-uneq="${slot}">✓ 장착 중</button>`:own?`<button class="btn blue small" data-eq="${g.id}">장착하기</button>`:`<button class="btn small buy" data-buy="${g.id}" ${wallet()<g.price?"disabled":""}>🪙 ${g.price}</button>`;
      return `<div class="shitem${on?" on":""}${lock?" lock":""}"><div class="shpic">${gearSvg(g,"s"+g.id)}</div><b>${esc(g.n)}</b><span class="mute">${esc(g.ko)} · ${Object.entries(g.st).map(([k,v])=>k.toUpperCase()+" +"+v).join(" ")}</span>${btn}</div>`}).join("")+`</div>`).join("");
  else $("#shBody").innerHTML=`<p class="mute" style="margin:4px 0 8px">코인으로 능력치를 올려요. 레벨이 오를수록(공부를 많이 할수록) 더 높이 강화할 수 있어요. 지금 최대 ${upgCap()}단계 · SKILL은 잘 말한 문장과 도장으로 저절로 올라요.</p>`+
    STATS.filter(s=>s[0]!=="skill").map(([k,n,c])=>{const l=S.upg[k]||0,cap=upgCap(),cost=upgCost(l);
      return `<div class="uprow"><b style="color:${c}">${n}</b><span class="pips">${[...Array(UPG_MAX)].map((_,i)=>`<i class="${i<l?"on":i<cap?"":"x"}" style="${i<l?"background:"+c:""}"></i>`).join("")}</span>${l>=UPG_MAX?'<span class="mute">MAX</span>':l>=cap?'<span class="mute">🔒 레벨 업 필요</span>':`<button class="btn small buy" data-up="${k}" ${wallet()<cost?"disabled":""}>+5 · 🪙 ${cost}</button>`}</div>`}).join("");
}
document.addEventListener("click",e=>{const b=e.target.closest("#shop [data-buy],#shop [data-eq],#shop [data-uneq],#shop [data-up],#shop .stab");if(!b)return;gearState();
  if(b.dataset.t){shopTab=b.dataset.t;return renderGearShop()}
  if(b.dataset.buy){const g=gearOf(b.dataset.buy);if(!g||S.owned[g.id]||wallet()<g.price||level(S.total)<g.lv)return;S.spent=(S.spent||0)+g.price;S.owned[g.id]=1;S.equip[g.slot]=g.id;S.eqAt=Date.now();save();ding(3);log("상점 구매",{note:g.id});
    say(g.n+"! Equipped!",0.9)}
  else if(b.dataset.eq){const g=gearOf(b.dataset.eq);if(g&&S.owned[g.id]){S.equip[g.slot]=g.id;S.eqAt=Date.now();save();ding(1)}}
  else if(b.dataset.uneq){delete S.equip[b.dataset.uneq];S.eqAt=Date.now();save()}
  else if(b.dataset.up){const k=b.dataset.up,l=S.upg[k]||0,cost=upgCost(l);if(l>=upgCap()||wallet()<cost)return;S.spent=(S.spent||0)+cost;S.upg[k]=l+1;save();ding(2);log("강화",{note:k+" "+(l+1)});
    say(k.toUpperCase()+" up!",0.9)}
  renderGearShop()});
$("#shopBtn").onclick=openShop;
{const c=$("#pTest");c.checked=PTEST();document.body.classList.toggle("ptestOn",c.checked);c.onchange=()=>{try{localStorage.setItem("popo_ptest",c.checked?"1":"0")}catch(e){}document.body.classList.toggle("ptestOn",c.checked);log(c.checked?"테스트 모드 켬":"테스트 모드 끔",{})}}
$("#homeRobot").addEventListener("click",()=>{const r=$("#homeRobot .robot");if(r&&!r._busy){ding(1);transformOne(r);log("홈 변신",{})}});$("#shBack").onclick=()=>{renderHome();show("home")};

// 뒤로 가기: 앱을 끄지 않고 메인 화면으로 돌아가요 (홈에서 누를 때만 앱이 꺼져요)
window.__popoBack=()=>{try{
  if(!$("#tiki").hidden){tikiClose();return true}
  if(!$("#write").hidden){writeClose();return true}
  if(!$("#call").hidden){endCall(false);renderHome();show("home");return true}
  if(!$("#hub").hidden){$("#hubBack").click();return true}
  if(pronClose(false))return true;
  if(!$("#pronp").hidden){$("#ppBack").click();return true}
  if(!$("#story").hidden){$("#stBack").click();return true}
  if(!$("#cut").hidden){$("#cut").click();return true}
  if(!$("#play").hidden){if(G){$("#quitBtn").click();let n=0;const w=setInterval(()=>{if(!$("#result").hidden){clearInterval(w);$("#homeBtn").click()}else if(++n>40)clearInterval(w)},100)}else{renderHome();show("home")}return true}
  if(!$("#result").hidden){$("#homeBtn").click();return true}
  const pb=$("#pinBox");if(pb&&!pb.hidden){pb.hidden=true;return true}
  const a=$("#parentArea");if(a&&!a.hidden){a.hidden=true;window.scrollTo(0,0);return true}
  if($("#home").hidden){stopSay();renderHome();show("home");return true} // 다른 화면(예: 새로 생길 메뉴)도 메인으로
  if(window.scrollY>150){window.scrollTo({top:0,behavior:"smooth"});return true}
}catch(e){}return false};
// 새 버전을 받으면: 홈 화면이면 바로, 아니면 홈으로 돌아올 때 새로 불러요
var pendingReload=false;
$("#diag").textContent="Voki "+APP_VER+" · 웹앱";
$("#sSave").onclick=()=>{S.set.name=$("#sName").value.trim();S.set.age=parseInt($("#sAge").value,10)||8;S.set.key=$("#sKey").value.trim();S.set.region=$("#sRegion").value.trim()||"eastus";
  const w=parseFloat($("#sWait").value);S.set.wait=isNaN(w)?0.5:Math.max(0,Math.min(5,w));const lw=parseFloat($("#sListen").value);S.set.listen=isNaN(lw)?10:Math.max(3,Math.min(20,lw));try{const p=curProf();if(realName(S.set.name)&&!p.name){p.name=realName(S.set.name);p.at=Date.now();profSave();renderAccounts()}}catch(e){}save();renderHome();$("#sState").textContent="저장했어요 ✓"};
$("#sTest").onclick=()=>say("Hi Captain! I'm "+(curChar().id==="toki"?"Voki":"your robot friend")+". Let's talk!");
let resetArm=0;
$("#sReset").onclick=()=>{
  if(Date.now()-resetArm>4000){resetArm=Date.now();$("#sResetMsg").textContent="정말 지우려면 한 번 더 누르세요";return}
  const set=S.set;S=fresh();S.set=set;save();renderHome();$("#sResetMsg").textContent="지웠어요"};
$("#logShare").onclick=async()=>{
  const t=logText();
  if(navigator.share){try{await navigator.share({title:"Voki 테스트 기록",text:t});return}catch(e){}}
  $("#logCopy").click();
};
$("#logCopy").onclick=async()=>{
  const t=logText();let ok=false;
  if(!ok){try{await navigator.clipboard.writeText(t);ok=true}catch(e){}}
  $("#logState").textContent=ok?"복사했어요. Claude 대화창에 붙여 넣어 주세요.":"복사가 막혔어요. 공유하기를 써 주세요.";
};
let clearArm=0;
$("#logClear").onclick=()=>{
  if(Date.now()-clearArm>4000){clearArm=Date.now();$("#logState").textContent="기록을 지우려면 한 번 더 누르세요";return}
  LOG=[];ls.set(LKEY,"[]");renderHome();$("#logState").textContent="지웠어요"};
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(ST&&ST.playing){ST.tok++;ST.playing=false;drawStory()}stopSay();listenCancelled=true;if(stopCurrent)stopCurrent()}});
applyCustom();mountRobots();renderHome();renderMaker();setupIntro();loadCustom();
log("앱 열림",{note:"버전 "+APP_VER+" 웹앱"});

