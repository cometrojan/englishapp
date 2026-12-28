/* ===== 보완 v3: 친구 진도 · 코인 상점 · 부모 목표 선물 · 운동 가족 도전 ===== */
try{
const v3st=document.createElement("style");v3st.textContent=`
.v3row{display:flex;gap:8px;align-items:center;justify-content:space-between;border-top:1px solid #e5edf7;padding:9px 0;flex-wrap:wrap}
.v3row.me{background:#fff7dd;border-radius:14px;padding:9px;border-top:0}
.v3grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.v3item{background:#f7faff;border:2px solid var(--line);border-radius:18px;padding:12px;text-align:center}
.v3item .emo{font-size:40px}
.v3bar{height:14px;background:#e5edf7;border-radius:99px;overflow:hidden;margin:6px 0}
.v3bar i{display:block;height:100%;background:linear-gradient(90deg,#12b76a,#3a86ff);border-radius:99px;transition:width .5s}
.v3form label{display:block;margin:10px 0 3px;font-size:15px}
.v3form input,.v3form select,.v3form textarea{width:100%;font-size:16px;padding:9px;border-radius:12px;border:2px solid var(--line);font-family:inherit}
.v3form .cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.v3cele{background:linear-gradient(90deg,#fff3bf,#ffe3ec);border:2px solid #ffbe0b;border-radius:16px;padding:12px;text-align:center;font-size:18px;margin:8px 0}
.pill2{background:#eef4ff;border-radius:99px;padding:2px 10px;font-size:13px}
`;document.head.appendChild(v3st);
const v3get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
const v3set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const v3id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const v3wallet=()=>{try{return wallet()}catch(e){return Math.max(0,(S.total||0)-(S.spent||0))}};
const spokenTotal=saidAll;
const lessonsDone=()=>{try{return (v3get("voki_lesson",{count:0}).count)||0}catch(e){return 0}};
const unitEst=(total,lessons)=>Math.max(0,Math.min(5,Math.floor((lessons||0)/5)+Math.floor((total||0)/1500)))+1;
function streakOf(stamps){try{let d=new Date();if(!stamps[dayStr(d)])d.setDate(d.getDate()-1);let n=0;while(stamps[dayStr(d)]){n++;d.setDate(d.getDate()-1)}return n}catch(e){return 0}}
function celebrate(el,msg){try{ding(5)}catch(e){}if(el){el.innerHTML=`<div class="v3cele">🎉 ${esc(msg)}</div>`+el.innerHTML}}

/* ---------- 1. 친구들 진도 (부모 영역) ---------- */
let friends=v3get("voki_friends",[]);
function myStats(nick){
  return {n:nick||"우리 아이",l:level(S.total||0),c:S.total||0,s:stampStreak(),ls:lessonsDone(),u:unitEst(S.total,lessonsDone()),at:Date.now()};
}
function profileStats(){
  const out=[];
  try{
    (typeof liveProfs==="function"?liveProfs():PROF.list).forEach(p=>{
      if(p.id===PROF.cur){out.push({...myStats(profName(p)),me:true,local:true});return}
      let o={};try{o=JSON.parse(localStorage.getItem(p.id==="p1"?"popo_v1":"popo_v1@"+p.id)||"{}")}catch(e){}
      const total=o.total||0;
      out.push({n:profName(p),l:level(total),c:total,s:streakOf(o.stamps||{}),ls:null,u:unitEst(total,0),local:true});
    });
  }catch(e){out.push({...myStats("우리 아이"),me:true,local:true})}
  return out;
}
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))));
const friendsCard=document.createElement("details");friendsCard.className="card";friendsCard.id="friendsCard";friendsCard.open=true;
friendsCard.innerHTML=`<summary>👥 친구들 진도 · 레벨</summary>
<p class="mute" style="margin:4px 0">이 기기의 아이 계정끼리 비교하고, 다른 집 아이는 <b>공유 코드</b>를 주고받아 추가해요. 코드에는 <b>닉네임만</b> 들어가고 실명은 필요 없어요.</p>
<div id="friendsList"></div>
<h3 style="margin:14px 0 4px">📤 우리 아이 코드 만들기</h3>
<div class="v3form"><label>닉네임 (실명 말고 별명을 추천해요)</label><input id="frNick" placeholder="예: 로봇대장">
<label>공유 코드</label><textarea id="frCode" rows="3" readonly placeholder="아래 버튼을 누르면 코드가 만들어져요"></textarea></div>
<div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn blue small" id="frMake">코드 만들기</button><button class="btn ghost small" id="frCopy">📋 복사</button><button class="btn ghost small" id="frShare">📤 공유하기</button></div>
<h3 style="margin:14px 0 4px">📥 친구 코드 넣기</h3>
<div class="v3form"><textarea id="frIn" rows="3" placeholder="받은 코드를 붙여 넣어 주세요"></textarea></div>
<div class="row" style="margin-top:8px"><button class="btn blue small" id="frAdd">친구 추가</button><span class="mute" id="frMsg"></span></div>`;
function renderFriends(){
  const el=$("#friendsList");if(!el)return;
  const rows=[...profileStats(),...friends.map((f,i)=>({...f,fi:i}))].sort((a,b)=>(b.l-a.l)||(b.c-a.c));
  const medal=["🥇","🥈","🥉"];
  el.innerHTML=rows.map((r,i)=>`<div class="v3row ${r.me?"me":""}"><div>${medal[i]||"⭐"} <b>${esc(r.n)}</b> ${r.me?'<span class="pill2">우리 아이</span>':r.local?'<span class="pill2">이 기기 계정</span>':'<span class="pill2">친구</span>'}
  <div class="mute" style="font-size:14px">레벨 ${r.l} · Unit ${r.u} · 🪙 ${r.c} · 🔥 ${r.s}일${r.ls==null?"":" · 🎯 수업 "+r.ls+"회"}</div></div>
  ${r.fi!=null?`<button class="btn ghost small" data-frdel="${r.fi}">삭제</button>`:""}</div>`).join("");
  el.querySelectorAll("[data-frdel]").forEach(b=>b.onclick=()=>{friends.splice(+b.dataset.frdel,1);v3set("voki_friends",friends);renderFriends()});
}
friendsCard.querySelector("#frMake").onclick=()=>{
  const nick=friendsCard.querySelector("#frNick").value.trim()||"우리 아이";
  friendsCard.querySelector("#frCode").value="VOKI1."+b64e(JSON.stringify(myStats(nick)));
};
friendsCard.querySelector("#frCopy").onclick=async()=>{
  const t=friendsCard.querySelector("#frCode");if(!t.value)friendsCard.querySelector("#frMake").click();
  try{await navigator.clipboard.writeText(t.value);friendsCard.querySelector("#frMsg").textContent="복사했어요 ✓"}catch(e){t.select();friendsCard.querySelector("#frMsg").textContent="길게 눌러 복사해 주세요"}
};
friendsCard.querySelector("#frShare").onclick=async()=>{
  const t=friendsCard.querySelector("#frCode");if(!t.value)friendsCard.querySelector("#frMake").click();
  try{if(navigator.share)await navigator.share({title:"Voki 친구 코드",text:t.value});else friendsCard.querySelector("#frCopy").click()}catch(e){}
};
friendsCard.querySelector("#frAdd").onclick=()=>{
  const msg=friendsCard.querySelector("#frMsg");
  try{
    const raw=friendsCard.querySelector("#frIn").value.trim().replace(/^VOKI1\./,"");
    const o=JSON.parse(b64d(raw));
    if(!o||typeof o.n!=="string")throw 0;
    const f={n:o.n.slice(0,20),l:Math.max(1,+o.l||1),c:Math.max(0,+o.c||0),s:Math.max(0,+o.s||0),ls:o.ls==null?null:Math.max(0,+o.ls||0),u:Math.max(1,Math.min(6,+o.u||1)),at:+o.at||Date.now()};
    const i=friends.findIndex(x=>x.n===f.n);
    if(i>=0)friends[i]=f;else friends.push(f);
    v3set("voki_friends",friends);renderFriends();msg.textContent="추가했어요 ✓";
  }catch(e){msg.textContent="코드를 확인해 주세요"}
};

