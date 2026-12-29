/* ================= ✏️ 쓰기: 단어와 문장을 손으로 써요 =================
   - 새 단어: 따라 쓰기(회색 밑글씨) → 안 보고 쓰기(소리와 뜻만). 아는 단어는 바로 안 보고 써요.
   - 문장: 처음엔 따라 쓰기, 다음 날엔 보고 쓰기, 그다음엔 안 보고 쓰기로 올라가요.
   - 다 쓰면 저절로 알아보고 넘어가요. 틀리면 고칠 글자만 주황색으로 알려 주고 한 번 더 써요. 그래도 어려우면 같이 따라 쓰고 넘어가요.
   - 무엇으로 잘못 읽었는지는 아이에게 보여 주지 않아요(기록에만 남겨요). */
const wrRec=()=>S.write=S.write||{},wrKey=en=>en.toLowerCase();
const wrVal=x=>typeof x==="function"?x():x;
const wrItem=([en,ko,pic],kind)=>{en=wrVal(en).replace(/[’‘]/g,"'");return {en,ko:wrVal(ko),pic:pic||"✏️",kind:kind||(en.includes(" ")||/[.?!]$/.test(en)?"sent":"word")}};
const wrFits=it=>Letters.canWrite(it.en)&&it.en.length<=34;
/* 교재 단어·문장과 내 문장책도 쓸 수 있어요 */
function wrGroups(){
  const g=[...WR_WORDS.map(x=>({...x,kind:"word",id:"w_"+x.id})),...WR_SENTS.map(x=>({...x,kind:"sent",id:"s_"+x.id}))];
  for(const u of UNITS){g.push({id:"uw"+u.n,kind:"word",book:1,e:u.e,t:"Unit "+u.n+" 단어",w:u.words||[]});g.push({id:"us"+u.n,kind:"sent",book:1,e:u.e,t:"Unit "+u.n+" 문장",w:[...(u.patterns||[]).flatMap(p=>p.ex),...(u.repeat||[])]})}
  let pb=[];try{pb=JSON.parse(localStorage.getItem("voki_phrasebook")||"[]")||[]}catch(e){}
  if(pb.length)g.push({id:"star",kind:"sent",book:1,e:"⭐",t:"내 문장책",w:pb.map(p=>[p.en,p.ko,"⭐"])});
  return g.map(x=>({...x,items:x.w.map(w=>wrItem(w,x.kind)).filter(wrFits)})).filter(x=>x.items.length)}
const wrStar=it=>{const r=wrRec()[wrKey(it.en)];return !!(r&&r.ok)};
const wrDue=it=>{const r=wrRec()[wrKey(it.en)];return !!(r&&r.due&&r.due<=today())};
const wrNew=it=>!wrRec()[wrKey(it.en)];
/* 오늘의 쓰기: 다시 볼 때가 된 것 먼저, 나머지는 쉬운 새 단어 + 문장 하나 */
function wrToday(){
  const g=wrGroups().filter(x=>!x.book),mix=k=>{const l=g.filter(x=>x.kind===k),o=[];for(let i=0;i<12;i++)for(const x of l)if(x.items[i])o.push(x.items[i]);return o};
  const pick=(l,n)=>{const due=l.filter(wrDue),fresh=l.filter(wrNew),rest=l.filter(x=>!wrDue(x)&&!wrNew(x)).sort((a,b)=>(wrRec()[wrKey(a.en)].at||0)-(wrRec()[wrKey(b.en)].at||0));return [...due.slice(0,Math.max(1,n-2)),...fresh,...due.slice(Math.max(1,n-2)),...rest].slice(0,n)};
  return [...pick(mix("word"),4),...pick(mix("sent"),1)]}
function wrPick(g){const n=g.kind==="word"?5:3,sc=it=>wrDue(it)?0:wrNew(it)?1:wrStar(it)?3:2;return g.items.map((it,i)=>({it,i,s:sc(it)})).sort((a,b)=>a.s-b.s||a.i-b.i).slice(0,n).map(x=>x.it)}

