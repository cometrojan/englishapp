/* ================= 🏓 티키타카: 맞장구 → 한 줄 더 → 되묻기 =================
   묻는 말에 대답만 하는 게 아니라, 아이가 대화를 이어 가는 연습이에요.
   - 대화라서 "틀렸어요"가 없어요. 무슨 말이든 영어로 하면 보키가 받아 줘요.
   - 힌트가 점점 줄어요: 1번째는 문장 전체, 2번째는 첫 단어만, 3번째는 한국어 뜻만.
   - 조용하면 한 번만 더 기다리고, 그다음엔 보키가 대신 말해 주고 넘어가요. */
const TIKI_STEPS=[
 {k:"react",e:"👏",n:"맞장구",say:"보키 말에 맞장구쳐요!",tts:"보키 말에 맞장구쳐 봐요",coin:2,pop:"React!"},
 {k:"add",e:"➕",n:"한 줄 더",say:"내 얘기를 한 줄 더 해요!",tts:"이제 내 얘기를 한 줄 해 봐요",coin:3,pop:"One more!"},
 {k:"ask",e:"🏓",n:"되묻기",say:"보키에게 물어봐요!",tts:"이번에는 보키에게 물어봐요",coin:3,pop:"Bounce!"}];
const REACT_RE=/\b(me too|me neither|really|wow|cool|no way|yummy|nice|great|awesome|amazing|yay|yes|yeah|no|oh|okay|ok|sure|good|fun|cute|haha|hello|hi|happy|sorry|thank you|thanks|lucky|too bad|poor|i see|i know|i think so|true|sounds|let us go|same|perfect|not for me|big|aww)\b/;
const ASK_RE=/\b(how about you|what about you|and you)\b|^(so |and |but |oh |hey )?(what|who|where|when|why|which|whose|how|do|does|did|is|are|was|were|can|could|will|would|may|have)\b/;
let TK=null; // {t,round,step,tok,coins,bounce,lines,timer,stamped,hint}
const tikiAlive=tok=>!!TK&&TK.tok===tok;

/* 무슨 말이든 받아 주되, 그 칸에 맞는 말이면 good 이에요 */
function tikiJudge(kind,opts,voki,alts){
  // 보키 말을 따라 한 다음에 자기 말을 했으면, 자기 말만 봐요
  const V=norm(voki),own=a=>{const n=norm(a);return n.startsWith(V+" ")&&n.slice(V.length+1).split(" ").length>=2?n.slice(V.length+1):a};
  const list=alts.map(a=>own(String(a||"").trim())).filter(Boolean);if(!list.length)return {v:"none",text:"",show:""};
  // 보기 문장과 맞는 후보가 있으면 그 문장으로 보여 줘요
  for(const a of list)for(const [en] of opts){const it={id:"tk",exact:true,model:()=>en};if(norm(a)===norm(en)||matchInfo(it,a).ok)return {v:"good",text:a,show:en}}
  const a=list[0],n=norm(a),w=n.split(" ").filter(Boolean);
  if(w.length>=3&&overlap(voki,a)>=0.8)return {v:"echo",text:a,show:""}; // 보키 말을 그대로 따라 했어요
  const hit=x=>kind==="react"?REACT_RE.test(norm(x)):kind==="ask"?ASK_RE.test(norm(x)):norm(x).split(" ").filter(Boolean).length>=2&&!ASK_RE.test(norm(x));
  const g=list.find(hit);if(g)return {v:"good",text:g,show:""}; // 보기에 없는 자기 말: 잘못 들었을 수도 있으니 글자는 보여 주지 않아요
  return {v:"close",text:a,show:""};
}
const tikiOpts=()=>{const r=TK.t.rounds[TK.round],k=TIKI_STEPS[TK.step].k;return k==="react"?r.r:k==="add"?r.a:[r.q]};