/* ---------- 2. 코인 상점 (부모 관리 + 아이 신청) ---------- */
let shopItems=v3get("voki_shop_items",null);
if(!Array.isArray(shopItems)){
  shopItems=[
    {id:v3id(),name:"과자 하나",emoji:"🍪",price:100,cat:"과자",on:true},
    {id:v3id(),name:"작은 장난감",emoji:"🧸",price:300,cat:"장난감",on:true},
    {id:v3id(),name:"공원 소풍",emoji:"🌳",price:500,cat:"체험",on:true}];
  v3set("voki_shop_items",shopItems);
}
let shopReqs=v3get("voki_shop_requests",[]);
const pendingSum=()=>shopReqs.filter(r=>r.status==="pending").reduce((a,r)=>a+(+r.price||0),0);
const availCoins=()=>Math.max(0,v3wallet()-pendingSum());
const shopChild=document.createElement("div");shopChild.className="card";shopChild.id="coinShopCard";
shopChild.innerHTML=`<h3 style="margin:0">🛒 코인 상점</h3><div id="shopChildBody"></div>`;
const shopParent=document.createElement("details");shopParent.className="card";shopParent.id="coinShopParent";shopParent.open=true;
shopParent.innerHTML=`<summary>🎁 코인 상점 관리 (부모님)</summary>
<p class="mute" style="margin:4px 0">장난감·과자·체험을 코인 가격으로 올려 두면, 아이가 신청하고 부모님이 승인할 때 코인이 빠져요. 신청 중인 코인은 미리 묶어 둬서 두 번 쓰이지 않아요.</p>
<div id="shopParentInfo"></div><div id="shopReqList"></div><div id="shopItemList"></div>
<h3 style="margin:14px 0 4px" id="shopFormT">새 상품 올리기</h3>
<div class="v3form">
<div class="cols"><div><label>이름</label><input id="shName" placeholder="예: 로봇 장난감"></div>
<div><label>그림 (이모지)</label><input id="shEmoji" placeholder="🤖"></div></div>
<div class="cols"><div><label>코인 가격</label><input id="shPrice" type="number" min="1" placeholder="300"></div>
<div><label>종류</label><select id="shCat"><option>장난감</option><option>과자</option><option>체험</option><option>기타</option></select></div></div>
</div>
<div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn blue small" id="shSave">💾 저장</button><button class="btn ghost small" id="shCancel" hidden>새로 쓰기</button><span class="mute" id="shMsg"></span></div>`;
let shopEditId=null;
function renderShop(){
  const avail=availCoins(),pend=pendingSum(),wal=v3wallet();
  const info=`<p class="mute" style="margin:4px 0">🪙 쓸 수 있는 코인 <b>${avail}</b> · 신청 중이라 묶인 코인 ${pend} · 지갑 전체 ${wal}</p>`;
  const cb=$("#shopChildBody");
  if(cb){
    const recentDone=shopReqs.filter(r=>r.status==="done").slice(-1)[0];
    const myPend=shopReqs.filter(r=>r.status==="pending");
    cb.innerHTML=info
      +(recentDone?`<div class="v3cele">🎉 ${esc(recentDone.emoji||"🎁")} ${esc(recentDone.name)} 받았어요!</div>`:"")
      +(myPend.length?`<p class="mute">⏳ 부모님께 신청했어요: ${myPend.map(r=>esc(r.emoji||"")+" "+esc(r.name)).join(", ")}</p>`:"")
      +`<div class="v3grid">${shopItems.filter(i=>i.on).map(i=>{
          const pendThis=myPend.some(r=>r.itemId===i.id);
          const ok=avail>=i.price&&!pendThis;
          return `<div class="v3item"><div class="emo">${esc(i.emoji||"🎁")}</div><b>${esc(i.name)}</b>
          <div class="mute" style="font-size:14px">${esc(i.cat||"기타")} · 🪙 ${i.price}</div>
          <button class="btn small ${ok?"buy":"ghost"}" data-shopreq="${i.id}" ${ok?"":"disabled"} style="margin-top:6px;width:100%">${pendThis?"신청했어요 ⏳":avail>=i.price?"구매 신청":"코인 부족"}</button></div>`;
        }).join("")||'<p class="mute">아직 상품이 없어요. 부모님께 올려 달라고 해 봐요!</p>'}</div>`;
    cb.querySelectorAll("[data-shopreq]").forEach(b=>b.onclick=()=>{
      const it=shopItems.find(x=>x.id===b.dataset.shopreq);if(!it)return;
      if(availCoins()<it.price)return;
      if(shopReqs.some(r=>r.status==="pending"&&r.itemId===it.id))return;
      shopReqs.push({id:v3id(),itemId:it.id,name:it.name,emoji:it.emoji,price:+it.price,cat:it.cat,status:"pending",at:Date.now()});
      v3set("voki_shop_requests",shopReqs);
      try{log("코인 상점 신청",{note:it.name+" "+it.price+"코인"})}catch(e){}
      renderShop();
    });
  }
  const pi=$("#shopParentInfo");if(pi)pi.innerHTML=info;
  const rl=$("#shopReqList");
  if(rl){
    const pend=shopReqs.filter(r=>r.status==="pending");
    const hist=shopReqs.filter(r=>r.status!=="pending").slice(-5).reverse();
    rl.innerHTML=(pend.length?`<h3 style="margin:10px 0 4px">⏳ 승인 기다리는 신청</h3>`+pend.map(r=>`<div class="v3row"><div>${esc(r.emoji||"🎁")} <b>${esc(r.name)}</b> <span class="mute">🪙 ${r.price}</span></div>
      <div style="display:flex;gap:6px"><button class="btn small" data-approve="${r.id}" style="background:#12b76a;color:#fff">승인 · 코인 빼기</button><button class="btn ghost small" data-reject="${r.id}">거절</button></div></div>`).join("")
      :`<p class="mute">승인 기다리는 신청이 없어요.</p>`)
      +(hist.length?`<p class="mute" style="font-size:14px">지난 신청: ${hist.map(r=>esc(r.name)+(r.status==="done"?" ✅":" ❌")).join(" · ")}</p>`:"");
    rl.querySelectorAll("[data-approve]").forEach(b=>b.onclick=()=>{
      const r=shopReqs.find(x=>x.id===b.dataset.approve);if(!r||r.status!=="pending")return;
      if(v3wallet()<r.price){shopParent.querySelector("#shMsg").textContent="지갑 코인이 부족해요";return}
      S.spent=(S.spent||0)+(+r.price);save();
      r.status="done";r.decidedAt=Date.now();v3set("voki_shop_requests",shopReqs);
      try{log("코인 상점 승인",{note:r.name+" -"+r.price+"코인"})}catch(e){}
      try{renderHome()}catch(e){}
      renderShop();celebrate($("#shopChildBody"),`${r.name} 구매 완료! 부모님께 받아요`);
    });
    rl.querySelectorAll("[data-reject]").forEach(b=>b.onclick=()=>{
      const r=shopReqs.find(x=>x.id===b.dataset.reject);if(!r)return;
      r.status="rejected";r.decidedAt=Date.now();v3set("voki_shop_requests",shopReqs);renderShop();
    });
  }
  const il=$("#shopItemList");
  if(il){
    il.innerHTML=shopItems.map(i=>`<div class="v3row"><div>${esc(i.emoji||"🎁")} <b>${esc(i.name)}</b> <span class="mute">${esc(i.cat||"")} · 🪙 ${i.price} · ${i.on?"판매 중":"숨김"}</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn ghost small" data-shedit="${i.id}">수정</button><button class="btn ghost small" data-shtoggle="${i.id}">${i.on?"숨기기":"보이기"}</button><button class="btn ghost small" data-shdel="${i.id}">삭제</button></div></div>`).join("");
    il.querySelectorAll("[data-shedit]").forEach(b=>b.onclick=()=>{
      const i=shopItems.find(x=>x.id===b.dataset.shedit);if(!i)return;shopEditId=i.id;
      shopParent.querySelector("#shName").value=i.name;shopParent.querySelector("#shEmoji").value=i.emoji||"";
      shopParent.querySelector("#shPrice").value=i.price;shopParent.querySelector("#shCat").value=i.cat||"기타";
      shopParent.querySelector("#shopFormT").textContent="상품 수정하기";shopParent.querySelector("#shCancel").hidden=false;
    });
    il.querySelectorAll("[data-shtoggle]").forEach(b=>b.onclick=()=>{const i=shopItems.find(x=>x.id===b.dataset.shtoggle);if(i){i.on=!i.on;v3set("voki_shop_items",shopItems);renderShop()}});
    il.querySelectorAll("[data-shdel]").forEach(b=>b.onclick=()=>{shopItems=shopItems.filter(x=>x.id!==b.dataset.shdel);v3set("voki_shop_items",shopItems);renderShop()});
  }
}
shopParent.querySelector("#shSave").onclick=()=>{
  const name=shopParent.querySelector("#shName").value.trim();
  const price=Math.max(1,parseInt(shopParent.querySelector("#shPrice").value,10)||0);
  if(!name||!price){shopParent.querySelector("#shMsg").textContent="이름과 가격을 넣어 주세요";return}
  const data={name,emoji:shopParent.querySelector("#shEmoji").value.trim()||"🎁",price,cat:shopParent.querySelector("#shCat").value};
  if(shopEditId){const i=shopItems.find(x=>x.id===shopEditId);if(i)Object.assign(i,data)}
  else shopItems.push({id:v3id(),on:true,...data});
  shopEditId=null;v3set("voki_shop_items",shopItems);
  shopParent.querySelector("#shName").value="";shopParent.querySelector("#shEmoji").value="";shopParent.querySelector("#shPrice").value="";
  shopParent.querySelector("#shopFormT").textContent="새 상품 올리기";shopParent.querySelector("#shCancel").hidden=true;
  shopParent.querySelector("#shMsg").textContent="저장했어요 ✓";renderShop();
};
shopParent.querySelector("#shCancel").onclick=()=>{shopEditId=null;shopParent.querySelector("#shName").value="";shopParent.querySelector("#shEmoji").value="";shopParent.querySelector("#shPrice").value="";shopParent.querySelector("#shopFormT").textContent="새 상품 올리기";shopParent.querySelector("#shCancel").hidden=true};