function renderWriteHub(){
  const el=$("#writeList");if(!el)return;const g=wrGroups(),t=wrToday(),card=x=>{const n=x.items.filter(wrStar).length;
    return `<button class="tkcard" data-wg="${esc(x.id)}">${artImg("write."+x.id.replace(/^[ws]_/,""),"tkpic")||`<span class="e">${x.e}</span>`}<b>${esc(x.t)}</b><span class="mute">${n>=x.items.length?"🏅 모두 썼어요!":n?`⭐ ${n} / ${x.items.length}`:x.kind==="word"?x.items.slice(0,2).map(w=>esc(w.en)).join(", ")+" …":esc(x.items[0].en)}</span></button>`};
  const sec=(h,l)=>l.length?`<h3 class="tkcat">${h}</h3><div class="tkgrid">${l.map(card).join("")}</div>`:"";
  el.innerHTML=`<button class="btn bigbtn wtoday" data-wg="today">✏️ 오늘의 쓰기<small>${t.filter(x=>x.kind==="word").map(x=>esc(x.en)).join(" · ")} · 문장 하나</small></button>
  <p class="mute wtip">S펜으로도, 손가락으로도 쓸 수 있어요.</p>`+sec("단어 쓰기",g.filter(x=>x.kind==="word"&&!x.book))+sec("문장 쓰기",g.filter(x=>x.kind==="sent"&&!x.book))+sec("내 교재와 문장책",g.filter(x=>x.book));
}

let WR=null,PAD=null; // WR: {list,i,mode,tries,helped,coins,tok,...}
const wrAlive=t=>!!WR&&WR.tok===t;
const wrState=(t,c="")=>{const e=$("#wrState");e.textContent=t;e.className="tkstate "+c};
function writeStart(list,src){
  if(G||TK||WR||!list.length)return;stopSay();ding(1);
  if(!PAD){PAD=new InkPad($("#wrPad"));PAD.onChange=()=>{if(WR)WR.dirty=true;wrBtns()}}
  WR={list,src,i:-1,tok:1,coins:0,done:[],last:Date.now(),stamped:false,dirty:false};
  WR.timer=setInterval(()=>{if(!WR)return;const n=Date.now(),dt=Math.min(6,(n-WR.last)/1000);WR.last=n;if(!document.hidden&&studyTime(dt)){WR.stamped=true;coinPop(20,"Stamp! ⚡")}},5000);
  WR.watch=setInterval(wrAuto,250);
  log("시작",{mode:"쓰기:"+(src.t||"오늘의 쓰기")});
  $("#wrTitle").textContent=(src.e||"✏️")+" "+(src.t||"오늘의 쓰기");$("#wrCoins").textContent="0";$("#wrEnd").hidden=true;$("#write").classList.remove("over");wrTool(false);show("write");wrNext()}
function wrNext(){
  if(!WR)return;WR.i++;if(WR.i>=WR.list.length)return wrFinish();
  const it=WR.list[WR.i],r=wrRec()[wrKey(it.en)];WR.helped=false;WR.tries=0;WR.ink="";
  WR.mode=it.kind==="word"?(r&&r.ok?"recall":"trace"):!r?"trace":(r.s||1)<2?"copy":"recall";
  WR.after=it.kind==="word"&&WR.mode==="trace"?"recall":"";
  $("#wrDots").innerHTML=WR.list.map((x,k)=>`<i class="${k<WR.i?"ok":k===WR.i?"now":""}">${k<WR.i?"✓":k+1}</i>`).join("");
  wrStep()}
const WR_MODE={trace:["✏️ 따라 쓰기","회색 글씨 위에 따라 써요"],copy:["👀 보고 쓰기","위 글씨를 보고 아래에 써요"],recall:["🧠 안 보고 쓰기","잘 듣고, 안 보고 써 봐요"]};
async function wrStep(){
  const it=WR.list[WR.i],tok=++WR.tok,m=WR.mode;WR.lock=false;WR.dirty=false;WR.t0=Date.now();
  $("#wrMode").textContent=WR_MODE[m][0];$("#wrMode").dataset.m=m;$("#wrPic").textContent=it.pic;$("#wrKo").textContent=it.ko;
  $("#wrModel").innerHTML=m==="recall"?"":inkSvg(it.en);$("#wrOrder").hidden=m!=="trace";$("#wrPeek").hidden=m!=="recall";
  wrState(WR.helped?"괜찮아, 같이 써 봐요 🙂":WR_MODE[m][1],"now");wrTool(false);
  PAD.set(it.en,{ghost:m==="trace"});PAD.on=true;wrBtns();
  if(m==="trace"&&!WR.helped)PAD.play();
  await say(it.en,it.kind==="word"?.75:.72);
  if(wrAlive(tok)&&m==="recall"&&!PAD.strokes.length&&!PAD.cur){await sleep(500);if(wrAlive(tok)&&!PAD.strokes.length&&!PAD.cur)await say(it.en,.65)}} // 받아쓰기는 두 번 들려줘요
