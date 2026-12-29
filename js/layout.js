/* ================= 홈 배치 =================
   홈에는 핵심만 둬요: 로봇 · 코인 · 연속 학습 · 도장판 · 오늘의 수업 · 티키타카 · 쓰기 · 놀이 타일.
   나머지는 묶음 화면(#hub)으로 들어가요. 가로 태블릿에서는 왼쪽 로봇, 오른쪽 메뉴로 나뉘어요. */
(function(){
const $i=id=>document.getElementById(id),home=$i("home");
const card=id=>{const e=$i(id);return e&&e.closest(".card")};
const el=(tag,cls,...kids)=>{const e=document.createElement(tag);e.className=cls;kids.filter(Boolean).forEach(k=>e.appendChild(k));return e};
const HUBS=[ // [이름, 그림, 제목, 들어갈 것, 홈에 타일로 보이는지]
 ["reward","🎁","목표·상점",["goalCard","f45Card","coinShopCard","mileageChild"],true],
 ["robot","🤖","로봇·친구",["gentleCard",card("hChars"),"charPickCard"],true],
 ["record","🏅","도장·메달",[card("hCal"),card("hStickers")],true],
 ["more","📚","더 배우기",["roadCard","phraseCard","scenarioCard"],true],
 ["tiki","🏓","티키타카",["tikiHow","tikiList"]],
 ["write","✏️","쓰기",["writeList"]],
 ["talk","💬","대화 놀이",["scenes"]],
 ["op","🚨","출동 미션",["ops"]],
 ["review","🔁","복습하기",["reviewCard"]],
 ["parent","⚙️","부모님 설정",["parentArea"]]];
const body=$i("hubBody"),groups={};
HUBS.forEach(([k,,,items])=>{const g=el("div","hubg g-"+k);g.hidden=true;
  items.forEach(x=>{const e=typeof x==="string"?$i(x):x;if(e)g.appendChild(e)});body.appendChild(g);groups[k]=g});
["scenes","ops","reviewCard"].forEach(id=>$i(id).hidden=false);

function openHub(k){try{renderHome()}catch(e){}const h=HUBS.find(x=>x[0]===k);$i("hubT").textContent=h[1]+" "+h[2];
  Object.entries(groups).forEach(([gk,g])=>g.hidden=gk!==k);if(k==="parent"){$i("parentArea").hidden=false;renderReport();renderBoard()}show("hub")}
window.__openHub=openHub;
$i("hubBack").onclick=()=>{$i("parentArea").hidden=true;renderHome();show("home")};
$i("talkBtn").onclick=()=>openHub("talk");
$i("opBtn").onclick=()=>openHub("op");
$i("reviewBtn").onclick=()=>{renderReview();openHub("review")};

const grid=el("div","homegrid",...["startBtn","talkBtn","opBtn","storyBtn","callBtn","pronBtn","bookBtn","reviewBtn"].map($i));
grid.querySelectorAll("small").forEach(s=>s.textContent=s.textContent.replace(/^\s*·\s*/,""));
const hubs=el("div","hubgrid");
HUBS.filter(h=>h[4]).forEach(([k,ic,t])=>{const b=el("button","hubtile");b.innerHTML=`<b>${ic}</b>${t}`;b.onclick=()=>openHub(k);hubs.appendChild(b)});
const board=el("div","stampboard");
const left=el("div","hleft",home.querySelector(".hero"),$i("homeBots"));
const right=el("div","hright",$i("profBar"),$i("warn"),$i("reminderBar"),$i("chargeCele"),$i("praiseChild"),
  el("div","hrow",card("hCoins"),$i("streakBar")),board,el("div","hrow big2",$i("lessonBtn"),$i("tikiBtn"),$i("writeBtn")),grid,hubs,
  el("div","hfoot",$i("diag"),$i("gear")));
home.append(left,right);
})();