/* ---------- 3. 부모 목표 → 선물 ---------- */
let goals=v3get("voki_goals",[]);
const GOAL_TYPES={streak:"연속 학습(일)",lessons:"오늘의 수업 완료(회)",coins:"코인 모으기(개)",spoken:"말한 문장(개)"};
function goalProgress(g){
  if(g.type==="streak")return stampStreak();
  if(g.type==="lessons")return lessonsDone();
  if(g.type==="coins")return S.total||0;
  if(g.type==="spoken")return spokenTotal();
  return 0;
}
const goalChild=document.createElement("div");goalChild.className="card";goalChild.id="goalCard";
goalChild.innerHTML=`<h3 style="margin:0">🎯 나의 목표</h3><div id="goalChildBody"></div>`;
const goalParent=document.createElement("details");goalParent.className="card";goalParent.id="goalParent";goalParent.open=true;
goalParent.innerHTML=`<summary>🎯 목표와 선물 설정 (부모님)</summary>
<p class="mute" style="margin:4px 0">목표를 달성하면 아이 화면에 축하가 뜨고, 선물은 부모님이 직접 사 주시면 돼요.</p>
<div id="goalParentList"></div>
<h3 style="margin:14px 0 4px">새 목표 만들기</h3>
<div class="v3form">
<div class="cols"><div><label>목표 종류</label><select id="glType">
<option value="streak">연속 학습 N일</option><option value="lessons">오늘의 수업 N회 완료</option>
<option value="coins">코인 N개 모으기</option><option value="spoken">문장 N개 말하기</option></select></div>
<div><label>목표 숫자</label><input id="glTarget" type="number" min="1" placeholder="7"></div></div>
<div class="cols"><div><label>선물 이름</label><input id="glGift" placeholder="예: 로봇 장난감"></div>
<div><label>선물 그림 (이모지)</label><input id="glEmoji" placeholder="🎁"></div></div>
</div>
<div class="row" style="margin-top:8px"><button class="btn blue small" id="glAdd">목표 추가</button><span class="mute" id="glMsg"></span></div>`;
function checkGoals(){
  let changed=false;
  goals.forEach(g=>{
    if(g.status==="active"&&goalProgress(g)>=(+g.target||1)){g.status="achieved";g.achievedAt=Date.now();changed=true;
      try{log("목표 달성",{note:GOAL_TYPES[g.type]+" "+g.target+" → "+g.gift})}catch(e){}}
  });
  if(changed)v3set("voki_goals",goals);
  return changed;
}
function renderGoals(){
  checkGoals();
  const cb=$("#goalChildBody");
  if(cb){
    const act=goals.filter(g=>g.status!=="given");
    if(!act.length)cb.innerHTML=`<p class="mute">아직 목표가 없어요. 부모님과 목표를 정해 봐요!</p>`;
    else{
      const main=act.find(g=>g.main&&g.status==="active")||act.find(g=>g.status==="active")||act[0];
      const others=act.filter(g=>g!==main);
      const line=g=>{
        const cur=Math.min(goalProgress(g),+g.target||1),pct=Math.min(100,Math.round(cur/(+g.target||1)*100));
        return `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;flex-wrap:wrap"><b>🎯 목표: ${esc(GOAL_TYPES[g.type]||g.type)} ${g.target}</b><span>선물 ${esc(g.emoji||"🎁")} ${esc(g.gift)}</span></div>
        <div class="v3bar"><i style="width:${pct}%"></i></div><div class="mute" style="font-size:14px">${cur} / ${g.target} ${g.status==="achieved"?"· 달성! 부모님께 선물을 받아요 🎉":""}</div></div>`;
      };
      cb.innerHTML=(main.status==="achieved"?`<div class="v3cele">🎉 목표 달성! 선물 ${esc(main.emoji||"🎁")} ${esc(main.gift)}을(를) 받아요!</div>`:"")+line(main)+others.map(line).join("");
    }
  }
  const pl=$("#goalParentList");
  if(pl){
    pl.innerHTML=goals.length?goals.map(g=>`<div class="v3row"><div><b>${esc(GOAL_TYPES[g.type]||g.type)} ${g.target}</b> → ${esc(g.emoji||"🎁")} ${esc(g.gift)}
      <div class="mute" style="font-size:14px">지금 ${goalProgress(g)} / ${g.target} · ${g.status==="given"?"선물 지급 완료 ✅":g.status==="achieved"?"달성! 선물 주세요 🎉":"진행 중"}${g.main?" · 대표 목표":""}</div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
      ${g.status==="achieved"?`<button class="btn small" data-glgive="${g.id}" style="background:#12b76a;color:#fff">선물 지급 완료</button>`:""}
      ${g.status==="active"&&!g.main?`<button class="btn ghost small" data-glmain="${g.id}">대표로</button>`:""}
      <button class="btn ghost small" data-gldel="${g.id}">삭제</button></div></div>`).join("")
      :`<p class="mute">아직 목표가 없어요.</p>`;
    pl.querySelectorAll("[data-glgive]").forEach(b=>b.onclick=()=>{const g=goals.find(x=>x.id===b.dataset.glgive);if(g){g.status="given";g.givenAt=Date.now();v3set("voki_goals",goals);renderGoals()}});
    pl.querySelectorAll("[data-glmain]").forEach(b=>b.onclick=()=>{goals.forEach(g=>g.main=g.id===b.dataset.glmain);v3set("voki_goals",goals);renderGoals()});
    pl.querySelectorAll("[data-gldel]").forEach(b=>b.onclick=()=>{goals=goals.filter(g=>g.id!==b.dataset.gldel);v3set("voki_goals",goals);renderGoals()});
  }
}
goalParent.querySelector("#glAdd").onclick=()=>{
  const target=Math.max(1,parseInt(goalParent.querySelector("#glTarget").value,10)||0);
  const gift=goalParent.querySelector("#glGift").value.trim();
  if(!target||!gift){goalParent.querySelector("#glMsg").textContent="목표 숫자와 선물을 넣어 주세요";return}
  goals.push({id:v3id(),type:goalParent.querySelector("#glType").value,target,gift,
    emoji:goalParent.querySelector("#glEmoji").value.trim()||"🎁",
    main:!goals.some(g=>g.main&&g.status==="active"),status:"active",createdAt:Date.now()});
  v3set("voki_goals",goals);
  goalParent.querySelector("#glTarget").value="";goalParent.querySelector("#glGift").value="";goalParent.querySelector("#glEmoji").value="";
  goalParent.querySelector("#glMsg").textContent="추가했어요 ✓";renderGoals();
};

