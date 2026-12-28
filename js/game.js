/* ================= 게임 진행 ================= */
const GAME_SEC=180;
let G=null;
function pickOrder(){
  const rank=it=>{const r=S.items[it.id];return !r?0:r.st==="good"?2:1};
  // 자주 틀리는 문장(틀린 적 있고 아직 2번 연속 못 맞힘)이 맨 앞에, 많이 틀린 것부터
  const weak=ITEMS.filter(it=>{const r=S.items[it.id];return r&&(r.miss||0)>0&&(r.ok||0)<2}).sort((a,b)=>(S.items[b.id].miss||0)-(S.items[a.id].miss||0)+Math.random()-.5);
  const W=new Set(weak.map(i=>i.id)),pool=ITEMS.filter(it=>!W.has(it.id));
  const rest=pool.slice(3).map(it=>({it,k:rank(it)*10+Math.random()*9})).sort((a,b)=>a.k-b.k).map(x=>x.it);
  const first=ITEMS.slice(0,3).filter(i=>!W.has(i.id));
  return [...weak,...first.filter(i=>rank(i)!==2),...rest,...first.filter(i=>rank(i)===2)];
}
/* 보키 변신 영상 (Gemini로 만든 영상) */
const INTRO_MP4=RES("media/intro.c6a97b5e.mp4");
let introSrc=null;
function introURL(){if(introSrc)return introSrc;return INTRO_MP4} // 처음 한 번 받아 두면 다음부터 바로 재생돼요
setTimeout(()=>{fetch(INTRO_MP4).then(r=>r.ok?r.blob():null).then(b=>{if(b&&b.size>1000)introSrc=URL.createObjectURL(b)}).catch(()=>{})},4000);
function setupIntro(){} // 변신 영상은 이제 보상으로만 나와요 (완주·새 로봇)
function playCut(text){
  return new Promise(res=>{
    const c=$("#cut"),v=$("#introCut");if(!v.src)v.src=introURL();$("#cut .cuttxt").textContent=text||"Transform! ⚡";
    let done=false;const fin=()=>{if(done)return;done=true;try{v.pause()}catch(e){}c.hidden=true;c.onclick=null;res()};
    c.hidden=false;c.onclick=fin;
    try{v.currentTime=0}catch(e){}
    v.onended=fin;const p=v.play();if(p&&p.catch)p.catch(()=>setTimeout(fin,300));
    setTimeout(fin,3800);
  });
}
let starting=false;
async function startGame(mode,scene){
  if(G||starting)return;
  realStart(mode,scene);
}
function realStart(mode,scene){
  ding(0);stopSay();applyLook();
  const td=today();
  G={mode,scene,order:mode!=="quick"?scene.turns.slice():pickOrder(),ko:0,boss:null,opDone:0,idx:-1,coins:0,known:[],practice:[],end:Date.now()+GAME_SEC*1000,timer:null,busy:false,phase:"",item:null,tries:0,miss:0,
     startTotal:S.total,startToday:S.days[td]||0,over:false,last:Date.now(),stamped:false,startStage:stageNow(),token:0,drilled:new Set()};
  log("시작",{mode:mode==="talk"?"대화:"+scene.title:mode==="op"?"출동:"+scene.title:"3분 보스"});
  save();show("play");$("#pCoins").textContent="0";setupBattle();
  G.timer=setInterval(tick,250);tick();
  nextItem();
}
function tick(){
  if(!G)return;
  const now=Date.now(),dt=Math.min(2,(now-G.last)/1000);G.last=now;
  if(!document.hidden&&!PTEST()){const td=today();S.sec[td]=(S.sec[td]||0)+dt;
    if(!S.stamps[td]&&S.sec[td]>=STAMP_SEC){S.stamps[td]=1;G.stamped=true;save();addCoins(20,"Stamp! ⚡")}
    if(Math.random()<0.1)save()}
  if(G.mode==="op"){$("#pTime").textContent="🚨 "+Math.max(1,G.idx+1)+" / "+G.order.length;$("#pTime").classList.remove("low");return}
  if(G.mode==="talk"){$("#pTime").textContent="💬 "+Math.max(1,G.idx+1)+" / "+G.order.length;$("#pTime").classList.remove("low");return}
  const left=Math.max(0,Math.ceil((G.end-now)/1000));
  $("#pTime").textContent="⏱ "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0");
  $("#pTime").classList.toggle("low",left<=20);
  if(left===0&&!G.over){G.over=true;$("#pTime").textContent="⏱ 마지막 문제!"}
}
/* ================= 보스 배틀 · 출동 미션 ================= */
const BOSSES=[{n:"SHADOW RED",img:"red",hp:150},{n:"SHADOW PURPLE",img:"purple",hp:170},{n:"SHADOW GREEN",img:"green",hp:190},{n:"DARK KING",img:"king",hp:220}];
function setupBattle(){
  document.body.classList.toggle("battle",G.mode!=="talk");
  $("#boss").hidden=G.mode!=="quick";$("#trackBox").hidden=G.mode!=="op";
  if(G.mode==="quick")nextBoss(true);
  if(G.mode==="op"){const op=G.scene;$("#trackStory").textContent=op.e+" "+op.story;$("#trackGoal").textContent=op.place;
    const car=$("#trackCar");car.src=ROBOT_IMG["car_"+curChar().id]||ROBOT_IMG.car_toki;car.style.left="2%"}
}
function nextBoss(first){
  const b=BOSSES[((S.games||0)+G.ko)%BOSSES.length];G.boss={...b,max:b.hp+G.ko*30,hp:b.hp+G.ko*30};
  $("#boss").classList.remove("ko","hurt");$("#bossImg").src=ROBOT_IMG[b.img];$("#bossName").textContent=b.n+(G.ko?" Lv."+(G.ko+1):"");drawBoss();
}
function drawBoss(){const b=G.boss;$("#bossHp").style.width=(b.hp/b.max*100)+"%";$("#bossHpT").textContent="HP "+b.hp}
function hit(n){
  if(!G||G.mode!=="quick"||!G.boss||G.boss.hp<=0)return;const b=G.boss,g=G;try{n+=Math.floor(robotStats().power/10)}catch(e){} // 로봇 POWER가 셀수록 공격이 세져요
  const from=$("#playRobot").getBoundingClientRect(),to=$("#bossImg").getBoundingClientRect();
  const z=document.createElement("div");z.className="bolt";z.textContent=n>=15?"⚡":"✨";document.body.appendChild(z);
  const x0=from.left+from.width/2-20,y0=from.top+from.height/2-20,x1=to.left+to.width/2-20,y1=to.top+to.height/2-20;
  z.animate([{transform:`translate(${x0}px,${y0}px) scale(.6)`},{transform:`translate(${x1}px,${y1}px) scale(1.4)`}],{duration:420,easing:"ease-in",fill:"forwards"}).onfinish=()=>{
    z.remove();if(G!==g)return;b.hp=Math.max(0,b.hp-n);drawBoss();ding(1);
    const d=document.createElement("div");d.className="dmg";d.textContent="-"+n;d.style.left=(to.left+to.width/2-20)+"px";d.style.top=(to.top-6)+"px";document.body.appendChild(d);setTimeout(()=>d.remove(),1000);
    const bx=$("#boss");bx.classList.remove("hurt");void bx.offsetWidth;
    if(b.hp>0){bx.classList.add("hurt");return}
    G.ko++;bx.classList.add("ko");addCoins(10,"Boss KO!");log("보스 격파",{note:b.n});
    $("#bossName").textContent="K.O.! 🏆";setTimeout(()=>{if(G===g)nextBoss()},1500);
  };
}
function advance(ok){
  if(!G||G.mode!=="op")return;G.opDone++;const car=$("#trackCar");
  car.style.left=(2+G.opDone/G.order.length*74)+"%";car.classList.remove("zoom");void car.offsetWidth;car.classList.add("zoom");
}
function addCoins(n,label){
  if(!G||n<=0)return;G.coins+=n;if(!PTEST()){S.total+=n;const td=today();S.days[td]=(S.days[td]||0)+n;save()}
  $("#pCoins").textContent=G.coins;
  coinPop(n,label);
}
function coinPop(n,label){
  const p=document.createElement("div");p.className="pop";p.textContent="+"+n+" 🪙"+(label?" "+label:"");document.body.appendChild(p);
  setTimeout(()=>p.remove(),1300);ding(n);
}
function record(item,st,said){
  if(PTEST()){if(st!=="good"&&G&&G.mode!=="op"&&!item.drill){G.reask=G.reask||{};const id=item.id;if((G.reask[id]||0)<2){G.reask[id]=(G.reask[id]||0)+1;const base=G.order.find(x=>x.id===id&&!x.again)||item;G.pend=G.pend||[];if(!G.pend.some(x=>x.it.id===id))G.pend.push({it:{...base,again:true},wait:2})}}return} // 테스트 모드: 다시 묻기만 하고 저장은 안 해요
  const r=S.items[item.id]||{st:"",said:"",n:0};
  r.n++;if(said)r.said=said;
  const rank={practice:1,close:2,good:3};
  if(!r.st||(rank[st]||0)>=(rank[r.st]||0))r.st=st;
  // 자주 틀리는 문장: 틀린 횟수(miss)와 연속으로 맞힌 횟수(ok)를 기억해요. 틀린 적 있으면 2번 연속 맞힐 때까지 계속 나와요
  if(st==="good")r.ok=(r.ok||0)+1;else{r.miss=(r.miss||0)+1;r.ok=0}
  S.items[item.id]=r;save();
  if(st!=="good"&&G&&G.mode!=="op"&&!item.drill){G.reask=G.reask||{};const id=item.id;if((G.reask[id]||0)<2){G.reask[id]=(G.reask[id]||0)+1; // 같은 판에서 조금 뒤에 다시 물어봐요
    const base=G.order.find(x=>x.id===id&&!x.again)||item;G.pend=G.pend||[];if(!G.pend.some(x=>x.it.id===id))G.pend.push({it:{...base,again:true},wait:2})}}
}
function setUI({mode,pic,q,sub="",hint="",said="",fb="",fbc="",help=true,next=false,stars=""}){
  $("#mode").textContent=mode;const isRep=mode==="이제 따라 말해요...";$(".bubble").classList.toggle("rep",isRep);$("#listenBtn").innerHTML=isRep?'<svg width="26" height="26" viewBox="0 0 24 24" style="vertical-align:-5px;margin-right:6px" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M17 2v4.5h-4.5"/></svg>다시하기':"🔊 다시 듣기";$("#repN").textContent="";$("#pic").textContent=pic;$("#q").textContent=q;$("#qko").textContent=sub;
  $("#ko").textContent=hint;$("#ko").hidden=true;$("#koBtn").hidden=!hint;$("#said").innerHTML=said;$("#saidKo").textContent="";
  $("#fb").textContent=fb;$("#fb").className="fb "+fbc;
  $("#helpBtn").hidden=!help;$("#nextBtn").hidden=!next;$("#stars").textContent=stars;
  try{const a=isAsk(),t=$("#askTag");t.hidden=!a;if(a)t.innerHTML=(/\?/.test(q)?"🙋 질문이에요! ":"🙋 ")+"따라 하지 말고 <b>대답</b>해요"}catch(e){}
}
function isAsk(){const it=G&&G.item;return !!(it&&G.phase==="answer"&&!it.mission&&!it.drill&&!it.rep&&!it.sayKo)}
function micIdle(msg){$("#mic").classList.remove("on");robots(r=>r.classList.remove("listen"));$("#micl").className=msg?"micl":"micl idle";$("#micl").textContent=msg||"↻ 눌러서 다시 말하기"}
const alive=tok=>G&&G.token===tok;
async function nextItem(){
  if(!G)return;
  const prev=G.item;
  if(!G.over&&prev&&!prev.drill&&G.mode==="quick"&&DRILLS[prev.id]&&!G.drilled.has(prev.id)){G.drilled.add(prev.id);G.order.splice(G.idx+1,0,...makeDrills(prev))}
  if(G.mode==="op"&&prev)advance();
  // 틀린 문장은 다른 문장 2개를 지나면 다시 나와요 (바꿔 말하기 중에는 끼어들지 않아요)
  if(G.pend&&G.pend.length&&prev){if(!prev.drill)G.pend.forEach(x=>x.wait--);const nx=G.order[G.idx+1];const due=G.pend.findIndex(x=>x.wait<=0&&x.it.id!==prev.id);
    if(due>=0&&!(nx&&nx.drill)){G.order.splice(G.idx+1,0,G.pend.splice(due,1)[0].it)}}
  if(G.over||G.idx>=G.order.length-1){if(G.mode==="op"&&prev)await sleep(1100);return finish(G.mode!=="quick"||G.over)}
  G.idx++;const it=G.order[G.idx];G.item=it;G.phase="answer";document.body.classList.remove("rep");G.tries=0;G.att=0;G.miss=0;G.busy=false;const tok=++G.token;tick();
  setUI({mode:(it.again?"🔁 한 번 더! ":"")+(it.drill?"🔁 바꿔 말하기 "+it.n+"/"+it.of+" · 영어로!":G.mode==="op"?"🚨 출동 미션 "+(G.idx+1)+"/"+G.order.length:it.mission?"🎯 영어로 말해 봐요!":G.mode==="talk"?"대화 놀이 · "+RNAME():RNAME()+"의 질문"),
    pic:it.pic,q:it.mission?it.q:capFix(it.q),sub:it.mission?"":capKo(it.ko),hint:it.mission?it.ko:""});
  if(it.rep)return goRepeat("잘 듣고 따라 말해요 👂");
  micIdle(RJ("이","가")+" 말하는 중…");
  await sayItem();
  if(alive(tok))autoListen(tok);
}
function sayItem(){const it=G&&G.item;if(!it)return Promise.resolve();
  if(G.phase==="repeat")return say(it.model(),0.8);
  if(it.sayKo)return say(it.sayKo,1,"ko-KR");
  return it.mission?say(it.q,1,"ko-KR"):say(it.q);}
