const APP_VER="21.0"; // sw.js 의 CACHE 숫자와 같게 올려요
const RES=p=>p; // 그림·영상 파일 위치
/* ================= 기본 ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// 아이별 프로필: 기록(popo_v1)과 교재 진도(popo_units)는 프로필마다 따로 저장해요. 첫 프로필(p1)은 예전 기록을 그대로 써요
const PKEY="popo_profiles";
const PROF=(()=>{try{const p=JSON.parse(localStorage.getItem(PKEY)||"null");if(p&&p.list&&p.list.length&&p.list.some(x=>x.id===p.cur))return p}catch(e){}return {list:[{id:"p1",name:""}],cur:"p1"}})();
const PER=new Set(["popo_v1","popo_units","voki_daily","voki_board","voki_ink","voki_inkday"]),pk=k=>PER.has(k)&&PROF.cur!=="p1"?k+"@"+PROF.cur:k;
const ls={get(k){try{return localStorage.getItem(pk(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(pk(k),v)}catch(e){}}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SKEY="popo_v1",LKEY="popo_log";
const fresh=()=>({total:0,days:{},sec:{},stamps:{},bestStage:0,stickers:[],items:{},games:0,char:"toki",set:{name:"",age:8,key:"",region:"eastus",wait:0.5,listen:10}});
let S=(()=>{try{const s=JSON.parse(ls.get(SKEY)||"null");if(s&&typeof s==="object"){const f=fresh();return {...f,...s,set:{...f.set,...(s.set||{})}}}}catch(e){}return fresh()})();
if(!S.set.key&&ls.get("st_k_azure")){S.set.key=ls.get("st_k_azure");S.set.region=ls.get("st_r_azure")||"eastus"}
const save=()=>{ls.set(SKEY,JSON.stringify(S));if(window.__syncSoon)window.__syncSoon()};
const dayStr=d=>{const x=d||new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const today=()=>dayStr();
const LVSTEP=100;
const level=t=>Math.floor(t/LVSTEP)+1;
/* 메달: 레벨이 오를 때마다 하나씩 (브론즈 → 실버 → 골드 → 플래티넘 → 다이아몬드 → 레전드, 등급마다 별 1~3개) */
const MEDAL_TIERS=[["BRONZE","#ffd6b0","#c7793f","#5e2f10"],["SILVER","#ffffff","#b8c2ce","#4f5966"],["GOLD","#fff4b8","#f0b41c","#7a4d00"],
 ["PLATINUM","#f1f0ff","#a7a9e8","#3d3f86"],["DIAMOND","#eafdff","#4fdcff","#05607f"],["LEGEND","#ffe0a8","#ff5634","#4a0606"]];
const ROMAN=["I","II","III"];
function medalInfo(lv){const k=Math.max(0,lv-2),t=Math.min(Math.floor(k/3),MEDAL_TIERS.length-1),r=t===MEDAL_TIERS.length-1?k-3*t:k%3;
  return {t,tier:MEDAL_TIERS[t],stars:Math.min(r,2)+1,name:MEDAL_TIERS[t][0]+(t===MEDAL_TIERS.length-1&&r>2?" "+(r+1):" "+ROMAN[Math.min(r,2)])}}