function wrBtns(){const n=PAD?PAD.strokes.length:0;$("#wrUndo").disabled=$("#wrClear").disabled=$("#wrDone").disabled=!n||!!(WR&&WR.lock)}
function wrTool(er){if(PAD)PAD.erase=er;$("#wrErase").classList.toggle("on",er);$("#wrPad").classList.toggle("er",er)}
/* 다 쓰고 1.3초쯤 손을 떼고 있으면 저절로 봐요. 다 맞았을 때만 넘어가고, 아니면 조용히 기다려요 */
function wrAuto(){if(!WR||WR.lock||!WR.dirty||!PAD||PAD.cur||PAD.erase||Date.now()-PAD.last<1300)return;WR.dirty=false;
  try{const r=PAD.read(WR.mode==="trace");if(r.full)wrPass(r)}catch(e){log("쓰기 오류",{err:String(e.message||e)})}}
function wrCheck(){
  if(!WR||WR.lock||!PAD.strokes.length)return;let r;try{r=PAD.read(WR.mode==="trace")}catch(e){log("쓰기 오류",{err:String(e.message||e)});return wrGo("좋아요, 다음!",0)}
  r.ok?wrPass(r):wrFail(r)}
function wrLog(v,r){const it=WR.list[WR.i];log("쓰기",{id:WR.mode,q:it.en,v,ms:Date.now()-WR.t0,note:r?r.res.filter(x=>x.v!=="ok").map(x=>x.ch+(x.v==="miss"?" 빠짐":"→"+(x.best||"?"))).concat(r.extra.length?["더 쓴 획 "+r.extra.length]:[]).join(", "):"",...(v==="다시"?{ink:inkPack(PAD.units())}:{})})}
const WR_TIP={cap:"첫 글자는 크게 쓰면 더 멋져요!",space:"단어 사이는 조금 띄어 써요.",".":"끝에 마침표(.)도 콕 찍어 줘요.","?":"물어볼 때는 끝에 물음표(?)를 써요.","!":"끝에 느낌표(!)도 써 줘요."};
function wrPass(r){
  const it=WR.list[WR.i],m=WR.mode,clean=!WR.tries&&!WR.helped,base=it.kind==="word"?{trace:1,recall:3}[m]:{trace:3,copy:4,recall:5}[m],n=WR.helped?1:clean?base:Math.max(1,base-1);
  wrLog("맞음",r);wrLearn(r);WR.ink=inkPack(PAD.units());PAD.strokes.forEach(s=>s.c="#1d7f4f");PAD.paint();
  $("#wrModel").innerHTML=inkSvg(it.en);robots(x=>x.offsetParent&&x.animate([{transform:"none"},{transform:"translateY(-14px)"},{transform:"none"}],{duration:420}));
  WR.coins+=n;earn(n);coinPop(n,clean?"Perfect!":"Nice!");$("#wrCoins").textContent=WR.coins;
  wrSave(it,m,m==="recall"&&!WR.helped,clean);
  const tip=WR_TIP[r.tip];wrGo(tip?"좋아요! "+tip:clean&&m==="recall"?"안 보고 썼어요! 👏":"잘 썼어요! 👍",tip?2300:1100)}
async function wrGo(msg,ms){
  WR.lock=true;PAD.on=false;wrBtns();wrState(msg,"ok");const tok=++WR.tok,it=WR.list[WR.i];stopSay();
  await Promise.all([say(it.en,.85),sleep(ms)]);if(!wrAlive(tok))return;
  if(WR.after&&!WR.helped){WR.mode=WR.after;WR.after="";WR.tries=0;return wrStep()}
  WR.done.push({...it,ink:WR.ink});wrNext()}