async function autoListen(tok,delay){
  await sleep(delay??Math.max(0,(+S.set.wait||0)*1000));
  if(!alive(tok)||G.busy)return;
  runListen(tok);
}
// 따라 말하기 문장을 단어별 글자로 나눠요. 각 글자가 어떤 정답 단어(번호)들로 이뤄졌는지 기억해요
function repSpans(it){const toks=it.model().trim().split(/\s+/);let k=0;
  return toks.map(t=>{const n=fixed(it,t).split(" ").filter(Boolean).length;const idx=[...Array(n).keys()].map(x=>x+k);k+=n;
    return `<span class="rw" data-i="${idx.join(",")}">${esc(t)}</span>`}).join(" ")}
const gotOf=(it,text)=>text?matchInfo(it,text).got:new Set();
const refLen=it=>fixed(it,it.model()).split(" ").filter(Boolean).length;
// "I'm eight years old"에서 앞의 I'm만 먹힌 경우("8 years old")는 통과해요
function subjOnlyMiss(it){const ref=fixed(it,it.model()).split(" ").filter(Boolean);if(ref.length<4)return false;const SUBJ=new Set(["i","am","he","she","it","is","we","you","they","are"]);
  for(let i=0;i<ref.length;i++)if(!G.repGot.has(i)&&!(i<2&&SUBJ.has(ref[i])))return false;return true}
