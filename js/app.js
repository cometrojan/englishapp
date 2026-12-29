/* ================= 웹앱 껍데기: 뒤로 가기 · 화면 켜 두기 · 오프라인 · 새 버전 ================= */
/* 말하는 화면에서는 태블릿 화면이 꺼지지 않게 해요 */
let wakeLock=null;
const AWAKE=["play","tiki","write","call","story","pronp"];
async function keepAwake(){
  const on=AWAKE.includes(document.body.dataset.screen)&&!document.hidden;
  try{
    if(on&&!wakeLock&&navigator.wakeLock){const w=await navigator.wakeLock.request("screen");wakeLock=w;w.addEventListener("release",()=>{if(wakeLock===w)wakeLock=null})}
    else if(!on&&wakeLock){const w=wakeLock;wakeLock=null;await w.release()}
  }catch(e){}
}
new MutationObserver(keepAwake).observe(document.body,{attributes:true,attributeFilter:["data-screen"]});

/* 다른 앱에 갔다 오면: 티키타카와 전화는 멈춰 두고 🎤를 누르면 이어서 해요 */
document.addEventListener("visibilitychange",()=>{keepAwake();if(!document.hidden)return;
  if(TK){TK.tok++;TK.busy=false;TK.last=Date.now();micUI=null;document.body.classList.remove("listening");tikiState("이어서 하려면 🎤를 눌러요","warn");$("#tkMic").hidden=false}});

/* 안드로이드 뒤로 가기: 어느 화면이든 홈으로 가고, 홈에서 누르면 크롬이 닫아요.
   크롬은 손을 댄 적 없는 페이지의 기록은 건너뛰어서, 화면을 처음 누를 때 한 칸을 만들어 둬요 */
const armBack=()=>{if(!history.state||!history.state.voki)try{history.pushState({voki:1},"")}catch(e){}};
document.addEventListener("pointerdown",armBack,true);
addEventListener("popstate",()=>{if(window.__popoBack())armBack();else history.back()});

/* 오프라인 실행과 새 버전 받기 */
if("serviceWorker" in navigator&&isSecureContext){let begun=false;const begin=()=>{if(begun)return;begun=true;
  const had=!!navigator.serviceWorker.controller; // 처음 설치할 때는 새로 고치지 않아요
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(e=>log("오프라인 준비 실패",{err:String(e.message||e)}));
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!had)return;pendingReload=true;if(document.body.dataset.screen==="home"&&$("#pinBox").hidden)location.reload()});
};
addEventListener("load",begin);setTimeout(begin,3000)} // 그림 하나가 늦어도 오프라인 저장은 시작해요
renderBoard();renderTikiList();renderWriteHub();try{sessionStorage.removeItem("vokiRetry")}catch(e){} // 끝까지 잘 열렸어요
