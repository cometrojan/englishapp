/* ================= 👥 계정: 아이별 프로필 + 두 폰 기록 합치기(비공개 저장소) =================
   기록은 공개 voki 저장소가 아니라 비공개 저장소(기본 cometrojan/voki-data)의 profiles/<id>.json 에 저장해요.
   폰마다 자기가 쌓은 기록(코인·날짜별 시간)만 'devices.<폰id>'에 쓰고, 화면에는 모든 폰의 기록을 더해서 보여줘요. */
const DEV=localStorage.getItem("popo_dev")||(()=>{const d="d"+Math.random().toString(36).slice(2,10);try{localStorage.setItem("popo_dev",d)}catch(e){}return d})();
const SYNC_RK="popo_syncrepo",syncRepo=()=>localStorage.getItem(SYNC_RK)||"cometrojan/voki-data";
const baseKey=()=>"popo_base@"+PROF.cur;
const profSave=()=>{try{localStorage.setItem(PKEY,JSON.stringify(PROF))}catch(e){}};
const curProf=()=>PROF.list.find(p=>p.id===PROF.cur)||PROF.list[0];
const normN=n=>realName(n).toLowerCase().replace(/\s+/g," ");
const canonOf=id=>{let p=PROF.list.find(x=>x.id===id),n=0;while(p&&p.alias&&n++<5){const q=PROF.list.find(x=>x.id===p.alias);if(!q)break;p=q}return p?p.id:id};
const liveProfs=()=>PROF.list.filter(p=>!p.alias||canonOf(p.id)===p.id);
// 같은 이름 프로필은 하나로 합쳐요: p1(또는 먼저 만든 것)이 남고 나머지는 alias로 표시, 기록은 남은 프로필에 더해요
const localName=id=>{if(id===PROF.cur)return realName(S.set.name);try{const o=JSON.parse(localStorage.getItem(id==="p1"?"popo_v1":"popo_v1@"+id)||"{}");return realName(o.set&&o.set.name)}catch(e){return ""}};
function dedupeProfs(L){let ch=false;for(const r of L){if(r.alias||realName(r.name))continue;const n=localName(r.id);if(n){r.name=n;ch=true}}
  const gr={};for(const r of L){if(r.alias)continue;const k=normN(r.name);if(k)(gr[k]=gr[k]||[]).push(r)}
  for(const g of Object.values(gr)){if(g.length<2)continue;g.sort((a,b)=>a.id==="p1"?-1:b.id==="p1"?1:((a.at||0)-(b.at||0))||(a.id<b.id?-1:1));for(const r of g.slice(1)){r.alias=g[0].id;ch=true}}
  return ch}
const profName=p=>(p&&p.name)||(p&&p.id===PROF.cur?(S.set.name||""):"")||"Captain";
function profSwitch(id){if(id===PROF.cur||G)return;save();
  const dev={key:S.set.key,region:S.set.region,wait:S.set.wait,listen:S.set.listen}; // 이 폰의 설정은 새 프로필에도 그대로
  PROF.cur=id;profSave();const k="popo_v1@"+id;
  if(id!=="p1"&&!localStorage.getItem(k)){const f=fresh();f.set={...f.set,...dev,name:""};try{localStorage.setItem(k,JSON.stringify(f))}catch(e){}}
  else{try{const o=JSON.parse(localStorage.getItem(id==="p1"?"popo_v1":k)||"{}");o.set={...(o.set||{}),...dev};localStorage.setItem(id==="p1"?"popo_v1":k,JSON.stringify(o))}catch(e){}}
  location.reload()}
