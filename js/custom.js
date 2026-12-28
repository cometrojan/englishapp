/* ================= 가족이 만든 콘텐츠 (custom.json, GitHub 저장소) ================= */
const REPO="cometrojan/voki",CFILE="custom.json",CKEY="popo_custom",TKEY="popo_ghtok";
let CUSTOM=[];try{CUSTOM=JSON.parse(ls.get(CKEY)||"[]")}catch(e){CUSTOM=[]}
const b64u=str=>btoa(unescape(encodeURIComponent(str))),u64=b=>decodeURIComponent(escape(atob(b.replace(/\s/g,""))));
function customItem(c){
  const also=(c.also||[]).filter(Boolean),base={id:c.id,exact:true,custom:true,topic:"⭐ 가족 문제",pic:c.pic||(c.type==="qa"?"⭐":"💬"),model:()=>c.a,mk:()=>c.ako||"",also};
  return c.type==="qa"?{...base,q:c.q,ko:c.qko||""}:{...base,mission:true,q:c.q,ko:"힌트: "+c.a.split(" ").slice(0,2).join(" ")+" ..."};
}
function applyCustom(){
  for(let i=ITEMS.length-1;i>=0;i--)if(ITEMS[i].custom)ITEMS.splice(i,1);
  Object.keys(BY).forEach(k=>{if(BY[k].custom)delete BY[k]});
  const its=CUSTOM.filter(c=>c&&c.q&&c.a).map(customItem);its.forEach(it=>{ITEMS.push(it);BY[it.id]=it});
  const k=SCENES.findIndex(sc=>sc.id==="family");if(k>=0)SCENES.splice(k,1);
  if(its.length)SCENES.unshift({id:"family",e:"⭐",title:"Family Questions",desc:"엄마·아빠가 만든 문제",turns:its});
  ALL=Object.values(BY);
}
async function ghGet(){ // 최신 custom.json (sha 포함). 열쇠가 있으면 써요
  const h={Accept:"application/vnd.github+json"};const t=ls.get(TKEY);if(t)h.Authorization="Bearer "+t;
  const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${CFILE}?t=${Date.now()}`,{headers:h,cache:"no-store"});
  if(r.status===404)return {list:[],sha:null};if(!r.ok)throw new Error("GitHub "+r.status);
  const j=await r.json();return {list:JSON.parse(u64(j.content)||"[]"),sha:j.sha};
}
async function loadCustom(){
  try{let list;try{list=(await ghGet()).list}catch(e){const r=await fetch(`https://raw.githubusercontent.com/${REPO}/main/${CFILE}?t=${Date.now()}`,{cache:"no-store"});if(r.status===404)list=[];else if(r.ok)list=await r.json();else throw e}
    if(Array.isArray(list)){CUSTOM=list;ls.set(CKEY,JSON.stringify(list));applyCustom();renderHome();renderMaker()}}catch(e){log("가족 문제 받기 실패",{err:String(e.message||e)})}
}
// 저장: 최신 파일을 받아 내 변경(추가·수정·삭제)을 합친 뒤 올려요. 두 폰이 동시에 바꿔도 안 덮어써요
async function ghSaveChange(change,msg){
  const t=ls.get(TKEY);if(!t)throw new Error("열쇠 없음");
  for(let k=0;k<2;k++){
    const {list,sha}=await ghGet();const next=change(list.slice());
    const body={message:msg,content:b64u(JSON.stringify(next,null,1)),branch:"main"};if(sha)body.sha=sha;
    const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${CFILE}`,{method:"PUT",headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+t,"Content-Type":"application/json"},body:JSON.stringify(body)});
    if(r.ok){CUSTOM=next;ls.set(CKEY,JSON.stringify(next));applyCustom();return}
    if(r.status===409||r.status===422)continue;
    if(r.status===401||r.status===403)throw new Error("열쇠가 맞지 않거나 쓰기 권한이 없어요");
    throw new Error("GitHub "+r.status);
  }
  throw new Error("다른 폰과 동시에 저장됐어요. 다시 눌러 주세요");
}
let mkEdit=null;
function renderMaker(){
  $("#mkList").innerHTML=CUSTOM.length?CUSTOM.map(c=>`<div class="mkrow" style="display:flex;gap:6px;align-items:center;border-bottom:1px solid var(--line);padding:6px 0">
    <span style="font-size:24px">${esc(c.pic||(c.type==="qa"?"⭐":"💬"))}</span><span style="flex:1;min-width:0"><b>${esc(c.a)}</b><div class="mute" style="font-size:14px">${esc(c.type==="qa"?"질문: "+c.q:"상황: "+c.q)}</div></span>
    <button class="btn ghost small" data-mh="${esc(c.id)}">🔊</button><button class="btn ghost small" data-me="${esc(c.id)}">✏️</button><button class="btn ghost small" data-md="${esc(c.id)}">🗑️</button></div>`).join(""):'<p class="mute">아직 만든 문제가 없어요.</p>';
  $("#ghState").textContent=ls.get(TKEY)?"🔑 열쇠가 이 기기에 저장돼 있어요":"아직 연결 안 됨";
  mkType();
}
function mkType(){const qa=$("#mkType").value==="qa";$("#mkQL").textContent=qa?"로봇의 질문 (영어)":"상황 설명 (한국어, 아이에게 읽어 줘요)";$("#mkQ").placeholder=qa?"What color do you like?":"친구에게 같이 놀자고 해요!";
  $("#mkA").placeholder=qa?"I like blue.":"Let's play together!";$("#mkAko").placeholder=qa?"저는 파란색을 좋아해요.":"같이 놀자!";$("#mkAlso").placeholder=qa?"Blue. / My favorite color is blue.":"Let's play!";$("#mkPic").placeholder=qa?"🎨":"🤝";
  $("#mkQko").hidden=$("#mkQkoL").hidden=!qa}
$("#mkType").onchange=mkType;
function mkClear(){mkEdit=null;["mkQ","mkQko","mkA","mkAko","mkAlso","mkPic"].forEach(i=>$("#"+i).value="");$("#mkFormT").textContent="새 문제 만들기";$("#mkCancel").hidden=true}
$("#mkCancel").onclick=mkClear;
$("#mkHear").onclick=async()=>{const qa=$("#mkType").value==="qa";const q=$("#mkQ").value.trim(),a=$("#mkA").value.trim();
  if(q)await say(q,qa?0.85:1,qa?"en-US":"ko-KR");if(a){await sleep(300);await say(a,0.8)}};
$("#mkSave").onclick=async()=>{
  const c={id:mkEdit||"c"+Date.now().toString(36),type:$("#mkType").value,q:$("#mkQ").value.trim(),qko:$("#mkQko").value.trim(),a:$("#mkA").value.trim(),ako:$("#mkAko").value.trim(),
    also:$("#mkAlso").value.split("/").map(x=>x.trim()).filter(Boolean),pic:$("#mkPic").value.trim().slice(0,8)};
  if(c.type!=="qa")c.qko="";
  if(!c.q||!c.a){$("#mkState").textContent="⚠️ 질문(상황)과 정답은 꼭 적어 주세요";return}
  if(!/[a-z]/i.test(c.a)){$("#mkState").textContent="⚠️ 정답은 영어로 적어 주세요";return}
  if(!ls.get(TKEY)){$("#mkState").textContent="⚠️ 아래 '🔑 GitHub 연결'에서 열쇠를 먼저 넣어 주세요";$("#maker details").open=true;return}
  $("#mkState").textContent="올리는 중…";
  try{await ghSaveChange(list=>{const i=list.findIndex(x=>x.id===c.id);if(i>=0)list[i]=c;else list.push(c);return list},(mkEdit?"Edit":"Add")+" family question: "+c.a);
    $("#mkState").textContent="✅ 저장했어요! 다른 폰은 앱을 다시 켜면 보여요.";mkClear();renderMaker();renderHome()}
  catch(e){$("#mkState").textContent="❌ "+e.message}
};
$("#mkList").addEventListener("click",async e=>{
  const h=e.target.closest("[data-mh]"),ed=e.target.closest("[data-me]"),d=e.target.closest("[data-md]");
  if(h){const c=CUSTOM.find(x=>x.id===h.dataset.mh);if(c){await say(c.q,c.type==="qa"?0.85:1,c.type==="qa"?"en-US":"ko-KR");await sleep(300);await say(c.a,0.8)}}
  if(ed){const c=CUSTOM.find(x=>x.id===ed.dataset.me);if(!c)return;mkEdit=c.id;$("#mkType").value=c.type;mkType();
    $("#mkQ").value=c.q;$("#mkQko").value=c.qko||"";$("#mkA").value=c.a;$("#mkAko").value=c.ako||"";$("#mkAlso").value=(c.also||[]).join(" / ");$("#mkPic").value=c.pic||"";
    $("#mkFormT").textContent="문제 고치기";$("#mkCancel").hidden=false;$("#mkFormT").scrollIntoView({behavior:"smooth"})}
  if(d){const c=CUSTOM.find(x=>x.id===d.dataset.md);if(!c)return;
    if(d.dataset.arm!=="1"){d.dataset.arm="1";d.textContent="정말?";setTimeout(()=>{d.dataset.arm="";d.textContent="🗑️"},4000);return}
    $("#mkState").textContent="지우는 중…";
    try{await ghSaveChange(list=>list.filter(x=>x.id!==c.id),"Delete family question: "+c.a);$("#mkState").textContent="🗑️ 지웠어요";renderMaker();renderHome()}catch(err){$("#mkState").textContent="❌ "+err.message}}
});
$("#ghSave").onclick=async()=>{const t=$("#ghTok").value.trim();if(!t){$("#ghState").textContent="열쇠를 붙여 넣어 주세요";return}
  $("#ghState").textContent="확인 중…";
  try{const r=await fetch(`https://api.github.com/repos/${REPO}`,{headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+t}});
    if(!r.ok)throw new Error(r.status===401?"열쇠가 맞지 않아요":"GitHub "+r.status);const j=await r.json();
    if(!(j.permissions&&j.permissions.push))throw new Error("이 열쇠는 voki 저장소에 쓰기 권한이 없어요 (Contents: Read and write 필요)");
    ls.set(TKEY,t);$("#ghTok").value="";$("#ghState").textContent="✅ 연결됐어요! 이제 문제를 저장할 수 있어요."}
  catch(e){$("#ghState").textContent="❌ "+e.message}};
$("#ghDel").onclick=()=>{try{localStorage.removeItem(TKEY)}catch(e){}renderMaker()};