function renderTikiList(){
  const el=$("#tikiList");if(!el)return;const done=S.tiki||{};
  const cats=[...new Set(TIKI.map(t=>t.cat))];
  el.innerHTML=cats.map(c=>`<h3 class="tkcat">${esc(c)}</h3><div class="tkgrid">${TIKI.filter(t=>t.cat===c).map(t=>`<button class="tkcard" data-tk="${t.id}">${artImg("tiki."+t.id,"tkpic")||`<span class="e">${t.e}</span>`}<b>${esc(t.t)}</b><span class="mute">${esc(t.ko)}</span>${done[t.id]?`<span class="tkdone">✅ ${done[t.id]}번</span>`:""}</button>`).join("")}</div>`).join("");
}
function tikiStart(t){
  if(G||TK)return;stopSay();ding(1);
  TK={t,round:0,step:0,tok:1,coins:0,bounce:0,lines:[],hint:false,last:Date.now(),t0:Date.now(),stamped:false};
  TK.timer=setInterval(()=>{if(!TK)return;const n=Date.now(),dt=Math.min(6,(n-TK.last)/1000);TK.last=n;if(!document.hidden&&studyTime(dt)){TK.stamped=true;coinPop(20,"Stamp! ⚡")}},5000);
  log("시작",{mode:"티키타카:"+t.t});
  $("#tkTitle").textContent=t.e+" "+t.t;$("#tkKo").textContent=t.ko;$("#tkChat").innerHTML="";$("#tkCoins").textContent="0";
  $("#tiki").classList.remove("over");$("#tkMic").hidden=true;$("#tkEnd").hidden=true;$("#tkTalk").hidden=false;show("tiki");
  tikiVoki(TK.t.rounds[0].v).then(tok=>{if(tok)tikiStep()});
}
function tikiBubble(who,en,ko){
  const d=document.createElement("div");d.className="tkb "+who;
  d.innerHTML=`<div class="en">${esc(en)}</div>${ko?`<div class="ko">${esc(ko)}</div>`:""}`;
  if(who==="voki"){d.title="눌러서 다시 듣기";d.onclick=()=>{if(TK&&!TK.busy)say(en,0.8)}}
  const c=$("#tkChat");c.appendChild(d);c.scrollTo({top:c.scrollHeight,behavior:"smooth"});
}
async function tikiVoki([en,ko]){
  const tok=++TK.tok;TK.busy=true;TK.voki=en;$("#tkOpts").innerHTML="";tikiState("보키가 말해요 👂","wait");tikiRail(-1);
  tikiBubble("voki",en,ko);await say(en,0.82);
  if(!tikiAlive(tok))return 0;TK.busy=false;await sleep(250);return tikiAlive(tok)?tok:0;
}
function tikiRail(i){document.querySelectorAll("#tkRail .tks").forEach((e,k)=>{e.classList.toggle("now",k===i);e.classList.toggle("ok",i>=0&&k<i)});
  $("#tkRound").textContent=(TK.round+1)+" / "+TK.t.rounds.length}
