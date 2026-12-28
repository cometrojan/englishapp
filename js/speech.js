/* ================= 소리 ================= */
let actx=null;
function ding(n=1){
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running")actx.resume();
    for(let k=0;k<Math.min(n,4);k++){const t=actx.currentTime+k*0.09;
      [988,1319].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type="triangle";o.frequency.value=f;
        g.gain.setValueAtTime(0.0001,t+i*0.07);g.gain.exponentialRampToValueAtTime(0.25,t+i*0.07+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.07+0.25);
        o.connect(g).connect(actx.destination);o.start(t+i*0.07);o.stop(t+i*0.07+0.3)})}
  }catch(e){}
}
function beep(){
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime,o=actx.createOscillator(),g=actx.createGain();
    o.type="sine";o.frequency.setValueAtTime(660,t);o.frequency.linearRampToValueAtTime(990,t+0.12);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.2,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.2);
    o.connect(g).connect(actx.destination);o.start(t);o.stop(t+0.22)}catch(e){}
}
const ANDROID=/Android/i.test(navigator.userAgent);
let voice=null;
function pickVoice(){const vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
  voice=vs.find(v=>/en[-_]US/i.test(v.lang)&&/google|natural/i.test(v.name))||vs.find(v=>/en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function robots(fn){document.querySelectorAll(".robotslot .robot").forEach(fn)}
/* 기본 목소리 고르기: 기기의 영어 음성에 높낮이와 빠르기를 더해 만들어요. 프로필마다 따로 저장돼요 (S.set.voice) */
const VOICE_PRESETS=[
 {id:"default",e:"🤖",n:"기본 목소리",d:"지금까지 듣던 목소리",p:1.1,r:1},
 {id:"girl",e:"👧",n:"귀여운 여자아이",d:"밝고 높은 목소리",p:1.55,r:1.0},
 {id:"boy",e:"👦",n:"씩씩한 남자아이",d:"힘찬 소년 목소리",p:1.45,r:1.05},
 {id:"sister",e:"👩",n:"나긋한 누나",d:"부드럽고 차분하게",p:1.12,r:0.92},
 {id:"teacher",e:"👩‍🏫",n:"친절한 선생님",d:"또박또박 천천히",p:1.0,r:0.88},
 {id:"brother",e:"🧑",n:"든든한 형",d:"편안한 낮은 목소리",p:0.85,r:0.97},
 {id:"robot",e:"🦾",n:"로봇 보키",d:"묵직한 로봇 목소리",p:0.65,r:0.9}];
const voicePreset=()=>VOICE_PRESETS.find(v=>v.id===(S.set.voice||"default"))||VOICE_PRESETS[0];
function renderVoices(){const el=$("#vList");if(!el)return;const cur=voicePreset().id;
  el.innerHTML=VOICE_PRESETS.map(v=>`<button class="vchip${v.id===cur?" on":""}" data-v="${v.id}"><span class="e">${v.e}</span><b>${esc(v.n)}</b><span class="mute">${esc(v.d)}</span></button>`).join("");
  $("#vHint").textContent="누르면 바로 들어 보고 그 목소리로 바뀌어요. 지금 기기 음성: "+(voice?voice.name:"영어 음성을 찾지 못했어요")}
document.addEventListener("click",e=>{const b=e.target.closest("#vList [data-v]");if(!b)return;S.set.voice=b.dataset.v;save();renderVoices();log("목소리 선택",{note:b.dataset.v});
  stopSay();say("Hi, "+NAME()+"! Let's talk in English. You can do it!",0.85)});

let ttsSeq=0,ttsNow=null;
function speak(text,{lang="en-US",rate=1,pitch=1}={}){
  const ss=window.speechSynthesis,my=++ttsSeq;text=String(text);
  return new Promise(res=>{
    if(!ss)return res();
    let done=false,guard;const fin=()=>{if(!done){done=true;clearTimeout(guard);res()}};
    const u=new SpeechSynthesisUtterance(text);ttsNow=u; // 말하는 동안 지워지면 끝났다는 신호가 안 와요
    u.lang=lang;if(voice&&lang==="en-US")u.voice=voice;u.rate=rate;u.pitch=pitch;u.onend=fin;
    u.onerror=e=>{if(!/interrupted|canceled/.test(e.error||""))log("읽기 오류",{err:e.error||"?",note:text.slice(0,40)});fin()};
    guard=setTimeout(fin,Math.min(20000,3000+text.length*140/rate)); // 끝났다는 신호가 안 와도 멈추지 않게
    const go=()=>{if(my!==ttsSeq)return fin();try{ss.speak(u)}catch(e){fin()}};
    if(ss.speaking||ss.pending){ss.cancel();setTimeout(go,80)}else go(); // 끊자마자 바로 말하면 크롬이 새 말을 버릴 때가 있어요
  });
}
function say(text,rate=0.85,lang="en-US"){
  const en=lang==="en-US",vp=voicePreset();if(en)text=capFix(text);
  robots(r=>r.classList.add("talk"));
  return speak(text,{lang,rate:en?rate*vp.r:1,pitch:en?vp.p:1.1}).then(()=>robots(r=>r.classList.remove("talk")));
}
function stopSay(){ttsSeq++;robots(r=>r.classList.remove("talk"));try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}

/* ================= 음성 인식 (크롬) ================= */
const WSR=window.SpeechRecognition||window.webkitSpeechRecognition;
const SR_OK=!!WSR;
let stopCurrent=null,recLive=null;
// 티키타카·전화처럼 3분 게임이 아닌 화면은 여기에 자기 표시를 걸어 둬요 {ready(),heard(t)}
let micUI=null;
// 말하는 중에는 들린 단어를 보여주지 않아요 (잘못 들은 말이 아이를 헷갈리게 해요). 기록에만 남겨요
function onHeard(t){if(!t)return;if(micUI){micUI.heard(t);return}if(G&&G.phase==="repeat"&&G.item){paintRep(gotOf(G.item,t));return}$("#said").innerHTML=`<span class="w n">듣고 있어요…</span>`}
let quietReady=false;
// 안드로이드 크롬은 마이크를 켤 때 스스로 소리를 내서, 여기서는 따로 내지 않아요
function onReady(){document.body.classList.add("listening");if(micUI){micUI.ready();if(!quietReady&&!ANDROID)beep();return}
  $("#micl").className="micl now";if(quietReady){$("#micl").textContent="";return}$("#micl").textContent=(typeof isAsk==="function"&&isAsk())?"대답해요! 🙋":"지금 말해요!";if(!ANDROID)beep()}
/* 들린 조각을 한 문장으로 이어요. 안드로이드 크롬은 "I", "I like", "I like pizza"를 각각 다른 결과로 줄 때가 있어서,
   앞말로 시작하는 조각은 이어 붙이지 않고 바꿔요 */
function joinResults(results){
  let acc="",alts=[];
  for(const r of results){const a=[...r].map(x=>String(x.transcript||"").trim()).filter(Boolean);if(!a.length)continue;
    const A=norm(acc),B=norm(a[0]);
    if(!acc||(B+" ").startsWith(A+" ")){acc=a[0];alts=a}
    else if((" "+A+" ").includes(" "+B+" "))continue;
    else{alts=a.map(t=>acc+" "+t);acc=alts[0]}}
  return alts;
}
function listenOnce(idleMs){
  if(!WSR)return Promise.resolve({alts:[],err:"nosr"});
  return new Promise(async res=>{
    if(recLive){try{recLive.abort()}catch(e){}for(let i=0;i<16&&recLive;i++)await sleep(50)} // 앞의 인식기가 닫힌 뒤에 켜요
    const rec=new WSR();recLive=rec;rec.lang="en-US";rec.interimResults=true;rec.maxAlternatives=5;rec.continuous=false;
    let best=[],err="",idle=null,ready=false,ended=false;
    const end=()=>{if(ended)return;ended=true;clearTimeout(idle);clearTimeout(guard);if(recLive===rec){recLive=null;stopCurrent=null}res({alts:best,err:best.length?"":(err||"no-speech")})};
    const abort=()=>{try{rec.abort()}catch(e){}setTimeout(end,1200)};
    const guard=setTimeout(()=>{err=err||"timeout";abort()},20000);
    const go=()=>{if(ready||ended)return;ready=true;onReady();if(idleMs)idle=setTimeout(()=>{if(!best.length)abort()},idleMs)};
    stopCurrent=()=>{try{rec.stop()}catch(e){}setTimeout(end,1500)};
    rec.onaudiostart=go;rec.onstart=()=>setTimeout(go,500);
    rec.onresult=ev=>{const a=joinResults(ev.results);if(!a.length)return;clearTimeout(idle);best=a;onHeard(quietReady&&curAcc?curAcc+" "+a[0]:a[0])};
    rec.onerror=ev=>{err=ev.error||"error"};rec.onend=end;
    try{rec.start()}catch(e){err=String(e.message||e);end()}
  });
}
let curAcc="";
/* 아이가 말하다 멈춰도 바로 끊지 않아요: 문장이 다 안 끝났으면 '말할 시간'이 끝날 때까지 이어서 들어요 */
const listenMs=()=>Math.max(3,Math.min(20,+S.set.listen||10))*1000;
let listenCancelled=false;
// "다 말했어요" 단추: 지금까지 들은 말로 바로 넘어가요
function doneTalking(){listenCancelled=true;if(stopCurrent)stopCurrent()}
function mergeSeg(acc,seg,ref){
  if(!acc)return seg;const A=norm(acc),B=norm(seg);
  if(!B||(" "+A+" ").endsWith(" "+B+" "))return acc; // 같은 말이 또 들어왔어요
  const r=norm(ref||"").split(" ").filter(Boolean);
  if(r.length>=2&&(" "+B+" ").startsWith(" "+r.slice(0,2).join(" ")+" "))return seg; // 처음부터 다시 말했어요
  const a=A.split(" "),b=B.split(" ");for(let k=Math.min(a.length,b.length);k>=2;k--)if(a.slice(-k).join(" ")===b.slice(0,k).join(" "))return acc+" "+seg.split(/\s+/).slice(k).join(" ");
  return acc+" "+seg;
}
async function listenRetry(idleMs){
  // 인식기가 막 시작할 때 바로 끊기는 오류는 아이 몰래 다시 시도해요
  for(let k=0;;k++){const t=Date.now();const r=await listenOnce(idleMs);
    if(r.alts.length||k>=2||!/aborted|audio-capture|already started/.test(r.err||"")||Date.now()-t>1500||listenCancelled)return r;
    log("인식 재시도",{err:r.err});await sleep(400)}
}
// 아이가 "Done!"이나 "Your turn!"이라고 하면 다 말했다는 약속이에요
const END_WORD=/(^| )(i am done|i am finished|done|your turn)$/;
const cutEnd=t=>{const n=norm(t);return END_WORD.test(n)?n.replace(END_WORD,"").trim():t};
/* done(들은 말): 다 말했는지 / ref: 모범 문장 / live(): 아직 이 화면인지 / endWord: "Done!" 약속을 쓰는지 */
async function listen(done,ref,{live=()=>!!G,endWord=false}={}){
  const t0=Date.now();let acc="",alts=[],err="",tries=0;listenCancelled=false;quietReady=false;curAcc="";
  while(true){
    // 이미 말을 했으면, 이어서 말하는지 3초만 더 기다려요
    const r=await listenRetry(acc?3000:0);tries++;
    if(r.alts.length){const base=acc;alts=r.alts.map(a=>mergeSeg(base,a,ref));acc=alts[0];curAcc=acc;err=""}
    else if(!acc)err=r.err;
    if(listenCancelled||!live())break;
    if(r.err&&!/no-speech|timeout/.test(r.err)&&!r.alts.length)break; // 권한·네트워크 문제는 바로 멈춰요
    if(acc&&!r.alts.length)break; // 말한 뒤 3초 동안 조용하면 끝난 걸로 봐요
    if(acc&&endWord&&END_WORD.test(norm(acc))){alts=alts.map(cutEnd).filter(Boolean);break}
    if(acc&&done&&done(acc))break;
    if(Date.now()-t0>=listenMs()||tries>=8)break;
    quietReady=true;if(acc)onHeard(acc);
  }
  quietReady=false;document.body.classList.remove("listening");
  return {alts,err:alts.length?"":err,parts:tries};
}
let sdkP=null;
const loadSdk=()=>sdkP||(sdkP=new Promise((res,rej)=>{if(window.SpeechSDK)return res(window.SpeechSDK);
  const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.53.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js";
  s.onload=()=>res(window.SpeechSDK);s.onerror=()=>{sdkP=null;rej(new Error("sdk"))};document.head.appendChild(s)}));
async function listenAzure(reference){
  const sdk=await loadSdk();
  const cfg=sdk.SpeechConfig.fromSubscription(S.set.key,S.set.region||"eastus");cfg.speechRecognitionLanguage="en-US";
  cfg.setProperty(sdk.PropertyId.SpeechServiceConnection_InitialSilenceTimeoutMs,"10000");
  cfg.setProperty(sdk.PropertyId.Speech_SegmentationSilenceTimeoutMs,"2500");
  const audio=sdk.AudioConfig.fromDefaultMicrophoneInput();
  const pa=new sdk.PronunciationAssessmentConfig(reference,sdk.PronunciationAssessmentGradingSystem.HundredMark,sdk.PronunciationAssessmentGranularity.Word,true);
  const rec=new sdk.SpeechRecognizer(cfg,audio);pa.applyTo(rec);
  rec.sessionStarted=()=>onReady();
  rec.recognizing=(s,e)=>onHeard(e.result.text);
  return await new Promise((res,rej)=>rec.recognizeOnceAsync(r=>{
    rec.close();document.body.classList.remove("listening");
    if(r.reason===sdk.ResultReason.Canceled){const c=sdk.CancellationDetails.fromResult(r);return rej(new Error(c.errorDetails||"canceled"))}
    let j={};try{j=JSON.parse(r.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult)||"{}")}catch(e){}
    const nb=(j.NBest||[])[0]||{},p=nb.PronunciationAssessment||{};
    res({text:nb.Display||r.text||"",score:p.PronScore??p.AccuracyScore??0,comp:p.CompletenessScore??0,
      words:(nb.Words||[]).map(w=>({w:w.Word,t:(w.PronunciationAssessment||{}).ErrorType||"None"}))});
  },e=>{rec.close();document.body.classList.remove("listening");rej(new Error(String(e)))}));
}
