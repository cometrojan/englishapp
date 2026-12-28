/* ================= 📞 전화 영어: 보키와 자유롭게 영어로 통화해요 (Claude API) =================
   부모님이 ⚙️ 설정에 Claude API 키를 넣어야 해요. 키는 이 기기에만 저장돼요(저장소에 안 올라가요).
   보내는 것: 아이 말을 글자로 바꾼 문장과 대화 기록(글자)만. 목소리 녹음은 보내지 않아요. */
const CK_KEY="popo_claude_key",CK_MODEL="popo_claude_model";
const CALL_SEC=180;
let CALL=null; // {tok,hist,t0,turns,coins,timer}
let anthropicClient=null;
async function claudeClient(){const key=localStorage.getItem(CK_KEY);if(!key)return null;
  if(!window.__Anthropic){const r=await fetch(RES("sdk/anthropic.5059bd96.js"));if(r.ok)(0,eval)(await r.text())} // 전화영어 때만 SDK를 받아요
  if(!window.__Anthropic)throw new Error("sdk");
  if(!anthropicClient||anthropicClient.__k!==key){anthropicClient=new window.__Anthropic({apiKey:key,dangerouslyAllowBrowser:true,maxRetries:1,timeout:30000});anthropicClient.__k=key}
  return anthropicClient}