function tikiState(t,cls=""){const e=$("#tkState");e.textContent=t;e.className="tkstate "+cls}
function tikiDrawOpts(){
  const lv=TK.hint?0:TK.round;
  $("#tkOpts").innerHTML=tikiOpts().map(([en,ko],i)=>`<button class="tkopt" data-i="${i}">${lv<2?`<b>${esc(lv===0?en:en.split(" ").length>1?en.split(" ")[0]+" …":en.charAt(0)+"…")}</b>`:""}<span>${esc(ko)}</span></button>`).join("");
  $("#tkHint").hidden=lv===0;
}
async function tikiStep(retry){
  if(!TK)return;const tok=++TK.tok,st=TIKI_STEPS[TK.step];if(!retry)TK.hint=false;TK.miss=retry?1:0;
  tikiRail(TK.step);$("#tkAsk").textContent=st.e+" "+st.say;tikiDrawOpts();
  if(TK.round===0&&!retry){tikiState("잘 들어 봐요 👂","wait");await say(st.tts,1,"ko-KR");if(!tikiAlive(tok))return}
  await sleep(Math.max(200,(+S.set.wait||0)*600));if(tikiAlive(tok))tikiListen(tok);
}
async function tikiListen(tok){
  const st=TIKI_STEPS[TK.step],opts=tikiOpts(),t0=Date.now();stopSay();TK.busy=true;
  tikiState("준비 중…","wait");robots(r=>r.classList.add("listen"));
  micUI={ready(){tikiState("🎤 지금 말해요!","now")},heard(){tikiState("🎤 듣고 있어요…","now")}};
  const r=await listen(t=>{const j=tikiJudge(st.k,opts,TK?TK.voki:"",[t]);return j.v==="good"&&opts.some(([en])=>en===j.show)},"",{live:()=>tikiAlive(tok),endWord:true});
  if(!tikiAlive(tok))return;micUI=null;robots(r=>r.classList.remove("listen"));TK.busy=false;
  const j=tikiJudge(st.k,opts,TK.voki,r.alts);
  log("티키타카",{id:TK.t.id+(TK.round+1),step:st.k,q:TK.voki,heard:r.alts[0]||"",alts:r.alts,used:j.text,v:j.v,err:r.err,ms:Date.now()-t0,note:TK.hint?"힌트 봄":""});
  const em=errMsg(r.err||"");
  if(j.v==="none"&&em){tikiState(em,"warn");$("#tkMic").hidden=false;return}
  if((j.v==="none"||j.v==="echo")&&!TK.miss){
    TK.hint=true;tikiState(j.v==="echo"?"보키 말을 따라 했어요! 이번엔 내 말을 해요 🙂":"괜찮아, 천천히 해 봐 🙂","warn");
    await sleep(1300);if(tikiAlive(tok))tikiStep(true);return}
  if(j.v==="none"||j.v==="echo"){ // 두 번째도 조용하면 보키가 대신 말해 주고 넘어가요
    const [en,ko]=opts[0];tikiBubble("me help",en,ko);TK.lines.push([en,ko]);tikiState("이렇게 말하면 돼요 👂","wait");await say(en,0.75);if(tikiAlive(tok))tikiNext();return}
  if(j.v==="good"){const o=opts.find(([en])=>en===j.show),n=st.coin+(TK.round>0&&!TK.hint?1:0);
    o?tikiBubble("me",o[0],o[1]):tikiBubble("me","⭐ 내 말로 말했어요!","");if(o)TK.lines.push(o);TK.coins+=n;earn(n);coinPop(n,st.pop);if(st.k==="ask")TK.bounce++;tikiState("좋아요! 👍","ok")}
  else{ // 영어로 말하긴 했는데 다른 말이에요: 받아 주고, 이 칸에 맞는 말을 들려줘요
    const [en,ko]=opts[0];TK.coins+=1;earn(1);coinPop(1,"Nice try!");tikiBubble("me help",en,ko);TK.lines.push([en,ko]);tikiState("좋아! 이렇게도 말할 수 있어 👂","ok");await say(en,0.8);if(!tikiAlive(tok))return}
  $("#tkCoins").textContent=TK.coins;await sleep(700);if(tikiAlive(tok))tikiNext();
}
async function tikiNext(){
  if(TK.step<2){TK.step++;return tikiStep()}
  const r=TK.t.rounds[TK.round];try{transform()}catch(e){}
  if(!await tikiVoki(r.b))return;
  if(TK.round<TK.t.rounds.length-1){TK.round++;TK.step=0;if(await tikiVoki(TK.t.rounds[TK.round].v))tikiStep();return}
  tikiFinish();
}
function tikiStop(){if(!TK)return;clearInterval(TK.timer);TK=null;micUI=null;listenCancelled=true;if(stopCurrent)stopCurrent();stopSay();robots(r=>r.classList.remove("listen"));document.body.classList.remove("listening")}
function tikiFinish(){
  const k=TK;k.coins+=10;earn(10);if(studyTime(Math.min(6,(Date.now()-k.last)/1000)))k.stamped=true;
  if(!PTEST()){S.tiki=S.tiki||{};S.tiki[k.t.id]=(S.tiki[k.t.id]||0)+1;save()}
  log("티키타카 끝",{note:k.t.t+" · 되묻기 "+k.bounce+"번 · 코인 "+k.coins});tikiStop();
  const seen=new Set(),best=k.lines.filter(([en])=>!seen.has(en)&&seen.add(en)).filter(([en])=>en.split(" ").length>=3).slice(-3);
  $("#tkCoins").textContent=k.coins;$("#tiki").classList.add("over");$("#tkTalk").hidden=true;const e=$("#tkEnd");e.hidden=false;
  e.innerHTML=`<p class="big">Great talk! 🏓</p><p class="tksum">보키에게 <b>${k.bounce}번</b> 되물었어요 · <b>+${k.coins}</b> 🪙${k.stamped?" · 오늘 도장 쾅! ⚡":""}</p>
  <h3>오늘 쓴 문장</h3>${best.map(([en,ko])=>`<div class="tkline"><div><b>${esc(en)}</b><span class="mute">${esc(ko)}</span></div><button class="btn blue small" data-say="${esc(en)}">🔊</button><button class="btn ghost small" data-star="${esc(en)}" data-ko="${esc(ko)}" aria-label="문장책에 저장">⭐</button></div>`).join("")}
  <div class="row"><button class="btn blue" data-go="again">한 번 더!</button><button class="btn" data-go="list">다른 상황</button><button class="btn ghost" data-go="home">처음으로</button></div>`;
  e.dataset.t=k.t.id;ding(4);try{transform()}catch(x){}renderTikiList();
}
function tikiClose(){const was=!!TK;if(was)log("티키타카 그만",{note:TK.t.t+" "+(TK.round+1)+"번째"});tikiStop();renderTikiList();renderHome();window.__openHub("tiki")}