function profAdd(name){name=String(name||"").trim();if(!name)return;const same=liveProfs().find(p=>normN(profName(p))===normN(name));if(same){if(same.id!==PROF.cur)profSwitch(same.id);return}const id="p"+Date.now().toString(36);PROF.list.push({id,name,at:Date.now()});profSave();renderAccounts();syncSoon(1000)}
function addMap(a,b,sign=1){const o={...(a||{})};for(const k in (b||{})){o[k]=(o[k]||0)+sign*(b[k]||0);if(Math.abs(o[k])<1e-9)delete o[k]}return o}
function mergeItems(a,b){const o={...(a||{})},rk={practice:1,close:2,good:3};for(const k in (b||{})){const x=o[k],y=b[k];if(!x){o[k]=y;continue}
  o[k]={...((y.n||0)>(x.n||0)?y:x),st:(rk[y.st]||0)>(rk[x.st]||0)?y.st:x.st}}return o}
async function ghRepoGet(path){const t=localStorage.getItem(TKEY);
  const r=await fetch(`https://api.github.com/repos/${syncRepo()}/contents/${path}?t=${Date.now()}`,{headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+t},cache:"no-store"});
  if(r.status===404){const rr=await fetch(`https://api.github.com/repos/${syncRepo()}`,{headers:{Authorization:"Bearer "+t},cache:"no-store"});if(!rr.ok)throw new Error("repo "+rr.status);return null}
  if(!r.ok)throw new Error("GitHub "+r.status);const j=await r.json();return {json:JSON.parse(u64(j.content||"")||"{}"),sha:j.sha}}
async function ghRepoPut(path,obj,sha,msg){const t=localStorage.getItem(TKEY);
  const r=await fetch(`https://api.github.com/repos/${syncRepo()}/contents/${path}`,{method:"PUT",headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+t},
    body:JSON.stringify({message:msg,content:b64u(JSON.stringify(obj,null,1)),...(sha?{sha}:{})})});
  if(r.status===409||r.status===422)return false;if(!r.ok)throw new Error("GitHub "+r.status);return true}