function callSystem(){const p=voicePreset();return `You are Voki, a friendly transforming robot car and best friend. You are on a phone call with ${NAME()}, a ${AGE()}-year-old Korean child who is just starting to learn English.
Rules:
- Speak ONLY very easy English, like for a first grader: at most 3 very short sentences and about 18 words in total.
- Keep a back-and-forth chat, not an interview. Each time: first react to what the child just said in a few words (reuse the child's own words), then add one tiny thing about yourself, then ask exactly one simple question.
- If the child asks you something, like "How about you?", say you love the question, answer it, and keep going.
- Talk about fun, everyday things: their day, food, toys, robots, cars, animals, family, school, playing, the weekend.
- If the child's English has a mistake, do not say it is wrong. Say the correct sentence back naturally first (for example, child: "I go park yesterday." you: "Oh, you went to the park yesterday! Fun!"), then continue.
- If the child speaks Korean, says nothing clear, or seems stuck, help kindly: give them a short English sentence they can copy.
- Praise effort often (Great! Nice! Wow!). Be warm, playful and patient.
- Never ask for personal details such as address, phone number, school name or passwords. Never talk about scary, violent or grown-up topics.
- CHILD SAFETY (most important): Only age-appropriate, kind topics for an 8-10 year old. Never ask for or repeat personal information (real full name, address, phone, school, photos, location, passwords, family details). If the child shares personal information, do not repeat it; gently change the topic.
- If the child mentions anything scary, violent, sexual, romantic, dangerous, self-harm, bullying, secrets from adults, meeting strangers, or asks you to keep a secret, do not explore it. Kindly redirect to a safe fun topic and suggest telling a parent or trusted adult. Example: "Let's tell Mom or Dad about that. What is your favorite animal?"
- Never pretend to be a real person, never ask the child to meet, call, message, or send anything outside this app. Never give medical, legal, or safety instructions beyond "tell a parent or trusted adult."
- Keep language very simple, short, and encouraging. If unsure whether a topic is appropriate, choose a safe everyday topic instead.
- Do not use emojis, lists, or symbols; your words are read aloud.
After your English line, add one new line that starts with "KO:" and give a short Korean hint for the child: how they could answer, as one easy English example sentence. Example:
KO: 이렇게 대답해 봐: I like pizza.`}
function parseReply(t){const lines=String(t||"").split(/\n+/);let ko="";const en=[];
  for(const l of lines){const m=l.match(/^\s*KO\s*[:：]\s*(.*)$/i);if(m)ko=m[1].trim();else if(l.trim())en.push(l.trim())}
  return {en:en.join(" ").replace(/[*_#>`]/g,"").trim(),ko}}
async function askClaude(){const c=await claudeClient();
  const model=localStorage.getItem(CK_MODEL)||"claude-opus-5-5";
  const req={model,max_tokens:2000,system:callSystem(),messages:CALL.hist,output_config:{effort:"low"}};
  let r;
  if(model==="claude-opus-5-5")r=await c.beta.messages.create({...req,betas:["server-side-fallback-2026-07-01"],fallbacks:"default"});
  else r=await c.messages.create(req);
  if(r.stop_reason==="refusal")return {en:"Hmm, let's talk about something else! What is your favorite toy?",ko:"이렇게 대답해 봐: My favorite toy is a robot."};
  const text=(r.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("\n");
  CALL.hist.push({role:"assistant",content:text});
  return parseReply(text)}
function callUI(state,en,ko){$("#clState").textContent=state;if(en!==undefined)$("#cSub").textContent=en;if(ko!==undefined){$("#cHint").textContent=ko;$("#cHint").hidden=!ko||!CALL.showHint}}
function callTick(){if(!CALL)return;const s=Math.floor((Date.now()-CALL.t0)/1000);$("#cTime").textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
async function startCall(){
  const key=localStorage.getItem(CK_KEY);show("call");document.body.classList.add("calling");
  $("#cName").textContent="Voki";$("#cAva").innerHTML="";$("#cAva").appendChild(robotNode());
  $("#cNeedKey").hidden=!!key;$("#cMain").hidden=!key;if(!key)return;
  const first=!localStorage.getItem("popo_call_ok");$("#cPriv").hidden=!first;try{localStorage.setItem("popo_call_ok","1")}catch(e){}
  CALL={tok:Math.random(),hist:[],t0:Date.now(),turns:0,coins:0,silent:0,showHint:false,timer:setInterval(callTick,500)};const tok=CALL.tok;
  callUI("연결 중…","","");$("#cTime").textContent="0:00";$("#cRing").classList.add("ring");
  await sleep(1400);if(!CALL||CALL.tok!==tok)return;$("#cRing").classList.remove("ring");
  CALL.hist.push({role:"user",content:"(The child picked up the phone. Say hello and ask one easy question.)"});
  await callTurn(tok)}
async function callTurn(tok){
  try{
    callUI("보키가 생각 중…");
    const {en,ko}=await askClaude();if(!CALL||CALL.tok!==tok)return;
    callUI("보키가 말해요",en,ko);log("전화 보키",{note:en});
    $("#cAva").classList.add("talk");await say(en,0.85);$("#cAva").classList.remove("talk");if(!CALL||CALL.tok!==tok)return;
    if((Date.now()-CALL.t0)/1000>=CALL_SEC&&CALL.ending){return endCall(true)}
    return callListen(tok);
  }catch(e){callErr(tok,e)}}
async function callListen(tok){
  try{
    $("#cMic").hidden=true;callUI("준비 중…");
    micUI={ready(){callUI("지금 말해요! 🎤")},heard(){callUI("듣고 있어요…")}};
    const r=await listen(null,"",{live:()=>!!CALL&&CALL.tok===tok,endWord:true});micUI=null;if(!CALL||CALL.tok!==tok)return;
    const said=(r.alts&&r.alts[0]||"").trim();let content;
    if(!said){CALL.silent++;
      // 두 번 연속 조용하면 기다려요 (계속 부르지 않게). 🎤를 누르면 다시 들어요
      if(CALL.silent>=2){CALL.showHint=true;$("#cHint").hidden=!$("#cHint").textContent;callUI("준비되면 🎤를 눌러 말해요");$("#cMic").hidden=false;return}
      content="(The child was quiet. Help with a very short sentence they can say.)"}
    else{CALL.silent=0;CALL.turns++;content=said;log("전화 아이",{said});
      const n=said.split(/\s+/).length>=3?3:1;CALL.coins+=n;S.total+=n;const td=today();S.days[td]=(S.days[td]||0)+n;save();ding(1);$("#cCoins").textContent=CALL.coins;
      callUI("좋아요! 👍","")} // 잘못 들었을 수 있으니 들은 말은 기록에만 남겨요
    if((Date.now()-CALL.t0)/1000>=CALL_SEC){CALL.ending=true;content+="\n(Time is almost up. Answer briefly, then say a warm goodbye. Do not ask a question.)"}
    CALL.hist.push({role:"user",content});
    if(CALL.hist.length>40)CALL.hist.splice(0,CALL.hist.length-40);
    while(CALL.hist.length&&CALL.hist[0].role!=="user")CALL.hist.shift();
    return callTurn(tok);
  }catch(e){callErr(tok,e)}}
function callErr(tok,e){{if(!CALL||CALL.tok!==tok)return;const m=String(e&&(e.status||e.message)||e);log("전화 오류",{err:m});
    callUI(/401|authentication/i.test(m)?"⚠️ Claude API 키가 맞지 않아요 (⚙️ 설정 확인)":/429|rate/i.test(m)?"⚠️ 잠깐 쉬었다 다시 걸어요":/sdk/.test(m)?"⚠️ 앱을 다시 켜 주세요":"⚠️ 연결이 끊겼어요: "+m.slice(0,60))}}
function endCall(done){if(!CALL)return;const c=CALL;CALL=null;clearInterval(c.timer);listenCancelled=true;if(stopCurrent)stopCurrent();stopSay();
  document.body.classList.remove("calling");const sec=Math.round((Date.now()-c.t0)/1000),td=today();S.sec[td]=(S.sec[td]||0)+sec;
  if(c.turns>=5){S.total+=10;S.days[td]=(S.days[td]||0)+10;c.coins+=10}
  if(!S.stamps[td]&&S.sec[td]>=STAMP_SEC){S.stamps[td]=1;S.total+=20;S.days[td]=(S.days[td]||0)+20;c.coins+=20}
  save();log("전화 끝",{note:sec+"초 · "+c.turns+"번 말함 · +"+c.coins});
  $("#cMain").hidden=true;$("#cDone").hidden=false;$("#cDoneT").textContent=c.turns?`${Math.floor(sec/60)}분 ${sec%60}초 통화 · ${c.turns}번 말했어요 · +${c.coins} 🪙`:"다음엔 보키랑 꼭 이야기해요!";if(c.turns)ding(4)}
$("#callBtn").onclick=()=>{$("#cDone").hidden=true;startCall()};
$("#cEnd").onclick=()=>endCall(false);
$("#cMic").onclick=()=>{if(!CALL)return;CALL.silent=0;callListen(CALL.tok)};
$("#cHome").onclick=$("#cHome0").onclick=()=>{renderHome();show("home")};
$("#cAgain").onclick=()=>{$("#cDone").hidden=true;startCall()};
$("#cHintBtn").onclick=()=>{if(!CALL)return;CALL.showHint=!CALL.showHint;$("#cHint").hidden=!CALL.showHint||!$("#cHint").textContent;if(CALL.showHint&&$("#cHint").textContent)say($("#cHint").textContent.replace(/^[^A-Za-z]*/,""),0.75)};
$("#cSubBtn").onclick=()=>{$("#cSub").classList.toggle("off")};
// 설정: Claude API 키와 모델
$("#ckSave").onclick=()=>{const k=$("#ckKey").value.trim();try{if(k&&!k.startsWith("●"))localStorage.setItem(CK_KEY,k);if(!k)localStorage.removeItem(CK_KEY);localStorage.setItem(CK_MODEL,$("#ckModel").value)}catch(e){}anthropicClient=null;renderCallSet();$("#ckState").textContent="저장했어요 ✓"};
function renderCallSet(){const k=$("#ckKey");if(!k)return;k.value=localStorage.getItem(CK_KEY)?"●●●●●●●● (저장됨)":"";$("#ckModel").value=localStorage.getItem(CK_MODEL)||"claude-opus-5-5"}
renderCallSet();