function repAll(it,extra){const u=new Set([...G.repGot,...(extra||[])]);for(let i=0;i<refLen(it);i++)if(!u.has(i))return false;return true}
// 말한 단어를 파란색으로 칠해요. 한 번 파래진 단어는 계속 파란색이에요
function paintRep(extra,markMiss){if(!G||G.phase!=="repeat")return;const u=new Set([...G.repGot,...(extra||[])]);
  document.querySelectorAll("#q .rw").forEach(sp=>{const ids=sp.dataset.i?sp.dataset.i.split(",").map(Number):[];const on=ids.length>0&&ids.every(i=>u.has(i));
    sp.classList.toggle("on",on);sp.classList.toggle("miss",!!markMiss&&!on)})}
function goRepeat(intro,saidHtml){
  const it=G.item,m=it.model();G.phase="repeat";G.tries=0;G.miss=0;G.busy=false;const tok=++G.token;
  setUI({mode:"이제 따라 말해요...",pic:it.pic,q:m,sub:mkOf(it),said:"",fb:intro,fbc:"warn",help:false});
  G.repGot=new Set();$("#q").innerHTML=repSpans(it);document.body.classList.add("rep");$("#repN").textContent=it.rep?"1/2":"";
  micIdle("잘 듣고 따라 말해요");
  setTimeout(async()=>{if(!alive(tok))return;await say(m,0.8);if(alive(tok))autoListen(tok,300)},1200);
}
async function runListen(tok){
  if(!G||G.busy)return;
  G.busy=true;stopSay();
  $("#mic").classList.add("on");robots(r=>r.classList.add("listen"));$("#micl").className="micl";$("#micl").textContent="준비 중…";
  $("#stars").textContent="";
  try{
    if(G.phase==="answer")await doAnswer(tok);
    else if(G.phase==="repeat")await doRepeat(tok);
  }catch(e){
    log("오류",{id:G&&G.item&&G.item.id,err:String(e.message||e)});
    if(alive(tok)){$("#fb").className="fb bad";$("#fb").textContent="앗, 잘 안 됐어요. '다시 말하기'를 눌러 봐요!"}
  }finally{if(G&&G.token===tok){G.busy=false;micIdle(G.phase==="done"?" ":undefined)}}
}
function errMsg(err){
  if(/not-allowed|service-not-allowed|permission/i.test(err))return "마이크를 허용해 주세요 (주소창 왼쪽 아이콘 → 권한 → 마이크)";
  if(/unavailable|nosr/.test(err))return "이 브라우저에는 음성 인식이 없어요. 크롬에서 열고 'Google' 앱을 업데이트해 주세요.";
  if(/network/.test(err))return "인터넷 연결을 확인해 주세요.";
  return "";
}
// 소리가 안 들렸을 때: 한 번은 자동으로 다시 듣고, 그다음엔 🎤 버튼을 기다려요
function handleSilence(tok,err){
  G.miss++;
  const m=errMsg(err||"");
  if(m){$("#fb").className="fb bad";$("#fb").textContent=m;return}
  if(G.miss<2){$("#fb").className="fb warn";$("#fb").textContent="잘 안 들렸어! 한 번 더 크게 말해 줘 📢";
    const t2=++G.token;G.busy=false;setTimeout(()=>{if(alive(t2))runListen(t2)},900)}
  else{$("#fb").className="fb warn";$("#fb").textContent="준비되면 '다시 말하기'를 눌러요"}
}
async function doAnswer(tok){
  const it=G.item,t0=Date.now();
  const r=await listen(t=>judge(it,stripEcho(it,t))==="good",it.model());
  if(!alive(tok))return;
  micIdle(" ");
  const clean=r.alts.map(a=>stripEcho(it,a)).filter(Boolean);
  if(r.alts.length&&!clean.length){log("질문 따라 함",{id:it.id,heard:r.alts[0]});G.busy=false;
    $("#fb").className="fb warn";$("#fb").textContent="질문을 따라 했어요! 🙋 이번엔 대답해요";
    const t2=++G.token;try{await say("따라 하지 말고, 대답해 봐요!",1,"ko-KR")}catch(e){}await sleep(400);if(alive(t2))autoListen(t2,300);return}
  const c=choose(it,clean);
  // 대답 대신 "I don't know" / "Can you say that again?"를 영어로 말해도 칭찬해요
  if(c.v!=="good"&&clean.length){const n=" "+norm(clean[0])+" ";
    if(/ (i do not know|i dunno|dunno|i do not understand) /.test(n)){log("영어로 모르겠어요",{id:it.id,heard:clean[0]});record(it,"practice","");addCoins(2,"Good English!");
      return goRepeat("좋아! 영어로 잘 말했어 👍 이제 같이 해 보자 👇")}
    if(/ (say that again|say it again|one more time|pardon|again please|repeat please) /.test(n)||n===" sorry "){log("다시 말해 달라고 함",{id:it.id,heard:clean[0]});addCoins(1,"Good English!");
      $("#fb").className="fb good";$("#fb").textContent="좋아! 다시 말해 줄게 👂";const t2=++G.token;G.busy=false;micIdle(" ");await sleep(600);if(!alive(t2))return;await sayItem();if(alive(t2))autoListen(t2,300);return}}
  log("대답",{mode:G.mode==="talk"?"대화":"3분",id:it.id,q:it.q,heard:r.alts[0]||"",alts:r.alts,used:c.text,v:c.v,err:r.err,ms:Date.now()-t0,note:r.parts>1?"이어 듣기 "+r.parts+"번":""});
  if(!c.text)return handleSilence(tok,r.err);
  G.miss=0;G.tries++;G.att=(G.att||0)+1;
  if(c.v==="good"){
    $("#said").innerHTML=(it.drill||it.exact)?targetHtml(it,c.text,true):colorize(it,c.text,true);
    $("#saidKo").textContent=it.drill?it.q:"";
    record(it,"good",c.text);if(!G.known.includes(it.id))G.known.push(it.id);addCoins(it.drill?3:5,it.drill?"Switch it!":"Perfect!");transform();hit(it.drill?15:25);
    $("#fb").className="fb good";$("#fb").textContent=[capFix("Perfect, Captain! 🎉"),"Wow, you said it! 🌟","You got it! Transform! ⚡"][Math.floor(Math.random()*3)];
    $("#helpBtn").hidden=true;G.phase="done";
    await say(["Great job, Captain!","Awesome!","Perfect!"][Math.floor(Math.random()*3)],0.95);
    await sleep(500);if(alive(tok))nextItem();
  }else if(c.v==="close"){
    const html=(it.drill||it.exact)?targetHtml(it,c.text):"";
    record(it,"close",c.text);addCoins(3,"Good!");
    goRepeat(html?"거의 맞았어! ✨ 이렇게 말해 볼까? 👇":"좋아요! ✨ 이번엔 이 문장을 끝까지 따라 말해 봐요 👇",html);
  }else{
    const html=(it.drill||it.exact)?targetHtml(it,c.text):"";
    record(it,"practice",c.text);addCoins(1,"Nice try!");hit(5);
    if(false){ // 사용자 규칙: 다시 말하기는 한 번만 (대답 1번 + 따라 말하기 1번)
      $("#said").innerHTML=html;$("#fb").className="fb warn";
      $("#fb").textContent=it.mission?"Thank you! 💡 힌트를 보고 한 번 더!":"Thank you! 질문을 다시 듣고 한 번 더!";
      if(it.mission)$("#ko").hidden=false;
      const t2=++G.token;G.busy=false;micIdle(" ");await sayItem();if(alive(t2))autoListen(t2,300);
    }else goRepeat("괜찮아! 같이 해 보자 👇",html);
  }
}
async function doRepeat(tok){
  const it=G.item,m=it.model(),t0=Date.now();let pass=false,stars="",html="",said="",usedAzure=false,score,wordsLog;
  if(S.set.key){
    try{const r=await listenAzure(m);usedAzure=true;said=r.text;score=r.score;
      wordsLog=r.words.map(w=>w.w+(w.t!=="None"?"("+w.t+")":"")).join(" ");
      gotOf(it,r.words.filter(w=>w.t==="None"||w.t==="Mispronunciation").map(w=>w.w).join(" ")).forEach(i=>G.repGot.add(i));
      pass=!!r.text&&repAll(it);
      stars=r.score>=85?"⭐⭐⭐":r.score>=65?"⭐⭐":"⭐";
    }catch(e){usedAzure=false;log("Azure 오류",{id:it.id,err:String(e.message||e)})}
  }
  if(!alive(tok))return;
  let alts=[],err="";
  if(!usedAzure){const r=await listen(t=>repAll(it,gotOf(it,t)),m);alts=r.alts;err=r.err;
    // 1순위 문장 + 한 단어만 다른 후보(He/She) 중에서 파란 단어가 가장 많아지는 걸 써요
    said=alts[0]||"";let best=gotOf(it,said);
    for(const a of alts.slice(1))if(oneWordApart(said,a)){const g=gotOf(it,a);if(g.size>best.size){best=g;said=a}}
    best.forEach(i=>G.repGot.add(i));pass=!!said&&(repAll(it)||subjOnlyMiss(it));
    if(!pass&&said&&refLen(it)<=2){const ref=fixed(it,m).split(" ").filter(Boolean),ws=new Set(alts.flatMap(a=>fixed(it,a).split(" ").filter(Boolean)));
      const near=w=>[...ws].some(h=>h===w||(ALIKE[w]||[]).includes(h)||lev(h,w)<=(w.length<=5?1:2)||(skel(h)&&skel(h)===skel(w)));
      if(ref.every(near)){ref.forEach((w,i)=>G.repGot.add(i));pass=true;log("비슷한 소리로 통과",{id:it.id,heard:alts.join(" / ")})}}
    stars=said?(pass?"⭐⭐⭐":""):""}
  paintRep([],!pass);
  if(!alive(tok))return;
  micIdle(" ");
  log("따라 말하기",{id:it.id,q:m,heard:usedAzure?said:(alts[0]||""),alts,used:said,v:pass?"통과":"다시",score,words:wordsLog,err,ms:Date.now()-t0,note:usedAzure?"Azure":"기본 인식"});
  if(!said)return handleSilence(tok,err);
  G.miss=0;
  $("#said").innerHTML="";$("#stars").textContent=stars;
  G.tries++;G.att=(G.att||0)+1;$("#repN").textContent=it.rep&&!pass&&G.att<2?"2/2":"";
  if(pass){
    addCoins(3,"Repeat!");transform();hit(15);if(!G.practice.includes(it.id)&&!G.known.includes(it.id))G.practice.push(it.id);
    $("#fb").className="fb good";$("#fb").textContent=capFix("Great job, Captain! 👍");G.phase="done";
    await say("Good job!",0.95);await sleep(500);if(alive(tok))nextItem();
  }else{
    addCoins(1,"Nice try!");hit(5);
    $("#fb").className="fb warn";
    if(G.att>=2){$("#fb").className="fb good";$("#fb").textContent="Good try! 잘했어, 다음 거 해 보자 👍";if(!G.practice.includes(it.id))G.practice.push(it.id);G.phase="done";
      await say("Good try!",0.95);await sleep(900);if(alive(tok))nextItem()}
    else{$("#fb").textContent="회색 글자를 다시 말해 봐요! 👂";
      const t2=++G.token;G.busy=false;micIdle(" ");await sleep(700);if(!alive(t2))return;await say(m,0.75);if(alive(t2))autoListen(t2,300)}
  }
}
function finish(done){
  if(!G)return;clearInterval(G.timer);stopSay();listenCancelled=true;if(stopCurrent)stopCurrent();
  const g=G;G.token++;
  const bonus=[];
  if(done){addCoins(10,"");bonus.push("Finish bonus +10")}
  if(done&&g.scene&&g.scene.onDone){const n=g.scene.onDone();if(n){addCoins(n,"");bonus.push(g.scene.title+" +"+n)}}
  if(g.stamped)bonus.push("Stamp bonus +20");
  if(g.ko)bonus.push("Boss KO ×"+g.ko+" (+"+g.ko*10+")");
  const td=today(),nowToday=S.days[td]||0;let chest=false;
  if(g.startToday<50&&nowToday>=50){addCoins(10,"");chest=true}
  if(!PTEST())S.games++;
  const newSt=[];for(let lv=level(g.startTotal)+1;lv<=level(S.total);lv++){const s=STICKERS[(lv-2)%STICKERS.length];newSt.push(lv);S.stickers.push(s)}
  const newChars=CHARS.filter(c=>c.need>g.startTotal&&c.need<=S.total&&!(S.got&&S.got[c.id])),newBg=BGS.filter(b=>b.need>g.startTotal&&b.need<=S.total);
  if(newChars.length){S.got=S.got||{};newChars.forEach(c=>S.got[c.id]=1);S.char=newChars[newChars.length-1].id;S.chAt=Date.now();mountRobots()} // 새 친구가 열리면 바로 그 친구로 바꿔 줘요
  save();applyLook();
  log("끝",{note:"코인 "+g.coins+" (누적 "+S.total+") · 혼자 말함 "+g.known.join(",")+" · 연습 "+g.practice.join(",")});
  $("#rTitle").textContent=done?(g.mode==="talk"?"Talk Time done! 🎉":g.mode==="op"?"Mission complete! 🚨":g.ko?"Boss defeated! 🏆":"3 minutes done! 🎉"):"Good job! 👏";
  $("#rCoins").textContent=g.coins;
  $("#rBonus").innerHTML=bonus.map(b=>"<li>"+esc(b)+"</li>").join("")||"<li>끝까지 하면 완주 보너스 +10!</li>";
  $("#rUnlockCard").hidden=!(newChars.length||newBg.length);
  $("#rUnlockT").textContent=[newChars.length?"New robot friend!":"",newBg.length?"New place: "+newBg.map(b=>b.n).join(", "):""].filter(Boolean).join(" ");
  const ru=$("#rUnlock");ru.innerHTML="";newChars.forEach(c=>ru.appendChild(charCard(c,{sel:true})));
  $("#rChestCard").hidden=!chest;
  const sec=S.sec[td]||0,k=stageNow();
  $("#rStampE").innerHTML=`<span class="sbig ${g.stamped?"slam":S.stamps[td]?"":"wait"}"></span>`;
  $("#rStampT").textContent=g.stamped?"Stamp! "+(stampStreak()>1?stampStreak()+" days in a row":"Day 1"):S.stamps[td]?"You got today's stamp ✅":"도장까지 "+Math.max(1,Math.ceil((STAMP_SEC-sec)/60))+"분 더! 한 판 더 할까?";
  $("#rStampBar").style.width=Math.min(100,sec/STAMP_SEC*100)+"%";
  $("#rGrowCard").hidden=!(k>g.startStage);$("#rGrowE").textContent=STAGES[k].e;$("#rGrowN").textContent=RNAME()+" · "+STAGES[k].n;
  $("#rStickerCard").hidden=!newSt.length;$("#rStickers").innerHTML=newSt.map(medalCard).join("");
  const li=id=>"<li>"+esc(BY[id].model())+' <button class="btn ghost small say" data-t="'+esc(BY[id].model())+'">🔊</button> <button class="btn ghost small star" data-en="'+esc(BY[id].model())+'" data-ko="'+esc(mkOf(BY[id]))+'" aria-label="문장책에 저장">⭐</button><div class="mute">'+esc(mkOf(BY[id]))+"</div></li>";
  $("#rKnown").innerHTML=g.known.map(li).join("")||'<li class="mute">다음엔 혼자 말해 보자!</li>';
  $("#rPractice").innerHTML=g.practice.filter(id=>!g.known.includes(id)).map(li).join("")||'<li class="mute">None</li>';
  if(done&&g.scene&&g.scene.usec){UDONE[g.scene.usec]=1;ls.set(UKEY,JSON.stringify(UDONE))}
  G=null;lastGame={mode:g.mode,scene:g.scene};document.body.classList.remove("battle","rep");
  const go=()=>{show("result");if(done){ding(4);transform()}};
  // 변신 영상은 보상: 3분 배틀·출동 미션을 끝까지 했거나 새 로봇이 열렸을 때만
  const reward=newChars.length?"New robot! 🤖":done&&g.mode==="op"?"Mission complete! 🚨":done&&g.mode==="quick"?(g.ko?"Boss defeated! 🏆":"Transform! ⚡"):"";
  if(reward)playCut(reward).then(go);else go();
}
let lastGame={mode:"quick"};