let syncBusy=false,syncTimer=null,syncMsg="";
function syncSoon(ms=15000){clearTimeout(syncTimer);syncTimer=setTimeout(()=>syncNow(true),ms)}
async function syncNow(quiet){
  if(!localStorage.getItem(TKEY)){syncMsg="열쇠(토큰)를 넣으면 두 폰 기록이 합쳐져요";renderSyncMsg();return}
  if(G){syncSoon(20000);return}if(syncBusy)return;syncBusy=true;syncMsg="동기화 중…";renderSyncMsg();
  try{
    // 1) 프로필 목록 합치기
    for(let a=0;a<3;a++){const f=await ghRepoGet("profiles.json"),R=f?f.json:{list:[]};let ch=!f;const L=R.list||[];
      for(const p of PROF.list){const r=L.find(x=>x.id===p.id);if(!r){L.push({id:p.id,name:p.name||"",at:p.at||0,...(p.alias?{alias:p.alias}:{})});ch=true}else{if((p.at||0)>(r.at||0)){r.name=p.name;r.at=p.at;ch=true}if(p.alias&&!r.alias){r.alias=p.alias;ch=true}}}
      if(dedupeProfs(L))ch=true;
      for(const r of L){const p=PROF.list.find(x=>x.id===r.id);if(!p)PROF.list.push({id:r.id,name:r.name,at:r.at,...(r.alias?{alias:r.alias}:{})});else{if((r.at||0)>(p.at||0)||(!realName(p.name)&&realName(r.name))){p.name=r.name;p.at=Math.max(p.at||0,r.at||0)}if(r.alias)p.alias=r.alias}}
      profSave();if(!ch||await ghRepoPut("profiles.json",{list:L},f&&f.sha,"profiles"))break}
    // 2) 지금 프로필의 기록 합치기
    const path="profiles/"+PROF.cur+".json",extra={};
    for(const p of PROF.list)if(p.alias&&p.id!==PROF.cur&&canonOf(p.id)===PROF.cur){const g=await ghRepoGet("profiles/"+p.id+".json");for(const [d,v] of Object.entries((g&&g.json.devices)||{}))extra[p.id+":"+d]=v}
    for(let a=0;a<3;a++){
      const f=await ghRepoGet(path),R=f?f.json:{};R.devices=R.devices||{};
      const base=JSON.parse(localStorage.getItem(baseKey())||'{"total":0,"games":0,"days":{},"sec":{}}');gearState();
      const own={total:S.total-base.total,games:S.games-base.games,spent:(S.spent||0)-(base.spent||0),upg:addMap(S.upg,base.upg||{},-1),owned:S.owned,got:S.got||{},equip:S.equip,eqAt:S.eqAt||0,char:S.char,chAt:S.chAt||0,days:addMap(S.days,base.days,-1),sec:addMap(S.sec,base.sec,-1),
        stamps:S.stamps,bestStage:S.bestStage,items:S.items,units:UDONE,at:Date.now()};
      if(realName(S.set.name))R.name=realName(S.set.name);else if(realName(R.name)){S.set.name=realName(R.name)}R.devices[DEV]=own;R.id=PROF.cur;
      const oth={total:0,games:0,days:{},sec:{},spent:0,upg:{}};let owned={...S.owned},got={...(S.got||{})},eq=S.equip,eqAt=S.eqAt||0,ch=S.char,chAt=S.chAt||0,stamps={...S.stamps},best=S.bestStage||0,items={...S.items},units={...UDONE};
      for(const [d,v] of Object.entries({...R.devices,...extra})){if(d===DEV)continue;oth.total+=v.total||0;oth.games+=v.games||0;oth.days=addMap(oth.days,v.days);oth.sec=addMap(oth.sec,v.sec);oth.spent+=v.spent||0;oth.upg=addMap(oth.upg,v.upg||{});Object.assign(owned,v.owned||{});Object.assign(got,v.got||{});if((v.eqAt||0)>eqAt){eqAt=v.eqAt;eq=v.equip||{}}if(v.char&&(v.chAt||0)>chAt){chAt=v.chAt;ch=v.char}else if(!chAt&&v.char&&v.char!=="toki"&&ch==="toki"){ch=v.char}
        Object.assign(stamps,v.stamps||{});best=Math.max(best,v.bestStage||0);items=mergeItems(items,v.items);Object.assign(units,v.units||{})}
      if(!await ghRepoPut(path,R,f&&f.sha,"progress "+PROF.cur))continue;
      S.total=own.total+oth.total;S.games=own.games+oth.games;S.days=addMap(own.days,oth.days);S.sec=addMap(own.sec,oth.sec);S.spent=own.spent+oth.spent;S.upg=addMap(own.upg,oth.upg);S.owned=owned;S.got=got;S.equip={...eq};S.eqAt=eqAt;const chOld=S.char;if(CHARS.some(c=>c.id===ch))S.char=ch;S.chAt=chAt;if(S.char!==chOld)try{mountRobots()}catch(e){}
      S.stamps=stamps;S.bestStage=best;S.items=items;while(S.stickers.length<level(S.total)-1)S.stickers.push(STICKERS[S.stickers.length%STICKERS.length]);
      Object.assign(UDONE,units);ls.set(UKEY,JSON.stringify(UDONE));
      try{localStorage.setItem(baseKey(),JSON.stringify(oth))}catch(e){}
      ls.set(SKEY,JSON.stringify(S));
      const n=Object.keys(R.devices).length;syncMsg="✅ 동기화 완료 "+new Date().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})+" · 폰 "+n+"대 기록을 합쳤어요";
      if(!$("#home").hidden)renderHome();break}
    // 지금 프로필이 같은 이름의 다른 프로필로 합쳐졌으면 그쪽으로 옮겨요 (이 폰 기록은 방금 올렸고, 합친 프로필에 더해져요)
    const c=canonOf(PROF.cur);if(c!==PROF.cur&&!G){log("프로필 합침",{note:PROF.cur+" -> "+c});syncBusy=false;profSwitch(c);return}
  }catch(e){const m=String(e.message||e);
    syncMsg=/repo 40[34]/.test(m)?"⚠️ 비공개 저장소 '"+syncRepo()+"'가 없거나 열쇠가 그 저장소에 권한이 없어요 (아래 설정 방법 참고)":/40[13]/.test(m)?"⚠️ 열쇠(토큰)가 맞지 않아요":"⚠️ 동기화 실패: "+m;
    if(!quiet)log("동기화 실패",{err:m})}
  finally{syncBusy=false;renderSyncMsg();renderAccounts()}}