const medalCard=lv=>`<div class="mc">${medalSvg(lv,64)}<b>${medalInfo(lv).name}</b></div>`;
function medalSvg(lv,size=64){const {t,tier:[n,hi,mid,dk],stars}=medalInfo(lv),id="md"+lv+"_"+Math.random().toString(36).slice(2,6);
  const pts=[];for(let i=0;i<32;i++){const a=Math.PI*2*i/32-Math.PI/2,rr=i%2?33:37;pts.push((50+rr*Math.cos(a)).toFixed(1)+","+(76+rr*Math.sin(a)).toFixed(1))}
  const st=[...Array(stars)].map((_,i)=>{const x=50+(i-(stars-1)/2)*12;return `<path transform="translate(${x} 95) scale(.52)" d="M0-10L2.9-3.1 10.5-3.1 4.4 1.5 6.8 9 0 4.6-6.8 9-4.4 1.5-10.5-3.1-2.9-3.1Z" fill="url(#${id}h)" stroke="${dk}" stroke-width="1.5"/>`}).join("");
  const legend=t===MEDAL_TIERS.length-1;
  return `<svg class="medal" viewBox="0 0 100 118" width="${size}" height="${size*1.18}" role="img" aria-label="${n} medal">
<defs><linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".45" stop-color="${mid}"/><stop offset=".7" stop-color="${dk}"/><stop offset="1" stop-color="${mid}"/></linearGradient>
<linearGradient id="${id}i" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${dk}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${hi}"/></linearGradient>
<linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${hi}"/></linearGradient>
<radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${mid}" stop-opacity=".55"/><stop offset="1" stop-color="${mid}" stop-opacity="0"/></radialGradient></defs>
${t>=2?`<circle cx="50" cy="76" r="48" fill="url(#${id}g)"/>`:""}
<path d="M28 2h18l12 40H40z" fill="#16203a"/><path d="M54 2h18L60 42H42z" fill="#22305a"/>
<path d="M33 2h6l11 36h-6z" fill="${mid}"/><path d="M61 2h6L56 38h-6z" fill="${mid}"/>
<polygon points="${pts.join(" ")}" fill="url(#${id}m)" stroke="${dk}" stroke-width="1"/>
<circle cx="50" cy="76" r="27" fill="url(#${id}i)" stroke="${hi}" stroke-opacity=".8" stroke-width="1.6"/>
<circle cx="50" cy="76" r="22.5" fill="none" stroke="${dk}" stroke-opacity=".5" stroke-width="1"/>
<path d="M50 56l13 5v8c0 8-5.5 12-13 15-7.5-3-13-7-13-15v-8z" fill="${dk}" fill-opacity=".55" stroke="url(#${id}h)" stroke-width="1.6"/>
<path d="M53 59l-8 11h5l-3 10 9-12h-5z" fill="url(#${id}h)"/>
${legend?`<circle cx="50" cy="76" r="35" fill="none" stroke="#ffd54a" stroke-width="2" stroke-dasharray="3 3"/>`:""}
${st}
<path d="M24 64a28 28 0 0 1 22-17" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`}
const STICKERS=["🚓","🚒","🚑","🏎️","🚜","🚀","🛸","🦖","⚡","🔧","🛞","🚁","🚂","🛻","🏁","🦾","🔋","🌈","🦈","🐉","🚤","🛰️","🎮","🏆","👑"];
/* 코인이 쌓이면 열리는 로봇 친구들 (모두 직접 만든 캐릭터) */
const ROBOT_IMG={toki:RES("img/toki.e3b14748.webp"),red:RES("img/red.148903bb.webp"),purple:RES("img/purple.7b4d36f6.webp"),green:RES("img/green.dc46c261.webp"),aurora:RES("img/aurora.428f8ceb.webp"),king:RES("img/king.4e01e689.webp"),car_toki:RES("img/car_toki.afd30f58.webp"),car_red:RES("img/car_red.43195461.webp"),car_purple:RES("img/car_purple.81132c5f.webp"),car_green:RES("img/car_green.3416edd7.webp"),car_aurora:RES("img/car_aurora.d755c14d.webp"),car_king:RES("img/car_king.a6a3e609.webp"),frost:RES("img/frost.7fd4e581.webp"),car_frost:RES("img/car_frost.c70c7f7a.webp"),titan:RES("img/titan.aa59158a.webp"),car_titan:RES("img/car_titan.f0c8e0aa.webp"),ninja:RES("img/ninja.86b38447.webp"),car_ninja:RES("img/car_ninja.4efcde6b.webp"),volt:RES("img/volt.37cc8929.webp"),car_volt:RES("img/car_volt.d4874e5e.webp"),wave:RES("img/wave.b99e9463.webp"),car_wave:RES("img/car_wave.94bb65cd.webp"),galaxy:RES("img/galaxy.acffd605.webp"),car_galaxy:RES("img/car_galaxy.6b672bef.webp")};
const CHARS=[
 {id:"toki",n:"Voki",need:0,d:"Hero · Blue",hue:0,c:["#2f6bff","#14318f","#9aa6b5","#4b5565"]},
 {id:"red",n:"Red",need:600,d:"Power rival",hue:150,c:["#e0263f","#6e0d1c","#2a2f3a","#0c0f16"]},
 {id:"purple",n:"Purple",need:1500,d:"Lightning speed",hue:55,c:["#7b3bff","#2a0d73","#2a2f3a","#0c0f16"]},
 {id:"green",n:"Green",need:3000,d:"Scout tech",hue:-75,c:["#12b76a","#04462a","#5b6576","#2a3142"]},
 {id:"aurora",n:"Aurora",need:5000,d:"Sky wings",hue:95,c:["#ff4fa3","#6e0d44","#3df0ff","#0f9fb0"]},
 {id:"king",n:"Gold King",need:8000,d:"Top leader",hue:190,c:["#e8b93a","#7a5600","#f4f1e8","#bdb6a3"]},
 {id:"frost",n:"Frost",need:11000,d:"Ice armor",hue:0,c:["#5fd3f0","#1b6f8a","#dff6ff","#8fb8c8"]},
 {id:"titan",n:"Titan",need:15000,d:"Heavy power",hue:0,c:["#ff8a1f","#7a3a00","#3a3f4a","#1b1f27"]},
 {id:"ninja",n:"Ninja",need:20000,d:"Stealth",hue:0,c:["#14b8a6","#0b4f49","#1f2937","#0b1017"]},
 {id:"volt",n:"Volt",need:26000,d:"Lightning racer",hue:0,c:["#ffd21f","#7a5a00","#2a2f3a","#0c0f16"]},
 {id:"wave",n:"Wave",need:33000,d:"Ocean rescue",hue:0,c:["#22d3ee","#1e3a8a","#1e293b","#0f172a"]},
 {id:"galaxy",n:"Galaxy",need:40000,d:"Cosmic legend",hue:0,c:["#7c3aed","#2e1065","#c7c9d9","#5b5f73"]}
];
const BGS=[
 {need:0,n:"Secret Garage",bg:"linear-gradient(#eaf4ff,#d7e8ff)",deco:"🔧 🛞 🔩 🧰 🔧 🛞"},
 {need:300,n:"City Road",bg:"linear-gradient(#dff3ff,#fff5cc)",deco:"🏙️ 🚦 🌳 🏢 🚦 🌳"},
 {need:700,n:"Race Track",bg:"linear-gradient(#fff4e0,#ffd98a)",deco:"🏁 🏎️ 🏆 🚩 🏁 🏎️"},
 {need:1200,n:"Ocean Base",bg:"linear-gradient(#c9f6ff,#8ec5ff)",deco:"🐠 🫧 🐙 🌊 🐠 🫧"},
 {need:2000,n:"Space Station",bg:"linear-gradient(#1e1b4b,#4c1d95)",deco:"🪐 ⭐ 🛰️ 🌙 ⭐ 🪐",dark:true}
];
/* 17.2: 로봇 친구가 너무 빨리 열려서 더 어렵게 했어요. 예전 기준으로 이미 연 친구는 그대로 가져요(S.got) */
const OLDNEED={toki:0,red:150,purple:400,green:800,aurora:1500,king:2500};
if(!S.gotMig){S.got=S.got||{};for(const id in OLDNEED)if((S.total||0)>=OLDNEED[id])S.got[id]=1;S.gotMig=1}
const charOpen=c=>(S.total||0)>=c.need||!!(S.got&&S.got[c.id]);
// 그림이 준비되면 열릴 새 로봇 친구들 (지금은 ??? 카드)
const MYSTERY=[];
const OLDID={fire:"red",bolt:"purple",turbo:"green"};if(OLDID[S.char])S.char=OLDID[S.char];
const curChar=()=>{const c=CHARS.find(c=>c.id===S.char&&charOpen(c));return c||CHARS[0]};
const curBg=()=>{let b=BGS[0];BGS.forEach(x=>{if(S.total>=x.need)b=x});return b};
function applyLook(){
  const c=curChar().c,r=document.documentElement.style;
  r.setProperty("--c1",c[0]);r.setProperty("--c1d",c[1]);r.setProperty("--c2",c[2]);r.setProperty("--c2d",c[3]);
  const b=curBg();document.body.style.background=b.bg;document.body.classList.toggle("dark",!!b.dark);$("#deco").textContent=b.deco;
}
const RNAME=()=>curChar().n;
const RKO={toki:"보키",red:"레드",purple:"퍼플",green:"그린",aurora:"오로라",king:"골드킹",frost:"프로스트",titan:"타이탄",ninja:"닌자",volt:"볼트",wave:"웨이브",galaxy:"갤럭시"};
// 받침 따라 조사를 골라요: Purple이, Voki가 (영어 이름은 한글 읽기로 판단)
const josa=(name,a,b,id)=>{const k=(id&&RKO[id])||name,c=k.charCodeAt(k.length-1);const has=c>=0xAC00&&c<=0xD7A3?(c-0xAC00)%28>0:/[bcdfgjklmnpqrstvxz]$/i.test(k)&&!/(le)$/i.test(k);return name+(has?a:b)};
const RJ=(a,b)=>josa(RNAME(),a,b,curChar().id);
const STAMP_SEC=300;
const STAGES=[{d:0,e:"🔩",n:"Parts"},{d:3,e:"🚗",n:"Mini Car"},{d:7,e:"🏎️",n:"Race Car"},{d:14,e:"🤖",n:"Transformer"},{d:21,e:"🚀",n:"Jet Robot"},{d:30,e:"👑",n:"Captain Robot"}];
function stampStreak(){let d=new Date();if(!S.stamps[dayStr(d)])d.setDate(d.getDate()-1);let n=0;while(S.stamps[dayStr(d)]){n++;d.setDate(d.getDate()-1)}return n}
const stageFor=n=>{let k=0;STAGES.forEach((st,i)=>{if(n>=st.d)k=i});return k};
function stageNow(){const k=Math.max(S.bestStage||0,stageFor(stampStreak()));if(k>(S.bestStage||0)){S.bestStage=k;save()}return k}

