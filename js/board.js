/* ================= 🏅 10칸 도장판과 선물 =================
   도장은 하루 5분 공부하면 저절로 찍혀요(손으로 못 찍어요). 10칸을 채우면 부모님이 정한 선물을 받아요. */
let BOARD=(()=>{try{return {gift:"",given:0,...JSON.parse(ls.get("voki_board")||"{}")}}catch(e){return {gift:"",given:0}}})();
const boardSave=()=>ls.set("voki_board",JSON.stringify(BOARD));
const boardNow=()=>{const n=Object.keys(S.stamps||{}).length;return {n,on:Math.max(0,Math.min(10,n-BOARD.given*10))}};
function renderBoard(){
  const {on}=boardNow(),full=on>=10;
  document.querySelectorAll(".stampboard").forEach(el=>{
    el.innerHTML=`<div class="sbhead"><b>도장판 ${on} / 10</b><span class="mute">${full?"🎉 다 모았어요! 부모님께 선물을 받아요":BOARD.gift?"🎁 "+esc(BOARD.gift):"하루 5분이면 도장 쾅!"}</span></div>
    <div class="sbrow">${[...Array(10)].map((_,i)=>`<i class="${i<on?"on":""}${i===on&&!S.stamps[today()]?" next":""}">${i<on?"":i+1}</i>`).join("")}</div>`;
    el.classList.toggle("full",full)});
  const p=$("#boardParent");if(p){$("#bdInfo").textContent=full?"도장 10개를 다 모았어요! 선물을 주고 아래 단추를 눌러 주세요.":`지금 ${on}개 모았어요. 지금까지 준 선물 ${BOARD.given}번.`;$("#bdGiven").hidden=!full;const i=$("#bdGift");if(document.activeElement!==i)i.value=BOARD.gift}
}
$("#bdSave").onclick=()=>{BOARD.gift=$("#bdGift").value.trim().slice(0,40);boardSave();renderBoard();$("#bdMsg").textContent="저장했어요 ✓"};
$("#bdGiven").onclick=()=>{if(boardNow().on<10)return;log("도장판 선물",{note:BOARD.gift||"선물"});BOARD.given++;boardSave();renderBoard();$("#bdMsg").textContent="새 도장판을 시작해요 ✓"};

/* ================= 📊 날짜별 리포트 (부모님) ================= */
let repDay=today();
const repDays=()=>[...new Set([...Object.keys(DAILY),...Object.keys(S.sec||{}),today()])].sort();
const pct=(a,b)=>b?Math.round(a/b*100)+"%":"–";
function repRow(d){const x=DAILY[d]||{};return {say:x.say||0,min:Math.floor((S.sec[d]||0)/60),
  flu:x.free?(x.words/x.free).toFixed(1)+"단어":"–",pron:pct(x.repOk,x.rep),talk:(x.react||0)+(x.add||0)+(x.ask||0),ask:x.ask||0,self:pct(x.self,x.ans),wr:(x.wW||0)+(x.wS||0),wT:`단어 ${x.wW||0} · 문장 ${x.wS||0}`,wR:pct(x.wOk,x.wTry)}}
const dayKo=d=>{const x=new Date(d+"T00:00:00");return `${x.getMonth()+1}월 ${x.getDate()}일 (${"일월화수목금토"[x.getDay()]})`};
function renderReport(){
  const el=$("#repBody");if(!el)return;const days=repDays();if(!days.includes(repDay))repDay=today();
  const i=days.indexOf(repDay),r=repRow(repDay);
  const hard=[...new Map(LOG.filter(e=>String(e.t||"").startsWith(repDay)&&!String(e.ev).startsWith("[")&&((e.ev==="대답"&&e.v!=="good"&&e.id&&BY[e.id])||(e.ev==="따라 말하기"&&e.v==="다시"&&e.heard))).map(e=>[e.id,e])).values()].slice(-6);
  el.innerHTML=`<div class="repnav"><button class="btn ghost small" data-d="${days[i-1]||""}" ${i>0?"":"disabled"} aria-label="이전 날짜">‹</button><b>${dayKo(repDay)}${repDay===today()?" · 오늘":""}</b><button class="btn ghost small" data-d="${days[i+1]||""}" ${i<days.length-1?"":"disabled"} aria-label="다음 날짜">›</button></div>
  <table class="reptable"><tbody>
  <tr><th>공부한 양</th><td><b>${r.min}분</b> · ${r.say}문장</td><td class="mute">하루 5분이면 도장</td></tr>
  <tr><th>길게 말하기</th><td><b>${r.flu}</b></td><td class="mute">한 번에 말한 단어 수 (평균)</td></tr>
  <tr><th>발음</th><td><b>${r.pron}</b></td><td class="mute">따라 말한 문장이 또렷하게 들린 비율</td></tr>
  <tr><th>대화 이어가기</th><td><b>되묻기 ${r.ask}번</b></td><td class="mute">티키타카에서 이어 간 말 ${r.talk}번</td></tr>
  <tr><th>스스로 말하기</th><td><b>${r.self}</b></td><td class="mute">도움 없이 바로 맞힌 비율</td></tr>
  <tr><th>쓰기</th><td><b>${r.wT}</b></td><td class="mute">안 보고 한 번에 맞게 쓴 비율 ${r.wR}</td></tr></tbody></table>
  ${hard.length?`<h3>이 날 어려웠던 문장</h3><ul class="list">${hard.map(e=>{const m=BY[e.id]?BY[e.id].model():e.q;return `<li>${esc(m)} <button class="btn ghost small" data-say="${esc(m)}">🔊</button></li>`}).join("")}</ul>`:""}
  ${wrInkHtml(repDay)}
  <h3>최근 7일</h3><table class="reptable week"><thead><tr><th>날짜</th><th>시간</th><th>문장</th><th>발음</th><th>되묻기</th><th>스스로</th><th>쓰기</th></tr></thead><tbody>${days.slice(-7).reverse().map(d=>{const x=repRow(d);return `<tr data-d="${d}"${d===repDay?' class="on"':""}><td>${dayKo(d)}</td><td>${x.min}분</td><td>${x.say}</td><td>${x.pron}</td><td>${x.ask}</td><td>${x.self}</td><td>${x.wr}</td></tr>`}).join("")}</tbody></table>`;
}
$("#parentReport").addEventListener("click",e=>{const s=e.target.closest("[data-say]");if(s)return say(s.dataset.say,0.8);const b=e.target.closest("[data-d]");if(b&&b.dataset.d){repDay=b.dataset.d;renderReport()}});