/* ---------- 4. 운동 마일스톤 가족 도전 ---------- */
let f45=v3get("voki_f45",null);try{if(f45&&Array.isArray(f45.milestones))f45.milestones.forEach(m=>{if(m&&typeof m.text==="string")m.text=m.text.replace(/F45|프사오/gi,"운동")})}catch(e){}
if(!f45||!Array.isArray(f45.milestones)){
  f45={milestones:[{id:v3id(),text:"(예시) 아빠 운동 출석 100회 달성",date:"",emoji:"💪",example:true,
    missionText:"오늘의 수업 5회 완료하기",missionType:"lessons",missionTarget:5,bonus:50,
    baseLessons:lessonsDone(),baseSpoken:spokenTotal(),done:false}],medals:[]};
  v3set("voki_f45",f45);
}
function missionProgress(m){
  if(m.missionType==="lessons")return Math.max(0,lessonsDone()-(m.baseLessons||0));
  if(m.missionType==="spoken")return Math.max(0,spokenTotal()-(m.baseSpoken||0));
  if(m.missionType==="streak")return stampStreak();
  return 0;
}
const MISSION_LABEL={lessons:"오늘의 수업(회)",spoken:"말한 문장(개)",streak:"연속 학습(일)"};
const f45Child=document.createElement("div");f45Child.className="card";f45Child.id="f45Card";
f45Child.innerHTML=`<h3 style="margin:0">💪 아빠와 함께 도전</h3><div id="f45ChildBody"></div>`;
const f45Parent=document.createElement("details");f45Parent.className="card";f45Parent.id="f45Parent";f45Parent.open=true;
f45Parent.innerHTML=`<summary>💪 운동 마일스톤 · 가족 도전 (부모님)</summary>
<p class="mute" style="margin:4px 0">아빠의 운동 기록(출석·챌린지·대회 등)을 적고 아이 미션과 짝지어 주세요. 아이가 미션을 끝내면 보너스 코인과 가족 메달을 받아요.</p>
<div id="f45ParentList"></div>
<h3 style="margin:14px 0 4px" id="f45FormT">마일스톤 추가</h3>
<div class="v3form">
<label>운동 마일스톤</label><input id="f45Text" placeholder="예: 운동 출석 500회 달성">
<div class="cols"><div><label>날짜 (선택)</label><input id="f45Date" type="date"></div>
<div><label>그림 (이모지)</label><input id="f45Emoji" placeholder="🏆"></div></div>
<label>아이 미션 설명</label><input id="f45Mission" placeholder="예: 오늘의 수업 10회 완료하기">
<div class="cols"><div><label>미션 종류</label><select id="f45MType">
<option value="lessons">오늘의 수업 N회</option><option value="spoken">문장 N개 말하기</option><option value="streak">연속 학습 N일</option></select></div>
<div><label>미션 목표 숫자</label><input id="f45MTarget" type="number" min="1" placeholder="10"></div></div>
<label>완료 보너스 코인</label><input id="f45Bonus" type="number" min="0" placeholder="50">
</div>
<div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn blue small" id="f45Save">💾 저장</button><button class="btn ghost small" id="f45Cancel" hidden>새로 쓰기</button><span class="mute" id="f45Msg"></span></div>`;
let f45EditId=null;
function checkF45(){
  let changed=false,celeMsg="";
  f45.milestones.forEach(m=>{
    if(!m.done&&missionProgress(m)>=(+m.missionTarget||1)){
      m.done=true;m.doneAt=Date.now();changed=true;
      const bonus=Math.max(0,+m.bonus||0);
      if(bonus>0){try{const td=today();S.total+=bonus;S.days[td]=(S.days[td]||0)+bonus;save()}catch(e){}}
      f45.medals.push({id:v3id(),text:m.text,emoji:m.emoji||"🏅",at:Date.now(),bonus});
      try{log("가족 도전 완료",{note:m.text+" / "+m.missionText+" +"+bonus+"코인"})}catch(e){}
      try{renderHome()}catch(e){}
      celeMsg=`가족 도전 완료! 보너스 ${bonus}코인 + 가족 메달 🏅`;try{ding(5)}catch(e){}
    }
  });
  if(changed)v3set("voki_f45",f45);
  return celeMsg;
}
function renderF45(){
  const celeMsg=checkF45();
  const cb=$("#f45ChildBody");
  if(cb){
    const latest=[...f45.milestones].reverse()[0];
    const active=f45.milestones.filter(m=>!m.done);
    cb.innerHTML=(celeMsg?`<div class="v3cele">🎉 ${esc(celeMsg)}</div>`:"")+(latest?`<div class="v3cele">${esc(latest.emoji||"💪")} ${esc(latest.text)}${latest.date?` <span class="mute" style="font-size:14px">${esc(latest.date)}</span>`:""}${latest.example?' <span class="pill2">예시 · 부모님이 바꿀 수 있어요</span>':""}</div>`:"")
      +(active.length?active.map(m=>{
          const cur=Math.min(missionProgress(m),+m.missionTarget||1),pct=Math.min(100,Math.round(cur/(+m.missionTarget||1)*100));
          return `<div style="margin:8px 0"><b>🎯 내 미션: ${esc(m.missionText)}</b>
          <div class="v3bar"><i style="width:${pct}%"></i></div>
          <div class="mute" style="font-size:14px">${esc(MISSION_LABEL[m.missionType]||"")} ${cur} / ${m.missionTarget} · 끝나면 +${m.bonus||0}🪙</div></div>`;
        }).join(""):`<p class="mute">진행 중인 가족 미션이 없어요.</p>`)
      +(f45.medals.length?`<p style="margin:8px 0 0">🏅 가족 메달: ${f45.medals.map(m=>esc(m.emoji||"🏅")+" "+esc(m.text)).join(" · ")}</p>`:"");
  }
  const pl=$("#f45ParentList");
  if(pl){
    pl.innerHTML=f45.milestones.length?f45.milestones.map(m=>`<div class="v3row"><div>${esc(m.emoji||"💪")} <b>${esc(m.text)}</b>${m.example?' <span class="pill2">예시</span>':""}
      <div class="mute" style="font-size:14px">${m.date?esc(m.date)+" · ":""}미션: ${esc(m.missionText)} (${missionProgress(m)}/${m.missionTarget}) · 보너스 ${m.bonus||0}🪙 · ${m.done?"완료 🏅":"진행 중"}</div></div>
      <div style="display:flex;gap:6px"><button class="btn ghost small" data-f45edit="${m.id}">수정</button><button class="btn ghost small" data-f45del="${m.id}">삭제</button></div></div>`).join("")
      :`<p class="mute">아직 마일스톤이 없어요.</p>`;
    pl.querySelectorAll("[data-f45edit]").forEach(b=>b.onclick=()=>{
      const m=f45.milestones.find(x=>x.id===b.dataset.f45edit);if(!m)return;f45EditId=m.id;
      f45Parent.querySelector("#f45Text").value=m.text;f45Parent.querySelector("#f45Date").value=m.date||"";
      f45Parent.querySelector("#f45Emoji").value=m.emoji||"";f45Parent.querySelector("#f45Mission").value=m.missionText;
      f45Parent.querySelector("#f45MType").value=m.missionType;f45Parent.querySelector("#f45MTarget").value=m.missionTarget;
      f45Parent.querySelector("#f45Bonus").value=m.bonus||0;
      f45Parent.querySelector("#f45FormT").textContent="마일스톤 수정하기";f45Parent.querySelector("#f45Cancel").hidden=false;
    });
    pl.querySelectorAll("[data-f45del]").forEach(b=>b.onclick=()=>{f45.milestones=f45.milestones.filter(m=>m.id!==b.dataset.f45del);v3set("voki_f45",f45);renderF45()});
  }
}
f45Parent.querySelector("#f45Save").onclick=()=>{
  const text=f45Parent.querySelector("#f45Text").value.trim();
  const missionText=f45Parent.querySelector("#f45Mission").value.trim();
  const missionTarget=Math.max(1,parseInt(f45Parent.querySelector("#f45MTarget").value,10)||0);
  if(!text||!missionText||!missionTarget){f45Parent.querySelector("#f45Msg").textContent="마일스톤, 미션, 목표 숫자를 넣어 주세요";return}
  const data={text,date:f45Parent.querySelector("#f45Date").value,emoji:f45Parent.querySelector("#f45Emoji").value.trim()||"💪",
    missionText,missionType:f45Parent.querySelector("#f45MType").value,missionTarget,
    bonus:Math.max(0,parseInt(f45Parent.querySelector("#f45Bonus").value,10)||0)};
  if(f45EditId){const m=f45.milestones.find(x=>x.id===f45EditId);if(m){Object.assign(m,data);delete m.example}}
  else f45.milestones.push({id:v3id(),...data,baseLessons:lessonsDone(),baseSpoken:spokenTotal(),done:false});
  f45EditId=null;v3set("voki_f45",f45);
  ["#f45Text","#f45Date","#f45Emoji","#f45Mission","#f45MTarget","#f45Bonus"].forEach(s=>f45Parent.querySelector(s).value="");
  f45Parent.querySelector("#f45FormT").textContent="마일스톤 추가";f45Parent.querySelector("#f45Cancel").hidden=true;
  f45Parent.querySelector("#f45Msg").textContent="저장했어요 ✓";renderF45();
};
f45Parent.querySelector("#f45Cancel").onclick=()=>{f45EditId=null;["#f45Text","#f45Date","#f45Emoji","#f45Mission","#f45MTarget","#f45Bonus"].forEach(s=>f45Parent.querySelector(s).value="");f45Parent.querySelector("#f45FormT").textContent="마일스톤 추가";f45Parent.querySelector("#f45Cancel").hidden=true};

/* ---------- 배치 ---------- */
const bookBtn3=$("#bookBtn");
if(bookBtn3){bookBtn3.before(goalChild);bookBtn3.before(f45Child);bookBtn3.before(shopChild)}
const pa3=$("#parentArea");
if(pa3){
  const rep3=$("#parentReport");
  const anchor=rep3||pa3.firstElementChild;
  if(anchor){anchor.after(f45Parent);anchor.after(goalParent);anchor.after(shopParent);anchor.after(friendsCard)}
  else pa3.append(friendsCard,shopParent,goalParent,f45Parent);
}
function renderV3(){try{renderFriends()}catch(e){}try{renderShop()}catch(e){}try{renderGoals()}catch(e){}try{renderF45()}catch(e){}}
renderV3();
let paWasHidden=true;
setInterval(()=>{
  try{
    const pa=$("#parentArea");const open=pa&&!pa.hidden;
    if(open&&paWasHidden)renderV3();           // 부모 영역 열릴 때 새로고침
    paWasHidden=!open;
    if(!open){renderGoals();renderF45()}       // 아이 화면 진행도·달성 체크
  }catch(e){}
},5000);
}catch(e){try{console.warn("보완 v3 오류",e)}catch(_){}}


