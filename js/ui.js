/* ================= 화면 ================= */
const robotNode=kind=>{
  const c=CHARS.find(x=>x.id===(kind||curChar().id))||CHARS[0];
  const d=document.createElement("div");d.className="robot k-"+c.id;
  d.innerHTML=`<img class="bot" alt="" src="${ROBOT_IMG[c.id]}"><div class="speedl"></div><img class="car" alt="" src="${ROBOT_IMG["car_"+c.id]}"><div class="fx"></div>`;
  return d};
function mountRobots(){document.querySelectorAll(".robotslot").forEach(s=>{s.innerHTML="";s.appendChild(robotNode())});try{gearMount()}catch(e){}}
/* 변신: 충전 → 조각으로 분해 → 섬광 → 자동차 조립 → 질주 → 다시 로봇 */
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function anim(el,k,o){return el.animate(k,{fill:"forwards",...o}).finished.catch(()=>{})}
function burst(fx,n=14){
  const fl=document.createElement("div");fl.className="flash";fx.appendChild(fl);
  anim(fl,[{transform:"scale(.2)",opacity:1},{transform:"scale(4.5)",opacity:0}],{duration:520,easing:"ease-out"}).then(()=>fl.remove());
  const rg=document.createElement("div");rg.className="ring";fx.appendChild(rg);
  anim(rg,[{transform:"scale(.3)",opacity:1},{transform:"scale(5)",opacity:0}],{duration:600,easing:"ease-out"}).then(()=>rg.remove());
  for(let i=0;i<n;i++){const sp=document.createElement("div");sp.className="spark";fx.appendChild(sp);
    const a=Math.PI*2*i/n+Math.random()*.4,dd=70+Math.random()*60;
    anim(sp,[{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${Math.cos(a)*dd}px,${Math.sin(a)*dd}px) scale(.2)`,opacity:0}],{duration:550+Math.random()*250,easing:"cubic-bezier(.1,.8,.3,1)"}).then(()=>sp.remove())}
}
function slices(r,bot,n=5){
  const fx=r.querySelector(".fx"),out=[];
  for(let i=0;i<n;i++){const d=document.createElement("div");d.className="slice";
    d.style.clipPath=`inset(${i*100/n}% 0 ${100-(i+1)*100/n}% 0)`;const im=document.createElement("img");im.src=bot.src;d.appendChild(im);fx.appendChild(d);
    d._v={x:(i%2?1:-1)*(30+Math.random()*40),y:(2-i)*-18+30,rot:(i%2?1:-1)*(25+Math.random()*40)};out.push(d)}
  return out;
}
async function transformOne(r){
  if(r._busy)return;r._busy=true;
  const bot=r.querySelector(".bot"),car=r.querySelector(".car"),fx=r.querySelector(".fx"),sl=r.querySelector(".speedl");
  if(!bot||!car||!fx){r._busy=false;return}
  if(RM){bot.style.opacity=0;car.style.opacity=1;await sleep(900);bot.style.opacity=1;car.style.opacity=0;r._busy=false;return}
  bot.style.animation="none";const gls=r.querySelectorAll(".gearlayer");gls.forEach(x=>x.style.visibility="hidden");
  // 1. 에너지 충전 (몸이 떨리며 빛나요)
  await anim(bot,[{transform:"none",filter:"brightness(1)"},{transform:"translateX(-3px) scale(1.02)",filter:"brightness(1.4) drop-shadow(0 0 10px #29e6ff)"},{transform:"translateX(3px) scale(1.03)"},{transform:"translateX(-3px) scale(1.04)"},{transform:"translateX(2px) scale(1.05)",filter:"brightness(2) drop-shadow(0 0 22px #29e6ff)"}],{duration:420,easing:"linear"});
  // 2. 조각으로 분해되며 가운데로 모여요
  const ps=slices(r,bot);bot.getAnimations().forEach(a=>a.cancel());bot.style.opacity=0;
  burst(fx,10);
  await Promise.all(ps.map((d,i)=>anim(d,[{transform:"none",opacity:1,filter:"brightness(1.6)"},{transform:`translate(${d._v.x}px,${d._v.y*-0.4}px) rotate(${d._v.rot*.5}deg) scale(.9)`,opacity:1,offset:.45},{transform:`translate(0,${40}px) rotate(${d._v.rot}deg) scale(.15)`,opacity:0,filter:"brightness(3)"}],{duration:520,delay:i*35,easing:"cubic-bezier(.5,0,.7,1)"})));
  ps.forEach(d=>d.remove());
  // 3. 섬광과 함께 자동차가 조립돼요
  burst(fx,16);
  await anim(car,[{opacity:0,transform:"scale(.2) rotate(-25deg)",filter:"brightness(3)"},{opacity:1,transform:"scale(1.15) rotate(4deg)",filter:"brightness(1.5)",offset:.6},{opacity:1,transform:"scale(1) rotate(0)",filter:"brightness(1)"}],{duration:420,easing:"cubic-bezier(.2,1.3,.4,1)"});
  // 4. 부릉! 뒤로 살짝 물러섰다가 질주해서 화면 밖으로, 반대편에서 돌아와요
  anim(sl,[{opacity:0},{opacity:1,offset:.3},{opacity:1,offset:.55},{opacity:0}],{duration:1100});
  await anim(car,[{transform:"none"},{transform:"translateX(-14px) skewX(6deg)",offset:.2},{transform:"translateX(260px) skewX(-14deg)",offset:.5},{transform:"translateX(-260px) skewX(-14deg)",offset:.51},{transform:"translateX(8px) skewX(-4deg)",offset:.85},{transform:"none"}],{duration:1100,easing:"ease-in-out"});
  await sleep(250);
  // 5. 다시 로봇으로 변신
  burst(fx,12);
  await anim(car,[{opacity:1,transform:"none",filter:"brightness(1)"},{opacity:0,transform:"scale(.3) rotate(20deg)",filter:"brightness(3)"}],{duration:280,easing:"ease-in"});
  const back=slices(r,bot);
  await Promise.all(back.map((d,i)=>anim(d,[{transform:`translate(0,40px) rotate(${-d._v.rot}deg) scale(.15)`,opacity:0,filter:"brightness(3)"},{transform:`translate(${-d._v.x*.6}px,0) rotate(${-d._v.rot*.3}deg) scale(.95)`,opacity:1,offset:.6},{transform:"none",opacity:1,filter:"brightness(1)"}],{duration:480,delay:(4-i)*35,easing:"cubic-bezier(.2,1,.4,1)"})));
  bot.style.opacity=1;back.forEach(d=>d.remove());
  await anim(bot,[{transform:"none",filter:"brightness(2) drop-shadow(0 0 24px #29e6ff)"},{transform:"translateY(-14px) scale(1.06)",offset:.35},{transform:"none",filter:"drop-shadow(0 6px 8px rgba(10,20,50,.35))"}],{duration:650,easing:"ease-out"});
  bot.getAnimations().forEach(a=>a.cancel());car.getAnimations().forEach(a=>a.cancel());car.style.opacity="";bot.style.animation="";gls.forEach(x=>x.style.visibility="");r._busy=false;
}
function transform(){robots(r=>{if(r.offsetParent)transformOne(r)})}
/* 가끔 혼자 폴짝 뛰거나 몸을 흔들어요 */
setInterval(()=>{if(RM)return;robots(r=>{if(r._busy||!r.offsetParent||r.classList.contains("talk")||r.classList.contains("listen")||Math.random()<.5)return;
  const b=r; // 로봇과 장비가 함께 움직이도록 통째로 움직여요
  const k=Math.random()<.5?[{transform:"none"},{transform:"translateY(-16px) rotate(-3deg)",offset:.35},{transform:"translateY(0) scale(1.03,.97)",offset:.7},{transform:"none"}]:[{transform:"none"},{transform:"rotate(-4deg)"},{transform:"rotate(4deg)"},{transform:"none"}];
  b.animate(k,{duration:700,easing:"ease-in-out"})})},4500);
function show(id){if(id==="home"&&pendingReload){location.reload();return}["home","play","result","story","book","call","shop","pronp","hub","tiki","write"].forEach(s=>$("#"+s).hidden=s!==id);document.body.dataset.screen=id;window.scrollTo(0,0)}
function charCard(c,{sel,lock}={}){
  const d=document.createElement("button");d.className="char"+(sel?" sel":"")+(lock?" lock":"");d.dataset.c=c.id;
  d.style.cssText=`--c1:${c.c[0]};--c1d:${c.c[1]};--c2:${c.c[2]};--c2d:${c.c[3]}`;
  d.appendChild(robotNode(c.id));
  d.insertAdjacentHTML("beforeend",`<b>${lock?"🔒 ":""}${esc(c.n)}</b><span class="mute">${lock?"🪙 "+c.need:esc(c.d)}</span>`);
  return d;
}
function renderHome(){
  applyLook();
  const t=S.total,lv=level(t),td=S.days[today()]||0;
  $("#hCoins").textContent=wallet();try{$("#hPower").textContent=robotPower();gearMount();const st=robotStats();$("#hStats").innerHTML=STATS.map(([k,n,c])=>`<div class="hs"><b>${n}</b><div class="gbar"><i style="width:${st[k]}%;background:${c}"></i></div><span>${st[k]}</span></div>`).join("")}catch(e){}$("#hLevel").textContent="Level "+lv;
  $("#hNext").textContent="Next level: "+(lv*LVSTEP-t)+"🪙";
  $("#hBar").style.width=((t%LVSTEP)/LVSTEP*100)+"%";
  $("#hToday").textContent="Today "+Math.min(td,50)+" / 50 "+(td>=50?"🎁 Opened!":"🎁");
  const st=stampStreak(),k=stageNow(),sec=S.sec[today()]||0;
  $("#hTitle").textContent="Voki";
  $("#hStage").textContent=STAGES[k].e+" "+RNAME()+" · "+STAGES[k].n+" · 🗺️ "+curBg().n;
  $("#hStreak").textContent="⚡ "+st+(st===1?" day":" days")+(k<STAGES.length-1?" · Upgrade in "+Math.max(1,STAGES[k+1].d-st)+(Math.max(1,STAGES[k+1].d-st)===1?" day":" days"):"");
  $("#hMin").textContent=S.stamps[today()]?"Stamp done! ✅":"Today "+Math.floor(sec/60)+" / 5 min";
  $("#hStampBar").style.width=Math.min(100,sec/STAMP_SEC*100)+"%";
  const d0=new Date(),y=d0.getFullYear(),m=d0.getMonth(),first=new Date(y,m,1).getDay(),last=new Date(y,m+1,0).getDate();
  let cal="SMTWTFS".split("").map(w=>'<div class="wk">'+w+"</div>").join("")+'<div style="visibility:hidden"></div>'.repeat(first);
  for(let i=1;i<=last;i++){const ds=dayStr(new Date(y,m,i));cal+=`<div class="${S.stamps[ds]?"on":""} ${ds===today()?"today":""}">${S.stamps[ds]?"":i}</div>`}
  $("#hCal").innerHTML=cal;
  $("#hStages").innerHTML=STAGES.map((sg,i)=>`<div class="${i>k?"lock":""} ${i===k?"cur":""}"><b>${i>k?"❔":sg.e}</b>Day ${sg.d}</div>`).join("");
  const hc=$("#hChars");hc.innerHTML="";CHARS.forEach(c=>hc.appendChild(charCard(c,{sel:c.id===curChar().id,lock:!charOpen(c)})));try{const hb=$("#hbRow");if(hb){hb.innerHTML="";CHARS.filter(charOpen).forEach(c=>{const d=charCard(c,{sel:c.id===curChar().id});const sp=d.querySelector("span");if(sp)sp.remove();hb.appendChild(d)})}}catch(e){}MYSTERY.forEach(n=>hc.insertAdjacentHTML("beforeend",`<div class="char lock mystery"><div class="mq">❔</div><b>🔒 ???</b><span class="mute">🪙 ${n}</span></div>`));
  const nc=CHARS.find(c=>!charOpen(c));$("#hCharNext").textContent=nc?"코인 "+(nc.need-t)+"개 더 모으면 새 친구 '"+nc.n+"' 등장! 눌러서 친구를 바꿔요.":"모든 로봇 친구를 모았어요! 👑";
  $("#hBgs").innerHTML=BGS.map(b=>`<span class="${t>=b.need?"on":""} ${b===curBg()?"cur":""}">${t>=b.need?"":"🔒 "}${esc(b.n)}${t>=b.need?"":" 🪙"+b.need}</span>`).join("");
  {const top=level(S.total),ls=[];for(let l=2;l<=top;l++)ls.push(l);$("#hStickers").innerHTML=ls.length?ls.map(medalCard).join(""):'<span class="empty">아직 없어요. 코인 100개를 모으면 첫 메달!</span>'}
  $("#hello").textContent=S.games?"Ready, "+NAME()+"? Let's go!":"변신 로봇이 영어로 물어봐요. 대장이 대답하면 말 코인!";
  $("#stOther").innerHTML=STORIES.map(st=>`<button class="scene" data-st="${st.id}"><span class="e">${st.e}</span><span><b>${esc(st.title)}</b><span class="mute">${esc(st.ko)}</span></span></button>`).join("");
  $("#opList").innerHTML=OPS.map(op=>`<button class="scene" data-o="${op.id}"><span class="e">${op.e}</span><span><b>${esc(op.title)}</b><span class="mute">${esc(op.story)}</span></span></button>`).join("");
  $("#sceneList").innerHTML=SCENES.map(sc=>`<button class="scene" data-s="${sc.id}"><span class="e">${sc.e}</span><span><b>${esc(sc.title)}</b><span class="mute">${esc(sc.desc)} · ${sc.turns.length} talks</span></span></button>`).join("");
  const ICON={good:"✅",close:"🟡",practice:"🔁"};
  if($("#pTable"))$("#pTable").innerHTML='<tr><td class="mute">주제</td><td class="mute">아이가 한 말</td><td></td></tr>'+ALL.map(it=>{
    const r=S.items[it.id];
    return `<tr><td>${esc(it.topic)}<div class="mute">${esc(it.q)}</div></td><td>${r&&r.said?"“"+esc(r.said)+"”":'<span class="mute">아직</span>'}${r?'<div class="mute">'+r.n+"번 해 봄</div>":""}</td><td>${r?ICON[r.st]||"🔁":"–"}</td></tr>`;
  }).join("");
  $("#sName").value=S.set.name||"";$("#sAge").value=S.set.age||"";$("#sKey").value=S.set.key||"";$("#sRegion").value=S.set.region||"";$("#sWait").value=S.set.wait??0.5;$("#sListen").value=S.set.listen||8;
  $("#sState").textContent=S.set.key?"Azure 키 ✓":"Azure 키 없음 (기본 인식으로 채점)";
  $("#ver").textContent="버전 "+APP_VER+" (웹앱)";
  $("#logBox").textContent=LOG.length?logText().split("\n").slice(-40).join("\n"):"아직 기록이 없어요.";
  const w=[];
  if(!SR_OK)w.push("이 브라우저는 음성 인식을 지원하지 않아요. <b>크롬</b>에서 열어 주세요.");
  if(NAME()==="Captain")w.push("부모님: ⚙️를 누르면 설정이 열려요. ⚙️ 설정 카드에 아이 영어 이름을 적고 저장해 주세요.");
  if(!isSecureContext||location.protocol==="file:")w.push("이 주소에서는 마이크를 쓸 수 없어요. https:// 로 시작하는 주소로 열어 주세요.");
  $("#warn").hidden=!w.length;$("#warn").innerHTML=w.join("<br>");
}