function wrFail(r){
  const it=WR.list[WR.i];WR.tries++;wrLog("다시",r);
  if(WR.tries>=2||WR.helped){ // 두 번째도 어려우면: 안 보고 쓰기는 같이 따라 쓰고, 따라 쓰기는 다음으로 넘어가요
    if(WR.mode!=="trace"){WR.helped=true;WR.mode="trace";WR.tries=0;return wrStep()}
    WR.ink=inkPack(PAD.units());wrSave(it,"trace",false,false);if(!WR.helped){WR.coins+=1;earn(1);$("#wrCoins").textContent=WR.coins}
    WR.after="";return wrGo("좋아요, 끝까지 썼어요! 다음에 또 써 봐요 🙂",900)}
  // 고칠 글자만 주황색으로 보여 준 다음 지워 줘요
  const bad=new Set([...r.extra,...r.res.filter(x=>x.v==="no").flatMap(x=>x.st)]),miss=r.res.some(x=>x.v==="miss"&&!Letters.PUNCT.includes(x.ch));
  PAD.strokes.forEach((s,i)=>s.c=bad.has(i)?"#e07b00":"");PAD.paint();
  if(WR.mode==="recall")$("#wrModel").innerHTML=`<span class="wchips">${[...it.en].map((c,i)=>{if(c===" ")return '<i class="sp"></i>';const x=r.res.find(q=>q.i===i);return x.v==="ok"||Letters.PUNCT.includes(c)?`<i>${esc(c)}</i>`:'<i class="no">_</i>'}).join("")}</span>`;
  WR.lock=true;PAD.on=false;wrBtns();const tok=++WR.tok;stopSay();
  wrState(miss?"거의 다 왔어요! 빠진 글자가 있어요. 한 번 더 써 봐요":r.extra.length&&!r.res.some(x=>x.v==="no")?"거의 다 왔어요! 글자가 더 들어갔어요. 한 번 더 써 봐요":"거의 다 왔어요! 주황색 글자만 다시 써 봐요","warn");
  Promise.all([say(it.en,.65),sleep(1900)]).then(()=>{if(!wrAlive(tok))return;
    if(miss||r.extra.length||bad.size>=PAD.strokes.length)PAD.clear();else{PAD.strokes=PAD.strokes.filter((s,i)=>!bad.has(i));PAD.paint()}
    WR.lock=false;PAD.on=true;PAD.last=Date.now();WR.dirty=false;wrBtns()})}
/* 기록: s 문장 단계(1 따라 · 2 보고 · 3 안 보고), n 쓴 횟수, ok 안 보고 이어서 맞힌 횟수, due 다시 볼 날 */
function wrSave(it,m,solo,clean){
  dayStat(it.kind==="word"?{wW:m==="trace"&&WR.after?0:1}:{wS:1});if(m==="recall"||WR.helped)dayStat({wTry:1,wOk:solo&&clean?1:0});
  if(PTEST()||(m==="trace"&&WR.after))return;
  const k=wrKey(it.en),r=wrRec()[k]=wrRec()[k]||{n:0,ok:0,s:0},d=new Date();r.n++;r.at=Date.now();
  if(solo){r.ok=clean?r.ok+1:Math.max(1,r.ok);r.s=3}else if(WR.helped||m==="recall")r.ok=0;
  if(it.kind==="sent"&&!solo&&!WR.helped)r.s=Math.max(r.s||0,m==="copy"?2:1);
  d.setDate(d.getDate()+(solo&&clean?[1,3,7,14][Math.min(3,r.ok-1)]:1));r.due=dayStr(d);save()}
/* 아이 글씨 배우기: 받아 준 글자 가운데 조금 다르게 생긴 것을 기억해서, 다음에 더 잘 알아봐요 (이 기기에만 저장) */
const WINK="voki_ink",wrMine=()=>{try{return JSON.parse(ls.get(WINK)||"{}")||{}}catch(e){return {}}};
function wrLearn(r){
  if(PTEST())return;const m=wrMine(),u=PAD.units();let ch=false;
  for(const x of r.res){if(x.v!=="ok"||x.tied||!/[a-z]/i.test(x.ch)||!x.st.length||x.st.length>4||!(x.c>.08&&x.c<.24)||!(x.p>=.15))continue;
    const b=x.b,g=x.st.map(i=>Letters.resample(u[i],14).map(([a,y])=>[Math.round(a-b.x0),Math.round(y-b.y0)]));(m[x.ch]=m[x.ch]||[]).push(g);m[x.ch]=m[x.ch].slice(-3);ch=true}
  if(ch){ls.set(WINK,JSON.stringify(m));Letters.learnSet(m)}}
/* 부모 리포트용: 날짜마다 쓴 글씨를 7일치만 남겨요 (이 기기에만) */
const WDAY="voki_inkday",wrDays=()=>{try{return JSON.parse(ls.get(WDAY)||"{}")||{}}catch(e){return {}}};
function wrKeepInk(done){if(PTEST())return;const d=wrDays(),t=today();d[t]=[...(d[t]||[]),...done.filter(x=>x.ink).map(x=>[x.en,x.ink])].slice(-12);for(const k of Object.keys(d).sort().slice(0,-7))delete d[k];ls.set(WDAY,JSON.stringify(d))}
function wrInkHtml(day){const l=wrDays()[day]||[];return l.length?`<h3>이 날 쓴 글씨</h3><div class="wgal">${l.map(([en,i])=>`<div>${inkPic(i)}<span class="mute">${esc(en)}</span></div>`).join("")}</div>`:""}

