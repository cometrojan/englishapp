/* ================= 👄 발음 코치: 한국 아이가 어려워하는 소리(th, f, v, r, l, z)를 입 모양 애니메이션으로 보여줘요 ================= */
const PRON={
 th:{re:/th/i,ko:"th 소리",tip:"혀끝을 윗니와 아랫니 사이로 살짝 내밀어요. 목은 울리지 않고 바람만 '스~' 내보내요.",no:"'ㅆ'·'ㄷ'처럼 혀를 입안에 숨기지 않아요!",
   t:{w:56,ou:13,od:16,tout:1,tip:0,buzz:0,air:1}},
 dh:{re:/th/i,ko:"th 소리 (울림)",tip:"혀끝을 윗니와 아랫니 사이로 살짝 내밀고, 목을 '웅~' 울리며 소리 내요.",no:"'ㄷ'처럼 혀를 입안에 숨기지 않아요!",
   t:{w:56,ou:13,od:16,tout:1,tip:0,buzz:1,air:0}},
 f:{re:/f|ph/i,ko:"f 소리",tip:"윗니로 아랫입술을 살짝 물어요. 그대로 바람을 '프~' 하고 불어요.",no:"'ㅍ'처럼 세게 터뜨리지 않아요! 바람이 길게 나와요.",
   t:{w:54,ou:16,od:-10,tout:0,tip:0,buzz:0,air:1}},
 v:{re:/v/i,ko:"v 소리",tip:"f처럼 윗니로 아랫입술을 물고, 목을 울리며 '브~' 소리를 내요. 입술이 간질간질해요!",no:"'ㅂ'처럼 입술을 닫았다 떼지 않아요!",
   t:{w:54,ou:16,od:-10,tout:0,tip:0,buzz:1,air:0}},
 r:{re:/(^|[^aeiou])r(?=[aeiouy])/i,ko:"r 소리",tip:"입술을 '우' 하고 동그랗게 모아요. 혀끝은 아무 데도 닿지 않게 뒤로 살짝 말아요.",no:"ㄹ 소리가 아니에요!",
   t:{w:34,ou:12,od:14,tout:0,tip:0,buzz:0,air:0}},
 l:{re:/^l|[bcfgkps]l(?=[aeiouy])(?!es?$)/i,ko:"l 소리",tip:"입을 벌리고 혀끝을 윗니 바로 뒤에 꾹 붙여요. 그다음 '을~라' 하고 떼요.",no:"혀끝이 윗니 뒤에 꼭 닿아야 해요!",
   t:{w:52,ou:17,od:24,tout:0,tip:1,buzz:0,air:0}},
 z:{re:/z/i,ko:"z 소리",tip:"이를 살짝 다물고 벌처럼 '즈즈즈~' 떨리는 소리를 내요.",no:"ㅈ 소리가 아니에요!",
   t:{w:60,ou:5,od:5,tout:0,tip:0,buzz:1,air:0,shut:1}}};
