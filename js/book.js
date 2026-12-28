/* ================= 📘 English Book: 엄마가 만든 Unit 교재를 순서 그대로 넣어요 =================
   새 Unit은 UNITS 배열에 같은 모양으로 하나 더 넣으면 돼요 (id 앞자리 u2_, u3_ …) */
const UKEY="popo_units";let UDONE={};try{UDONE=JSON.parse(ls.get(UKEY)||"{}")}catch(e){UDONE={}}
const uRep=(id,en,ko,pic)=>({id,rep:true,exact:true,mission:true,topic:"따라 말하기",pic:pic||"🔁",q:en,ko:"",model:()=>en,mk:()=>ko});
const uKo=(id,ko,en,pic,topic)=>({id,exact:true,mission:true,topic:topic||"영어로 말하기",pic:pic||"🎯",q:ko,ko:"힌트: "+en.split(" ").slice(0,2).join(" ")+" ...",model:()=>en,mk:()=>ko});
const UNITS=[
 {n:1,title:"Time to Brush Your Teeth!",ko:"양치질할 시간이야!",e:"🪥",
  story:{id:"unit1_story",unit:1,e:"🪥",title:"Time to Brush Your Teeth!",ko:"Unit 1 · 양치질할 시간이야!",lines:[
  ["X","Dad went to E-Mart to buy vegetables.","아빠는 채소를 사러 이마트에 갔어요."],
  ["X",()=>"He also bought cookies and candy for "+CAPN()+".",()=>KCAP()+" 주려고 과자와 사탕도 샀어요."],
  ["C","Wow! Cookies and candy!","와! 과자랑 사탕이다!"],["F","Eat dinner first.","저녁부터 먹어."],["C","Okay!","알았어!"],
  ["X",()=>"After dinner, "+CAPN()+" ate cookies and candy.",()=>"저녁을 먹고 "+JOSA(KCAP(),"은","는")+" 과자와 사탕을 먹었어요."],
  ["F","You ate sweets.","단 것을 먹었네."],["F","You need to brush your teeth.","양치질해야 해."],["C","I'll brush my teeth later.","조금 있다가 양치질할게."],
  ["F","Okay. Five more minutes.","좋아. 5분만 더."],["F","I'll set a timer for five minutes.","5분 타이머를 맞출게."],["C","Okay, Dad!","알았어, 아빠!"],
  ["X","Five minutes later, the timer rang.","5분 후 타이머가 울렸어요."],["F","Time's up!","시간 다 됐어!"],["C","Already?","벌써?"],
  ["F","It's time to brush your teeth.","양치질할 시간이야."],
  ["X",()=>CAPN()+" got up from the sofa.",()=>JOSA(KCAP(),"은","는")+" 소파에서 일어났어요."],
  ["X","He walked slowly to the bathroom.","화장실로 어슬렁어슬렁 걸어갔어요."],
  ["F",()=>"Come on, "+CAPN()+"!",()=>"어서, "+KCAP()+"!"],["C","I'm going!","가고 있어!"],
  ["X",()=>CAPN()+" put toothpaste on his toothbrush.",()=>JOSA(KCAP(),"은","는")+" 칫솔에 치약을 짰어요."],
  ["X","He started brushing his teeth.","양치질을 시작했어요."],
  ["F","Brush your teeth carefully.","꼼꼼하게 양치질해."],["C","I'm brushing my teeth carefully!","나 꼼꼼하게 양치질하고 있어!"],["F","Good job!","잘했어!"]]},
  words:[["vegetables","채소"],["cookies","과자"],["candy","사탕"],["sweets","단 음식"],["teeth","치아"],["toothbrush","칫솔"],["toothpaste","치약"],["timer","타이머"],["bathroom","화장실"],
   ["carefully","꼼꼼하게"],["slowly","천천히"],["later","나중에"],["already","벌써"],["brush","닦다"],["buy","사다"],["eat","먹다"],["walk","걷다"],["ring","울리다"]],
  patterns:[
   {p:"You need to + 동사원형",ko:"~해야 해.",ex:[["You need to brush your teeth.","양치질해야 해."],["You need to wash your hands.","손을 씻어야 해."],["You need to do your homework.","숙제해야 해."],["You need to clean your room.","방을 청소해야 해."]]},
   {p:"I'll + 동사원형",ko:"~할게.",ex:[["I'll brush my teeth later.","조금 있다가 양치질할게."],["I'll eat dinner first.","저녁부터 먹을게."],["I'll read a book.","책을 읽을게."],["I'll set a timer.","타이머를 맞출게."]]},
   {p:"It's time to + 동사원형",ko:"~할 시간이야.",ex:[["It's time to brush your teeth.","양치질할 시간이야."],["It's time to go to bed.","잘 시간이야."],["It's time to go to school.","학교 갈 시간이야."],["It's time to eat dinner.","저녁 먹을 시간이야."]]},
   {p:"I'm + 동사-ing",ko:"지금 ~하고 있어.",ex:[["I'm brushing my teeth.","양치질하고 있어."],["I'm washing my hands.","손을 씻고 있어."],["I'm reading a book.","책을 읽고 있어."],["I'm doing my homework.","숙제하고 있어."]]}],
  past:[["go","went","가다","갔다"],["buy","bought","사다","샀다"],["eat","ate","먹다","먹었다"],["ring","rang","울리다","울렸다"],["get","got","얻다·일어나다","얻었다·일어났다"],["walk","walked","걷다","걸었다"],["start","started","시작하다","시작했다"],["put","put","놓다·짜다","놓았다·짰다"]],
  repeat:[["Dad went to E-Mart to buy vegetables.","아빠는 채소를 사러 이마트에 갔어요."],[()=>"He also bought cookies and candy for "+CAPN()+".",()=>KCAP()+" 주려고 과자와 사탕도 샀어요."],
   [()=>"After dinner, "+CAPN()+" ate cookies and candy.",()=>"저녁을 먹고 "+JOSA(KCAP(),"은","는")+" 과자와 사탕을 먹었어요."],["You ate sweets.","단 것을 먹었네."],["I'll set a timer for five minutes.","5분 타이머를 맞출게."],["Okay, Dad!","알았어, 아빠!"],
   ["It's time to brush your teeth.","양치질할 시간이야."],[()=>CAPN()+" got up from the sofa.",()=>JOSA(KCAP(),"은","는")+" 소파에서 일어났어요."],
   [()=>CAPN()+" put toothpaste on his toothbrush.",()=>JOSA(KCAP(),"은","는")+" 칫솔에 치약을 짰어요."],["He started brushing his teeth.","양치질을 시작했어요."]],
  fill:{bank:"went / bought / ate / brush / timer / carefully",items:[["Dad ______ to E-Mart.","Dad went to E-Mart."],["Dad ______ some candy.","Dad bought some candy."],[()=>CAPN()+" ______ cookies after dinner.",()=>CAPN()+" ate cookies after dinner."],
   ["You need to ______ your teeth.","You need to brush your teeth."],["I'll set a ______ for five minutes.","I'll set a timer for five minutes."],["I'm brushing my teeth ______.","I'm brushing my teeth carefully."]]},
  order:[["need / You / brush / to / your teeth","You need to brush your teeth."],["later / I'll / my teeth / brush","I'll brush my teeth later."],["time / It's / go / to / to bed","It's time to go to bed."],
   ["carefully / brushing / I'm / my teeth","I'm brushing my teeth carefully."],["timer / rang / The","The timer rang."]],
  english:[["아빠는 채소를 샀어요.","Dad bought vegetables."],["나는 저녁 먹고 사탕을 먹었어요.","I ate candy after dinner."],["손을 씻어야 해.","You need to wash your hands."],
   ["나중에 숙제할게.","I'll do my homework later."],["학교 갈 시간이야.","It's time to go to school."],["나는 지금 책을 읽고 있어.","I'm reading a book now."]],
  quiz:[
   {q:"Where did Dad go?",ko:"아빠는 어디에 갔어?",a:"He went to E-Mart.",ako:"이마트에 갔어.",good:/\b(he|dad|daddy|my dad) went to (the )?(e mart|mart|store|supermarket|market)\b/,key:/went|mart|store|market/,pic:"🛒"},
   {q:()=>"What did Dad buy for "+CAPN()+"?",ko:()=>"아빠가 "+KCAP()+"한테 뭘 사 줬어?",a:"He bought cookies and candy.",ako:"과자랑 사탕을 샀어.",good:/\b(he|dad|daddy|my dad) bought (me |him |[a-z]+ )?(some )?(cookies?|candy|candies|sweets|snacks?)\b/,key:/bought|cookie|candy|candies|sweet/,pic:"🍪🍬"},
   {q:()=>"When did "+CAPN()+" eat the candy?",ko:"사탕을 언제 먹었어?",a:"He ate the candy after dinner.",ako:"저녁 먹고 먹었어.",good:/\b(he|i|[a-z]+) ate (the |some |his |my )?(candy|candies|cookies?|sweets)( and (the )?(candy|cookies))? after dinner\b/,key:/after|dinner|ate/,pic:"🍽️"},
   {q:"How long was the timer?",ko:"타이머는 몇 분이었어?",a:"Five minutes.",ako:"5분.",good:/\b(it was |for )?5 minutes\b/,key:/5|minute/,pic:"⏲️"},
   {q:()=>"Did "+CAPN()+" walk quickly?",ko:"빨리 걸어갔어?",a:"No, he didn't.",ako:"아니, 안 그랬어.",good:/\b(no he did not|no i did not|he walked slowly|i walked slowly|no he walked|no i walked|no slowly)\b/,key:/no|slow/,pic:"🐢"},
   {q:()=>"What did "+CAPN()+" put on his toothbrush?",ko:"칫솔에 뭘 짰어?",a:"He put toothpaste on his toothbrush.",ako:"칫솔에 치약을 짰어.",good:/\b(he|i|[a-z]+) put (the |some )?toothpaste\b/,key:/paste/,pic:"🪥"}]}
];
// 각 단계를 대화 놀이(talk)처럼 진행해요. usec: 다 하면 ✅ 표시
function uScene(u,sec,title,turns){turns.forEach(t=>BY[t.id]=t);return {id:"u"+u.n+"_"+sec,usec:"u"+u.n+"_"+sec,unit:u.n,e:u.e,title,turns}}
function uSecs(u){const P="u"+u.n+"_",V=val;
 return [
  {k:"story",e:"📖",t:"My Story",d:"이야기를 듣고 영어와 한국어를 읽어요",go:()=>openStory(u.story)},
  {k:"words",e:"🔤",t:"Word Power",d:"단어 "+u.words.length+"개 · 누르면 들려요, 따라 말해요",show:"words",go:()=>startGame("talk",uScene(u,"words","Word Power",u.words.map(([w,ko])=>uRep(P+"w_"+w,w,ko,"🔤"))))},
  ...u.patterns.map((pt,k)=>({k:"pat"+k,e:"🧩",t:pt.p.replace(/ \+.*/,"")+" ~",d:pt.ko+" · 한국어를 보고 영어로 바꿔 말해요",show:"pat"+k,
    go:()=>startGame("talk",uScene(u,"pat"+k,pt.p,pt.ex.map(([en,ko],j)=>uKo(P+"p"+k+"_"+j,ko,en,"🧩",pt.p.replace(/ \+.*/,"")+" ~"))))})),
  {k:"past",e:"⏪",t:"Past Tense",d:"지난 일을 말하는 말 · 따라 말해요",show:"past",go:()=>startGame("talk",uScene(u,"past","Past Tense",u.past.map(([a,b,ka,kb])=>uRep(P+"past_"+a,a+", "+b,ka+" → "+kb,"⏪"))))},
  {k:"repeat",e:"🔁",t:"Listen & Repeat",d:"이야기 문장 "+u.repeat.length+"개를 따라 말해요",go:()=>startGame("talk",uScene(u,"repeat","Listen & Repeat",u.repeat.map(([en,ko],j)=>uRep(P+"r"+j,V(en),V(ko),"🔁"))))},
  {k:"fill",e:"✏️",t:"Fill in the Blanks",d:"빈칸에 알맞은 말을 넣어 문장을 말해요",go:()=>startGame("talk",uScene(u,"fill","Fill in the Blanks",u.fill.items.map(([q,en],j)=>({...uKo(P+"f"+j,V(q),V(en),"✏️","빈칸 채우기"),ko:"보기: "+u.fill.bank,sayKo:"빈칸에 알맞은 말을 넣어서 문장을 말해요!"}))))},
  {k:"order",e:"🔀",t:"Word Order",d:"단어를 바른 순서로 말해요",go:()=>startGame("talk",uScene(u,"order","Word Order",u.order.map(([q,en],j)=>({...uKo(P+"o"+j,q,en,"🔀","순서대로 말하기"),sayKo:"단어를 바른 순서로 놓아서 말해요!"}))))},
  {k:"english",e:"🇺🇸",t:"Make it English",d:"한국어를 보고 영어로 말해요",go:()=>startGame("talk",uScene(u,"english","Make it English",u.english.map(([ko,en],j)=>uKo(P+"e"+j,ko,en,"🇺🇸","영어로 말하기"))))},
  {k:"quiz",e:"❓",t:"Story Quiz",d:"이야기 질문에 영어로 대답해요",go:()=>startGame("talk",uScene(u,"quiz","Story Quiz",u.quiz.map((x,j)=>({id:P+"q"+j,topic:"이야기 퀴즈",pic:x.pic,q:V(x.q),ko:V(x.ko),model:()=>x.a,mk:()=>x.ako,good:x.good,key:x.key}))))}]}