$("#tikiBtn").onclick=()=>{renderTikiList();window.__openHub("tiki")};
$("#tikiList").addEventListener("click",e=>{const b=e.target.closest("[data-tk]");if(b)tikiStart(TIKI.find(t=>t.id===b.dataset.tk))});
$("#tkBack").onclick=tikiClose;
$("#tkDone").onclick=doneTalking;
$("#tkHint").onclick=()=>{if(TK){TK.hint=true;tikiDrawOpts()}};
$("#tkMic").onclick=()=>{if(!TK||TK.busy)return;$("#tkMic").hidden=true;tikiListen(++TK.tok)};
// 보기 글자를 누르면 들려주고, 다시 들어요
$("#tkOpts").addEventListener("click",async e=>{const b=e.target.closest(".tkopt");if(!b||!TK)return;const [en]=tikiOpts()[+b.dataset.i],tok=++TK.tok;
  listenCancelled=true;if(stopCurrent)stopCurrent();micUI=null;TK.busy=false;TK.hint=true;tikiDrawOpts();tikiState("잘 듣고 말해 봐요 👂","wait");await sleep(150);if(!tikiAlive(tok))return;await say(en,0.75);await sleep(250);if(tikiAlive(tok))tikiListen(tok)});
$("#tkEnd").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.say)return say(b.dataset.say,0.8);
  if(b.dataset.star){starSentence(b.dataset.star,b.dataset.ko);b.textContent="⭐ 저장!";return}
  const t=TIKI.find(x=>x.id===$("#tkEnd").dataset.t);
  if(b.dataset.go==="again")tikiStart(t);else if(b.dataset.go==="list")tikiClose();else{renderHome();show("home")}});