function renderSyncMsg(){const e=$("#acSync");if(e)e.textContent=syncMsg}
let acDel=null;
function renderAccounts(){const el=$("#acList");if(!el)return;
  el.innerHTML=liveProfs().map(p=>{const cur=p.id===PROF.cur;return `<div class="acrow${cur?" cur":""}"><b>👤 ${esc(profName(p))}</b>${cur?'<span class="pill">지금</span>':`<button class="btn blue small" data-sw="${p.id}">바꾸기</button>`}
    <button class="btn ghost small" data-rn="${p.id}">이름</button>${cur?"":`<button class="btn ghost small" data-del="${p.id}">${acDel===p.id?"정말 삭제?":"삭제"}</button>`}</div>`}).join("");
  const r=$("#acRepo");if(r&&!r.value)r.value=localStorage.getItem(SYNC_RK)||"";const t=$("#acTok");if(t)t.value=localStorage.getItem(TKEY)?"●●●●●●●● (저장됨)":"";
  renderSyncMsg();renderProfBar()}
function renderProfBar(){const b=$("#profBar");if(!b)return;b.hidden=liveProfs().length<2;
  b.innerHTML=`<span>👤 <b>${esc(profName(curProf()))}</b></span>`+liveProfs().filter(p=>p.id!==PROF.cur).map(p=>`<button class="btn ghost small" data-sw="${p.id}">${esc(profName(p))}(으)로 바꾸기</button>`).join("")}
document.addEventListener("click",e=>{const b=e.target.closest("[data-sw],[data-rn],[data-del]");if(!b||!b.closest("#acList,#profBar"))return;
  if(b.dataset.sw)profSwitch(b.dataset.sw);
  else if(b.dataset.rn){const p=PROF.list.find(x=>x.id===b.dataset.rn);const row=b.closest(".acrow");
    row.innerHTML=`<input type="text" class="acin" value="${esc(p.name||"")}" placeholder="이름"><button class="btn blue small" data-ok="1">저장</button>`;
    row.querySelector("[data-ok]").onclick=()=>{p.name=row.querySelector(".acin").value.trim();p.at=Date.now();profSave();if(p.id===PROF.cur&&!realName(S.set.name)&&/^[A-Za-z][A-Za-z .'-]*$/.test(p.name)){S.set.name=p.name;save()}renderAccounts();renderHome();syncSoon(1000)}}
  else if(b.dataset.del){if(acDel!==b.dataset.del){acDel=b.dataset.del;renderAccounts();return}
    const id=acDel;acDel=null;PROF.list=PROF.list.filter(p=>p.id!==id);profSave();try{localStorage.removeItem("popo_v1@"+id);localStorage.removeItem("popo_units@"+id);localStorage.removeItem("popo_base@"+id);["voki_daily","voki_board","voki_ink","voki_inkday"].forEach(k=>localStorage.removeItem(k+"@"+id))}catch(e){}renderAccounts()}});
$("#acAdd").onclick=()=>{profAdd($("#acName").value);$("#acName").value=""};
$("#acSyncBtn").onclick=()=>{const r=$("#acRepo").value.trim();try{r?localStorage.setItem(SYNC_RK,r):localStorage.removeItem(SYNC_RK)}catch(e){}
  const t=$("#acTok").value.trim();if(t&&!t.startsWith("●"))try{localStorage.setItem(TKEY,t)}catch(e){}syncNow(false)};
// 처음 프로필 이름은 아이 영어 이름(설정)으로 채워요
if(!curProf().name&&S.set.name){curProf().name=S.set.name;profSave()}
renderAccounts();
if(localStorage.getItem(TKEY))setTimeout(()=>syncNow(true),3000);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&localStorage.getItem(TKEY))syncNow(true)});
window.__syncSoon=syncSoon;