/* ===== 보완 v4: 엄마 충전·결재함·순위 자극·성향·스마트워치·운동 마일리지·칭찬·캐릭터 선택/진화 ===== */
try{
const v4st=document.createElement("style");v4st.textContent=`
.v4chiprow{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.v4chip{border:2px solid var(--line);background:#fff;border-radius:99px;padding:8px 14px;font-size:16px;cursor:pointer;font-family:"Gowun Dodum",sans-serif}
.v4chip.on{background:#1f2a44;color:#fff;border-color:#1f2a44}
.v4grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}
@media(max-width:420px){.v4grid{grid-template-columns:repeat(2,1fr)}}
.v4char{border:3px solid var(--line);background:#fff;border-radius:18px;padding:12px 6px;text-align:center;cursor:pointer;font-family:"Gowun Dodum",sans-serif}
.v4char .emo{font-size:44px;line-height:1.15}
.v4char.on{border-color:#ffbe0b;background:#fff7dd;box-shadow:0 4px 14px rgba(255,190,11,.45)}
.v4char .rec{display:block;font-size:12px;color:#b45309;font-weight:700}
@keyframes v4pop{0%{transform:scale(.92);opacity:.4}60%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
.v4pop{animation:v4pop .6s ease}
.v4banner{background:linear-gradient(90deg,#fff3bf,#ffe3ec);border:2px solid #ffbe0b;border-radius:18px;padding:14px;text-align:center;font-size:18px;margin:10px 0}
.v4big{font-size:72px;text-align:center;line-height:1.1}
`;document.head.appendChild(v4st);
const v4get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
const v4set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const v4id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const profSuffix=()=>{try{return PROF.cur&&PROF.cur!=="p1"?"@"+PROF.cur:""}catch(e){return ""}};
const childName=()=>{try{return realName(S.set.name)||profName(PROF.list.find(p=>p.id===PROF.cur))||"우리 아이"}catch(e){return "우리 아이"}};
const lessonsCount=()=>{try{return v4get("voki_lesson",{count:0}).count||0}catch(e){return 0}};
const bonusCoins=()=>Math.max(0,+v4get("voki_bonus_coins",0)||0);
const copyText=async(t,msgEl)=>{try{await navigator.clipboard.writeText(t);if(msgEl)msgEl.textContent="복사했어요 ✓"}catch(e){try{if(navigator.share)await navigator.share({text:t});else if(msgEl)msgEl.textContent="복사가 안 돼요. 길게 눌러 복사해 주세요"}catch(_){}}};

/* ---------- 캐릭터 선택 + 진화 ---------- */
const CHARACTERS=[
{id:"robot",name:"로봇 보키",en:"Voki",color:"#3a86ff",interest:"자동차",persona:"a friendly transforming robot car named Voki",
 stages:[["🤖","로봇 보키"],["🦾","강화 로봇"],["🚀","슈퍼 로봇"],["👑","황금 로봇"]]},
{id:"princess",name:"공주",en:"Princess Lily",color:"#ff4fa3",interest:"그림",persona:"a kind princess named Lily who loves stories and pretty dresses",
 stages:[["👸","공주"],["👗","드레스 공주"],["👑","왕관 공주"],["✨","반짝 여왕"]]},
{id:"dino",name:"공룡",en:"Dino",color:"#12b76a",interest:"공룡",persona:"a cute baby dinosaur named Dino who loves roaring and playing",
 stages:[["🥚","공룡 알"],["🦖","아기 공룡"],["🦕","튼튼한 공룡"],["👑","황금 티라노"]]},
{id:"unicorn",name:"유니콘",en:"Uni",color:"#8338ec",interest:"그림",persona:"a magical unicorn named Uni who loves rainbows and sparkles",
 stages:[["🦄","유니콘"],["🌈","무지개 유니콘"],["✨","반짝 유니콘"],["👑","유니콘 여왕"]]},
{id:"cat",name:"고양이",en:"Kitty",color:"#ff8c42",interest:"동물",persona:"a cute cat named Kitty who loves fish and naps",
 stages:[["🐱","고양이"],["😺","웃는 고양이"],["🐈","멋진 고양이"],["👑","고양이 대장"]]},
{id:"astro",name:"우주비행사",en:"Captain Star",color:"#1f2a44",interest:"우주",persona:"a brave astronaut named Captain Star exploring space",
 stages:[["👨‍🚀","우주비행사"],["🚀","로켓 탐험가"],["🛰️","우주 대장"],["🌌","은하 영웅"]]},
{id:"hero",name:"히어로",en:"Hero",color:"#ef476f",interest:"축구",persona:"a brave superhero who helps friends and loves sports",
 stages:[["🦸","히어로"],["⚡","번개 히어로"],["🛡️","슈퍼 히어로"],["👑","레전드 히어로"]]},
{id:"panda",name:"판다",en:"Panda",color:"#2f9e44",interest:"동물",persona:"a gentle panda who loves bamboo and hugs",
 stages:[["🐼","판다"],["🎋","대나무 판다"],["✨","반짝 판다"],["👑","판다 대장"]]}];
const EVO_REQ=[null,{coin:100,level:3,lessons:5},{coin:300,level:6,lessons:15},{coin:700,level:10,lessons:30}];
let charSel=v4get("voki_character"+profSuffix(),"robot");
if(!CHARACTERS.some(c=>c.id===charSel))charSel="robot";
let evo=v4get("voki_character_evo"+profSuffix(),{});
const curCharDef=()=>CHARACTERS.find(c=>c.id===charSel)||CHARACTERS[0];
const evoStage=id=>Math.max(0,Math.min(3,(evo[id]&&evo[id].stage)||0));
const evoOwned=(id,st)=>st===0||!!(evo[id]&&evo[id].owned&&evo[id].owned[st]);
function evoAchieved(st){const r=EVO_REQ[st];if(!r)return true;return level(S.total||0)>=r.level||lessonsCount()>=r.lessons}
const charDisplay=()=>{const c=curCharDef(),s=c.stages[evoStage(c.id)];return{emoji:s[0],name:s[1],base:c}};
let traits=v4get("voki_profile_traits"+profSuffix(),{interests:[],style:""});
const charCard=document.createElement("div");charCard.className="card";charCard.id="charPickCard";
charCard.innerHTML=`<h3 style="margin:0">🎭 내 캐릭터 고르기</h3><p class="mute" style="margin:4px 0">함께 영어 공부할 친구를 골라 봐요. 공부하면 진화도 해요!</p><div id="charPickBody"></div>`;
function renderCharPick(){
  const el=$("#charPickBody");if(!el)return;
  const d=charDisplay(),c=d.base,st=evoStage(c.id),next=st<3?st+1:null,req=next?EVO_REQ[next]:null;
  const canFree=next&&evoAchieved(next),wal=(()=>{try{return wallet()}catch(e){return 0}})();
  el.innerHTML=`<div class="v4big v4pop" style="background:linear-gradient(180deg,${c.color}22,#fff);border-radius:20px;padding:8px">${d.emoji}<div style="font-size:22px;font-family:Jua,sans-serif">${esc(d.name)}</div>
  <div class="mute" style="font-size:14px">진화 ${st+1}단계 / 4단계 ${"⭐".repeat(st+1)}${"☆".repeat(3-st)}</div></div>
  ${next?`<div style="text-align:center;margin:10px 0"><div class="mute" style="font-size:14px">다음 진화: ${c.stages[next][0]} ${esc(c.stages[next][1])} · 조건: 🪙 ${req.coin}코인 또는 레벨 ${req.level} 또는 수업 ${req.lessons}회 (지금 레벨 ${level(S.total||0)} · 수업 ${lessonsCount()}회 · 지갑 🪙 ${wal})</div>
  <button class="btn bigbtn" id="evoBtn" style="background:${canFree?"#12b76a":wal>=req.coin?"#ffbe0b":"#cbd5e1"};color:${canFree?"#fff":"#3b2a00"};margin-top:6px" ${canFree||wal>=req.coin?"":"disabled"}>${canFree?"✨ 진화하기! (조건 달성)":wal>=req.coin?`🪙 ${req.coin}코인으로 진화하기`:"아직 조건이 안 돼요"}</button></div>`
  :`<div class="v3cele">👑 최종 진화 완료! 최고예요!</div>`}
  <div class="v4grid">${CHARACTERS.map(ch=>{
    const s=ch.stages[evoStage(ch.id)],rec=traits.interests&&traits.interests.includes(ch.interest);
    return `<button class="v4char ${ch.id===charSel?"on":""}" data-char="${ch.id}" style="--x:${ch.color}"><span class="emo">${s[0]}</span><br><b>${esc(s[1])}</b>${rec?'<span class="rec">⭐ 추천! 관심사와 딱 맞아요</span>':""}<span class="mute" style="font-size:12px;display:block">진화 ${evoStage(ch.id)+1}단계</span></button>`}).join("")}</div>
  <p class="mute" style="font-size:13px;margin:6px 0 0">🤖 로봇을 고르면 기존 변신 로봇이 그대로 나와요. 다른 친구를 골라도 로봇 강화·장비는 그대로예요.</p>`;
  el.querySelectorAll("[data-char]").forEach(b=>b.onclick=()=>{
    charSel=b.dataset.char;v4set("voki_character"+profSuffix(),charSel);
    try{ding(2)}catch(e){}renderCharPick();applyCharTexts(true);
    try{log("캐릭터 선택",{note:charDisplay().name})}catch(e){}
  });
  const eb=$("#evoBtn");
  if(eb)eb.onclick=()=>{
    const st2=evoStage(c.id);if(st2>=3)return;const nx=st2+1,r=EVO_REQ[nx];
    if(evoOwned(c.id,nx))return;
    if(!evoAchieved(nx)){
      let w=0;try{w=wallet()}catch(e){}
      if(w<r.coin)return;
      S.spent=(S.spent||0)+r.coin;save();
    }
    evo[c.id]=evo[c.id]||{stage:0,owned:{}};evo[c.id].owned=evo[c.id].owned||{};
    evo[c.id].owned[nx]=1;evo[c.id].stage=nx;v4set("voki_character_evo"+profSuffix(),evo);
    try{ding(6)}catch(e){}
    try{log("캐릭터 진화",{note:c.stages[nx][1]})}catch(e){}
    renderCharPick();applyCharTexts(true);
    const body=$("#charPickBody");
    if(body)body.insertAdjacentHTML("afterbegin",`<div class="v3cele v4pop">🎉 진화했어요! ${c.stages[nx][0]} ${esc(c.stages[nx][1])} 등장!</div>`);
    try{renderHome()}catch(e){}
  };
}
let lastCharText="";
function applyCharTexts(force){
  try{
    const d=charDisplay(),key=d.emoji+d.name;
    const _t=$("#hTitle");if(!force&&key===lastCharText&&_t&&_t.textContent.includes(d.base.en))return;lastCharText=key;
    const t=$("#hTitle");if(t)t.textContent=d.emoji+" Talk with "+d.base.en;
    const h=$("#hello");if(h)h.textContent=`${d.emoji} ${d.name}와(과) 함께 영어 공부해요, ${childName()}!`;
    const cb=$("#callBtn");if(cb)cb.innerHTML=`📞 전화영어 <small style="font-size:.65em">· ${esc(d.name)}와(과) 3분 통화</small>`;
    const sc=$("#scenarioCard h3");if(sc)sc.textContent=`🎭 전화영어 롤플레이 · ${d.emoji} ${d.name}`;
    const lb=$("#lessonBtn");if(lb&&!lb.dataset.v4char){lb.dataset.v4char="1"}
  }catch(e){}
}
try{
  const prevCallSystem=callSystem;
  callSystem=function(){
    let base=prevCallSystem();const d=charDisplay();
    base+=`\nCharacter persona: For this call, you are ${d.base.persona}. Your current form is "${d.name}" (${d.emoji}). Greet the child as this character and stay in character, while keeping every safety and easy-English rule above. If a roleplay scenario is set, blend the character with that scenario role.`;
    return base;
  };
}catch(e){}

/* ---------- 성향 반영 ---------- */
const INTERESTS=["공룡","우주","축구","동물","음식","음악","그림","자동차"];
const STYLES=["말하기 좋아함","듣기 좋아함","게임 좋아함"];
const traitsCard=document.createElement("details");traitsCard.className="card";traitsCard.id="traitsCard";traitsCard.open=true;
traitsCard.innerHTML=`<summary>🧭 우리 아이 성향 (부모님·아이 함께)</summary>
<p class="mute" style="margin:4px 0">관심사를 고르면 오늘의 수업 주제와 롤플레이, 캐릭터 추천에 반영돼요.</p>
<h3 style="margin:10px 0 4px">좋아하는 것 (여러 개 가능)</h3><div class="v4chiprow" id="traitInterests"></div>
<h3 style="margin:10px 0 4px">학습 스타일</h3><div class="v4chiprow" id="traitStyles"></div>
<p class="mute" id="traitNote" style="margin:6px 0 0"></p>`;
function renderTraits(){
  const ie=$("#traitInterests"),se=$("#traitStyles");if(!ie||!se)return;
  ie.innerHTML=INTERESTS.map(x=>`<button class="v4chip ${traits.interests.includes(x)?"on":""}" data-int="${x}">${x}</button>`).join("");
  se.innerHTML=STYLES.map(x=>`<button class="v4chip ${traits.style===x?"on":""}" data-style="${x}">${x}</button>`).join("");
  ie.querySelectorAll("[data-int]").forEach(b=>b.onclick=()=>{
    const x=b.dataset.int;traits.interests=traits.interests.includes(x)?traits.interests.filter(y=>y!==x):[...traits.interests,x];
    v4set("voki_profile_traits"+profSuffix(),traits);renderTraits();renderCharPick();highlightScenarios();
  });
  se.querySelectorAll("[data-style]").forEach(b=>b.onclick=()=>{
    traits.style=traits.style===b.dataset.style?"":b.dataset.style;
    v4set("voki_profile_traits"+profSuffix(),traits);renderTraits();
  });
  const note=$("#traitNote");
  if(note)note.textContent=traits.interests.length?`✅ 적용 중: ${traits.interests.join(", ")} 주제 수업을 먼저 만나고, 맞는 캐릭터에 ⭐ 추천이 붙어요.${traits.style?" 스타일: "+traits.style:""}`
    :"아직 고른 관심사가 없어요.";
}
function highlightScenarios(){
  try{
    const map={"축구":"⚽ 축구팀","우주":"🚀 우주여행","동물":"🐶 동물병원","음식":"🍔 식당에서 주문"};
    document.querySelectorAll("#scChips .scchip").forEach(chip=>{
      const hit=traits.interests.some(i=>map[i]&&chip.textContent.includes(map[i].slice(2)));
      chip.style.outline=hit?"3px solid #ffbe0b":"";
      if(hit&&!chip.textContent.includes("⭐"))chip.textContent="⭐ "+chip.textContent;
    });
  }catch(e){}
}

/* ---------- 엄마 포인트 충전 + 결재함 ---------- */
let charges=v4get("voki_charges",[]);
let chargeRate=v4get("voki_charge_rate",{wonPer100:1000});
let chargeAmt=300;
const chargeCard=document.createElement("details");chargeCard.className="card";chargeCard.id="chargeCard";chargeCard.open=true;
chargeCard.innerHTML=`<summary>💳 포인트 충전 (엄마·부모님)</summary>
<p class="mute" style="margin:4px 0">아이 지갑에 코인을 충전해요. <b>실제 결제는 앱 밖에서</b> 하시고, 여기서는 <b>충전 기록만</b> 남겨요. 충전 코인은 레벨(모은 코인)과 따로 계산돼서 레벨이 오르지 않아요.</p>
<div id="chargeInfo"></div>
<div class="v4chiprow" id="chargeAmts">${[100,300,500,1000].map(n=>`<button class="v4chip" data-amt="${n}">🪙 ${n}</button>`).join("")}</div>
<div class="v3form"><div class="cols">
<div><label>직접 입력 (코인)</label><input id="chargeCustom" type="number" min="1" placeholder="예: 200"></div>
<div><label>환율 메모: 100코인 = 몇 원</label><input id="chargeRate" type="number" min="0" placeholder="1000"></div></div>
<label>메모 (선택)</label><input id="chargeMemo" placeholder="예: 엄마 용돈 충전"></div>
<div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn blue small" id="chargeBtn">💝 충전 확정</button><span class="mute" id="chargeMsg"></span></div>
<div id="chargeHist"></div>`;
function renderCharge(){
  const info=$("#chargeInfo");if(!info)return;
  const totalCharged=charges.reduce((a,c)=>a+(+c.amount||0),0);
  let wal=0;try{wal=wallet()}catch(e){}
  info.innerHTML=`<p class="mute" style="margin:4px 0">🪙 지갑 전체 <b>${wal}</b> (모은 코인 ${S.total||0} − 쓴 코인 ${S.spent||0} + 충전 보너스 ${bonusCoins()}) · 지금까지 충전 ${totalCharged}코인</p>`;
  chargeCard.querySelectorAll("[data-amt]").forEach(b=>{
    b.classList.toggle("on",+b.dataset.amt===chargeAmt&&!chargeCard.querySelector("#chargeCustom").value);
    b.onclick=()=>{chargeAmt=+b.dataset.amt;chargeCard.querySelector("#chargeCustom").value="";renderCharge()};
  });
  const rateEl=chargeCard.querySelector("#chargeRate");if(document.activeElement!==rateEl)rateEl.value=chargeRate.wonPer100||"";
  const hist=$("#chargeHist");
  if(hist)hist.innerHTML=charges.length?`<p class="mute" style="font-size:14px">충전 기록: ${charges.slice(-5).reverse().map(c=>`${esc(c.date)} 🪙${c.amount}${c.won?` (${Number(c.won).toLocaleString()}원 메모)`:""}${c.memo?" · "+esc(c.memo):""}`).join("<br>")}</p>`:"";
}
chargeCard.querySelector("#chargeBtn").onclick=()=>{
  const custom=parseInt(chargeCard.querySelector("#chargeCustom").value,10);
  const amt=custom>0?custom:chargeAmt;
  const rate=Math.max(0,parseInt(chargeCard.querySelector("#chargeRate").value,10)||0);
  chargeRate={wonPer100:rate};v4set("voki_charge_rate",chargeRate);
  const won=rate?Math.round(amt/100*rate):0;
  const memo=chargeCard.querySelector("#chargeMemo").value.trim();
  v4set("voki_bonus_coins",bonusCoins()+amt);
  charges.push({id:v4id(),date:today(),amount:amt,won,memo,at:Date.now()});v4set("voki_charges",charges);
  v4set("voki_charge_celebrate",{amount:amt,seen:false,at:Date.now()});
  try{log("포인트 충전",{note:amt+"코인"+(won?" ("+won+"원 메모)":"")})}catch(e){}
  chargeCard.querySelector("#chargeMsg").textContent=`🪙 ${amt}코인 충전 완료 ✓`;
  chargeCard.querySelector("#chargeCustom").value="";chargeCard.querySelector("#chargeMemo").value="";
  renderCharge();renderApproval();renderCharPick();try{renderHome()}catch(e){}renderChargeCelebrate();
};
const approvalCard=document.createElement("details");approvalCard.className="card";approvalCard.id="approvalCard";approvalCard.open=true;
approvalCard.innerHTML=`<summary>📋 엄마 결재함</summary><div id="approvalBody"></div>`;
function renderApproval(){
  const el=$("#approvalBody");if(!el)return;
  const reqs=v4get("voki_shop_requests",[]).filter(r=>r.status==="pending");
  const gls=v4get("voki_goals",[]).filter(g=>g.status==="achieved");
  const total=reqs.length+gls.length;
  approvalCard.querySelector("summary").textContent=`📋 엄마 결재함${total?` (${total}건 기다리는 중)`:""}`;
  el.innerHTML=(total?"":`<p class="mute">결재할 일이 없어요. 편히 쉬세요 ☕</p>`)
    +reqs.map(r=>`<div class="v3row"><div>🛒 상점 신청: ${esc(r.emoji||"🎁")} <b>${esc(r.name)}</b> <span class="mute">🪙 ${r.price}</span></div><button class="btn blue small" data-jump="coinShopParent">확인하러 가기</button></div>`).join("")
    +gls.map(g=>`<div class="v3row"><div>🎯 목표 달성 선물: ${esc(g.emoji||"🎁")} <b>${esc(g.gift)}</b></div><button class="btn blue small" data-jump="goalParent">확인하러 가기</button></div>`).join("")
    +`<div class="v3row"><div>💳 포인트 충전</div><button class="btn ghost small" data-jump="chargeCard">충전하러 가기</button></div>`;
  el.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{
    const t=document.getElementById(b.dataset.jump);
    if(t){if(t.tagName==="DETAILS")t.open=true;t.scrollIntoView({behavior:"smooth",block:"center"})}
  });
}
const chargeCele=document.createElement("div");chargeCele.id="chargeCele";
function renderChargeCelebrate(){
  const c=v4get("voki_charge_celebrate",null);
  if(!c||c.seen){chargeCele.innerHTML="";return}
  chargeCele.innerHTML=`<div class="v4banner v4pop">💝 엄마가 포인트를 충전해줬어요! 🪙 +${c.amount}<br><button class="btn blue small" id="chargeCeleOk" style="margin-top:8px">고마워요! 💖</button></div>`;
  const ok=$("#chargeCeleOk");
  if(ok)ok.onclick=()=>{c.seen=true;v4set("voki_charge_celebrate",c);renderChargeCelebrate();try{ding(3)}catch(e){}};
}

/* ---------- 순위 자극 (부모) + 부드러운 아이 카드 ---------- */
function rankRows(){
  const rows=[];
  try{
    (typeof liveProfs==="function"?liveProfs():PROF.list).forEach(p=>{
      if(p.id===PROF.cur){rows.push({n:childName(),l:level(S.total||0),c:S.total||0,ls:lessonsCount(),me:true});return}
      let o={};try{o=JSON.parse(localStorage.getItem(p.id==="p1"?"popo_v1":"popo_v1@"+p.id)||"{}")}catch(e){}
      rows.push({n:profName(p),l:level(o.total||0),c:o.total||0,ls:null});
    });
  }catch(e){rows.push({n:childName(),l:level(S.total||0),c:S.total||0,ls:lessonsCount(),me:true})}
  v4get("voki_friends",[]).forEach(f=>rows.push({n:f.n,l:f.l,c:f.c,ls:f.ls}));
  return rows.sort((a,b)=>(b.l-a.l)||(b.c-a.c));
}
const rankCard=document.createElement("details");rankCard.className="card";rankCard.id="rankCard";rankCard.open=true;
rankCard.innerHTML=`<summary>🏁 순위 자극 카드 (엄마·부모님)</summary><div id="rankBody"></div>`;
function renderRank(){
  const el=$("#rankBody");if(!el)return;
  const rows=rankRows(),idx=rows.findIndex(r=>r.me),rank=idx+1,me=rows[idx];
  const hist=v4get("voki_rank_history",[]);
  const prev=hist.length?hist[hist.length-1]:null;
  let changeTxt="첫 순위 확인이에요.";
  if(prev&&prev.date!==today())changeTxt=prev.rank>rank?`지난번(${prev.date}) ${prev.rank}위 → 지금 ${rank}위, ${prev.rank-rank}계단 올랐어요! 📈`
    :prev.rank<rank?`지난번(${prev.date}) ${prev.rank}위 → 지금 ${rank}위예요. 조금만 더 시켜 볼까요? 💪`:`지난번과 같은 ${rank}위예요.`;
  else if(prev)changeTxt=`오늘 순위는 ${rank}위예요.`;
  if(!prev||prev.date!==today()){hist.push({date:today(),rank,coins:me?me.c:0});v4set("voki_rank_history",hist.slice(-30))}
  const above=idx>0?rows[idx-1]:null;
  let gapTxt="지금 1위예요! 👑 이 자리를 지켜요.";
  if(above&&me){
    const coinGap=Math.max(1,(above.l-me.l)*100+(above.c%100)-(me.c%100)+1);
    const lessonGap=Math.max(1,Math.ceil(coinGap/15));
    gapTxt=`다음 순위(${rank-1}위)까지 코인 약 ${coinGap}개 · 오늘의 수업 약 ${lessonGap}회면 돼요.`;
  }
  const praiseMsg=`${childName()} 지금 ${rank}위! ${above?`${rank-1}위까지 조금만 더 💪`:"1위 지키자 👑"} ${charDisplay().emoji} ${charDisplay().name}와(과) 오늘도 영어 공부 중!`;
  el.innerHTML=`<div class="v3cele">🏁 ${esc(childName())} 현재 <b>${rank}위</b> / ${rows.length}명 · 레벨 ${me?me.l:1} · 🪙 ${me?me.c:0}</div>
  <p style="margin:6px 0">${esc(changeTxt)}<br><b>${esc(gapTxt)}</b></p>
  <div class="v3form"><label>응원 문구 (가족 단톡방 등에 공유해 보세요)</label><textarea id="rankPraise" rows="2" readonly>${esc(praiseMsg)}</textarea></div>
  <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn blue small" id="rankCopy">📋 응원 문구 복사</button><span class="mute" id="rankMsg"></span></div>
  <p class="mute" style="font-size:13px;margin:8px 0 0">아이 화면에는 다른 아이 이름과 비교하지 않고, 칭찬만 보여줘요.</p>`;
  const cp=$("#rankCopy");if(cp)cp.onclick=()=>copyText(praiseMsg,$("#rankMsg"));
}
const gentleCard=document.createElement("div");gentleCard.className="card";gentleCard.id="gentleCard";
function renderGentle(){
  const t=S.total||0,lv=level(t),need=lv*100-t,d=charDisplay();
  const interest=traits.interests[0];
  gentleCard.innerHTML=`<h3 style="margin:0">${d.emoji} ${esc(d.name)}의 응원</h3>
  <p style="margin:6px 0">조금만 더 하면 다음 레벨! 코인 <b>${need}개</b>면 레벨 ${lv+1}이에요 🌟<br>
  <span class="mute">오늘도 ${interest?esc(interest)+" 이야기하면서 ":""}즐겁게 말해 봐요. 잘하고 있어요!</span></p>`;
}

/* ---------- 칭찬 스탬프 ---------- */
let praise=v4get("voki_praise",[]);
const praiseParent=document.createElement("details");praiseParent.className="card";praiseParent.id="praiseParent";praiseParent.open=true;
praiseParent.innerHTML=`<summary>💖 칭찬 스탬프 보내기 (부모님)</summary>
<p class="mute" style="margin:4px 0">지금까지 보낸 칭찬 <b id="praiseCount">0</b>개</p>
<div class="v4chiprow" id="praiseStamps">${["👏","🌟","💖","🏆","🦖","👸"].map(e=>`<button class="v4chip" data-stamp="${e}" style="font-size:24px">${e}</button>`).join("")}</div>
<div class="v3form"><label>칭찬 한마디</label><input id="praiseMsg" placeholder="예: 오늘 발음 최고였어!"></div>
<div class="row" style="margin-top:8px"><button class="btn blue small" id="praiseSend">💌 보내기</button><span class="mute" id="praiseState"></span></div>`;
let praiseStamp="🌟";
function renderPraiseParent(){
  const c=$("#praiseCount");if(c)c.textContent=praise.length;
  praiseParent.querySelectorAll("[data-stamp]").forEach(b=>{
    b.classList.toggle("on",b.dataset.stamp===praiseStamp);
    b.onclick=()=>{praiseStamp=b.dataset.stamp;renderPraiseParent()};
  });
}
praiseParent.querySelector("#praiseSend").onclick=()=>{
  const msg=praiseParent.querySelector("#praiseMsg").value.trim()
    ||`${charDisplay().name}와(과) 공부하는 ${childName()}, 정말 멋져요!`;
  praise.push({id:v4id(),stamp:praiseStamp,msg,at:Date.now(),date:today()});
  v4set("voki_praise",praise);
  praiseParent.querySelector("#praiseMsg").value="";
  praiseParent.querySelector("#praiseState").textContent="보냈어요 💌";
  try{log("칭찬 스탬프",{note:praiseStamp+" "+msg})}catch(e){}
  renderPraiseParent();renderPraiseChild();
};
const praiseChild=document.createElement("div");praiseChild.id="praiseChild";
function renderPraiseChild(){
  const last=praise[praise.length-1];
  if(!last){praiseChild.innerHTML="";return}
  praiseChild.innerHTML=`<div class="v4banner v4pop"><span style="font-size:40px">${esc(last.stamp)}</span><br><b>부모님의 칭찬</b><br>${esc(last.msg)}<div class="mute" style="font-size:13px">칭찬 스탬프 ${praise.length}개 모았어요</div></div>`;
}
function praiseInReport(){
  try{
    const rep=$("#repBody");if(!rep||$("#repPraise"))return;
    const div=document.createElement("p");div.id="repPraise";div.className="mute";div.style.margin="6px 0 0";
    div.textContent=`💖 칭찬 스탬프 ${praise.length}개 · 충전 보너스 ${bonusCoins()}코인 · 캐릭터 ${charDisplay().emoji} ${charDisplay().name}`;
    rep.appendChild(div);
  }catch(e){}
}

/* ---------- 스마트워치 준비 ---------- */
let watchCfg=v4get("voki_watch",{reminder:"17:00",notifyGoal:false});
const watchCard=document.createElement("details");watchCard.className="card";watchCard.id="watchCard";watchCard.open=true;
watchCard.innerHTML=`<summary>⌚ 스마트워치 연동 준비</summary>
<p class="mute" style="margin:4px 0">솔직히 말씀드리면, 이 웹앱은 워치와 <b>직접 페어링할 수 없어요</b>. 대신 지금 가능한 것들을 준비했어요.</p>
<div class="v3form"><label>매일 공부 알림 시간</label><input id="watchTime" type="time"></div>
<p class="mute" style="font-size:14px;margin:6px 0">이 시간이 지나서 앱을 열면, 오늘의 수업을 안 했을 때 알림 배너가 떠요.</p>
<div class="row" style="flex-wrap:wrap;gap:8px">
<button class="btn blue small" id="watchSave">시간 저장</button>
<button class="btn ghost small" id="watchSummary">⌚ 워치용 요약 복사·공유</button>
<button class="btn ghost small" id="watchNotify">🔔 목표 달성 알림 켜기</button>
<span class="mute" id="watchMsg"></span></div>
<p class="mute" style="font-size:13px;margin:8px 0 0">워치용 요약을 복사해서 휴대폰 알림/메모 앱으로 보내면 워치에서 볼 수 있어요. 알림은 브라우저가 허용할 때만 동작해요.</p>`;
function watchSummaryText(){
  const td=today(),mins=Math.floor((S.sec[td]||0)/60);
  let streak=0;try{streak=stampStreak()}catch(e){}
  const lessonDone=v4get("voki_lesson",{doneDate:""}).doneDate===td;
  return `🤖 Voki 오늘 목표\n${charDisplay().emoji} ${charDisplay().name}와(과) 영어 공부\n🎯 오늘의 수업: ${lessonDone?"완료 ✅":"아직이에요"}\n⏱️ 오늘 ${mins}/5분 · 🔥 연속 ${streak}일\n🪙 지갑 ${(()=>{try{return wallet()}catch(e){return 0}})()}코인 · 레벨 ${level(S.total||0)}`;
}
function renderWatch(){
  const t=watchCard.querySelector("#watchTime");if(t&&document.activeElement!==t)t.value=watchCfg.reminder||"17:00";
}
watchCard.querySelector("#watchSave").onclick=()=>{
  watchCfg.reminder=watchCard.querySelector("#watchTime").value||"17:00";
  v4set("voki_watch",watchCfg);
  watchCard.querySelector("#watchMsg").textContent="저장했어요 ✓";renderReminder();
};
watchCard.querySelector("#watchSummary").onclick=()=>copyText(watchSummaryText(),watchCard.querySelector("#watchMsg"));
watchCard.querySelector("#watchNotify").onclick=async()=>{
  const msg=watchCard.querySelector("#watchMsg");
  if(!("Notification" in window)){msg.textContent="이 기기에서는 알림을 쓸 수 없어요";return}
  try{
    const p=await Notification.requestPermission();
    watchCfg.notifyGoal=p==="granted";v4set("voki_watch",watchCfg);
    msg.textContent=p==="granted"?"알림을 켰어요 🔔":"알림이 허용되지 않았어요";
    if(p==="granted")new Notification("Voki",{body:"목표를 달성하면 알려 드릴게요 🎯"});
  }catch(e){msg.textContent="알림 설정에 실패했어요"}
};
const reminderBar=document.createElement("div");reminderBar.id="reminderBar";
function renderReminder(){
  try{
    const now=new Date(),hhmm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
    const lessonDone=v4get("voki_lesson",{doneDate:""}).doneDate===today();
    const dismissed=v4get("voki_reminder_dismissed","")===today();
    if(watchCfg.reminder&&hhmm>=watchCfg.reminder&&!lessonDone&&!dismissed){
      reminderBar.innerHTML=`<div class="v4banner">⏰ ${charDisplay().emoji} ${esc(charDisplay().name)}가 기다려요! 오늘의 수업을 해 볼까요?<br>
      <button class="btn blue small" id="remGo" style="margin-top:8px">🎯 수업하러 가기</button>
      <button class="btn ghost small" id="remLater" style="margin-top:8px">오늘은 쉬어요</button></div>`;
      const go=$("#remGo");if(go)go.onclick=()=>{const lb=$("#lessonBtn");if(lb){lb.scrollIntoView({behavior:"smooth",block:"center"});lb.click()}};
      const later=$("#remLater");if(later)later.onclick=()=>{v4set("voki_reminder_dismissed",today());renderReminder()};
    }else reminderBar.innerHTML="";
  }catch(e){}
}
let notifiedGoals=v4get("voki_notified_goals",[]);
function checkGoalNotify(){
  try{
    if(!watchCfg.notifyGoal||!("Notification" in window)||Notification.permission!=="granted")return;
    v4get("voki_goals",[]).filter(g=>g.status==="achieved"&&!notifiedGoals.includes(g.id)).forEach(g=>{
      new Notification("Voki 목표 달성 🎉",{body:`선물 ${g.emoji||"🎁"} ${g.gift}을(를) 줄 시간이에요!`});
      notifiedGoals.push(g.id);
    });
    v4set("voki_notified_goals",notifiedGoals);
  }catch(e){}
}

/* ---------- 운동 마일리지 ---------- */
let mileage=v4get("voki_mileage",{workouts:[]});try{(mileage.workouts||[]).forEach(w=>{if(w&&typeof w.type==="string")w.type=w.type.replace(/F45|프사오/gi,"운동")})}catch(e){}
const MILE_STEPS=[[100,"가족 간식 파티 🍪"],[300,"공원 소풍 🌳"],[500,"작은 장난감 선물 🧸"],[1000,"가족 외식·특별 체험 🎉"]];
const mileageTotals=()=>{
  const f45pts=mileage.workouts.reduce((a,w)=>a+(+w.points||10),0);
  const lessonPts=lessonsCount()*5;
  return{f45pts,lessonPts,total:f45pts+lessonPts};
};
const mileageCard=document.createElement("details");mileageCard.className="card";mileageCard.id="mileageCard";mileageCard.open=true;
mileageCard.innerHTML=`<summary>🏃 가족 운동 마일리지</summary><div id="mileageBody"></div>
<h3 style="margin:12px 0 4px">운동 기록하기</h3>
<div class="v3form"><div class="cols">
<div><label>날짜</label><input id="milDate" type="date"></div>
<div><label>종류</label><select id="milType"><option>운동 수업</option><option>챌린지</option><option>러닝</option><option>기타 운동</option></select></div></div></div>
<div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn blue small" id="milAdd">+ 기록 (10 마일리지)</button><span class="mute" id="milMsg"></span></div>`;
const mileageChild=document.createElement("div");mileageChild.className="card";mileageChild.id="mileageChild";
function renderMileage(){
  const t=mileageTotals();
  const next=MILE_STEPS.find(s=>t.total<s[0]);
  const unlocked=MILE_STEPS.filter(s=>t.total>=s[0]);
  const html=`<p style="margin:6px 0">🏃 가족 마일리지 <b>${t.total}</b>점 <span class="mute">(운동 ${t.f45pts}점 · 아이 수업 ${t.lessonPts}점, 수업 1회=5점)</span></p>
  <div class="v3bar"><i style="width:${next?Math.min(100,Math.round(t.total/next[0]*100)):100}%"></i></div>
  <p class="mute" style="margin:4px 0">${next?`다음 보상까지 ${next[0]-t.total}점 · ${next[0]}점 달성 시 ${next[1]} 추천`:"모든 마일리지 보상을 열었어요! 👑"}</p>
  ${unlocked.length?`<p style="margin:4px 0">🎁 열린 가족 보상: ${unlocked.map(s=>`${s[0]}점 ${s[1]}`).join(" · ")}</p>`:""}`;
  const body=$("#mileageBody");
  if(body)body.innerHTML=html+(mileage.workouts.length?`<p class="mute" style="font-size:14px">최근 운동: ${mileage.workouts.slice(-5).reverse().map(w=>`${esc(w.date)} ${esc(w.type)} +${w.points}`).join("<br>")}</p>`:`<p class="mute">아직 운동 기록이 없어요. 운동한 날 기록해 보세요!</p>`);
  mileageChild.innerHTML=`<h3 style="margin:0">🏃 가족 마일리지</h3>${html}`;
  const dEl=mileageCard.querySelector("#milDate");if(dEl&&!dEl.value)dEl.value=today();
}
mileageCard.querySelector("#milAdd").onclick=()=>{
  const date=mileageCard.querySelector("#milDate").value||today();
  const type=mileageCard.querySelector("#milType").value;
  mileage.workouts.push({id:v4id(),date,type,points:10,at:Date.now()});
  v4set("voki_mileage",mileage);
  try{log("운동 마일리지",{note:date+" "+type+" +10"})}catch(e){}
  mileageCard.querySelector("#milMsg").textContent="기록했어요 +10점 🏃";
  renderMileage();
};

/* ---------- 배치 ---------- */
const bookBtn4=$("#bookBtn");
if(bookBtn4){
  bookBtn4.before(reminderBar);bookBtn4.before(chargeCele);bookBtn4.before(praiseChild);
  bookBtn4.before(charCard);bookBtn4.before(gentleCard);bookBtn4.before(mileageChild);
}
const pa4=$("#parentArea");
if(pa4){
  const rep4=$("#parentReport");
  const anchor=rep4||pa4.firstElementChild;
  const cards=[approvalCard,rankCard,chargeCard,traitsCard,praiseParent,mileageCard,watchCard];
  if(anchor){[...cards].reverse().forEach(c=>anchor.after(c))}
  else cards.forEach(c=>pa4.appendChild(c));
}
function renderV4(){
  try{renderCharPick()}catch(e){}try{renderTraits()}catch(e){}try{highlightScenarios()}catch(e){}
  try{renderCharge()}catch(e){}try{renderApproval()}catch(e){}try{renderRank()}catch(e){}
  try{renderGentle()}catch(e){}try{renderPraiseParent()}catch(e){}try{renderPraiseChild()}catch(e){}
  try{renderWatch()}catch(e){}try{renderReminder()}catch(e){}try{renderMileage()}catch(e){}
  try{renderChargeCelebrate()}catch(e){}try{applyCharTexts()}catch(e){}try{praiseInReport()}catch(e){}
  try{checkGoalNotify()}catch(e){}
}
renderV4();
let pa4WasHidden=true;
setInterval(()=>{
  try{
    const pa=$("#parentArea"),open=pa&&!pa.hidden;
    if(open&&pa4WasHidden)renderV4();
    pa4WasHidden=!open;
    if(!open){renderGentle();renderMileage();renderReminder();applyCharTexts();praiseInReport();checkGoalNotify()}
  }catch(e){}
},5000);
}catch(e){try{console.warn("보완 v4 오류",e)}catch(_){}}


