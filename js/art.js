/* ================= 🎨 그림 자리 (Gemini가 그린 그림) =================
   data/art.json 의 items 에 "자리": "img/파일" 을 한 줄 적으면 그림이 바뀌어요. 없으면 지금 모습 그대로예요.
   자리 이름: robot.* (로봇과 자동차, 예 robot.toki · robot.car_toki) · tile.* (홈 단추) · tiki.* (티키타카 상황) · pose.* (보키 동작) · bg.* (배경). 목록은 docs/그림-요청서-01.md */
let ART={};
const ART_TILE={"tile.lesson":"lessonBtn","tile.tiki":"tikiBtn","tile.write":"writeBtn","tile.battle":"startBtn","tile.talk":"talkBtn","tile.op":"opBtn","tile.story":"storyBtn","tile.call":"callBtn","tile.pron":"pronBtn","tile.book":"bookBtn","tile.review":"reviewBtn"};
const ART_CSS={"pose.listen":".robotslot .robot.k-toki.listen .bot{content:url(@)}","pose.talk":".robotslot .robot.k-toki.talk .bot{content:url(@)}","pose.win":"#result .robot.k-toki .bot{content:url(@)}",
 "bg.garage":".hleft,#play #playRobot,.tkside{background:#141b33 url(@) center/cover no-repeat!important}","bg.world":"body:not(.dark){background:#dcecff url(@) center/cover fixed no-repeat!important}"};
const artImg=(k,cls)=>ART[k]?`<img class="${cls}" src="${esc(ART[k])}" alt="">`:"";
function applyArt(){
  for(const k in ART_TILE){const b=document.getElementById(ART_TILE[k]);if(!b||!ART[k]||b.querySelector(".tic"))continue;
    const t=b.firstChild;if(t&&t.nodeType===3)t.data=t.data.replace(/^\s*[^\p{L}\p{N}]+/u,""); // 앞의 이모지 대신 그림
    b.insertAdjacentHTML("afterbegin",artImg(k,"tic"))}
}
fetch("data/art.json").then(r=>r.json()).then(j=>{ART=j.items||{};
  let bots=0;for(const k in ART)if(k.startsWith("robot.")&&ROBOT_IMG[k.slice(6)]){ROBOT_IMG[k.slice(6)]=ART[k];gearArt(ART[k]);bots++}
  if(bots&&!G&&!TK&&!WR){mountRobots();renderHome()}
  const s=document.createElement("style");s.textContent=Object.entries(ART_CSS).filter(([k])=>ART[k]).map(([k,c])=>c.replace("@",JSON.stringify(new URL(ART[k],document.baseURI).href))).join("\n");document.head.appendChild(s);
  applyArt();renderTikiList();renderWriteHub()}).catch(e=>log("그림 목록 오류",{err:String(e.message||e)}));