/* ================= 테스트 기록 ================= */
let LOG=(()=>{try{const l=JSON.parse(ls.get(LKEY)||"[]");return Array.isArray(l)?l:[]}catch(e){return []}})();
/* 🧪 부모 테스트 모드: 이 폰에만 저장. 켜져 있으면 기록에 [부모테스트]가 붙고 코인·학습 기록·시간·도장이 쌓이지 않아요 */
const PTEST=()=>localStorage.getItem("popo_ptest")==="1";
/* 날짜별 합계: 부모 리포트에 써요. 자세한 기록(LOG)은 600줄까지만 남지만 이건 계속 남아요 */
const DKEY="voki_daily";
let DAILY=(()=>{try{return JSON.parse(ls.get(DKEY)||"{}")||{}}catch(e){return {}}})();
function dayStat(o){if(PTEST())return;const d=DAILY[today()]=DAILY[today()]||{};for(const k in o)d[k]=(d[k]||0)+o[k];ls.set(DKEY,JSON.stringify(DAILY))}
function countDay(ev,x){x=x||{};const w=t=>String(t||"").split(/\s+/).filter(Boolean).length;
  if(ev==="대답"&&x.used)dayStat({say:1,ans:1,self:x.v==="good"?1:0,words:w(x.used),free:1});
  else if(ev==="따라 말하기"&&x.used)dayStat({say:1,rep:1,repOk:x.v==="통과"?1:0});
  else if(ev==="티키타카"&&x.heard)dayStat({say:1,words:w(x.heard),free:1,[x.step]:1});
  else if(ev==="전화 아이")dayStat({say:1,words:w(x.said),free:1})}