const PRON_N={w:58,ou:5,od:9,tout:0,tip:0,buzz:0,air:0,shut:0};
const PRON_DH=new Set(["this","that","these","those","they","them","their","there","then","than","mother","father","brother","other","another","weather","together","either","neither","without","smooth","breathe"]);
const PRON_SKIP=new Set(["the","with","of","if","for","from","all","will","really","please","are","or","your","for","her","girl","world"]);
// 문장에서 연습할 단어 고르기: 소리마다 가장 긴 단어 하나씩 (작은 단어 the, for 같은 건 빼요), 최대 2개
function pronFind(sentence,only){const ws=String(sentence).match(/[A-Za-z']+/g)||[],out=[];
  for(const k of Object.keys(PRON)){if(only&&!only.includes(k))continue;const c=ws.filter(w=>{const lw=w.toLowerCase();if(w.length<3||PRON_SKIP.has(lw)||!PRON[k].re.test(w))return false;
      if(k==="dh")return PRON_DH.has(lw);if(PRON_DH.has(lw))return k!=="th"&&PRON[k].re.test(w.replace(/th/ig,""));
      return !(k!=="th"&&/th/i.test(w)&&!PRON[k].re.test(w.replace(/th/ig,"")))});
    if(c.length)out.push({k,w:c.sort((a,b)=>b.length-a.length)[0]})}
  const pri=["th","f","v","r","z","l","dh"];return out.sort((a,b)=>pri.indexOf(a.k)-pri.indexOf(b.k)).slice(0,2)}
function pronMark(w,k){const m=w.match(PRON[k].re);if(!m)return esc(w);let i=m.index,len=m[0].length;
  if(k==="r"||k==="l"){const j=w.toLowerCase().indexOf(k,i);i=j;len=1}
  return esc(w.slice(0,i))+'<b class="pk">'+esc(w.slice(i,i+len))+'</b>'+esc(w.slice(i+len))}
function pronSvg(pre="pm"){return `<svg viewBox="0 0 240 170" class="mouth" aria-hidden="true">
<defs><clipPath id="pmClip"><path id="pmOpenC"/></clipPath>
<linearGradient id="pmLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e88a8a"/><stop offset="1" stop-color="#c95c66"/></linearGradient>
<linearGradient id="pmTongue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9fb0"/><stop offset="1" stop-color="#e46f86"/></linearGradient></defs>
<ellipse cx="120" cy="85" rx="112" ry="78" fill="#ffe3cf"/>
<path id="pmOpen" fill="#3b1622"/>
<g clip-path="url(#pmClip)"><ellipse id="pmTongueIn" cx="120" cy="112" rx="34" ry="20" fill="url(#pmTongue)"/>
 <ellipse id="pmTip" cx="120" cy="80" rx="15" ry="13" fill="url(#pmTongue)" stroke="#c9566e" stroke-width="1.5"/>
 <rect id="pmLowT" x="84" width="72" height="12" rx="3" fill="#fbfbf6" stroke="#d9d6c8"/></g>
<path id="pmLowLip" fill="url(#pmLip)"/>
<ellipse id="pmTongueOut" cx="120" cy="92" rx="30" ry="12" fill="url(#pmTongue)" stroke="#c9566e" stroke-width="1.5"/>
<rect id="pmUpT" x="82" width="76" height="17" rx="3" fill="#fffef9" stroke="#d9d6c8"/>
<path id="pmUpLip" fill="url(#pmLip)"/>
<g id="pmAir" stroke="#5b7cff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M120 100 q8 10 0 22"/><path d="M104 102 q-4 12 -14 18"/><path d="M136 102 q4 12 14 18"/></g>
<g id="pmBuzz" stroke="#ffb703" stroke-width="3" fill="none" stroke-linecap="round"><path d="M40 70 l8 6 -8 6 8 6 -8 6"/><path d="M200 70 l-8 6 8 6 -8 6 8 6"/></g>
</svg>`.replace(/pm([A-Z])/g,pre+"$1")}
function pronDraw(p,pre="pm"){const cx=120,cy=85,w=p.w,ou=p.ou,od=p.od,q=n=>n.toFixed(1),g=id=>document.getElementById(id.replace(/^pm/,pre));if(!g("pmOpen"))return;
  const open=`M${q(cx-w)} ${cy} Q${q(cx-w*.55)} ${q(cy-ou*1.25)} ${cx} ${q(cy-ou*1.15)} Q${q(cx+w*.55)} ${q(cy-ou*1.25)} ${q(cx+w)} ${cy} Q${q(cx+w*.5)} ${q(cy+od*1.35)} ${cx} ${q(cy+od*1.3)} Q${q(cx-w*.5)} ${q(cy+od*1.35)} ${q(cx-w)} ${cy}Z`;
  g("pmOpen").setAttribute("d",open);g("pmOpenC").setAttribute("d",open);
  const lt=13+(58-w)*.12;
  g("pmUpLip").setAttribute("d",`M${q(cx-w-6)} ${cy+1} Q${q(cx-w*.6)} ${q(cy-ou-lt*1.9)} ${q(cx-9)} ${q(cy-ou-lt*1.6)} Q${cx} ${q(cy-ou-lt*1.2)} ${q(cx+9)} ${q(cy-ou-lt*1.6)} Q${q(cx+w*.6)} ${q(cy-ou-lt*1.9)} ${q(cx+w+6)} ${cy+1} Q${q(cx+w*.55)} ${q(cy-ou*1.25)} ${cx} ${q(cy-ou*1.15)} Q${q(cx-w*.55)} ${q(cy-ou*1.25)} ${q(cx-w-6)} ${cy+1}Z`);
  g("pmLowLip").setAttribute("d",`M${q(cx-w-6)} ${cy+1} Q${q(cx-w*.5)} ${q(cy+od*1.35)} ${cx} ${q(cy+od*1.3)} Q${q(cx+w*.5)} ${q(cy+od*1.35)} ${q(cx+w+6)} ${cy+1} Q${q(cx+w*.5)} ${q(cy+Math.max(od,0)+lt*2.6)} ${cx} ${q(cy+Math.max(od,0)+lt*2.5)} Q${q(cx-w*.5)} ${q(cy+Math.max(od,0)+lt*2.6)} ${q(cx-w-6)} ${cy+1}Z`);
  const tw=Math.min(76,w*1.35),ut=g("pmUpT");ut.setAttribute("x",q(cx-tw/2));ut.setAttribute("width",q(tw));ut.setAttribute("y",q(cy-ou*1.15-4));
  ut.setAttribute("height",q(p.shut?ou*1.15+4:16));
  const lw=g("pmLowT");lw.setAttribute("x",q(cx-tw*.47));lw.setAttribute("width",q(tw*.94));lw.setAttribute("y",q(p.shut?cy:cy+od*1.3-10));lw.setAttribute("height",p.shut?q(od*1.3+2):"12");
  g("pmTongueIn").setAttribute("cy",q(cy+od*1.3+6));g("pmTongueOut").style.opacity=p.tout;g("pmTongueOut").setAttribute("cy",q(cy+6));
  g("pmTip").style.opacity=p.tip;g("pmTip").setAttribute("cy",q(cy-ou*1.15+20));
  g("pmAir").style.opacity=p.air;g("pmBuzz").style.opacity=p.buzz;
  g("pmBuzz").setAttribute("transform",p.buzz>0.5?`translate(${(Math.random()*2-1).toFixed(1)} 0)`:"");
  g("pmUpT").style.display=w<38?"none":"";g("pmLowT").style.display=w<38?"none":""}
const pronRafs={};
function pronAnim(k,ms=2600,pre="pm",stepId="pronStep"){cancelAnimationFrame(pronRafs[pre]);const T=PRON[k].t,t0=performance.now(),ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  const lerp=f=>{const o={};for(const key in PRON_N)o[key]=PRON_N[key]+((T[key]??PRON_N[key])-PRON_N[key])*f;return o};
  const step=now=>{const e=(now-t0)/ms;let f;if(e<.25)f=ease(e/.25);else if(e<.75)f=1;else if(e<1)f=1-ease((e-.75)/.25);else f=0;
    pronDraw(lerp(f),pre);const st=document.getElementById(stepId);if(st)st.textContent=e<.25?"① 준비":e<.75?"② 이 모양 그대로 소리 내요":e<1?"③ 풀어요":"";
    if(e<1.05)pronRafs[pre]=requestAnimationFrame(step)};pronRafs[pre]=requestAnimationFrame(step)}
function pronOpen(list,i=0){
  if(G){listenCancelled=true;if(stopCurrent)stopCurrent()}stopSay();
  let ov=document.getElementById("pron");if(!ov){ov=document.createElement("div");ov.id="pron";document.body.appendChild(ov)}
  const {k,w}=list[i],P=PRON[k];
  ov.innerHTML=`<div class="pbox"><div class="ptop"><span class="pill">👄 발음 코치</span><button class="btn ghost small" id="pronX" aria-label="닫기">✕</button></div>
   <div class="ptabs">${list.map((x,j)=>`<button class="ptab${j===i?" on":""}" data-j="${j}">${esc(PRON[x.k].ko)}</button>`).join("")}</div>
   <p class="pword">${pronMark(w,k)}</p>
   <div class="pstage" id="pronStage">${pronSvg()}<span id="pronStep"></span></div>
   <p class="ptip">${esc(P.tip)}</p><p class="pno">${esc(P.no)}</p>
   <div class="prow"><button class="btn blue" id="pronSlow">🐢 천천히 듣기</button><button class="btn ghost" id="pronNorm">🔊 한 번 더</button></div>
   <button class="btn bigbtn" id="pronGo" style="background:#12b76a;color:#fff">이제 따라 말해요!</button></div>`;
  ov.hidden=false;pronDraw(PRON_N);
  const play=async rate=>{pronAnim(k,rate<0.6?3200:2200);await sleep(rate<0.6?650:450);await say(w,rate)};
  ov.querySelector("#pronStage").onclick=()=>play(0.45);
  ov.querySelector("#pronSlow").onclick=()=>play(0.45);ov.querySelector("#pronNorm").onclick=()=>play(0.8);
  ov.querySelectorAll(".ptab").forEach(b=>b.onclick=()=>pronOpen(list,+b.dataset.j));
  ov.querySelector("#pronX").onclick=()=>pronClose(false);ov.querySelector("#pronGo").onclick=()=>pronClose(true);
  log("발음 코치",{note:k+" "+w});setTimeout(()=>play(0.45),300);
}
function pronClose(go){const ov=document.getElementById("pron");if(!ov||ov.hidden)return false;cancelAnimationFrame(pronRafs.pm);stopSay();ov.hidden=true;
  if(go&&G&&G.phase==="repeat"&&!G.busy){const t=++G.token;setTimeout(()=>{if(alive(t))runListen(t)},300)}return true}
/* ================= 👄 발음 연습: 입모양은 이 메뉴에서만 보여요 ================= */
const PP_TABS=[["all","전체"],["f","F"],["v","V"],["th","TH"],["dh","TH 울림"],["r","R"],["l","L"],["z","Z"]];
const PP_WORDS={f:["five","fish","fast","food","friend","coffee"],v:["very","van","vest","seven","love","violin"],
 th:["three","thanks","think","teeth","bath","mouth"],dh:["this","that","they","mother","father","brother"],
 r:["red","run","rain","rabbit","rice","robot"],l:["lion","lemon","look","leg","play","blue"],z:["zoo","zebra","zero","zipper","lazy","buzz"]};
let PP={k:"all",w:"",busy:false};
const MOUTH_VID={v:RES("media/mouth_v.ab12681c.mp4"),dh:RES("media/mouth_dh.98497c51.mp4"),z:RES("media/mouth_z.5c615077.mp4"),r:RES("media/mouth_r.756edfc2.mp4"),l:RES("media/mouth_l.2315bf9a.mp4"),f:RES("media/mouth_f.477c9a18.mp4"),th:RES("media/mouth_th.92f69189.mp4")}; // 엄마가 보낸 소리별 입모양 애니메이션
const MOUTH_ALL=RES("media/mouth_all.0bdce5df.mp4"); // 엄마가 보낸 입모양 변신 애니메이션 (V→F→TH→R→Z)
// 엄마가 Gemini로 만든 입모양 사진 (TH 울림은 TH 사진을 같이 써요)
const MOUTH_IMG={th:RES("img/mouth_th.d0df41fa.webp"),dh:RES("img/mouth_th.d0df41fa.webp"),f:RES("img/mouth_f.3d9ae5f6.webp"),v:RES("img/mouth_v.db3f9295.webp"),z:RES("img/mouth_z.ad1a44b9.webp"),l:RES("img/mouth_l.00c3b3d4.webp"),r:RES("img/mouth_r.4849440f.webp")};
function ppDone(){const d=today();if(!S.pronDay||S.pronDay.d!==d)S.pronDay={d,w:[]};return S.pronDay}
function openPron(){stopSay();PP.busy=false;PP.k="all";renderPron();show("pronp")}
function renderPron(){const {k,w}=PP;
  if(k==="all"){$("#ppBody").innerHTML=`<div class="pptabs">${PP_TABS.map(([kk,lb])=>`<button class="pptab${kk===k?" on":""}" data-k="${kk}">${lb}</button>`).join("")}</div>
     <p class="pword" style="font-size:34px">입모양 한눈에 보기</p>
     <div class="pstage photo"><video class="mouthimg" src="${MOUTH_ALL}" autoplay loop muted playsinline></video></div>
     <p class="ptip" style="text-align:center">소리마다 입모양이 달라요! 위에서 소리를 골라 하나씩 연습해요 👆</p>`;
    $("#ppBody").querySelectorAll(".pptab").forEach(x=>x.onclick=()=>{if(x.dataset.k==="all")return;PP.k=x.dataset.k;PP.w=PP_WORDS[PP.k][0];renderPron();ppPlay(0.45)});return}
  const P=PRON[k],done=ppDone().w;
  $("#ppBody").innerHTML=`<div class="pptabs">${PP_TABS.map(([kk,lb])=>`<button class="pptab${kk===k?" on":""}" data-k="${kk}">${lb}</button>`).join("")}</div>
   <p class="pword">${pronMark(w,k)}</p>
   <div class="pstage${MOUTH_IMG[k]||MOUTH_VID[k]?" photo":""}" id="ppStage">${MOUTH_VID[k]?`<video class="mouthimg" src="${MOUTH_VID[k]}" autoplay loop muted playsinline></video>`:MOUTH_IMG[k]?`<img class="mouthimg" src="${MOUTH_IMG[k]}" alt="">`:pronSvg("pp")}<span id="ppStep"></span></div>
   <p class="ptip">${esc(P.tip)}</p><p class="pno">⚠️ ${esc(P.no)}</p>
   <div class="ppwords">${PP_WORDS[k].map(x=>`<button class="ppw${x===w?" on":""}" data-w="${x}">${done.includes(k+":"+x)?"✅ ":""}${pronMark(x,k)}</button>`).join("")}</div>
   <div class="prow"><button class="btn blue" id="ppSlow">🐢 천천히 듣기</button><button class="btn ghost" id="ppNorm">🔊 한 번 더</button></div>
   <button class="btn bigbtn" id="ppSay" style="background:#12b76a;color:#fff">🗣️ 내가 말해 보기</button>
   <p class="ppfb" id="ppFb"></p>`;
  pronDraw(PRON_N,"pp");
  const b=$("#ppBody");
  b.querySelectorAll(".pptab").forEach(x=>x.onclick=()=>{if(PP.busy)return;PP.k=x.dataset.k;if(PP.k==="all"){stopSay();renderPron();return}PP.w=PP_WORDS[PP.k][0];renderPron();ppPlay(0.45)});
  b.querySelectorAll(".ppw").forEach(x=>x.onclick=()=>{if(PP.busy)return;PP.w=x.dataset.w;renderPron();ppPlay(0.45)});
  $("#ppStage").onclick=()=>ppPlay(0.45);$("#ppSlow").onclick=()=>ppPlay(0.45);$("#ppNorm").onclick=()=>ppPlay(0.8);
  $("#ppSay").onclick=ppTry}
async function ppPlay(rate){if(PP.busy)return;pronAnim(PP.k,rate<0.6?3200:2200,"pp","ppStep");await sleep(rate<0.6?650:450);await say(PP.w,rate)}
async function ppTry(){if(PP.busy)return;PP.busy=true;const {k,w}=PP,fb=$("#ppFb");stopSay();
  fb.className="ppfb";fb.textContent="잠깐만요…";micUI={ready(){fb.textContent="지금 말해요!"},heard(){}};pronAnim(k,3000,"pp","ppStep");
  const r=await listenRetry(0);micUI=null;document.body.classList.remove("listening");if($("#pronp").hidden||PP.w!==w){PP.busy=false;return}
  const ok=(r.alts||[]).some(a=>(" "+norm(a)+" ").includes(" "+norm(w)+" "));
  log(PTEST()?"[부모테스트] 발음 연습":"발음 연습",{note:k+" "+w,said:(r.alts||[]).slice(0,3).join(" / "),ok});
  const dd=ppDone(),key=k+":"+w;let coin=0;
  if(ok&&!dd.w.includes(key)){dd.w.push(key);coin=1;if(!PTEST()){S.total+=1;const td=today();S.days[td]=(S.days[td]||0)+1}save()}
  PP.busy=false;
  if(ok){fb.className="ppfb good";fb.textContent="Perfect! 🎉"+(coin?" +1 🪙":"");
    b0:{const btn=document.querySelector('.ppw[data-w="'+w+'"]');if(btn&&!btn.textContent.startsWith("✅"))btn.innerHTML="✅ "+pronMark(w,k)}}
  else{fb.className="ppfb warn";fb.textContent=r.alts&&r.alts.length?"아까워요! 입모양을 보고 한 번 더 해 봐요 💪":"잘 안 들렸어요. 조금 더 크게 말해 봐요!"}}
$("#pronBtn").onclick=openPron;
$("#ppBack").onclick=()=>{stopSay();listenCancelled=true;if(stopCurrent)stopCurrent();cancelAnimationFrame(pronRafs.pp);renderHome();show("home")};