function wrStop(){if(!WR)return;clearInterval(WR.timer);clearInterval(WR.watch);WR=null;if(PAD){PAD.on=false;PAD.stopDemo()}stopSay()}
function wrFinish(){
  const k=WR;k.coins+=5;earn(5);if(studyTime(Math.min(6,(Date.now()-k.last)/1000)))k.stamped=true;wrKeepInk(k.done);
  log("쓰기 끝",{note:(k.src.t||"오늘의 쓰기")+" · "+k.done.length+"개 · 코인 "+k.coins});wrStop();
  $("#wrCoins").textContent=k.coins;$("#write").classList.add("over");const e=$("#wrEnd");e.hidden=false;e._src=k.src;
  e.innerHTML=`<p class="big">Great writing! ✏️</p><p class="tksum">오늘 ${k.done.length}개를 썼어요 · <b>+${k.coins}</b> 🪙${k.stamped?" · 오늘 도장 쾅! ⚡":""}</p>
  <div class="wgal">${k.done.map(x=>`<button data-say="${esc(x.en)}">${inkPic(x.ink)}<span class="mute">🔊 ${esc(x.en)}</span></button>`).join("")}</div>
  <div class="row"><button class="btn blue" data-go="again">더 쓰기</button><button class="btn" data-go="list">다른 쓰기</button><button class="btn ghost" data-go="home">처음으로</button></div>`;
  ding(4);try{transform()}catch(x){}renderWriteHub()}
function writeClose(){if(WR)log("쓰기 그만",{note:(WR.i+1)+"번째"});if(WR&&WR.done.length)wrKeepInk(WR.done);wrStop();renderWriteHub();renderHome();window.__openHub("write")}
function writeOpen(id){const g=id==="today"?null:wrGroups().find(x=>x.id===id);if(id!=="today"&&!g)return;writeStart(g?wrPick(g):wrToday(),g?{id,e:g.e,t:g.t}:{id})}

$("#writeBtn").onclick=()=>{renderWriteHub();window.__openHub("write")};
$("#writeList").addEventListener("click",e=>{const b=e.target.closest("[data-wg]");if(b)writeOpen(b.dataset.wg)});
$("#wrBack").onclick=writeClose;
$("#wrDone").onclick=wrCheck;
$("#wrUndo").onclick=()=>{if(WR&&!WR.lock)PAD.undo()};
$("#wrClear").onclick=()=>{if(WR&&!WR.lock){PAD.clear();wrTool(false)}};
$("#wrErase").onclick=()=>{if(WR&&!WR.lock)wrTool(!PAD.erase)};
$("#wrHear").onclick=()=>{if(WR&&!WR.lock){stopSay();say(WR.list[WR.i].en,.65)}};
$("#wrOrder").onclick=()=>{if(WR&&!WR.lock)PAD.play()};
/* 잠깐 보기: 1.6초만 보여 줘요. 보고 쓰면 코인이 하나 적고, 다음 날 다시 나와요 */
$("#wrPeek").onclick=async()=>{if(!WR||WR.lock)return;const tok=WR.tok,b=$("#wrModel");WR.tries=Math.max(WR.tries,1);b.innerHTML=inkSvg(WR.list[WR.i].en);await sleep(1600);if(wrAlive(tok)&&!WR.lock&&WR.mode==="recall")b.innerHTML=""};
$("#wrEnd").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.say)return say(b.dataset.say,.8);
  if(b.dataset.go==="again")writeOpen($("#wrEnd")._src.id||"today");else if(b.dataset.go==="list")writeClose();else{renderHome();show("home")}});
/* 펜으로 쓰는 동안 손바닥이 단추를 누르지 않게 */
$("#write").addEventListener("click",e=>{if(e.pointerType==="touch"&&Date.now()-penAt<700){e.stopPropagation();e.preventDefault()}},true);
{const c=$("#penOnly");c.checked=penOnly();c.onchange=()=>{try{c.checked?localStorage.setItem("voki_penonly","1"):localStorage.removeItem("voki_penonly")}catch(e){}}}
Letters.learnSet(wrMine());
fetch("data/letters.json").then(r=>r.json()).then(j=>Letters.load(j)).catch(e=>log("글자 자료 오류",{err:String(e.message||e)})); // 못 받아도 모양 견주기로 채점해요