const saidOn=d=>(DAILY[d]&&DAILY[d].say)||0,saidAll=()=>Object.values(DAILY).reduce((a,d)=>a+(d.say||0),0);
/* 3분 게임 밖(티키타카·전화)에서 코인과 공부 시간을 더해요. 도장을 새로 받으면 true */
function earn(n){if(PTEST()||n<=0)return;S.total+=n;const td=today();S.days[td]=(S.days[td]||0)+n;save()}
function studyTime(sec){if(PTEST())return false;const td=today();S.sec[td]=(S.sec[td]||0)+sec;
  if(!S.stamps[td]&&S.sec[td]>=STAMP_SEC){S.stamps[td]=1;earn(20);return true}save();return false}
function log(ev,data){
  const d=new Date();countDay(ev,data);if(PTEST())ev="[부모테스트] "+ev;
  LOG.push({t:dayStr(d)+" "+d.toTimeString().slice(0,8),ev,...data});
  if(LOG.length>600)LOG=LOG.slice(-600);
  ls.set(LKEY,JSON.stringify(LOG));
}
function logText(){
  const head=`[Voki 테스트 기록] 앱 ${APP_VER} · 웹앱 · Azure ${S.set.key?"켜짐":"꺼짐"} · 기록 ${LOG.length}개\n${navigator.userAgent}\n`;
  return head+LOG.map(e=>{
    const f=[e.t,e.ev];
    if(e.mode)f.push(e.mode);if(e.id)f.push(e.id);
    if(e.q)f.push("Q: "+e.q);
    if(e.heard!==undefined)f.push("들림: \""+e.heard+"\"");
    if(e.alts&&e.alts.length>1)f.push("후보: "+e.alts.map(a=>"\""+a+"\"").join(" / "));
    if(e.used&&e.used!==e.heard)f.push("채점에 쓴 문장: \""+e.used+"\"");
    if(e.v)f.push("판정: "+e.v);
    if(e.score!==undefined)f.push("발음: "+Math.round(e.score)+"점");
    if(e.words)f.push("단어: "+e.words);
    if(e.ms)f.push(e.ms+"ms");
    if(e.err)f.push("오류: "+e.err);
    if(e.note)f.push(e.note);if(e.ink)f.push("획: "+e.ink);
    return f.join(" | ");
  }).join("\n");
}