let BOOK=null; // 지금 보고 있는 Unit 번호
function openBook(n){stopSay();BOOK=n||null;renderBook();show("book")}
function renderBook(){const b=$("#bkBody");
  if(!BOOK){$("#bkPill").textContent="📘 English Book";
    b.innerHTML='<div class="card"><h3 style="margin:0">Unit을 골라요</h3>'+UNITS.map(u=>{const all=uSecs(u),dn=all.filter(s=>UDONE["u"+u.n+"_"+s.k]).length;
      return `<button class="scene" data-u="${u.n}"><span class="e">${u.e}</span><span><b>Unit ${u.n} · ${esc(u.title)}</b><span class="mute">${esc(u.ko)} · ${dn}/${all.length} 완료</span></span></button>`}).join("")+"</div>";return}
  const u=UNITS.find(x=>x.n===BOOK);$("#bkPill").textContent="📘 Unit "+u.n;
  const extra=s=>{if(s.show==="words")return '<div class="bkwords">'+u.words.map(([w,ko])=>`<button class="bkw say" data-t="${esc(w)}"><b>${esc(w)}</b><span class="mute">${esc(ko)}</span></button>`).join("")+"</div>";
    if(s.show==="past")return '<div class="bkwords">'+u.past.map(([a,bb,ka,kb])=>`<button class="bkw say" data-t="${esc(a+", "+bb)}"><b>${esc(a)} → ${esc(bb)}</b><span class="mute">${esc(ka)} → ${esc(kb)}</span></button>`).join("")+"</div>";
    if(/^pat/.test(s.show||"")){const pt=u.patterns[+s.show.slice(3)];return '<ul class="bkex">'+pt.ex.map(([en,ko])=>`<li class="say" data-t="${esc(en)}">🔊 ${esc(en)}<div class="mute">${esc(ko)}</div></li>`).join("")+"</ul>"}
    return ""};
  b.innerHTML=`<div class="card" style="text-align:center"><p class="big" style="margin:0;font-size:26px">${u.e} ${esc(u.title)}</p><p class="mute" style="margin:2px 0 0">Unit ${u.n} · ${esc(u.ko)}</p></div>`+
    uSecs(u).map((s,i)=>`<div class="card"><button class="scene${UDONE["u"+u.n+"_"+s.k]?" done":""}" data-sec="${i}" style="margin:0"><span class="e">${s.e}</span><span><b>${i+1}. ${esc(s.t)}</b><span class="mute">${esc(s.d)}</span></span></button>${extra(s)}</div>`).join("");}
$("#bookBtn").onclick=()=>openBook(UNITS.length===1?UNITS[0].n:null);
$("#bkBack").onclick=()=>{stopSay();if(BOOK&&UNITS.length>1){BOOK=null;renderBook();return}renderHome();show("home")};
$("#bkBody").addEventListener("click",e=>{const sb=e.target.closest(".say");if(sb){say(sb.dataset.t,0.8);return}
  const ub=e.target.closest("[data-u]");if(ub){openBook(+ub.dataset.u);return}
  const sc=e.target.closest("[data-sec]");if(sc&&BOOK){const u=UNITS.find(x=>x.n===BOOK);const s=uSecs(u)[+sc.dataset.sec];
    if(s.k==="story")UDONE["u"+u.n+"_story"]=1,ls.set(UKEY,JSON.stringify(UDONE));s.go()}});
